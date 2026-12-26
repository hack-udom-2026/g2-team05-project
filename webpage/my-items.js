// ===== รายการของผู้ใช้: ดึงจาก /api/items แล้วแสดงในทุกหน้า =====
(function () {
  const main = document.querySelector("main.hadith-page");
  if (!main) return;

  const TYPE_LABELS = {
    vocabulary: "คำศัพท์",
    hadith: "หะดีษ",
    word: "คำ",
    lesson: "บทเรียน",
    quiz: "แบบทดสอบ",
    category: "หมวด",
  };

  const section = document.createElement("section");
  section.className = "my-items-section";
  section.id = "my-items-section";

  const title = document.createElement("h2");
  title.className = "section-title";
  title.textContent = "รายการของฉัน";

  const list = document.createElement("ul");
  list.className = "my-items-list";
  list.id = "my-items-list";

  section.append(title, list);
  main.appendChild(section);

  function showMessage(text) {
    const li = document.createElement("li");
    li.className = "my-items-empty";
    li.textContent = text;
    list.textContent = "";
    list.appendChild(li);
  }

  function buildRow(item) {
    const li = document.createElement("li");
    li.className = "my-item";

    const tag = document.createElement("span");
    tag.className = "my-item-tag" + (item.type === "hadith" ? " tag-hadith" : "");
    tag.textContent = TYPE_LABELS[item.type] || item.type || "";

    const arabic = document.createElement("p");
    arabic.className = "my-item-ar";
    arabic.dir = "rtl";
    arabic.lang = "ar";
    arabic.textContent = item.arabic || "";

    const translation = document.createElement("p");
    translation.className = "my-item-th";
    translation.textContent = item.translation || "";

    li.append(tag, arabic, translation);

    if (item.note) {
      const note = document.createElement("p");
      note.className = "my-item-note";
      note.textContent = item.note;
      li.appendChild(note);
    }
    return li;
  }

  const token = localStorage.getItem("alfaris_token");
  if (!token) {
    showMessage("เข้าสู่ระบบเพื่อดูรายการของคุณ");
    return;
  }

  fetch("/api/items", { headers: { Authorization: "Bearer " + token } })
    .then((response) => {
      if (!response.ok) throw new Error();
      return response.json();
    })
    .then((items) => {
      list.textContent = "";
      if (!Array.isArray(items) || items.length === 0) {
        showMessage("ยังไม่มีรายการ — เพิ่มได้ที่หน้าหลัก");
        return;
      }
      items.forEach((item) => list.appendChild(buildRow(item)));
    })
    .catch(() => showMessage("โหลดรายการไม่สำเร็จ"));
})();
