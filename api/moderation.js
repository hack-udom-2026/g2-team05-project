const THAI_PATTERNS = [
  /ควย/,
  /เย็ด/,
  /เหี้ย(?!น)/,
  /เชี่ย/,
  /ชิบหาย|ฉิบหาย/,
  /แม่ง(?!าน)/,
  /สัส/,
  /สัด(?!ส่วน|สรร|สัน|นิ|ตะ)/,
  /หี(?!บ)/,
  /ไอ้สัด|อีสัด/,
  /ไอ้ห่า|อีห่า|ห่าเอ๊ย/,
  /อีดอก|ดอกทอง/,
  /ปากหมา/,
  /หน้าด้าน/,
  /โง่/,
  /ปัญญาอ่อน/,
  /ตอแหล/,
  /ระยำ/,
  /ไอ้ควาย|อีควาย/,
  /ไอ้สัตว์|อีสัตว์/,
  /ไปตาย|ตายห่า/,
  /หุบปาก|ไสหัว/,
  /มึง/,
];

const ENGLISH_WORDS = [
  "fuck",
  "motherfucker",
  "shit",
  "bullshit",
  "bitch",
  "bastard",
  "asshole",
  "dickhead",
  "cunt",
  "pussy",
  "whore",
  "slut",
  "faggot",
  "nigger",
  "nigga",
  "retard",
  "dumbass",
  "idiot",
  "moron",
  "imbecile",
  "stupid",
  "stfu",
  "kys",
  "wtf",
  "shut up",
  "shutup",
  "kill yourself",
  "porn",
];

function wordPattern(word) {
  return [...word]
    .map((char) => char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "+")
    .join("[\\s._*\\-]*");
}

const ENGLISH_PATTERN = new RegExp(
  "\\b(?:" +
    ENGLISH_WORDS.map((word) => word.split(/\s+/).map(wordPattern).join("[\\s._*\\-]+")).join("|") +
    ")(?:s|es|ed|ing|er|ers|y|ic|ity)?\\b"
);

export function hasInappropriateText(...values) {
  for (const value of values) {
    if (value === null || value === undefined) continue;
    const text = String(value);
    if (text.trim() === "") continue;

    const base = text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[\u200B-\u200D\u2060\uFEFF]/g, "");
    const compact = base.replace(/[\s._*\-~^'"`.,!?()[\]{}<>:;|\\/]+/g, "");

    if (THAI_PATTERNS.some((pattern) => pattern.test(base) || pattern.test(compact))) {
      return true;
    }

    const leet = base
      .replace(/[@4]/g, "a")
      .replace(/3/g, "e")
      .replace(/[1|]/g, "i")
      .replace(/0/g, "o")
      .replace(/[5$]/g, "s")
      .replace(/7/g, "t")
      .replace(/8/g, "b")
      .replace(/9/g, "g");

    if (ENGLISH_PATTERN.test(leet)) return true;
  }
  return false;
}
