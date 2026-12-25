-- โครงสร้างตารางของระบบสมาชิก AL-FARIS
-- Worker จะสร้างตารางพวกนี้ให้อัตโนมัติตอนเริ่มทำงาน (ไฟล์นี้เก็บไว้ให้ดูโครงสร้าง)

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  fullname TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
