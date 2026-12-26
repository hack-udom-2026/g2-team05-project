// ===== ขนาดตัวอักษรที่ผู้ใช้เลือก + ตรวจสิทธิ์การใช้งานฟีเจอร์ (ใช้ได้ทุกหน้า) =====
(function () {
  const KEY = "alfaris_font_size";
  function normalize(value) {
    if (value === "small") return 15;
    if (value === "normal") return 16;
    if (value === "large") return 18;
    const num = Number(value);
    if (value !== null && value !== "" && Number.isFinite(num)) {
      return Math.min(50, Math.max(11, Math.round(num)));
    }
    return 16;
  }
  const size = normalize(localStorage.getItem(KEY));
  document.documentElement.dataset.font = String(size);
  document.documentElement.style.setProperty("--font-scale", String(size / 16));

  const FEATURE_PAGES = ["vocab-game.html", "al.html", "game.html", "source.html", "word.html"];

  function isFeaturePath(href) {
    const clean = String(href || "").split("?")[0].split("#")[0];
    const file = clean.split("/").pop();
    return FEATURE_PAGES.includes(file);
  }

  window.alfarisLoggedIn = function () {
    return !!localStorage.getItem("alfaris_token");
  };

  let modal = null;

  window.showSignupRequired = function (locked) {
    if (modal) return;
    modal = document.createElement("div");
    modal.id = "signup-required-modal";
    modal.className = "sheet";
    const card = document.createElement("div");
    card.className = "sheet-card";
    const title = document.createElement("h3");
    title.className = "sheet-title";
    title.textContent = "สมัครสมาชิกก่อนใช้งาน";
    const text = document.createElement("p");
    text.className = "signup-required-text";
    text.textContent = "คุณยังไม่ได้เข้าสู่ระบบ — สมัครสมาชิกหรือเข้าสู่ระบบก่อนใช้งานฟีเจอร์นี้";
    const actions = document.createElement("div");
    actions.className = "sheet-actions";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "sheet-cancel";
    cancel.textContent = locked ? "กลับหน้าหลัก" : "ไว้ก่อน";
    const go = document.createElement("button");
    go.type = "button";
    go.className = "sheet-save";
    go.textContent = "สมัคร / เข้าสู่ระบบ";
    cancel.addEventListener("click", () => {
      if (locked) {
        window.location.href = "home.html";
        return;
      }
      modal.remove();
      modal = null;
    });
    go.addEventListener("click", () => {
      window.location.href = "index.html";
    });
    modal.addEventListener("click", (event) => {
      if (event.target !== modal || locked) return;
      modal.remove();
      modal = null;
    });
    actions.append(cancel, go);
    card.append(title, text, actions);
    modal.appendChild(card);
    document.body.appendChild(modal);
  };

  document.addEventListener(
    "click",
    (event) => {
      if (window.alfarisLoggedIn()) return;
      const link = event.target.closest ? event.target.closest("a[href]") : null;
      if (!link || !isFeaturePath(link.getAttribute("href"))) return;
      event.preventDefault();
      event.stopPropagation();
      window.showSignupRequired(false);
    },
    true
  );

  if (isFeaturePath(window.location.href) && !window.alfarisLoggedIn()) {
    const main = document.querySelector("main");
    if (main) main.inert = true;
    window.showSignupRequired(true);
  }
})();
