import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";
import hadithsData from "../webpage/hadiths.json";
import vocabData from "../webpage/vocab.json";
import wordsData from "../webpage/words.json";
import alData from "../webpage/al.json";
import lessonsData from "./lessons.json";
import homeData from "./home.json";
import { hasInappropriateText } from "./moderation.js";

const app = express();
app.use(express.json({ limit: "512kb" }));

const COVER_PRESETS = ["emerald", "gold", "teal", "violet", "rose"];
const AVATAR_COLORS = ["gold", "blue", "green", "rose"];
const ACCENTS = ["gold", "blue", "green", "rose"];
const THEMES = ["system", "light", "dark"];
const FONT_MIN = 11;
const FONT_MAX = 50;
const FONT_DEFAULT = 16;
const LANGS = ["en", "th", "ar"];

// ค่าตั้งค่าเริ่มต้นของผู้ใช้ (แจ้งเตือน / หน้าตา / ภาษา / ความเป็นส่วนตัว)
const DEFAULT_SETTINGS = {
  notify_web: true,
  notify_email: false,
  notify_news: true,
  notify_events: true,
  notify_account: true,
  theme: "system",
  accent: "gold",
  font: FONT_DEFAULT,
  lang: null,
  privacy_show_email: true,
  privacy_data: true,
};

function cleanFont(value) {
  if (value === "small") return 15;
  if (value === "normal") return 16;
  if (value === "large") return 18;
  const num = Number(value);
  if (value !== null && value !== "" && Number.isInteger(num) && num >= FONT_MIN && num <= FONT_MAX) return num;
  return null;
}

// รับเฉพาะคีย์ที่รู้จักและค่าที่ถูกชนิดเท่านั้น (กันการแก้ไขโดยไม่ได้รับอนุญาต)
function cleanSettings(input) {
  const raw = input && typeof input === "object" && !Array.isArray(input) ? input : {};
  const out = {};
  for (const key of ["notify_web", "notify_email", "notify_news", "notify_events", "notify_account", "privacy_show_email", "privacy_data"]) {
    if (typeof raw[key] === "boolean") out[key] = raw[key];
  }
  if (THEMES.includes(raw.theme)) out.theme = raw.theme;
  if (ACCENTS.includes(raw.accent)) out.accent = raw.accent;
  const font = cleanFont(raw.font);
  if (font !== null) out.font = font;
  if (LANGS.includes(raw.lang)) out.lang = raw.lang;
  return out;
}

function mergeSettings(raw) {
  let parsed = {};
  try {
    parsed = JSON.parse(raw || "{}");
  } catch {}
  return { ...DEFAULT_SETTINGS, ...cleanSettings(parsed) };
}

function userAgent(req) {
  return String(req.headers["user-agent"] || "").slice(0, 300);
}

async function recordLogin(userId, ua) {
  await env.DB.prepare("INSERT INTO login_events (user_id, user_agent) VALUES (?, ?)").bind(userId, ua).run();
}

let tablesReady = null;

function ready() {
  if (!tablesReady) {
    tablesReady = (async () => {
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT NOT NULL UNIQUE,
          fullname TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          bio TEXT,
          username TEXT,
          cover TEXT,
          avatar_color TEXT,
          avatar_url TEXT,
          cover_url TEXT,
          settings TEXT,
          status TEXT NOT NULL DEFAULT 'active',
          points INTEGER NOT NULL DEFAULT 0,
          last_point_day TEXT,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      ).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS sessions (
          token TEXT PRIMARY KEY,
          user_id INTEGER NOT NULL,
          user_agent TEXT,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      ).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS login_events (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          user_id INTEGER NOT NULL,
          user_agent TEXT,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      ).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS follows (
          follower_id INTEGER NOT NULL,
          followee_id INTEGER NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now')),
          PRIMARY KEY (follower_id, followee_id)
        )`
      ).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS likes (
          user_id INTEGER NOT NULL,
          target_id INTEGER NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now')),
          PRIMARY KEY (user_id, target_id)
        )`
      ).run();
      await env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          owner_id INTEGER NOT NULL,
          type TEXT NOT NULL DEFAULT 'vocabulary',
          category INTEGER,
          arabic TEXT NOT NULL,
          translation TEXT NOT NULL,
          note TEXT NOT NULL DEFAULT '',
          payload TEXT NOT NULL DEFAULT '{}',
          created_at TEXT NOT NULL DEFAULT (datetime('now')),
          updated_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      ).run();
      await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_items_owner ON items (owner_id)`).run();
      // ย้ายข้อมูลเดิมจากตาราง user_items (ถ้ามี) เข้าตาราง items ครั้งเดียว
      try {
        await env.DB.prepare(
          `INSERT INTO items (owner_id, type, category, arabic, translation, note, payload, created_at, updated_at)
           SELECT u.owner_id, u.type, u.category, u.arabic, u.translation, u.note, u.payload, u.created_at, u.updated_at
           FROM user_items u
           WHERE NOT EXISTS (
             SELECT 1 FROM items i
             WHERE i.owner_id = u.owner_id AND i.type = u.type AND i.arabic = u.arabic
               AND i.translation = u.translation AND i.created_at = u.created_at
           )`
        ).run();
      } catch {}
      // ฐานข้อมูลเดิมที่สร้างไว้ก่อนหน้า: เติมคอลัมน์ใหม่ให้ (ถ้ามีอยู่แล้วจะข้ามไปเอง)
      for (const column of ["bio TEXT", "username TEXT", "cover TEXT", "avatar_color TEXT", "avatar_url TEXT", "cover_url TEXT", "settings TEXT", "points INTEGER NOT NULL DEFAULT 0", "last_point_day TEXT"]) {
        await env.DB.prepare(`ALTER TABLE users ADD COLUMN ${column}`).run().catch(() => {});
      }
      await env.DB.prepare(`ALTER TABLE sessions ADD COLUMN user_agent TEXT`).run().catch(() => {});
      // สถานะบัญชีมี default อยู่แล้วในตารางใหม่ แต่ตารางเดิมต้องเติมแบบระบุค่า
      await env.DB.prepare(`ALTER TABLE users ADD COLUMN status TEXT NOT NULL DEFAULT 'active'`).run().catch(() => {});
    })();
  }
  return tablesReady;
}

const PBKDF2_ITERATIONS = 100000;

function toHex(buffer) {
  return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function randomToken() {
  return toHex(crypto.getRandomValues(new Uint8Array(32)));
}

async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITERATIONS }, key, 256);
  return toHex(salt) + ":" + toHex(bits);
}

async function verifyPassword(password, stored) {
  const [saltHex, hashHex] = stored.split(":");
  const salt = new Uint8Array(saltHex.match(/../g).map((h) => parseInt(h, 16)));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: PBKDF2_ITERATIONS }, key, 256);
  return toHex(bits) === hashHex;
}

function readToken(req) {
  const auth = req.headers.authorization || "";
  return auth.startsWith("Bearer ") ? auth.slice(7) : "";
}

async function readSession(req) {
  await ready();
  const token = readToken(req);
  return token
    ? env.DB.prepare("SELECT user_id FROM sessions WHERE token = ?").bind(token).first()
    : null;
}

function requireSession(res) {
  res.status(401).json({ error: "no_session" });
}

// รายการข้อมูลที่ผู้ใช้ต้องกรอกในหน้าบัญชี (ใช้ชื่อรายการใหม่ ไม่ซ้ำกับเนื้อหาบทเรียนเดิม)
const ACCOUNT_FORM_ITEMS = [
  {
    name: "account_personal_info",
    label: "ข้อมูลส่วนตัว",
    description: "ชื่อ-นามสกุลและคำแนะนำตัว",
    input: "text",
    required: true,
    autocomplete: "name",
    maxlength: 60,
  },
  {
    name: "account_password",
    label: "รหัสผ่าน",
    description: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
    input: "password",
    required: true,
    autocomplete: "new-password",
    minlength: 8,
  },
  {
    name: "account_email",
    label: "อีเมล",
    description: "อีเมลที่ใช้เข้าสู่ระบบ",
    input: "email",
    required: true,
    autocomplete: "email",
  },
  {
    name: "account_username",
    label: "ชื่อผู้ใช้",
    description: "ชื่อผู้ใช้ 3-20 ตัวอักษร a-z 0-9 หรือ _",
    input: "text",
    required: false,
    autocomplete: "username",
    maxlength: 20,
  },
];

// เนื้อหาการเรียนทั้งหมดของเว็บ (อ่านได้โดยไม่ต้องเข้าสู่ระบบ)
function contentPayload() {
  return {
    hadiths: hadithsData.hadiths,
    hadithCategories: hadithsData.categories,
    vocabCategories: vocabData.categories,
    words: wordsData.words,
    lessons: lessonsData,
    alQuiz: alData.items,
    home: homeData,
    accountFields: ACCOUNT_FORM_ITEMS,
  };
}

// เนื้อหาบทเรียนเดิม ยังคงเส้นทางนี้ไว้เป็นทางเลือก
app.get("/api/content", (req, res) => {
  res.json(contentPayload());
});

// ===== /api/items: รายการทั้งเว็บ =====
const ITEM_TYPES = ["vocabulary", "hadith", "word", "lesson", "quiz", "category"];
let systemItemsCache = null;

function rowToItem(row) {
  if (!row) return null;
  let payload = {};
  try {
    payload = JSON.parse(row.payload || "{}");
  } catch {}
  if (row.type === "state") {
    return {
      id: row.id,
      type: "state",
      owner: row.owner_id,
      key: row.arabic,
      value: payload.value,
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  }
  return {
    id: row.id,
    type: row.type,
    owner: row.owner_id,
    category: row.category ?? null,
    arabic: row.arabic,
    translation: row.translation,
    note: row.note || "",
    payload,
    created_at: row.created_at,
    updated_at: row.updated_at,
  };
}

async function ownItems(req) {
  const session = await readSession(req);
  if (!session) return [];
  const rows = await env.DB.prepare("SELECT * FROM items WHERE owner_id = ? AND type != 'state' ORDER BY id").bind(session.user_id).all();
  return rows.results.map(rowToItem);
}

async function ownStateItems(req) {
  const session = await readSession(req);
  if (!session) return [];
  const rows = await env.DB.prepare("SELECT * FROM items WHERE owner_id = ? AND type = 'state' ORDER BY id").bind(session.user_id).all();
  return rows.results.map(rowToItem);
}

function cleanStateItem(body, existing) {
  const source = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  const key = source.key !== undefined ? String(source.key).trim().slice(0, 100) : existing?.key || "";
  if (!key) return null;
  const value = source.value !== undefined ? source.value : existing?.value;
  if (value === undefined) return null;
  try {
    if (JSON.stringify(value).length > 200000) return null;
  } catch {
    return null;
  }
  return { key, value };
}

// แปลงเนื้อหาบทเรียนในไฟล์ JSON เป็นรายการรูปแบบเดียวกัน เพื่อค้นหา/กรองได้ทั้งเว็บ
function systemItems() {
  if (systemItemsCache) return systemItemsCache;
  const list = [];
  hadithsData.hadiths.forEach((h, i) => {
    list.push({
      id: 100000 + i,
      type: "hadith",
      owner: "system",
      category: h.cat ?? null,
      arabic: h.ar || "",
      translation: h.th || "",
      note: h.title || "",
      payload: { no: h.no, source: h.source, grade: h.grade, pending: !!h.pending },
    });
  });
  vocabData.categories.forEach((cat, ci) => {
    (cat.words || []).forEach((w, wi) => {
      list.push({
        id: 200000 + ci * 1000 + wi,
        type: "vocabulary",
        owner: "system",
        category: cat.no ?? ci + 1,
        arabic: w.ar || "",
        translation: w.th || "",
        note: "",
        payload: {},
      });
    });
  });
  wordsData.words.forEach((w, i) => {
    list.push({
      id: 300000 + i,
      type: "word",
      owner: "system",
      category: null,
      arabic: w.ar || "",
      translation: w.th || "",
      note: "",
      payload: { no: w.no },
    });
  });
  alData.items.forEach((q, i) => {
    list.push({
      id: 400000 + i,
      type: "quiz",
      owner: "system",
      category: null,
      arabic: q.noun || "",
      translation: q.th || "",
      note: q.meaning || "",
      payload: q,
    });
  });
  let lessonId = 500000;
  const addLesson = (section, row) => {
    if (!row || typeof row !== "object") return;
    const arabic = typeof row.letter === "string" ? row.letter : typeof row.ar === "string" ? row.ar : row.title?.ar || "";
    const translation = typeof row.th === "string" ? row.th : row.title?.th || row.name?.th || row.translation?.th || row.desc?.th || "";
    const note = row.title?.en || row.name?.en || row.desc?.en || "";
    list.push({
      id: lessonId++,
      type: "lesson",
      owner: "system",
      category: null,
      arabic,
      translation: String(translation),
      note: String(note),
      payload: { section, ...row },
    });
  };
  ["alphabet", "diacriticsExamples", "vocab", "grammar", "reading", "exercises", "hadith", "hadithQuiz"].forEach((section) => {
    (lessonsData[section] || []).forEach((row) => addLesson(section, row));
  });
  (lessonsData.hadithCategories || []).forEach((cat, i) => {
    list.push({
      id: 600000 + i,
      type: "category",
      owner: "system",
      category: cat.cat ?? null,
      arabic: "",
      translation: cat.title?.th || (typeof cat.title === "string" ? cat.title : ""),
      note: cat.title?.en || "",
      payload: cat,
    });
  });
  ACCOUNT_FORM_ITEMS.forEach((field, i) => {
    list.push({
      id: 700000 + i,
      type: "account_field",
      owner: "system",
      category: null,
      arabic: "",
      translation: field.label,
      note: field.description,
      payload: field,
    });
  });
  systemItemsCache = list;
  return list;
}

function cleanItem(body, existing) {
  const source = body && typeof body === "object" && !Array.isArray(body) ? body : {};
  const type = source.type !== undefined ? String(source.type) : existing?.type || "vocabulary";
  if (!ITEM_TYPES.includes(type)) return null;
  const arabic = source.arabic !== undefined ? String(source.arabic).trim().slice(0, 500) : existing?.arabic || "";
  const translation = source.translation !== undefined ? String(source.translation).trim().slice(0, 500) : existing?.translation || "";
  const note = source.note !== undefined ? String(source.note).trim().slice(0, 500) : existing?.note || "";
  let category = existing?.category ?? null;
  if (source.category !== undefined) {
    const num = Number(source.category);
    category = Number.isInteger(num) ? num : null;
  }
  let payload = existing?.payload ?? {};
  if (source.payload !== undefined) {
    payload = source.payload && typeof source.payload === "object" && !Array.isArray(source.payload) ? source.payload : {};
  }
  return { type, category, arabic, translation, note, payload };
}

app.get("/api/items", async (req, res) => {
  if (req.query.view === "site") {
    return res.json(contentPayload());
  }
  if (req.query.type === "state") {
    return res.json(await ownStateItems(req));
  }
  const own = await ownItems(req);
  const hasFilter = req.query.type !== undefined || req.query.category !== undefined || req.query.q !== undefined;
  if (!hasFilter) {
    return res.json(own);
  }
  let list = [...systemItems(), ...own];
  if (req.query.type !== undefined) {
    const type = String(req.query.type) === "vocab" ? "vocabulary" : String(req.query.type);
    list = list.filter((row) => row.type === type);
  }
  if (req.query.category !== undefined && req.query.category !== "") {
    const category = Number(req.query.category);
    list = list.filter((row) => row.category === category);
  }
  if (req.query.q !== undefined && String(req.query.q).trim() !== "") {
    const needle = String(req.query.q).trim().toLowerCase();
    list = list.filter((row) => {
      const hay = [row.arabic, row.translation, row.note, row.payload?.source, row.payload?.grade, row.payload?.no]
        .map((value) => String(value ?? "").toLowerCase())
        .join(" ");
      return hay.includes(needle);
    });
  }
  res.json(list);
});

app.get("/api/items/:id", async (req, res) => {
  await ready();
  const id = Number(req.params.id);
  const row = await env.DB.prepare("SELECT * FROM items WHERE id = ?").bind(id).first();
  const item = rowToItem(row) || systemItems().find((entry) => entry.id === id);
  if (!item) return res.status(404).json({ error: "not_found" });
  res.json(item);
});

app.post("/api/items", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);
  if (req.body?.type === "state") {
    const data = cleanStateItem(req.body);
    if (!data) return res.status(400).json({ error: "invalid_input" });
    const existing = await env.DB.prepare(
      "SELECT id FROM items WHERE owner_id = ? AND type = 'state' AND arabic = ? ORDER BY id LIMIT 1"
    ).bind(session.user_id, data.key).first();
    const payload = JSON.stringify({ value: data.value });
    if (existing) {
      const updated = await env.DB.prepare(
        "UPDATE items SET payload = ?, updated_at = datetime('now') WHERE id = ? RETURNING *"
      ).bind(payload, existing.id).first();
      return res.json(rowToItem(updated));
    }
    const row = await env.DB.prepare(
      `INSERT INTO items (owner_id, type, category, arabic, translation, note, payload)
       VALUES (?, 'state', NULL, ?, '', '', ?) RETURNING *`
    ).bind(session.user_id, data.key, payload).first();
    return res.status(201).json(rowToItem(row));
  }
  const data = cleanItem(req.body);
  if (!data || data.arabic === "" || data.translation === "") {
    return res.status(400).json({ error: "invalid_input" });
  }
  if (hasInappropriateText(data.arabic, data.translation, data.note)) {
    return res.status(400).json({ error: "inappropriate_text" });
  }
  const row = await env.DB.prepare(
    `INSERT INTO items (owner_id, type, category, arabic, translation, note, payload)
     VALUES (?, ?, ?, ?, ?, ?, ?) RETURNING *`
  ).bind(session.user_id, data.type, data.category, data.arabic, data.translation, data.note, JSON.stringify(data.payload)).first();
  res.status(201).json(rowToItem(row));
});

app.put("/api/items/:id", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const id = Number(req.params.id);
  const row = await env.DB.prepare("SELECT * FROM items WHERE id = ?").bind(id).first();
  if (!row) {
    if (systemItems().some((entry) => entry.id === id)) return res.status(403).json({ error: "forbidden" });
    return res.status(404).json({ error: "not_found" });
  }
  if (row.owner_id !== session.user_id) return res.status(403).json({ error: "forbidden" });
  if (row.type === "state") {
    const data = cleanStateItem(req.body, rowToItem(row));
    if (!data) return res.status(400).json({ error: "invalid_input" });
    const updated = await env.DB.prepare(
      "UPDATE items SET arabic = ?, payload = ?, updated_at = datetime('now') WHERE id = ? RETURNING *"
    ).bind(data.key, JSON.stringify({ value: data.value }), id).first();
    return res.json(rowToItem(updated));
  }
  const data = cleanItem(req.body, rowToItem(row));
  if (!data || data.arabic === "" || data.translation === "") {
    return res.status(400).json({ error: "invalid_input" });
  }
  if (hasInappropriateText(data.arabic, data.translation, data.note)) {
    return res.status(400).json({ error: "inappropriate_text" });
  }
  const updated = await env.DB.prepare(
    `UPDATE items
     SET type = ?, category = ?, arabic = ?, translation = ?, note = ?, payload = ?, updated_at = datetime('now')
     WHERE id = ? RETURNING *`
  ).bind(data.type, data.category, data.arabic, data.translation, data.note, JSON.stringify(data.payload), id).first();
  res.json(rowToItem(updated));
});

app.delete("/api/items/:id", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const id = Number(req.params.id);
  const row = await env.DB.prepare("SELECT id, owner_id FROM items WHERE id = ?").bind(id).first();
  if (!row) {
    if (systemItems().some((entry) => entry.id === id)) return res.status(403).json({ error: "forbidden" });
    return res.status(404).json({ error: "not_found" });
  }
  if (row.owner_id !== session.user_id) return res.status(403).json({ error: "forbidden" });
  await env.DB.prepare("DELETE FROM items WHERE id = ?").bind(id).run();
  res.status(204).end();
});

// รายชื่อสมาชิก (พร้อมสถานะติดตาม/ถูกใจของผู้ใช้ปัจจุบัน)
app.get("/api/members", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const items = await env.DB.prepare(
    `SELECT u.id, u.fullname, u.email, u.username, u.settings, u.created_at, u.points,
      EXISTS(SELECT 1 FROM follows f WHERE f.follower_id = ? AND f.followee_id = u.id) AS followed,
      EXISTS(SELECT 1 FROM likes l WHERE l.user_id = ? AND l.target_id = u.id) AS liked
     FROM users u ORDER BY u.id`
  ).bind(session.user_id, session.user_id).all();
  // ผู้ใช้ที่ปิด "แสดงอีเมล" ไว้ → ไม่ส่งอีเมลออกไปให้คนอื่นเห็น
  const rows = items.results.map((row) => {
    const settings = mergeSettings(row.settings);
    delete row.settings;
    if (!settings.privacy_show_email) row.email = "";
    return row;
  });
  res.json(rows);
});

// ดูโปรไฟล์สาธารณะของสมาชิกคนหนึ่ง (สำหรับกดดูจากบอร์ดการแข่งขัน)
app.get("/api/members/:id", async (req, res) => {
  await ready();
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: "invalid_input" });
  const user = await env.DB.prepare(
    `SELECT id, fullname, email, username, bio, cover, cover_url, avatar_color, avatar_url, settings, points, created_at
     FROM users WHERE id = ?`
  ).bind(id).first();
  if (!user) return res.status(404).json({ error: "not_found" });
  const settings = mergeSettings(user.settings);
  delete user.settings;
  if (!settings.privacy_show_email) user.email = "";
  res.json({ user });
});

// บอร์ดการแข่งขันรายวิชา: รวมคะแนนสูงสุดของผู้ใช้แต่ละเกมในวิชานั้น
const LEADERBOARD_KEYS = {
  arabic: ["alfaris_vocab_match_best", "alfaris_al_best"],
  hadith: ["alfaris_match_best", "alfaris_source_best", "alfaris_word_best"],
};

app.get("/api/leaderboard", async (req, res) => {
  await ready();
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const subject = String(req.query.subject || "arabic");
  const keys = LEADERBOARD_KEYS[subject];
  if (!keys) return res.status(400).json({ error: "invalid_subject" });

  const users = await env.DB.prepare("SELECT id, fullname, username, points, avatar_url, avatar_color FROM users ORDER BY id").all();
  const placeholders = keys.map(() => "?").join(",");
  const states = await env.DB.prepare(
    `SELECT owner_id, payload FROM items WHERE type = 'state' AND arabic IN (${placeholders})`
  ).bind(...keys).all();

  const scores = new Map();
  for (const row of states.results) {
    let value = 0;
    try {
      value = Number(JSON.parse(row.payload || "{}").value);
    } catch {}
    if (!Number.isFinite(value) || value < 0) value = 0;
    scores.set(row.owner_id, (scores.get(row.owner_id) || 0) + value);
  }

  const members = users.results
    .map((u) => ({
      id: u.id,
      fullname: u.fullname,
      username: u.username || "",
      points: u.points || 0,
      avatar_url: u.avatar_url || "",
      avatar_color: u.avatar_color || "gold",
      score: scores.get(u.id) || 0,
    }))
    .sort((a, b) => b.score - a.score || b.points - a.points || a.id - b.id);

  res.json({ subject, members });
});

// ระบบสมาชิก: สมัคร / เข้าสู่ระบบ / ออกจากระบบ (เก็บรหัสผ่านเป็น hash เท่านั้น ไม่เก็บรหัสจริง)

app.post("/api/signup", async (req, res) => {
  await ready();

  const fullname = (req.body?.fullname || "").trim();
  const email = (req.body?.email || "").trim().toLowerCase();
  const password = req.body?.password || "";
  const ua = userAgent(req);

  if (fullname === "" || !email.includes("@") || password.length < 8) {
    return res.status(400).json({ error: "invalid_input" });
  }
  if (hasInappropriateText(fullname)) {
    return res.status(400).json({ error: "inappropriate_text" });
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (existing) {
    return res.status(409).json({ error: "email_taken" });
  }

  const passwordHash = await hashPassword(password);

  let user;
  try {
    user = await env.DB.prepare(
      "INSERT INTO users (email, fullname, password_hash, points) VALUES (?, ?, ?, 50) RETURNING id, email, fullname, points, created_at"
    ).bind(email, fullname, passwordHash).first();
  } catch (err) {
    if (String(err).includes("UNIQUE")) {
      return res.status(409).json({ error: "email_taken" });
    }
    throw err;
  }

  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token, user_id, user_agent) VALUES (?, ?, ?)").bind(token, user.id, ua).run();
  await recordLogin(user.id, ua);

  res.status(201).json({ user, token });
});

app.post("/api/login", async (req, res) => {
  await ready();

  const email = (req.body?.email || "").trim().toLowerCase();
  const password = req.body?.password || "";
  const ua = userAgent(req);

  const user = await env.DB.prepare(
    "SELECT id, email, fullname, created_at, password_hash FROM users WHERE email = ?"
  ).bind(email).first();

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return res.status(401).json({ error: "invalid_login" });
  }

  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token, user_id, user_agent) VALUES (?, ?, ?)").bind(token, user.id, ua).run();
  await recordLogin(user.id, ua);

  res.json({ user: { id: user.id, email: user.email, fullname: user.fullname, created_at: user.created_at }, token });
});

app.post("/api/logout", async (req, res) => {
  await ready();

  const token = readToken(req);
  if (token) {
    await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
  }
  res.status(204).end();
});

// ข้อมูลผู้ใช้ที่ล็อกอินอยู่ + แต้มรายวัน (+10 แต้ม วันละครั้ง)
app.get("/api/me", async (req, res) => {
  const session = await readSession(req);
  const user = session
    ? await env.DB.prepare(
        `SELECT u.id, u.email, u.fullname, u.username, u.created_at, u.bio, u.cover, u.cover_url, u.avatar_color, u.avatar_url, u.settings, u.status, u.points, u.last_point_day
         FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?`
      ).bind(readToken(req)).first()
    : null;

  if (!user) return requireSession(res);

  const today = new Date().toISOString().slice(0, 10);
  if (user.last_point_day !== today) {
    await env.DB.prepare("UPDATE users SET points = points + 10, last_point_day = ? WHERE id = ?").bind(today, user.id).run();
    user.points = (user.points || 0) + 10;
  }
  delete user.last_point_day;
  user.settings = mergeSettings(user.settings);

  res.json({ user });
});

// แก้ไขโปรไฟล์: ชื่อ / แนะนำตัว / ภาพปก / สีรูปโปรไฟล์ (ไม่ส่งค่าใดก็คงค่าเดิมไว้)
app.put("/api/profile", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const fullname = req.body?.fullname !== undefined ? String(req.body.fullname).trim().slice(0, 60) : null;
  const bio = req.body?.bio !== undefined ? String(req.body.bio).trim().slice(0, 200) : null;
  const cover = req.body?.cover !== undefined ? String(req.body.cover) : null;
  const avatarColor = req.body?.avatar_color !== undefined ? String(req.body.avatar_color) : null;
  const avatarUrl = req.body?.avatar_url !== undefined ? String(req.body.avatar_url) : null;
  const coverUrl = req.body?.cover_url !== undefined ? String(req.body.cover_url) : null;
  let username = null;
  let usernameChanged = false;
  if (req.body?.username !== undefined) {
    usernameChanged = true;
    username = String(req.body.username).trim().toLowerCase();
    if (username === "") username = null;
    else if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      return res.status(400).json({ error: "invalid_username" });
    }
  }

  if (fullname === "" ) {
    return res.status(400).json({ error: "invalid_input" });
  }
  if (hasInappropriateText(fullname, bio, username)) {
    return res.status(400).json({ error: "inappropriate_text" });
  }
  if (cover && !COVER_PRESETS.includes(cover)) {
    return res.status(400).json({ error: "invalid_cover" });
  }
  if (avatarColor && !AVATAR_COLORS.includes(avatarColor)) {
    return res.status(400).json({ error: "invalid_color" });
  }
  if (avatarUrl && !avatarUrl.startsWith("data:image/")) {
    return res.status(400).json({ error: "invalid_photo" });
  }
  if (avatarUrl && avatarUrl.length > 400000) {
    return res.status(400).json({ error: "photo_too_big" });
  }
  if (coverUrl && !coverUrl.startsWith("data:image/")) {
    return res.status(400).json({ error: "invalid_photo" });
  }
  if (coverUrl && coverUrl.length > 400000) {
    return res.status(400).json({ error: "photo_too_big" });
  }
  if (username) {
    const taken = await env.DB.prepare("SELECT id FROM users WHERE username = ? AND id != ?").bind(username, session.user_id).first();
    if (taken) {
      return res.status(409).json({ error: "username_taken" });
    }
  }

  const user = await env.DB.prepare(
    `UPDATE users SET fullname = COALESCE(?, fullname), bio = COALESCE(?, bio), cover = COALESCE(?, cover), avatar_color = COALESCE(?, avatar_color), avatar_url = COALESCE(?, avatar_url), cover_url = COALESCE(?, cover_url), username = CASE WHEN ? = 1 THEN ? ELSE username END
     WHERE id = ? RETURNING id, email, fullname, username, bio, cover, cover_url, avatar_color, avatar_url, settings, status, points, created_at`
  ).bind(fullname, bio, cover, avatarColor, avatarUrl, coverUrl, usernameChanged ? 1 : 0, username, session.user_id).first();
  user.settings = mergeSettings(user.settings);

  res.json({ user });
});

// สถิติของผู้ใช้: ติดตามอยู่ / ผู้ติดตาม / ถูกใจ / แต้มสะสม
app.get("/api/stats", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const id = session.user_id;

  const following = await env.DB.prepare("SELECT COUNT(*) AS c FROM follows WHERE follower_id = ?").bind(id).first();
  const followers = await env.DB.prepare("SELECT COUNT(*) AS c FROM follows WHERE followee_id = ?").bind(id).first();
  const likes = await env.DB.prepare("SELECT COUNT(*) AS c FROM likes WHERE target_id = ?").bind(id).first();
  const me = await env.DB.prepare("SELECT points FROM users WHERE id = ?").bind(id).first();

  res.json({
    following: following.c,
    followers: followers.c,
    likes: likes.c,
    points: me ? me.points : 0,
  });
});

// ติดตาม / ถูกใจ สมาชิกคนอื่น
async function socialTarget(req, res) {
  const session = await readSession(req);
  if (!session) {
    requireSession(res);
    return null;
  }
  const targetId = Number(req.params.id);
  if (!Number.isInteger(targetId) || targetId === session.user_id) {
    res.status(400).json({ error: "invalid_target" });
    return null;
  }
  const target = await env.DB.prepare("SELECT id FROM users WHERE id = ?").bind(targetId).first();
  if (!target) {
    res.status(404).json({ error: "not_found" });
    return null;
  }
  return { me: session.user_id, target: targetId };
}

app.post("/api/follow/:id", async (req, res) => {
  const pair = await socialTarget(req, res);
  if (!pair) return;
  await env.DB.prepare("INSERT INTO follows (follower_id, followee_id) VALUES (?, ?)").bind(pair.me, pair.target).run().catch(() => {});
  res.status(201).json({ ok: true });
});

app.delete("/api/follow/:id", async (req, res) => {
  const pair = await socialTarget(req, res);
  if (!pair) return;
  await env.DB.prepare("DELETE FROM follows WHERE follower_id = ? AND followee_id = ?").bind(pair.me, pair.target).run();
  res.json({ ok: true });
});

app.post("/api/like/:id", async (req, res) => {
  const pair = await socialTarget(req, res);
  if (!pair) return;
  await env.DB.prepare("INSERT INTO likes (user_id, target_id) VALUES (?, ?)").bind(pair.me, pair.target).run().catch(() => {});
  res.status(201).json({ ok: true });
});

app.delete("/api/like/:id", async (req, res) => {
  const pair = await socialTarget(req, res);
  if (!pair) return;
  await env.DB.prepare("DELETE FROM likes WHERE user_id = ? AND target_id = ?").bind(pair.me, pair.target).run();
  res.json({ ok: true });
});

// การแจ้งเตือน: ใครติดตาม/ถูกใจเราล่าสุด
app.get("/api/notifications", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const id = session.user_id;

  const events = await env.DB.prepare(
    `SELECT name, type, at FROM (
       SELECT u.fullname AS name, 'follow' AS type, f.created_at AS at FROM follows f JOIN users u ON u.id = f.follower_id WHERE f.followee_id = ?
       UNION ALL
       SELECT u.fullname AS name, 'like' AS type, l.created_at AS at FROM likes l JOIN users u ON u.id = l.user_id WHERE l.target_id = ?
     ) ORDER BY at DESC LIMIT 8`
  ).bind(id, id).all();

  res.json({ events: events.results, count: events.results.length });
});

// ===== ระบบตั้งค่าผู้ใช้ (User Settings) =====

// บันทึกการตั้งค่า (แจ้งเตือน / หน้าตา / ภาษา / ความเป็นส่วนตัว) — ส่งมาเฉพาะคีย์ที่จะแก้ก็ได้
app.put("/api/settings", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const current = await env.DB.prepare("SELECT settings FROM users WHERE id = ?").bind(session.user_id).first();
  const merged = { ...mergeSettings(current?.settings), ...cleanSettings(req.body) };
  await env.DB.prepare("UPDATE users SET settings = ? WHERE id = ?").bind(JSON.stringify(merged), session.user_id).run();

  res.json({ settings: merged });
});

// เปลี่ยนรหัสผ่าน: ต้องยืนยันรหัสเดิม + รหัสใหม่ต้องแข็งแรงพอ (มีตัวอักษรและตัวเลข ยาว 8 ขึ้นไป)
app.put("/api/password", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const currentPassword = String(req.body?.current_password || "");
  const newPassword = String(req.body?.new_password || "");

  const row = await env.DB.prepare("SELECT password_hash FROM users WHERE id = ?").bind(session.user_id).first();
  if (!row || !(await verifyPassword(currentPassword, row.password_hash))) {
    return res.status(401).json({ error: "wrong_password" });
  }
  if (newPassword.length < 8 || !/[a-zA-Z]/.test(newPassword) || !/[0-9]/.test(newPassword)) {
    return res.status(400).json({ error: "weak_password" });
  }

  const passwordHash = await hashPassword(newPassword);
  await env.DB.prepare("UPDATE users SET password_hash = ? WHERE id = ?").bind(passwordHash, session.user_id).run();
  // ตัดเซสชันอื่นทิ้ง เหลือเฉพาะเครื่องที่เพิ่งเปลี่ยนรหัสผ่าน
  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token != ?").bind(session.user_id, readToken(req)).run();

  res.json({ ok: true });
});

// อุปกรณ์ที่เข้าสู่ระบบอยู่ (ส่งแค่ข้อมูล ไม่ส่ง token)
app.get("/api/sessions", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const rows = await env.DB.prepare(
    "SELECT rowid AS id, user_agent, created_at, token = ? AS current FROM sessions WHERE user_id = ? ORDER BY created_at DESC"
  ).bind(readToken(req), session.user_id).all();

  res.json({ devices: rows.results });
});

// ออกจากระบบทุกอุปกรณ์ (ยกเว้นเครื่องที่กดอยู่)
app.delete("/api/sessions", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ? AND token != ?").bind(session.user_id, readToken(req)).run();
  res.json({ ok: true });
});

// ประวัติการเข้าสู่ระบบล่าสุด
app.get("/api/logins", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const rows = await env.DB.prepare(
    "SELECT user_agent, created_at FROM login_events WHERE user_id = ? ORDER BY id DESC LIMIT 10"
  ).bind(session.user_id).all();

  res.json({ events: rows.results });
});

// เปลี่ยนอีเมล: ต้องยืนยันรหัสผ่านก่อน
app.put("/api/account/email", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const email = String(req.body?.email || "").trim().toLowerCase();
  const password = String(req.body?.password || "");

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "invalid_input" });
  }
  const row = await env.DB.prepare("SELECT password_hash, email FROM users WHERE id = ?").bind(session.user_id).first();
  if (!row || !(await verifyPassword(password, row.password_hash))) {
    return res.status(401).json({ error: "wrong_password" });
  }
  if (row.email !== email) {
    const taken = await env.DB.prepare("SELECT id FROM users WHERE email = ? AND id != ?").bind(email, session.user_id).first();
    if (taken) {
      return res.status(409).json({ error: "email_taken" });
    }
  }

  const user = await env.DB.prepare(
    `UPDATE users SET email = ? WHERE id = ?
     RETURNING id, email, fullname, username, bio, cover, cover_url, avatar_color, avatar_url, settings, status, points, created_at`
  ).bind(email, session.user_id).first();
  user.settings = mergeSettings(user.settings);

  res.json({ user });
});

// ดาวน์โหลดข้อมูลส่วนตัว (ไม่มีรหัสผ่านและ token ปนออกมา)
app.get("/api/account/data", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);
  const id = session.user_id;

  const user = await env.DB.prepare(
    "SELECT id, email, fullname, username, bio, cover, cover_url, avatar_color, avatar_url, settings, status, points, created_at FROM users WHERE id = ?"
  ).bind(id).first();
  const follows = await env.DB.prepare(
    `SELECT f.created_at, u.fullname AS followed_name FROM follows f JOIN users u ON u.id = f.followee_id WHERE f.follower_id = ?`
  ).bind(id).all();
  const likes = await env.DB.prepare(
    `SELECT l.created_at, u.fullname AS liked_name FROM likes l JOIN users u ON u.id = l.target_id WHERE l.user_id = ?`
  ).bind(id).all();
  const logins = await env.DB.prepare(
    "SELECT user_agent, created_at FROM login_events WHERE user_id = ? ORDER BY id DESC LIMIT 50"
  ).bind(id).all();

  res.json({
    exported_at: new Date().toISOString(),
    user,
    follows: follows.results,
    likes: likes.results,
    login_history: logins.results,
  });
});

// ลบบัญชีถาวร: ยืนยันรหัสผ่านที่เซิร์ฟเวอร์ทุกครั้ง (ฝั่งหน้าเว็บมีการยืนยันหลายชั้นก่อนส่ง)
app.delete("/api/account", async (req, res) => {
  const session = await readSession(req);
  if (!session) return requireSession(res);

  const password = String(req.body?.password || "");
  const row = await env.DB.prepare("SELECT password_hash FROM users WHERE id = ?").bind(session.user_id).first();
  if (!row || !(await verifyPassword(password, row.password_hash))) {
    return res.status(401).json({ error: "wrong_password" });
  }

  const id = session.user_id;
  await env.DB.prepare("DELETE FROM likes WHERE user_id = ? OR target_id = ?").bind(id, id).run();
  await env.DB.prepare("DELETE FROM follows WHERE follower_id = ? OR followee_id = ?").bind(id, id).run();
  await env.DB.prepare("DELETE FROM login_events WHERE user_id = ?").bind(id).run();
  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id).run();
  await env.DB.prepare("DELETE FROM users WHERE id = ?").bind(id).run();

  res.json({ ok: true });
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
