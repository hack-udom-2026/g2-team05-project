// หน้าล็อกอินผู้ดูแล: อีเมล + รหัสผ่าน + 2FA (TOTP) และรับคำเชิญ

const TOKEN_KEY = "alfaris_admin_token";
const loginForm = document.getElementById("admin-login-form");
const emailInput = document.getElementById("admin-email");
const passwordInput = document.getElementById("admin-password");
const codeInput = document.getElementById("admin-code");
const twofaBlock = document.getElementById("twofa-block");
const twofaSetup = document.getElementById("twofa-setup");
const secretEl = document.getElementById("totp-secret");
const uriEl = document.getElementById("otpauth-uri");
const submitBtn = document.getElementById("admin-login-submit");
const msgEl = document.getElementById("admin-login-msg");
const invitePanel = document.getElementById("invite-panel");
const inviteWelcome = document.getElementById("invite-welcome");
const invitePassword = document.getElementById("invite-password");
const inviteConfirm = document.getElementById("invite-confirm");
const inviteSubmit = document.getElementById("invite-submit");
const inviteMsg = document.getElementById("invite-msg");

const ERROR_TEXT = {
  invalid_input: "กรุณากรอกข้อมูลให้ครบถ้วน",
  invalid_credentials: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
  invalid_code: "รหัส 2FA ไม่ถูกต้องหรือหมดอายุ",
  admin_disabled: "บัญชีผู้ดูแลนี้ถูกระงับการใช้งาน",
  too_many_attempts: "ล็อกอินผิดพลาดหลายครั้ง กรุณารอแล้วลองใหม่อีกครั้ง",
  invite_invalid: "คำเชิญนี้ไม่ถูกต้องหรือหมดอายุแล้ว",
  email_taken: "อีเมลนี้มีบัญชีผู้ดูแลอยู่แล้ว",
  invalid_password: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
  admin_forbidden: "คุณไม่มีสิทธิ์ใช้งานส่วนนี้",
  admin_no_session: "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่",
};

function setMsg(el, text, isError) {
  el.textContent = text || "";
  el.classList.toggle("error", !!isError);
}

function formatLock(seconds) {
  const mins = Math.max(1, Math.ceil((seconds || 0) / 60));
  return "ล็อกอินผิดหลายครั้ง กรุณารออีกประมาณ " + mins + " นาที";
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  });
  let data = null;
  try {
    data = await response.json();
  } catch {}
  return { response, data };
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setMsg(msgEl, "");
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const code = codeInput.value.trim();
  if (!email || !password) {
    setMsg(msgEl, "กรุณากรอกอีเมลและรหัสผ่าน", true);
    return;
  }
  const needCode = !twofaBlock.classList.contains("hidden");
  if (needCode && !/^\d{6}$/.test(code)) {
    setMsg(msgEl, "กรอกรหัส 2FA 6 หลัก", true);
    codeInput.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "กำลังตรวจสอบ...";
  try {
    const { response, data } = await postJson("/api/admin/login", { email, password, code: needCode ? code : "" });
    if (response.ok && data && data.token) {
      localStorage.setItem(TOKEN_KEY, data.token);
      window.location.replace("admin.html");
      return;
    }
    if (response.ok && data && data.requires_2fa_setup) {
      twofaBlock.classList.remove("hidden");
      twofaSetup.classList.remove("hidden");
      secretEl.textContent = data.secret || "";
      uriEl.textContent = data.otpauth_uri || "";
      setMsg(msgEl, "กรุณาตั้งค่า 2FA แล้วกรอกรหัส 6 หลักเพื่อเข้าสู่ระบบ");
      submitBtn.textContent = "ยืนยัน 2FA";
      codeInput.focus();
      return;
    }
    if (response.ok && data && data.requires_2fa) {
      twofaBlock.classList.remove("hidden");
      twofaSetup.classList.add("hidden");
      setMsg(msgEl, "กรอกรหัส 2FA 6 หลักจากแอป Authenticator");
      submitBtn.textContent = "ยืนยัน 2FA";
      codeInput.focus();
      return;
    }
    if (response.status === 429) {
      setMsg(msgEl, formatLock(data && data.retry_after), true);
    } else {
      setMsg(msgEl, ERROR_TEXT[data && data.error] || "เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่", true);
    }
  } catch {
    setMsg(msgEl, "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองใหม่อีกครั้ง", true);
  } finally {
    submitBtn.disabled = false;
    if (submitBtn.textContent === "กำลังตรวจสอบ...") {
      submitBtn.textContent = twofaBlock.classList.contains("hidden") ? "เข้าสู่ระบบ" : "ยืนยัน 2FA";
    }
  }
});

// ===== รับคำเชิญ =====
const inviteToken = new URLSearchParams(window.location.search).get("invite");
if (inviteToken) {
  loginForm.classList.add("hidden");
  invitePanel.classList.remove("hidden");
  inviteWelcome.textContent = "กำลังตรวจสอบคำเชิญ...";
  fetch("/api/admin/invite/" + encodeURIComponent(inviteToken))
    .then(async (response) => {
      const data = await response.json().catch(() => null);
      if (!response.ok) throw new Error((data && data.error) || "invite_invalid");
      const inv = data.invite;
      inviteWelcome.textContent = "เชิญ " + inv.fullname + " (" + inv.email + ") เป็น " + inv.role_label;
    })
    .catch((error) => {
      inviteWelcome.textContent = ERROR_TEXT[error.message] || "คำเชิญไม่ถูกต้อง";
      invitePassword.disabled = true;
      inviteConfirm.disabled = true;
      inviteSubmit.disabled = true;
    });
}

inviteSubmit.addEventListener("click", async () => {
  setMsg(inviteMsg, "");
  const password = invitePassword.value;
  const confirm = inviteConfirm.value;
  if (password.length < 8) {
    setMsg(inviteMsg, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร", true);
    return;
  }
  if (password !== confirm) {
    setMsg(inviteMsg, "รหัสผ่านไม่ตรงกัน", true);
    return;
  }
  inviteSubmit.disabled = true;
  inviteSubmit.textContent = "กำลังบันทึก...";
  try {
    const { response, data } = await postJson("/api/admin/invite/" + encodeURIComponent(inviteToken) + "/accept", { password });
    if (!response.ok) throw new Error((data && data.error) || "error");
    setMsg(inviteMsg, "ตั้งรหัสผ่านสำเร็จ กำลังไปหน้าเข้าสู่ระบบ...");
    setTimeout(() => window.location.replace("admin-login.html"), 1000);
  } catch (error) {
    setMsg(inviteMsg, ERROR_TEXT[error.message] || "บันทึกไม่สำเร็จ", true);
    inviteSubmit.disabled = false;
    inviteSubmit.textContent = "ยอมรับคำเชิญ";
  }
});
