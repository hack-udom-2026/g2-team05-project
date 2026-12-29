// ===== แบบทดสอบเติมคำว่า ال: ขอโจทย์จาก /api/items (คีย์ alQuiz) =====
// ประโยคสั้น ๆ ที่เว้นช่องว่างหน้าคำนาม ให้เลือกคำที่เติม ال ได้ถูกต้องจาก 4 ตัวเลือก
// ตัวเลือกผิดคือ ไม่เติม ال / อ่าน ล ไม่ถูกกฎ (จันทรคติ-สุริยคติ) / ใส่ همزة ผิดรูป — ตอบถูกได้ 1 คะแนน

const AR_BLANK = "ــــــ";

const setupCard = document.getElementById("setup-card");
const playCard = document.getElementById("play-card");
const resultCard = document.getElementById("result-card");
const optionsEl = document.getElementById("al-options");
const feedbackEl = document.getElementById("al-feedback");
const nextBtn = document.getElementById("next-btn");
const sentenceEl = document.getElementById("al-sentence");

let items = [];
let currentCount = "10";
let quiz = null;
let autoNextTimer = null;

const BEST_KEY = "alfaris_al_best";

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

// ---------- จอตั้งค่า ----------

function showSetup() {
  setupCard.classList.remove("hidden");
  playCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  document.getElementById("al-step").textContent = "0/0";
}

// ---------- เริ่มแบบทดสอบ ----------

function pickRows() {
  const wanted = currentCount === "all" ? items.length : Math.min(Number(currentCount), items.length);
  return shuffle(items).slice(0, wanted);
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
    wrongIds: [],
    streak: 0,
    answered: false,
  };
  setupCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  playCard.classList.remove("hidden");
  showQuestion();
}

// ---------- คำถาม ----------

// แสดงประโยคโดยเว้นช่องว่างหน้าคำนาม (mode = "blank") หรือเติมคำตอบที่ถูกพร้อมไฮไลต์ (mode = "fill")
function renderSentence(item, mode) {
  sentenceEl.innerHTML = "";
  const slot = document.createElement("span");
  slot.className = mode === "blank" ? "word-blank" : "word-fill";
  slot.textContent = mode === "blank" ? AR_BLANK : item.answer;
  sentenceEl.append(slot, " " + item.predicate);
}

function showQuestion() {
  const item = quiz.rows[quiz.index];
  quiz.answered = false;

  document.getElementById("al-step").textContent = quiz.index + 1 + "/" + quiz.rows.length;
  document.getElementById("al-progress").textContent = gtxt("questionProgress", { i: quiz.index + 1, n: quiz.rows.length });
  document.getElementById("score-now").textContent = quiz.score;

  renderSentence(item, "blank");
  document.getElementById("al-meaning").textContent = item.meaning;
  document.getElementById("al-noun").textContent = item.noun;
  document.getElementById("al-noun-th").textContent = item.th;

  // ตัวเลือก 4 ข้อ: คำตอบที่ถูก + คำตอบที่ผิด 3 แบบ สุ่มลำดับใหม่ทุกครั้ง
  const choices = shuffle([item.answer].concat(item.wrong));
  optionsEl.innerHTML = "";
  choices.forEach((word) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "source-option al-option";
    button.dir = "rtl";
    button.lang = "ar";
    button.textContent = word;
    button.addEventListener("click", () => answer(button, word, item));
    optionsEl.appendChild(button);
  });

  feedbackEl.classList.add("hidden");
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
}

function answer(button, word, item) {
  if (quiz.answered) return;
  quiz.answered = true;
  const isRight = word === item.answer;
  if (isRight) {
    quiz.score += 1;
    quiz.streak = (quiz.streak || 0) + 1;
    if (quiz.streak >= 3) window.gameCombo(quiz.streak);
  } else {
    quiz.wrongIds.push(item.id);
    quiz.streak = 0;
  }

  optionsEl.querySelectorAll(".source-option").forEach((b) => {
    b.disabled = true;
    if (b.textContent === item.answer) b.classList.add("right");
    else if (b === button) b.classList.add("wrong");
  });
  document.getElementById("score-now").textContent = quiz.score;

  // เติมคำตอบที่ถูกกลับเข้าประโยคพร้อมไฮไลต์
  renderSentence(item, "fill");

  if (isRight) {
    feedbackEl.classList.add("hidden");
    feedbackEl.textContent = "";
  } else {
    feedbackEl.classList.remove("hidden");
    feedbackEl.classList.remove("good");
    const letter = item.noun[0];
    const verdict = document.createElement("p");
    verdict.className = "source-verdict";
    verdict.textContent = gtxt("answerWrong") + gtxt("alAnswer", { answer: item.answer, meaning: item.th });
    const rule = document.createElement("p");
    rule.className = "source-detail";
    rule.textContent =
      item.rule === "sun"
        ? gtxt("alRuleSun", { letter, answer: item.answer })
        : gtxt("alRuleMoon", { letter, answer: item.answer });
    const sentence = document.createElement("p");
    sentence.className = "source-detail";
    sentence.textContent = gtxt("alSentence", { answer: item.answer, predicate: item.predicate, meaning: item.meaning });
    feedbackEl.append(verdict, rule, sentence);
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
  const wrongRows = quiz.rows.filter((it) => quiz.wrongIds.includes(it.id));
  if (!wrongRows.length) {
    const li = document.createElement("li");
    li.className = "ok-row";
    li.textContent = gtxt("noWrong");
    wrongList.appendChild(li);
    document.getElementById("practice-btn").disabled = true;
  } else {
    wrongRows.forEach((it) => {
      const li = document.createElement("li");
      li.textContent = it.noun + " (" + it.th + ") → " + it.answer + " · " + it.meaning;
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
  const wrongRows = quiz.rows.filter((it) => quiz.wrongIds.includes(it.id));
  if (!wrongRows.length) return;
  startQuiz(shuffle(wrongRows));
});

document.getElementById("setup-btn").addEventListener("click", showSetup);

document.querySelectorAll("#count-chips .hadith-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    currentCount = chip.dataset.count;
    document.querySelectorAll("#count-chips .hadith-chip").forEach((c) => c.classList.toggle("active", c === chip));
  });
});

// ---------- โหลดข้อมูลโจทย์ ----------

async function load() {
  if (window.alfarisState) await window.alfarisState.load([BEST_KEY]);
  try {
    const response = await fetch("/api/items?view=site");
    if (!response.ok) throw new Error();
    const data = await response.json();
    items = data.alQuiz || [];
  } catch {
    items = [];
  }
  if (items.length) {
    document.querySelector('#count-chips [data-count="all"]').textContent = gtxt("allCount", { n: items.length });
  } else {
    document.querySelector(".game-hint").textContent = gtxt("noDataAl");
    document.getElementById("start-btn").disabled = true;
  }
}

showSetup();
load();
