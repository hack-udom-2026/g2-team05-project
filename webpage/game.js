// ===== แบบทดสอบจับคู่ฮะดีษ: ใช้ข้อมูลชุดเดียวกับคลังฮะดีษ (จาก /api/items) =====
// คำแปลไทยฝั่งซ้าย ตัวบทอาหรับฝั่งขวา สลับลำดับสุ่มทั้งสองฝั่ง — รอบละ 5 คู่
// ถูก +10 ผิด -2 (คะแนนไม่ติดลบ) / เล่นรอบต่อไปไม่ซ้ำข้อเดิมจนกว่าจะครบทุกบทของหมวด

const BEST_KEY = "alfaris_match_best";
const ROUND_SIZE = 5;

const setupCard = document.getElementById("setup-card");
const playCard = document.getElementById("play-card");
const resultCard = document.getElementById("result-card");
const colTh = document.getElementById("col-th");
const colAr = document.getElementById("col-ar");
const stepEl = document.getElementById("match-step");
const scoreEl = document.getElementById("score-now");
const timeEl = document.getElementById("time-now");
const matchCountEl = document.getElementById("match-count");
const matchTotalEl = document.getElementById("match-total");

let pool = [];
let categories = [];
let currentCat = "all";
let currentLevel = "easy";
const usedNos = {}; // ข้อที่เคยออกไปแล้วของแต่ละหมวด (ไม่ซ้ำจนกว่าจะครบ)
let round = null;

function shuffle(rows) {
  const list = [...rows];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function bestScore() {
  return Number(localStorage.getItem(BEST_KEY) || 0);
}

function catPool() {
  return currentCat === "all" ? pool : pool.filter((h) => String(h.cat) === currentCat);
}

function usedSet() {
  if (!usedNos[currentCat]) usedNos[currentCat] = new Set();
  return usedNos[currentCat];
}

// ---------- จอตั้งค่า ----------

function showSetup() {
  stopTimer();
  setupCard.classList.remove("hidden");
  playCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  stepEl.textContent = "0/" + ROUND_SIZE;
  document.getElementById("best-score").textContent = bestScore();
}

// เริ่มแบบทดสอบใหม่จากจอตั้งค่า = เริ่มรอบการันใหม่ของหมวดนั้น
document.getElementById("start-btn").addEventListener("click", () => {
  delete usedNos[currentCat];
  startRound();
});

// รอบต่อไป: ไม่ซ้ำข้อเดิมจนกว่าจะครบทุกบทของหมวด แล้วค่อยเริ่มนับใหม่
document.getElementById("next-btn").addEventListener("click", () => startRound());

// ฝึกเฉพาะข้อที่ผิด: เล่นเฉพาะฮะดีษที่เพิ่งจับผิด (ไม่นับเป็นรอบปกติ)
document.getElementById("practice-btn").addEventListener("click", () => {
  if (!round) return;
  const wrongRows = round.pairs.filter((h) => round.wrongNos.has(h.no));
  if (!wrongRows.length) return;
  startRound(shuffle(wrongRows).slice(0, ROUND_SIZE));
});

document.getElementById("setup-btn").addEventListener("click", showSetup);

// ---------- เริ่มรอบ ----------

function pickPairs() {
  const rows = catPool();
  const used = usedSet();
  let remaining = rows.filter((h) => !used.has(h.no));
  if (!remaining.length) {
    // ครบทุกบทแล้ว เริ่มวนใหม่
    used.clear();
    remaining = [...rows];
  }
  const pairs = shuffle(remaining).slice(0, Math.min(ROUND_SIZE, remaining.length));
  pairs.forEach((h) => used.add(h.no));
  return pairs;
}

function startRound(fixedPairs) {
  const pairs = fixedPairs || pickPairs();
  if (!pairs.length) return;
  round = {
    pairs,
    isPractice: !!fixedPairs,
    thOrder: shuffle(pairs),
    arOrder: shuffle(pairs),
    matchedNos: new Set(),
    wrongNos: new Set(),
    streak: 0,
    wrongCount: 0,
    selected: null,
    score: 0,
    matched: 0,
    startTs: Date.now(),
    timerId: null,
    finished: false,
  };
  setupCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  playCard.classList.remove("hidden");
  matchTotalEl.textContent = pairs.length;
  renderBoard();
  updateHud();
  startTimer();
}

// ---------- กระดานจับคู่ ----------

function renderBoard() {
  const easy = currentLevel === "easy";
  [colTh, colAr].forEach((col) => (col.innerHTML = ""));

  // ฝั่งซ้าย: คำแปลไทย (ระดับง่ายมีชื่อเรื่องกำกับ)
  round.thOrder.forEach((h) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "match-card th";
    card.dataset.side = "th";
    card.dataset.no = h.no;
    if (easy) {
      const tag = document.createElement("span");
      tag.className = "match-title";
      tag.textContent = h.title;
      card.appendChild(tag);
    }
    const text = document.createElement("span");
    text.className = "match-text";
    text.textContent = h.th;
    card.appendChild(text);
    const meta = document.createElement("span");
    meta.className = "match-meta";
    meta.textContent = h.title + " · " + h.source;
    card.appendChild(meta);
    card.addEventListener("click", () => tapCard(card, h, "th"));
    colTh.appendChild(card);
  });

  // ฝั่งขวา: ตัวบทอาหรับ
  round.arOrder.forEach((h) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "match-card ar";
    card.dataset.side = "ar";
    card.dataset.no = h.no;
    const text = document.createElement("span");
    text.className = "match-text";
    text.dir = "rtl";
    text.lang = "ar";
    text.textContent = h.ar;
    card.appendChild(text);
    const meta = document.createElement("span");
    meta.className = "match-meta";
    meta.textContent = h.title + " · " + h.source;
    card.appendChild(meta);
    card.addEventListener("click", () => tapCard(card, h, "ar"));
    colAr.appendChild(card);
  });
}

function cardOf(side, no) {
  const col = side === "ar" ? colAr : colTh;
  return col.querySelector('.match-card[data-no="' + no + '"]');
}

function clearSelection() {
  if (!round || !round.selected) return;
  const card = cardOf(round.selected.side, round.selected.no);
  if (card) card.classList.remove("selected");
  round.selected = null;
}

function tapCard(card, h, side) {
  if (round.finished || round.matchedNos.has(h.no)) return;
  // แตะซ้ำการ์ดที่เลือกอยู่ = ยกเลิกการเลือก
  if (round.selected && round.selected.side === side && round.selected.no === h.no) {
    clearSelection();
    return;
  }
  // แตะการ์ดฝั่งเดิม = ย้ายการเลือก
  if (round.selected && round.selected.side === side) {
    clearSelection();
  }
  if (!round.selected) {
    round.selected = { side, no: h.no };
    card.classList.add("selected");
    return;
  }
  // แตะการ์ดอีกฝั่ง = พยายามจับคู่
  const target = round.selected;
  const targetCard = cardOf(target.side, target.no);
  if (target.no === h.no) {
    // จับถูก: การ์ดเขียว ล็อกไว้ พร้อมชื่อเรื่องและแหล่งที่มา
    round.matchedNos.add(h.no);
    round.matched++;
    round.score += 10;
    round.streak = (round.streak || 0) + 1;
    if (round.streak >= 3) window.gameCombo(round.streak);
    round.selected = null;
    [targetCard, card].forEach((c) => {
      c.classList.remove("selected");
      c.classList.add("matched");
      c.disabled = true;
      c.querySelector(".match-meta").classList.add("show");
    });
    updateHud();
    if (round.matched === round.pairs.length) endRound();
  } else {
    // จับผิด: การ์ดกะพริบสีแดง แล้วให้ลองใหม่
    round.streak = 0;
    round.wrongCount++;
    round.wrongNos.add(target.no);
    round.wrongNos.add(h.no);
    round.score = Math.max(0, round.score - 2);
    round.selected = null;
    [targetCard, card].forEach((c) => {
      c.classList.remove("selected");
      c.classList.add("wrong");
      setTimeout(() => c.classList.remove("wrong"), 500);
    });
    updateHud();
  }
}

function updateHud() {
  scoreEl.textContent = round.score;
  matchCountEl.textContent = round.matched;
  stepEl.textContent = round.matched + "/" + round.pairs.length;
}

// ---------- เวลา ----------

function startTimer() {
  timeEl.classList.remove("danger");
  timeEl.textContent = gtxt("timeZero");
  round.timerId = setInterval(() => {
    timeEl.textContent = gtxt("seconds", { n: Math.floor((Date.now() - round.startTs) / 1000) });
  }, 500);
}

function stopTimer() {
  if (round && round.timerId) {
    clearInterval(round.timerId);
    round.timerId = null;
  }
}

// ---------- จอสรุปผล ----------

function endRound() {
  if (round.finished) return;
  round.finished = true;
  stopTimer();
  clearSelection();
  const seconds = Math.floor((Date.now() - round.startTs) / 1000);
  if (round.score > bestScore()) {
    const value = String(round.score);
    if (window.alfarisState) window.alfarisState.save(BEST_KEY, value);
    else localStorage.setItem(BEST_KEY, value);
  }

  playCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const perfect = round.wrongCount === 0;
  document.getElementById("result-text").textContent = perfect
    ? gtxt("matchPerfect")
    : gtxt("matchComplete", { n: round.pairs.length });
  document.getElementById("result-meta").textContent =
    gtxt("matchMeta", { score: round.score, wrong: round.wrongCount, sec: seconds }) +
    (round.isPractice ? gtxt("practiceRoundSuffix") : "");
  document.getElementById("best-score").textContent = bestScore();

  const wrongList = document.getElementById("wrong-list");
  wrongList.innerHTML = "";
  const wrongRows = round.pairs.filter((h) => round.wrongNos.has(h.no));
  if (!wrongRows.length) {
    const li = document.createElement("li");
    li.className = "ok-row";
    li.textContent = gtxt("noWrongHadith");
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

// ---------- ชิปเลือกหมวด/ระดับ ----------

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

document.querySelectorAll("#level-chips .hadith-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    currentLevel = chip.dataset.level;
    document.querySelectorAll("#level-chips .hadith-chip").forEach((c) => c.classList.toggle("active", c === chip));
  });
});

// ---------- โหลดข้อมูลจากคลัง ----------

async function load() {
  if (window.alfarisState) await window.alfarisState.load([BEST_KEY]);
  document.getElementById("best-score").textContent = bestScore();
  try {
    const response = await fetch("/api/items?view=site");
    if (!response.ok) throw new Error();
    const data = await response.json();
    // เล่นได้เฉพาะฮะดีษที่มีตัวบทและคำแปลครบ
    pool = (data.hadiths || []).filter((h) => !h.pending && h.ar && h.th);
    categories = data.hadithCategories || [];
  } catch {
    pool = [];
    categories = [];
  }
  renderCategoryChips();
  if (!pool.length) {
    document.querySelector(".game-hint").textContent = gtxt("noDataGame");
    document.getElementById("start-btn").disabled = true;
  }
}

showSetup();
load();
