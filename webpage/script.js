// JavaScript: สิ่งที่เกิดขึ้นตอนกด

const translations = {
  en: {
    subtitle: "STUDYING ARABIC AND HADITH",
    formTitle: "Create your account",
    formSubtitle: "Begin your journey of learning",
    loginTitle: "Welcome back",
    loginSubtitle: "Sign in to continue your journey",
    tabSignin: "SIGN IN",
    tabCreate: "CREATE ACCOUNT",
    labelName: "FULL NAME",
    labelEmail: "EMAIL",
    labelPassword: "PASSWORD",
    labelConfirm: "CONFIRM PASSWORD",
    termsText: "I agree to the Terms and Privacy Policy",
    createButton: "CREATE ACCOUNT",
    creating: "CREATING...",
    signinButton: "SIGN IN",
    signinLoading: "SIGNING IN...",
    signinPrefix: "Already have an account?",
    signinLink: "Sign in",
    createPrefix: "Don't have an account?",
    createLink: "Create one",
    skipSignup: "Skip signup",
    errName: "Please enter your full name",
    errEmail: "Please enter a valid email address",
    errPassword: "Password must be at least 8 characters",
    errConfirm: "Passwords do not match",
    errTerms: "Please accept the Terms and Privacy Policy",
    errPasswordRequired: "Please enter your password",
    errEmailTaken: "This email is already registered",
    errInvalidLogin: "Wrong email or password",
    errInvalidInput: "Please check your details (password must be at least 8 characters)",
    errInappropriate: "Please use polite language — inappropriate words are not allowed",
    errServer: "Something went wrong, please try again",
  },
  th: {
    subtitle: "เรียนภาษาอาหรับและหะดีษ",
    formTitle: "สร้างบัญชีของคุณ",
    formSubtitle: "เริ่มต้นการเรียนรู้ของคุณ",
    loginTitle: "ยินดีต้อนรับกลับ",
    loginSubtitle: "เข้าสู่ระบบเพื่อเรียนต่อ",
    tabSignin: "เข้าสู่ระบบ",
    tabCreate: "สร้างบัญชี",
    labelName: "ชื่อ-นามสกุล",
    labelEmail: "อีเมล",
    labelPassword: "รหัสผ่าน",
    labelConfirm: "ยืนยันรหัสผ่าน",
    termsText: "ฉันยอมรับข้อกำหนดการใช้บริการและนโยบายความเป็นส่วนตัว",
    createButton: "สร้างบัญชี",
    creating: "กำลังสร้างบัญชี...",
    signinButton: "เข้าสู่ระบบ",
    signinLoading: "กำลังเข้าสู่ระบบ...",
    signinPrefix: "มีบัญชีอยู่แล้ว?",
    signinLink: "เข้าสู่ระบบ",
    createPrefix: "ยังไม่มีบัญชี?",
    createLink: "สร้างบัญชี",
    skipSignup: "ข้ามการสมัคร",
    errName: "กรุณากรอกชื่อ-นามสกุล",
    errEmail: "กรุณากรอกอีเมลให้ถูกต้อง",
    errPassword: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
    errConfirm: "รหัสผ่านไม่ตรงกัน",
    errTerms: "กรุณายอมรับข้อกำหนดการใช้บริการ",
    errPasswordRequired: "กรุณากรอกรหัสผ่าน",
    errEmailTaken: "อีเมลนี้ถูกใช้สมัครแล้ว",
    errInvalidLogin: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
    errInvalidInput: "กรุณาตรวจข้อมูลอีกครั้ง (รหัสผ่านอย่างน้อย 8 ตัวอักษร)",
    errInappropriate: "ตรวจพบคำไม่เหมาะสม กรุณาใช้ถ้อยคำสุภาพ",
    errServer: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง",
  },
  ar: {
    subtitle: "دراسة العربية والحديث",
    formTitle: "أنشئ حسابك",
    formSubtitle: "ابدأ رحلة تعلّمك",
    loginTitle: "مرحبًا بعودتك",
    loginSubtitle: "سجّل الدخول لمواصلة رحلتك",
    tabSignin: "تسجيل الدخول",
    tabCreate: "إنشاء الحساب",
    labelName: "الاسم الكامل",
    labelEmail: "البريد الإلكتروني",
    labelPassword: "كلمة المرور",
    labelConfirm: "تأكيد كلمة المرور",
    termsText: "أوافق على الشروط وسياسة الخصوصية",
    createButton: "إنشاء الحساب",
    creating: "جارٍ الإنشاء...",
    signinButton: "تسجيل الدخول",
    signinLoading: "جارٍ تسجيل الدخول...",
    signinPrefix: "لديك حساب بالفعل؟",
    signinLink: "تسجيل الدخول",
    createPrefix: "ليس لديك حساب؟",
    createLink: "أنشئ حسابًا",
    skipSignup: "تخطي التسجيل",
    errName: "الرجاء إدخال الاسم الكامل",
    errEmail: "الرجاء إدخال بريد إلكتروني صحيح",
    errPassword: "كلمة المرور يجب أن تكون 8 أحرف على الأقل",
    errConfirm: "كلمتا المرور غير متطابقتين",
    errTerms: "الرجاء الموافقة على الشروط",
    errPasswordRequired: "الرجاء إدخال كلمة المرور",
    errEmailTaken: "هذا البريد الإلكتروني مسجل بالفعل",
    errInvalidLogin: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
    errInvalidInput: "تحقق من بياناتك (كلمة المرور 8 أحرف على الأقل)",
    errInappropriate: "تم رصد كلمات غير لائقة. الرجاء استخدام أسلوب مهذب",
    errServer: "حدث خطأ ما، حاول مرة أخرى",
  },
};

let currentLang = "en";
let mode = "signup";
let heightTimer = null;

const card = document.getElementById("signup-card");
const signupForm = document.getElementById("signup-form");
const loginForm = document.getElementById("login-form");
const createButton = document.getElementById("create-button");
const signinButton = document.getElementById("signin-button");
const formMessage = document.getElementById("form-message");
const formTitle = document.getElementById("form-title");
const formSubtitle = document.getElementById("form-subtitle");
const TOKEN_KEY = "alfaris_token";
const LANG_KEY = "alfaris_lang";

function saveLocalState(key, value) {
  if (window.alfarisState) window.alfarisState.save(key, value);
  else localStorage.setItem(key, value);
}

// ธีมเว็บ: ตามระบบ → สว่าง → มืด (กดปุ่มไอคอนมุมซ้ายบนเพื่อสลับ)
const THEME_KEY = "alfaris_theme";
const themeOrder = ["system", "light", "dark"];
const themeTitles = {
  en: { system: "Theme: System", light: "Theme: Light", dark: "Theme: Dark" },
  th: { system: "ธีม: ตามระบบ", light: "ธีม: สว่าง", dark: "ธีม: มืด" },
  ar: { system: "السمة: حسب النظام", light: "السمة: فاتح", dark: "السمة: داكن" },
};
const themeIcons = {
  system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>',
};
let currentTheme = localStorage.getItem(THEME_KEY) || "system";

function applyTheme() {
  const resolvedTheme = currentTheme === "system"
    ? (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
    : currentTheme;
  document.documentElement.dataset.theme = resolvedTheme;
  const themeButton = document.getElementById("theme-button");
  themeButton.innerHTML = themeIcons[currentTheme];
  themeButton.title = (themeTitles[currentLang] || themeTitles.en)[currentTheme];
}

document.getElementById("theme-button").addEventListener("click", () => {
  currentTheme = themeOrder[(themeOrder.indexOf(currentTheme) + 1) % themeOrder.length];
  saveLocalState(THEME_KEY, currentTheme);
  applyTheme();
});

applyTheme();

function setButtonLabels() {
  createButton.textContent = translations[currentLang].createButton;
  signinButton.textContent = translations[currentLang].signinButton;
}

function clearFormMessage() {
  formMessage.classList.remove("show", "error");
}

function showFormMessage(text, isError) {
  formMessage.textContent = text;
  formMessage.classList.toggle("error", isError);
  formMessage.classList.add("show");
}

function apiErrorText(code) {
  const t = translations[currentLang];
  if (code === "email_taken") return t.errEmailTaken;
  if (code === "invalid_login") return t.errInvalidLogin;
  if (code === "invalid_input") return t.errInvalidInput;
  if (code === "inappropriate_text") return t.errInappropriate;
  return t.errServer;
}

function goHome() {
  sessionStorage.removeItem("alfaris_guest");
  window.location.replace("home.html");
}

function updateModeTexts() {
  const t = translations[currentLang];
  formTitle.textContent = mode === "signup" ? t.formTitle : t.loginTitle;
  formSubtitle.textContent = mode === "signup" ? t.formSubtitle : t.loginSubtitle;
  [formTitle, formSubtitle].forEach((el) => {
    el.classList.remove("soft-in");
    void el.offsetWidth;
    el.classList.add("soft-in");
  });
}

function setLang(lang) {
  currentLang = lang;
  saveLocalState(LANG_KEY, lang);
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
  clearFormMessage();
  setButtonLabels();
  updateModeTexts();
  applyTheme();
}

function setMode(newMode) {
  if (newMode === mode) return;
  mode = newMode;
  const isSignup = mode === "signup";
  const startHeight = card.offsetHeight;

  signupForm.classList.toggle("hidden", !isSignup);
  loginForm.classList.toggle("hidden", isSignup);
  document.getElementById("tab-create").classList.toggle("active", isSignup);
  document.getElementById("tab-signin").classList.toggle("active", !isSignup);
  document.getElementById("signup-hint").classList.toggle("hidden", !isSignup);
  document.getElementById("login-hint").classList.toggle("hidden", isSignup);
  clearAllErrors();
  clearFormMessage();
  updateModeTexts();

  [isSignup ? signupForm : loginForm, document.getElementById(isSignup ? "signup-hint" : "login-hint")].forEach((el) => {
    el.classList.remove("soft-in");
    void el.offsetWidth;
    el.classList.add("soft-in");
  });

  // การ์ดค่อย ๆ ปรับความสูงตามฟอร์มใหม่ ไม่กระตุก
  card.classList.remove("resizing");
  card.style.height = "";
  const endHeight = card.offsetHeight;
  card.style.height = startHeight + "px";
  card.classList.add("resizing");
  void card.offsetWidth;
  card.style.height = endHeight + "px";

  clearTimeout(heightTimer);
  heightTimer = setTimeout(() => {
    card.classList.remove("resizing");
    card.style.height = "";
  }, 700);
}

document.querySelectorAll(".lang-switch button").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

document.getElementById("tab-signin").addEventListener("click", () => setMode("login"));
document.getElementById("tab-create").addEventListener("click", () => setMode("signup"));

document.getElementById("signin-link").addEventListener("click", (event) => {
  event.preventDefault();
  setMode("login");
});

document.getElementById("create-link").addEventListener("click", (event) => {
  event.preventDefault();
  setMode("signup");
});

document.getElementById("skip-button").addEventListener("click", () => {
  sessionStorage.setItem("alfaris_guest", "1");
  window.location.replace("home.html");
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

["fullname", "email", "password", "confirmpassword", "login-email", "login-password"].forEach((inputId) => {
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

// ตัวหมุนรูปจันทร์เสี้ยว ใช้ในปุ่มตอนกำลังโหลด
const moonSpinner =
  '<span class="spinner"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" fill="currentColor"/></svg></span>';

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const t = translations[currentLang];
  clearAllErrors();
  clearFormMessage();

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
  createButton.innerHTML = moonSpinner + t.creating;

  try {
    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullname, email, password }),
    });
    const data = await response.json();

    if (response.ok) {
      localStorage.setItem(TOKEN_KEY, data.token);
      goHome();
    } else {
      showFormMessage(apiErrorText(data.error), true);
    }
  } catch {
    showFormMessage(t.errServer, true);
  } finally {
    createButton.disabled = false;
    setButtonLabels();
  }
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const t = translations[currentLang];
  clearAllErrors();
  clearFormMessage();

  let valid = true;

  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("field-login-email", t.errEmail);
    valid = false;
  }

  if (password === "") {
    setError("field-login-password", t.errPasswordRequired);
    valid = false;
  }

  if (!valid) return;

  signinButton.disabled = true;
  signinButton.innerHTML = moonSpinner + t.signinLoading;

  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();

    if (response.ok) {
      localStorage.setItem(TOKEN_KEY, data.token);
      goHome();
    } else {
      showFormMessage(apiErrorText(data.error), true);
    }
  } catch {
    showFormMessage(t.errServer, true);
  } finally {
    signinButton.disabled = false;
    setButtonLabels();
  }
});

async function checkSession() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;
  try {
    const response = await fetch("/api/me", { headers: { Authorization: "Bearer " + token } });
    if (response.ok) {
      goHome();
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {}
}

setLang(localStorage.getItem(LANG_KEY) || "en");
setMode(new URLSearchParams(window.location.search).get("mode") === "login" ? "login" : "signup");
checkSession();

const sparklesLayer = document.getElementById("sparkles");
const sparkleCount = 24;

for (let i = 0; i < sparkleCount; i++) {
  const sparkle = document.createElement("span");
  sparkle.className = "sparkle";
  const size = 3 + Math.random() * 4;
  const duration = 16 + Math.random() * 14;
  sparkle.style.left = Math.random() * 100 + "%";
  sparkle.style.width = size + "px";
  sparkle.style.height = size + "px";
  sparkle.style.setProperty("--fd", duration + "s");
  sparkle.style.setProperty("--td", 3 + Math.random() * 3 + "s");
  sparkle.style.setProperty("--o", 0.35 + Math.random() * 0.45);
  sparkle.style.setProperty("--sway", Math.random() * 24 - 12 + "px");
  sparkle.style.animationDelay = -Math.random() * duration + "s";
  sparklesLayer.appendChild(sparkle);
}
