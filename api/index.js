import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const applicants = [
  { id: 1, fullname: "Ahmad Alfaris", email: "ahmad@example.com" },
  { id: 2, fullname: "Sara Yusuf", email: "sara@example.com" },
  { id: 3, fullname: "มุฮัมมัด อาลี", email: "muhammad@example.com" },
];

let nextId = 4;

app.get("/api/items", (req, res) => {
  res.json(applicants);
});

app.post("/api/items", (req, res) => {
  const fullname = (req.body?.fullname || "").trim();
  const email = (req.body?.email || "").trim();

  if (fullname === "" || email === "") {
    return res.status(400).json({ error: "กรุณากรอกชื่อ-นามสกุลและอีเมล" });
  }

  const applicant = { id: nextId++, fullname, email };
  applicants.push(applicant);
  res.status(201).json(applicant);
});

// ระบบสมาชิก: สมัคร / เข้าสู่ระบบ / ออกจากระบบ (เก็บรหัสผ่านเป็น hash เท่านั้น ไม่เก็บรหัสจริง)

const PBKDF2_ITERATIONS = 100000;

let tablesReady = null;

function ready() {
  if (!tablesReady) {
    tablesReady = Promise.all([
      env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          email TEXT NOT NULL UNIQUE,
          fullname TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      ).run(),
      env.DB.prepare(
        `CREATE TABLE IF NOT EXISTS sessions (
          token TEXT PRIMARY KEY,
          user_id INTEGER NOT NULL,
          created_at TEXT NOT NULL DEFAULT (datetime('now'))
        )`
      ).run(),
    ]);
  }
  return tablesReady;
}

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

app.post("/api/signup", async (req, res) => {
  await ready();

  const fullname = (req.body?.fullname || "").trim();
  const email = (req.body?.email || "").trim().toLowerCase();
  const password = req.body?.password || "";

  if (fullname === "" || !email.includes("@") || password.length < 8) {
    return res.status(400).json({ error: "invalid_input" });
  }

  const existing = await env.DB.prepare("SELECT id FROM users WHERE email = ?").bind(email).first();
  if (existing) {
    return res.status(409).json({ error: "email_taken" });
  }

  const passwordHash = await hashPassword(password);

  let user;
  try {
    user = await env.DB.prepare(
      "INSERT INTO users (email, fullname, password_hash) VALUES (?, ?, ?) RETURNING id, email, fullname, created_at"
    ).bind(email, fullname, passwordHash).first();
  } catch (err) {
    if (String(err).includes("UNIQUE")) {
      return res.status(409).json({ error: "email_taken" });
    }
    throw err;
  }

  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").bind(token, user.id).run();

  res.status(201).json({ user, token });
});

app.post("/api/login", async (req, res) => {
  await ready();

  const email = (req.body?.email || "").trim().toLowerCase();
  const password = req.body?.password || "";

  const user = await env.DB.prepare(
    "SELECT id, email, fullname, created_at, password_hash FROM users WHERE email = ?"
  ).bind(email).first();

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return res.status(401).json({ error: "invalid_login" });
  }

  const token = randomToken();
  await env.DB.prepare("INSERT INTO sessions (token, user_id) VALUES (?, ?)").bind(token, user.id).run();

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

app.get("/api/me", async (req, res) => {
  await ready();

  const token = readToken(req);
  const user = token
    ? await env.DB.prepare(
        "SELECT u.id, u.email, u.fullname, u.created_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?"
      ).bind(token).first()
    : null;

  if (!user) {
    return res.status(401).json({ error: "no_session" });
  }
  res.json({ user });
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
