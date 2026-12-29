// ===== ระบบคัดกรองคำหยาบ =====
// รวมคำหยาบ/คำดูหมิ่น/คำคุกคามภาษาไทยและอังกฤษ พร้อม normalize ข้อความ
// รองรับช่องว่าง/สัญลักษณ์คั่น, ตัวอักษรซ้ำ, zero-width, ตัวพิมพ์เล็ก-ใหญ่ และ leetspeak เบื้องต้น

export const MODERATION_CATEGORIES = {
  sexual: "คำหยาบทางเพศ",
  insult: "คำดูหมิ่น/ด่าทอ",
  harassment: "คุกคาม/ข่มขู่",
  violence: "ความรุนแรง",
  selfharm: "ทำร้ายตัวเอง",
  hate: "เกลียดชัง/ดูถูกกลุ่ม",
  english: "คำหยาบภาษาอังกฤษ",
};

// รูปแบบภาษาไทย: ใช้ regex เดิมและเพิ่มคำที่พบบ่อย (หลีกเลี่ยงคำปกติด้วย negative lookahead)
const THAI_RULES = [
  { re: /ควย/, category: "sexual" },
  { re: /เย็ด|เยด/, category: "sexual" },
  { re: /เหี้ย(?!น)/, category: "insult" },
  { re: /เชี่ย|เชี๊ย/, category: "insult" },
  { re: /ชิบหาย|ฉิบหาย/, category: "insult" },
  { re: /แม่ง(?!าน)/, category: "insult" },
  { re: /สัส|สัด(?!ส่วน|สรร|สัน|นิ|ตะ)/, category: "insult" },
  { re: /หี(?!บ)/, category: "sexual" },
  { re: /ไอ้สัด|อีสัด|ไอ้ห่า|อีห่า|ห่าเอ๊ย/, category: "insult" },
  { re: /อีดอก|ดอกทอง/, category: "sexual" },
  { re: /ปากหมา|หน้าด้าน/, category: "insult" },
  { re: /โง่|โง่เง่า|ปัญญาอ่อน/, category: "insult" },
  { re: /ตอแหล|ระยำ/, category: "insult" },
  { re: /ไอ้ควาย|อีควาย|ไอ้สัตว์|อีสัตว์/, category: "insult" },
  { re: /ไปตาย|ตายห่า/, category: "violence" },
  { re: /หุบปาก|ไสหัว/, category: "harassment" },
  { re: /มึง|กู(?!ล)/, category: "insult" },
  { re: /ฆ่าตัวตาย|ไปตายซะ/, category: "selfharm" },
  { re: /ไอ้โง่|อีโง่|ไอ้บ้า|อีบ้า/, category: "insult" },
  { re: /กระหรี่|กะหรี่/, category: "sexual" },
  { re: /ข่มขืน/, category: "sexual" },
  { re: /ทำร้าย|ฆ่าแกง/, category: "violence" },
];

const ENGLISH_RULES = [
  { words: ["fuck", "motherfucker", "fucker"], category: "english" },
  { words: ["shit", "bullshit"], category: "english" },
  { words: ["bitch", "son of a bitch"], category: "english" },
  { words: ["bastard", "asshole", "dickhead"], category: "english" },
  { words: ["cunt", "pussy", "whore", "slut"], category: "sexual" },
  { words: ["faggot", "nigger", "nigga"], category: "hate" },
  { words: ["retard", "dumbass", "idiot", "moron", "imbecile", "stupid"], category: "english" },
  { words: ["stfu", "kys", "wtf", "shut up", "shutup"], category: "english" },
  { words: ["kill yourself", "go die"], category: "selfharm" },
  { words: ["porn"], category: "sexual" },
];

function escapeRegex(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function wordPattern(word) {
  return [...word]
    .map((char) => escapeRegex(char) + "+")
    .join("[\\s._*\\-]*");
}

const ENGLISH_RULES_RE = ENGLISH_RULES.map((rule) => ({
  category: rule.category,
  re: new RegExp(
    "\\b(?:" +
      rule.words.map((word) => word.split(/\s+/).map(wordPattern).join("[\\s._*\\-]+")).join("|") +
      ")(?:s|es|ed|ing|er|ers|y|ic|ity)?\\b"
  ),
}));

const BUILTIN_TERMS = [];
for (const rule of THAI_RULES) {
  const source = rule.re.source.replace(/\(\?![^)]*\)/g, "").replace(/\\/g, "");
  source.split("|").forEach((part) => {
    if (part) BUILTIN_TERMS.push({ term: part, category: rule.category });
  });
}
for (const rule of ENGLISH_RULES) {
  rule.words.forEach((word) => BUILTIN_TERMS.push({ term: word, category: rule.category }));
}

export const BUILTIN_RULE_COUNT = BUILTIN_TERMS.length;

function decodeLeet(text) {
  return text
    .replace(/[@4]/g, "a")
    .replace(/3/g, "e")
    .replace(/[1|]/g, "i")
    .replace(/0/g, "o")
    .replace(/[5$]/g, "s")
    .replace(/7/g, "t")
    .replace(/8/g, "b")
    .replace(/9/g, "g");
}

function collapseRepeats(text) {
  return text.replace(/(.)\1{2,}/g, "$1$1");
}

export function normalizeModerationText(value) {
  const raw = String(value ?? "")
    .normalize("NFKC")
    .replace(/[\u200B-\u200D\u2060\uFEFF\u180E]/g, "")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const compact = raw.replace(/[\s._*\-~^'"`.,!?()[\]{}<>:;|\\/+=]+/g, "");
  const leet = decodeLeet(raw);
  const leetCompact = decodeLeet(compact);
  const variants = new Set([
    raw,
    compact,
    collapseRepeats(raw),
    collapseRepeats(compact),
    leet,
    leetCompact,
    collapseRepeats(leetCompact),
  ]);
  return [...variants].filter(Boolean);
}

// ตรวจข้อความหลายช่อง: values = string | { field, value }[]
export function moderateText(values, customRules) {
  const list = Array.isArray(values) ? values : [values];
  const matches = [];
  const seen = new Set();
  const custom = Array.isArray(customRules) ? customRules : [];

  for (const entry of list) {
    const field = entry && typeof entry === "object" && !Array.isArray(entry) ? entry.field || "" : "";
    const value = entry && typeof entry === "object" && !Array.isArray(entry) ? entry.value : entry;
    if (value === null || value === undefined) continue;
    const text = String(value);
    if (text.trim() === "") continue;

    const variants = normalizeModerationText(text);
    const addMatch = (term, category) => {
      const key = field + "|" + term + "|" + category;
      if (seen.has(key)) return;
      seen.add(key);
      matches.push({ field, term, category, label: MODERATION_CATEGORIES[category] || category });
    };

    for (const variant of variants) {
      for (const rule of THAI_RULES) {
        if (rule.re.test(variant)) addMatch(rule.re.source, rule.category);
      }
      for (const rule of ENGLISH_RULES_RE) {
        if (rule.re.test(variant)) addMatch(rule.re.source, rule.category);
      }
      for (const customRule of custom) {
        const term = String(customRule.term || "").normalize("NFKC").toLowerCase().trim();
        if (!term) continue;
        if (variant.includes(term.replace(/\s+/g, "")) || variant.includes(term)) {
          addMatch(customRule.term, customRule.category || "insult");
        }
      }
    }
  }

  return {
    flagged: matches.length > 0,
    matches,
  };
}

// คงชื่อฟังก์ชันเดิมไว้ให้โค้ดส่วนอื่นเรียกใช้ได้
export function hasInappropriateText(...values) {
  return moderateText(values).flagged;
}
