// ===== คลังคำศัพท์ภาษาอาหรับ: ขอข้อมูลจาก /api/items แล้วแสดงเป็นการ์ด 9 ใบ (หมวดละ 20 คำ) =====
// ทุกคำมีเครื่องหมายสระ (التشكيل) และคำแปลภาษาไทย ตามข้อมูลในไฟล์เท่านั้น
// กดหัวใจมุมขวาบนของแต่ละคำเพื่อบันทึกเป็นรายการโปรด (เก็บไว้ในเครื่องเหมือนระบบท่องจำฮะดีษ)

const wrap = document.getElementById("vocab-cards");
const FAV_KEY = "alfaris_vocab_favorites";
let favorites = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));

function saveFavorites() {
  const value = JSON.stringify([...favorites]);
  if (window.alfarisState) window.alfarisState.save(FAV_KEY, value);
  else localStorage.setItem(FAV_KEY, value);
}

function makeFavButton(word) {
  const fav = document.createElement("button");
  fav.type = "button";
  fav.className = "vposter-fav" + (favorites.has(word.ar) ? " active" : "");
  fav.setAttribute("aria-label", "บันทึกเป็นรายการโปรด");
  fav.setAttribute("aria-pressed", favorites.has(word.ar) ? "true" : "false");
  fav.innerHTML =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  fav.addEventListener("click", () => {
    if (!window.alfarisLoggedIn()) {
      window.showSignupRequired();
      return;
    }
    if (favorites.has(word.ar)) favorites.delete(word.ar);
    else favorites.add(word.ar);
    saveFavorites();
    const isFav = favorites.has(word.ar);
    fav.classList.toggle("active", isFav);
    fav.setAttribute("aria-pressed", isFav ? "true" : "false");
  });
  return fav;
}

async function load() {
  if (window.alfarisState) {
    await window.alfarisState.load([FAV_KEY]);
    try {
      favorites = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || "[]"));
    } catch {
      favorites = new Set();
    }
  }
  try {
    const response = await fetch("/api/items?view=site");
    if (!response.ok) throw new Error();
    const data = await response.json();
    const categories = data.vocabCategories || [];
    document.getElementById("vocab-total").textContent = categories.reduce((sum, cat) => sum + cat.words.length, 0);

    wrap.innerHTML = "";
    categories.forEach((cat) => {
      const card = document.createElement("article");
      card.className = "vocab-poster";

      const head = document.createElement("div");
      head.className = "vposter-head";
      const arName = document.createElement("p");
      arName.className = "vposter-ar-title";
      arName.dir = "rtl";
      arName.lang = "ar";
      arName.textContent = cat.ar;
      const thName = document.createElement("p");
      thName.className = "vposter-th-title";
      thName.textContent = cat.no + ". " + cat.th + " · " + cat.words.length + " คำ";
      head.append(arName, thName);
      card.appendChild(head);

      const grid = document.createElement("div");
      grid.className = "vposter-grid";
      cat.words.forEach((word, i) => {
        const cell = document.createElement("div");
        cell.className = "vposter-cell";
        const no = document.createElement("span");
        no.className = "vposter-no";
        no.textContent = i + 1;
        const arWord = document.createElement("p");
        arWord.className = "vposter-word";
        arWord.dir = "rtl";
        arWord.lang = "ar";
        arWord.textContent = word.ar;
        const thWord = document.createElement("p");
        thWord.className = "vposter-meaning";
        thWord.textContent = word.th;
        cell.append(no, makeFavButton(word), arWord, thWord);
        grid.appendChild(cell);
      });
      card.appendChild(grid);

      const foot = document.createElement("p");
      foot.className = "vposter-foot";
      foot.textContent = "AL-FARIS";
      card.appendChild(foot);
      wrap.appendChild(card);
    });
  } catch {
    document.getElementById("vocab-total").textContent = "0";
  }
}

load();
