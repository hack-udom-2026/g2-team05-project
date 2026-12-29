// ระบบภาษาของหน้ามินิเกม: อ่านภาษาที่เลือกจากหน้าหลัก (alfaris_lang)
(function () {
  const TEXT = {
    en: {
      backArabic: "Back to Arabic learning",
      backHadith: "Back to Hadith library",
      backVocab: "Back to Vocabulary library",
      setupQuizTag: "QUIZ SETUP",
      setupPracticeTag: "PRACTICE SETUP",
      chooseCategory: "CHOOSE CATEGORY",
      chooseCount: "CHOOSE NUMBER OF QUESTIONS",
      chooseLevel: "CHOOSE LEVEL",
      easyHadith: "Easy (translation shows title)",
      hardHadith: "Hard (no title)",
      easyVocab: "Easy (translation shows category)",
      hardVocab: "Hard (no category)",
      count5: "5 questions",
      count10: "10 questions",
      count20: "20 questions",
      all: "All",
      allInCategory: "All in category",
      allCount: "All ({n})",
      categoryChip: "Category {id} ({n})",
      startQuiz: "Start quiz",
      startPractice: "Start practice",
      score: "Score",
      pairs: "Pairs",
      seconds: "{n}s",
      questionProgress: "Question {i}/{n}",
      nextQuestion: "Next question",
      seeResult: "See result",
      bestScore: "Your best score:",
      quizDoneTag: "QUIZ FINISHED",
      roundDoneTag: "ROUND FINISHED",
      wrongListHadith: "INCORRECT HADITH",
      wrongListQuestion: "INCORRECT ANSWERS",
      wrongListVocab: "INCORRECT WORDS",
      practiceWrong: "Practice wrong ones",
      practiceWrongVocab: "Practice wrong words",
      retry: "Play again",
      nextRound: "Next round",
      changeCount: "Change number of questions",
      changeCatCount: "Change category / count",
      changeCatLevel: "Change category / level",
      noWrong: "No wrong answers",
      noWrongHadith: "No incorrect hadith matches",
      noWrongVocab: "No incorrect word matches",
      resultPerfect: "Excellent! Everything is correct",
      resultScore: "Correct {score} of {total} questions",
      resultMeta: "Score {score}/{total} · {pct}%",
      practiceRoundSuffix: " · Practice round",
      matchPerfect: "Excellent! All pairs matched with no mistakes",
      matchComplete: "Matched all {n} pairs",
      matchMeta: "Score {score} · Mistakes {wrong} · Time {sec} seconds",
      answerCorrect: "Correct! ",
      answerWrong: "Not yet — ",
      alAnswer: "The answer is {answer} = {meaning} (definite)",
      alRuleSun: "{letter} is a sun letter (حرف شمسي) → ل is not pronounced and {letter} takes shadda: {answer}",
      alRuleMoon: "{letter} is a moon letter (حرف قمري) → ل is pronounced clearly: {answer}",
      alSentence: "Sentence: {answer} {predicate} — {meaning}",
      answerIs: "the answer is {answer}",
      sourceDetail: "Source: {source} · Hadith {no} · Grade: {grade}",
      missingWord: "Missing word: {pair}",
      sourceAsk: "WHO RECORDED THIS HADITH?",
      alAsk: "ADD ال TO THE NOUN",
      wordAsk: "WHAT IS THE MISSING WORD?",
      alHint: "Add ال to make the noun definite (the) — choose the correctly written and pronounced option from the 4 choices. +1 point per correct answer.",
      sourceHint: "Read the Arabic text and Thai translation, then guess who recorded this hadith — 4 choices, +1 point per correct answer.",
      wordHint: "One word is missing from both the Arabic text and Thai translation — choose the missing word from 4 choices. +1 point per correct answer.",
      matchHadithHint: "Thai translation is on the left, Arabic text on the right — tap a card on one side, then tap the other side to match. Correct +10, wrong -2.",
      matchVocabHint: "Thai translation is on the left, Arabic word on the right — tap a card on one side, then tap the other side to match. Correct +10, wrong -2.",
      noDataAl: "No quiz data yet — please check the Arabic page first.",
      noDataSource: "No hadith data in the library yet — please check the Hadith library first.",
      noDataWord: "No quiz data yet — please check the Hadith library first.",
      noDataGame: "No hadith data in the library yet — please check the Hadith library first.",
      noDataVocabGame: "No vocabulary data in the library yet — please check the Vocabulary library first.",
      categoryPrefix: "Category: {name}",
      hadithCat1: "Intention, Faith & Fundamentals",
      hadithCat2: "Manners, Ethics & Character",
      hadithCat3: "Family, Parents & Relatives",
      hadithCat4: "Society, Neighbors & Coexistence",
      hadithCat5: "Work, Trade & Wealth",
      vocabCat1: "Greetings & Expressions",
      vocabCat2: "Family",
      vocabCat3: "Numbers (1-20)",
      vocabCat4: "Colors",
      vocabCat5: "Animals",
      vocabCat6: "Food & Drink",
      vocabCat7: "Body Parts",
      vocabCat8: "School",
      vocabCat9: "Places",
      and: " and ",
      wrongHadithLine: "Hadith {no} — {title} ({source})",
      wrongWordLine: "Hadith {no} — {ar} ({th}) · {source}",
      timeZero: "0s",
      combo: "COMBO x{n}!",
    },
    th: {
      backArabic: "กลับหน้าภาษาอาหรับ",
      backHadith: "กลับคลังฮะดีษ",
      backVocab: "กลับคลังคำศัพท์",
      setupQuizTag: "ตั้งค่าแบบทดสอบ",
      setupPracticeTag: "ตั้งค่าแบบฝึก",
      chooseCategory: "เลือกหมวด",
      chooseCount: "เลือกจำนวนข้อ",
      chooseLevel: "เลือกระดับ",
      easyHadith: "ง่าย (การ์ดคำแปลมีชื่อเรื่อง)",
      hardHadith: "ยาก (ไม่มีชื่อเรื่อง)",
      easyVocab: "ง่าย (การ์ดคำแปลมีชื่อหมวด)",
      hardVocab: "ยาก (ไม่มีชื่อหมวด)",
      count5: "5 ข้อ",
      count10: "10 ข้อ",
      count20: "20 ข้อ",
      all: "ทั้งหมด",
      allInCategory: "ทั้งหมดในหมวด",
      allCount: "ทั้งหมด ({n})",
      categoryChip: "หมวด {id} ({n})",
      startQuiz: "เริ่มแบบทดสอบ",
      startPractice: "เริ่มแบบฝึก",
      score: "คะแนน",
      pairs: "คู่",
      seconds: "{n} วิ",
      questionProgress: "ข้อ {i}/{n}",
      nextQuestion: "ข้อต่อไป",
      seeResult: "ดูผลคะแนน",
      bestScore: "คะแนนสูงสุดของคุณ:",
      quizDoneTag: "จบแบบทดสอบ",
      roundDoneTag: "จบรอบ",
      wrongListHadith: "รายการฮะดีษที่จับผิด",
      wrongListQuestion: "รายการข้อที่ตอบผิด",
      wrongListVocab: "รายการคำที่จับผิด",
      practiceWrong: "ฝึกเฉพาะข้อที่ผิด",
      practiceWrongVocab: "ฝึกเฉพาะคำที่ผิด",
      retry: "เล่นอีกครั้ง",
      nextRound: "เล่นรอบต่อไป",
      changeCount: "เปลี่ยนจำนวนข้อ",
      changeCatCount: "เปลี่ยนหมวด/จำนวนข้อ",
      changeCatLevel: "เปลี่ยนหมวด/ระดับ",
      noWrong: "ไม่มีข้อที่ตอบผิด",
      noWrongHadith: "ไม่มีฮะดีษที่จับผิด",
      noWrongVocab: "ไม่มีคำที่จับผิด",
      resultPerfect: "ยอดเยี่ยม! ตอบถูกทุกข้อ",
      resultScore: "ตอบถูก {score} จาก {total} ข้อ",
      resultMeta: "คะแนน {score}/{total} · {pct}%",
      practiceRoundSuffix: " · รอบฝึกเฉพาะข้อที่ผิด",
      matchPerfect: "ยอดเยี่ยม! จับคู่ถูกทั้งหมดไม่มีผิด",
      matchComplete: "จับคู่ครบทั้ง {n} คู่",
      matchMeta: "คะแนน {score} · จับผิด {wrong} ครั้ง · เวลา {sec} วินาที",
      answerCorrect: "ถูกต้อง! ",
      answerWrong: "ยังไม่ถูก — ",
      alAnswer: "คำตอบคือ {answer} = {meaning} (ชี้เฉพาะ)",
      alRuleSun: "{letter} เป็นอักษรสุริยคติ (حرف شمسي) → ล ไม่ออกเสียง และ {letter} รับชัดดะฮ์: {answer}",
      alRuleMoon: "{letter} เป็นอักษรจันทรคติ (حرف قمري) → อ่าน ลْ ชัดเจน: {answer}",
      alSentence: "ประโยค: {answer} {predicate} — {meaning}",
      answerIs: "คำตอบคือ {answer}",
      sourceDetail: "ที่มา: {source} · ฮะดีษที่ {no} · ระดับ: {grade}",
      missingWord: "คำที่หายไปคือ {pair}",
      sourceAsk: "ฮะดีษนี้บันทึกโดยใคร?",
      alAsk: "เติม ال หน้าคำนาม",
      wordAsk: "คำที่หายไปคือคำใด?",
      alHint: "เติม ال หน้าคำนามให้เป็นคำนามชี้เฉพาะ (the) — เลือกคำที่เขียนและอ่านถูกต้องจาก 4 ตัวเลือก ตอบถูกได้ 1 คะแนน",
      sourceHint: "อ่านตัวบทอาหรับและคำแปล แล้วทายว่าฮะดีษนี้บันทึกโดยใคร — มี 4 ตัวเลือก ตอบถูกได้ 1 คะแนน",
      wordHint: "ฮะดีษหนึ่งบทจะมีคำหายไปหนึ่งคำ ทั้งในตัวบทอาหรับและคำแปลไทย — เลือกคำที่หายไปจาก 4 ตัวเลือก ตอบถูกได้ 1 คะแนน",
      matchHadithHint: "คำแปลไทยอยู่ฝั่งซ้าย ตัวบทอาหรับอยู่ฝั่งขวา — แตะการ์ดหนึ่งฝั่ง แล้วแตะอีกฝั่งเพื่อจับคู่ ถูก +10 ผิด -2",
      matchVocabHint: "คำแปลไทยอยู่ฝั่งซ้าย คำอาหรับอยู่ฝั่งขวา — แตะการ์ดหนึ่งฝั่ง แล้วแตะอีกฝั่งเพื่อจับคู่ ถูก +10 ผิด -2",
      noDataAl: "ยังไม่มีข้อมูลโจทย์ในหน้าเว็บ กลับไปดูที่หน้าภาษาอาหรับก่อน",
      noDataSource: "ยังไม่มีข้อมูลฮะดีษในคลัง กลับไปดูที่หน้าคลังฮะดีษก่อน",
      noDataWord: "ยังไม่มีข้อมูลคำหรับแบบทดสอบ กลับไปดูที่หน้าคลังฮะดีษก่อน",
      noDataGame: "ยังไม่มีข้อมูลฮะดีษในคลัง กลับไปดูที่หน้าคลังฮะดีษก่อน",
      noDataVocabGame: "ยังไม่มีข้อมูลคำศัพท์ในคลัง กลับไปดูที่หน้าคลังคำศัพท์ก่อน",
      categoryPrefix: "หมวด: {name}",
      hadithCat1: "เจตนา ความศรัทธา และหลักการพื้นฐาน",
      hadithCat2: "มารยาท จริยธรรม และการขัดเกลาจิตใจ",
      hadithCat3: "ครอบครัว บิดามารดา คู่ครอง และเครือญาติ",
      hadithCat4: "สังคม เพื่อนบ้าน และการอยู่ร่วมกัน",
      hadithCat5: "การงาน การค้าขาย และทรัพย์สิน",
      vocabCat1: "คำทักทายและสำนวนทั่วไป",
      vocabCat2: "ครอบครัว",
      vocabCat3: "ตัวเลข (1-20)",
      vocabCat4: "สี",
      vocabCat5: "สัตว์",
      vocabCat6: "อาหารและเครื่องดื่ม",
      vocabCat7: "ร่างกายและอวัยวะ",
      vocabCat8: "โรงเรียน",
      vocabCat9: "สถานที่",
      and: " และ ",
      wrongHadithLine: "ฮะดีษที่ {no} — {title} ({source})",
      wrongWordLine: "ฮะดีษที่ {no} — {ar} ({th}) · {source}",
      timeZero: "0 วิ",
      combo: "ตอบถูกติดกัน x{n}!",
    },
    ar: {
      backArabic: "العودة إلى تعلّم العربية",
      backHadith: "العودة إلى مكتبة الحديث",
      backVocab: "العودة إلى مكتبة المفردات",
      setupQuizTag: "إعداد الاختبار",
      setupPracticeTag: "إعداد التدريب",
      chooseCategory: "اختر الفئة",
      chooseCount: "اختر عدد الأسئلة",
      chooseLevel: "اختر المستوى",
      easyHadith: "سهل (الترجمة تعرض العنوان)",
      hardHadith: "صعب (بدون عنوان)",
      easyVocab: "سهل (الترجمة تعرض الفئة)",
      hardVocab: "صعب (بدون فئة)",
      count5: "5 أسئلة",
      count10: "10 أسئلة",
      count20: "20 سؤالًا",
      all: "الكل",
      allInCategory: "كل ما في الفئة",
      allCount: "الكل ({n})",
      categoryChip: "الفئة {id} ({n})",
      startQuiz: "ابدأ الاختبار",
      startPractice: "ابدأ التدريب",
      score: "النتيجة",
      pairs: "الأزواج",
      seconds: "{n} ث",
      questionProgress: "سؤال {i}/{n}",
      nextQuestion: "السؤال التالي",
      seeResult: "عرض النتيجة",
      bestScore: "أفضل نتيجة لك:",
      quizDoneTag: "انتهى الاختبار",
      roundDoneTag: "انتهت الجولة",
      wrongListHadith: "الأحاديث الخاطئة",
      wrongListQuestion: "الإجابات الخاطئة",
      wrongListVocab: "الكلمات الخاطئة",
      practiceWrong: "تدرب على الأخطاء",
      practiceWrongVocab: "تدرب على الكلمات الخاطئة",
      retry: "العب مرة أخرى",
      nextRound: "الجولة التالية",
      changeCount: "تغيير عدد الأسئلة",
      changeCatCount: "تغيير الفئة / العدد",
      changeCatLevel: "تغيير الفئة / المستوى",
      noWrong: "لا توجد إجابات خاطئة",
      noWrongHadith: "لا توجد أحاديث خاطئة",
      noWrongVocab: "لا توجد كلمات خاطئة",
      resultPerfect: "ممتاز! كل الإجابات صحيحة",
      resultScore: "أجبت بشكل صحيح {score} من {total}",
      resultMeta: "النتيجة {score}/{total} · {pct}%",
      practiceRoundSuffix: " · جولة تدريب",
      matchPerfect: "ممتاز! جميع الأزواج صحيحة بدون أخطاء",
      matchComplete: "أكملت جميع الأزواج ({n})",
      matchMeta: "النتيجة {score} · الأخطاء {wrong} · الوقت {sec} ثانية",
      answerCorrect: "صحيح! ",
      answerWrong: "غير صحيح — ",
      alAnswer: "الإجابة هي {answer} = {meaning} (معرفة)",
      alRuleSun: "{letter} حرف شمسي → لا تُلفظ ل وتتشدّد {letter}: {answer}",
      alRuleMoon: "{letter} حرف قمري → تُلفظ ل بوضوح: {answer}",
      alSentence: "الجملة: {answer} {predicate} — {meaning}",
      answerIs: "الإجابة هي {answer}",
      sourceDetail: "المصدر: {source} · الحديث {no} · الدرجة: {grade}",
      missingWord: "الكلمة المفقودة: {pair}",
      sourceAsk: "من روى هذا الحديث؟",
      alAsk: "أضف ال إلى الاسم",
      wordAsk: "ما هي الكلمة المفقودة؟",
      alHint: "أضف ال إلى الاسم ليكون معرفة — اختر الكتابة والنطق الصحيحين من 4 خيارات. نقطة واحدة لكل إجابة صحيحة.",
      sourceHint: "اقرأ النص العربي والترجمة التايلاندية ثم خمّن من روى هذا الحديث — 4 خيارات، نقطة واحدة لكل إجابة صحيحة.",
      wordHint: "كلمة واحدة مفقودة من النص العربي والترجمة التايلاندية — اختر الكلمة المفقودة من 4 خيارات. نقطة واحدة لكل إجابة صحيحة.",
      matchHadithHint: "الترجمة التايلاندية على اليسار والنص العربي على اليمين — اضغط بطاقة من جانب ثم بطاقة من الجانب الآخر للمطابقة. صحيح +10، خطأ -2.",
      matchVocabHint: "الترجمة التايلاندية على اليسار والكلمة العربية على اليمين — اضغط بطاقة من جانب ثم بطاقة من الجانب الآخر للمطابقة. صحيح +10، خطأ -2.",
      noDataAl: "لا توجد بيانات أسئلة بعد — عد إلى صفحة العربية أولًا.",
      noDataSource: "لا توجد بيانات أحاديث في المكتبة بعد — عد إلى مكتبة الحديث أولًا.",
      noDataWord: "لا توجد بيانات أسئلة بعد — عد إلى مكتبة الحديث أولًا.",
      noDataGame: "لا توجد بيانات أحاديث في المكتبة بعد — عد إلى مكتبة الحديث أولًا.",
      noDataVocabGame: "لا توجد بيانات مفردات في المكتبة بعد — عد إلى مكتبة المفردات أولًا.",
      categoryPrefix: "الفئة: {name}",
      hadithCat1: "النية والإيمان والأساسيات",
      hadithCat2: "الآداب والأخلاق وتهذيب النفس",
      hadithCat3: "الأسرة والوالدان والأقارب",
      hadithCat4: "المجتمع والجيران والتعايش",
      hadithCat5: "العمل والتجارة والمال",
      vocabCat1: "التحيات والتعبيرات",
      vocabCat2: "الأسرة",
      vocabCat3: "الأرقام (1-20)",
      vocabCat4: "الألوان",
      vocabCat5: "الحيوانات",
      vocabCat6: "الطعام والشراب",
      vocabCat7: "أعضاء الجسم",
      vocabCat8: "المدرسة",
      vocabCat9: "الأماكن",
      and: " و ",
      wrongHadithLine: "الحديث {no} — {title} ({source})",
      wrongWordLine: "الحديث {no} — {ar} ({th}) · {source}",
      timeZero: "0 ث",
      combo: "متتالية x{n}!",
    },
  };

  const lang = TEXT[localStorage.getItem("alfaris_lang")] ? localStorage.getItem("alfaris_lang") : "en";
  window.GAME_LANG = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  if (document.body) document.body.classList.toggle("lang-ar", lang === "ar");

  window.gtxt = function (key, vars) {
    let text = TEXT[lang][key];
    if (text === undefined) text = TEXT.en[key] !== undefined ? TEXT.en[key] : key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        text = text.replace(new RegExp("\\{" + name + "\\}", "g"), String(vars[name]));
      });
    }
    return text;
  };

  function apply() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = gtxt(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", gtxt(el.dataset.i18nAria));
    });
  }
  window.gcat = function (prefix, id, fallback) {
    const key = prefix + id;
    const value = TEXT[lang][key];
    return value !== undefined ? value : fallback || "";
  };

  window.gameCombo = function (streak) {
    if (streak < 3) return;
    const old = document.querySelector(".game-combo-effect");
    if (old) old.remove();
    const wrap = document.createElement("div");
    wrap.className = "game-combo-effect";
    const boltSvg = '<svg viewBox="0 0 120 600" preserveAspectRatio="none" aria-hidden="true"><path d="M74 0 L34 255 L72 255 L24 600 L100 214 L60 214 Z" fill="#f2fdff" stroke="#8ee8ff" stroke-width="5" stroke-linejoin="round"/></svg>';
    ["bolt-1", "bolt-2", "bolt-3"].forEach((cls) => {
      const bolt = document.createElement("div");
      bolt.className = "game-combo-lightning " + cls;
      bolt.innerHTML = boltSvg;
      wrap.appendChild(bolt);
    });
    const label = document.createElement("div");
    label.className = "game-combo-label";
    label.textContent = gtxt("combo", { n: streak });
    const aura = document.createElement("div");
    aura.className = "game-combo-aura";
    wrap.appendChild(aura);
    const ring1 = document.createElement("span");
    ring1.className = "game-combo-ring ring-one";
    const ring2 = document.createElement("span");
    ring2.className = "game-combo-ring ring-two";
    wrap.append(ring1, ring2, label);
    const colors = ["#2fb8a0", "#e2c186", "#9a7be0", "#f0a3c0", "#4aa3e0", "#ff7a59", "#7dffb2"];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement("span");
      p.className = "game-combo-particle" + (i % 3 === 0 ? " star" : "");
      const angle = (Math.PI * 2 * i) / 32 + Math.random() * 0.25;
      const dist = 90 + Math.random() * 170;
      p.style.setProperty("--dx", (Math.cos(angle) * dist).toFixed(1) + "px");
      p.style.setProperty("--dy", (Math.sin(angle) * dist).toFixed(1) + "px");
      p.style.setProperty("--c", colors[i % colors.length]);
      p.style.setProperty("--sz", (6 + Math.random() * 9).toFixed(1) + "px");
      p.style.animationDelay = (Math.random() * 0.14).toFixed(2) + "s";
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    document.body.classList.remove("combo-shake");
    void document.body.offsetWidth;
    document.body.classList.add("combo-shake");
    setTimeout(() => document.body.classList.remove("combo-shake"), 520);
    setTimeout(() => wrap.remove(), 1300);
  };

  window.gameApplyI18n = apply;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  else apply();
})();
