/* =========================================================
   Dr. Eman Nutri Clinic — Interactive "Eat Right" Game
   Mode 1: Smart Plate Builder (2 Scenarios)
   Mode 2: Fact or Diet Myth Quiz (6 Questions)
   ========================================================= */

(function () {
  const PLATE_SCENARIOS = [
    {
      id: "dinner",
      pill: { ar: "التحدي 1 من 2", en: "Challenge 1 of 2" },
      title: {
        ar: "جهّز وجبة عشاء ذكية تشبّعك قبل النوم بساعتين",
        en: "Build a Smart Dinner 2 Hours Before Bedtime"
      },
      hint: {
        ar: "اختر 4 عناصر من القائمة لتكوين طبق يحافظ على عضلاتك وصحة قلبك بدون سعرات فارغة.",
        en: "Pick 4 items to create a filling dinner that protects muscle and heart health without empty calories."
      },
      foods: [
        {
          id: "chicken",
          emoji: "🍗",
          name: { ar: "صدر دجاج مشوي", en: "Grilled Chicken Breast" },
          tag: { ar: "بروتين صافي", en: "Lean Protein" },
          good: true,
          satiety: 35,
          muscle: 40,
          heart: 25
        },
        {
          id: "salad",
          emoji: "🥗",
          name: { ar: "سلطة خضراء ملونة", en: "Colorful Green Salad" },
          tag: { ar: "ألياف وفيتامينات", en: "Fiber & Vitamins" },
          good: true,
          satiety: 30,
          muscle: 10,
          heart: 35
        },
        {
          id: "yogurt",
          emoji: "🥣",
          name: { ar: "زبادي يوناني / قريش", en: "Greek Yogurt / Cottage" },
          tag: { ar: "بروتين خفيف", en: "Light Protein" },
          good: true,
          satiety: 25,
          muscle: 35,
          heart: 20
        },
        {
          id: "olive",
          emoji: "🥑",
          name: { ar: "أفوكادو / زيت زيتون", en: "Avocado / Olive Oil" },
          tag: { ar: "دهون صحية للقلب", en: "Heart-Healthy Fat" },
          good: true,
          satiety: 20,
          muscle: 15,
          heart: 30
        },
        {
          id: "fries",
          emoji: "🍟",
          name: { ar: "بطاطس مقلية ومقرمشات", en: "Deep-Fried Fries" },
          tag: { ar: "سعرات ودهون متحولة", en: "Trans Fats & Heavy" },
          good: false,
          satiety: -10,
          muscle: 0,
          heart: -25
        },
        {
          id: "pastry",
          emoji: "🥐",
          name: { ar: "معجنات وحلويات مسائية", en: "Sugary Pastries" },
          tag: { ar: "ترفع السكر سريعاً", en: "Blood Sugar Spike" },
          good: false,
          satiety: -15,
          muscle: 0,
          heart: -20
        },
        {
          id: "soda",
          emoji: "🥤",
          name: { ar: "عصير محلى / صودا", en: "Sugary Drink / Soda" },
          tag: { ar: "سعرات بلا شبع", en: "Empty Liquid Calories" },
          good: false,
          satiety: -15,
          muscle: 0,
          heart: -20
        },
        {
          id: "nuts",
          emoji: "🌰",
          name: { ar: "حفنة مكسرات نيئة", en: "Raw Nuts (Portion)" },
          tag: { ar: "أوميجا ومعادن", en: "Healthy Minerals" },
          good: true,
          satiety: 20,
          muscle: 15,
          heart: 25
        }
      ]
    },
    {
      id: "workday",
      pill: { ar: "التحدي 2 من 2", en: "Challenge 2 of 2" },
      title: {
        ar: "ركّب وجبة يوم شغل مزدحم تمنع الجوع المفاجئ",
        en: "Build a Busy Workday Meal to Prevent Cravings"
      },
      hint: {
        ar: "اختر 4 أطعمة متوازنة تحافظ على تركيزك وطاقتك من غير لخبطة الأكل العاطفي.",
        en: "Choose 4 balanced items that fuel focus and energy without triggering afternoon crashes."
      },
      foods: [
        {
          id: "salmon",
          emoji: "🐟",
          name: { ar: "سمك مشوي / تونة", en: "Grilled Fish / Tuna" },
          tag: { ar: "بروتين + أوميجا 3", en: "Protein + Omega-3" },
          good: true,
          satiety: 35,
          muscle: 35,
          heart: 40
        },
        {
          id: "oats",
          emoji: "🌾",
          name: { ar: "شوفان / خبز حبوب كاملة", en: "Oats / Whole Grain" },
          tag: { ar: "كربوهيدرات معقدة", en: "Complex Carbs" },
          good: true,
          satiety: 30,
          muscle: 15,
          heart: 25
        },
        {
          id: "veggies",
          emoji: "🥦",
          name: { ar: "خضار سوتيه ملون", en: "Steamed Veggies" },
          tag: { ar: "شبع وألياف عالية", en: "High Fiber & Volume" },
          good: true,
          satiety: 25,
          muscle: 10,
          heart: 30
        },
        {
          id: "eggs",
          emoji: "🥚",
          name: { ar: "بيض مسلوق", en: "Boiled Eggs" },
          tag: { ar: "بروتين متكامل", en: "Complete Protein" },
          good: true,
          satiety: 25,
          muscle: 35,
          heart: 15
        },
        {
          id: "donut",
          emoji: "🍩",
          name: { ar: "دونات مع القهوة", en: "Sugary Donut" },
          tag: { ar: "جوع بعد ساعة!", en: "Crash in 1 Hour!" },
          good: false,
          satiety: -15,
          muscle: 0,
          heart: -25
        },
        {
          id: "burger",
          emoji: "🍔",
          name: { ar: "وجبة سريعة دسمة", en: "Heavy Fast-Food Burger" },
          tag: { ar: "خمول ودهون مشبعة", en: "Fatigue & Saturated Fat" },
          good: false,
          satiety: 5,
          muscle: 5,
          heart: -30
        },
        {
          id: "chips",
          emoji: "🥨",
          name: { ar: "سناكس مقرمشة مالحة", en: "Salty Packaged Chips" },
          tag: { ar: "صوديوم عالي", en: "High Sodium" },
          good: false,
          satiety: -10,
          muscle: 0,
          heart: -20
        },
        {
          id: "berries",
          emoji: "🫐",
          name: { ar: "توت / تفاحة طازجة", en: "Fresh Apple / Berries" },
          tag: { ar: "مضادات أكسدة", en: "Antioxidants" },
          good: true,
          satiety: 20,
          muscle: 5,
          heart: 25
        }
      ]
    }
  ];

  const QUIZ_QUESTIONS = [
    {
      topic: { ar: "حكايات الميزان", en: "Scale Myths" },
      q: {
        ar: "نزول 20 كيلو في شهر واحد بأنظمة قاسية دليل إن الدكتور شاطر وإن النتيجة هتستمر.",
        en: "Losing 20 kg in a single month on a crash diet proves the plan is great and sustainable."
      },
      isFact: false,
      exp: {
        ar: "خرافة! النزول القاسي بيفقدك عضلات ومياه وبيسبب تساقط الشعر والجوع، وغالباً الوزن بيرجع أزيد بعد شهر. الشطارة هي خسارة الدهون والحفاظ على العضلات.",
        en: "Myth! Crash diets burn muscle and cause hair loss and rebound weight gain. Real success is steady fat loss while protecting muscle."
      }
    },
    {
      topic: { ar: "قواعد المساء", en: "Evening Rules" },
      q: {
        ar: "مش لازم تمنع الأكل تماماً بعد الساعة 8 بالليل علشان تخس.",
        en: "You don't have to ban all food after 8 PM in order to lose weight."
      },
      isFact: true,
      exp: {
        ar: "حقيقة! الأهم هو إجمالي سعراتك وجودة أكلك خلال اليوم، مع اختيار عشاء خفيف فيه بروتين وخضار قبل النوم بـ 2–3 ساعات.",
        en: "Fact! Total daily calories and meal quality matter far more than the clock—just aim for a light protein + veggie dinner 2–3 hours before sleep."
      }
    },
    {
      topic: { ar: "الحركة والهضم", en: "Movement" },
      q: {
        ar: "المشي الخفيف لمدة 10–15 دقيقة بعد العشاء بيساعد على تحسين سكر الدم بعد الأكل.",
        en: "A light 10–15 minute walk after dinner helps improve post-meal blood sugar."
      },
      isFact: true,
      exp: {
        ar: "حقيقة علمية! حركة بسيطة 10–15 دقيقة بعد الأكل بتساعد العضلات تستهلك الجلوكوز وتحسّن استجابة السكر.",
        en: "Scientific fact! Even a gentle 10–15 minute walk helps muscles absorb glucose and stabilizes post-meal blood sugar."
      }
    },
    {
      topic: { ar: "المتابعة والالتزام", en: "Follow-up Mindset" },
      q: {
        ar: "لو اتلخبطت في الدايت الأسبوع ده، الأفضل أستنى لما التزم 100% وبعدين أروح المتابعة.",
        en: "If I slipped off my meal plan this week, it's better to skip follow-up until I'm 100% back on track."
      },
      isFact: false,
      exp: {
        ar: "خرافة! إحنا في Dr. Eman Nutri Clinic موجودين علشان نساعدك وقت ما تتلخبط، مش بس وقت ما تكون ملتزم. هدفنا الاستمرارية مش المثالية.",
        en: "Myth! Our clinic is here to support you especially when you slip up—consistency beats perfection."
      }
    },
    {
      topic: { ar: "النوم والجوع", en: "Sleep & Hunger" },
      q: {
        ar: "قلة النوم (أقل من 7 ساعات) ممكن تزود إحساسك بالجوع ورغبتك في الأكلات عالية السعرات.",
        en: "Getting less than 7 hours of sleep can increase hunger and cravings for high-calorie foods."
      },
      isFact: true,
      exp: {
        ar: "حقيقة! النوم 7–9 ساعات يومياً والابتعاد عن الشاشات قبل النوم بيظبط هرمونات الشبع والجوع وبيساعدك تكمل رحلتك بسهولة.",
        en: "Fact! Getting 7–9 hours of quality sleep regulates appetite hormones and reduces late-night cravings."
      }
    },
    {
      topic: { ar: "شرب المياه", en: "Hydration" },
      q: {
        ar: "الأفضل شرب كمية مياه كبيرة جداً قبل النوم مباشرة علشان تحرق دهون أثناء النوم.",
        en: "It's best to drink huge amounts of water right before bed to burn extra fat overnight."
      },
      isFact: false,
      exp: {
        ar: "خرافة! شرب المياه مهم جداً، لكن توزيعها على مدار اليوم أفضل بكتير—الكميات الكبيرة قبل النوم مباشرة بتقطع نومك وبتأثر على جودته.",
        en: "Myth! Staying hydrated during the day is great, while chugging large amounts right before bed disrupts your sleep quality."
      }
    }
  ];

  let currentLang = "ar";
  let scenarioIdx = 0;
  let selectedFoodIds = [];
  let platePointsAwarded = false;

  let quizIndex = 0;
  let quizScore = 0;
  let quizHistory = []; // true/false/null per question
  let quizAnswered = false;

  let plateScore = 0;

  function updateGlobalScore() {
    const el = document.getElementById("globalGameScore");
    if (el) el.textContent = String(plateScore + quizScore);
  }

  /* -------- PLATE BUILDER LOGIC -------- */
  function renderPlateGame() {
    const sc = PLATE_SCENARIOS[scenarioIdx];
    const pillEl = document.getElementById("plateScenarioPill");
    const titleEl = document.getElementById("plateScenarioTitle");
    const hintEl = document.getElementById("plateScenarioHint");
    const switchBtn = document.getElementById("switchScenarioBtn");
    const resetBtn = document.getElementById("resetPlateBtn");
    const foodGrid = document.getElementById("foodGrid");
    const plateSlots = document.getElementById("plateSlots");
    const centerLabel = document.getElementById("plateCenterLabel");

    if (!foodGrid) return;

    pillEl.textContent = sc.pill[currentLang];
    titleEl.textContent = sc.title[currentLang];
    hintEl.textContent = sc.hint[currentLang];
    switchBtn.textContent = currentLang === "ar" ? "تغيير التحدي ↻" : "Switch Challenge ↻";
    resetBtn.textContent = currentLang === "ar" ? "إعادة الطبق" : "Reset Plate";

    // Render Food Grid
    foodGrid.innerHTML = "";
    sc.foods.forEach((food) => {
      const isSelected = selectedFoodIds.includes(food.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "food-card-btn" + (isSelected ? " selected" + (food.good ? " good-pick" : "") : "");
      btn.innerHTML = `
        <span class="food-emoji">${food.emoji}</span>
        <span class="food-info">
          <strong>${food.name[currentLang]}</strong>
          <small>${food.tag[currentLang]}</small>
        </span>
      `;
      btn.addEventListener("click", () => toggleFoodItem(food.id));
      foodGrid.appendChild(btn);
    });

    // Render Plate Slots
    plateSlots.innerHTML = "";
    if (selectedFoodIds.length === 0) {
      centerLabel.classList.remove("hidden");
    } else {
      centerLabel.classList.add("hidden");
      selectedFoodIds.forEach((id) => {
        const food = sc.foods.find((f) => f.id === id);
        if (!food) return;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "plate-food-chip";
        chip.title = currentLang === "ar" ? "اضغط للإزالة" : "Click to remove";
        chip.innerHTML = `<span class="chip-emoji">${food.emoji}</span><span>${food.name[currentLang]}</span>`;
        chip.addEventListener("click", () => toggleFoodItem(food.id));
        plateSlots.appendChild(chip);
      });
    }

    // Calculate Meters
    let satiety = 0;
    let muscle = 0;
    let heart = 0;
    let goodCount = 0;
    let badCount = 0;

    selectedFoodIds.forEach((id) => {
      const food = sc.foods.find((f) => f.id === id);
      if (!food) return;
      satiety += food.satiety;
      muscle += food.muscle;
      heart += food.heart;
      if (food.good) goodCount++;
      else badCount++;
    });

    const clamp = (n) => Math.max(0, Math.min(100, n));
    const sVal = clamp(satiety);
    const mVal = clamp(muscle);
    const hVal = clamp(heart);

    document.getElementById("valSatiety").textContent = sVal + "%";
    document.getElementById("valMuscle").textContent = mVal + "%";
    document.getElementById("valHeart").textContent = hVal + "%";
    document.getElementById("barSatiety").style.width = sVal + "%";
    document.getElementById("barMuscle").style.width = mVal + "%";
    document.getElementById("barHeart").style.width = hVal + "%";

    // Update Feedback
    const fbBox = document.getElementById("plateFeedbackBox");
    const fbTitle = document.getElementById("plateFeedbackTitle");
    const fbText = document.getElementById("plateFeedbackText");
    fbBox.classList.remove("feedback-great");

    if (selectedFoodIds.length === 0) {
      fbTitle.textContent = currentLang === "ar" ? "نصيحة د. إيمان المباشرة" : "Dr. Eman's Live Tip";
      fbText.textContent = currentLang === "ar"
        ? "ابدأ باختيار 4 أطعمة وهقولك فوراً تأثير كل اختيار على شبعك، عضلاتك، وصحة قلبك!"
        : "Pick up to 4 foods to see how your meal impacts satiety, muscle protection, and heart health!";
    } else if (badCount > 0) {
      fbTitle.textContent = currentLang === "ar" ? "تنبيه ذكي من العيادة" : "Smart Clinic Alert";
      fbText.textContent = currentLang === "ar"
        ? "فيه عنصر ممكن يرفع السكر سريعاً أو يزود السعرات بدون شبع حقيقي. جرب تبدّله ببروتين أو خضار أو دهون صحية!"
        : "One of your picks adds heavy fats or quick sugar without real fullness. Try swapping it for lean protein, veggies, or healthy fats!";
    } else if (selectedFoodIds.length === 4 && goodCount === 4) {
      fbBox.classList.add("feedback-great");
      fbTitle.textContent = currentLang === "ar" ? "طبق مثالي بشهادة د. إيمان!" : "Balanced Plate Champion!";
      fbText.textContent = currentLang === "ar"
        ? "ممتاز! جمعت بين البروتين، الألياف، والدهون الصحية—هتشبع من غير حرمان وتحافظ على عضلاتك وصحة قلبك (+40 نقطة)!"
        : "Awesome! You combined lean protein, fiber, and heart-healthy fats—lasting fullness without deprivation (+40 pts)!";
      if (!platePointsAwarded) {
        plateScore += 40;
        platePointsAwarded = true;
        updateGlobalScore();
      }
    } else {
      fbTitle.textContent = currentLang === "ar" ? "اختيار ممتاز! كمّل طبقك" : "Great Start! Keep Building";
      fbText.textContent = currentLang === "ar"
        ? `ممتاز حتى الآن (${selectedFoodIds.length}/4). اختار باقي العناصر بحيث توازن بين البروتين والخضار والطاقة الصحية.`
        : `Looking good (${selectedFoodIds.length}/4). Add remaining items to balance protein, fiber, and healthy energy.`;
    }
  }

  function toggleFoodItem(id) {
    const idx = selectedFoodIds.indexOf(id);
    if (idx > -1) {
      selectedFoodIds.splice(idx, 1);
    } else {
      if (selectedFoodIds.length >= 4) {
        selectedFoodIds.shift();
      }
      selectedFoodIds.push(id);
    }
    renderPlateGame();
  }

  /* -------- QUIZ LOGIC -------- */
  function renderQuiz() {
    const quizCard = document.getElementById("quizCard");
    const quizResult = document.getElementById("quizResult");
    const counter = document.getElementById("quizCounter");
    const dotsWrap = document.getElementById("quizDots");
    const topicTag = document.getElementById("quizTopicTag");
    const qText = document.getElementById("quizQuestion");
    const expBox = document.getElementById("quizExplanation");
    const btnFact = document.getElementById("btnFact");
    const btnMyth = document.getElementById("btnMyth");
    const nextBtn = document.getElementById("quizNextBtn");

    if (!quizCard) return;

    if (quizIndex >= QUIZ_QUESTIONS.length) {
      quizCard.classList.add("hidden");
      quizResult.classList.remove("hidden");
      const correctCount = quizHistory.filter((v) => v === true).length;
      const total = QUIZ_QUESTIONS.length;
      const rankTitle = document.getElementById("resultRankTitle");
      const scoreSummary = document.getElementById("resultScoreSummary");
      const advice = document.getElementById("resultAdvice");
      const restartBtn = document.getElementById("quizRestartBtn");
      const bookBtn = document.getElementById("quizBookBtn");

      const trophyEl = document.getElementById("resultTrophy");
      if (correctCount >= 5) {
        trophyEl.innerHTML = '<svg class="ui-icon ui-icon-xl text-magenta" aria-hidden="true"><use href="#ic-trophy"/></svg>';
        rankTitle.textContent = currentLang === "ar" ? "بطل فلسفة No Diet!" : "No-Diet Champion!";
      } else if (correctCount >= 3) {
        trophyEl.innerHTML = '<svg class="ui-icon ui-icon-xl text-green" aria-hidden="true"><use href="#ic-award"/></svg>';
        rankTitle.textContent = currentLang === "ar" ? "وعي تغذوي رائع!" : "Great Nutrition Awareness!";
      } else {
        trophyEl.innerHTML = '<svg class="ui-icon ui-icon-xl text-green" aria-hidden="true"><use href="#ic-leaf"/></svg>';
        rankTitle.textContent = currentLang === "ar" ? "بداية ممتازة للتغيير!" : "Great Start to Healthy Habits!";
      }

      scoreSummary.textContent = currentLang === "ar"
        ? `جاوبت ${correctCount} من ${total} صح (${quizScore} نقطة)`
        : `You answered ${correctCount} out of ${total} correctly (${quizScore} pts)`;

      advice.textContent = currentLang === "ar"
        ? "تذكر دائماً شعار د. إيمان: No Diet, Just Eat Right! احجز استشارتك لنضع لك خطة تناسب صحتك وحياتك."
        : "Remember Dr. Eman's motto: No Diet, Just Eat Right! Book your consultation for a plan built around your health and routine.";

      restartBtn.textContent = currentLang === "ar" ? "العب مرة تانية ↻" : "Play Again ↻";
      bookBtn.textContent = currentLang === "ar" ? "احجز استشارتك الآن" : "Book Your Consultation";
      return;
    }

    quizCard.classList.remove("hidden");
    quizResult.classList.add("hidden");

    const item = QUIZ_QUESTIONS[quizIndex];
    counter.textContent = currentLang === "ar"
      ? `السؤال ${quizIndex + 1} من ${QUIZ_QUESTIONS.length}`
      : `Question ${quizIndex + 1} of ${QUIZ_QUESTIONS.length}`;

    dotsWrap.innerHTML = "";
    for (let i = 0; i < QUIZ_QUESTIONS.length; i++) {
      const dot = document.createElement("span");
      dot.className = "quiz-dot";
      if (quizHistory[i] === true) dot.classList.add("correct");
      else if (quizHistory[i] === false) dot.classList.add("wrong");
      else if (i === quizIndex) dot.classList.add("active");
      dotsWrap.appendChild(dot);
    }

    topicTag.textContent = item.topic[currentLang];
    qText.textContent = item.q[currentLang];

    btnFact.disabled = quizAnswered;
    btnMyth.disabled = quizAnswered;

    if (!quizAnswered) {
      expBox.classList.add("hidden");
    } else {
      const wasCorrect = quizHistory[quizIndex] === true;
      const expBadge = document.getElementById("quizExpBadge");
      expBadge.className = "exp-badge " + (wasCorrect ? "is-correct" : "is-wrong");
      expBadge.textContent = wasCorrect
        ? (currentLang === "ar" ? "إجابة صحيحة! (+15 نقطة)" : "Correct! (+15 pts)")
        : (currentLang === "ar" ? "معلومة جديدة لك!" : "Good to Know!");
      document.getElementById("quizExpText").textContent = item.exp[currentLang];
      nextBtn.textContent = quizIndex === QUIZ_QUESTIONS.length - 1
        ? (currentLang === "ar" ? "عرض النتيجة النهائية" : "View Final Result")
        : (currentLang === "ar" ? "السؤال التالي ←" : "Next Question →");
      expBox.classList.remove("hidden");
    }
  }

  function handleQuizAnswer(userChoseFact) {
    if (quizAnswered) return;
    const item = QUIZ_QUESTIONS[quizIndex];
    const isCorrect = userChoseFact === item.isFact;
    quizAnswered = true;
    quizHistory[quizIndex] = isCorrect;
    if (isCorrect) {
      quizScore += 15;
      updateGlobalScore();
    }
    renderQuiz();
  }

  function initGame() {
    // Mode Switcher
    const modeBtns = document.querySelectorAll(".game-mode-btn");
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        modeBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-game-mode");
        document.getElementById("gamePanePlate").classList.toggle("active", mode === "plate");
        document.getElementById("gamePaneQuiz").classList.toggle("active", mode === "quiz");
      });
    });

    // Plate controls
    document.getElementById("switchScenarioBtn").addEventListener("click", () => {
      scenarioIdx = (scenarioIdx + 1) % PLATE_SCENARIOS.length;
      selectedFoodIds = [];
      platePointsAwarded = false;
      renderPlateGame();
    });

    document.getElementById("resetPlateBtn").addEventListener("click", () => {
      selectedFoodIds = [];
      renderPlateGame();
    });

    // Quiz controls
    document.getElementById("btnFact").addEventListener("click", () => handleQuizAnswer(true));
    document.getElementById("btnMyth").addEventListener("click", () => handleQuizAnswer(false));
    document.getElementById("quizNextBtn").addEventListener("click", () => {
      quizIndex++;
      quizAnswered = false;
      renderQuiz();
    });
    document.getElementById("quizRestartBtn").addEventListener("click", () => {
      quizIndex = 0;
      quizScore = 0;
      quizHistory = [];
      quizAnswered = false;
      updateGlobalScore();
      renderQuiz();
    });

    renderPlateGame();
    renderQuiz();
  }

  window.ClinicGame = {
    init: initGame,
    setLanguage: function (lang) {
      currentLang = lang;
      renderPlateGame();
      renderQuiz();
    }
  };
})();
