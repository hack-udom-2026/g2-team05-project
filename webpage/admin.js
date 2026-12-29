// ระบบผู้ดูแล AL-FARIS: แดชบอร์ด, จัดการหะดีษ, ผู้ดูแลและสิทธิ์, ประวัติการแก้ไข

const TOKEN_KEY = "alfaris_admin_token";
const ROLE_LABELS = { super_admin: "ผู้ดูแลหลัก", editor: "บรรณาธิการ", reviewer: "ผู้ตรวจทาน" };
const STATUS_LABELS = { draft: "ฉบับร่าง", pending: "รอตรวจ", published: "เผยแพร่" };
const ACTION_LABELS = {
  bootstrap_admin: "สร้างผู้ดูแลหลักเริ่มต้น",
  login: "เข้าสู่ระบบ",
  logout: "ออกจากระบบ",
  invite_admin: "เชิญผู้ดูแล",
  accept_invite: "รับคำเชิญผู้ดูแล",
  revoke_invite: "ยกเลิกคำเชิญ",
  change_admin_role: "เปลี่ยนสิทธิ์ผู้ดูแล",
  disable_admin: "ระงับผู้ดูแล",
  enable_admin: "เปิดใช้งานผู้ดูแล",
  create_hadith: "สร้างหะดีษ",
  update_hadith: "แก้ไขหะดีษ",
  submit_hadith: "ส่งหะดีษให้ตรวจ",
  publish_hadith: "อนุมัติเผยแพร่หะดีษ",
  return_hadith: "ส่งกลับแก้ไขหะดีษ",
  delete_hadith: "ลบหะดีษ",
  restore_hadith: "กู้คืนหะดีษ",
  add_moderation_rule: "เพิ่มคำต้องห้าม",
  toggle_moderation_rule: "เปิด/ปิดคำต้องห้าม",
  delete_moderation_rule: "ลบคำต้องห้าม",
  update_feedback: "อัปเดตสถานะรายงาน/ข้อเสนอแนะ",
  delete_feedback: "ลบรายงาน/ข้อเสนอแนะ",
};

const ERROR_TEXT = {
  admin_no_session: "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่",
  admin_forbidden: "คุณไม่มีสิทธิ์ทำรายการนี้",
  invalid_input: "กรุณากรอกข้อมูลให้ถูกต้องและครบถ้วน",
  not_found: "ไม่พบรายการนี้",
  invalid_status: "สถานะรายการไม่รองรับการทำรายการนี้",
  last_super_admin: "ต้องมีผู้ดูแลหลักที่ใช้งานอยู่อย่างน้อย 1 คน",
  cannot_disable_self: "ไม่สามารถระงับบัญชีของตัวเองได้",
  email_taken: "อีเมลนี้มีบัญชีผู้ดูแลอยู่แล้ว",
  invalid_code: "รหัส 2FA ไม่ถูกต้อง",
  rule_exists: "มีคำนี้อยู่ในรายการแล้ว",
};

const state = {
  admin: null,
  activeTab: "dashboard",
  hadiths: [],
  confirmAction: null,
  returnHadithId: null,
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function toast(message, isError) {
  const box = document.getElementById("admin-toast");
  box.textContent = message;
  box.classList.toggle("error", !!isError);
  box.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => box.classList.remove("show"), 2600);
}

function errorMessage(error) {
  return ERROR_TEXT[error && error.code] || (error && error.message) || "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง";
}

async function adminApi(path, options) {
  const opts = options || {};
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = Object.assign({}, opts.headers || {});
  if (token) headers.Authorization = "Bearer " + token;
  if (opts.body !== undefined && !(opts.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(opts.body);
  }
  const response = await fetch(path, Object.assign({}, opts, { headers }));
  if (response.status === 401) {
    localStorage.removeItem(TOKEN_KEY);
    window.location.replace("admin-login.html");
    throw new Error(ERROR_TEXT.admin_no_session);
  }
  let data = null;
  if (response.status !== 204) {
    try {
      data = await response.json();
    } catch {}
  }
  if (!response.ok) {
    const error = new Error((data && data.error) || "request_failed");
    error.code = data && data.error;
    error.status = response.status;
    throw error;
  }
  return data;
}

function formatTime(value) {
  if (!value) return "—";
  const date = new Date(String(value).replace(" ", "T") + (String(value).includes("Z") ? "" : "Z"));
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("th-TH", { dateStyle: "medium", timeStyle: "short" });
}

function statusBadge(status, deleted) {
  if (deleted) return el("span", "admin-badge danger", "ถูกลบ");
  return el("span", "admin-badge " + status, STATUS_LABELS[status] || status);
}

// ===== แดชบอร์ด =====
function updateFeedbackBadge(count) {
  const badge = document.getElementById("nav-feedback-count");
  if (!badge) return;
  badge.textContent = String(count || 0);
  badge.classList.toggle("hidden", !count);
}

async function loadDashboard() {
  const data = await adminApi("/api/admin/dashboard");
  const stats = document.getElementById("dashboard-stats");
  stats.innerHTML = "";
  const cards = [
    { label: "ผู้เรียน", value: data.learners, hint: "บัญชีผู้ใช้ทั้งหมด", tab: "" },
    { label: "บทเรียน", value: data.lessons, hint: "บทเรียนในระบบ", tab: "" },
    { label: "หะดีษในระบบจัดการ", value: data.hadiths.total, hint: "เผยแพร่ " + data.hadiths.published + " · รอตรวจ " + data.hadiths.pending + " · ฉบับร่าง " + data.hadiths.draft, tab: "hadiths" },
    { label: "รายการรอตรวจ", value: data.hadiths.pending, hint: "ต้องให้ผู้ตรวจทาน/ผู้ดูแลหลักอนุมัติ", tab: "hadiths" },
    { label: "รายงาน/ข้อเสนอแนะค้าง", value: data.feedback_open || 0, hint: "ยังไม่ถูกทำเครื่องหมายว่าแก้ไข", tab: "feedback" },
    { label: "ผู้ดูแลที่ใช้งานอยู่", value: data.admins, hint: "บัญชีผู้ดูแลที่ active", tab: "" },
  ];
  cards.forEach((card) => {
    const box = el(card.tab ? "button" : "div", "admin-stat" + (card.tab ? " clickable" : ""));
    if (card.tab) {
      box.type = "button";
      box.addEventListener("click", () => setTab(card.tab));
    }
    box.append(el("span", "admin-stat-label", card.label), el("b", "admin-stat-value", String(card.value)), el("span", "admin-stat-hint", card.hint));
    stats.appendChild(box);
  });
  updateFeedbackBadge(data.feedback_open || 0);

  const pendingList = document.getElementById("dashboard-pending-list");
  pendingList.innerHTML = "";
  const pending = data.pending_hadiths || [];
  if (!pending.length) {
    pendingList.appendChild(el("p", "admin-note", "ยังไม่มีรายการรอตรวจในขณะนี้"));
  } else {
    pending.forEach((item) => {
      const row = el("div", "admin-dash-row");
      const info = el("div", "admin-dash-row-info");
      info.append(
        el("strong", "", (item.hadith_no != null ? "หะดีษที่ " + item.hadith_no + " · " : "") + (item.title || "ไม่มีชื่อเรื่อง")),
        el("span", "admin-note", "อัปเดต " + formatTime(item.updated_at))
      );
      const go = el("button", "admin-small-btn", "ตรวจ");
      go.type = "button";
      go.addEventListener("click", () => {
        document.getElementById("hadith-status-filter").value = "pending";
        setTab("hadiths");
      });
      row.append(info, go);
      pendingList.appendChild(row);
    });
  }

  const activity = document.getElementById("dashboard-activity");
  activity.innerHTML = "";
  const logs = data.recent_audit || [];
  if (!logs.length) {
    activity.appendChild(el("p", "admin-note", "ยังไม่มีกิจกรรม"));
  } else {
    logs.forEach((log) => {
      const row = el("div", "admin-dash-row");
      const info = el("div", "admin-dash-row-info");
      info.append(
        el("strong", "", ACTION_LABELS[log.action] || log.action),
        el("span", "admin-note", (log.details || "") + " · " + (log.admin_email || "system"))
      );
      row.append(info, el("span", "admin-dash-time", formatTime(log.created_at)));
      activity.appendChild(row);
    });
  }
}

// ===== จัดการหะดีษ =====
function canEditHadith() {
  return state.admin && (state.admin.role === "super_admin" || state.admin.role === "editor");
}

function canReviewHadith() {
  return state.admin && (state.admin.role === "super_admin" || state.admin.role === "reviewer");
}

function hadithPayloadFromForm() {
  return {
    hadith_no: document.getElementById("h-no").value.trim(),
    title: document.getElementById("h-title").value.trim(),
    arabic: document.getElementById("h-arabic").value.trim(),
    translation: document.getElementById("h-translation").value.trim(),
    narrator: document.getElementById("h-narrator").value.trim(),
    source: document.getElementById("h-source").value.trim(),
    grade: document.getElementById("h-grade").value.trim(),
    category: document.getElementById("h-category").value.trim(),
  };
}

function renderHadithList() {
  const list = document.getElementById("hadith-list");
  const empty = document.getElementById("hadith-empty");
  list.innerHTML = "";
  if (!state.hadiths.length) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  state.hadiths.forEach((h) => {
    const card = el("article", "admin-item" + (h.deleted_at ? " deleted" : ""));
    const head = el("div", "admin-item-head");
    const titleWrap = el("div", "admin-item-title-wrap");
    const no = h.hadith_no != null ? "หะดีษที่ " + h.hadith_no : "หะดีษ #" + h.id;
    titleWrap.append(el("span", "admin-item-no", no), el("h3", "admin-item-title", h.title || "ไม่มีชื่อเรื่อง"));
    head.append(titleWrap, statusBadge(h.status, !!h.deleted_at));
    card.appendChild(head);

    const meta = el("div", "admin-item-meta");
    const parts = [];
    if (h.narrator) parts.push("ผู้รายงาน: " + h.narrator);
    if (h.source) parts.push("แหล่งอ้างอิง: " + h.source);
    if (h.grade) parts.push("ระดับ: " + h.grade);
    if (h.category) parts.push("หมวด: " + h.category);
    meta.textContent = parts.join(" · ") || "ยังไม่ได้ระบุข้อมูลอ้างอิง";
    card.appendChild(meta);

    if (h.arabic) {
      const ar = el("p", "admin-item-arabic", h.arabic);
      ar.dir = "rtl";
      ar.lang = "ar";
      card.appendChild(ar);
    }
    if (h.translation) card.appendChild(el("p", "admin-item-th", h.translation));
    if (h.review_note) card.appendChild(el("p", "admin-item-note", "หมายเหตุผู้ตรวจ: " + h.review_note));

    const footer = el("div", "admin-item-footer");
    footer.appendChild(el("span", "admin-item-time", "อัปเดต: " + formatTime(h.updated_at) + (h.updated_by_name ? " โดย " + h.updated_by_name : "")));
    const actions = el("div", "admin-item-actions");

    if (h.deleted_at) {
      if (canEditHadith()) {
        const restore = el("button", "admin-small-btn", "กู้คืน");
        restore.type = "button";
        restore.addEventListener("click", async () => {
          try {
            await adminApi("/api/admin/hadiths/" + h.id + "/restore", { method: "POST" });
            toast("กู้คืนหะดีษแล้ว");
            await loadHadiths();
          } catch (error) {
            toast(errorMessage(error), true);
          }
        });
        actions.appendChild(restore);
      }
    } else {
      if (canEditHadith()) {
        const edit = el("button", "admin-small-btn", "แก้ไข");
        edit.type = "button";
        edit.addEventListener("click", () => openHadithModal(h));
        actions.appendChild(edit);
      }
      if (canEditHadith() && h.status === "draft") {
        const submit = el("button", "admin-small-btn", "ส่งตรวจ");
        submit.type = "button";
        submit.addEventListener("click", async () => {
          try {
            await adminApi("/api/admin/hadiths/" + h.id + "/submit", { method: "POST" });
            toast("ส่งหะดีษให้ตรวจแล้ว");
            await loadHadiths();
            await loadDashboard();
          } catch (error) {
            toast(errorMessage(error), true);
          }
        });
        actions.appendChild(submit);
      }
      if (canReviewHadith() && (h.status === "pending" || (state.admin.role === "super_admin" && h.status === "draft"))) {
        const approve = el("button", "admin-small-btn primary", h.status === "pending" ? "อนุมัติเผยแพร่" : "เผยแพร่");
        approve.type = "button";
        approve.addEventListener("click", async () => {
          try {
            await adminApi("/api/admin/hadiths/" + h.id + "/review", { method: "POST", body: { decision: "approve" } });
            toast("เผยแพร่หะดีษแล้ว");
            await loadHadiths();
            await loadDashboard();
          } catch (error) {
            toast(errorMessage(error), true);
          }
        });
        actions.appendChild(approve);
      }
      if (canReviewHadith() && (h.status === "pending" || (state.admin.role === "super_admin" && h.status === "published"))) {
        const sendBack = el("button", "admin-small-btn", "ส่งกลับแก้ไข");
        sendBack.type = "button";
        sendBack.addEventListener("click", () => openReturnModal(h.id));
        actions.appendChild(sendBack);
      }
      if (canEditHadith() && !(state.admin.role === "editor" && h.status === "published")) {
        const del = el("button", "admin-small-btn danger", "ลบ");
        del.type = "button";
        del.addEventListener("click", () => {
          openConfirm("ยืนยันการลบหะดีษ", "ลบหะดีษนี้? รายการจะถูกเก็บไว้และสามารถกู้คืนได้ภายหลัง", "ลบรายการ", async () => {
            await adminApi("/api/admin/hadiths/" + h.id, { method: "DELETE" });
            toast("ลบหะดีษแล้ว (กู้คืนได้)");
            await loadHadiths();
            await loadDashboard();
          });
        });
        actions.appendChild(del);
      }
    }

    footer.appendChild(actions);
    card.appendChild(footer);
    list.appendChild(card);
  });
}

async function loadHadiths() {
  const params = new URLSearchParams();
  const q = document.getElementById("hadith-search").value.trim();
  const status = document.getElementById("hadith-status-filter").value;
  const showDeleted = document.getElementById("hadith-show-deleted").checked;
  if (q) params.set("q", q);
  if (status) params.set("status", status);
  if (showDeleted) params.set("include_deleted", "1");
  const data = await adminApi("/api/admin/hadiths" + (params.toString() ? "?" + params.toString() : ""));
  state.hadiths = data.hadiths || [];
  const countEl = document.getElementById("hadith-result-count");
  if (countEl) countEl.textContent = "พบ " + state.hadiths.length + " รายการ";
  renderHadithList();
}

function openHadithModal(h) {
  document.getElementById("hadith-form-msg").textContent = "";
  document.getElementById("hadith-modal-title").textContent = h ? "แก้ไขหะดีษ" : "เพิ่มหะดีษ";
  document.getElementById("hadith-id").value = h ? String(h.id) : "";
  document.getElementById("h-no").value = h && h.hadith_no != null ? String(h.hadith_no) : "";
  document.getElementById("h-title").value = h ? h.title || "" : "";
  document.getElementById("h-arabic").value = h ? h.arabic || "" : "";
  document.getElementById("h-translation").value = h ? h.translation || "" : "";
  document.getElementById("h-narrator").value = h ? h.narrator || "" : "";
  document.getElementById("h-source").value = h ? h.source || "" : "";
  document.getElementById("h-grade").value = h ? h.grade || "" : "";
  document.getElementById("h-category").value = h ? h.category || "" : "";
  document.getElementById("hadith-modal").classList.remove("hidden");
}

function closeHadithModal() {
  document.getElementById("hadith-modal").classList.add("hidden");
}

document.getElementById("hadith-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const msg = document.getElementById("hadith-form-msg");
  msg.textContent = "";
  const payload = hadithPayloadFromForm();
  if (!payload.arabic || !payload.translation) {
    msg.textContent = "กรุณากรอกตัวบทอาหรับและคำแปลไทย";
    msg.classList.add("error");
    return;
  }
  const id = document.getElementById("hadith-id").value;
  const saveBtn = document.getElementById("hadith-save-btn");
  saveBtn.disabled = true;
  try {
    if (id) {
      await adminApi("/api/admin/hadiths/" + id, { method: "PUT", body: payload });
      toast("บันทึกการแก้ไขหะดีษแล้ว");
    } else {
      await adminApi("/api/admin/hadiths", { method: "POST", body: payload });
      toast("สร้างหะดีษฉบับร่างแล้ว");
    }
    closeHadithModal();
    await loadHadiths();
    await loadDashboard();
  } catch (error) {
    msg.textContent = errorMessage(error);
    msg.classList.add("error");
  } finally {
    saveBtn.disabled = false;
  }
});

document.getElementById("hadith-new-btn").addEventListener("click", () => openHadithModal(null));
document.getElementById("hadith-modal-close").addEventListener("click", closeHadithModal);
document.getElementById("hadith-cancel-btn").addEventListener("click", closeHadithModal);
document.getElementById("hadith-modal").addEventListener("click", (event) => {
  if (event.target.id === "hadith-modal") closeHadithModal();
});

let searchTimer = null;
document.getElementById("hadith-search").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => loadHadiths().catch((e) => toast(errorMessage(e), true)), 250);
});
document.getElementById("hadith-status-filter").addEventListener("change", () => loadHadiths().catch((e) => toast(errorMessage(e), true)));
document.getElementById("hadith-show-deleted").addEventListener("change", () => loadHadiths().catch((e) => toast(errorMessage(e), true)));

// ===== Modal ยืนยัน =====
function openConfirm(title, text, okLabel, action) {
  document.getElementById("confirm-title").textContent = title;
  document.getElementById("confirm-text").textContent = text;
  document.getElementById("confirm-ok-btn").textContent = okLabel || "ยืนยัน";
  state.confirmAction = action;
  document.getElementById("confirm-modal").classList.remove("hidden");
}

function closeConfirm() {
  state.confirmAction = null;
  document.getElementById("confirm-modal").classList.add("hidden");
}

document.getElementById("confirm-cancel-btn").addEventListener("click", closeConfirm);
document.getElementById("confirm-ok-btn").addEventListener("click", async () => {
  const action = state.confirmAction;
  closeConfirm();
  if (!action) return;
  try {
    await action();
  } catch (error) {
    toast(errorMessage(error), true);
  }
});

// ===== Modal ส่งกลับแก้ไข =====
function openReturnModal(id) {
  state.returnHadithId = id;
  document.getElementById("return-note").value = "";
  document.getElementById("return-modal").classList.remove("hidden");
}

document.getElementById("return-cancel-btn").addEventListener("click", () => document.getElementById("return-modal").classList.add("hidden"));
document.getElementById("return-confirm-btn").addEventListener("click", async () => {
  const id = state.returnHadithId;
  if (!id) return;
  try {
    await adminApi("/api/admin/hadiths/" + id + "/review", {
      method: "POST",
      body: { decision: "return", note: document.getElementById("return-note").value.trim() },
    });
    document.getElementById("return-modal").classList.add("hidden");
    toast("ส่งกลับให้แก้ไขแล้ว");
    await loadHadiths();
    await loadDashboard();
  } catch (error) {
    toast(errorMessage(error), true);
  }
});

// ===== ผู้ดูแลและสิทธิ์ =====
async function loadAdmins() {
  if (!state.admin || state.admin.role !== "super_admin") return;
  const data = await adminApi("/api/admin/admins");
  const list = document.getElementById("admins-list");
  list.innerHTML = "";
  (data.admins || []).forEach((admin) => {
    const row = el("div", "admin-item compact");
    const info = el("div", "admin-admin-info");
    info.append(
      el("strong", "", admin.fullname),
      el("span", "admin-note", admin.email + " · " + (admin.totp_enabled ? "ตั้งค่า 2FA แล้ว" : "ยังไม่ตั้งค่า 2FA"))
    );
    const controls = el("div", "admin-item-actions");
    const select = document.createElement("select");
    select.className = "admin-small-select";
    ["super_admin", "editor", "reviewer"].forEach((role) => {
      const option = el("option", "", ROLE_LABELS[role]);
      option.value = role;
      if (role === admin.role) option.selected = true;
      select.appendChild(option);
    });
    select.addEventListener("change", async () => {
      try {
        await adminApi("/api/admin/admins/" + admin.id + "/role", { method: "PUT", body: { role: select.value } });
        toast("เปลี่ยนสิทธิ์แล้ว");
        await loadAdmins();
        if (admin.id === state.admin.id) {
          state.admin.role = select.value;
          renderAdminHeader();
        }
      } catch (error) {
        toast(errorMessage(error), true);
        await loadAdmins();
      }
    });
    const toggle = el("button", "admin-small-btn" + (admin.status === "active" ? " danger" : ""), admin.status === "active" ? "ระงับ" : "เปิดใช้งาน");
    toggle.type = "button";
    toggle.addEventListener("click", async () => {
      const nextStatus = admin.status === "active" ? "disabled" : "active";
      try {
        await adminApi("/api/admin/admins/" + admin.id + "/status", { method: "PUT", body: { status: nextStatus } });
        toast(nextStatus === "disabled" ? "ระงับบัญชีผู้ดูแลแล้ว" : "เปิดใช้งานผู้ดูแลแล้ว");
        await loadAdmins();
      } catch (error) {
        toast(errorMessage(error), true);
      }
    });
    controls.append(select, toggle);
    row.append(info, controls);
    list.appendChild(row);
  });

  const invitesList = document.getElementById("invites-list");
  invitesList.innerHTML = "";
  if (!(data.invites || []).length) {
    invitesList.appendChild(el("p", "admin-note", "ไม่มีคำเชิญที่รอใช้งาน"));
  }
  (data.invites || []).forEach((invite) => {
    const row = el("div", "admin-item compact");
    const info = el("div", "admin-admin-info");
    info.append(el("strong", "", invite.fullname), el("span", "admin-note", invite.email + " · " + (ROLE_LABELS[invite.role] || invite.role) + " · หมดอายุ " + formatTime(invite.expires_at)));
    const revoke = el("button", "admin-small-btn danger", "ยกเลิกคำเชิญ");
    revoke.type = "button";
    revoke.addEventListener("click", () => {
      openConfirm("ยกเลิกคำเชิญ", "ยกเลิกคำเชิญของ " + invite.email + "?", "ยกเลิกคำเชิญ", async () => {
        await adminApi("/api/admin/invites/" + invite.id, { method: "DELETE" });
        toast("ยกเลิกคำเชิญแล้ว");
        await loadAdmins();
      });
    });
    row.append(info, revoke);
    invitesList.appendChild(row);
  });
}

document.getElementById("invite-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const msg = document.getElementById("invite-form-msg");
  msg.textContent = "";
  msg.classList.remove("error");
  const email = document.getElementById("invite-email").value.trim();
  const fullname = document.getElementById("invite-fullname").value.trim();
  const role = document.getElementById("invite-role").value;
  try {
    const data = await adminApi("/api/admin/invites", { method: "POST", body: { email, fullname, role } });
    const link = window.location.origin + "/" + data.link;
    document.getElementById("invite-link-text").textContent = link;
    document.getElementById("invite-result").classList.remove("hidden");
    document.getElementById("invite-form").reset();
    toast("สร้างคำเชิญแล้ว");
    await loadAdmins();
  } catch (error) {
    msg.textContent = errorMessage(error);
    msg.classList.add("error");
  }
});

document.getElementById("invite-copy-btn").addEventListener("click", async () => {
  const text = document.getElementById("invite-link-text").textContent;
  try {
    await navigator.clipboard.writeText(text);
    toast("คัดลอกลิงก์คำเชิญแล้ว");
  } catch {
    toast("คัดลอกไม่สำเร็จ กรุณาคัดลอกลิงก์ด้วยตนเอง", true);
  }
});

// ===== รายงานปัญหาและข้อเสนอแนะ =====
async function loadFeedback() {
  const data = await adminApi("/api/admin/feedback");
  updateFeedbackBadge((data.feedback || []).filter((item) => item.status === "open").length);
  const list = document.getElementById("feedback-list");
  list.innerHTML = "";
  if (!(data.feedback || []).length) {
    list.appendChild(el("p", "admin-note", "ยังไม่มีรายงานหรือข้อเสนอแนะ"));
    return;
  }
  const canUpdate = state.admin && (state.admin.role === "super_admin" || state.admin.role === "editor" || state.admin.role === "reviewer");
  const canDelete = state.admin && state.admin.role === "super_admin";
  (data.feedback || []).forEach((item) => {
    const card = el("article", "admin-item" + (item.status === "resolved" ? " resolved" : ""));
    const head = el("div", "admin-item-head");
    const titleWrap = el("div", "admin-item-title-wrap");
    titleWrap.append(
      el("span", "admin-item-no", (item.type === "bug" ? "รายงานปัญหา" : "ข้อเสนอแนะ") + " #" + item.id),
      el("h3", "admin-item-title", item.subject || (item.type === "bug" ? "ไม่มีหัวข้อ" : "ข้อเสนอแนะทั่วไป"))
    );
    head.append(titleWrap, el("span", "admin-badge " + (item.status === "resolved" ? "published" : "pending"), item.status === "resolved" ? "แก้ไขแล้ว" : "รอดำเนินการ"));
    card.appendChild(head);
    card.appendChild(el("p", "admin-item-th", item.message || ""));
    const meta = el("div", "admin-item-meta");
    meta.textContent = "จาก " + (item.user_name || "ผู้ใช้") + (item.user_email ? " (" + item.user_email + ")" : "") + (item.page ? " · หน้า " + item.page : "") + " · " + formatTime(item.created_at);
    card.appendChild(meta);
    const actions = el("div", "admin-item-actions");
    if (canUpdate) {
      const toggle = el("button", "admin-small-btn" + (item.status === "open" ? " primary" : ""), item.status === "open" ? "ทำเครื่องหมายว่าแก้ไขแล้ว" : "เปิดรายการอีกครั้ง");
      toggle.type = "button";
      toggle.addEventListener("click", async () => {
        try {
          await adminApi("/api/admin/feedback/" + item.id, {
            method: "PUT",
            body: { status: item.status === "open" ? "resolved" : "open" },
          });
          toast("อัปเดตสถานะแล้ว");
          await loadFeedback();
        } catch (error) {
          toast(errorMessage(error), true);
        }
      });
      actions.appendChild(toggle);
    }
    if (canDelete) {
      const del = el("button", "admin-small-btn danger", "ลบ");
      del.type = "button";
      del.addEventListener("click", () => {
        openConfirm("ลบรายการ", "ลบรายการนี้ถาวร?", "ลบรายการ", async () => {
          await adminApi("/api/admin/feedback/" + item.id, { method: "DELETE" });
          toast("ลบรายการแล้ว");
          await loadFeedback();
        });
      });
      actions.appendChild(del);
    }
    if (actions.children.length) card.appendChild(actions);
    list.appendChild(card);
  });
}

document.getElementById("feedback-refresh-btn").addEventListener("click", () => loadFeedback().catch((e) => toast(errorMessage(e), true)));

// ===== คัดกรองคำหยาบ =====
function canManageModeration() {
  return state.admin && (state.admin.role === "super_admin" || state.admin.role === "editor");
}

let moderationCategories = {};

function populateModerationCategories(categories) {
  moderationCategories = categories || {};
  const select = document.getElementById("mod-category");
  if (!select || select.options.length) return;
  Object.entries(moderationCategories).forEach(([value, label]) => {
    const option = el("option", "", label);
    option.value = value;
    select.appendChild(option);
  });
}

function categoryLabel(category) {
  return moderationCategories[category] || category || "—";
}

async function loadModeration() {
  const data = await adminApi("/api/admin/moderation");
  populateModerationCategories(data.categories);
  document.getElementById("mod-builtin-note").textContent =
    "กฎในระบบมี " + (data.builtin_count || 0) + " รายการ และเพิ่มคำกำหนดเองได้ด้านบน";
  const ruleCard = document.getElementById("mod-rule-card");
  ruleCard.classList.toggle("hidden", !canManageModeration());

  const rulesList = document.getElementById("mod-rules-list");
  rulesList.innerHTML = "";
  if (!(data.rules || []).length) {
    rulesList.appendChild(el("p", "admin-note", "ยังไม่มีคำกำหนดเอง"));
  }
  (data.rules || []).forEach((rule) => {
    const row = el("div", "admin-item compact");
    const info = el("div", "admin-admin-info");
    info.append(
      el("strong", "", rule.term),
      el("span", "admin-note", categoryLabel(rule.category) + " · " + (rule.active ? "เปิดใช้งาน" : "ปิดใช้งาน") + (rule.created_by_name ? " · โดย " + rule.created_by_name : ""))
    );
    const controls = el("div", "admin-item-actions");
    if (canManageModeration()) {
      const toggle = el("button", "admin-small-btn", rule.active ? "ปิดใช้งาน" : "เปิดใช้งาน");
      toggle.type = "button";
      toggle.addEventListener("click", async () => {
        try {
          await adminApi("/api/admin/moderation/rules/" + rule.id, { method: "PUT", body: { active: !rule.active } });
          toast("อัปเดตคำต้องห้ามแล้ว");
          await loadModeration();
        } catch (error) {
          toast(errorMessage(error), true);
        }
      });
      const del = el("button", "admin-small-btn danger", "ลบ");
      del.type = "button";
      del.addEventListener("click", () => {
        openConfirm("ลบคำต้องห้าม", "ลบคำว่า \"" + rule.term + "\" ออกจากรายการ?", "ลบคำ", async () => {
          await adminApi("/api/admin/moderation/rules/" + rule.id, { method: "DELETE" });
          toast("ลบคำต้องห้ามแล้ว");
          await loadModeration();
        });
      });
      controls.append(toggle, del);
    } else {
      controls.appendChild(el("span", "admin-badge " + (rule.active ? "published" : "draft"), rule.active ? "เปิดใช้งาน" : "ปิดใช้งาน"));
    }
    row.append(info, controls);
    rulesList.appendChild(row);
  });

  const logsList = document.getElementById("mod-logs-list");
  logsList.innerHTML = "";
  if (!(data.logs || []).length) {
    logsList.appendChild(el("p", "admin-note", "ยังไม่มีการบันทึกการบล็อก"));
  }
  (data.logs || []).forEach((log) => {
    const row = el("div", "admin-item compact");
    const info = el("div", "admin-admin-info");
    info.append(
      el("strong", "", "ตรวจพบ: " + (log.matched_term || "—") + " · " + categoryLabel(log.category)),
      el("span", "admin-note", (log.source || "unknown") + (log.field ? " / " + log.field : "") + " · " + (log.content || "").slice(0, 120))
    );
    const meta = el("span", "admin-item-time", formatTime(log.created_at));
    row.append(info, meta);
    logsList.appendChild(row);
  });

  const result = document.getElementById("mod-test-result");
  result.classList.add("hidden");
  result.innerHTML = "";
}

document.getElementById("mod-test-btn").addEventListener("click", async () => {
  const text = document.getElementById("mod-test-input").value;
  const box = document.getElementById("mod-test-result");
  box.classList.remove("hidden");
  box.innerHTML = "";
  try {
    const result = await adminApi("/api/admin/moderation/test", { method: "POST", body: { text } });
    if (!result.flagged) {
      box.appendChild(el("p", "admin-mod-clean", "ไม่พบคำหยาบหรือคำไม่เหมาะสม"));
      return;
    }
    box.appendChild(el("p", "admin-mod-hit", "ตรวจพบคำไม่เหมาะสม " + result.matches.length + " รายการ"));
    const list = el("ul", "admin-mod-matches");
    result.matches.forEach((match) => {
      const li = el("li", "", "คำว่า \"" + match.term + "\" · " + (match.label || match.category));
      list.appendChild(li);
    });
    box.appendChild(list);
  } catch (error) {
    box.appendChild(el("p", "admin-mod-hit", errorMessage(error)));
  }
});

document.getElementById("mod-rule-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const msg = document.getElementById("mod-rule-msg");
  msg.textContent = "";
  msg.classList.remove("error");
  const term = document.getElementById("mod-term").value.trim();
  const category = document.getElementById("mod-category").value;
  try {
    await adminApi("/api/admin/moderation/rules", { method: "POST", body: { term, category } });
    document.getElementById("mod-rule-form").reset();
    toast("เพิ่มคำต้องห้ามแล้ว");
    await loadModeration();
  } catch (error) {
    msg.textContent = errorMessage(error);
    msg.classList.add("error");
  }
});

// ===== ประวัติการแก้ไข =====
async function loadAudit() {
  const data = await adminApi("/api/admin/audit");
  const list = document.getElementById("audit-list");
  list.innerHTML = "";
  if (!(data.logs || []).length) {
    list.appendChild(el("p", "admin-note", "ยังไม่มีประวัติการแก้ไข"));
    return;
  }
  (data.logs || []).forEach((log) => {
    const row = el("div", "admin-item compact");
    const main = el("div", "admin-audit-main");
    main.append(
      el("strong", "", (ACTION_LABELS[log.action] || log.action) + (log.entity_type ? " · " + log.entity_type + (log.entity_id ? " #" + log.entity_id : "") : "")),
      el("span", "admin-note", log.details || "")
    );
    const meta = el("div", "admin-audit-meta");
    meta.append(el("span", "", log.admin_email || "system"), el("span", "", formatTime(log.created_at)));
    row.append(main, meta);
    list.appendChild(row);
  });
}

document.getElementById("audit-refresh-btn").addEventListener("click", () => loadAudit().catch((e) => toast(errorMessage(e), true)));

// ===== แท็บและข้อมูลผู้ดูแล =====
function renderAdminHeader() {
  if (!state.admin) return;
  const roleLabel = ROLE_LABELS[state.admin.role] || state.admin.role;
  document.getElementById("admin-user-name").textContent = state.admin.fullname;
  document.getElementById("admin-user-role").textContent = roleLabel;
  const sideName = document.getElementById("admin-side-name");
  const sideRole = document.getElementById("admin-side-role");
  const sideAvatar = document.getElementById("admin-side-avatar");
  if (sideName) sideName.textContent = state.admin.fullname;
  if (sideRole) sideRole.textContent = roleLabel;
  if (sideAvatar) sideAvatar.textContent = String(state.admin.fullname || "A").trim().charAt(0).toUpperCase();
  const workflowHint = document.getElementById("hadith-workflow-hint");
  if (workflowHint) {
    workflowHint.textContent =
      state.admin.role === "reviewer"
        ? "สิทธิ์ของคุณ: ตรวจ ส่งกลับแก้ไข และอนุมัติเผยแพร่"
        : state.admin.role === "editor"
        ? "สิทธิ์ของคุณ: สร้าง/แก้ไข/ส่งตรวจ (เผยแพร่ได้เมื่อผู้ตรวจทานหรือผู้ดูแลหลักอนุมัติ)"
        : "สิทธิ์ของคุณ: จัดการได้ทุกอย่างรวมถึงเผยแพร่";
  }
  const adminsNav = document.getElementById("nav-admins");
  const hadithNewBtn = document.getElementById("hadith-new-btn");
  if (state.admin.role === "super_admin") {
    adminsNav.classList.remove("hidden");
  } else {
    adminsNav.classList.add("hidden");
  }
  if (state.admin.role === "reviewer") {
    hadithNewBtn.classList.add("hidden");
  } else {
    hadithNewBtn.classList.remove("hidden");
  }
}


const PAGE_TITLES = {
  dashboard: "แดชบอร์ด",
  hadiths: "จัดการหะดีษ",
  admins: "ผู้ดูแลและสิทธิ์",
  feedback: "รายงานปัญหาและข้อเสนอแนะ",
  moderation: "คัดกรองคำหยาบ",
  audit: "ประวัติการแก้ไข",
};

function setTab(name) {
  state.activeTab = name;
  const title = document.getElementById("admin-page-title");
  if (title) title.textContent = PAGE_TITLES[name] || "AL-FARIS Admin";
  document.querySelectorAll(".admin-nav-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === name));
  document.querySelectorAll(".admin-panel").forEach((panel) => panel.classList.toggle("active", panel.id === "tab-" + name));
  const loaders = {
    dashboard: loadDashboard,
    hadiths: loadHadiths,
    admins: loadAdmins,
    feedback: loadFeedback,
    moderation: loadModeration,
    audit: loadAudit,
  };
  const loader = loaders[name];
  if (loader) loader().catch((error) => toast(errorMessage(error), true));
}

document.querySelectorAll(".admin-nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => setTab(btn.dataset.tab));
});

function goPending() {
  document.getElementById("hadith-status-filter").value = "pending";
  setTab("hadiths");
}

document.getElementById("go-pending-btn").addEventListener("click", goPending);
document.getElementById("quick-pending").addEventListener("click", goPending);
document.getElementById("dashboard-refresh-btn").addEventListener("click", () => loadDashboard().catch((e) => toast(errorMessage(e), true)));
document.getElementById("dash-audit-link").addEventListener("click", () => setTab("audit"));
document.getElementById("quick-feedback").addEventListener("click", () => setTab("feedback"));
document.getElementById("quick-moderation").addEventListener("click", () => setTab("moderation"));
document.getElementById("quick-new-hadith").addEventListener("click", () => openHadithModal(null));

document.getElementById("admin-logout").addEventListener("click", async () => {
  try {
    await adminApi("/api/admin/logout", { method: "POST" });
  } catch {}
  localStorage.removeItem(TOKEN_KEY);
  window.location.replace("admin-login.html");
});

async function boot() {
  if (!localStorage.getItem(TOKEN_KEY)) {
    window.location.replace("admin-login.html");
    return;
  }
  try {
    const data = await adminApi("/api/admin/me");
    state.admin = data.admin;
  } catch {
    return;
  }
  renderAdminHeader();
  setTab("dashboard");
  if (state.admin.role === "super_admin") loadAdmins().catch(() => {});
}

boot();
