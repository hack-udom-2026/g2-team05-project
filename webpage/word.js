// ===== แบบทดสอบต่อคำที่หายไป: ใช้ข้อมูลจาก /api/items (hadiths + words) =====
// ซ่อนคำหนึ่งคำไว้ทั้งในตัวบทอาหรับและคำแปลไทย แล้วให้เลือกคำที่หายไปจาก 4 ตัวเลือก
// คำทุกคู่มาจากคำที่มีอยู่จริงในตัวบทของฮะดีษหมายเลขนั้น (ตรวจก่อนใช้ทุกครั้ง)

const setupCard = document.getElementById("setup-card");
const playCard = document.getElementById("play-card");
const resultCard = document.getElementById("result-card");
const optionsEl = document.getElementById("word-options");
const feedbackEl = document.getElementById("word-feedback");
const nextBtn = document.getElementById("next-btn");
const arEl = document.getElementById("word-ar");
const thEl = document.getElementById("word-th");

const AR_BLANK = "ــــــ";
const TH_BLANK = "______";

let hadithByNo = {};
let categories = [];
let pairs = []; // คู่คำที่ผ่านการตรวจว่ามีอยู่จริงในตัวบท
let currentCat = "all";
let currentCount = "10";
let quiz = null;
let autoNextTimer = null;

const BEST_KEY = "alfaris_word_best";

function bestScore() {
  return Number(localStorage.getItem(BEST_KEY) || 0);
}

function saveBest(value) {
  if (value <= bestScore()) return;
  const text = String(value);
  if (window.alfarisState) window.alfarisState.save(BEST_KEY, text);
  else localStorage.setItem(BEST_KEY, text);
}

function shuffle(rows) {
  const list = [...rows];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function pairByNo(no) {
  return pairs.find((p) => p.no === no) || null;
}

// ใช้เฉพาะฮะดีษที่มีคู่คำ (และไม่ได้อยู่ในสถานะรอตรวจสอบ)
function catPool() {
  const rows = Object.values(hadithByNo).filter(
    (h) => !h.pending && h.ar && h.th && pairByNo(h.no)
  );
  return currentCat === "all" ? rows : rows.filter((h) => String(h.cat) === currentCat);
}

// ---------- จอตั้งค่า ----------

function showSetup() {
  setupCard.classList.remove("hidden");
  playCard.classList.add("hidden");
  resultCard.classList.add("hidden");
}

// ---------- เริ่มแบบทดสอบ ----------

function pickRows() {
  const rows = catPool();
  // ขอ 10 หรือ 20 ข้อแต่หมวดมีน้อยกว่า ให้เล่นตามจำนวนที่มี
  const wanted = currentCount === "all" ? rows.length : Math.min(Number(currentCount), rows.length);
  return shuffle(rows).slice(0, wanted);
}

function startQuiz(fixedRows) {
  clearTimeout(autoNextTimer);
  const rows = fixedRows || pickRows();
  if (!rows.length) return;
  quiz = {
    rows,
    isPractice: !!fixedRows,
    index: 0,
    score: 0,
    wrongNos: [],
    streak: 0,
    answered: false,
  };
  setupCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  playCard.classList.remove("hidden");
  showQuestion();
}

// ---------- คำถาม ----------

// แสดงข้อความโดยซ่อนคำด้วยช่องว่าง หรือเติมคำกลับพร้อมไฮไลต์ (mode = "blank" | "fill")
function renderWithWord(el, text, word, blank, mode) {
  el.innerHTML = "";
  const parts = text.split(word);
  parts.forEach((part, i) => {
    el.appendChild(document.createTextNode(part));
    if (i < parts.length - 1) {
      const span = document.createElement("span");
      if (mode === "blank") {
        span.className = "word-blank";
        span.textContent = blank;
      } else {
        span.className = "word-fill";
        span.textContent = word;
      }
      el.appendChild(span);
    }
  });
}

// ตัวเลือกลวง: คำต้องไม่ปรากฏในโจทย์ คำไทย/อาหรับไม่ซ้ำกับคำตอบและกันเอง โดยเอาคำหมวดเดียวกันไว้ก่อน
function pickDistractors(h, correctPair) {
  const cands = shuffle(
    pairs.filter((p) => p.no !== h.no && !h.ar.includes(p.ar) && !h.th.includes(p.th))
  );
  cands.sort((a, b) => {
    const sameA = String(hadithByNo[a.no].cat) === String(h.cat) ? 1 : 0;
    const sameB = String(hadithByNo[b.no].cat) === String(h.cat) ? 1 : 0;
    return sameB - sameA;
  });
  const chosen = [];
  const usedTh = new Set([correctPair.th]);
  const usedAr = new Set([correctPair.ar]);
  for (const p of cands) {
    if (chosen.length >= 3) break;
    if (usedTh.has(p.th) || usedAr.has(p.ar)) continue;
    chosen.push(p);
    usedTh.add(p.th);
    usedAr.add(p.ar);
  }
  return chosen;
}

function showQuestion() {
  const h = quiz.rows[quiz.index];
  const pair = pairByNo(h.no);
  quiz.answered = false;

  document.getElementById("word-step").textContent = quiz.index + 1 + "/" + quiz.rows.length;
  document.getElementById("word-progress").textContent = gtxt("questionProgress", { i: quiz.index + 1, n: quiz.rows.length });
  document.getElementById("score-now").textContent = quiz.score;

  // โจทย์: ตัวบทอาหรับ + คำแปลไทย ที่ซ่อนคำเดียวกันไว้ทั้งสองภาษา
  renderWithWord(arEl, h.ar, pair.ar, AR_BLANK, "blank");
  renderWithWord(thEl, h.th, pair.th, TH_BLANK, "blank");

  // ตัวเลือก 4 ข้อ: คำตอบ 1 คู่ + ตัวเลือกลวง 3 คู่ สุ่มลำดับใหม่ทุกครั้ง
  const choices = shuffle([pair].concat(pickDistractors(h, pair)));

  optionsEl.innerHTML = "";
  choices.forEach((p) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "source-option word-option";
    button.dataset.no = p.no;
    const arWord = document.createElement("span");
    arWord.className = "word-choice-ar";
    arWord.dir = "rtl";
    arWord.lang = "ar";
    arWord.textContent = p.ar;
    const thWord = document.createElement("span");
    thWord.className = "word-choice-th";
    thWord.textContent = p.th;
    button.append(arWord, thWord);
    button.addEventListener("click", () => answer(button, p, h, pair));
    optionsEl.appendChild(button);
  });

  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
}

function answer(button, p, h, pair) {
  if (quiz.answered) return;
  quiz.answered = true;
  const isRight = p.no === h.no;
  if (isRight) {
    quiz.score += 1;
    quiz.streak = (quiz.streak || 0) + 1;
    if (quiz.streak >= 3) window.gameCombo(quiz.streak);
  } else {
    quiz.wrongNos.push(h.no);
    quiz.streak = 0;
  }

  optionsEl.querySelectorAll(".source-option").forEach((b) => {
    b.disabled = true;
    if (Number(b.dataset.no) === h.no) b.classList.add("right");
    else if (b === button && !isRight) b.classList.add("wrong");
  });
  document.getElementById("score-now").textContent = quiz.score;

  // เติมคำที่หายไปกลับเข้าตัวบททั้งสองภาษาพร้อมไฮไลต์
  renderWithWord(arEl, h.ar, pair.ar, AR_BLANK, "fill");
  renderWithWord(thEl, h.th, pair.th, TH_BLANK, "fill");

  if (isRight) {
    feedbackEl.classList.add("hidden");
    feedbackEl.textContent = "";
  } else {
    feedbackEl.classList.remove("hidden");
    feedbackEl.classList.remove("good");
    const verdict = document.createElement("p");
    verdict.className = "source-verdict";
    verdict.textContent = gtxt("answerWrong") + gtxt("missingWord", { pair: pair.ar + " (" + pair.th + ")" });
    const detail = document.createElement("p");
    detail.className = "source-detail";
    detail.textContent = gtxt("sourceDetail", { source: h.source, no: h.no, grade: h.grade });
    feedbackEl.append(verdict, detail);
  }

  if (isRight) {
    nextBtn.classList.add("hidden");
    clearTimeout(autoNextTimer);
    autoNextTimer = setTimeout(() => {
      quiz.index += 1;
      if (quiz.index >= quiz.rows.length) endQuiz();
      else showQuestion();
    }, 600);
  } else {
    nextBtn.textContent = quiz.index + 1 === quiz.rows.length ? gtxt("seeResult") : gtxt("nextQuestion");
    nextBtn.classList.remove("hidden");
  }
}

// ---------- จอสรุปผล ----------

function endQuiz() {
  if (!quiz.isPractice) saveBest(quiz.score);
  playCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const total = quiz.rows.length;
  const pct = total ? Math.round((quiz.score / total) * 100) : 0;
  document.getElementById("result-text").textContent =
    pct === 100 ? gtxt("resultPerfect") : gtxt("resultScore", { score: quiz.score, total });
  document.getElementById("result-meta").textContent =
    gtxt("resultMeta", { score: quiz.score, total, pct }) + (quiz.isPractice ? gtxt("practiceRoundSuffix") : "");

  const wrongList = document.getElementById("wrong-list");
  wrongList.innerHTML = "";
  const wrongRows = quiz.rows.filter((h) => quiz.wrongNos.includes(h.no));
  if (!wrongRows.length) {
    const li = document.createElement("li");
    li.className = "ok-row";
    li.textContent = gtxt("noWrong");
    wrongList.appendChild(li);
    document.getElementById("practice-btn").disabled = true;
  } else {
    wrongRows.forEach((h) => {
      const pair = pairByNo(h.no);
      const li = document.createElement("li");
      li.textContent = gtxt("wrongWordLine", { no: h.no, ar: pair.ar, th: pair.th, source: h.source });
      wrongList.appendChild(li);
    });
    document.getElementById("practice-btn").disabled = false;
  }
}

// ---------- ปุ่มต่าง ๆ ----------

document.getElementById("start-btn").addEventListener("click", () => startQuiz());

nextBtn.addEventListener("click", () => {
  quiz.index += 1;
  if (quiz.index >= quiz.rows.length) endQuiz();
  else showQuestion();
});

document.getElementById("retry-btn").addEventListener("click", () => startQuiz());

document.getElementById("practice-btn").addEventListener("click", () => {
  if (!quiz) return;
  const wrongRows = quiz.rows.filter((h) => quiz.wrongNos.includes(h.no));
  if (!wrongRows.length) return;
  startQuiz(shuffle(wrongRows));
});

document.getElementById("setup-btn").addEventListener("click", showSetup);

// สร้างปุ่มเลือกหมวดจากรายการที่ API ส่งมา
function renderCategoryChips() {
  const wrap = document.getElementById("cat-chips");
  wrap.innerHTML = "";
  const playable = (cat) =>
    Object.values(hadithByNo).filter(
      (h) => !h.pending && h.ar && h.th && pairByNo(h.no) && (cat === "all" || String(h.cat) === String(cat))
    ).length;
  const addChip = (cat, label) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "hadith-chip" + (String(currentCat) === String(cat) ? " active" : "");
    chip.dataset.cat = cat;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      currentCat = cat;
      wrap.querySelectorAll(".hadith-chip").forEach((c) => c.classList.toggle("active", c === chip));
    });
    wrap.appendChild(chip);
  };
  addChip("all", gtxt("allCount", { n: playable("all") }));
  categories.forEach((c) => {
    addChip(String(c.id), gcat("hadithCat", c.id, c.title) + " (" + playable(String(c.id)) + ")");
  });
}

document.querySelectorAll("#count-chips .hadith-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    currentCount = chip.dataset.count;
    document.querySelectorAll("#count-chips .hadith-chip").forEach((c) => c.classList.toggle("active", c === chip));
  });
});

// ---------- โหลดข้อมูลจากคลัง ----------

async function load() {
  if (window.alfarisState) await window.alfarisState.load([BEST_KEY]);
  try {
    const response = await fetch("/api/items?view=site");
    if (!response.ok) throw new Error();
    const data = await response.json();
    hadithByNo = {};
    (data.hadiths || []).forEach((h) => (hadithByNo[h.no] = h));
    // ใช้คู่คำเฉพาะที่คำอาหรับ/คำไทยมีอยู่จริงในฮะดีษหมายเลขนั้น (กันข้อมูลเพี้ยน)
    pairs = (data.words || []).filter((p) => {
      const h = hadithByNo[p.no];
      return !!h && h.ar.includes(p.ar) && h.th.includes(p.th);
    });
    categories = data.hadithCategories || [];
  } catch {
    hadithByNo = {};
    categories = [];
    pairs = [];
  }
  renderCategoryChips();
  if (!pairs.length) {
    document.querySelector(".game-hint").textContent = gtxt("noDataWord");
    document.getElementById("start-btn").disabled = true;
  }
}

showSetup();
load();
