-- โครงสร้างตารางของระบบสมาชิก AL-FARIS
-- Worker จะสร้างตารางพวกนี้ให้อัตโนมัติตอนเริ่มทำงาน (ไฟล์นี้เก็บไว้ให้ดูโครงสร้าง)

CREATE TABLE IF NOT EXISTS users (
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
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ประวัติการเข้าสู่ระบบ (อุปกรณ์ + เวลา)
CREATE TABLE IF NOT EXISTS login_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ใครติดตามใคร (following / followers)
CREATE TABLE IF NOT EXISTS follows (
  follower_id INTEGER NOT NULL,
  followee_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (follower_id, followee_id)
);

-- ใครกดถูกใจใคร (likes)
CREATE TABLE IF NOT EXISTS likes (
  user_id INTEGER NOT NULL,
  target_id INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, target_id)
);

-- รายการคำศัพท์และหะดีษของผู้ใช้ (เพิ่ม/แก้ไข/ลบผ่าน /api/items)
CREATE TABLE IF NOT EXISTS user_items (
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
);

CREATE INDEX IF NOT EXISTS idx_user_items_owner ON user_items (owner_id);
