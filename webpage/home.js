// JavaScript: หน้าหลักของ AL-FARIS — เมนู 3 ช่องด้านล่าง + เนื้อหาประจำวัน + ความก้าวหน้า

const translations = {
  en: {
    subtitle: "STUDYING ARABIC AND AL-HADITH",
    logoutButton: "LOG OUT",
    dailyTitle: "DAILY INSPIRATION",
    ayahTag: "AYAH OF THE DAY",
    hadithTag: "HADITH OF THE DAY",
    wordTag: "WORD OF THE DAY",
    readMore: "READ MORE",
    categoriesTitle: "LEARNING CATEGORIES",
    catArabicTitle: "ARABIC LEARNING",
    catHadithTitle: "HADITH LEARNING",
    subLetters: "Arabic alphabet",
    subVocab: "Vocabulary",
    subGrammar: "Grammar",
    subReading: "Reading & writing",
    subExercises: "Exercises",
    subHadithAr: "Hadith in Arabic",
    subHadithTh: "Thai translation",
    subHadithNote: "Hadith explanation",
    subHadithCat: "Hadith categories",
    subHadithQuiz: "Knowledge test",
    startCta: "START LEARNING →",
    recTitle: "RECOMMENDED LESSONS",
    badgeBeginner: "BEGINNER",
    badgePopular: "POPULAR",
    badgeNew: "NEW",
    levelBeginner: "Beginner",
    levelIntermediate: "Intermediate",
    minutesShort: "min",
    progressTitle: "MY LEARNING PROGRESS",
    lessonsDone: "Completed {n} of {m} lessons — keep going!",
    progressOverall: "OVERALL",
    progressArabic: "ARABIC",
    progressHadith: "HADITH",
    continueTitle: "CONTINUE LEARNING",
    resumeCta: "RESUME",
    featuresTitle: "MORE FEATURES",
    featureQuiz: "QUIZ",
    featureVocab: "VOCABULARY",
    featureBookmarks: "BOOKMARKS",
    featureHistory: "HISTORY",
    lettersTitle: "ARABIC ALPHABET",
    vocabTitle: "VOCABULARY",
    grammarTitle: "GRAMMAR",
    readingTitle: "READING & WRITING",
    exerciseTitle: "EXERCISES",
    hadithTitle: "SELECTED HADITH",
    hadithCatTitle: "HADITH CATEGORIES",
    hadithQuizTitle: "KNOWLEDGE TEST",
    membersTitle: "MEMBERS",
    memberSince: "Member since",
    searchPlaceholder: "Search lessons, words, hadith...",
    searchResultsTitle: "RESULTS",
    searchHint: "Type to search — lessons, vocabulary, hadith.",
    searchNone: "No results found",
    tagVocab: "VOCABULARY",
    tagGrammar: "GRAMMAR",
    tagReading: "READING & WRITING",
    tagExercise: "EXERCISE",
    tagHadith: "HADITH",
    tagCategory: "CATEGORY",
    tagQuiz: "QUIZ",
    tagLesson: "LESSON",
    tagAlphabet: "ALPHABET",
    viewArabic: "OPEN ARABIC TAB",
    viewHadith: "OPEN HADITH TAB",
  },
  th: {
    subtitle: "เรียนภาษาอาหรับและหะดีษ",
    logoutButton: "ออกจากระบบ",
    dailyTitle: "แรงบันดาลใจประจำวัน",
    ayahTag: "อายะฮ์ประจำวัน",
    hadithTag: "หะดีษประจำวัน",
    wordTag: "คำศัพท์ประจำวัน",
    readMore: "อ่านเพิ่มเติม",
    categoriesTitle: "หมวดหมู่การเรียน",
    catArabicTitle: "เรียนภาษาอาหรับ",
    catHadithTitle: "เรียนหะดีษ",
    subLetters: "ตัวอักษรภาษาอาหรับ",
    subVocab: "คำศัพท์ภาษาอาหรับ",
    subGrammar: "ไวยากรณ์ภาษาอาหรับ",
    subReading: "การอ่านและการเขียน",
    subExercises: "แบบฝึกหัด",
    subHadithAr: "หะดีษภาษาอาหรับ",
    subHadithTh: "คำแปลภาษาไทย",
    subHadithNote: "คำอธิบายหะดีษ",
    subHadithCat: "หมวดหมู่หะดีษ",
    subHadithQuiz: "แบบทดสอบความรู้",
    startCta: "เริ่มเรียน →",
    recTitle: "บทเรียนแนะนำ",
    badgeBeginner: "เริ่มต้น",
    badgePopular: "ยอดนิยม",
    badgeNew: "ใหม่",
    levelBeginner: "ระดับเริ่มต้น",
    levelIntermediate: "ระดับกลาง",
    minutesShort: "นาที",
    progressTitle: "ความก้าวหน้าการเรียน",
    lessonsDone: "เรียนจบแล้ว {n} จาก {m} บทเรียน — สู้ ๆ ต่อไป!",
    progressOverall: "รวม",
    progressArabic: "อาหรับ",
    progressHadith: "หะดีษ",
    continueTitle: "เรียนค้างไว้",
    resumeCta: "เรียนต่อ",
    featuresTitle: "ฟังก์ชันเพิ่มเติม",
    featureQuiz: "แบบทดสอบ",
    featureVocab: "คลังคำศัพท์",
    featureBookmarks: "บุ๊กมาร์ก",
    featureHistory: "ประวัติการเรียน",
    lettersTitle: "ตัวอักษรอาหรับ",
    vocabTitle: "คำศัพท์",
    grammarTitle: "ไวยากรณ์",
    readingTitle: "การอ่านและการเขียน",
    exerciseTitle: "แบบฝึกหัด",
    hadithTitle: "หะดีษคัดสรร",
    hadithCatTitle: "หมวดหมู่หะดีษ",
    hadithQuizTitle: "แบบทดสอบความรู้",
    membersTitle: "สมาชิก",
    memberSince: "สมาชิกตั้งแต่",
    searchPlaceholder: "ค้นหาบทเรียน คำศัพท์ หะดีษ...",
    searchResultsTitle: "ผลการค้นหา",
    searchHint: "พิมพ์เพื่อค้นหา — บทเรียน คำศัพท์ หะดีษ",
    searchNone: "ไม่พบผลลัพธ์",
    tagVocab: "คำศัพท์",
    tagGrammar: "ไวยากรณ์",
    tagReading: "การอ่านและการเขียน",
    tagExercise: "แบบฝึกหัด",
    tagHadith: "หะดีษ",
    tagCategory: "หมวดหมู่",
    tagQuiz: "แบบทดสอบ",
    tagLesson: "บทเรียน",
    tagAlphabet: "ตัวอักษร",
    viewArabic: "ดูในแท็บเรียนอาหรับ",
    viewHadith: "ดูในแท็บเรียนหะดีษ",
  },
  ar: {
    subtitle: "دراسة العربية والحديث",
    logoutButton: "تسجيل الخروج",
    dailyTitle: "إلهام يومي",
    ayahTag: "آية اليوم",
    hadithTag: "حديث اليوم",
    wordTag: "كلمة اليوم",
    readMore: "اقرأ المزيد",
    categoriesTitle: "أقسام التعلم",
    catArabicTitle: "تعلم العربية",
    catHadithTitle: "تعلم الحديث",
    subLetters: "الحروف العربية",
    subVocab: "المفردات",
    subGrammar: "القواعد",
    subReading: "القراءة والكتابة",
    subExercises: "التمارين",
    subHadithAr: "الحديث بالعربية",
    subHadithTh: "الترجمة التايلاندية",
    subHadithNote: "شرح الحديث",
    subHadithCat: "تصنيفات الحديث",
    subHadithQuiz: "اختبار المعرفة",
    startCta: "← ابدأ التعلم",
    recTitle: "دروس مقترحة",
    badgeBeginner: "مبتدئ",
    badgePopular: "مشهور",
    badgeNew: "جديد",
    levelBeginner: "مستوى مبتدئ",
    levelIntermediate: "مستوى متوسط",
    minutesShort: "دقيقة",
    progressTitle: "تقدمي في التعلم",
    lessonsDone: "أكملت {n} من {m} دروس — واصل!",
    progressOverall: "الإجمالي",
    progressArabic: "العربية",
    progressHadith: "الحديث",
    continueTitle: "تابع التعلم",
    resumeCta: "تابع",
    featuresTitle: "وظائف إضافية",
    featureQuiz: "اختبار",
    featureVocab: "المفردات",
    featureBookmarks: "المحفوظات",
    featureHistory: "السجل",
    lettersTitle: "الحروف العربية",
    vocabTitle: "المفردات",
    grammarTitle: "القواعد",
    readingTitle: "القراءة والكتابة",
    exerciseTitle: "التمارين",
    hadithTitle: "أحاديث مختارة",
    hadithCatTitle: "تصنيفات الحديث",
    hadithQuizTitle: "اختبار المعرفة",
    membersTitle: "الأعضاء",
    memberSince: "عضو منذ",
    searchPlaceholder: "ابحث في الدروس والمفردات والأحاديث...",
    searchResultsTitle: "النتائج",
    searchHint: "اكتب للبحث — دروس، مفردات، أحاديث",
    searchNone: "لا توجد نتائج",
    tagVocab: "مفردات",
    tagGrammar: "قواعد",
    tagReading: "قراءة وكتابة",
    tagExercise: "تمرين",
    tagHadith: "حديث",
    tagCategory: "تصنيف",
    tagQuiz: "اختبار",
    tagLesson: "درس",
    tagAlphabet: "حروف",
    viewArabic: "افتح قسم العربية",
    viewHadith: "افتح قسم الحديث",
  },
};

// วันที่เปลี่ยนเนื้อหาประจำวัน (หมุนเวียนตามจำนวนวัน)
const dayIndex = Math.floor(Date.now() / 86400000);

const dailyAyah = [
  {
    ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    source: { en: "SURAH AL-FATIHAH 1:1", th: "ซูเราะฮ์อัลฟาติฮะฮ์ 1:1", ar: "سورة الفاتحة ١:١" },
    translation: { en: "In the name of Allah, the Most Gracious, the Most Merciful.", th: "ด้วยพระนามของอัลลอฮ์ ผู้ทรงเมตตายิ่ง ผู้ทรงเมตตาแล้ว", ar: "بسم الله الرحمن الرحيم." },
    note: { en: "Almost every surah opens with this phrase — a reminder to begin everything with His name.", th: "ซูเราะฮ์เกือบทั้งหมดเปิดด้วยประโยคนี้ เตือนให้เราเริ่มต้นทุกสิ่งด้วยพระนามของพระองค์", ar: "تبدأ معظم السور بها، تذكيرٌ أن نبدأ كل شيء باسم الله." },
  },
  {
    ar: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    source: { en: "SURAH TA-HA 20:114", th: "ซูเราะฮ์ ฏอฮา 20:114", ar: "سورة طه ٢٠:١١٤" },
    translation: { en: "And say: My Lord, increase me in knowledge.", th: "และจงกล่าวว่า โอ้พระผู้อภิบัติของข้า ขอเพิ่มความรู้แก่ข้า", ar: "وقل ربِّ زدني علمًا." },
    note: { en: "A short prayer to recite before every study session.", th: "ดุอาสั้น ๆ ที่ควรกล่าวก่อนเรียนทุกครั้ง", ar: "دعاء قصير يُقال قبل كل درس." },
  },
];

const dailyHadith = [
  {
    ar: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    source: { en: "SAHIH AL-BUKHARI NO. 1", th: "เศาะเฮียะฮ์ อัลบุคอรี หมายเลข 1", ar: "صحيح البخاري ١" },
    translation: { en: "Actions are judged only by intentions.", th: "แท้จริงการงานทั้งหลายย่อมขึ้นอยู่กับเจตนา", ar: "إنما يُقبل العمل بحسب النية." },
    note: { en: "Every good deed starts with a sincere intention — set your intention before each lesson.", th: "การงานดีทุกอย่างเริ่มจากเจตนาที่บริสุทธิ์ ตั้งเจตนาก่อนเรียนทุกครั้ง", ar: "ابدأ كل درس بنية صادقة." },
  },
  {
    ar: "الطُّهُورُ شَطْرُ الْإِيمَانِ",
    source: { en: "SAHIH MUSLIM NO. 223", th: "เศาะเฮียะฮ์ มุสลิม หมายเลข 223", ar: "صحيح مسلم ٢٢٣" },
    translation: { en: "Cleanliness is half of faith.", th: "ความสะอาดเป็นครึ่งหนึ่งของอีมาน", ar: "الطهارة شطر الإيمان." },
    note: { en: "Islam cares about cleanliness of both body and heart.", th: "ศาสนาอิสลามให้ความสำคัญกับความสะอาดทั้งร่างกายและจิตใจ", ar: "يهتم الإسلام بنظافة الجسد والقلب معًا." },
  },
];

const dailyWord = [
  {
    ar: "مَرْحَبًا",
    translit: "marḥaban",
    meaning: { en: "Hello", th: "สวัสดี", ar: "تحية" },
    example: { en: "Marhaban bi-kum = welcome, everyone.", th: "มารฮะบัน บิกุม = ยินดีต้อนรับทุกท่าน", ar: "مرحبًا بكم = أهلاً بكم جميعًا." },
  },
  {
    ar: "عِلْم",
    translit: "ʿilm",
    meaning: { en: "Knowledge", th: "ความรู้", ar: "معرفة" },
    example: { en: "Ṭālib al-ʿilm = a seeker of knowledge.", th: "ฏอลิบุลอิลม์ = ผู้แสวงหาความรู้", ar: "طالب العلم = من يطلب العلم." },
  },
  {
    ar: "صَدِيق",
    translit: "ṣadīq",
    meaning: { en: "Friend", th: "เพื่อน", ar: "رفيق" },
    example: { en: "Hādhā ṣadīqī = this is my friend.", th: "ฮาซา ศอดีกี = นี่คือเพื่อนของฉัน", ar: "هذا صدیقي = هذا صديقي." },
  },
  {
    ar: "سَلَام",
    translit: "salām",
    meaning: { en: "Peace", th: "สันติภาพ", ar: "سلام" },
    example: { en: "As-salāmu ʿalaykum = peace be upon you.", th: "อัสสะลามุ อะลัยกุม = ขอความสันติสุขจงมีแก่ท่าน", ar: "السلام عليكم = تحية الإسلام." },
  },
];

const recommendedData = [
  {
    kind: "beginner",
    levelKind: "beginner",
    minutes: 20,
    goto: "arabic",
    title: { en: "The 28 Arabic letters", th: "ตัวอักษรอาหรับ 28 ตัว", ar: "حروف العربية الـ٢٨" },
    desc: { en: "Learn the letters one by one with names and sounds.", th: "เรียนตัวอักษรทีละตัว พร้อมชื่อเรียกและเสียงอ่าน", ar: "تعلّم الحروف حرفًا حرفًا مع أسمائها وأصواتها." },
  },
  {
    kind: "popular",
    levelKind: "intermediate",
    minutes: 45,
    goto: "hadith",
    title: { en: "An-Nawawi's 40 Hadith", th: "หะดีษ 40 หะดีษ (อันนาวะวี)", ar: "الأربعون النووية" },
    desc: { en: "Selected hadith with translation and explanation.", th: "หะดีษคัดสรรพร้อมคำแปลและคำอธิบาย", ar: "أحاديث مختارة مع الترجمة والشرح." },
  },
  {
    kind: "new",
    levelKind: "beginner",
    minutes: 15,
    goto: "arabic",
    title: { en: "Daily-life vocabulary", th: "คำศัพท์กิจวัตรประจำวัน", ar: "مفردات الحياة اليومية" },
    desc: { en: "The first 20 words you use every day.", th: "20 คำแรกที่ใช้ในชีวิตประจำวัน", ar: "أول ٢٠ كلمة تستخدمها كل يوم." },
  },
];

const progressData = {
  done: 3,
  total: 12,
  overall: 42,
  arabic: 45,
  hadith: 38,
  current: {
    title: { en: "Lesson 3: Harakat (short vowels)", th: "บทที่ 3: ฮาระกะฮ์ (สระสั้น)", ar: "الدرس ٣: الحركات" },
    goto: "arabic",
  },
};

const featureData = {
  quiz: [
    { title: { en: "Arabic letters", th: "ตัวอักษรอาหรับ", ar: "الحروف العربية" }, sub: { en: "10 questions", th: "10 ข้อ", ar: "١٠ أسئلة" } },
    { title: { en: "Vocabulary", th: "คำศัพท์", ar: "المفردات" }, sub: { en: "10 questions", th: "10 ข้อ", ar: "١٠ أسئلة" } },
    { title: { en: "Grammar", th: "ไวยากรณ์", ar: "القواعد" }, sub: { en: "8 questions", th: "8 ข้อ", ar: "٨ أسئلة" } },
    { title: { en: "Hadith", th: "หะดีษ", ar: "الحديث" }, sub: { en: "12 questions", th: "12 ข้อ", ar: "١٢ سؤالًا" } },
  ],
  vocab: [
    { ar: "مَرْحَبًا", title: { en: "Hello", th: "สวัสดี", ar: "تحية" }, sub: { en: "Saved 2 days ago", th: "บันทึกเมื่อ 2 วันที่แล้ว", ar: "قبل يومين" } },
    { ar: "كِتَاب", title: { en: "Book", th: "หนังสือ", ar: "مُصنَّف للقراءة" }, sub: { en: "Saved 3 days ago", th: "บันทึกเมื่อ 3 วันที่แล้ว", ar: "قبل ثلاثة أيام" } },
    { ar: "عِلْم", title: { en: "Knowledge", th: "ความรู้", ar: "معرفة" }, sub: { en: "Saved last week", th: "บันทึกเมื่อสัปดาห์ที่แล้ว", ar: "الأسبوع الماضي" } },
  ],
  bookmarks: [
    { title: { en: "Lesson 3: Harakat", th: "บทที่ 3: ฮาระกะฮ์", ar: "الدرس ٣: الحركات" }, sub: { en: "Arabic", th: "อาหรับ", ar: "العربية" } },
    { title: { en: "An-Nawawi's 40 Hadith", th: "หะดีษ 40 หะดีษ (อันนาวะวี)", ar: "الأربعون النووية" }, sub: { en: "Hadith", th: "หะดีษ", ar: "الحديث" } },
  ],
  history: [
    { title: { en: "Arabic letters: ب and ت", th: "อักษรอาหรับ: บา และ ตา", ar: "الحروف: ب و ت" }, sub: { en: "2 days ago", th: "2 วันที่แล้ว", ar: "قبل يومين" } },
    { title: { en: "Hadith: Actions by intentions", th: "หะดีษ: การงานด้วยเจตนา", ar: "حديث النيات" }, sub: { en: "Yesterday", th: "เมื่อวาน", ar: "أمس" } },
    { title: { en: "Vocabulary: first 4 words", th: "คำศัพท์ 4 คำแรก", ar: "أول ٤ مفردات" }, sub: { en: "3 days ago", th: "3 วันที่แล้ว", ar: "قبل ثلاثة أيام" } },
  ],
};

const lessonsData = {
  alphabet: [
    { letter: "ا", name: { en: "Alif", th: "อะลิฟ", ar: "أَلِف" } },
    { letter: "ب", name: { en: "Ba", th: "บา", ar: "باء" } },
    { letter: "ت", name: { en: "Ta", th: "ตา", ar: "تاء" } },
    { letter: "ث", name: { en: "Tha", th: "ซา", ar: "ثاء" } },
    { letter: "ج", name: { en: "Jim", th: "จีม", ar: "جيم" } },
    { letter: "ح", name: { en: "Ha", th: "ฮา", ar: "حاء" } },
    { letter: "خ", name: { en: "Kha", th: "คอ", ar: "خاء" } },
    { letter: "د", name: { en: "Dal", th: "ดาล", ar: "دال" } },
  ],
  vocab: [
    { ar: "مَرْحَبًا", translit: "marḥaban", meaning: { en: "Hello", th: "สวัสดี", ar: "تحية" } },
    { ar: "شُكْرًا", translit: "shukran", meaning: { en: "Thank you", th: "ขอบคุณ", ar: "شُكر" } },
    { ar: "كِتَاب", translit: "kitāb", meaning: { en: "Book", th: "หนังสือ", ar: "مُصنَّف للقراءة" } },
    { ar: "عِلْم", translit: "ʿilm", meaning: { en: "Knowledge", th: "ความรู้", ar: "معرفة" } },
  ],
  grammar: [
    {
      title: { en: "The definite article ال", th: "คำนำหน้านามเฉพาะ ال", ar: "أداة التعريف ال" },
      desc: { en: "ال makes a noun definite, like \"the\" in English.", th: "al- เติมหน้าคำนามเพื่อบอกว่าเป็นนามเฉพาะ เหมือน the ในภาษาอังกฤษ", ar: "ال تُلحق بالاسم لتجعله معرفة." },
    },
    {
      title: { en: "Word order: verb first", th: "ลำดับประโยค: กริยามาก่อน", ar: "الفعل في أول الجملة" },
      desc: { en: "A basic sentence starts with the verb, then the subject, then the object.", th: "ประโยคพื้นฐานเริ่มด้วยกริยา ตามด้วยประธานและกรรม", ar: "تبدأ الجملة بالفعل ثم الفاعل ثم المفعول به." },
    },
    {
      title: { en: "Possession with إضافة", th: "ความเป็นเจ้าของแบบอิฎอฟะฮ์", ar: "الإضافة" },
      desc: { en: "Two nouns joined together, like كِتَابُ الله \"the book of Allah\".", th: "นำคำนามสองคำมาต่อกัน เช่น كِتَابُ الله \"หนังสือของอัลลอฮ์\"", ar: "إلحاق اسم باسم آخر للدلالة على الملكية." },
    },
  ],
  reading: [
    {
      title: { en: "Harakat: the short vowels", th: "ฮาระกะฮ์: สระสั้น", ar: "الحركات: الحركات القصيرة" },
      desc: { en: "Fatha, kasra and damma change the sound of a letter.", th: "ฟัตฮะฮ์ กัสระฮ์ และ ดัมมะฮ์ เปลี่ยนเสียงของตัวอักษร", ar: "الفتحة والكسرة والضمة تغيّر صوت الحرف." },
    },
    {
      title: { en: "Sukun: the still letter", th: "ซุกูน: ตัวสะกด", ar: "السكون" },
      desc: { en: "A letter with sukun has no vowel and joins the next sound.", th: "ตัวอักษรที่มีซุกูนไม่มีสระ จะไปเชื่อมกับเสียงถัดไป", ar: "الحرف الساكن بلا حركة يُوصل بالذي بعده." },
    },
    {
      title: { en: "Tanwin: the double vowels", th: "ตันวีน: สระคู่", ar: "التنوين" },
      desc: { en: "The double marks at the end of words, like كِتَابًا.", th: "เครื่องหมายสระคู่ท้ายคำ เช่น كِتَابًا", ar: "علامات مزدوجة في آخر الكلمة مثل كتابًا." },
    },
  ],
  exercises: [
    {
      title: { en: "Match the words", th: "จับคู่คำศัพท์", ar: "طابق الكلمات" },
      desc: { en: "Match each Arabic word with its meaning.", th: "จับคู่คำภาษาอาหรับกับความหมายให้ถูกต้อง", ar: "اربط كل كلمة عربية بمعناها." },
    },
    {
      title: { en: "Fill in ال", th: "เติมคำว่า ال", ar: "أكمل أداة التعريف" },
      desc: { en: "Add ال to the nouns in short sentences.", th: "เติม al- ให้กับคำนามในประโยคสั้น ๆ", ar: "أضف ال إلى الأسماء في الجمل القصيرة." },
    },
    {
      title: { en: "Reading practice", th: "ฝึกอ่านออกเสียง", ar: "تدريب على القراءة" },
      desc: { en: "Read short phrases aloud with correct pronunciation.", th: "อ่านวลีสั้น ๆ ออกเสียงให้ถูกต้อง", ar: "اقرأ العبارات القصيرة بلفظ صحيح." },
    },
  ],
  hadith: [
    {
      ar: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
      source: { en: "SAHIH AL-BUKHARI NO. 1", th: "เศาะเฮียะฮ์ อัลบุคอรี หมายเลข 1", ar: "صحيح البخاري ١" },
      translation: { en: "Actions are judged only by intentions.", th: "แท้จริงการงานทั้งหลายย่อมขึ้นอยู่กับเจตนา", ar: "إنما يُقبل العمل بحسب النية." },
      note: { en: "Every good deed starts with a sincere intention.", th: "การงานดีทุกอย่างเริ่มจากเจตนาที่บริสุทธิ์", ar: "ابدأ كل عمل بنية صادقة." },
    },
    {
      ar: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللهُ لَهُ طَرِيقًا إِلَى الْجَنَّةِ",
      source: { en: "SAHIH MUSLIM NO. 2699", th: "เศาะเฮียะฮ์ มุสลิม หมายเลข 2699", ar: "صحيح مسلم ٢٦٩٩" },
      translation: { en: "Whoever travels a path seeking knowledge, Allah will ease for him a path to Paradise.", th: "ผู้ใดดำเนินตามทางเพื่อแสวงหาความรู้ อัลลอฮ์จะทำให้ทางไปสู่สรวงสวรรค์ง่ายแก่เขา", ar: "من طلب العلم سهّل الله له طريقًا إلى الجنة." },
      note: { en: "Learning Arabic and hadith is itself a path of reward.", th: "การเรียนภาษาอาหรับและหะดีษเป็นทางแห่งความดีอยู่ในตัว", ar: "طلب العلم باب من أبواب الخير." },
    },
  ],
  hadithCategories: [
    { title: { en: "Faith (Iman)", th: "อีมาน (ความเชื่อ)", ar: "الإيمان" }, count: { en: "12 hadith", th: "12 หะดีษ", ar: "١٢ حديثًا" } },
    { title: { en: "Worship (Ibadah)", th: "อิบาดะฮ์ (การภักดี)", ar: "العبادة" }, count: { en: "18 hadith", th: "18 หะดีษ", ar: "١٨ حديثًا" } },
    { title: { en: "Manners (Akhlaq)", th: "อัคลาก (มารยาท)", ar: "الأخلاق" }, count: { en: "15 hadith", th: "15 หะดีษ", ar: "١٥ حديثًا" } },
    { title: { en: "Knowledge (Ilm)", th: "อัลอิลม์ (ความรู้)", ar: "العلم" }, count: { en: "9 hadith", th: "9 หะดีษ", ar: "٩ أحاديث" } },
  ],
  hadithQuiz: [
    {
      title: { en: "Match hadith to translation", th: "จับคู่หะดีษกับคำแปล", ar: "طابق الحديث بترجمته" },
      desc: { en: "Choose the correct Thai translation of each hadith.", th: "เลือกคำแปลภาษาไทยที่ถูกต้องของแต่ละหะดีษ", ar: "اختر الترجمة الصحيحة لكل حديث." },
    },
    {
      title: { en: "Guess the source", th: "ทายแหล่งอ้างอิง", ar: "حدد المصدر" },
      desc: { en: "Which book is this hadith from?", th: "หะดีษนี้มาจากเล่มใด", ar: "من أي كتاب هذا الحديث؟" },
    },
    {
      title: { en: "Words inside hadith", th: "ความหมายศัพท์ในหะดีษ", ar: "معاني المفردات" },
      desc: { en: "What does this word in the hadith mean?", th: "คำนี้ในหะดีษมีความหมายว่าอะไร", ar: "ما معنى هذه الكلمة في الحديث؟" },
    },
  ],
};

const TOKEN_KEY = "alfaris_token";
const LANG_KEY = "alfaris_lang";

const card = document.getElementById("home-card");
const membersList = document.getElementById("members-list");
const navButtons = document.querySelectorAll(".float-nav button");
let currentLang = localStorage.getItem(LANG_KEY) || "en";
let currentUser = null;
let openFeature = null;

// ธีมเว็บ: ตามระบบ → สว่าง → มืด (กดปุ่มไอคอนข้างปุ่มภาษาเพื่อสลับ)
const THEME_KEY = "alfaris_theme";
const themeOrder = ["system", "light", "dark"];
const themeTitles = { system: "ธีม: ตามระบบ", light: "ธีม: สว่าง", dark: "ธีม: มืด" };
const themeIcons = {
  system: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>',
  light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
  dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>',
};
let currentTheme = localStorage.getItem(THEME_KEY) || "system";

function applyTheme() {
  document.documentElement.dataset.theme = currentTheme;
  const themeButton = document.getElementById("theme-button");
  themeButton.innerHTML = themeIcons[currentTheme];
  themeButton.title = themeTitles[currentTheme];
}

document.getElementById("theme-button").addEventListener("click", () => {
  currentTheme = themeOrder[(themeOrder.indexOf(currentTheme) + 1) % themeOrder.length];
  localStorage.setItem(THEME_KEY, currentTheme);
  applyTheme();
});

applyTheme();

// เมนูลอยด้านล่าง: หน้าหลัก / เรียนอาหรับ / เรียนฮาดิษ / ข้อมูลผู้ใช้ (ค้นหาเข้าจากปุ่มแว่นขยายมุมบน)
function setNav(name) {
  navButtons.forEach((button) => button.classList.toggle("active", button.dataset.nav === name));
}

function setTab(name) {
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === "panel-" + name);
  });
  setNav(name);
  window.scrollTo({ top: 0 });
  if (name === "search") {
    setTimeout(() => document.getElementById("search-input").focus(), 200);
  }
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => setTab(button.dataset.nav));
});

// ปุ่มที่พาไปแท็บอื่น (ทั้งปุ่มใน HTML และที่สร้างด้วย JS)
document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-goto]");
  if (target) setTab(target.dataset.goto);
});

function updateDate() {
  const locale = { en: "en-GB", th: "th-TH", ar: "ar" }[currentLang];
  document.getElementById("welcome-date").textContent = new Date().toLocaleDateString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function renderDaily() {
  const lang = currentLang;
  const ayah = dailyAyah[dayIndex % dailyAyah.length];
  document.getElementById("ayah-ar").textContent = ayah.ar;
  document.getElementById("ayah-translation").textContent = ayah.translation[lang];
  document.getElementById("ayah-source").textContent = ayah.source[lang];
  document.getElementById("ayah-detail").textContent = ayah.note[lang];

  const hadith = dailyHadith[dayIndex % dailyHadith.length];
  document.getElementById("dhadith-ar").textContent = hadith.ar;
  document.getElementById("dhadith-translation").textContent = hadith.translation[lang];
  document.getElementById("dhadith-source").textContent = hadith.source[lang];
  document.getElementById("dhadith-detail").textContent = hadith.note[lang];

  const word = dailyWord[dayIndex % dailyWord.length];
  document.getElementById("dword-ar").textContent = word.ar;
  document.getElementById("dword-translit").textContent = word.translit;
  document.getElementById("dword-meaning").textContent = word.meaning[lang];
  document.getElementById("dword-detail").textContent = word.example[lang];
}

document.querySelectorAll(".daily-card").forEach((cardEl) => {
  cardEl.addEventListener("click", () => cardEl.classList.toggle("open"));
});

function renderRecommended() {
  const lang = currentLang;
  const recList = document.getElementById("recommended-list");
  recList.innerHTML = "";
  recommendedData.forEach((item) => {
    const row = document.createElement("div");
    row.className = "content-card rec-row";
    const info = document.createElement("div");
    info.className = "rec-info";
    const title = document.createElement("span");
    title.className = "rec-title";
    title.textContent = item.title[lang];
    const desc = document.createElement("span");
    desc.className = "rec-desc";
    desc.textContent = item.desc[lang];
    const meta = document.createElement("div");
    meta.className = "rec-meta";
    const badge = document.createElement("span");
    badge.className = "row-badge" + (item.kind === "popular" ? " popular" : item.kind === "new" ? " new" : "");
    badge.textContent = translations[lang]["badge" + item.kind.charAt(0).toUpperCase() + item.kind.slice(1)];
    const level = document.createElement("span");
    level.className = "row-time";
    level.textContent = translations[lang]["level" + item.levelKind.charAt(0).toUpperCase() + item.levelKind.slice(1)];
    const time = document.createElement("span");
    time.className = "row-time";
    time.textContent = item.minutes + " " + translations[lang].minutesShort;
    meta.append(badge, level, time);
    info.append(title, desc, meta);
    const go = document.createElement("button");
    go.type = "button";
    go.className = "rec-go";
    go.dataset.goto = item.goto;
    go.textContent = translations[lang].startCta;
    row.append(info, go);
    recList.appendChild(row);
  });
}

function renderProgress() {
  const lang = currentLang;
  document.getElementById("progress-big").textContent = progressData.overall + "%";
  document.getElementById("progress-note").textContent = translations[lang].lessonsDone
    .replace("{n}", progressData.done)
    .replace("{m}", progressData.total);
  const bars = [
    ["overall", progressData.overall],
    ["arabic", progressData.arabic],
    ["hadith", progressData.hadith],
  ];
  bars.forEach(([name, value]) => {
    document.getElementById("bar-" + name).style.width = value + "%";
    document.getElementById("pct-" + name).textContent = value + "%";
  });
  document.getElementById("current-lesson-title").textContent = progressData.current.title[lang];
}

function renderDrawer(kind) {
  const drawer = document.getElementById("feature-drawer");
  drawer.innerHTML = "";
  featureData[kind].forEach((row) => {
    const line = document.createElement("p");
    line.className = "drawer-row";
    const main = document.createElement("span");
    main.className = "drawer-main";
    if (row.ar) {
      const ar = document.createElement("span");
      ar.className = "drawer-ar";
      ar.textContent = row.ar + " ";
      main.appendChild(ar);
    }
    main.appendChild(document.createTextNode(row.title[currentLang]));
    const sub = document.createElement("span");
    sub.className = "drawer-sub";
    sub.textContent = row.sub[currentLang];
    line.append(main, sub);
    drawer.appendChild(line);
  });
}

document.querySelectorAll(".feature-tile").forEach((tile) => {
  tile.addEventListener("click", () => {
    const kind = tile.dataset.feature;
    if (openFeature === kind) {
      openFeature = null;
    } else {
      openFeature = kind;
      renderDrawer(kind);
    }
    document.querySelectorAll(".feature-tile").forEach((t) => {
      t.classList.toggle("active", t.dataset.feature === openFeature);
    });
    document.getElementById("feature-drawer").classList.toggle("open", openFeature !== null);
  });
});

// คลังข้อมูลสำหรับค้นหา (รวมทุกบทเรียนในเว็บไว้ในที่เดียว)
const searchIndex = [];

lessonsData.alphabet.forEach((item) => {
  searchIndex.push({ tag: "tagAlphabet", tab: "arabic", ar: item.letter, main: item.name, hay: item.letter + " " + item.name.en + " " + item.name.th + " " + item.name.ar });
});
lessonsData.vocab.forEach((word) => {
  searchIndex.push({ tag: "tagVocab", tab: "arabic", ar: word.ar, main: word.meaning, sub: { en: word.translit, th: word.translit, ar: word.translit }, hay: word.ar + " " + word.translit + " " + word.meaning.en + " " + word.meaning.th + " " + word.meaning.ar });
});
[["tagGrammar", lessonsData.grammar], ["tagReading", lessonsData.reading], ["tagExercise", lessonsData.exercises], ["tagQuiz", lessonsData.hadithQuiz]].forEach(([tag, rows]) => {
  rows.forEach((row) => {
    searchIndex.push({ tag, tab: "arabic", main: row.title, sub: row.desc, hay: row.title.en + " " + row.title.th + " " + row.title.ar + " " + row.desc.en + " " + row.desc.th + " " + row.desc.ar });
  });
});
recommendedData.forEach((item) => {
  searchIndex.push({ tag: "tagLesson", tab: item.goto, main: item.title, sub: item.desc, hay: item.title.en + " " + item.title.th + " " + item.title.ar + " " + item.desc.en + " " + item.desc.th + " " + item.desc.ar });
});
lessonsData.hadithCategories.forEach((category) => {
  searchIndex.push({ tag: "tagCategory", tab: "hadith", main: category.title, sub: category.count, hay: category.title.en + " " + category.title.th + " " + category.title.ar });
});
lessonsData.hadith.forEach((hadith) => {
  searchIndex.push({ tag: "tagHadith", tab: "hadith", ar: hadith.ar, main: hadith.translation, sub: hadith.source, hay: hadith.ar + " " + hadith.translation.en + " " + hadith.translation.th + " " + hadith.translation.ar + " " + hadith.source.en + " " + hadith.source.th });
});

function renderSearch(rawQuery) {
  const lang = currentLang;
  const resultsBox = document.getElementById("search-results");
  resultsBox.innerHTML = "";

  const addEmpty = (text) => {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = text;
    resultsBox.appendChild(empty);
  };

  const query = rawQuery.trim().toLowerCase();
  if (query === "") {
    addEmpty(translations[lang].searchHint);
    return;
  }

  const found = searchIndex.filter((item) => item.hay.toLowerCase().includes(query));
  if (found.length === 0) {
    addEmpty(translations[lang].searchNone);
    return;
  }

  found.forEach((item) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "content-card search-result";
    row.dataset.goto = item.tab;

    const tag = document.createElement("span");
    tag.className = "result-tag";
    tag.textContent = translations[lang][item.tag];

    const main = document.createElement("span");
    main.className = "result-main";
    if (item.ar) {
      const arWord = document.createElement("span");
      arWord.className = "result-ar";
      arWord.textContent = item.ar + " ";
      main.appendChild(arWord);
    }
    main.appendChild(document.createTextNode(item.main[lang]));

    row.append(tag, main);

    if (item.sub) {
      const sub = document.createElement("span");
      sub.className = "result-sub";
      sub.textContent = item.sub[lang];
      row.appendChild(sub);
    }

    const view = document.createElement("span");
    view.className = "result-view";
    view.textContent = translations[lang][item.tab === "hadith" ? "viewHadith" : "viewArabic"];
    row.appendChild(view);

    resultsBox.appendChild(row);
  });
}

const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", () => renderSearch(searchInput.value));

function fillRows(listId, rows) {
  const lang = currentLang;
  const list = document.getElementById(listId);
  list.innerHTML = "";
  rows.forEach((row) => {
    const li = document.createElement("li");
    const title = document.createElement("h4");
    title.textContent = row.title[lang];
    const desc = document.createElement("p");
    desc.textContent = row.desc[lang];
    li.append(title, desc);
    list.appendChild(li);
  });
}

function renderContent() {
  const lang = currentLang;

  const alphabetList = document.getElementById("alphabet-list");
  alphabetList.innerHTML = "";
  lessonsData.alphabet.forEach((item) => {
    const letterCard = document.createElement("div");
    letterCard.className = "content-card alphabet-card";
    const letter = document.createElement("p");
    letter.className = "alphabet-letter";
    letter.textContent = item.letter;
    const name = document.createElement("p");
    name.className = "alphabet-name";
    name.textContent = item.name[lang];
    letterCard.append(letter, name);
    alphabetList.appendChild(letterCard);
  });

  const vocabList = document.getElementById("vocab-list");
  vocabList.innerHTML = "";
  lessonsData.vocab.forEach((word) => {
    const vocabCard = document.createElement("div");
    vocabCard.className = "content-card vocab-card";
    const arWord = document.createElement("p");
    arWord.className = "vocab-ar";
    arWord.textContent = word.ar;
    const translit = document.createElement("p");
    translit.className = "vocab-translit";
    translit.textContent = word.translit;
    const meaning = document.createElement("p");
    meaning.className = "vocab-meaning";
    meaning.textContent = word.meaning[lang];
    vocabCard.append(arWord, translit, meaning);
    vocabList.appendChild(vocabCard);
  });

  fillRows("grammar-list", lessonsData.grammar);
  fillRows("reading-list", lessonsData.reading);
  fillRows("exercise-list", lessonsData.exercises);
  fillRows("hadith-quiz-list", lessonsData.hadithQuiz);

  const hadithCatList = document.getElementById("hadith-cat-list");
  hadithCatList.innerHTML = "";
  lessonsData.hadithCategories.forEach((category) => {
    const li = document.createElement("li");
    li.className = "cat-row";
    const title = document.createElement("h4");
    title.textContent = category.title[lang];
    const count = document.createElement("span");
    count.className = "cat-count";
    count.textContent = category.count[lang];
    li.append(title, count);
    hadithCatList.appendChild(li);
  });

  const hadithList = document.getElementById("hadith-list");
  hadithList.innerHTML = "";
  lessonsData.hadith.forEach((hadith) => {
    const hadithCard = document.createElement("article");
    hadithCard.className = "content-card hadith-card";
    const arabic = document.createElement("p");
    arabic.className = "hadith-ar";
    arabic.textContent = hadith.ar;
    const source = document.createElement("p");
    source.className = "hadith-source";
    source.textContent = hadith.source[lang];
    const translation = document.createElement("p");
    translation.className = "hadith-translation";
    translation.textContent = hadith.translation[lang];
    const note = document.createElement("p");
    note.className = "hadith-note";
    note.textContent = hadith.note[lang];
    hadithCard.append(arabic, source, translation, note);
    hadithList.appendChild(hadithCard);
  });
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  card.dir = lang === "ar" ? "rtl" : "ltr";
  card.classList.toggle("lang-ar", lang === "ar");
  document.body.classList.toggle("lang-ar", lang === "ar");
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-switch button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
  updateDate();
  renderDaily();
  renderRecommended();
  renderProgress();
  renderContent();
  searchInput.placeholder = translations[lang].searchPlaceholder;
  renderSearch(searchInput.value);
  if (openFeature) renderDrawer(openFeature);
}

function goToLoginPage() {
  window.location.replace("index.html?mode=login");
}

function fillWelcome() {
  if (!currentUser) return;
  document.getElementById("welcome-name").textContent = currentUser.fullname;
  document.getElementById("welcome-avatar").textContent = currentUser.fullname.trim().charAt(0).toUpperCase();
  updateDate();
}

function fillProfile() {
  if (!currentUser) return;
  document.getElementById("profile-name").textContent = currentUser.fullname;
  document.getElementById("profile-email").textContent = currentUser.email;
  document.getElementById("profile-avatar").textContent = currentUser.fullname.trim().charAt(0).toUpperCase();
  document.getElementById("profile-since").textContent = (currentUser.created_at || "").slice(0, 10);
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
    currentUser = data.user;
    fillWelcome();
    fillProfile();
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

document.querySelectorAll(".logout-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      await fetch("/api/logout", { method: "POST", headers: { Authorization: "Bearer " + token } }).catch(() => {});
    }
    localStorage.removeItem(TOKEN_KEY);
    goToLoginPage();
  });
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
