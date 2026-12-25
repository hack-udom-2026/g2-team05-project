// JavaScript: หน้าหลักของ AL-FARIS (ต้องเข้าสู่ระบบก่อน)

const translations = {
  en: {
    subtitle: "STUDYING ARABIC AND HADITH",
    welcomePrefix: "Welcome",
    logoutButton: "LOG OUT",
    membersTitle: "MEMBERS",
  },
  th: {
    subtitle: "เรียนภาษาอาหรับและหะดีษ",
    welcomePrefix: "ยินดีต้อนรับ",
    logoutButton: "ออกจากระบบ",
    membersTitle: "สมาชิก",
  },
  ar: {
    subtitle: "دراسة العربية والحديث",
    welcomePrefix: "مرحبًا بك",
    logoutButton: "تسجيل الخروج",
    membersTitle: "الأعضاء",
  },
};

const TOKEN_KEY = "alfaris_token";
const LANG_KEY = "alfaris_lang";

const card = document.getElementById("home-card");
const welcomeName = document.getElementById("welcome-name");
const logoutButton = document.getElementById("logout-button");
const membersList = document.getElementById("members-list");
let currentLang = localStorage.getItem(LANG_KEY) || "en";

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  card.dir = lang === "ar" ? "rtl" : "ltr";
  card.classList.toggle("lang-ar", lang === "ar");
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-switch button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
}

function goToLoginPage() {
  window.location.replace("index.html?mode=login");
}

async function loadUser() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    goToLoginPage();
    return;
  }
  try {
    const response = await fetch("/api/me", { headers: { Authorization: "Bearer " + token } });
    if (!response.ok) {
      localStorage.removeItem(TOKEN_KEY);
      goToLoginPage();
      return;
    }
    const data = await response.json();
    welcomeName.textContent = data.user.fullname;
  } catch {}
}

async function loadMembers() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;
  try {
    const response = await fetch("/api/items", { headers: { Authorization: "Bearer " + token } });
    if (!response.ok) return;
    const items = await response.json();
    membersList.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "member-name";
      name.textContent = item.fullname;
      const email = document.createElement("span");
      email.className = "member-email";
      email.textContent = item.email;
      li.append(name, email);
      membersList.appendChild(li);
    });
  } catch {}
}

logoutButton.addEventListener("click", async () => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    await fetch("/api/logout", { method: "POST", headers: { Authorization: "Bearer " + token } }).catch(() => {});
  }
  localStorage.removeItem(TOKEN_KEY);
  goToLoginPage();
});

document.querySelectorAll(".lang-switch button").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

setLang(currentLang);
loadUser().then(loadMembers);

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
