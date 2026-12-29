// ===== คลังฮะดีษ: ขอข้อมูลจาก /api/items แล้วแสดงเป็นการ์ด =====
// ตัวบท คำแปล และแหล่งอ้างอิงทั้งหมดมาจาก API เท่านั้น (ไม่แต่งเอง)
// รายการที่ pending = true จะแสดงป้าย "รอตรวจสอบ"

const MEM_KEY = "alfaris_memorized";
const HIDE_KEY = "alfaris_hide_translation";

const listEl = document.getElementById("hadith-list");
const emptyEl = document.getElementById("hadith-empty");
const searchEl = document.getElementById("hadith-search");
const toggleBtn = document.getElementById("toggle-th");
const bodyEl = document.getElementById("hadith-body");

let hadiths = [];
let categories = [];
let currentCat = "all";
let hideTh = localStorage.getItem(HIDE_KEY) === "1";
let memorized = new Set(JSON.parse(localStorage.getItem(MEM_KEY) || "[]"));
let toastTimer = null;

function showToast(text) {
  let toast = document.getElementById("hadith-toast");
  if (!toast) {
    toast = document.createElement("p");
    toast.id = "hadith-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function saveMemorized() {
  const value = JSON.stringify([...memorized]);
  if (window.alfarisState) window.alfarisState.save(MEM_KEY, value);
  else localStorage.setItem(MEM_KEY, value);
}

function updateProgress() {
  const total = hadiths.length;
  document.getElementById("mem-total").textContent = total;
  document.getElementById("mem-count").textContent = memorized.size;
  const pct = total ? Math.round((memorized.size / total) * 100) : 0;
  document.getElementById("mem-pct").textContent = pct + "%";
  document.getElementById("mem-bar").style.width = pct + "%";
}

function applyHideTh() {
  bodyEl.classList.toggle("hide-th", hideTh);
  toggleBtn.textContent = hideTh ? "แสดงคำแปล" : "ซ่อนคำแปล";
}

function matchesSearch(h, query) {
  if (query === "") return true;
  return (
    String(h.no) === query ||
    (h.title || "").includes(query) ||
    (h.th || "").includes(query)
  );
}

function makeButton(className, label) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  const span = document.createElement("span");
  span.textContent = label;
  button.appendChild(span);
  return button;
}

function buildCard(h) {
  const card = document.createElement("article");
  card.className = "hcard" + (h.pending ? " pending" : "") + (memorized.has(h.no) ? " memorized" : "");

  const head = document.createElement("div");
  head.className = "hcard-head";
  const no = document.createElement("span");
  no.className = "hcard-no";
  no.textContent = h.no;
  const title = document.createElement("h3");
  title.className = "hcard-title";
  title.textContent = h.pending ? "รอตรวจสอบ" : h.title || "ฮะดีษที่ " + h.no;
  head.append(no, title);
  if (h.grade) {
    const grade = document.createElement("span");
    grade.className = "hcard-grade";
    grade.textContent = h.grade;
    head.appendChild(grade);
  }
  card.appendChild(head);

  const ar = document.createElement("p");
  ar.className = "hcard-ar";
  ar.dir = "rtl";
  ar.lang = "ar";
  ar.textContent = h.ar || "ตัวบทภาษาอาหรับ: รอตรวจสอบ";
  card.appendChild(ar);

  const actions = document.createElement("div");
  actions.className = "hcard-actions";
  const copyBtn = makeButton("hcard-btn", "คัดลอก");
  copyBtn.disabled = !!h.pending;
  copyBtn.addEventListener("click", () => copyHadith(h));
  const memBtn = makeButton("hcard-btn mem" + (memorized.has(h.no) ? " active" : ""), memorized.has(h.no) ? "ท่องจำแล้ว ✓" : "ท่องจำแล้ว");
  memBtn.addEventListener("click", () => {
    if (!window.alfarisLoggedIn()) {
      window.showSignupRequired();
      return;
    }
    if (memorized.has(h.no)) memorized.delete(h.no);
    else memorized.add(h.no);
    saveMemorized();
    updateProgress();
    renderList();
  });
  actions.append(copyBtn, memBtn);
  card.appendChild(actions);

  const th = document.createElement("p");
  th.className = "hcard-th";
  th.textContent = h.th || "คำแปลภาษาไทย: รอตรวจสอบ";
  card.appendChild(th);

  if (h.source || h.grade) {
    const source = document.createElement("p");
    source.className = "hcard-source";
    source.textContent = "ที่มา: " + h.source + " หมายเลข " + h.no + (h.grade ? " · ระดับ: " + h.grade : "");
    card.appendChild(source);
  }

  if (h.pending) {
    const note = document.createElement("p");
    note.className = "hcard-pending";
    note.textContent = "รอตรวจสอบ — ยังไม่ได้เติมตัวบทจากไฟล์ PDF";
    card.appendChild(note);
  }

  return card;
}

function currentList() {
  const query = searchEl.value.trim();
  return hadiths.filter(
    (h) => (currentCat === "all" || String(h.cat) === currentCat) && matchesSearch(h, query)
  );
}

function renderList() {
  listEl.innerHTML = "";
  const rows = currentList();
  rows.forEach((h) => listEl.appendChild(buildCard(h)));
  emptyEl.classList.toggle("hidden", rows.length > 0);
}

async function copyHadith(h) {
  const text = [
    "ฮะดีษที่ " + h.no + (h.title ? " — " + h.title : ""),
    "",
    "ตัวบท:",
    h.ar,
    "",
    "คำแปล:",
    h.th,
    "",
    "ที่มา: " + h.source + " หมายเลข " + h.no + (h.grade ? " (" + h.grade + ")" : ""),
    "— คัดลอกจากเว็บ AL-FARIS",
  ].join("\n");

  try {
    await navigator.clipboard.writeText(text);
    showToast("คัดลอกฮะดีษแล้ว");
  } catch {
    const box = document.createElement("textarea");
    box.value = text;
    document.body.appendChild(box);
    box.select();
    document.execCommand("copy");
    box.remove();
    showToast("คัดลอกฮะดีษแล้ว");
  }
}

function selectCategory(cat, chip) {
  currentCat = cat;
  document.querySelectorAll("#hadith-chips .hadith-chip").forEach((c) => c.classList.toggle("active", c === chip));
  renderList();
}

// สร้างปุ่มเลือกหมวดจากรายการที่ API ส่งมา (ไม่ฝังรายการหมวดไว้ในไฟล์หน้าเว็บ)
function renderCategoryChips() {
  const wrap = document.getElementById("hadith-chips");
  wrap.innerHTML = "";
  const addChip = (cat, label) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "hadith-chip" + (String(currentCat) === String(cat) ? " active" : "");
    chip.dataset.cat = cat;
    chip.textContent = label;
    chip.addEventListener("click", () => selectCategory(cat, chip));
    wrap.appendChild(chip);
  };
  addChip("all", "ทั้งหมด (" + hadiths.length + ")");
  categories.forEach((c) => {
    const count = hadiths.filter((h) => String(h.cat) === String(c.id)).length;
    addChip(String(c.id), "หมวด " + c.id + " (" + count + ")");
  });
}

searchEl.addEventListener("input", renderList);

toggleBtn.addEventListener("click", () => {
  hideTh = !hideTh;
  const value = hideTh ? "1" : "0";
  if (window.alfarisState) window.alfarisState.save(HIDE_KEY, value);
  else localStorage.setItem(HIDE_KEY, value);
  applyHideTh();
});

async function load() {
  if (window.alfarisState) {
    await window.alfarisState.load([MEM_KEY, HIDE_KEY]);
    hideTh = localStorage.getItem(HIDE_KEY) === "1";
    try {
      memorized = new Set(JSON.parse(localStorage.getItem(MEM_KEY) || "[]"));
    } catch {
      memorized = new Set();
    }
  }
  try {
    const response = await fetch("/api/items?view=site");
    if (!response.ok) throw new Error();
    const data = await response.json();
    hadiths = data.hadiths || [];
    categories = data.hadithCategories || [];
  } catch {
    hadiths = [];
    categories = [];
  }
  document.getElementById("hadith-total").textContent = hadiths.length;
  // เปิดหน้าด้วยลิงก์ ?cat=N (จากรายการหมวดในหน้าแรก) ให้กรองหมวดนั้นทันที
  const urlCat = new URLSearchParams(window.location.search).get("cat");
  if (categories.some((c) => String(c.id) === urlCat)) {
    currentCat = urlCat;
  }
  renderCategoryChips();
  updateProgress();
  applyHideTh();
  renderList();
}

load();
