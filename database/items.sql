-- โครงสร้างตารางสำหรับเก็บรายการ + ข้อมูลตัวอย่าง (คำที่ไม่ซ้ำกับรายการบนหน้าเว็บ)
-- ใช้เป็นโครงสร้างอ้างอิง: Worker จะต้องสร้างตารางนี้เองด้วย CREATE TABLE IF NOT EXISTS ก่อนเรียกใช้ครั้งแรก

CREATE TABLE IF NOT EXISTS items (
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

CREATE INDEX IF NOT EXISTS idx_items_owner ON items (owner_id);

-- ข้อมูลตัวอย่าง (owner_id = 2 คือผู้ใช้ที่มีอยู่ในฐานข้อมูลตอนนี้)
INSERT OR IGNORE INTO items (id, owner_id, type, arabic, translation, note) VALUES
  (1, 2, 'vocabulary', 'شَمْس', 'ดวงอาทิตย์', ''),
  (2, 2, 'vocabulary', 'قَمَر', 'ดวงจันทร์', ''),
  (3, 2, 'vocabulary', 'سَيَّارَة', 'รถยนต์', ''),
  (4, 2, 'vocabulary', 'بَحْر', 'ทะเล', ''),
  (5, 2, 'vocabulary', 'زَهْرَة', 'ดอกไม้', ''),
  (6, 2, 'vocabulary', 'مَطَر', 'ฝน', ''),
  (7, 2, 'vocabulary', 'وَلَد', 'เด็กชาย', ''),
  (8, 2, 'vocabulary', 'طَبِيب', 'แพทย์', '');
