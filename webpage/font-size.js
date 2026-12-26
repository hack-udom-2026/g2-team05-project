// ===== ขนาดตัวอักษรที่ผู้ใช้เลือก (ใช้ได้ทุกหน้า) =====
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
})();
