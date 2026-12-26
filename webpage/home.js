// JavaScript: หน้าหลักของ AL-FARIS — เมนู 3 ช่องด้านล่าง + เนื้อหาประจำวัน + ความก้าวหน้า

const translations = {
  en: {
    subtitle: "STUDYING ARABIC AND AL-HADITH",
    logoutButton: "LOG OUT",
    guestName: "Guest",
    guestAuth: "SIGN IN / CREATE ACCOUNT",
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
    streakDays: "{n}-day streak",
    searchPlaceholder: "Search lessons, words, hadith...",
    searchResultsTitle: "RESULTS",
    searchHint: "Type to search — lessons, vocabulary, hadith.",
    searchNone: "No results found",
    editProfileTitle: "EDIT PROFILE",
    labelFullname: "FULL NAME",
    labelBio: "BIO",
    labelPhoto: "PROFILE PHOTO",
    photoPick: "CHOOSE FROM DEVICE",
    photoRemove: "REMOVE PHOTO",
    photoTooBig: "Image too large, please pick a smaller one",
    labelAvatarColor: "AVATAR COLOR",
    coverTitle: "COVER",
    cancel: "CANCEL",
    save: "SAVE",
    menuMembers: "MEMBERS",
    levelLabel: "LV.",
    notifFollow: "{name} started following you",
    notifLike: "{name} liked your profile",
    notifEmpty: "No notifications yet",
    bioEmpty: "Write a short bio about yourself here...",
    followBtn: "FOLLOW",
    followingBtn: "FOLLOWING",
    likeBtn: "LIKE",
    likedBtn: "LIKED",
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
    menuView: "MY PROFILE",
    menuSettings: "SETTINGS",
    menuAccountSettings: "ACCOUNT SETTINGS",
    pointsToast: "Points: {n}",
    statusActive: "Active",
    settingsTitle: "SETTINGS",
    secAccount: "ACCOUNT",
    secSecurity: "SECURITY",
    secNotifications: "NOTIFICATIONS",
    secAppearance: "APPEARANCE",
    secLanguage: "LANGUAGE",
    secPrivacy: "PRIVACY",
    secAccountMgmt: "MY ACCOUNT",
    secHelp: "HELP",
    labelEmail: "EMAIL",
    labelPassword: "PASSWORD",
    contactAdmin: "CONTACT ADMIN",
    reportProblem: "REPORT A PROBLEM",
    labelUsername: "USERNAME",
    labelCover: "COVER PHOTO",
    saving: "SAVING...",
    savedOk: "Saved",
    errGeneric: "Something went wrong, please try again",
    errNameRequired: "Please enter your full name",
    errUsernameTaken: "This username is already taken",
    errUsernameFormat: "Username: 3-20 characters, a-z, 0-9 or _ only",
    changePasswordTitle: "CHANGE PASSWORD",
    currentPassword: "CURRENT PASSWORD",
    newPassword: "NEW PASSWORD",
    confirmNewPassword: "CONFIRM NEW PASSWORD",
    strengthWeak: "Weak",
    strengthFair: "Fair",
    strengthGood: "Good",
    strengthStrong: "Strong",
    errWrongPassword: "Current password is incorrect",
    errWeakPassword: "Password needs 8+ characters with letters and numbers",
    errPasswordMismatch: "Passwords do not match",
    passwordChanged: "Password changed. Other devices were signed out.",
    devicesTitle: "ACTIVE DEVICES",
    thisDevice: "This device",
    loginHistoryTitle: "LOGIN HISTORY",
    logoutAllBtn: "LOG OUT ALL DEVICES",
    loggedOutAll: "Signed out from all other devices",
    twoFactorTitle: "Two-factor authentication",
    comingSoon: "SOON",
    notifyWeb: "Web notifications",
    notifyEmail: "Email notifications",
    notifyNews: "Site news",
    notifyEvents: "Important events",
    notifyAccount: "Account changes",
    themeTitle: "THEME",
    themeLight: "Light",
    themeDark: "Dark",
    themeSystem: "System",
    accentTitle: "ACCENT COLOR",
    fontTitle: "FONT SIZE",
    fontSmall: "Small",
    fontNormal: "Normal",
    fontLarge: "Large",
    langDesc: "Choose the website language",
    privacyShowEmail: "Show my email in the members list",
    privacyData: "Allow usage data collection",
    privacyPolicyTitle: "PRIVACY POLICY",
    privacyPolicyText: "We store only your account details and learning activity to run this website. Your password is kept as a hash and is never shown anywhere. You can download or delete your data at any time from Account settings.",
    joinDate: "Member since",
    accountStatus: "Account status",
    downloadDataBtn: "DOWNLOAD MY DATA",
    changeEmailTitle: "CHANGE EMAIL",
    newEmailLabel: "NEW EMAIL",
    emailChanged: "Email updated",
    errEmailTaken: "This email is already registered",
    errEmailInvalid: "Please enter a valid email address",
    deactivateTitle: "Temporarily deactivate account",
    deleteTitle: "DELETE ACCOUNT",
    deleteDesc: "This permanently deletes all your data and cannot be undone.",
    deleteTypeLabel: "Type DELETE to confirm",
    deleteBtn: "DELETE MY ACCOUNT",
    helpCenterTitle: "HELP CENTER",
    helpCenterText: "Open lessons from the Home tab, tap a category card to start learning, and use the search icon (top right) to find words and hadith. If something looks wrong, try refreshing the page first.",
    faqTitle: "FAQ",
    faqText: "Q: I forgot my password.\nA: Please contact the admin to reset your account.\n\nQ: My points did not increase.\nA: Points are given once per day when you open the website.",
    termsTitle: "TERMS OF SERVICE",
    termsText: "Use this website for learning only. Do not post fake content or disturb other members. Accounts that break the rules may be removed.",
    aboutTitle: "ABOUT",
    aboutText: "AL-FARIS is a website for learning Arabic and Hadith, built by students in a hackathon camp.",
    versionLabel: "Version",
    noRecords: "No records yet",
    studyTitle: "MY VOCABULARY AND HADITH",
    labelType: "TYPE",
    typeVocab: "Vocabulary",
    typeHadith: "Hadith",
    labelArabic: "ARABIC TEXT",
    labelTranslation: "TRANSLATION (THAI)",
    labelNote: "NOTE (OPTIONAL)",
    studyAdd: "ADD TO LIST",
    studyUpdate: "SAVE CHANGES",
    cancelButton: "CANCEL EDIT",
    editButton: "EDIT",
    deleteButton: "DELETE",
    confirmDelete: "Delete this item?",
    studyEmpty: "No items yet — add your first word or hadith above",
    studySaved: "Saved",
    errArabicRequired: "Please enter the Arabic text",
    errTranslationRequired: "Please enter the translation",
    errStudyGeneric: "Could not save, please try again",
  },
  th: {
    subtitle: "เรียนภาษาอาหรับและหะดีษ",
    logoutButton: "ออกจากระบบ",
    guestName: "ผู้เยี่ยมชม",
    guestAuth: "เข้าสู่ระบบ / สมัครสมาชิก",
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
    streakDays: "ติดต่อกัน {n} วัน",
    searchPlaceholder: "ค้นหาบทเรียน คำศัพท์ หะดีษ...",
    searchResultsTitle: "ผลการค้นหา",
    searchHint: "พิมพ์เพื่อค้นหา — บทเรียน คำศัพท์ หะดีษ",
    searchNone: "ไม่พบผลลัพธ์",
    editProfileTitle: "แก้ไขโปรไฟล์",
    labelFullname: "ชื่อ-นามสกุล",
    labelBio: "แนะนำตัว",
    labelPhoto: "รูปโปรไฟล์",
    photoPick: "เลือกรูปจากเครื่อง",
    photoRemove: "ลบรูป",
    photoTooBig: "รูปใหญ่เกินไป กรุณาเลือกรูปที่เล็กกว่า",
    labelAvatarColor: "สีรูปโปรไฟล์",
    coverTitle: "ภาพหน้าปก",
    cancel: "ยกเลิก",
    save: "บันทึก",
    menuMembers: "สมาชิกทั้งหมด",
    levelLabel: "ระดับ ",
    notifFollow: "{name} ได้ติดตามคุณ",
    notifLike: "{name} ถูกใจโปรไฟล์ของคุณ",
    notifEmpty: "ยังไม่มีการแจ้งเตือน",
    bioEmpty: "เขียนแนะนำตัวสั้น ๆ ได้ที่นี่...",
    followBtn: "ติดตาม",
    followingBtn: "กำลังติดตาม",
    likeBtn: "ถูกใจ",
    likedBtn: "ถูกใจแล้ว",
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
    menuView: "โปรไฟล์ของฉัน",
    menuSettings: "การตั้งค่า",
    menuAccountSettings: "การตั้งค่าบัญชี",
    pointsToast: "แต้มสะสม: {n} แต้ม",
    statusActive: "ใช้งานอยู่",
    settingsTitle: "การตั้งค่า",
    secAccount: "บัญชีและโปรไฟล์",
    secSecurity: "ความปลอดภัย",
    secNotifications: "การแจ้งเตือน",
    secAppearance: "หน้าตา",
    secLanguage: "ภาษา",
    secPrivacy: "ความเป็นส่วนตัว",
    secAccountMgmt: "จัดการบัญชี",
    secHelp: "ช่วยเหลือ",
    labelEmail: "อีเมล",
    labelPassword: "รหัสผ่าน",
    contactAdmin: "ติดต่อผู้ดูแลระบบ",
    reportProblem: "รายงานปัญหาการใช้งาน",
    labelUsername: "ชื่อผู้ใช้ (Username)",
    labelCover: "ภาพหน้าปก",
    saving: "กำลังบันทึก...",
    savedOk: "บันทึกเรียบร้อย",
    errGeneric: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง",
    errNameRequired: "กรุณากรอกชื่อ-นามสกุล",
    errUsernameTaken: "ชื่อผู้ใช้นี้ถูกใช้แล้ว",
    errUsernameFormat: "ชื่อผู้ใช้: อักษร a-z 0-9 หรือ _ ยาว 3-20 ตัว",
    changePasswordTitle: "เปลี่ยนรหัสผ่าน",
    currentPassword: "รหัสผ่านปัจจุบัน",
    newPassword: "รหัสผ่านใหม่",
    confirmNewPassword: "ยืนยันรหัสผ่านใหม่",
    strengthWeak: "อ่อน",
    strengthFair: "พอใช้",
    strengthGood: "ดี",
    strengthStrong: "แข็งแรง",
    errWrongPassword: "รหัสผ่านปัจจุบันไม่ถูกต้อง",
    errWeakPassword: "รหัสผ่านต้องยาว 8 ตัวขึ้นไป และมีตัวอักษรกับตัวเลข",
    errPasswordMismatch: "รหัสผ่านไม่ตรงกัน",
    passwordChanged: "เปลี่ยนรหัสผ่านสำเร็จ อุปกรณ์อื่นถูกออกจากระบบแล้ว",
    devicesTitle: "อุปกรณ์ที่เข้าสู่ระบบอยู่",
    thisDevice: "อุปกรณ์นี้",
    loginHistoryTitle: "ประวัติการเข้าสู่ระบบ",
    logoutAllBtn: "ออกจากระบบทุกอุปกรณ์",
    loggedOutAll: "ออกจากระบบอุปกรณ์อื่นเรียบร้อย",
    twoFactorTitle: "ยืนยันตัวตน 2 ชั้น",
    comingSoon: "เร็ว ๆ นี้",
    notifyWeb: "การแจ้งเตือนบนเว็บไซต์",
    notifyEmail: "การแจ้งเตือนทางอีเมล",
    notifyNews: "ข่าวสารจากเว็บไซต์",
    notifyEvents: "กิจกรรมสำคัญ",
    notifyAccount: "การเปลี่ยนแปลงบัญชี",
    themeTitle: "ธีม",
    themeLight: "โหมดสว่าง",
    themeDark: "โหมดมืด",
    themeSystem: "ตามระบบ",
    accentTitle: "สีหลักของเว็บ",
    fontTitle: "ขนาดตัวอักษร",
    fontSmall: "เล็ก",
    fontNormal: "ปกติ",
    fontLarge: "ใหญ่",
    langDesc: "เลือกภาษาที่ใช้แสดงข้อความทั้งเว็บ",
    privacyShowEmail: "แสดงอีเมลของฉันในรายชื่อสมาชิก",
    privacyData: "ยินยอมให้เก็บข้อมูลการใช้งาน",
    privacyPolicyTitle: "นโยบายความเป็นส่วนตัว",
    privacyPolicyText: "เราเก็บเฉพาะข้อมูลบัญชีและกิจกรรมการเรียนเพื่อใช้งานเว็บไซต์ รหัสผ่านถูกเก็บเป็น hash และไม่ถูกแสดงที่ใดทั้งสิ้น คุณสามารถดาวน์โหลดหรือลบข้อมูลของตัวเองได้ทุกเมื่อจากหน้าจัดการบัญชี",
    joinDate: "สมาชิกตั้งแต่",
    accountStatus: "สถานะบัญชี",
    downloadDataBtn: "ดาวน์โหลดข้อมูลส่วนตัว",
    changeEmailTitle: "เปลี่ยนอีเมล",
    newEmailLabel: "อีเมลใหม่",
    emailChanged: "เปลี่ยนอีเมลสำเร็จ",
    errEmailTaken: "อีเมลนี้ถูกใช้สมัครแล้ว",
    errEmailInvalid: "กรุณากรอกอีเมลให้ถูกต้อง",
    deactivateTitle: "ปิดใช้งานบัญชีชั่วคราว",
    deleteTitle: "ลบบัญชีถาวร",
    deleteDesc: "การลบบัญชีจะลบข้อมูลทั้งหมดและไม่สามารถกู้คืนได้",
    deleteTypeLabel: "พิมพ์ DELETE เพื่อยืนยัน",
    deleteBtn: "ลบบัญชีของฉัน",
    helpCenterTitle: "ศูนย์ช่วยเหลือ",
    helpCenterText: "เข้าบทเรียนได้จากแท็บหน้าหลัก กดการ์ดหมวดหมู่เพื่อเริ่มเรียน และใช้ไอคอนค้นหา (มุมขวาบน) หาคำศัพท์และหะดีษ ถ้าหน้าเว็บผิดปกติ ลองรีเฟรชหน้าก่อน",
    faqTitle: "คำถามที่พบบ่อย",
    faqText: "ถาม: ลืมรหัสผ่านทำอย่างไร\nตอบ: ติดต่อผู้ดูแลระบบเพื่อรีเซ็ตบัญชี\n\nถาม: แต้มไม่เพิ่ม\nตอบ: แต้มจะเพิ่มวันละครั้งเมื่อเปิดเว็บไซต์",
    termsTitle: "ข้อกำหนดการใช้บริการ",
    termsText: "ใช้เว็บไซต์นี้เพื่อการเรียนรู้เท่านั้น ห้ามโพสต์เนื้อหาปลอมหรือรบกวนสมาชิกอื่น บัญชีที่ผิดกฎอาจถูกลบ",
    aboutTitle: "เกี่ยวกับเว็บไซต์",
    aboutText: "AL-FARIS คือเว็บไซต์สำหรับเรียนภาษาอาหรับและหะดีษ สร้างโดยนักเรียนในค่ายแฮ็กกาธอน",
    versionLabel: "เวอร์ชัน",
    noRecords: "ยังไม่มีข้อมูล",
    studyTitle: "คลังคำศัพท์และหะดีษของฉัน",
    labelType: "ประเภท",
    typeVocab: "คำศัพท์",
    typeHadith: "หะดีษ",
    labelArabic: "ข้อความภาษาอาหรับ",
    labelTranslation: "คำแปล (ไทย)",
    labelNote: "หมายเหตุ (ไม่บังคับ)",
    studyAdd: "เพิ่มรายการ",
    studyUpdate: "บันทึกการแก้ไข",
    cancelButton: "ยกเลิกการแก้ไข",
    editButton: "แก้ไข",
    deleteButton: "ลบ",
    confirmDelete: "ยืนยันการลบรายการนี้?",
    studyEmpty: "ยังไม่มีรายการ — เพิ่มคำศัพท์หรือหะดีษแรกของคุณด้านบน",
    studySaved: "บันทึกแล้ว",
    errArabicRequired: "กรุณากรอกข้อความภาษาอาหรับ",
    errTranslationRequired: "กรุณากรอกคำแปล",
    errStudyGeneric: "บันทึกไม่สำเร็จ กรุณาลองใหม่อีกครั้ง",
  },
  ar: {
    subtitle: "دراسة العربية والحديث",
    logoutButton: "تسجيل الخروج",
    guestName: "ضيف",
    guestAuth: "تسجيل الدخول / إنشاء حساب",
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
    streakDays: "{n} أيام متتالية",
    searchPlaceholder: "ابحث في الدروس والمفردات والأحاديث...",
    searchResultsTitle: "النتائج",
    searchHint: "اكتب للبحث — دروس، مفردات، أحاديث",
    searchNone: "لا توجد نتائج",
    editProfileTitle: "تعديل الملف الشخصي",
    labelFullname: "الاسم الكامل",
    labelBio: "نبذة",
    labelPhoto: "الصورة الشخصية",
    photoPick: "اختر صورة من جهازك",
    photoRemove: "إزالة الصورة",
    photoTooBig: "الصورة كبيرة جدًا، اختر صورة أصغر",
    labelAvatarColor: "لون الصورة",
    coverTitle: "الغلاف",
    cancel: "إلغاء",
    save: "حفظ",
    menuMembers: "الأعضاء",
    levelLabel: "المستوى ",
    notifFollow: "{name} بدأ بمتابعتك",
    notifLike: "أعجب {name} بملفك الشخصي",
    notifEmpty: "لا إشعارات بعد",
    bioEmpty: "اكتب نبذة قصيرة عنك هنا...",
    followBtn: "متابعة",
    followingBtn: "أتابعه",
    likeBtn: "أعجبني",
    likedBtn: "أعجبني",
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
    menuView: "ملفي الشخصي",
    menuSettings: "الإعدادات",
    menuAccountSettings: "إعدادات الحساب",
    pointsToast: "النقاط: {n}",
    statusActive: "نشط",
    settingsTitle: "الإعدادات",
    secAccount: "الحساب والملف",
    secSecurity: "الأمان",
    secNotifications: "الإشعارات",
    secAppearance: "المظهر",
    secLanguage: "اللغة",
    secPrivacy: "الخصوصية",
    secAccountMgmt: "إدارة الحساب",
    secHelp: "المساعدة",
    labelEmail: "البريد الإلكتروني",
    labelPassword: "كلمة المرور",
    contactAdmin: "تواصل مع المشرف",
    reportProblem: "الإبلاغ عن مشكلة",
    labelUsername: "اسم المستخدم",
    labelCover: "صورة الغلاف",
    saving: "جارٍ الحفظ...",
    savedOk: "تم الحفظ",
    errGeneric: "حدث خطأ ما، حاول مرة أخرى",
    errNameRequired: "الرجاء إدخال الاسم الكامل",
    errUsernameTaken: "اسم المستخدم هذا مستخدم بالفعل",
    errUsernameFormat: "اسم المستخدم: 3-20 حرفًا، a-z أو 0-9 أو _ فقط",
    changePasswordTitle: "تغيير كلمة المرور",
    currentPassword: "كلمة المرور الحالية",
    newPassword: "كلمة المرور الجديدة",
    confirmNewPassword: "تأكيد كلمة المرور الجديدة",
    strengthWeak: "ضعيفة",
    strengthFair: "مقبولة",
    strengthGood: "جيدة",
    strengthStrong: "قوية",
    errWrongPassword: "كلمة المرور الحالية غير صحيحة",
    errWeakPassword: "كلمة المرور: 8 أحرف على الأقل مع حروف وأرقام",
    errPasswordMismatch: "كلمتا المرور غير متطابقتين",
    passwordChanged: "تم تغيير كلمة المرور، وتم تسجيل الخروج من الأجهزة الأخرى",
    devicesTitle: "الأجهزة النشطة",
    thisDevice: "هذا الجهاز",
    loginHistoryTitle: "سجل تسجيل الدخول",
    logoutAllBtn: "تسجيل الخروج من كل الأجهزة",
    loggedOutAll: "تم تسجيل الخروج من الأجهزة الأخرى",
    twoFactorTitle: "المصادقة الثنائية",
    comingSoon: "قريبًا",
    notifyWeb: "إشعارات الموقع",
    notifyEmail: "إشعارات البريد الإلكتروني",
    notifyNews: "أخبار الموقع",
    notifyEvents: "الفعاليات المهمة",
    notifyAccount: "تغييرات الحساب",
    themeTitle: "السمة",
    themeLight: "فاتح",
    themeDark: "داكن",
    themeSystem: "حسب النظام",
    accentTitle: "اللون الرئيسي",
    fontTitle: "حجم الخط",
    fontSmall: "صغير",
    fontNormal: "عادي",
    fontLarge: "كبير",
    langDesc: "اختر لغة الموقع",
    privacyShowEmail: "إظهار بريدي الإلكتروني في قائمة الأعضاء",
    privacyData: "السماح بجمع بيانات الاستخدام",
    privacyPolicyTitle: "سياسة الخصوصية",
    privacyPolicyText: "نحتفظ فقط ببيانات حسابك ونشاط التعلم لتشغيل الموقع. كلمة المرور محفوظة كـ hash ولا تُعرض أبدًا. يمكنك تنزيل بياناتك أو حذفها في أي وقت من إعدادات الحساب.",
    joinDate: "عضو منذ",
    accountStatus: "حالة الحساب",
    downloadDataBtn: "تنزيل بياناتي",
    changeEmailTitle: "تغيير البريد الإلكتروني",
    newEmailLabel: "البريد الجديد",
    emailChanged: "تم تحديث البريد الإلكتروني",
    errEmailTaken: "هذا البريد الإلكتروني مسجل بالفعل",
    errEmailInvalid: "الرجاء إدخال بريد إلكتروني صحيح",
    deactivateTitle: "تعطيل الحساب مؤقتًا",
    deleteTitle: "حذف الحساب",
    deleteDesc: "سيتم حذف جميع بياناتك نهائيًا ولا يمكن التراجع.",
    deleteTypeLabel: "اكتب DELETE للتأكيد",
    deleteBtn: "احذف حسابي",
    helpCenterTitle: "مركز المساعدة",
    helpCenterText: "افتح الدروس من الصفحة الرئيسية، واضغط بطاقة القسم لبدء التعلم، واستخدم أيقونة البحث (أعلى اليمين) للعثور على الكلمات والأحاديث. إذا ظهر خطأ في الصفحة جرّب تحديثها.",
    faqTitle: "الأسئلة الشائعة",
    faqText: "س: نسيت كلمة المرور.\nج: تواصل مع المشرف لإعادة تعيين حسابك.\n\nس: لا تزداد نقاطي.\nج: تُمنح النقاط مرة واحدة يوميًا عند فتح الموقع.",
    termsTitle: "شروط الاستخدام",
    termsText: "استخدم الموقع للتعلم فقط. لا تنشر محتوى مزيفًا ولا تُزعج الأعضاء الآخرين. قد تُحذف الحسابات المخالفة.",
    aboutTitle: "عن الموقع",
    aboutText: "AL-FARIS موقع لتعلم العربية والحديث، بناه طلاب في معسكر هاكاثون.",
    versionLabel: "الإصدار",
    noRecords: "لا سجلات بعد",
    studyTitle: "مفرداتي والأحاديث",
    labelType: "النوع",
    typeVocab: "مفردات",
    typeHadith: "حديث",
    labelArabic: "النص العربي",
    labelTranslation: "الترجمة (التايلاندية)",
    labelNote: "ملاحظة (اختياري)",
    studyAdd: "إضافة إلى القائمة",
    studyUpdate: "حفظ التعديلات",
    cancelButton: "إلغاء التعديل",
    editButton: "تعديل",
    deleteButton: "حذف",
    confirmDelete: "حذف هذا العنصر؟",
    studyEmpty: "لا توجد عناصر بعد — أضف أول كلمة أو حديث في الأعلى",
    studySaved: "تم الحفظ",
    errArabicRequired: "الرجاء إدخال النص العربي",
    errTranslationRequired: "الرجاء إدخال الترجمة",
    errStudyGeneric: "تعذر الحفظ، حاول مرة أخرى",
  },
};

// วันที่เปลี่ยนเนื้อหาประจำวัน (หมุนเวียนตามจำนวนวัน)
const dayIndex = Math.floor(Date.now() / 86400000);

// เนื้อหาหน้าหลัก (เนื้อหาประจำวัน / บทเรียนแนะนำ / ความก้าวหน้า / ฟีเจอร์) โหลดจาก API
let dailyAyah = [];
let dailyHadith = [];
let dailyWord = [];
let recommendedData = [];
let progressData = { done: 0, total: 0, overall: 0, arabic: 0, hadith: 0, current: { title: { en: "", th: "", ar: "" }, goto: "arabic" } };
let featureData = { quiz: [], vocab: [], bookmarks: [], history: [] };

// เนื้อหาบทเรียน/แบบฝึก/หมวดฮะดีษ/แบบทดสอบ — โหลดจาก /api/items (คีย์ lessons) ตอนเปิดหน้า
let lessonsData = {
  alphabet: [],
  diacritics: [],
  diacriticsExamples: [],
  vocab: [],
  grammar: [],
  reading: [],
  exercises: [],
  hadith: [],
  hadithCategories: [],
  hadithQuiz: [],
};

const TOKEN_KEY = "alfaris_token";
const GUEST_KEY = "alfaris_guest";
const LANG_KEY = "alfaris_lang";

const card = document.getElementById("home-card");
const membersList = document.getElementById("members-list");
const navButtons = document.querySelectorAll(".float-nav button");
let currentLang = localStorage.getItem(LANG_KEY) || "en";
let currentUser = null;
let guestMode = false;
let openFeature = null;
let streakCount = 0;

// สถานะ streak: นับวันที่เข้าใช้เว็บติดต่อกัน (เข้าวันนี้แล้ววันเดียว = 1, ข้ามวัน = เริ่มนับใหม่)
const STREAK_KEY = "alfaris_streak";

function todayString() {
  const now = new Date();
  return now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
}

function daysBetween(dateA, dateB) {
  const a = new Date(dateA + "T00:00:00");
  const b = new Date(dateB + "T00:00:00");
  return Math.round((b - a) / 86400000);
}

function updateStreak() {
  const today = todayString();
  let record = null;
  try {
    record = JSON.parse(localStorage.getItem(STREAK_KEY) || "null");
  } catch {
    record = null;
  }
  if (!record || !record.last) {
    record = { last: today, count: 1 };
  } else if (record.last !== today) {
    const gap = daysBetween(record.last, today);
    record = { last: today, count: gap === 1 ? record.count + 1 : 1 };
  }
  localStorage.setItem(STREAK_KEY, JSON.stringify(record));
  return record.count;
}

// โชว์จำนวนวันข้างลูกไฟเสมอ: 1-2 วันสีเทา, ครบ 3 วันขึ้นไปเปลี่ยนเป็นสีส้ม
function renderStreak(count) {
  const streakBadge = document.getElementById("streak-badge");
  if (!streakBadge) return;
  if (count < 1) {
    streakBadge.classList.add("hidden");
    return;
  }
  streakBadge.classList.remove("hidden");
  streakBadge.classList.toggle("hot", count >= 3);
  document.getElementById("streak-count").textContent = translations[currentLang].streakDays.replace("{n}", count);
}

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
  if (currentUser) saveSetting("theme", currentTheme);
});

applyTheme();

// เมนูลอยด้านล่าง: หน้าหลัก / เรียนอาหรับ / เรียนฮาดิษ / ข้อมูลผู้ใช้ (ค้นหาเข้าจากปุ่มแว่นขยายมุมบน)
function setNav(name) {
  const active = name === "settings" ? "profile" : name;
  navButtons.forEach((button) => button.classList.toggle("active", button.dataset.nav === active));
}

const tabOrder = ["home", "arabic", "hadith", "search", "profile", "settings"];

function setTab(name, slideDir) {
  if (guestMode && (name === "profile" || name === "settings")) {
    window.showSignupRequired();
    return;
  }
  if (slideDir === undefined) {
    const current = document.querySelector(".tab-panel.active");
    const fromPos = current ? tabOrder.indexOf(current.id.replace("panel-", "")) : -1;
    const toPos = tabOrder.indexOf(name);
    slideDir = fromPos !== -1 && toPos !== -1 && fromPos !== toPos ? (toPos > fromPos ? "left" : "right") : null;
  }
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.remove("slide-left", "slide-right");
    const active = panel.id === "panel-" + name;
    panel.classList.toggle("active", active);
    if (active && slideDir) panel.classList.add("slide-" + slideDir);
  });
  setNav(name);
  updateMenuActive();
  document.getElementById("home-header").classList.toggle("compact", name === "profile" || name === "settings");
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

// ปัดนิ้วซ้าย-ขวาเพื่อสลับแท็บหลัก (หน้าหลัก → เรียนอาหรับ → เรียนฮาดิษ → ข้อมูลผู้ใช้)
// เลื่อนไปทางซ้าย = ไปแท็บถัดไปและหน้าจอเลื่อนตามไปทางซ้าย, เลื่อนไปทางขวา = กลับแท็บก่อนหน้าและหน้าจอเลื่อนไปทางขวา
const swipeTabs = ["home", "arabic", "hadith", "profile"];
let swipeStartX = 0;
let swipeStartY = 0;
let swipeTarget = null;
let swipePanel = null;
let swipePos = -1;
let swipeNeighbor = null;
let swipeDir = 0;
let swipeWidth = 0;
let swipeAxis = null;
let swipeDragging = false;

function canSwipeFrom(target) {
  if (!target.closest(".tab-panels")) return null;
  if (target.closest("input, textarea, select, .feature-drawer")) return null;
  // ข้ามถ้าเริ่มปัดจากส่วนที่เลื่อนแนวนอนได้เอง (เช่น แถบชิป)
  for (let node = target; node && node !== document.body; node = node.parentElement) {
    if (node.clientWidth > 0 && node.scrollWidth > node.clientWidth + 4) {
      const overflowX = getComputedStyle(node).overflowX;
      if (overflowX === "auto" || overflowX === "scroll") return null;
    }
  }
  const activePanel = document.querySelector(".tab-panel.active");
  if (!activePanel) return null;
  const pos = swipeTabs.indexOf(activePanel.id.replace("panel-", ""));
  if (pos === -1) return null;
  return { panel: activePanel, pos };
}

function cleanupSwipeDrag() {
  const container = document.querySelector(".tab-panels");
  [swipePanel, swipeNeighbor].forEach((panel) => {
    if (!panel) return;
    panel.classList.remove("swipe-dragging");
    panel.style.position = "";
    panel.style.top = "";
    panel.style.left = "";
    panel.style.width = "";
    panel.style.transform = "";
    panel.style.transition = "";
  });
  if (container) {
    container.classList.remove("swipe-dragging");
    container.style.height = "";
    container.style.position = "";
  }
  swipeDragging = false;
  swipeNeighbor = null;
  swipePanel = null;
  swipeDir = 0;
}

function startSwipeDrag(dx) {
  const container = swipePanel.parentElement;
  swipeDir = dx < 0 ? 1 : -1;
  const nextPos = swipePos + swipeDir;
  swipeNeighbor = nextPos >= 0 && nextPos < swipeTabs.length ? document.getElementById("panel-" + swipeTabs[nextPos]) : null;
  swipeWidth = container.clientWidth;
  container.classList.add("swipe-dragging");
  container.style.position = "relative";
  container.style.height = swipePanel.offsetHeight + "px";
  [swipePanel, swipeNeighbor].forEach((panel) => {
    if (!panel) return;
    panel.classList.add("swipe-dragging");
    panel.style.position = "absolute";
    panel.style.top = "0";
    panel.style.left = "0";
    panel.style.width = "100%";
    panel.style.transition = "none";
  });
  swipePanel.style.transform = "translateX(0px)";
  if (swipeNeighbor) {
    swipeNeighbor.style.transform = "translateX(" + (swipeDir * swipeWidth) + "px)";
  }
  swipeDragging = true;
}

function updateSwipeDrag(dx) {
  if (!swipePanel) return;
  if (swipeNeighbor) {
    swipePanel.style.transform = "translateX(" + dx + "px)";
    swipeNeighbor.style.transform = "translateX(" + (swipeDir * swipeWidth + dx) + "px)";
  } else {
    swipePanel.style.transform = "translateX(" + dx * 0.25 + "px)";
  }
}

function finishSwipeDrag(dx) {
  const panel = swipePanel;
  const neighbor = swipeNeighbor;
  const dir = swipeDir;
  const nextPos = swipePos + dir;
  const shouldSwitch = !!neighbor && Math.abs(dx) >= 60 && Math.sign(dx) === -dir;
  const nextTab = shouldSwitch ? swipeTabs[nextPos] : null;

  if (panel) panel.style.transition = "transform 0.25s cubic-bezier(0.22, 0.61, 0.36, 1)";
  if (neighbor) neighbor.style.transition = "transform 0.25s cubic-bezier(0.22, 0.61, 0.36, 1)";
  if (shouldSwitch) {
    if (panel) panel.style.transform = "translateX(" + (-dir * swipeWidth) + "px)";
    if (neighbor) neighbor.style.transform = "translateX(0px)";
  } else {
    if (panel) panel.style.transform = "translateX(0px)";
    if (neighbor) neighbor.style.transform = "translateX(" + (dir * swipeWidth) + "px)";
  }

  let done = false;
  const once = () => {
    if (done) return;
    done = true;
    cleanupSwipeDrag();
    if (shouldSwitch) setTab(nextTab, null);
  };
  if (neighbor) neighbor.addEventListener("transitionend", once, { once: true });
  setTimeout(once, 320);
}

document.addEventListener("touchstart", (event) => {
  if (event.touches.length !== 1) return;
  swipeStartX = event.touches[0].clientX;
  swipeStartY = event.touches[0].clientY;
  swipeTarget = event.target;
  swipeAxis = null;
  swipeDragging = false;
  swipePanel = null;
  swipePos = -1;
  const ctx = canSwipeFrom(event.target);
  if (ctx) {
    swipePanel = ctx.panel;
    swipePos = ctx.pos;
  } else {
    swipeTarget = null;
  }
}, { passive: true });

document.addEventListener("touchmove", (event) => {
  if (!swipeTarget || !swipePanel || event.touches.length !== 1) return;
  const dx = event.touches[0].clientX - swipeStartX;
  const dy = event.touches[0].clientY - swipeStartY;
  if (!swipeAxis) {
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
    if (Math.abs(dx) > Math.abs(dy) * 1.5) swipeAxis = "x";
    else {
      swipeAxis = "y";
      return;
    }
  }
  if (swipeAxis !== "x") return;
  if (event.cancelable) event.preventDefault();
  if (!swipeDragging) startSwipeDrag(dx);
  if (swipeDragging) updateSwipeDrag(dx);
}, { passive: false });

document.addEventListener("touchcancel", () => {
  swipeTarget = null;
  swipeAxis = null;
  if (swipeDragging) cleanupSwipeDrag();
}, { passive: true });

document.addEventListener("touchend", (event) => {
  const target = swipeTarget;
  swipeTarget = null;
  if (swipeDragging) {
    const dx = event.changedTouches[0].clientX - swipeStartX;
    swipeAxis = null;
    finishSwipeDrag(dx);
    return;
  }
  swipeAxis = null;
  if (!target) return;
}, { passive: true });

// เลื่อนแนวนอนด้วยแทร็กแพด/ล้อเมาส์: เลื่อนไปทางซ้าย = แท็บถัดไป (หน้าจอเลื่อนซ้าย), เลื่อนไปทางขวา = แท็บก่อนหน้า (หน้าจอเลื่อนขวา)
let wheelAccum = 0;
let wheelLocked = false;
let wheelTimer = null;

document.addEventListener("wheel", (event) => {
  if (event.ctrlKey || wheelLocked) return;
  if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  const ctx = canSwipeFrom(event.target);
  if (!ctx) return;
  wheelAccum += event.deltaX;
  if (Math.abs(wheelAccum) < 40) return;
  const dir = wheelAccum > 0 ? 1 : -1;
  wheelAccum = 0;
  if (event.cancelable) event.preventDefault();
  const nextPos = ctx.pos + dir;
  if (nextPos < 0 || nextPos >= swipeTabs.length) return;
  wheelLocked = true;
  clearTimeout(wheelTimer);
  wheelTimer = setTimeout(() => {
    wheelLocked = false;
    wheelAccum = 0;
  }, 500);
  setTab(swipeTabs[nextPos], dir === 1 ? "left" : "right");
}, { passive: false });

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
  if (!dailyAyah.length || !dailyHadith.length || !dailyWord.length) return;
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
  document.getElementById("current-lesson-title").textContent = progressData.current?.title?.[lang] || "";
}

function renderDrawer(kind) {
  const drawer = document.getElementById("feature-drawer");
  drawer.innerHTML = "";
  (featureData[kind] || []).forEach((row) => {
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
    if (!window.alfarisLoggedIn()) {
      window.showSignupRequired();
      return;
    }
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

// คลังข้อมูลสำหรับค้นหา (รวมทุกบทเรียนในเว็บไว้ในที่เดียว) — สร้างใหม่หลังโหลด /api/items
const searchIndex = [];

function buildSearchIndex() {
  searchIndex.length = 0;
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
}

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

// ===== หน้าโปรไฟล์ (โซเชียล) =====

const COVER_PRESETS = ["emerald", "gold", "teal", "violet", "rose"];
let selectedAvatarColor = "gold";

const profileInlineForm = document.getElementById("profile-inline-form");
const profileInlineFullname = document.getElementById("profile-inline-fullname");
const profileInlineUsername = document.getElementById("profile-inline-username");
const profileInlineBio = document.getElementById("profile-inline-bio");

function fillProfileInlineForm() {
  if (!currentUser) return;
  const active = document.activeElement;
  if (active && profileInlineForm.contains(active) && active.matches("input, textarea")) return;
  profileInlineFullname.value = currentUser.fullname || "";
  profileInlineUsername.value = currentUser.username || "";
  profileInlineBio.value = currentUser.bio || "";
}

function renderProfilePage() {
  if (!currentUser) return;
  const lang = currentLang;
  const handle = currentUser.username || (currentUser.email || "").split("@")[0];
  document.getElementById("profile-username").textContent = currentUser.fullname;
  document.getElementById("profile-handle").textContent = "@" + handle;
  const level = Math.floor((currentUser.points || 0) / 100) + 1;
  document.getElementById("level-badge").textContent = translations[lang].levelLabel + level;
  const avatar = document.getElementById("profile-avatar");
  avatar.className = "profile-avatar-big " + (currentUser.avatar_color || "gold");
  applyAvatarPhoto(avatar);
  const bio = document.getElementById("profile-bio");
  bio.textContent = currentUser.bio || translations[lang].bioEmpty;
  bio.classList.toggle("empty", !currentUser.bio);
  const cover = document.getElementById("profile-cover");
  cover.className = "profile-cover " + (currentUser.cover || "emerald");
  if (currentUser.cover_url) {
    cover.style.backgroundImage = 'url("' + currentUser.cover_url + '")';
    cover.style.backgroundSize = "cover";
    cover.style.backgroundPosition = "center";
  } else {
    cover.style.backgroundImage = "";
  }
  document.getElementById("points-count").textContent = currentUser.points || 0;
  fillProfileInlineForm();
}

async function loadStats() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;
  try {
    const response = await fetch("/api/stats", { headers: { Authorization: "Bearer " + token } });
    if (!response.ok) return;
    const stats = await response.json();
    document.getElementById("points-count").textContent = stats.points;
    const level = Math.floor((stats.points || 0) / 100) + 1;
    document.getElementById("level-badge").textContent = translations[currentLang].levelLabel + level;
  } catch {}
}

function closeAllProfilePanels() {
  document.getElementById("notif-panel").classList.add("hidden");
  document.getElementById("edit-sheet").classList.add("hidden");
  document.getElementById("cover-sheet").classList.add("hidden");
}

// แผงแก้ไขโปรไฟล์ (ชื่อ / แนะนำตัว / รูปจากเครื่อง / สีรูปโปรไฟล์)

// แสดงรูปโปรไฟล์: ถ้ามีรูปจากเครื่องใช้รูปนั้น ไม่มีก็แสดงอักษรตัวแรกของชื่อ
function applyAvatarPhoto(element) {
  if (currentUser.avatar_url) {
    element.textContent = "";
    element.style.backgroundImage = 'url("' + currentUser.avatar_url + '")';
    element.style.backgroundSize = "cover";
    element.style.backgroundPosition = "center";
  } else {
    element.style.backgroundImage = "";
    element.textContent = currentUser.fullname.trim().charAt(0).toUpperCase();
  }
}

// อ่านไฟล์รูปจากเครื่อง → ย่อเป็นสี่เหลี่ยม 256x256 → เป็นข้อความ data URL
function fileToAvatarDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, 256, 256);
        const size = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - size) / 2, (img.height - size) / 2, size, size, 0, 0, 256, 256);
        resolve(canvas.toDataURL("image/jpeg", 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// อ่านไฟล์รูปปกจากเครื่อง → ย่อให้จุดพอ (กว้างไม่เกิน 960 สูงไม่เกิน 480) → data URL
function fileToCoverDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(960 / img.width, 480 / img.height, 1);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// selectedPhoto: null = ยังไม่แตะรูปเดิม, "" = ลบรูป, "data:..." = รูปใหม่
let selectedPhoto = null;

function updatePhotoPreview() {
  const preview = document.getElementById("photo-preview");
  const photo = selectedPhoto !== null ? selectedPhoto : currentUser.avatar_url || "";
  if (photo) {
    preview.textContent = "";
    preview.style.backgroundImage = 'url("' + photo + '")';
  } else {
    preview.style.backgroundImage = "";
    preview.textContent = currentUser.fullname.trim().charAt(0).toUpperCase();
  }
  document.getElementById("photo-remove").classList.toggle("hidden", !photo);
}

document.getElementById("photo-input").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    selectedPhoto = await fileToAvatarDataUrl(file);
    updatePhotoPreview();
  } catch {
    alert(translations[currentLang].photoTooBig);
  }
  event.target.value = "";
});

document.getElementById("photo-remove").addEventListener("click", () => {
  selectedPhoto = "";
  updatePhotoPreview();
});

function openEditSheet() {
  if (!currentUser) return;
  closeAllProfilePanels();
  document.getElementById("edit-fullname").value = currentUser.fullname;
  document.getElementById("edit-bio").value = currentUser.bio || "";
  selectedAvatarColor = currentUser.avatar_color || "gold";
  selectedPhoto = null;
  updateColorDots();
  updatePhotoPreview();
  document.getElementById("edit-sheet").classList.remove("hidden");
}

function updateColorDots() {
  document.querySelectorAll("#avatar-color-row .color-dot").forEach((dot) => {
    dot.classList.toggle("selected", dot.dataset.color === selectedAvatarColor);
  });
}

document.querySelectorAll("#avatar-color-row .color-dot").forEach((dot) => {
  dot.addEventListener("click", () => {
    selectedAvatarColor = dot.dataset.color;
    updateColorDots();
  });
});

// บันทึกโปรไฟล์: คืน null เมื่อสำเร็จ หรือคืนรหัสข้อผิดพลาดเมื่อไม่สำเร็จ
async function saveProfile(fields) {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token || !currentUser) return "no_session";
  try {
    const response = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(fields),
    });
    if (!response.ok) {
      let data = {};
      try {
        data = await response.json();
      } catch {}
      return data.error || "error";
    }
    const data = await response.json();
    currentUser = data.user;
    fillWelcome();
    renderProfilePage();
    renderUserMenu();
    if (document.getElementById("panel-settings").classList.contains("active")) initSettingsPage();
    return null;
  } catch {
    return "error";
  }
}

document.getElementById("edit-profile-btn").addEventListener("click", openEditSheet);
document.getElementById("avatar-plus-btn").addEventListener("click", openEditSheet);
document.getElementById("edit-cancel").addEventListener("click", () => document.getElementById("edit-sheet").classList.add("hidden"));

document.getElementById("edit-save").addEventListener("click", async () => {
  const fullname = document.getElementById("edit-fullname").value.trim();
  if (fullname === "") return;
  const fields = {
    fullname,
    bio: document.getElementById("edit-bio").value.trim(),
    avatar_color: selectedAvatarColor,
  };
  if (selectedPhoto !== null) fields.avatar_url = selectedPhoto;
  const err = await saveProfile(fields);
  if (!err) document.getElementById("edit-sheet").classList.add("hidden");
});

// ฟอร์มแก้ไขโปรไฟล์ในหน้าบัญชีผู้ใช้ (ชื่อ / ชื่อผู้ใช้ / แนะนำตัว)
profileInlineForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!currentUser) return;
  const t = translations[currentLang];
  const fullname = profileInlineFullname.value.trim();
  const username = profileInlineUsername.value.trim().toLowerCase();
  const bio = profileInlineBio.value.trim();

  if (fullname === "") {
    setMsg("profile-inline-msg", t.errNameRequired, true);
    return;
  }
  if (username !== "" && !/^[a-z0-9_]{3,20}$/.test(username)) {
    setMsg("profile-inline-msg", t.errUsernameFormat, true);
    return;
  }

  const button = document.getElementById("profile-inline-save");
  setMsg("profile-inline-msg", "");
  setLoading(button, true, t.saving);
  const err = await saveProfile({ fullname, username, bio });
  setLoading(button, false);
  if (!err) {
    fillProfileInlineForm();
    setMsg("profile-inline-msg", t.savedOk);
  } else if (err === "username_taken") {
    setMsg("profile-inline-msg", t.errUsernameTaken, true);
  } else if (err === "invalid_username") {
    setMsg("profile-inline-msg", t.errUsernameFormat, true);
  } else {
    setMsg("profile-inline-msg", t.errGeneric, true);
  }
});

// เลือกภาพปก (ไล่เฉดสำเร็จรูปหลายแบบ)
function openCoverSheet() {
  if (!currentUser) return;
  closeAllProfilePanels();
  const box = document.getElementById("cover-options");
  box.innerHTML = "";
  COVER_PRESETS.forEach((preset) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "cover-option " + preset + ((currentUser.cover || "emerald") === preset ? " selected" : "");
    option.setAttribute("aria-label", preset);
    option.addEventListener("click", async () => {
      const err = await saveProfile({ cover: preset, cover_url: "" });
      if (!err) document.getElementById("cover-sheet").classList.add("hidden");
    });
    box.appendChild(option);
  });
  document.getElementById("cover-sheet").classList.remove("hidden");
}

// เลือกรูปปกจากเครื่อง (แทนไล่เฉดสำเร็จรูป)
document.getElementById("cover-input").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const coverUrl = await fileToCoverDataUrl(file);
    const err = await saveProfile({ cover_url: coverUrl });
    if (!err) document.getElementById("cover-sheet").classList.add("hidden");
  } catch {
    alert(translations[currentLang].photoTooBig);
  }
  event.target.value = "";
});

document.getElementById("cover-change-btn").addEventListener("click", openCoverSheet);
document.getElementById("cover-cancel").addEventListener("click", () => document.getElementById("cover-sheet").classList.add("hidden"));

// ===== ระบบตั้งค่าผู้ใช้ (User Menu + User Settings) =====

function authHeaders() {
  return { Authorization: "Bearer " + localStorage.getItem(TOKEN_KEY) };
}

function userHandle() {
  return currentUser.username || (currentUser.email || "").split("@")[0];
}

// เมนูผู้ใช้: รูป / ชื่อ / username / อีเมล / สถานะ
function renderUserMenu() {
  if (!currentUser) return;
  applyAvatarPhoto(document.getElementById("menu-avatar"));
  document.getElementById("menu-name").textContent = currentUser.fullname;
  document.getElementById("menu-handle").textContent = "@" + userHandle();
  document.getElementById("menu-email").textContent = currentUser.email;
  updateMenuActive();
}

// ไฮไลต์รายการเมนูตามหน้า/หมวดที่ผู้ใช้กำลังใช้งานอยู่
let currentSettingsSection = "account";

function updateMenuActive() {
  const settingsActive = document.getElementById("panel-settings").classList.contains("active");
  const profileActive = document.getElementById("panel-profile").classList.contains("active");
  const aboutToggle = document.querySelector('.help-toggle[data-acc="about"]');
  const aboutOpen = aboutToggle && aboutToggle.classList.contains("open");
  document.querySelectorAll("#profile-menu .menu-item[data-menu-goto]").forEach((item) => {
    const target = item.dataset.menuGoto;
    let active = false;
    if (target === "profile") active = profileActive && !settingsActive;
    else if (target === "about") active = settingsActive && currentSettingsSection === "help" && aboutOpen;
    else if (target === "help") active = settingsActive && currentSettingsSection === "help" && !aboutOpen;
    else active = settingsActive && currentSettingsSection === target;
    item.classList.toggle("active", active);
  });
}

// บันทึกค่าตั้งค่าหนึ่งรายการลงบัญชี (แจ้งเตือน / หน้าตา / ภาษา / ความเป็นส่วนตัว)
async function saveSetting(key, value) {
  if (!currentUser) return false;
  currentUser.settings = { ...(currentUser.settings || {}), [key]: value };
  try {
    const response = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ [key]: value }),
    });
    if (!response.ok) return false;
    const data = await response.json();
    currentUser.settings = data.settings;
    return true;
  } catch {
    return false;
  }
}

let toastTimer = null;
function showToast(text) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = document.createElement("p");
    toast.id = "app-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// ขนาดตัวอักษร: สไลเดอร์ 11-50 px (ค่าเดิม small/normal/large แปลงให้อัตโนมัติ)
function normalizeFontSize(value) {
  if (value === "small") return 15;
  if (value === "normal") return 16;
  if (value === "large") return 18;
  const num = Number(value);
  if (value !== null && value !== "" && Number.isFinite(num)) {
    return Math.min(50, Math.max(11, Math.round(num)));
  }
  return 16;
}

function applyFontSize(value) {
  const size = normalizeFontSize(value);
  localStorage.setItem("alfaris_font_size", String(size));
  document.documentElement.dataset.font = String(size);
  document.documentElement.style.setProperty("--font-scale", String(size / 16));
  const range = document.getElementById("font-size-range");
  if (range) range.value = String(size);
  const label = document.getElementById("font-size-value");
  if (label) label.textContent = String(size);
  return size;
}

// นำค่าหน้าตาจากบัญชีมาใช้จริง (ธีม / สีหลัก / ขนาดอักษร)
function applyAccountAppearance() {
  const settings = (currentUser && currentUser.settings) || {};
  const theme = settings.theme || "system";
  if (theme !== currentTheme) {
    currentTheme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }
  applyTheme();
  document.documentElement.dataset.accent = settings.accent || "gold";
  applyFontSize(settings.font);
}

// ย่อย-ขยายหัวข้อช่วยเหลือ
document.querySelectorAll(".help-toggle").forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const body = toggle.nextElementSibling;
    const open = body.classList.toggle("open");
    toggle.classList.toggle("open", open);
  });
});

// แถบเลือกหมวดในหน้าตั้งค่า
document.querySelectorAll("#settings-nav .settings-chip").forEach((chip) => {
  chip.addEventListener("click", () => setSettingsSection(chip.dataset.section));
});

function setSettingsSection(name) {
  currentSettingsSection = name;
  document.querySelectorAll("#settings-nav .settings-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.section === name);
  });
  document.querySelectorAll(".settings-section").forEach((section) => {
    section.classList.toggle("active", section.dataset.section === name);
  });
  updateMenuActive();
}

function openSettings(section) {
  closeAllProfilePanels();
  setTab("settings");
  if (section) setSettingsSection(section);
  initSettingsPage();
}

function setMsg(id, text, isError) {
  const el = document.getElementById(id);
  el.textContent = text || "";
  el.classList.toggle("error", !!isError);
}

function setLoading(button, loading, loadingText) {
  if (loading) {
    button.dataset.label = button.textContent;
    button.disabled = true;
    button.textContent = loadingText;
  } else {
    button.disabled = false;
    if (button.dataset.label) button.textContent = button.dataset.label;
  }
}

let pendingSetAvatar = null;
let pendingSetCover = null;

function updateSetAvatarPreview() {
  const preview = document.getElementById("set-avatar-preview");
  const photo = pendingSetAvatar !== null ? pendingSetAvatar : currentUser.avatar_url || "";
  if (photo) {
    preview.textContent = "";
    preview.style.backgroundImage = 'url("' + photo + '")';
  } else {
    preview.style.backgroundImage = "";
    preview.textContent = currentUser.fullname.trim().charAt(0).toUpperCase();
  }
}

function updateSetCoverPreview() {
  const preview = document.getElementById("set-cover-preview");
  const photo = pendingSetCover !== null ? pendingSetCover : currentUser.cover_url || "";
  preview.classList.toggle("has-photo", !!photo);
  if (photo) preview.style.backgroundImage = 'url("' + photo + '")';
  else preview.style.backgroundImage = "";
}

document.getElementById("set-avatar-input").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    pendingSetAvatar = await fileToAvatarDataUrl(file);
    updateSetAvatarPreview();
  } catch {
    alert(translations[currentLang].photoTooBig);
  }
  event.target.value = "";
});

document.getElementById("set-cover-input").addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    pendingSetCover = await fileToCoverDataUrl(file);
    updateSetCoverPreview();
  } catch {
    alert(translations[currentLang].photoTooBig);
  }
  event.target.value = "";
});

// เติมค่าปัจจุบันลงหน้าตั้งค่าทั้งหมด
function initSettingsPage() {
  if (!currentUser) return;
  const t = translations[currentLang];
  const settings = currentUser.settings || {};
  applyAvatarPhoto(document.getElementById("settings-avatar"));
  document.getElementById("settings-name").textContent = currentUser.fullname;
  document.getElementById("settings-handle").textContent = "@" + userHandle();
  document.getElementById("settings-email").textContent = currentUser.email;

  pendingSetAvatar = null;
  pendingSetCover = null;
  updateSetAvatarPreview();
  updateSetCoverPreview();
  document.getElementById("set-fullname").value = currentUser.fullname;
  document.getElementById("set-username").value = currentUser.username || "";
  document.getElementById("set-bio").value = currentUser.bio || "";
  document.getElementById("set-email-view").textContent = currentUser.email;
  setMsg("account-msg", "");

  ["pw-current", "pw-new", "pw-confirm"].forEach((id) => (document.getElementById(id).value = ""));
  updateStrength();
  setMsg("pw-msg", "");

  document.querySelectorAll("[data-setting]").forEach((input) => {
    input.checked = settings[input.dataset.setting] !== false;
  });
  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.setTheme === (settings.theme || "system"));
  });
  document.querySelectorAll("[data-set-accent]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.setAccent === (settings.accent || "gold"));
  });
  const fontRange = document.getElementById("font-size-range");
  if (fontRange) fontRange.value = String(normalizeFontSize(settings.font));
  const fontValue = document.getElementById("font-size-value");
  if (fontValue) fontValue.textContent = String(normalizeFontSize(settings.font));
  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.setLang === currentLang);
  });

  document.getElementById("info-joined").textContent = (currentUser.created_at || "").slice(0, 10);
  document.getElementById("info-status").textContent = t.statusActive;
  document.getElementById("email-new").value = "";
  document.getElementById("email-password").value = "";
  setMsg("email-msg", "");
  document.getElementById("del-password").value = "";
  document.getElementById("del-confirm").value = "";
  updateDeleteBtn();
  setMsg("delete-msg", "");
  loadDevices();
  loadLogins();
}

// บันทึกข้อมูลบัญชีและโปรไฟล์
document.getElementById("account-save").addEventListener("click", async () => {
  if (!currentUser) return;
  const t = translations[currentLang];
  const fullname = document.getElementById("set-fullname").value.trim();
  const username = document.getElementById("set-username").value.trim().toLowerCase();
  if (fullname === "") return setMsg("account-msg", t.errNameRequired, true);
  if (username !== "" && !/^[a-z0-9_]{3,20}$/.test(username)) return setMsg("account-msg", t.errUsernameFormat, true);

  const fields = { fullname, username, bio: document.getElementById("set-bio").value.trim() };
  if (pendingSetAvatar !== null) fields.avatar_url = pendingSetAvatar;
  if (pendingSetCover !== null) fields.cover_url = pendingSetCover;

  const button = document.getElementById("account-save");
  setLoading(button, true, t.saving);
  const err = await saveProfile(fields);
  setLoading(button, false);
  if (!err) {
    setMsg("account-msg", t.savedOk);
  } else if (err === "username_taken") {
    setMsg("account-msg", t.errUsernameTaken, true);
  } else if (err === "invalid_username") {
    setMsg("account-msg", t.errUsernameFormat, true);
  } else {
    setMsg("account-msg", t.errGeneric, true);
  }
});

// ความแข็งแรงของรหัสผ่านใหม่
function passwordScore(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^a-zA-Z0-9]/.test(pw)) score++;
  return score;
}

function updateStrength() {
  const t = translations[currentLang];
  const pw = document.getElementById("pw-new").value;
  const score = passwordScore(pw);
  const bar = document.getElementById("pw-strength");
  const label = document.getElementById("pw-strength-label");
  [...bar.children].forEach((seg, index) => seg.classList.toggle("on", pw !== "" && index < score));
  bar.classList.toggle("weak", pw !== "" && score <= 1);
  bar.classList.toggle("fair", pw !== "" && score === 2);
  bar.classList.toggle("good", pw !== "" && score === 3);
  bar.classList.toggle("strong", pw !== "" && score >= 4);
  const labels = [t.strengthWeak, t.strengthWeak, t.strengthFair, t.strengthGood, t.strengthGood, t.strengthStrong];
  label.textContent = pw === "" ? "" : labels[score];
}

document.getElementById("pw-new").addEventListener("input", updateStrength);

// เปลี่ยนรหัสผ่าน (ยืนยันรหัสเดิมที่เซิร์ฟเวอร์ทุกครั้ง)
document.getElementById("pw-save").addEventListener("click", async () => {
  const t = translations[currentLang];
  const currentPw = document.getElementById("pw-current").value;
  const newPw = document.getElementById("pw-new").value;
  const confirmPw = document.getElementById("pw-confirm").value;
  if (newPw !== confirmPw) return setMsg("pw-msg", t.errPasswordMismatch, true);
  if (newPw.length < 8 || !/[a-zA-Z]/.test(newPw) || !/[0-9]/.test(newPw)) {
    return setMsg("pw-msg", t.errWeakPassword, true);
  }

  const button = document.getElementById("pw-save");
  setLoading(button, true, t.saving);
  try {
    const response = await fetch("/api/password", {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ current_password: currentPw, new_password: newPw }),
    });
    const data = await response.json();
    if (response.ok) {
      setMsg("pw-msg", t.passwordChanged);
      ["pw-current", "pw-new", "pw-confirm"].forEach((id) => (document.getElementById(id).value = ""));
      updateStrength();
      loadDevices();
    } else {
      setMsg("pw-msg", data.error === "wrong_password" ? t.errWrongPassword : t.errWeakPassword, true);
    }
  } catch {
    setMsg("pw-msg", t.errGeneric, true);
  }
  setLoading(button, false);
});

// อุปกรณ์ + ประวัติการเข้าสู่ระบบ
function deviceLabel(ua) {
  const browser = /Edg\//.test(ua) ? "Edge" : /OPR|Opera/.test(ua) ? "Opera" : /Chrome\//.test(ua) ? "Chrome" : /Firefox\//.test(ua) ? "Firefox" : /Safari\//.test(ua) ? "Safari" : "Browser";
  const os = /Windows/.test(ua) ? "Windows" : /Android/.test(ua) ? "Android" : /iPhone|iPad/.test(ua) ? "iOS" : /Mac OS X/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Unknown";
  return browser + " · " + os;
}

function formatDateTime(sqlDate) {
  const date = new Date(String(sqlDate || "").replace(" ", "T") + "Z");
  if (isNaN(date)) return sqlDate || "";
  const locale = { en: "en-GB", th: "th-TH", ar: "ar" }[currentLang];
  return date.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" }) + " " + date.toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
}

function emptyRow(text) {
  const row = document.createElement("p");
  row.className = "device-empty";
  row.textContent = text;
  return row;
}

async function loadDevices() {
  try {
    const response = await fetch("/api/sessions", { headers: authHeaders() });
    if (!response.ok) return;
    const data = await response.json();
    const box = document.getElementById("devices-list");
    box.innerHTML = "";
    if (!data.devices.length) {
      box.appendChild(emptyRow(translations[currentLang].noRecords));
      return;
    }
    data.devices.forEach((device) => {
      const row = document.createElement("div");
      row.className = "device-row";
      const main = document.createElement("div");
      main.className = "device-main";
      const name = document.createElement("span");
      name.className = "device-name";
      name.textContent = deviceLabel(device.user_agent);
      const time = document.createElement("span");
      time.className = "device-time";
      time.textContent = formatDateTime(device.created_at);
      main.append(name, time);
      row.appendChild(main);
      if (device.current) {
        const badge = document.createElement("span");
        badge.className = "device-badge";
        badge.textContent = translations[currentLang].thisDevice;
        row.appendChild(badge);
      }
      box.appendChild(row);
    });
  } catch {}
}

async function loadLogins() {
  try {
    const response = await fetch("/api/logins", { headers: authHeaders() });
    if (!response.ok) return;
    const data = await response.json();
    const box = document.getElementById("logins-list");
    box.innerHTML = "";
    if (!data.events.length) {
      box.appendChild(emptyRow(translations[currentLang].noRecords));
      return;
    }
    data.events.forEach((event) => {
      const row = document.createElement("div");
      row.className = "device-row";
      const main = document.createElement("div");
      main.className = "device-main";
      const name = document.createElement("span");
      name.className = "device-name";
      name.textContent = deviceLabel(event.user_agent);
      const time = document.createElement("span");
      time.className = "device-time";
      time.textContent = formatDateTime(event.created_at);
      main.append(name, time);
      row.appendChild(main);
      box.appendChild(row);
    });
  } catch {}
}

document.getElementById("logout-all").addEventListener("click", async () => {
  const t = translations[currentLang];
  const button = document.getElementById("logout-all");
  setLoading(button, true, t.saving);
  try {
    const response = await fetch("/api/sessions", { method: "DELETE", headers: authHeaders() });
    if (response.ok) {
      showToast(t.loggedOutAll);
      loadDevices();
    }
  } catch {}
  setLoading(button, false);
});

// สวิตช์ตั้งค่า (แจ้งเตือน / ความเป็นส่วนตัว): บันทึกทันทีที่กด
document.querySelectorAll("[data-setting]").forEach((input) => {
  input.addEventListener("change", async () => {
    const ok = await saveSetting(input.dataset.setting, input.checked);
    if (ok) {
      showToast(translations[currentLang].savedOk);
    } else {
      input.checked = !input.checked;
      showToast(translations[currentLang].errGeneric);
    }
  });
});

// หน้าตา: ธีม / สี / ขนาดอักษร — ใช้งานทันทีและบันทึกลงบัญชี
document.querySelectorAll("[data-set-theme]").forEach((button) => {
  button.addEventListener("click", async () => {
    currentTheme = button.dataset.setTheme;
    localStorage.setItem(THEME_KEY, currentTheme);
    applyTheme();
    document.querySelectorAll("[data-set-theme]").forEach((b) => b.classList.toggle("active", b === button));
    await saveSetting("theme", currentTheme);
  });
});

document.querySelectorAll("[data-set-accent]").forEach((button) => {
  button.addEventListener("click", async () => {
    document.documentElement.dataset.accent = button.dataset.setAccent;
    document.querySelectorAll("[data-set-accent]").forEach((b) => b.classList.toggle("active", b === button));
    await saveSetting("accent", button.dataset.setAccent);
  });
});

const fontSizeRange = document.getElementById("font-size-range");
if (fontSizeRange) {
  fontSizeRange.addEventListener("input", () => {
    applyFontSize(fontSizeRange.value);
  });
  fontSizeRange.addEventListener("change", async () => {
    const size = applyFontSize(fontSizeRange.value);
    await saveSetting("font", size);
  });
}

// ภาษา: เปลี่ยนข้อความทั้งเว็บ + บันทึกลงบัญชี
document.querySelectorAll("[data-set-lang]").forEach((button) => {
  button.addEventListener("click", async () => {
    setLang(button.dataset.setLang);
    await saveSetting("lang", button.dataset.setLang);
  });
});

// ดาวน์โหลดข้อมูลส่วนตัว
document.getElementById("download-btn").addEventListener("click", async () => {
  const t = translations[currentLang];
  const button = document.getElementById("download-btn");
  setLoading(button, true, t.saving);
  try {
    const response = await fetch("/api/account/data", { headers: authHeaders() });
    if (!response.ok) throw new Error();
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "alfaris-my-data.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  } catch {
    showToast(t.errGeneric);
  }
  setLoading(button, false);
});

// เปลี่ยนอีเมล (ยืนยันรหัสผ่านก่อน)
document.getElementById("email-save").addEventListener("click", async () => {
  const t = translations[currentLang];
  const email = document.getElementById("email-new").value.trim().toLowerCase();
  const password = document.getElementById("email-password").value;
  if (email === "" || password === "") return setMsg("email-msg", t.errEmailInvalid, true);

  const button = document.getElementById("email-save");
  setLoading(button, true, t.saving);
  try {
    const response = await fetch("/api/account/email", {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (response.ok) {
      currentUser = data.user;
      fillWelcome();
      renderProfilePage();
      renderUserMenu();
      initSettingsPage();
      setMsg("email-msg", t.emailChanged);
    } else {
      const text =
        data.error === "wrong_password" ? t.errWrongPassword : data.error === "email_taken" ? t.errEmailTaken : data.error === "invalid_input" ? t.errEmailInvalid : t.errGeneric;
      setMsg("email-msg", text, true);
    }
  } catch {
    setMsg("email-msg", t.errGeneric, true);
  }
  setLoading(button, false);
});

// ลบบัญชีถาวร (ยืนยันหลายชั้น: พิมพ์ DELETE + รหัสผ่าน + เช็ครหัสที่เซิร์ฟเวอร์)
function updateDeleteBtn() {
  const ready = document.getElementById("del-confirm").value.trim() === "DELETE" && document.getElementById("del-password").value !== "";
  document.getElementById("delete-btn").disabled = !ready;
}

["del-confirm", "del-password"].forEach((id) => {
  document.getElementById(id).addEventListener("input", updateDeleteBtn);
});

document.getElementById("delete-btn").addEventListener("click", async () => {
  const t = translations[currentLang];
  const button = document.getElementById("delete-btn");
  setLoading(button, true, t.saving);
  try {
    const response = await fetch("/api/account", {
      method: "DELETE",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ password: document.getElementById("del-password").value }),
    });
    if (response.ok) {
      localStorage.removeItem(TOKEN_KEY);
      goToLoginPage();
      return;
    }
    const data = await response.json().catch(() => ({}));
    setMsg("delete-msg", data.error === "wrong_password" ? t.errWrongPassword : t.errGeneric, true);
  } catch {
    setMsg("delete-msg", t.errGeneric, true);
  }
  setLoading(button, false);
});

document.querySelectorAll(".sheet").forEach((sheet) => {
  sheet.addEventListener("click", (event) => {
    if (event.target === sheet) sheet.classList.add("hidden");
  });
});

// การแจ้งเตือน (ใครติดตาม/ถูกใจเรา)
async function fetchNotifications() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return null;
  try {
    const response = await fetch("/api/notifications", { headers: { Authorization: "Bearer " + token } });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

function updateNotifBadge(count) {
  const badge = document.getElementById("notif-count");
  badge.textContent = count;
  badge.classList.toggle("hidden", !count);
}

async function toggleNotifPanel() {
  const panel = document.getElementById("notif-panel");
  const willOpen = panel.classList.contains("hidden");
  closeAllProfilePanels();
  if (!willOpen) return;
  panel.classList.remove("hidden");
  const data = await fetchNotifications();
  panel.innerHTML = "";
  if (!data || data.events.length === 0) {
    const empty = document.createElement("p");
    empty.className = "notif-empty";
    empty.textContent = translations[currentLang].notifEmpty;
    panel.appendChild(empty);
    return;
  }
  data.events.forEach((event) => {
    const row = document.createElement("div");
    row.className = "notif-row";
    const icon = document.createElement("span");
    icon.className = "notif-icon";
    icon.innerHTML =
      event.type === "follow"
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m19 8 2 2 4-4"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/></svg>';
    const text = document.createElement("span");
    text.textContent = translations[currentLang][event.type === "follow" ? "notifFollow" : "notifLike"].replace("{name}", event.name);
    row.append(icon, text);
    panel.appendChild(row);
  });
}

document.getElementById("notif-btn").addEventListener("click", toggleNotifPanel);

// ปุ่มแต้มสะสม (P): กดแล้วแสดงแต้มปัจจุบันของผู้ใช้
document.getElementById("points-btn").addEventListener("click", () => {
  if (!currentUser) return;
  showToast(translations[currentLang].pointsToast.replace("{n}", currentUser.points || 0));
});

function goToMembers() {
  closeAllProfilePanels();
  setTab("home");
  setTimeout(() => {
    document.getElementById("members-list").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 160);
}

document.getElementById("menu-edit").addEventListener("click", openEditSheet);
document.getElementById("add-friend-btn").addEventListener("click", goToMembers);

// รายการเมนูผู้ใช้: พาไปหน้าโปรไฟล์ หรือหมวดตั้งค่าของตัวเองโดยตรง
document.querySelectorAll("#profile-menu [data-menu-goto]").forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.menuGoto;
    closeAllProfilePanels();
    if (target === "profile") setTab("profile");
    else if (target === "about") openSettingsAbout();
    else openSettings(target);
  });
});

// About: เปิดหมวดช่วยเหลือแล้วกางหัวข้อ "เกี่ยวกับเว็บไซต์" ให้ทันที
function openSettingsAbout() {
  openSettings("help");
  const toggle = document.querySelector('.help-toggle[data-acc="about"]');
  if (toggle && !toggle.classList.contains("open")) toggle.click();
}

// กดที่อื่นแล้วปิดดรอปดาวน์
document.addEventListener("click", (event) => {
  if (event.target.closest(".glass-btn") || event.target.closest(".dropdown") || event.target.closest(".sheet-card")) return;
  document.getElementById("notif-panel").classList.add("hidden");
});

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
    if (row.href) {
      const link = document.createElement("a");
      link.className = "row-link";
      link.href = row.href;
      if (row.cta) {
        link.classList.add("has-cta");
        li.classList.add("has-row-cta");
        const cta = document.createElement("span");
        cta.className = "row-cta";
        cta.textContent = row.cta[lang];
        const text = document.createElement("div");
        text.className = "row-text";
        text.append(title, desc);
        link.append(text, cta);
      } else {
        link.append(title, desc);
      }
      li.appendChild(link);
    } else {
      li.append(title, desc);
    }
    list.appendChild(li);
  });
}

function renderContent() {
  const lang = currentLang;

  const alphabetList = document.getElementById("alphabet-list");
  alphabetList.innerHTML = "";
  lessonsData.alphabet.forEach((item) => {
    const tile = document.createElement("div");
    tile.className = "poster-tile";
    const letter = document.createElement("p");
    letter.className = "poster-letter";
    letter.textContent = item.letter;
    const name = document.createElement("p");
    name.className = "poster-name";
    name.textContent = item.name[lang];
    tile.append(letter, name);
    alphabetList.appendChild(tile);
  });

  // โปสเตอร์ฮารากะฮ์: สระสั้น / สระยาว / สัญลักษณ์อื่น ๆ + แถบตัวอย่าง
  const dSectionsEl = document.getElementById("diacritics-sections");
  dSectionsEl.innerHTML = "";
  lessonsData.diacritics.forEach((section) => {
    const secEl = document.createElement("div");
    secEl.className = "dposter-section";
    const titleEl = document.createElement("p");
    titleEl.className = "dposter-sec-title";
    const arTitle = document.createElement("span");
    arTitle.dir = "rtl";
    arTitle.lang = "ar";
    arTitle.textContent = section.title.ar;
    const thTitle = document.createElement("span");
    thTitle.textContent = section.title.th;
    titleEl.append(arTitle, thTitle);
    secEl.appendChild(titleEl);

    const itemsEl = document.createElement("div");
    itemsEl.className = section.layout === "rows" ? "dposter-rows" : "dposter-grid";
    section.items.forEach((item) => {
      const cell = document.createElement("div");
      cell.className = section.layout === "rows" ? "dposter-row" : "dposter-cell";
      const sym = document.createElement("p");
      sym.className = "dposter-sym";
      sym.dir = "rtl";
      sym.lang = "ar";
      // เครื่องหมายเดี่ยววางบนวงกลมจุด (◌) เพื่อให้เห็นรูปเครื่องหมายชัดเจน ส่วนตัวอักษรเต็มแสดงตามตัวจริง
      sym.textContent = /[\u0621-\u063A\u0641-\u064A]/.test(item.sym) ? item.sym : "\u25CC" + item.sym;
      const nameAr = document.createElement("p");
      nameAr.className = "dposter-name-ar";
      nameAr.dir = "rtl";
      nameAr.lang = "ar";
      nameAr.textContent = item.name.ar;
      const nameTh = document.createElement("p");
      nameTh.className = "dposter-name-th";
      nameTh.textContent = item.name.th;
      const note = document.createElement("p");
      note.className = "dposter-note";
      note.textContent = item.note;
      cell.append(sym, nameAr, nameTh, note);
      itemsEl.appendChild(cell);
    });
    secEl.appendChild(itemsEl);
    dSectionsEl.appendChild(secEl);
  });

  const dExamplesEl = document.getElementById("diacritics-examples");
  dExamplesEl.innerHTML = "";
  lessonsData.diacriticsExamples.forEach((example) => {
    const chip = document.createElement("div");
    chip.className = "dposter-chip";
    const ar = document.createElement("span");
    ar.dir = "rtl";
    ar.lang = "ar";
    ar.textContent = example.ar;
    const label = document.createElement("span");
    label.className = "dposter-chip-label";
    label.textContent = example.th;
    chip.append(ar, label);
    dExamplesEl.appendChild(chip);
  });

  fillRows("grammar-list", lessonsData.grammar);
  fillRows("reading-list", lessonsData.reading);
  fillRows("exercise-list", lessonsData.exercises);
  fillRows("hadith-quiz-list", lessonsData.hadithQuiz);

  const hadithCatList = document.getElementById("hadith-cat-list");
  hadithCatList.innerHTML = "";
  lessonsData.hadithCategories.forEach((category) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.className = "cat-row";
    link.href = "hadith.html?cat=" + category.cat;
    const title = document.createElement("h4");
    title.textContent = category.title[lang];
    const count = document.createElement("span");
    count.className = "cat-count";
    count.textContent = category.count[lang];
    link.append(title, count);
    li.appendChild(link);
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
  renderStudyItems();
  updateStudyFormMode();
  renderStreak(streakCount);
  renderProfilePage();
  if (guestMode) fillWelcome();
  if (currentUser) loadMembers();
  searchInput.placeholder = translations[lang].searchPlaceholder;
  renderSearch(searchInput.value);
  if (openFeature) renderDrawer(openFeature);
  // บันทึกภาษาลงบัญชีผู้ใช้ (ถ้าล็อกอินอยู่)
  if (currentUser) saveSetting("lang", lang);
  if (document.getElementById("panel-settings").classList.contains("active")) initSettingsPage();
}

function goToLoginPage() {
  window.location.replace("index.html?mode=login");
}

function fillWelcome() {
  if (!currentUser) {
    if (!guestMode) return;
    const name = translations[currentLang].guestName;
    document.getElementById("welcome-name").textContent = name;
    [document.getElementById("welcome-avatar"), document.getElementById("topbar-avatar")].forEach((el) => {
      el.style.backgroundImage = "";
      el.textContent = name.trim().charAt(0).toUpperCase();
    });
    const logoutButton = document.getElementById("logout-button");
    logoutButton.dataset.i18n = "guestAuth";
    logoutButton.textContent = translations[currentLang].guestAuth;
    updateDate();
    return;
  }
  const logoutButton = document.getElementById("logout-button");
  logoutButton.dataset.i18n = "logoutButton";
  logoutButton.textContent = translations[currentLang].logoutButton;
  document.getElementById("welcome-name").textContent = currentUser.fullname;
  applyAvatarPhoto(document.getElementById("welcome-avatar"));
  applyAvatarPhoto(document.getElementById("topbar-avatar"));
  updateDate();
}

async function loadUser() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    if (sessionStorage.getItem(GUEST_KEY) === "1") {
      guestMode = true;
      fillWelcome();
      return;
    }
    goToLoginPage();
    return;
  }
  try {
    const response = await fetch("/api/me", { headers: { Authorization: "Bearer " + token } });
    if (!response.ok) {
      localStorage.removeItem(TOKEN_KEY);
      if (sessionStorage.getItem(GUEST_KEY) === "1") {
        guestMode = true;
        fillWelcome();
        return;
      }
      goToLoginPage();
      return;
    }
    const data = await response.json();
    currentUser = data.user;
    // ใช้ค่าที่ผู้ใช้ตั้งไว้ในบัญชี: ธีม / สี / ขนาดอักษร / ภาษา
    applyAccountAppearance();
    if (currentUser.settings && currentUser.settings.lang && currentUser.settings.lang !== currentLang) {
      setLang(currentUser.settings.lang);
    }
    fillWelcome();
    renderProfilePage();
    renderUserMenu();
    loadStats();
    const notifData = await fetchNotifications();
    if (notifData) updateNotifBadge(notifData.count);
    streakCount = updateStreak();
    renderStreak(streakCount);
  } catch {}
}

const followSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/></svg>';
const checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
const heartSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/></svg>';
const heartFillSvg = '<svg viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/></svg>';

async function toggleSocial(kind, userId, active) {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;
  const method = active ? "DELETE" : "POST";
  await fetch("/api/" + kind + "/" + userId, { method, headers: { Authorization: "Bearer " + token } }).catch(() => {});
  await loadStats();
  await loadMembers();
}

async function loadMembers() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) return;
  try {
    const response = await fetch("/api/members", { headers: { Authorization: "Bearer " + token } });
    if (!response.ok) return;
    const items = await response.json();
    const lang = currentLang;
    membersList.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "member-name";
      name.textContent = item.fullname;
      const email = document.createElement("span");
      email.className = "member-email";
      email.textContent = item.email || (item.username ? "@" + item.username : "");
      li.append(name, email);
      if (currentUser && item.id !== currentUser.id) {
        const actions = document.createElement("div");
        actions.className = "member-actions";
        const followButton = document.createElement("button");
        followButton.type = "button";
        followButton.className = "member-btn" + (item.followed ? " following" : "");
        followButton.innerHTML =
          (item.followed ? checkSvg : followSvg) +
          "<span>" + (item.followed ? translations[lang].followingBtn : translations[lang].followBtn) + "</span>";
        followButton.addEventListener("click", () => toggleSocial("follow", item.id, item.followed));
        const likeButton = document.createElement("button");
        likeButton.type = "button";
        likeButton.className = "member-btn" + (item.liked ? " liked" : "");
        likeButton.innerHTML =
          (item.liked ? heartFillSvg : heartSvg) +
          "<span>" + (item.liked ? translations[lang].likedBtn : translations[lang].likeBtn) + "</span>";
        likeButton.addEventListener("click", () => toggleSocial("like", item.id, item.liked));
        actions.append(followButton, likeButton);
        li.appendChild(actions);
      }
      membersList.appendChild(li);
    });
  } catch {}
}

async function doLogout() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    await fetch("/api/logout", { method: "POST", headers: { Authorization: "Bearer " + token } }).catch(() => {});
  }
  localStorage.removeItem(TOKEN_KEY);
  goToLoginPage();
}

document.querySelectorAll(".logout-button").forEach((button) => {
  button.addEventListener("click", doLogout);
});

document.getElementById("menu-logout").addEventListener("click", doLogout);

document.querySelectorAll(".lang-switch button").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

// ===== คลังคำศัพท์และหะดีษของฉัน: เพิ่ม/แก้ไข/ลบ ผ่าน /api/items =====
const STUDY_API = "/api/items";
const studyForm = document.getElementById("study-form");
const studyType = document.getElementById("study-type");
const studyArabicInput = document.getElementById("study-arabic");
const studyTranslationInput = document.getElementById("study-translation");
const studyNoteInput = document.getElementById("study-note");
const studySaveButton = document.getElementById("study-save-button");
const studyCancelButton = document.getElementById("study-cancel-button");
const studyList = document.getElementById("study-list");
const studyMessage = document.getElementById("study-message");

let studyItems = [];
let editingStudyId = null;

function clearStudyMessage() {
  studyMessage.classList.remove("show", "error");
}

function showStudyMessage(text, isError) {
  studyMessage.textContent = text;
  studyMessage.classList.toggle("error", isError);
  studyMessage.classList.add("show");
}

function setStudyError(fieldId, message) {
  const field = document.getElementById(fieldId);
  field.classList.add("invalid");
  field.querySelector(".error").textContent = message;
}

function clearStudyError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
}

function clearStudyErrors() {
  clearStudyError("field-study-arabic");
  clearStudyError("field-study-translation");
}

function updateStudyFormMode() {
  const editing = editingStudyId !== null;
  const t = translations[currentLang];
  studySaveButton.textContent = editing ? t.studyUpdate : t.studyAdd;
  studyCancelButton.classList.toggle("hidden", !editing);
}

function renderStudyItems() {
  const t = translations[currentLang];
  studyList.textContent = "";
  if (studyItems.length === 0) {
    const li = document.createElement("li");
    li.className = "study-empty";
    li.textContent = t.studyEmpty;
    studyList.appendChild(li);
    return;
  }
  for (const item of studyItems) {
    const li = document.createElement("li");
    li.className = "study-item";

    const header = document.createElement("div");
    header.className = "study-item-header";

    const typeTag = document.createElement("span");
    typeTag.className = "study-tag " + (item.type === "hadith" ? "tag-hadith" : "tag-vocab");
    typeTag.textContent = item.type === "hadith" ? t.typeHadith : t.typeVocab;

    const actions = document.createElement("span");
    actions.className = "study-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "study-mini-button";
    editButton.textContent = t.editButton;
    editButton.addEventListener("click", () => startEditStudyItem(item.id));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "study-mini-button danger";
    deleteButton.textContent = t.deleteButton;
    deleteButton.addEventListener("click", () => deleteStudyItem(item.id));

    actions.append(editButton, deleteButton);
    header.append(typeTag, actions);

    const arabic = document.createElement("span");
    arabic.className = "study-arabic";
    arabic.dir = "rtl";
    arabic.lang = "ar";
    arabic.textContent = item.arabic;

    const translation = document.createElement("div");
    translation.className = "study-translation";
    translation.textContent = item.translation;

    li.append(header, arabic, translation);

    if (item.note) {
      const note = document.createElement("div");
      note.className = "study-note";
      note.textContent = item.note;
      li.appendChild(note);
    }
    studyList.appendChild(li);
  }
}

async function loadStudyItems() {
  const token = localStorage.getItem(TOKEN_KEY);
  if (!token) {
    studyItems = [];
    renderStudyItems();
    return;
  }
  try {
    const response = await fetch(STUDY_API, { headers: authHeaders() });
    if (!response.ok) throw new Error();
    const data = await response.json();
    studyItems = Array.isArray(data) ? data : [];
  } catch {
    studyItems = [];
  }
  renderStudyItems();
}

function startEditStudyItem(id) {
  const item = studyItems.find((row) => row.id === id);
  if (!item) return;
  editingStudyId = id;
  studyType.value = item.type === "hadith" ? "hadith" : "vocabulary";
  studyArabicInput.value = item.arabic;
  studyTranslationInput.value = item.translation;
  studyNoteInput.value = item.note || "";
  clearStudyErrors();
  clearStudyMessage();
  updateStudyFormMode();
  studyArabicInput.focus();
}

function resetStudyForm() {
  editingStudyId = null;
  studyForm.reset();
  clearStudyErrors();
  updateStudyFormMode();
}

async function deleteStudyItem(id) {
  const item = studyItems.find((row) => row.id === id);
  if (!item) return;
  const t = translations[currentLang];
  if (!confirm(t.confirmDelete + "\n\n" + item.arabic + "\n" + item.translation)) return;
  try {
    const response = await fetch(STUDY_API + "/" + id, { method: "DELETE", headers: authHeaders() });
    if (!response.ok) throw new Error();
    if (editingStudyId === id) resetStudyForm();
    await loadStudyItems();
    showStudyMessage(t.studySaved, false);
  } catch {
    showStudyMessage(t.errStudyGeneric, true);
  }
}

studyForm.addEventListener("click", (event) => {
  if (window.alfarisLoggedIn()) return;
  event.preventDefault();
  window.showSignupRequired();
}, true);

studyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!window.alfarisLoggedIn()) {
    window.showSignupRequired();
    return;
  }
  const t = translations[currentLang];
  clearStudyErrors();
  clearStudyMessage();

  const type = studyType.value === "hadith" ? "hadith" : "vocabulary";
  const arabic = studyArabicInput.value.trim();
  const translation = studyTranslationInput.value.trim();
  const note = studyNoteInput.value.trim();

  if (arabic === "") setStudyError("field-study-arabic", t.errArabicRequired);
  if (translation === "") setStudyError("field-study-translation", t.errTranslationRequired);
  if (arabic === "" || translation === "") return;

  const editing = editingStudyId !== null;
  studySaveButton.disabled = true;
  try {
    const response = await fetch(editing ? STUDY_API + "/" + editingStudyId : STUDY_API, {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json", ...authHeaders() },
      body: JSON.stringify({ type, arabic, translation, note }),
    });
    if (!response.ok) throw new Error();
    resetStudyForm();
    await loadStudyItems();
    showStudyMessage(t.studySaved, false);
  } catch {
    showStudyMessage(t.errStudyGeneric, true);
  } finally {
    studySaveButton.disabled = false;
    updateStudyFormMode();
  }
});

studyArabicInput.addEventListener("input", () => clearStudyError("field-study-arabic"));
studyTranslationInput.addEventListener("input", () => clearStudyError("field-study-translation"));
studyCancelButton.addEventListener("click", () => {
  resetStudyForm();
  clearStudyMessage();
});

loadStudyItems();

setLang(currentLang);
loadUser().then(loadMembers);

// เปิดหน้าแรกพร้อมแท็บที่กำหนด เช่น home.html?tab=arabic (ลิงก์กลับจากหน้าคลังคำศัพท์)
const urlTab = new URLSearchParams(window.location.search).get("tab");
if (urlTab && document.getElementById("panel-" + urlTab)) setTab(urlTab, null);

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

// ===== พรีวิวคำศัพท์ 4 คำแรกบนหน้าแรก (ชุดเต็ม 180 คำอยู่ที่หน้า vocab.html) =====
function renderVocabPreview(categories) {
  const wrap = document.getElementById("vocab-preview");
  if (!wrap) return;
  const words = ((categories || [])[0] || { words: [] }).words.slice(0, 4);
  wrap.innerHTML = "";
  words.forEach((word) => {
    const card = document.createElement("div");
    card.className = "content-card vocab-card";
    const ar = document.createElement("p");
    ar.className = "vocab-ar";
    ar.textContent = word.ar;
    const meaning = document.createElement("p");
    meaning.className = "vocab-meaning";
    meaning.textContent = word.th;
    card.append(ar, meaning);
    wrap.appendChild(card);
  });
}

// ===== โหลดรายการเนื้อหาทั้งหมดจาก /api/items?view=site (บทเรียน / แบบฝึก / คำศัพท์) =====
async function loadItems() {
  let vocabCategories = [];
  try {
    const response = await fetch("/api/items?view=site");
    if (!response.ok) throw new Error();
    const data = await response.json();
    lessonsData = data.lessons || lessonsData;
    vocabCategories = data.vocabCategories || [];
    const home = data.home || {};
    dailyAyah = home.dailyAyah || [];
    dailyHadith = home.dailyHadith || [];
    dailyWord = home.dailyWord || [];
    recommendedData = home.recommended || [];
    if (home.progress) progressData = home.progress;
    if (home.features) featureData = home.features;
  } catch {
    // โหลดไม่ได้ ปล่อยรายการว่างไว้
  }
  buildSearchIndex();
  renderDaily();
  renderRecommended();
  renderProgress();
  document.querySelectorAll(".feature-tile").forEach((tile) => {
    const count = tile.querySelector(".feature-count");
    if (count) count.textContent = (featureData[tile.dataset.feature] || []).length;
  });
  renderContent();
  renderSearch(searchInput.value);
  renderVocabPreview(vocabCategories);
  if (openFeature) renderDrawer(openFeature);
}

loadItems();
