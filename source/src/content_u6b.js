/* World 6, unit 2: storytelling. Narrative tenses together (past simple for the events, past continuous for the background and the interrupted action, past perfect for what happened earlier, would / used to for past habits); story signposts and pacing (So there I was…, I'll never forget the day…, Suddenly, Just as…, And that's when…, It turned out that…, To my surprise, Long story short, Looking back, The lesson I learned…). */
window.UNITS.push({
  id: "u6b", world: 6, order: 2,
  chapter: "עולם 6 · הבמה",
  title: "לספר סיפור",
  story: "סאם, מגיש פודקאסט פופולרי על חינוך וטכנולוגיה, מראיין אותך לקראת הכנס. הוא לא רוצה מספרים: הוא רוצה את הסיפור. בסוף היחידה תדע לספר סיפור שמחזיק קהל: עם רקע, עם רגע אחד שמשנה הכול, ועם סוף שנשאר בראש.",
  goals: [
    "לבנות רקע ורגע: I was teaching a class when the phone rang.",
    "לספר מה קרה קודם: I had never spoken in public before.",
    "לתאר הרגל בעבר: Every Friday, my grandfather would make soup.",
    "לפתוח ולמתוח: So there I was… Suddenly… And that's when…",
    "לסגור עם תפנית ולקח: It turned out that… Looking back, …"
  ],
  coach: "World 6 (C2+), unit 'Storytelling': narrative tenses working together — past simple for the main events (I opened the door), past continuous for the background and the interrupted action (I was teaching a class when the phone rang; while / when / as), past perfect for what happened earlier (I had never seen…, By the time I arrived, they had left), would / used to for past habits in a story (Every Friday, my grandfather would…); story signposts and pacing — openings (So there I was…, Picture this:, It was three in the morning and…, I'll never forget the day…), suspense (Suddenly, Out of nowhere, Just as I was…, And then it hit me), turns (And that's when…, It turned out that…, To my surprise, Little did I know), endings (In the end, Long story short, Looking back, The lesson I learned was…, And that's how…). Typical Hebrew-speaker errors: telling the whole story in past simple, 'When I taught, the phone rang' for the interrupted action, 'I was never spoke', 'I never saw before' instead of past perfect, 'It turned out to me that', 'In the end of the day', 'Long story short' at the start, mixing present and past without control.",
  ctx: window.FQ_CTX,
  mission: "w6",
  tools: [
  {
    id: "stry",
    name: "לספר בזמנים: I was… when…",
    tag: "I was teaching… when the phone rang. / I had never… / would",
    goal: "לספר סיפור עם שכבות: מה קרה, מה היה ברקע, ומה קרה עוד קודם, בלי להתבלבל בין הזמנים.",
    train: [["I was teaching","ing","באמצע"],["a class","rest","השאר"],["when","q","כש…"],["the phone","subj","מי"],["rang.","v2","עבר פשוט"]],
    hint: ["האירועים עצמם: עבר פשוט (I opened the door. She smiled.)","הרקע, או פעולה שנקטעה: was / were + ing (I was teaching when…)","מה שקרה עוד קודם: had + צורה שלישית (I had never seen…)","הרגל בעבר, בסיפור: would או used to (Every Friday, he would…)"],
    dis: ["did","have","is","will"],
    chunks: [
      {e:"I was … when …", h:"הייתי באמצע …, כש…"},
      {e:"while I was …", h:"בזמן ש…"},
      {e:"I had never … before.", h:"מעולם לא … לפני כן."},
      {e:"By the time I …, they had …", h:"עד שאני …, הם כבר …"},
      {e:"Every …, he would …", h:"כל …, הוא היה …"},
      {e:"just as I was …", h:"בדיוק כשהייתי …"},
      {e:"It was raining when …", h:"ירד גשם כש…"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "סיפור טוב באנגלית בנוי משכבות של זמן, וכל צורה עושה עבודה אחרת. עבר פשוט (opened) מקדם את הסיפור, was + ing מצייר את הרקע, ו־had + הצורה השלישית מחזיר למשהו שקרה עוד קודם.",
        "בעברית יש עבר אחד, וההקשר עושה את השאר. באנגלית הזמן עצמו אומר לשומע: ״זה רקע״, ״זה האירוע״, ״זה קרה עוד קודם״."
      ]},
      {h:"עבר פשוט: האירועים", p:[
        "I opened the door. The room was empty. Then I saw the note (פתחתי את הדלת. החדר היה ריק. ואז ראיתי את הפתק).",
        "כל פועל בעבר פשוט הוא צעד אחד קדימה: קודם פתחתי, ואחר כך ראיתי. הסדר במשפט הוא הסדר שבו הדברים קרו."
      ]},
      {h:"was + ing: הרקע והקטיעה", p:[
        "הרקע הוא מה שכבר היה באמצע כשהסיפור התחיל: It was raining (ירד גשם). People were waiting outside (אנשים חיכו בחוץ). Music was playing (התנגנה מוזיקה).",
        "פעולה ארוכה שמשהו קצר קוטע: I was teaching a class when the phone rang (הייתי באמצע שיעור כשהטלפון צלצל). השיעור הוא הפעולה הארוכה (was teaching), והצלצול הוא הקצר (rang).",
        "while ו־as (״בזמן ש…״) באים עם הפעולה הארוכה: While I was cooking, the lights went out (בזמן שבישלתי, האורות כבו)."
      ]},
      {h:"had + הצורה השלישית: מה שקרה עוד קודם", p:[
        "I had never spoken in public before (מעולם לא דיברתי מול קהל לפני כן). When I arrived, the meeting had already started (כשהגעתי, הפגישה כבר התחילה, כלומר פספסתי את ההתחלה).",
        "had מחזיר את השומע לזמן שלפני הרגע שבו הסיפור נמצא. By the time we got there, everyone had left (עד שהגענו, כולם כבר הלכו): קודם הם הלכו, ורק אחר כך הגענו."
      ]},
      {h:"would ו־used to: הרגל בסיפור", p:[
        "Every Friday, my grandfather would make soup (בכל יום שישי סבא שלי היה מכין מרק). We used to play in the street until dark (היינו משחקים ברחוב עד שהחשיך).",
        "would מתאים רק לפעולה שחזרה, כמו להכין מרק. למצב, כמו לגור או לאהוב, אומרים used to: I used to live in Haifa.",
        "בתחילת הסיפור used to, ואחר כך כמה משפטים עם would: זה נשמע כמו זיכרון חם."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״לימדתי כשהטלפון צלצל״ נשמע טבעי, ולכן יוצא I taught when the phone rang. באנגלית זה נשמע כאילו הטלפון צלצל, ואז התחלת ללמד. אומרים I was teaching when the phone rang.",
        "״אף פעם לא ראיתי דבר כזה״ בתוך סיפור יוצא I never saw. אם הכוונה היא ״עד אותו רגע״, צריך had: I had never seen anything like it."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "סיפור שכולו עבר פשוט נשמע כמו רשימה: I went. I taught. The phone rang. I answered. (הלכתי. לימדתי. הטלפון צלצל. עניתי.)",
        "סיפור עם שכבות נשמע כמו סרט: I was teaching my last class of the day when the phone rang. I had never heard my principal sound so nervous (הייתי באמצע השיעור האחרון של היום כשהטלפון צלצל. מעולם לא שמעתי את המנהלת שלי כל כך לחוצה)."
      ]}
    ],
    bridges: [
      {h:"לימדתי כשהטלפון צלצל", e:"I was teaching a class when the phone rang.", n:"פעולה ארוכה שהייתה באמצע (was teaching), ופעולה קצרה שחתכה אותה (rang)."},
      {h:"מעולם לא דיברתי מול קהל לפני כן", e:"I had never spoken in public before.", n:"שני זמנים בעבר: הרגע של הסיפור, ומה שהיה לפניו. had מסמן את המוקדם מביניהם."},
      {h:"כשהגעתי, הפגישה כבר התחילה", e:"When I arrived, the meeting had already started.", n:"ההתחלה קרתה לפני שהגעת, ולכן had started. already נכנס באמצע."},
      {h:"כל יום שישי סבא שלי היה מכין מרק", e:"Every Friday, my grandfather would make soup.", n:"would כאן הוא ״היה נוהג״, מנהג שחזר. זה לא ״היה מכין אם…״."},
      {h:"בזמן שבישלתי, החשמל הלך", e:"While I was cooking, the lights went out.", n:"while מתאר את הפעולה הארוכה, ולכן was cooking. ״החשמל הלך״ הוא the lights went out."},
      {h:"ירד גשם, ואנשים חיכו בחוץ", e:"It was raining, and people were waiting outside.", n:"שתי פעולות שנמשכו יחד. הן מציירות את הרקע, לפני שקורה משהו."}
    ],
    pairs: [
      {a:["When I taught, the phone rang.","(נשמע כמו: בתקופה שלימדתי)"], b:["I was teaching when the phone rang.","הייתי באמצע שיעור כשהטלפון צלצל."], w:"was teaching היא הפעולה הארוכה, הרקע. rang הוא האירוע הקצר שנכנס באמצע ועצר אותה. When I taught נשמע כמו תקופה שלמה, ״בשנים שלימדתי״, ולכן לא ברור שהצלצול היה בדיוק באמצע השיעור."},
      {a:["I never spoke in public before that day.","(ברור, אבל לא מדויק)"], b:["I had never spoken in public before that day.","מעולם לא דיברתי מול קהל לפני אותו יום."], w:"הסיפור נמצא ביום אחד מסוים בעבר. had spoken מחזיר אותנו לזמן שלפני אותו יום, וכך ברור שמדובר בכל החיים עד אז."},
      {a:["When I arrived, the meeting started.","כשהגעתי, הפגישה התחילה (אז)."], b:["When I arrived, the meeting had started.","כשהגעתי, הפגישה כבר התחילה."], w:"בראשון הפגישה התחילה ברגע שהגעתי, אולי חיכו לי. בשני היא התחילה עוד לפני, ואיחרתי. had ואחריו הצורה השלישית לוקח צעד אחד אחורה בזמן, אל מה שכבר קרה לפני הרגע שבו הסיפור נמצא."},
      {a:["My grandfather made soup every Friday.","סבא שלי הכין מרק כל יום שישי."], b:["Every Friday, my grandfather would make soup.","כל יום שישי, סבא שלי היה מכין מרק."], w:"שניהם נכונים, ושניהם מתארים הרגל שהיה. would כאן הוא לא דמיון אלא ״היה נוהג ל…״, והוא נותן למשפט צבע של זיכרון ושל סיפור. כדאי להתחיל בזמן (Every Friday), כדי שברור שמדובר בהרגל."}
    ],
    examples: [
      {e:"I was teaching a class when the phone rang.", h:"לימדתי שיעור כשהטלפון צלצל.", c:"learn"},
      {e:"I had never spoken in public before.", h:"מעולם לא דיברתי מול קהל לפני כן.", c:"feel"},
      {e:"When I arrived, the meeting had already started.", h:"כשהגעתי, הפגישה כבר התחילה.", c:"work"},
      {e:"Every Friday, my grandfather would make soup.", h:"כל יום שישי, סבא שלי היה מכין מרק.", c:"food"},
      {e:"While I was cooking, the lights went out.", h:"בזמן שבישלתי, החשמל הלך.", c:"home"},
      {e:"It was raining, and people were waiting outside.", h:"ירד גשם, ואנשים חיכו בחוץ.", c:"daily"},
      {e:"We were driving to Eilat when the car broke down.", h:"נסענו לאילת כשהאוטו התקלקל.", c:"travel"},
      {e:"By the time we got there, everyone had left.", h:"עד שהגענו, כולם כבר הלכו.", c:"friends"},
      {e:"I was sitting in my car when I got the email.", h:"ישבתי באוטו כשקיבלתי את המייל.", c:"work"},
      {e:"She had worked there for ten years before she quit.", h:"היא עבדה שם עשר שנים לפני שעזבה.", c:"work"},
      {e:"As I was leaving, my boss called me back.", h:"בזמן שיצאתי, הבוס קרא לי לחזור.", c:"work"},
      {e:"We used to play in the street until dark.", h:"היינו משחקים ברחוב עד שהחשיך.", c:"home"},
      {e:"I had just finished the slides when the laptop died.", h:"בדיוק סיימתי את השקפים כשהמחשב כבה.", c:"tech"},
      {e:"The kids were sleeping, so the house was quiet.", h:"הילדים ישנו, אז הבית היה שקט.", c:"home"},
      {e:"I didn't know that she had already bought tickets.", h:"לא ידעתי שהיא כבר קנתה כרטיסים.", c:"fun"},
      {e:"We were having dinner when we heard the news.", h:"אכלנו ארוחת ערב כששמענו את החדשות.", c:"food"},
      {e:"He would always bring us chocolate from his trips.", h:"הוא תמיד היה מביא לנו שוקולד מהטיולים שלו.", c:"travel"},
      {e:"I realized that I had left my passport at home.", h:"הבנתי ששכחתי את הדרכון בבית.", c:"travel"},
      {e:"Nobody was listening, so I stopped talking.", h:"אף אחד לא הקשיב, אז הפסקתי לדבר.", c:"feel"},
      {e:"I was walking home when I saw an old friend.", h:"הלכתי הביתה כשראיתי חבר ישן.", c:"friends"},
      {e:"The plane had landed, but we were still waiting for our bags.", h:"המטוס נחת, אבל עדיין חיכינו למזוודות.", c:"travel"},
      {e:"We were testing the app when we found the bug.", h:"בדקנו את האפליקציה כשמצאנו את הבאג.", c:"tech"},
      {e:"She was crying, but she was smiling too.", h:"היא בכתה, אבל גם חייכה.", c:"feel"},
      {e:"Every summer, we would drive to the north.", h:"כל קיץ היינו נוסעים לצפון.", c:"travel"},
      {e:"I had never tasted anything like it.", h:"מעולם לא טעמתי משהו כזה.", c:"food"},
      {e:"When the teacher came in, the students were laughing.", h:"כשהמורה נכנסה, התלמידים צחקו.", c:"learn"},
      {e:"I was about to give up when someone said yes.", h:"עמדתי לוותר כשמישהו אמר כן.", c:"work"},
      {e:"By then, I had already sent forty emails.", h:"עד אז כבר שלחתי ארבעים מיילים.", c:"work"},
      {e:"The sun was setting, and the beach was empty.", h:"השמש שקעה, והחוף היה ריק.", c:"fun"},
      {e:"I didn't recognize him because he had grown a beard.", h:"לא זיהיתי אותו כי הוא גידל זקן.", c:"friends"},
      {e:"My mom was working two jobs at the time.", h:"אימא שלי עבדה בשתי עבודות באותה תקופה.", c:"home"},
      {e:"We had been friends for years before we started the company.", h:"היינו חברים שנים לפני שהקמנו את החברה.", c:"work"}
    ]
  },
  {
    id: "hook",
    name: "לבנות סיפור: So there I was…",
    tag: "So there I was… / Suddenly… / And that's when… / It turned out that… / Looking back…",
    goal: "לבנות סיפור עם פתיחה שתופסת, מתח, תפנית וסוף עם לקח, בעזרת הביטויים שמספרי סיפורים באנגלית משתמשים בהם.",
    train: [["And that's when","rest","ואז, ברגע הזה"],["I","subj","מי"],["realized","v2","הבנתי"],["something.","rest","השאר"]],
    hint: ["פתיחה: So there I was… / I'll never forget the day… / Picture this:","מתח: Suddenly, … / Just as I was…, … / And then it hit me.","תפנית: And that's when… / It turned out that… / To my surprise, …","סוף: In the end, … / Long story short, … / Looking back, … / The lesson I learned was…"],
    dis: ["to","me","of","the"],
    chunks: [
      {e:"So there I was, …", h:"אז הנה אני, …"},
      {e:"I'll never forget the day …", h:"לעולם לא אשכח את היום ש…"},
      {e:"And that's when …", h:"ובדיוק אז …"},
      {e:"It turned out that …", h:"התברר ש…"},
      {e:"And then it hit me.", h:"ואז זה הכה בי."},
      {e:"Long story short, …", h:"בקיצור, …"},
      {e:"Looking back, …", h:"במבט לאחור, …"},
      {e:"The lesson I learned was …", h:"הלקח שלמדתי היה …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "לסיפור יש צורה: פתיחה, מתח, תפנית וסוף. לכל שלב יש ביטויים קבועים באנגלית, שאומרים לקהל איפה הוא נמצא בסיפור.",
        "השומע לא צריך לחשוב ״לאן זה הולך?״. הביטויים מובילים אותו, והוא יכול פשוט ליהנות."
      ]},
      {h:"פתיחה", p:[
        "So there I was, standing in front of 300 people with no slides (אז הנה אני, עומד מול 300 איש בלי שקפים).",
        "I'll never forget the day I got that email (לעולם לא אשכח את היום שבו קיבלתי את המייל ההוא).",
        "Picture this: it's three in the morning, and the server is down (תארו לעצמכם: שלוש בלילה, והשרת נפל).",
        "שלוש הפתיחות מתחילות ברגע אחד מסוים, באמצע מה שקרה. הקהל שואל את עצמו מיד ״ומה קרה אז?״. ״נולדתי ב…״ לא מעורר שאלה כזאת."
      ]},
      {h:"מתח", p:[
        "Suddenly, the lights went out (פתאום האורות כבו). Out of nowhere, a dog ran onto the stage (משום מקום, כלב רץ אל הבמה).",
        "Just as I was about to give up, the phone rang (בדיוק כשעמדתי להתייאש, הטלפון צלצל). was about to הוא ״עמדתי ל…״.",
        "And then it hit me (ואז נפל לי האסימון). מתאים לרגע שבו אתה מבין משהו בבת אחת."
      ]},
      {h:"תפנית", p:[
        "And that's when I realized… (ובדיוק אז הבנתי…). And that's when everything changed (ובדיוק אז הכול השתנה).",
        "It turned out that הוא ״התברר ש…״: It turned out that the 'bug' was a feature (התברר שה״באג״ היה תכונה). אפשר גם עם to be: It turned out to be the best decision of my life (זו התבררה כהחלטה הכי טובה בחיי).",
        "To my surprise, … (להפתעתי…). Little did I know that… (לא היה לי מושג ש…). שניהם אומרים לקהל: תתכוננו להפתעה."
      ]},
      {h:"סוף", p:[
        "In the end, we launched two weeks late, but it worked (בסוף השקנו באיחור של שבועיים, אבל זה הצליח).",
        "Long story short, we got the deal (בקיצור, סגרנו את העסקה). אומרים אותו כשרוצים לדלג על הפרטים ולהגיע לסוף.",
        "Looking back, it was the best thing that ever happened to us (במבט לאחור, זה היה הדבר הכי טוב שקרה לנו).",
        "The lesson I learned was simple: ask for help early (הלקח שלמדתי היה פשוט: לבקש עזרה מוקדם)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״בסופו של דבר״ יוצא In the end of the day. יש שני ביטויים, ואסור לערבב אותם: In the end (בסוף, מה שקרה לבסוף), ו־At the end of the day (בשורה התחתונה, מה שחשוב באמת).",
        "״התברר לי ש…״ יוצא It turned out to me that. באנגלית אין ״לי״: It turned out that…"
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "סיפור בלי ביטויי מעבר נשמע כמו דוח: ואז זה, ואז זה.",
        "סיפור עם So there I was… And that's when… Looking back… נשמע כמו מישהו שיודע לספר, והקהל נשען קדימה."
      ]}
    ],
    bridges: [
      {h:"אז הנה אני, מול 300 איש בלי שקפים", e:"So there I was, standing in front of 300 people with no slides.", n:"מכניס את הקהל ישר לאמצע. there כאן לא אומר ״שם״, אלא ״תראו אותי ברגע הזה״."},
      {h:"ובדיוק אז הבנתי משהו", e:"And that's when I realized something.", n:"כל מה שהיה קודם הוא הכנה, ועכשיו בא השינוי. עצור שנייה לפני המשפט."},
      {h:"התברר שהבאג היה בעצם פיצ׳ר", e:"It turned out that the bug was actually a feature.", n:"״התברר ש…״: גילינו משהו שהיה נכון כל הזמן. תמיד עם It בהתחלה, ו־turned out בלי was לפניו."},
      {h:"לעולם לא אשכח את היום שבו קיבלתי את המייל", e:"I'll never forget the day I got that email.", n:"never באמצע: I'll never forget. the day I got בלי that, וזה נשמע טבעי."},
      {h:"בקיצור, קיבלנו את העסקה", e:"Long story short, we got the deal.", n:"״סיפור ארוך, קצר״: מדלגים על הפרטים. עם פסיק אחריו, ואז הסוף."},
      {h:"במבט לאחור, זו הייתה ההחלטה הכי טובה", e:"Looking back, it was the best decision.", n:"Looking back הוא ״כשאני מסתכל אחורה״. אחריו מה שהבנת מאז."}
    ],
    pairs: [
      {a:["I was born in Haifa, and then I studied, and then…","(פתיחה משעממת)"], b:["So there I was, standing in front of 300 people with no slides.","אז הנה אני, מול 300 איש בלי שקפים."], w:"הפתיחה הראשונה מתחילה מהלידה, ולוקח זמן עד שקורה משהו. השנייה מתחילה באמצע הרגע המותח, והקהל רוצה מיד לדעת מה קרה אחר כך."},
      {a:["It turned out to me that it was a mistake.","(שגוי)"], b:["It turned out that it was a mistake.","התברר שזו הייתה טעות."], w:"״התברר לי ש…״ הוא פשוט It turned out that, בלי to me. הביטוי מספר מה התגלה בסוף, לכולם. אפשר גם בלי that, עם to be: It turned out to be a mistake (בסוף התברר שזו טעות)."},
      {a:["In the end of the day, it worked.","(שגוי)"], b:["In the end, it worked.","בסוף, זה עבד."], w:"In the end = בסוף. At the end of the day = בשורה התחתונה. לא מערבבים."},
      {a:["Then I understood.","ואז הבנתי."], b:["And that's when it hit me.","ובדיוק אז זה הכה בי."], w:"שני המשפטים אומרים ״ואז הבנתי״. השני מסמן לקהל שזה רגע התפנית של הסיפור: it hit me, כלומר ההבנה באה בבת אחת, כמו מכה."}
    ],
    examples: [
      {e:"So there I was, standing in front of 300 people with no slides.", h:"אז הנה אני, עומד מול 300 איש בלי שקפים.", c:"work"},
      {e:"And that's when I realized something.", h:"ובדיוק אז הבנתי משהו.", c:"feel"},
      {e:"It turned out that the bug was actually a feature.", h:"התברר שהבאג היה בעצם פיצ׳ר.", c:"tech"},
      {e:"I'll never forget the day I got that email.", h:"לעולם לא אשכח את היום שבו קיבלתי את המייל הזה.", c:"work"},
      {e:"Long story short, we got the deal.", h:"בקיצור, קיבלנו את העסקה.", c:"work"},
      {e:"Looking back, it was the best decision.", h:"במבט לאחור, זו הייתה ההחלטה הכי טובה.", c:"feel"},
      {e:"Suddenly, the lights went out.", h:"פתאום, האורות כבו.", c:"home"},
      {e:"Just as I was about to give up, the phone rang.", h:"בדיוק כשעמדתי לוותר, הטלפון צלצל.", c:"work"},
      {e:"And then it hit me: I had the wrong date.", h:"ואז זה הכה בי: היה לי תאריך לא נכון.", c:"travel"},
      {e:"Picture this: it's three in the morning, and the server is down.", h:"תדמיינו: שלוש לפנות בוקר, והשרת נפל.", c:"tech"},
      {e:"To my surprise, the kids loved it.", h:"להפתעתי, הילדים אהבו את זה.", c:"home"},
      {e:"In the end, we launched two weeks late.", h:"בסוף, השקנו באיחור של שבועיים.", c:"work"},
      {e:"The lesson I learned was simple: ask for help early.", h:"הלקח שלמדתי היה פשוט: לבקש עזרה מוקדם.", c:"learn"},
      {e:"It turned out to be the best trip of our lives.", h:"התברר שזה היה הטיול הכי טוב בחיים שלנו.", c:"travel"},
      {e:"Out of nowhere, a dog ran onto the stage.", h:"משום מקום, כלב רץ אל הבמה.", c:"fun"},
      {e:"That's how it all started.", h:"ככה הכול התחיל.", c:"work"},
      {e:"Fast forward five years, and we have two hundred clients.", h:"קפיצה של חמש שנים קדימה, ויש לנו מאתיים לקוחות.", c:"work"},
      {e:"I remember it like it was yesterday.", h:"אני זוכר את זה כאילו זה היה אתמול.", c:"feel"},
      {e:"And that's when everything changed.", h:"ובדיוק אז הכול השתנה.", c:"feel"},
      {e:"It turned out that the restaurant was closed on Mondays.", h:"התברר שהמסעדה סגורה בימי שני.", c:"food"},
      {e:"The next morning, I called her and said yes.", h:"למחרת בבוקר, התקשרתי אליה ואמרתי כן.", c:"friends"},
      {e:"Believe it or not, it worked.", h:"תאמינו או לא, זה עבד.", c:"daily"},
      {e:"Looking back, I wouldn't change a thing.", h:"במבט לאחור, לא הייתי משנה כלום.", c:"feel"},
      {e:"To cut a long story short, we missed the flight.", h:"כדי לקצר, פספסנו את הטיסה.", c:"travel"},
      {e:"It all started with a simple question.", h:"הכול התחיל משאלה פשוטה.", c:"learn"},
      {e:"A few minutes later, the principal walked in.", h:"כמה דקות אחר כך, המנהלת נכנסה.", c:"learn"},
      {e:"Then something strange happened.", h:"ואז קרה משהו מוזר.", c:"daily"},
      {e:"Long story short, I'm now a vegetarian.", h:"בקיצור, אני עכשיו צמחוני.", c:"food"},
      {e:"I had no idea what I was doing.", h:"לא היה לי מושג מה אני עושה.", c:"feel"},
      {e:"And the rest, as they say, is history.", h:"והשאר, כמו שאומרים, היסטוריה.", c:"fun"},
      {e:"In the end, it wasn't about the money at all.", h:"בסוף, זה בכלל לא היה עניין של כסף.", c:"work"},
      {e:"So that's my story. Now let me tell you why it matters.", h:"אז זה הסיפור שלי. עכשיו תנו לי לספר לכם למה זה חשוב.", c:"learn"}
    ]
  }
  ],
  traps: [
    {t:"stry", h:"לימדתי שיעור כשהטלפון צלצל.", w:"When I taught a class, the phone rang.", o:["I was teaching a class when the phone rang.","When I taught a class, the phone rang.","I was teaching a class when the phone was ringing."],
     y:"הפעולה הארוכה, שנקטעה, באה ב־was + ing: I was teaching. האירוע הקצר שקטע אותה בא בעבר פשוט: the phone rang. When I taught, the phone rang נשמע כאילו לימדת ומיד אחר כך הטלפון צלצל. was ringing הופך גם את האירוע הקצר לרקע."},
    {t:"stry", h:"מעולם לא דיברתי מול קהל לפני כן (בסיפור על העבר).", w:"I never spoke in public before.", o:["I had never spoken in public before.","I never spoke in public before.","I have never spoken in public before."],
     y:"בסיפור שכבר נמצא בעבר, מה שקרה (או לא קרה) עוד לפני כן בא עם had + הצורה השלישית: I had never spoken. I have never spoken מדבר על החיים שלך עד היום, ולא עד הרגע בסיפור. I never spoke מובן, אבל לא מסמן את השכבה של ״עוד קודם״."},
    {t:"stry", h:"כשהגעתי, הפגישה כבר התחילה.", w:"When I arrived, the meeting already started.", o:["When I arrived, the meeting had already started.","When I arrived, the meeting already started.","When I was arriving, the meeting has already started."],
     y:"״כבר״ לפני רגע אחר בעבר: had already + הצורה השלישית. When I arrived, the meeting already started נשמע כאילו הפגישה התחילה בדיוק כשהגעת. has already מחבר להווה, ולא מתאים לסיפור על העבר. ו־was arriving מאריך פעולה קצרה."},
    {t:"stry", h:"כל יום שישי סבא שלי היה מכין מרק.", w:"Every Friday, my grandfather was making soup.", o:["Every Friday, my grandfather would make soup.","Every Friday, my grandfather was making soup.","Every Friday, my grandfather would made soup."],
     y:"הרגל שחזר בעבר: would + פועל בבסיס (would make), או used to make. was making אומר שהוא היה באמצע, ברגע אחד מסוים, ולא שזה חזר כל שבוע. אחרי would הפועל בבסיס: make, ולא made."},
    {t:"stry", h:"בזמן שבישלתי, החשמל הלך.", w:"While I cooked, the lights were going out.", o:["While I was cooking, the lights went out.","While I cooked, the lights were going out.","While I was cook, the lights went out."],
     y:"while בא עם הפעולה הארוכה, ב־was + ing: While I was cooking. האירוע הקצר (החשמל הלך) בעבר פשוט: went out. אחרי was צריך ing: was cooking, ולא was cook. התבנית: ארוך ב־ing, קצר בעבר פשוט. גם While I cooked, the lights were going out הופך את התפקידים: החשמל נשמע ארוך, והבישול קצר."},
    {t:"stry", h:"עד שהגענו, כולם כבר הלכו.", w:"Until we arrived, everyone already left.", o:["By the time we got there, everyone had left.","Until we arrived, everyone already left.","By the time we got there, everyone has left."],
     y:"״עד ש…״ במובן של ״כשסוף סוף…״: By the time, ולא until. ומה שקרה לפני כן: had left. until מתאר המתנה שנמשכת עד רגע מסוים, וזו משמעות אחרת. has left מחבר להווה ולא מתאים לסיפור."},
    {t:"hook", h:"התברר שהבאג היה בעצם פיצ׳ר.", w:"It turned out to me that the bug was a feature.", o:["It turned out that the bug was actually a feature.","It turned out to me that the bug was a feature.","It was turned out that the bug was a feature."],
     y:"״התברר ש…״: It turned out that…, בלי to me. בעברית ״התברר לי״, ולכן מוסיפים to me. turn out לא בא בסביל: It was turned out שגוי. אפשר גם It turned out to be a feature. כלל קצר: It turned out, בלי was ובלי to me."},
    {t:"hook", h:"בסוף, זה עבד.", w:"In the end of the day, it worked.", o:["In the end, it worked.","In the end of the day, it worked.","At the end, it worked."],
     y:"״בסוף״ של סיפור: In the end. At the end of the day הוא ביטוי אחר: ״בשורה התחתונה״. In the end of the day מערבב את שניהם, ולא קיים. At the end לבד צריך המשך: at the end of the movie."},
    {t:"hook", h:"בקיצור, קיבלנו את העסקה (בסוף הסיפור).", w:"For short, we got the deal.", o:["Long story short, we got the deal.","For short, we got the deal.","In short story, we got the deal."],
     y:"״בקיצור״ בסוף סיפור: Long story short, או To cut a long story short. For short מתאר קיצור של שם (Daniel, or Dan for short). In short story לא קיים. אפשר גם In short, אבל הוא רשמי יותר."},
    {t:"hook", h:"ובדיוק אז הבנתי משהו.", w:"And that's when that I realized something.", o:["And that's when I realized something.","And that's when that I realized something.","And that's when I was realize something."],
     y:"And that's when… הוא הביטוי הקבוע לרגע התפנית בסיפור. אחרי when לא מוסיפים that. realize (הבנתי פתאום) מדויק יותר מ־understand לרגע של הבנה. was realize מחבר be עם פועל בבסיס, וזה שגוי."},
    {t:"hook", h:"לעולם לא אשכח את היום שבו קיבלתי את המייל.", w:"I will never forget the day that in it I got the email.", o:["I'll never forget the day I got that email.","I will never forget the day that in it I got the email.","I never forget the day I got that email."],
     y:"אחרי the day אפשר להמשיך ישר: the day I got the email (או the day when). that in it הוא תרגום של ״שבו״ ולא קיים באנגלית. I never forget הוא הרגל בהווה, ולא הבטחה לעתיד: I'll never forget."},
    {t:"hook", h:"במבט לאחור, זו הייתה ההחלטה הכי טובה.", w:"In a look back, it was the most good decision.", o:["Looking back, it was the best decision.","In a look back, it was the most good decision.","Look back, it was the best decision."],
     y:"״במבט לאחור״: Looking back, עם ing, בתחילת המשפט. In a look back הוא תרגום מילולי. Look back לבדו נשמע כמו פקודה (״תסתכל אחורה״). ו״הכי טוב״ הוא the best, ולא the most good."}
  ],
  choose: [
    {t:"stry", s:"I was teaching a class when the phone ___.", o:["rang","was ringing","rings"], y:"התשובה: rang. האירוע הקצר שקטע את הפעולה הארוכה בא בעבר פשוט. was ringing הופך אותו לרקע, ו־rings הוא הווה."},
    {t:"stry", s:"I had never ___ in public before.", o:["spoken","spoke","speak"], y:"התשובה: spoken. had + צורה שלישית. spoke היא הצורה השנייה (עבר פשוט), ו־speak היא הבסיס. had מחזיר אחורה בסיפור."},
    {t:"stry", s:"When I arrived, the meeting had ___ started.", o:["already","yet","still"], y:"התשובה: already. had already + הצורה השלישית הוא ״כבר״, לפני רגע אחר בעבר. yet בא בשלילה ובשאלה, ו־still פירושו עדיין."},
    {t:"stry", s:"When I was a kid, my grandfather ___ make soup every Friday.", o:["would","was","will"], y:"התשובה: would. would + בסיס = הרגל בעבר, בסיפור. was make שגוי, ו־will מדבר על העתיד, וכאן הסיפור בעבר (When I was a kid). אפשר גם used to make."},
    {t:"stry", s:"While I ___ cooking, the lights went out.", o:["was","am","did"], y:"התשובה: was. while + was + ing לפעולה הארוכה. am הוא הווה, ו־did לא בא לפני ing. האירוע הקצר בעבר פשוט."},
    {t:"stry", s:"By the time we got there, everyone ___ left.", o:["had","has","was"], y:"התשובה: had. By the time + עבר, ואז had + הצורה השלישית למה שקרה קודם. has מחבר להווה, ו־was left הוא סביל במשמעות אחרת."},
    {t:"stry", s:"We ___ driving to Eilat when the car broke down.", o:["were","was","are"], y:"התשובה: were. עם we בא were, לפני ing. was מתאים ל־I, he, she ו־it, ו־are הוא הווה. הנסיעה היא הרקע, והתקלה היא האירוע."},
    {t:"hook", s:"It turned ___ that the bug was a feature.", o:["out","to","up"], y:"התשובה: out. It turned out that… = התברר ש…. turned to ו־turned up הם ביטויים אחרים, במשמעויות אחרות."},
    {t:"hook", s:"And that's ___ I realized something.", o:["when","then","what"], y:"התשובה: when. And that's when… = ובדיוק אז. then לא מתחבר כך אחרי that's, ו־what משנה את המשמעות."},
    {t:"hook", s:"___ story short, we got the deal.", o:["Long","Short","In"], y:"התשובה: Long. Long story short = בקיצור, בסוף סיפור. Short story short ו־In story short לא קיימים."},
    {t:"hook", s:"___ back, it was the best decision.", o:["Looking","Look","Looked"], y:"התשובה: Looking. Looking back, … = במבט לאחור, עם ing. Look back נשמע כמו פקודה, ו־Looked back הוא עבר פשוט."},
    {t:"hook", s:"Just as I was about to give ___, the phone rang.", o:["up","down","on"], y:"התשובה: up. give up = לוותר. give down ו־give on לא קיימים. (יש גם give in, ופירושו להיכנע.) about to = עמדתי ל…."},
    {t:"hook", s:"I'll never forget the ___ I got that email.", o:["day","day that in it","day in which that"], y:"התשובה: day. the day I got… = היום שבו קיבלתי. אפשר גם the day when, אבל לא that in it, שהוא תרגום של ״שבו״."},
    {t:"hook", s:"In the ___, we launched two weeks late.", o:["end","end of","finish"], y:"התשובה: end. In the end = בסוף. In the end of לא מתאים בלי המשך, ו־In the finish לא קיים, גם אם בעברית ״בגמר״."}
  ],
  meaning: [
    {t:"stry", e:"I was teaching a class when the phone rang.", o:["הייתי באמצע שיעור, והטלפון צלצל","לימדתי שיעור אחרי שהטלפון צלצל","לימדתי שיעור על טלפונים"], y:"was teaching היא פעולה ארוכה שהייתה באמצע. rang הוא אירוע קצר שקטע אותה. הסדר: השיעור כבר התחיל, ואז הטלפון."},
    {t:"stry", e:"When I arrived, the meeting had already started.", o:["כשהגעתי, הפגישה כבר הייתה בעיצומה","הפגישה התחילה בדיוק כשהגעתי","הגעתי לפני שהפגישה התחילה"], y:"had already started: הפגישה התחילה לפני שהגעתי. אם היא הייתה מתחילה ברגע ההגעה, היה כתוב the meeting started."},
    {t:"stry", e:"Every Friday, my grandfather would make soup.", o:["כל יום שישי סבא שלי היה מכין מרק (הרגל)","סבא שלי היה רוצה להכין מרק","סבא שלי יכין מרק ביום שישי"], y:"would כאן הוא הרגל בעבר, בסיפור או בזיכרון. זה לא דמיון, לא רצון, ולא עתיד. אפשר גם used to make. ״היה רוצה להכין״ הוא would like to make, ו״יכין״ הוא will make."},
    {t:"stry", e:"I didn't recognize him because he had grown a beard.", o:["לא זיהיתי אותו, כי לפני כן הוא גידל זקן","לא זיהיתי אותו, והוא התחיל לגדל זקן","הוא לא זיהה אותי בגלל הזקן שלי"], y:"had grown: הזקן גדל לפני הפגישה, וזו הסיבה שלא זיהיתי אותו. had מחזיר אחורה, לפני הרגע בסיפור."},
    {t:"hook", e:"It turned out that the bug was actually a feature.", o:["התברר שהבאג היה בעצם פיצ׳ר","הבאג הפך לפיצ׳ר","כיבינו את הבאג"], y:"It turned out that = התברר ש…: הבנו משהו שלא ידענו קודם. זה לא אומר שמשהו השתנה, ו־turn out לא קשור לכיבוי. ״הפך לפיצ׳ר״ הוא The bug turned into a feature, ו״כיבינו״ הוא We turned it off. שלוש מילים קטנות, שלוש משמעויות."},
    {t:"hook", e:"And then it hit me.", o:["ואז הבנתי פתאום","ואז משהו פגע בי","ואז הוא הרביץ לי"], y:"it hit me = הבנתי פתאום, זה הכה בי. אין כאן מכה אמיתית: זה רגע של הבנה בסיפור, ממש לפני התפנית. כשיש אדם שמכה, אומרים He hit me. כש־it מכה, בדרך כלל זו מחשבה."},
    {t:"hook", e:"Long story short, we got the deal.", o:["בקיצור, קיבלנו את העסקה","זה סיפור ארוך וקצר","העסקה הייתה קצרה"], y:"Long story short = בקיצור, מדלגים על הפרטים ועוברים לסוף. משתמשים בו לקראת סוף הסיפור, ולא בהתחלה. ״העסקה הייתה קצרה״ הוא The deal was short."},
    {t:"hook", e:"And the rest, as they say, is history.", o:["והשאר, כמו שאומרים, ידוע","השאר היה בשיעור היסטוריה","כולם אומרים שזה היסטורי"], y:"the rest is history = והשאר ידוע: הסוף מוכר, ולא צריך לספר אותו. סיום קלאסי לסיפור הצלחה, עם חיוך. ״היסטורי״ כתיאור הוא historic. history כאן הוא פשוט ״מה שכולם כבר יודעים״."}
  ],
  scene: {
    who: "Sam · podcast host",
    intro: "סאם, מגיש פודקאסט על חינוך וטכנולוגיה, מראיין אותך לקראת הכנס. הוא מבקש את הסיפור שלך, ולא מספרים. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: I was teaching… when… מציב רקע ורגע, I had never… מחזיר אחורה, And that's when… מסמן תפנית, ו־Looking back… סוגר את הסיפור.",
    q: [
      {e:"Take me back. Where were you when you got the idea?", h:"אמור שלימדת כיתה ו׳ כשתלמיד שאל שאלה.", m:"I was teaching a sixth-grade class when a student asked me a question."},
      {e:"What was the question?", h:"אמור שהוא שאל למה אף אחד לא שם לב שהוא לא מבין.", m:"He asked why nobody had noticed that he didn't understand."},
      {e:"Wow. And how did that feel?", h:"אמור שמעולם לא הרגשת כל כך חסר אונים.", m:"I had never felt so helpless."},
      {e:"So what happened next?", h:"סמן תפנית: ובדיוק אז החלטת לבנות את הכלי.", m:"And that's when I decided to build the tool."},
      {e:"Was it easy?", h:"אמור שהתברר שזה הרבה יותר קשה ממה שחשבת.", m:"It turned out that it was much harder than I thought."},
      {e:"Any regrets?", h:"סגור: במבט לאחור, לא היית משנה כלום.", m:"Looking back, I wouldn't change a thing."}
    ]
  }
});
