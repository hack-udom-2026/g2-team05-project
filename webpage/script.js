// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const translations = {
  en: {
    subtitle: "STUDYING ARABIC AND HADITH",
    formTitle: "Create your account",
    formSubtitle: "Begin your journey of learning",
    labelName: "FULL NAME",
    labelEmail: "EMAIL",
    labelPassword: "PASSWORD",
    labelConfirm: "CONFIRM PASSWORD",
    termsText: "I agree to the Terms and Privacy Policy",
    createButton: "CREATE ACCOUNT",
    creating: "CREATING...",
    signinPrefix: "Already have an account?",
    signinLink: "Sign in",
    errName: "Please enter your full name",
    errEmail: "Please enter a valid email address",
    errPassword: "Password must be at least 8 characters",
    errConfirm: "Passwords do not match",
    errTerms: "Please accept the Terms and Privacy Policy",
    success: "Account created (temporary - nothing is saved yet)",
  },
  th: {
    subtitle: "เรียนภาษาอาหรับและหะดีษ",
    formTitle: "สร้างบัญชีของคุณ",
    formSubtitle: "เริ่มต้นการเรียนรู้ของคุณ",
    labelName: "ชื่อ-นามสกุล",
    labelEmail: "อีเมล",
    labelPassword: "รหัสผ่าน",
    labelConfirm: "ยืนยันรหัสผ่าน",
    termsText: "ฉันยอมรับข้อกำหนดการใช้บริการและนโยบายความเป็นส่วนตัว",
    createButton: "สร้างบัญชี",
    creating: "กำลังสร้างบัญชี...",
    signinPrefix: "มีบัญชีอยู่แล้ว?",
    signinLink: "เข้าสู่ระบบ",
    errName: "กรุณากรอกชื่อ-นามสกุล",
    errEmail: "กรุณากรอกอีเมลให้ถูกต้อง",
    errPassword: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
    errConfirm: "รหัสผ่านไม่ตรงกัน",
    errTerms: "กรุณายอมรับข้อกำหนดการใช้บริการ",
    success: "สร้างบัญชีสำเร็จ (ชั่วคราว ยังไม่มีการบันทึกจริง)",
  },
  ar: {
    subtitle: "دراسة العربية والحديث",
    formTitle: "أنشئ حسابك",
    formSubtitle: "ابدأ رحلة تعلّمك",
    labelName: "الاسم الكامل",
    labelEmail: "البريد الإلكتروني",
    labelPassword: "كلمة المرور",
    labelConfirm: "تأكيد كلمة المرور",
    termsText: "أوافق على الشروط وسياسة الخصوصية",
    createButton: "إنشاء الحساب",
    creating: "جارٍ الإنشاء...",
    signinPrefix: "لديك حساب بالفعل؟",
    signinLink: "تسجيل الدخول",
    errName: "الرجاء إدخال الاسم الكامل",
    errEmail: "الرجاء إدخال بريد إلكتروني صحيح",
    errPassword: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
    errConfirm: "كلمتا المرور غير متطابقتين",
    errTerms: "الرجاء الموافقة على الشروط",
    success: "تم إنشاء الحساب (مؤقتًا - لا يوجد حفظ فعلي بعد)",
  },
};

let currentLang = "en";

const card = document.getElementById("signup-card");
const form = document.getElementById("signup-form");
const createButton = document.getElementById("create-button");
const formMessage = document.getElementById("form-message");

function setButtonLabel() {
  createButton.textContent = translations[currentLang].createButton;
}

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  card.dir = lang === "ar" ? "rtl" : "ltr";
  card.classList.toggle("lang-ar", lang === "ar");
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-switch button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  clearAllErrors();
  formMessage.classList.remove("show");
  setButtonLabel();
}

document.querySelectorAll(".lang-switch button").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

document.getElementById("signin-link").addEventListener("click", (event) => {
  event.preventDefault();
});

function setError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add("invalid");
  field.querySelector(".error").textContent = message;
}

function clearError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
}

function clearAllErrors() {
  document.querySelectorAll(".field").forEach((field) => field.classList.remove("invalid"));
}

["fullname", "email", "password", "confirmpassword"].forEach((inputId) => {
  document.getElementById(inputId).addEventListener("input", () => clearError("field-" + inputId));
});

document.getElementById("terms").addEventListener("change", () => clearError("field-terms"));

document.querySelectorAll(".eye-button").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.querySelector(".eye-open").classList.toggle("hidden", show);
    button.querySelector(".eye-closed").classList.toggle("hidden", !show);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const t = translations[currentLang];
  clearAllErrors();
  formMessage.classList.remove("show");

  let valid = true;

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmpassword").value;
  const terms = document.getElementById("terms").checked;

  if (fullname === "") {
    setError("field-fullname", t.errName);
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("field-email", t.errEmail);
    valid = false;
  }

  if (password.length < 8) {
    setError("field-password", t.errPassword);
    valid = false;
  }

  if (confirmPassword === "" || confirmPassword !== password) {
    setError("field-confirmpassword", t.errConfirm);
    valid = false;
  }

  if (!terms) {
    setError("field-terms", t.errTerms);
    valid = false;
  }

  if (!valid) return;

  createButton.disabled = true;
  createButton.innerHTML = '<span class="spinner"></span>' + t.creating;

  setTimeout(() => {
    createButton.disabled = false;
    setButtonLabel();
    formMessage.textContent = t.success;
    formMessage.classList.add("show");
  }, 900);
});

setLang("en");

const sparklesLayer = document.getElementById("sparkles");
const sparkleCount = 24;

for (let i = 0; i < sparkleCount; i++) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  const size = 3 + Math.random() * 4;
  const duration = 10 + Math.random() * 10;
  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.width = size + "px";
  sparkle.style.height = size + "px";
  sparkle.style.setProperty("--fd", duration + "s");
  sparkle.style.setProperty("--td", 1.6 + Math.random() * 1.8 + "s");
  sparkle.style.setProperty("--o", 0.35 + Math.random() * 0.45);
  sparkle.style.setProperty("--sway", Math.random() * 40 - 20 + "px");
  sparkle.style.animationDelay = -Math.random() * duration + "s";
  sparklesLayer.appendChild(sparkle);
}
