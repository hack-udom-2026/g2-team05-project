// ===== คลังคำศัพท์และหะดีษของฉัน: เพิ่ม/แก้ไข/ลบ ผ่าน /api/items =====
const STUDY_API = "/api/items";
const TOKEN_KEY = "alfaris_token";

const studyForm = document.getElementById("study-form");
const studyType = document.getElementById("study-type");
const studyArabicInput = document.getElementById("study-arabic");
const studyTranslationInput = document.getElementById("study-translation");
const studyNoteInput = document.getElementById("study-note");
const studySaveButton = document.getElementById("study-save-button");
const studyCancelButton = document.getElementById("study-cancel-button");
const studyList = document.getElementById("study-list");
const studyMessage = document.getElementById("study-message");
const studyTotal = document.getElementById("study-total");

let studyItems = [];
let editingStudyId = null;

function authHeaders() {
  return { Authorization: "Bearer " + localStorage.getItem(TOKEN_KEY) };
}

function clearStudyMessage() {
  studyMessage.classList.remove("show", "error");
}

function showStudyMessage(text, isError) {
  studyMessage.textContent = text;
  studyMessage.classList.toggle("error", isError);
  studyMessage.classList.add("show");
}

function setStudyError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add("invalid");
  field.querySelector(".error").textContent = message;
}

function clearStudyError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
}

function clearStudyErrors() {
  clearStudyError("field-study-arabic");
  clearStudyError("field-study-translation");
}

function updateStudyFormMode() {
  const editing = editingStudyId !== null;
  studySaveButton.textContent = editing ? "บันทึกการแก้ไข" : "เพิ่มรายการ";
  studyCancelButton.classList.toggle("hidden", !editing);
}

function renderStudyItems() {
  studyList.textContent = "";
  studyTotal.textContent = studyItems.length;
  if (!localStorage.getItem(TOKEN_KEY)) {
    const li = document.createElement("li");
    li.className = "study-empty";
    li.textContent = "เข้าสู่ระบบเพื่อดูรายการของคุณ";
    studyList.appendChild(li);
    return;
  }
  if (studyItems.length === 0) {
    const li = document.createElement("li");
    li.className = "study-empty";
    li.textContent = "ยังไม่มีรายการ — เพิ่มคำศัพท์หรือหะดีษแรกของคุณด้านบน";
    studyList.appendChild(li);
    return;
  }
  for (const item of studyItems) {
    const li = document.createElement("li");
    li.className = "study-item";

    const header = document.createElement("div");
    header.className = "study-item-header";

    const typeTag = document.createElement("span");
    typeTag.className = "study-tag " + (item.type === "hadith" ? "tag-hadith" : "tag-vocab");
    typeTag.textContent = item.type === "hadith" ? "หะดีษ" : "คำศัพท์";

    const actions = document.createElement("span");
    actions.className = "study-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "study-mini-button";
    editButton.textContent = "แก้ไข";
    editButton.addEventListener("click", () => startEditStudyItem(item.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "study-mini-button danger";
    deleteButton.textContent = "ลบ";
    deleteButton.addEventListener("click", () => deleteStudyItem(item.id));

    actions.append(editButton, deleteButton);
    header.append(typeTag, actions);

    const arabic = document.createElement("span");
    arabic.className = "study-arabic";
    arabic.dir = "rtl";
    arabic.lang = "ar";
    arabic.textContent = item.arabic;

    const translation = document.createElement("div");
    translation.className = "study-translation";
    translation.textContent = item.translation;

    li.append(header, arabic, translation);

    if (item.note) {
      const note = document.createElement("div");
      note.className = "study-note";
      note.textContent = item.note;
      li.appendChild(note);
    }
    studyList.appendChild(li);
  }
}

async function loadStudyItems() {
  if (!localStorage.getItem(TOKEN_KEY)) {
    studyItems = [];
    renderStudyItems();
    return;
  }
  try {
    const response = await fetch(STUDY_API, { headers: authHeaders() });
    if (!response.ok) throw new Error();
    const data = await response.json();
    studyItems = Array.isArray(data) ? data : [];
  } catch {
    studyItems = [];
  }
  renderStudyItems();
}

function startEditStudyItem(id) {
  const item = studyItems.find((row) => row.id === id);
  if (!item) return;
  editingStudyId = id;
  studyType.value = item.type === "hadith" ? "hadith" : "vocabulary";
  studyArabicInput.value = item.arabic;
  studyTranslationInput.value = item.translation;
  studyNoteInput.value = item.note || "";
  clearStudyErrors();
  clearStudyMessage();
  updateStudyFormMode();
  studyArabicInput.focus();
}

function resetStudyForm() {
  editingStudyId = null;
  studyForm.reset();
  clearStudyErrors();
  updateStudyFormMode();
}

async function deleteStudyItem(id) {
  const item = studyItems.find((row) => row.id === id);
  if (!item) return;
  if (!confirm("ยืนยันการลบรายการนี้?\n\n" + item.arabic + "\n" + item.translation)) return;
  try {
    const response = await fetch(STUDY_API + "/" + id, { method: "DELETE", headers: authHeaders() });
    if (!response.ok) throw new Error();
    if (editingStudyId === id) resetStudyForm();
    await loadStudyItems();
    showStudyMessage("บันทึกแล้ว", false);
  } catch {
    showStudyMessage("บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง", true);
  }
}

studyForm.addEventListener("click", (event) => {
  if (window.alfarisLoggedIn()) return;
  event.preventDefault();
  window.showSignupRequired();
}, true);

studyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!window.alfarisLoggedIn()) {
    window.showSignupRequired();
    return;
  }
  clearStudyErrors();
  clearStudyMessage();

  const type = studyType.value === "hadith" ? "hadith" : "vocabulary";
  const arabic = studyArabicInput.value.trim();
  const translation = studyTranslationInput.value.trim();
  const note = studyNoteInput.value.trim();

  if (arabic === "") setStudyError("field-study-arabic", "กรุณากรอกข้อความภาษาอาหรับ");
  if (translation === "") setStudyError("field-study-translation", "กรุณากรอกคำแปล");
  if (arabic === "" || translation === "") return;

  const editing = editingStudyId !== null;
  studySaveButton.disabled = true;
  try {
    const response = await fetch(editing ? STUDY_API + "/" + editingStudyId : STUDY_API, {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ type, arabic, translation, note }),
    });
    if (!response.ok) {
      let data = {};
      try {
        data = await response.json();
      } catch {}
      if (data.error === "inappropriate_text") {
        showStudyMessage("กรุณาใช้ถ้อยคำสุภาพ — ระบบไม่อนุญาตคำที่ไม่เหมาะสม", true);
        return;
      }
      throw new Error();
    }
    resetStudyForm();
    await loadStudyItems();
    showStudyMessage("บันทึกแล้ว", false);
  } catch {
    showStudyMessage("บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง", true);
  } finally {
    studySaveButton.disabled = false;
    updateStudyFormMode();
  }
});

studyArabicInput.addEventListener("input", () => clearStudyError("field-study-arabic"));
studyTranslationInput.addEventListener("input", () => clearStudyError("field-study-translation"));
studyCancelButton.addEventListener("click", () => {
  resetStudyForm();
  clearStudyMessage();
});

updateStudyFormMode();
loadStudyItems();
