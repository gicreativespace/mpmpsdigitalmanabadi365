// Manabadi 365 - AP SCERT Curriculum Data (Classes 1 to 5, 365 Days)
// Covers Telugu, English, Mathematics, and EVS with Bilingual Prompts & Quizzes

window.MANABADI_CURRICULUM = (function() {
  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  const TELUGU_LETTERS = [
    { char: "అ", word: "అమ్మ (Amma - Mother)", trace: "అ" },
    { char: "ఆ", word: "ఆవు (Aavu - Cow)", trace: "ఆ" },
    { char: "ఇ", word: "ఇల్లు (Illu - House)", trace: "ఇ" },
    { char: "ఈ", word: "ఈగ (Eega - Fly)", trace: "ఈ" },
    { char: "ఉ", word: "ఉడుత (Udutha - Squirrel)", trace: "ఉ" },
    { char: "ఊ", word: "ఊయల (Ooyala - Cradle)", trace: "ఊ" },
    { char: "ఎ", word: "ఎలుక (Eluka - Rat)", trace: "ఎ" },
    { char: "ఏ", word: "ఏనుగు (Enugu - Elephant)", trace: "ఏ" },
    { char: "ఐ", word: "ఐదు (Aidu - Five)", trace: "ఐ" },
    { char: "ఒ", word: "ఒంటె (Onte - Camel)", trace: "ఒ" },
    { char: "ఓ", word: "ఓడ (Oda - Ship)", trace: "ఓ" },
    { char: "ఔ", word: "ఔషధం (Aushadham - Medicine)", trace: "ఔ" },
    { char: "క", word: "కమలం (Kamalam - Lotus)", trace: "క" },
    { char: "ఖ", word: "ఖడ్గం (Khadgam - Sword)", trace: "ఖ" },
    { char: "గ", word: "గడియారం (Gadiyaram - Clock)", trace: "గ" },
    { char: "ఘ", word: "ఘటం (Ghatam - Pot)", trace: "ఘ" },
    { char: "చ", word: "చందమామ (Chandamama - Moon)", trace: "చ" },
    { char: "ఛ", word: "ఛత్రి (Chatri - Umbrella)", trace: "ఛ" },
    { char: "జ", word: "జడ (Jada - Braid)", trace: "జ" },
    { char: "ఝ", word: "ఝషం (Jhasham - Fish)", trace: "ఝ" },
    { char: "ట", word: "టమాటా (Tamata - Tomato)", trace: "ట" },
    { char: "డ", word: "డబ్బా (Dabba - Box)", trace: "డ" },
    { char: "త", word: "తబల (Tabala - Drum)", trace: "త" },
    { char: "ద", word: "దండ (Danda - Garland)", trace: "ద" },
    { char: "న", word: "నక్క (Nakka - Fox)", trace: "న" },
    { char: "ప", word: "పలక (Palaka - Slate)", trace: "ప" },
    { char: "బ", word: "బంతి (Banthi - Ball)", trace: "బ" },
    { char: "మ", word: "మంచం (Mancham - Cot)", trace: "మ" },
    { char: "య", word: "యంత్రం (Yanthram - Machine)", trace: "య" },
    { char: "ర", word: "రథం (Ratham - Chariot)", trace: "ర" },
    { char: "ల", word: "లడ్డు (Laddu - Sweet)", trace: "ల" },
    { char: "వ", word: "వంకాయ (Vankaya - Brinjal)", trace: "వ" },
    { char: "స", word: "సంచి (Sanchi - Bag)", trace: "స" },
    { char: "హ", word: "హంస (Hamsa - Swan)", trace: "హ" }
  ];

  const ENGLISH_PHONICS = [
    { char: "A", word: "Apple & Ant", trace: "A" },
    { char: "B", word: "Ball & Butterfly", trace: "B" },
    { char: "C", word: "Cat & Cloud", trace: "C" },
    { char: "D", word: "Dog & Drum", trace: "D" },
    { char: "E", word: "Elephant & Egg", trace: "E" },
    { char: "F", word: "Fish & Flower", trace: "F" },
    { char: "G", word: "Goat & Grapes", trace: "G" },
    { char: "H", word: "House & Horse", trace: "H" },
    { char: "I", word: "Igloo & Ink", trace: "I" },
    { char: "J", word: "Jug & Jasmine", trace: "J" },
    { char: "K", word: "Kite & King", trace: "K" },
    { char: "L", word: "Lion & Lotus", trace: "L" },
    { char: "M", word: "Mango & Moon", trace: "M" },
    { char: "N", word: "Nest & Net", trace: "N" },
    { char: "O", word: "Orange & Owl", trace: "O" },
    { char: "P", word: "Parrot & Peacock", trace: "P" },
    { char: "Q", word: "Queen & Quill", trace: "Q" },
    { char: "R", word: "Rabbit & Rainbow", trace: "R" },
    { char: "S", word: "Sun & Star", trace: "S" },
    { char: "T", word: "Tiger & Tree", trace: "T" },
    { char: "U", word: "Umbrella & Unicorn", trace: "U" },
    { char: "V", word: "Van & Violin", trace: "V" },
    { char: "W", word: "Water & Watch", trace: "W" },
    { char: "X", word: "Xylophone & X-ray", trace: "X" },
    { char: "Y", word: "Yak & Yellow", trace: "Y" },
    { char: "Z", word: "Zebra & Zero", trace: "Z" }
  ];

  const AP_SCERT_CHAPTERS = {
    1: {
      telugu: ["పడవ (Boat)", "చందమామ రావే", "ఉడుత ఉడుత ఊచ్", "అరక (Plough)", "బావా బావా పన్నీరు", "ఆట (Play)", "జడ దండ", "ఇల్లు ఈగ"],
      english: ["I Am Special", "My Family", "My Body Parts", "Colours Around Us", "Fruits & Vegetables", "Animals & Birds", "Numbers 1-20", "Good Habits"],
      maths: ["Pre-Mathematical Concepts", "Shapes Around Us", "Numbers 1 to 9", "Zero (0)", "Addition up to 9", "Subtraction up to 9", "Numbers 10 to 20", "Money & Time"],
      evs: ["Myself & Family", "Our Food", "Cleanliness", "Plants Around Us", "Animals Around Us", "Water & Air", "My School", "Festivals"]
    },
    2: {
      telugu: ["వాన (Rain)", "చిలకల్లారా", "పూలబాలలు", "కొంటె కోతి", "ఏనుగు ఎక్కిన పాప", "మంచి బాలుడు", "తెలుగు నెలలు", "పొడుపు కథలు"],
      english: ["Welcome to School", "My Sweet Home", "Helping Hands", "In the Garden", "A Day at the Park", "Little Raindrops", "Healthy Food", "Fun with Friends"],
      maths: ["Numbers up to 99", "Place Value (Tens & Ones)", "2-Digit Addition", "2-Digit Subtraction", "Measurement of Length", "Weight & Capacity", "Days & Months", "Patterns"],
      evs: ["Parts of Our Body", "Types of Houses", "Our Neighbourhood", "Transport & Travel", "Seasons of India", "Caring for Plants", "Domestic & Wild Animals", "Safety Rules"]
    },
    3: {
      telugu: ["తెలుగు తల్లి", "మర్యాద చేద్దాం", "మంచి బాలుడు", "నా బాల్యం", "పొడుపు విడుపు", "మేమే మేకపిల్ల", "పద్య రత్నాలు", "మా ఊరి ఏరు"],
      english: ["Tenali Rama and the Thieves", "The Recipe Book", "The Loyal Mongoose", "Help Me Please!", "The Good Samaritan", "Do Good and Reap Good", "The Lazy Grasshopper", "King Sibi and the Dove"],
      maths: ["Let's Recall", "Numbers up to 999", "Addition of 3-Digit Numbers", "Subtraction of 3-Digit Numbers", "Multiplication Tables", "Division Basics", "Fractions (Half & Quarter)", "Data Handling"],
      evs: ["Happy Family", "Plants Around Us", "Animals Around Us", "Our Body", "Food We Eat", "Water - The Gift of Nature", "Shelter for All", "Let's Travel Together"]
    },
    4: {
      telugu: ["గాంధీ మహాత్ముడు", "గోపాల్ తెలివి", "దేశమును ప్రేమించుమన్నా", "పరివర్తన", "సత్య మహిమ", "ముగ్గుల్లో సంక్రాంతి", "పద్య రత్నాలు", "బారిష్టర్ పార్వతీశం"],
      english: ["Three Butterflies", "Major Dhyan Chand", "A Trip of Memories", "Swami Vivekananda", "The Magic Fish", "The Seed of Truth", "Birbal Caught the Thief", "The Tree and the River"],
      maths: ["Large Numbers (up to 9,999)", "Addition & Subtraction", "Multiplication", "Division", "Geometry & Symmetry", "Perimeter & Area", "Time & Calendar", "Fractions & Decimals"],
      evs: ["Family & Relationships", "Green World", "Animals - Our Friends", "Sense Organs", "Eat Together", "Water & Rivers of AP", "Professions & Tools", "Our State Andhra Pradesh"]
    },
    5: {
      telugu: ["ఏ దేశమేగినా", "సాయం", "కొండవాగు", "జయగీతం", "తోలుబొమ్మలాట", "పెన్నేటి పాట", "పద్య రత్నాలు", "ఇట్లీ పండుగ"],
      english: ["Mallika Goes to School!", "My Sweet Memories", "The Necklace", "Kalam with Children", "The Wondrous Women", "The Wise Judgement", "Kabaddi... Kabaddi... Kabaddi...", "A Birthday Letter"],
      maths: ["Let's Recall", "My Number World (Lakhs & Crores)", "Addition & Subtraction", "Multiplication & Division", "Multiples & Factors", "Geometry & Angles", "Measurements", "Data Handling & Graphs"],
      evs: ["Migration of People", "Climate Change", "Clothes We Wear", "Know Our Organ Systems", "Agriculture & Crops", "Every Drop is Precious", "Who Serves Us?", "Let's See an Amazing World"]
    }
  };

  function getDateInfo(dayNumber) {
    let remaining = dayNumber;
    let m = 0;
    while (m < 12 && remaining > DAYS_IN_MONTH[m]) {
      remaining -= DAYS_IN_MONTH[m];
      m++;
    }
    return {
      dayNumber: dayNumber,
      monthIndex: m,
      monthName: MONTHS[m] || "December",
      dayOfMonth: remaining,
      label: `${MONTHS[m] || "December"} ${remaining}`
    };
  }

  function generateLesson(dayNumber, classNum, levelNum) {
    const d = Math.max(1, Math.min(365, Number(dayNumber) || 1));
    const cls = Math.max(1, Math.min(5, Number(classNum) || 1));
    const lvl = Math.max(1, Math.min(3, Number(levelNum) || 1));
    const dateInfo = getDateInfo(d);

    const chapters = AP_SCERT_CHAPTERS[cls];
    const idx = (d - 1) % 8;
    const tLetter = TELUGU_LETTERS[(d - 1) % TELUGU_LETTERS.length];
    const eLetter = ENGLISH_PHONICS[(d - 1) % ENGLISH_PHONICS.length];

    const teluguTopic = chapters.telugu[idx];
    const englishTopic = chapters.english[idx];
    const mathsTopic = chapters.maths[idx];
    const evsTopic = chapters.evs[idx];

    const isGarden = cls <= 2;

    // Generate adaptive math problem based on Class & Level
    let mathQ, mathOpts, mathAns;
    if (cls === 1) {
      const a = ((d + lvl) % 5) + 1;
      const b = ((d * 2) % 4) + 1;
      mathQ = `Suri has ${a} mangoes and Giri gives ${b} more. How many mangoes in total?`;
      mathAns = String(a + b);
      mathOpts = [String(a + b), String(a + b + 1), String(Math.max(1, a + b - 1))];
    } else if (cls === 2) {
      const a = 10 + ((d * lvl) % 25);
      const b = 5 + (d % 15);
      mathQ = `In ${mathsTopic}, what is ${a} + ${b}?`;
      mathAns = String(a + b);
      mathOpts = [String(a + b), String(a + b + 10), String(a + b - 2)];
    } else if (cls === 3) {
      const a = 2 + ((d + lvl) % 8);
      const b = 3 + (d % 7);
      mathQ = `Practice ${mathsTopic}: What is ${a} × ${b}?`;
      mathAns = String(a * b);
      mathOpts = [String(a * b), String(a * b + a), String(a + b)];
    } else if (cls === 4) {
      const a = 120 + (d % 80) * lvl;
      const b = 45 + (d % 35);
      mathQ = `Solve for ${mathsTopic}: ${a} - ${b} = ?`;
      mathAns = String(a - b);
      mathOpts = [String(a - b), String(a - b + 10), String(a + b)];
    } else {
      const base = (lvl * 12) + (d % 15);
      const ans = base * 4;
      mathQ = `A square garden in AP has side ${base} m (${mathsTopic}). What is its perimeter?`;
      mathAns = `${ans} m`;
      mathOpts = [`${ans} m`, `${base * 2} m`, `${base * base} m`];
    }

    // Shuffle options deterministically
    const rotatedOpts = [
      mathOpts[d % 3],
      mathOpts[(d + 1) % 3],
      mathOpts[(d + 2) % 3]
    ];

    const quizzes = [
      {
        subject: "Maths",
        question: mathQ,
        options: rotatedOpts,
        answer: mathAns,
        explanation: `Great job! The correct answer for ${mathsTopic} is ${mathAns}.`
      },
      {
        subject: "Telugu",
        question: `Today's Telugu letter is '${tLetter.char}'. Which word starts with '${tLetter.char}'?`,
        options: [
          tLetter.word,
          TELUGU_LETTERS[(d + 3) % TELUGU_LETTERS.length].word,
          TELUGU_LETTERS[(d + 7) % TELUGU_LETTERS.length].word
        ],
        answer: tLetter.word,
        explanation: `'${tLetter.char}' stands for ${tLetter.word}.`
      },
      {
        subject: "EVS & English",
        question: `In Class ${cls} (${evsTopic}), which habit keeps our surroundings clean and green?`,
        options: [
          "Planting trees and saving water",
          "Throwing plastic on the road",
          "Wasting electricity all day"
        ],
        answer: "Planting trees and saving water",
        explanation: `Suri & Giri say: Planting trees and saving water protects nature!`
      }
    ];

    const selectedQuiz = quizzes[(d + lvl - 1) % quizzes.length];

    return {
      day: d,
      dateLabel: dateInfo.label,
      monthName: dateInfo.monthName,
      classNum: cls,
      levelNum: lvl,
      mode: isGarden ? "Learning Garden" : "Knowledge Hub",
      traceChar: (d % 2 === 1) ? tLetter.trace : eLetter.trace,
      traceLabel: (d % 2 === 1) ? `Telugu: ${tLetter.word}` : `English: ${eLetter.char} for ${eLetter.word}`,
      teluguVoice: `నమస్కారం పిల్లలు! ఈరోజు ${dateInfo.label}. తరగతి ${cls}, స్థాయి ${lvl}. తెలుగు పాఠం: ${teluguTopic}. అక్షరం ${tLetter.char}, ${tLetter.word}.`,
      englishVoice: `Hello friends! Today is ${dateInfo.label}. Welcome to Class ${cls}, Level ${lvl}. Today we explore ${englishTopic}, ${mathsTopic}, and ${evsTopic}!`,
      subjects: [
        {
          name: "తెలుగు (Telugu)",
          chapter: teluguTopic,
          activity: `Letter ${tLetter.char} — ${tLetter.word}. Read aloud and trace on the slate.`
        },
        {
          name: "English",
          chapter: englishTopic,
          activity: `Phonics ${eLetter.char} — ${eLetter.word}. Practice speaking two sentences.`
        },
        {
          name: "Mathematics",
          chapter: mathsTopic,
          activity: `Level ${lvl} Challenge: Solve today's step-by-step problem with Suri & Giri.`
        },
        {
          name: "EVS (Our World)",
          chapter: evsTopic,
          activity: `Observe nature around your home and village related to ${evsTopic}.`
        }
      ],
      quiz: selectedQuiz
    };
  }

  // Pre-build all 365 days metadata for fast calendar rendering
  const ALL_DAYS = [];
  for (let i = 1; i <= 365; i++) {
    ALL_DAYS.push(getDateInfo(i));
  }

  return {
    MONTHS,
    DAYS_IN_MONTH,
    ALL_DAYS,
    AP_SCERT_CHAPTERS,
    getDateInfo,
    generateLesson
  };
})();
