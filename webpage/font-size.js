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

  const savedTheme = localStorage.getItem("alfaris_theme") || "system";
  const resolvedTheme = savedTheme === "system"
    ? (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
    : savedTheme;
  document.documentElement.dataset.theme = resolvedTheme;

  const FEATURE_PAGES = ["vocab-game.html", "al.html", "game.html", "source.html", "word.html"];

  function isFeaturePath(href) {
    const clean = String(href || "").split("?")[0].split("#")[0];
    const file = clean.split("/").pop();
    return FEATURE_PAGES.includes(file);
  }

  window.alfarisLoggedIn = function () {
    return !!localStorage.getItem("alfaris_token");
  };

  let statePromise = null;
  let stateMap = {};

  function setLocalValue(key, value) {
    if (value === undefined) return;
    localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
  }

  function stateHeaders() {
    const token = localStorage.getItem("alfaris_token");
    if (!token) return null;
    return { "Content-Type": "application/json", Authorization: "Bearer " + token };
  }

  function fetchStateRows() {
    const token = localStorage.getItem("alfaris_token");
    if (!token) return Promise.resolve({});
    if (!statePromise) {
      statePromise = fetch("/api/items?type=state", { headers: { Authorization: "Bearer " + token } })
        .then((response) => (response.ok ? response.json() : []))
        .then((rows) => {
          const map = {};
          if (Array.isArray(rows)) {
            rows.forEach((row) => {
              if (row && row.type === "state" && typeof row.key === "string") {
                map[row.key] = row.value;
                setLocalValue(row.key, row.value);
              }
            });
          }
          stateMap = map;
          return map;
        })
        .catch(() => ({}));
    }
    return statePromise;
  }

  async function stateLoad(keys) {
    const map = await fetchStateRows();
    const list = Array.isArray(keys) ? keys : keys ? [keys] : [];
    for (const key of list) {
      if (Object.prototype.hasOwnProperty.call(map, key)) continue;
      const local = localStorage.getItem(key);
      if (local !== null) {
        stateMap[key] = local;
        await stateSave(key, local);
      }
    }
    return map;
  }

  function stateSave(key, value) {
    setLocalValue(key, value);
    const headers = stateHeaders();
    if (!headers) return Promise.resolve(false);
    stateMap[key] = value;
    return fetch("/api/items", {
      method: "POST",
      headers,
      body: JSON.stringify({ type: "state", key, value }),
    })
      .then((response) => response.ok)
      .catch(() => false);
  }

  window.alfarisState = { load: stateLoad, save: stateSave };

  const enterIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/></svg>';
  const exitIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/></svg>';

  const fullscreenButton = document.createElement("button");
  fullscreenButton.type = "button";
  fullscreenButton.id = "fullscreen-toggle";
  fullscreenButton.className = "fullscreen-toggle";

  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function updateFullscreenButton() {
    const active = !!fullscreenElement();
    fullscreenButton.innerHTML = active ? exitIcon : enterIcon;
    const label = active ? "ออกจากเต็มจอ" : "เต็มจอ";
    fullscreenButton.setAttribute("aria-label", label);
    fullscreenButton.title = label;
  }

  const FS_KEY = "alfaris_fullscreen";
  const fullscreenWanted = () => localStorage.getItem(FS_KEY) !== "off";

  function enterFullscreen() {
    if (fullscreenElement()) return;
    const root = document.documentElement;
    const request = root.requestFullscreen || root.webkitRequestFullscreen;
    if (!request) return;
    const result = request.call(root);
    if (result && result.catch) result.catch(() => {});
  }

  function exitFullscreen() {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (!exit) return;
    const result = exit.call(document);
    if (result && result.catch) result.catch(() => {});
  }

  fullscreenButton.addEventListener("click", () => {
    if (fullscreenElement()) {
      stateSave(FS_KEY, "off");
      exitFullscreen();
    } else {
      stateSave(FS_KEY, "on");
      enterFullscreen();
    }
  });

  function handleFullscreenChange() {
    stateSave(FS_KEY, fullscreenElement() ? "on" : "off");
    updateFullscreenButton();
  }
  document.addEventListener("fullscreenchange", handleFullscreenChange);
  document.addEventListener("webkitfullscreenchange", handleFullscreenChange);

  // เข้าเว็บครั้งแรก: ขอเต็มจอทันทีที่มีการแตะ/คลิกครั้งแรก (เบราว์เซอร์ไม่อนุญาตให้ขอเองตอนโหลดหน้า)
  function autoFullscreen(event) {
    if (event.target && event.target.closest && event.target.closest("#fullscreen-toggle")) return;
    if (!fullscreenWanted() || fullscreenElement()) return;
    enterFullscreen();
  }
  document.addEventListener("click", autoFullscreen, true);
  document.addEventListener("keydown", autoFullscreen, true);

  updateFullscreenButton();

  const FONT_MIN = 11;
  const FONT_MAX = 50;
  const FONT_STEP = 2;
  const minusIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/></svg>';
  const plusIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>';

  const zoomControls = document.createElement("div");
  zoomControls.className = "zoom-controls";
  const zoomOutButton = document.createElement("button");
  zoomOutButton.type = "button";
  zoomOutButton.id = "zoom-out";
  zoomOutButton.className = "icon-button zoom-button";
  zoomOutButton.innerHTML = minusIcon;
  zoomOutButton.setAttribute("aria-label", "ย่อหน้าจอ");
  zoomOutButton.title = "ย่อหน้าจอ";
  const zoomInButton = document.createElement("button");
  zoomInButton.type = "button";
  zoomInButton.id = "zoom-in";
  zoomInButton.className = "icon-button zoom-button";
  zoomInButton.innerHTML = plusIcon;
  zoomInButton.setAttribute("aria-label", "ขยายหน้าจอ");
  zoomInButton.title = "ขยายหน้าจอ";
  zoomControls.append(zoomOutButton, zoomInButton);

  function clampFontSize(value) {
    const num = Number(value);
    if (!Number.isFinite(num)) return 16;
    return Math.min(FONT_MAX, Math.max(FONT_MIN, Math.round(num)));
  }

  function syncZoomButtons() {
    const size = clampFontSize(normalize(localStorage.getItem(KEY)));
    zoomOutButton.disabled = size <= FONT_MIN;
    zoomInButton.disabled = size >= FONT_MAX;
  }

  function changeFontSize(delta) {
    const range = document.getElementById("font-size-range");
    const current = clampFontSize(range ? range.value : normalize(localStorage.getItem(KEY)));
    const next = clampFontSize(current + delta);
    if (next === current) return syncZoomButtons();
    if (range) {
      range.value = String(next);
      range.dispatchEvent(new Event("input", { bubbles: true }));
      range.dispatchEvent(new Event("change", { bubbles: true }));
    } else {
      stateSave(KEY, String(next));
      document.documentElement.dataset.font = String(next);
      document.documentElement.style.setProperty("--font-scale", String(next / 16));
    }
    syncZoomButtons();
  }

  zoomOutButton.addEventListener("click", () => changeFontSize(-FONT_STEP));
  zoomInButton.addEventListener("click", () => changeFontSize(FONT_STEP));
  document.addEventListener("input", (event) => {
    if (event.target && event.target.id === "font-size-range") syncZoomButtons();
  });
  syncZoomButtons();

  const topbarSlot = document.querySelector(".home-topbar .topbar-right") || document.querySelector(".hadith-topbar") || document.querySelector(".signup-card");
  if (topbarSlot) {
    topbarSlot.appendChild(zoomControls);
    topbarSlot.appendChild(fullscreenButton);
  } else {
    document.body.appendChild(zoomControls);
    document.body.appendChild(fullscreenButton);
  }

  let modal = null;

  const SIGNUP_TEXT = {
    en: {
      title: "Sign up to continue",
      text: "You are not signed in — please sign up or sign in before using this feature.",
      back: "Back to home",
      later: "Later",
      go: "Sign up / Sign in",
    },
    th: {
      title: "สมัครสมาชิกก่อนใช้งาน",
      text: "คุณยังไม่ได้เข้าสู่ระบบ — สมัครสมาชิกหรือเข้าสู่ระบบก่อนใช้งานฟีเจอร์นี้",
      back: "กลับหน้าหลัก",
      later: "ไว้ก่อน",
      go: "สมัคร / เข้าสู่ระบบ",
    },
    ar: {
      title: "سجّل قبل المتابعة",
      text: "لم تسجّل الدخول بعد — يرجى إنشاء حساب أو تسجيل الدخول قبل استخدام هذه الميزة.",
      back: "العودة إلى الرئيسية",
      later: "لاحقًا",
      go: "إنشاء حساب / تسجيل الدخول",
    },
  };

  window.showSignupRequired = function (locked) {
    if (modal) return;
    const lang = localStorage.getItem("alfaris_lang") || "en";
    const copy = SIGNUP_TEXT[lang] || SIGNUP_TEXT.en;
    modal = document.createElement("div");
    modal.id = "signup-required-modal";
    modal.className = "sheet";
    const card = document.createElement("div");
    card.className = "sheet-card";
    const title = document.createElement("h3");
    title.className = "sheet-title";
    title.textContent = copy.title;
    const text = document.createElement("p");
    text.className = "signup-required-text";
    text.textContent = copy.text;
    const actions = document.createElement("div");
    actions.className = "sheet-actions";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "sheet-cancel";
    cancel.textContent = locked ? copy.back : copy.later;
    const go = document.createElement("button");
    go.type = "button";
    go.className = "sheet-save";
    go.textContent = copy.go;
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

  function applyStoredPreferences() {
    const size = normalize(localStorage.getItem(KEY));
    document.documentElement.dataset.font = String(size);
    document.documentElement.style.setProperty("--font-scale", String(size / 16));
    const savedTheme = localStorage.getItem("alfaris_theme") || "system";
    const resolvedTheme = savedTheme === "system"
      ? (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
      : savedTheme;
    document.documentElement.dataset.theme = resolvedTheme;
    syncZoomButtons();
  }

  if (window.alfarisLoggedIn()) {
    stateLoad(["alfaris_theme", "alfaris_lang", "alfaris_font_size", "alfaris_fullscreen"]).then(applyStoredPreferences);
  }
})();
