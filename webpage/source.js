// ===== แบบทดสอบทายแหล่งอ้างอิงฮะดีษ: ใช้ข้อมูลชุดเดียวกับคลังฮะดีษ (จาก /api/items) =====
// ดูตัวบทและคำแปล แล้วทายว่าใครเป็นผู้บันทึก — ทั้งคำตอบและตัวเลือกลวง
// ดึงจากกลุ่มผู้บันทึกที่มีอยู่จริงในข้อมูลเท่านั้น (ไม่เติมหรือเดาเอง)

const setupCard = document.getElementById("setup-card");
const playCard = document.getElementById("play-card");
const resultCard = document.getElementById("result-card");
const optionsEl = document.getElementById("source-options");
const feedbackEl = document.getElementById("source-feedback");
const nextBtn = document.getElementById("next-btn");

let pool = [];
let categories = [];
let allGroups = []; // กลุ่มผู้บันทึกที่มีจริงในข้อมูล ใช้ทำตัวเลือก
let currentCat = "all";
let currentCount = "10";
let quiz = null;
let autoNextTimer = null;

const BEST_KEY = "alfaris_source_best";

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

// แยกชื่อผู้บันทึกจากช่องแหล่งอ้างอิง เช่น "บุคอรีย์ 56, มุสลิม 1628" → ["บุคอรีย์", "มุสลิม"]
function recordersOf(h) {
  return h.source
    .split(",")
    .map((part) => part.trim().replace(/\s+\d+\s*$/, "").trim())
    .filter(Boolean);
}

// รวมชื่อผู้บันทึกเป็นตัวเลือกเดียว เช่น ["บุคอรีย์", "มุสลิม"] → "บุคอรีย์ และ มุสลิม"
function groupLabel(recorders) {
  if (recorders.length === 1) return recorders[0];
  if (recorders.length === 2) return recorders[0] + gtxt("and") + recorders[1];
  return recorders.slice(0, -1).join(", ") + gtxt("and") + recorders[recorders.length - 1];
}

function catPool() {
  return currentCat === "all" ? pool : pool.filter((h) => String(h.cat) === currentCat);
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

function showQuestion() {
  const h = quiz.rows[quiz.index];
  quiz.answered = false;

  document.getElementById("source-step").textContent = quiz.index + 1 + "/" + quiz.rows.length;
  document.getElementById("source-progress").textContent = gtxt("questionProgress", { i: quiz.index + 1, n: quiz.rows.length });
  document.getElementById("score-now").textContent = quiz.score;

  // โจทย์: ตัวบทอาหรับ + คำแปลไทย (ยังไม่เปิดเผยแหล่งอ้างอิงและหมายเลข)
  document.getElementById("source-ar").textContent = h.ar;
  document.getElementById("source-th").textContent = h.th;

  // ตัวเลือก 4 ข้อ: คำตอบที่ถูกต้องข้อเดียว (ตรงกับผู้บันทึกในข้อมูลครบทุกคน)
  // บวกตัวเลือกลวงจากกลุ่มผู้บันทึกที่มีจริงในข้อมูล และสุ่มลำดับใหม่ทุกครั้ง
  const correct = groupLabel(recordersOf(h));
  const distractors = shuffle(allGroups.filter((g) => g !== correct)).slice(0, 3);
  const choices = shuffle([correct].concat(distractors));

  optionsEl.innerHTML = "";
  choices.forEach((label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "source-option";
    button.textContent = label;
    button.addEventListener("click", () => answer(button, label, correct, h));
    optionsEl.appendChild(button);
  });

  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
}

function answer(button, label, correct, h) {
  if (quiz.answered) return;
  quiz.answered = true;
  const isRight = label === correct;
  if (isRight) {
    quiz.score += 1;
    quiz.streak = (quiz.streak || 0) + 1;
    if (quiz.streak >= 3) window.gameCombo(quiz.streak);
  } else {
    quiz.wrongNos.push(h.no);
    quiz.streak = 0;
  }

  // ปิดปุ่มทั้งหมด ไฮไลต์คำตอบที่ถูกเขียว ปุ่มที่กดผิดแดง
  optionsEl.querySelectorAll(".source-option").forEach((b) => {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add("right");
    else if (b === button && !isRight) b.classList.add("wrong");
  });
  document.getElementById("score-now").textContent = quiz.score;

  if (isRight) {
    feedbackEl.classList.add("hidden");
    feedbackEl.textContent = "";
  } else {
    feedbackEl.classList.remove("hidden");
    feedbackEl.classList.remove("good");
    const verdict = document.createElement("p");
    verdict.className = "source-verdict";
    verdict.textContent = gtxt("answerWrong") + gtxt("answerIs", { answer: correct });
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
      const li = document.createElement("li");
      li.textContent = gtxt("wrongHadithLine", { no: h.no, title: h.title, source: h.source });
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
  addChip("all", gtxt("allCount", { n: pool.length }));
  categories.forEach((c) => {
    const count = pool.filter((h) => String(h.cat) === String(c.id)).length;
    addChip(String(c.id), gcat("hadithCat", c.id, c.title) + " (" + count + ")");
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
    // เล่นได้เฉพาะฮะดีษที่ข้อมูลครบและไม่ได้อยู่ในสถานะรอตรวจสอบ
    pool = (data.hadiths || []).filter((h) => !h.pending && h.ar && h.th && h.source);
    categories = data.hadithCategories || [];
    // เก็บกลุ่มผู้บันทึกที่มีจริงในข้อมูล ไว้ทำทั้งคำตอบและตัวเลือกลวง
    allGroups = [...new Set(pool.map((h) => groupLabel(recordersOf(h))))];
  } catch {
    pool = [];
    categories = [];
    allGroups = [];
  }
  renderCategoryChips();
  if (!pool.length) {
    document.querySelector(".game-hint").textContent = gtxt("noDataSource");
    document.getElementById("start-btn").disabled = true;
  }
}

showSetup();
load();
