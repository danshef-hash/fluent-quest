/* World 1, unit 2: my day. Present simple: habits and facts, the -s with he / she / it, and negatives with don't / doesn't. */
window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u1b", world: 1, order: 2,
  chapter: "עולם 1 · נחיתה",
  title: "מה אני עושה בכל יום",
  story: "עברת לדירה בניו יורק. השכנה מהקומה למעלה, שרה, עוצרת אותך במסדרון ורוצה להכיר: מה אתה עושה, איך נראה היום שלך, מה אתה אוהב ומה לא. בסוף היחידה תספר על השגרה שלך בלי לחשוב איזה זמן לבחור.",
  goals: [
    "לספר על השגרה וההרגלים שלך: I work in Tel Aviv. I usually wake up at seven.",
    "לספר על אחרים, עם ה־s במקום: She works from home. He goes to the gym.",
    "להגיד מה לא קורה: I don't eat meat. She doesn't work on Fridays.",
    "לבחור בין be לבין do בשלילה: I'm not tired, but I don't sleep well.",
    "להגיד כמה פעמים: always, usually, often, sometimes, never, twice a week"
  ],
  coach: "World 1 (A1), unit 'My day': present simple for habits, routines and permanent facts (I work in Tel Aviv. She works from home. Water boils at 100 degrees.), the third-person -s with spelling (works, watches, goes, studies, has), frequency adverbs before the main verb but after be (I usually drink coffee / I'm always late), time phrases at the end (every day, on Mondays, twice a week), and negatives with don't / doesn't + base verb (I don't know. She doesn't work on Fridays.), never without don't, and the be/do contrast (I'm not tired / I don't sleep well). Typical Hebrew-speaker errors: adding be before a verb (I am live, She is work), dropping the -s (She work), double -s (She doesn't works), 'I not like', 'I'm not understand', 'I don't never', 'There is no time to me' instead of I don't have time.",
  ctx: {work:"עבודה",tech:"טכנולוגיה",travel:"טיולים",food:"אוכל",home:"בית ומשפחה",friends:"חברים",fun:"פנאי",feel:"רגשות",learn:"לימודים",daily:"יומיום"},
  mission: "w1",
  tools: [
  {
    id: "ps",
    name: "הרגלים ועובדות",
    tag: "I work / She works",
    dis: ["am","is","does"],
    goal: "לספר מה אתה עושה בדרך כלל, מה חוזר על עצמו, ומה נכון תמיד.",
    train: [["She","subj","מי"],["works","v","פועל + s"],["from home","rest","השאר"]],
    hint: ["משהו שחוזר (כל יום, בדרך כלל) או עובדה קבועה? הפועל לבד: I work, they live","עם he, she, it (או אדם אחד, או דבר אחד) מוסיפים s לפועל: she works, he goes, it costs","פועל רגיל בא בלי am, is, are: I live, ולא I am live","always, usually, never: לפני הפועל: I usually drink coffee"],
    chunks: [
      {e:"I live in …", h:"אני גר ב…", n:"הפועל live מספיק לבדו, בלי am לפניו. לא I am live."},
      {e:"I work at … / I work as a …", h:"אני עובד ב… (מקום) / אני עובד כ… (תפקיד)", n:"at לפני המקום, ו־as a לפני התפקיד: I work at a school. I work as a teacher."},
      {e:"I usually …", h:"בדרך כלל אני …", n:"usually (בדרך כלל) בא בין I לבין הפועל: I usually wake up at seven."},
      {e:"every day / every morning", h:"כל יום / כל בוקר", n:"בסוף המשפט, בלי שום מילה לפניהם: לא in every day."},
      {e:"on Mondays / on the weekend", h:"בימי שני / בסוף השבוע", n:"on לפני ימים, וה־s ב־Mondays אומרת ״בכל יום שני״."},
      {e:"once / twice / three times a week", h:"פעם / פעמיים / שלוש פעמים בשבוע", n:"a כאן פירושה ״ב…״ או ״לכל״: once a week הוא פעם בשבוע."},
      {e:"He has … / She goes … / It does …", h:"יש לו … / היא הולכת … / זה עושה …", n:"שלושת אלה משנים צורה עם he, she, it: have הופך ל־has, go ל־goes, do ל־does."},
      {e:"I like … / I love … / I hate …", h:"אני אוהב … / אני מת על … / אני שונא …", n:"אחריהם דבר (I like coffee) או פעולה עם ing (I like cooking)."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "הפועל לבד, בלי קרונות לפניו, מתאר שני סוגים של דברים: דברים שחוזרים על עצמם (הרגלים, שגרה: I drink coffee every morning) ודברים שנכונים באופן קבוע (איפה גרים, מה עושים בעבודה, עובדות: I live near Tel Aviv. She works in a hospital. Water boils at 100 degrees).",
        "בספרים קוראים לזה present simple. אצלנו זו הרכבת הכי קצרה שיש: מי שעושה, ואחריו הפועל. אין שום קרון לפני הפועל.",
        "מבחן פשוט: אם אפשר להוסיף בעברית ״בדרך כלל״, ״תמיד״ או ״כל יום״ בלי לשנות את המשמעות, זה הכלי הזה."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + פועל (עם s אחרי he, she, it) + השאר",
        "עם I, you, we, they, או כמה אנשים: הפועל בדיוק כמו במילון: I work, you live, they speak, my parents live.",
        "עם he, she, it, או אדם אחד או דבר אחד: מוסיפים s לפועל: she works, he lives, it costs, my brother plays, the bus leaves.",
        "מבחן: אם אפשר להחליף את מי שעושה ב־he, she או it, מוסיפים s. את my manager אפשר להחליף ב־he, ולכן My manager sends. את the store אפשר להחליף ב־it, ולכן The store opens."
      ]},
      {h:"איך מוסיפים את ה־s", p:[
        "ברוב הפעלים פשוט מוסיפים s בסוף: work ← works · live ← lives · like ← likes.",
        "אחרי s, sh, ch, x ו־o מוסיפים es: watches, finishes, teaches, goes, does. בלי ה־e היה קשה להגות את ה־s.",
        "פועל שנגמר ב־y: מסתכלים על האות שלפניה. אם היא עיצור, ה־y מתחלפת ב־ies: study ← studies, try ← tries. אם היא תנועה (a, e, o, u), פשוט מוסיפים s: play ← plays, buy ← buys.",
        "חריג אחד חשוב: have הופך ל־has, ולא ל־haves. He has two kids (יש לו שני ילדים).",
        "בהגייה הסיומת נשמעת s (works), z (lives) או ״איז״ אחרי ch, sh ו־s (watches, finishes)."
      ]},
      {h:"בלי am, is, are לפני פועל", p:[
        "בעברית ״אני גר״: ״גר״ הוא כבר הפועל. ישראלים רבים, אחרי שלמדו ש״אני״ באנגלית הוא I am, מוסיפים am לפני כל פועל: I am live, She is work. זו טעות נפוצה מאוד.",
        "be בא רק כשאין פועל אחר במשפט (I'm tired, She's a nurse). כשיש פועל של פעולה או הרגל (live, work, like, drink), הוא עומד לבד: I live, she works.",
        "בעולם 2 נלמד מבנה שבו be ופועל באים ביחד (I'm working), אבל אז הפועל מסתיים ב־ing ופירושו ״עכשיו, בתהליך״. I am work בלי ing לא קיים."
      ]},
      {h:"כמה פעמים: always, usually, never", p:[
        "המילים always (תמיד), usually (בדרך כלל), often (לעתים קרובות), sometimes (לפעמים) ו־never (אף פעם) נכנסות לפני הפועל: I usually drink coffee. She never eats meat.",
        "עם am, is ו־are הן באות אחריהם, לא לפניהם: I'm always late (אני תמיד מאחר). He's usually at home (הוא בדרך כלל בבית).",
        "ביטויים ארוכים של זמן באים בסוף המשפט: every day, on Mondays, twice a week. I go to the gym twice a week.",
        "sometimes גמישה, ואפשר גם בתחילת המשפט: Sometimes I cook.",
        "המילה הקטנה לפני הזמן קבועה: in לחלקי היום (in the morning, in the evening), on לימים (on Monday, on Fridays), at לשעות (at seven), וגם at night. לפני every לא בא כלום: every day."
      ]},
      {h:"״יש לי״: I have, he has", p:[
        "״יש לי רכב״ בנוי בעברית בלי פועל. באנגלית זה הפועל have, ולכן כל הכללים של הכלי הזה חלים עליו: I have a car, he has a car.",
        "גם דבר או מקום יכולים ״להחזיק״: I have a meeting every Monday (יש לי פגישה כל יום שני). The hotel has a pool (יש בריכה במלון).",
        "There is to me לא קיים באנגלית. פרטים נוספים ביחידה ״יש ואין״."
      ]},
      {h:"שגרה מול עכשיו", p:[
        "בעברית ״אני עובד מהבית״ יכול להיות גם ״בדרך כלל״ וגם ״היום, ברגע הזה״. באנגלית אלה שני מבנים שונים: I work from home (באופן קבוע) מול I'm working from home today (היום, באופן זמני).",
        "את המבנה של ״עכשיו״ (be + ing) נלמד בעולם 2. בינתיים הכלל פשוט: שגרה, הרגל או עובדה קבועה: הפועל לבד.",
        "יש פעלים שמתארים מצב ולא פעולה (know, like, want, need, have): הם כמעט תמיד באים לבד, גם כשמדברים על עכשיו: I know him. I need help."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית הפועל משתנה לפי מי שעושה (גר, גרה, גרים), אבל בהווה לא חושבים על זה כעל ״סיומת״. באנגלית יש רק שינוי אחד, ה־s של he, she, it, ודווקא כי הוא קטן, קל לשכוח אותו.",
        "״אני אוהב״, ״אני גר״ ו״אני עייף״ נראים בעברית אותו דבר, ״אני״ ועוד מילה אחת. באנגלית צריך להפריד ביניהם. love ו־live הם פעלים, ולכן I love, I live. tired הוא תיאור, ולכן I'm tired."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "She work at a bank: יבין מיד, אבל ה־s החסרה היא אחת הטעויות הכי בולטות של מי שלומד אנגלית.",
        "I am live near Tel Aviv: נשמע שבור, ולפעמים מבלבל, כי השומע מחפש ing שלא הגיע.",
        "I drink always coffee: מובן, אבל המיקום של always נשמע זר."
      ]}
    ],
    bridges: [
      {h:"אני גר ליד תל אביב", e:"I live near Tel Aviv.", n:"live הוא כבר הפועל של המשפט. am היה מתאים רק אם לא היה פועל אחר."},
      {h:"היא עובדת בבנק", e:"She works at a bank.", n:"she היא אחת, ולכן work מקבל s. לפני מקום עבודה אומרים at."},
      {h:"בדרך כלל אני שותה קפה", e:"I usually drink coffee.", n:"״בדרך כלל״ בעברית בא בתחילת המשפט. באנגלית usually נכנס בין I לבין הפועל."},
      {h:"יש לו שני ילדים", e:"He has two kids.", n:"״יש לו״ הוא he has. have מתחלף ב־has עם he, she, it."},
      {h:"זה עולה 20 שקל", e:"It costs 20 shekels.", n:"it הוא אחד, ולכן cost מקבל s. בלי s המשפט יישמע כמו עבר: ״זה עלה״."},
      {h:"אני מכיר אותו", e:"I know him.", n:"להכיר מישהו הוא מצב ולא פעולה, ולכן הפועל בא לבד: I know, ולא I'm knowing."},
      {h:"אני הולך לחדר כושר פעמיים בשבוע", e:"I go to the gym twice a week.", n:"קודם מה עושים ולאן (go to the gym), ורק בסוף כמה פעמים. ״פעמיים ב…״ הוא twice a…"}
    ],
    pairs: [
      {a:["I work from home.","אני עובד מהבית (באופן קבוע)."], b:["I'm working from home today.","אני עובד מהבית היום (באופן זמני)."], w:"הפועל לבד (I work) אומר שזה הקבוע שלך. הצורה עם ing (I'm working) אומרת שזה רק עכשיו או רק היום. את הצורה הזאת תלמד בעולם 2."},
      {a:["I live in Haifa.","אני גר בחיפה."], b:["I'm in Haifa.","אני נמצא בחיפה (עכשיו)."], w:"live הוא פועל: שם הבית שלך, גם כשאתה בחו״ל. I'm in אומר רק איפה אתה נמצא ברגע הזה."},
      {a:["I usually drink coffee.","בדרך כלל אני שותה קפה."], b:["I'm usually tired.","בדרך כלל אני עייף."], w:"לפני פועל רגיל: usually drink. אחרי am, is, are: am usually. אותו סדר עובד גם עם always, often ו־never."},
      {a:["She works.","היא עובדת."], b:["They work.","הם עובדים."], w:"המשמעות זהה. ה־s רק מראה שמי שעושה הוא אחד (he, she, it). זה הפוך מהאינטואיציה: דווקא כשמדובר בכמה אנשים, אין s בפועל."}
    ],
    examples: [
      {e:"I work in Tel Aviv.", h:"אני עובד בתל אביב.", c:"work"},
      {e:"I live near Tel Aviv.", h:"אני גר ליד תל אביב.", c:"home", n:"הפועל live מספיק לבדו. לא מוסיפים am: לא I am live."},
      {e:"She works from home.", h:"היא עובדת מהבית.", c:"work", n:"מי שעושה הוא she, ולכן הפועל מקבל s: works."},
      {e:"He teaches math.", h:"הוא מלמד מתמטיקה.", c:"learn", n:"אחרי ch מוסיפים es ולא רק s, כי אחרת קשה לבטא את המילה: teach ← teaches."},
      {e:"My kids go to school at eight.", h:"הילדים שלי הולכים לבית הספר בשמונה.", c:"home"},
      {e:"My sister drinks tea every morning.", h:"אחותי שותה תה כל בוקר.", c:"food"},
      {e:"I usually wake up at seven.", h:"בדרך כלל אני מתעורר בשבע.", c:"daily", n:"usually (בדרך כלל) בא בין מי שעושה לבין הפועל: I usually wake up."},
      {e:"We eat dinner together.", h:"אנחנו אוכלים ארוחת ערב ביחד.", c:"food"},
      {e:"They speak Hebrew and English.", h:"הם מדברים עברית ואנגלית.", c:"friends"},
      {e:"The store opens at nine.", h:"החנות נפתחת בתשע.", c:"daily", n:"the store (החנות) הוא דבר אחד, כמו it, ולכן הפועל מקבל s: opens."},
      {e:"The bus leaves every ten minutes.", h:"האוטובוס יוצא כל עשר דקות.", c:"travel"},
      {e:"It costs 20 shekels.", h:"זה עולה 20 שקל.", c:"food", n:"מי שעושה הוא It, ולכן cost מקבל s: costs."},
      {e:"He has two kids.", h:"יש לו שני ילדים.", c:"home", n:"״יש לו״ הוא he has, כלומר ״הוא מחזיק״. have לא מקבל s רגילה, אלא הופך ל־has."},
      {e:"I have a meeting every Monday.", h:"יש לי פגישה כל יום שני.", c:"work"},
      {e:"She always takes the train.", h:"היא תמיד נוסעת ברכבת.", c:"travel", n:"always (תמיד) בא בין מי שעושה לבין הפועל, והפועל עדיין מקבל s: She always takes."},
      {e:"My brother plays basketball on Fridays.", h:"אחי משחק כדורסל בימי שישי.", c:"fun", n:"play נגמר ב־y שלפניה תנועה (a), ולכן פשוט מוסיפים s: play ← plays."},
      {e:"I often watch movies in English.", h:"לעתים קרובות אני רואה סרטים באנגלית.", c:"fun"},
      {e:"She watches the news every evening.", h:"היא צופה בחדשות כל ערב.", c:"daily", n:"אחרי ch מוסיפים es: watch ← watches. שומעים הברה נוספת, ״ווֹצ׳יז״."},
      {e:"He goes to the gym three times a week.", h:"הוא הולך לחדר כושר שלוש פעמים בשבוע.", c:"fun", n:"go מקבל es ולא רק s: go ← goes. הוא נשמע ״גוֹז״."},
      {e:"This app uses AI.", h:"האפליקציה הזאת משתמשת ב־AI.", c:"tech"},
      {e:"I use my phone for everything.", h:"אני משתמש בטלפון שלי לכל דבר.", c:"tech"},
      {e:"My manager sends a lot of emails.", h:"המנהל שלי שולח הרבה מיילים.", c:"work"},
      {e:"We start work at eight thirty.", h:"אנחנו מתחילים לעבוד בשמונה וחצי.", c:"work"},
      {e:"Water boils at 100 degrees.", h:"מים רותחים ב־100 מעלות.", c:"learn", n:"זו עובדה שתמיד נכונה, ולכן הפועל בא לבד, בלי is ובלי ing. water הוא it, ולכן boils."},
      {e:"I sometimes cook on the weekend.", h:"לפעמים אני מבשל בסוף השבוע.", c:"food"},
      {e:"My daughter loves pizza.", h:"הבת שלי מתה על פיצה.", c:"food"},
      {e:"He needs help with his English.", h:"הוא צריך עזרה עם האנגלית שלו.", c:"learn"},
      {e:"I feel tired in the morning.", h:"אני מרגיש עייף בבוקר.", c:"feel"},
      {e:"She gets up early.", h:"היא קמה מוקדם.", c:"daily"},
      {e:"They live in a small apartment.", h:"הם גרים בדירה קטנה.", c:"home"},
      {e:"I know a good restaurant.", h:"אני מכיר מסעדה טובה.", c:"food", n:"״מכיר״ הוא מצב ולא פעולה שרואים, ולכן אומרים I know ולא I'm knowing."},
      {e:"My friend works in a hospital.", h:"החבר שלי עובד בבית חולים.", c:"friends"},
      {e:"I want a new laptop.", h:"אני רוצה מחשב נייד חדש.", c:"tech"},
      {e:"Everybody makes mistakes.", h:"כולם עושים טעויות.", c:"feel", n:"everybody פירושו ״כולם״, אבל באנגלית מתייחסים אליו כמו לאדם אחד (he), ולכן makes."},
      {e:"He studies at night.", h:"הוא לומד בלילה.", c:"learn", n:"study נגמר ב־y שלפניה עיצור (d), ולכן ה־y מתחלפת ב־ies: study ← studies."},
      /* richer words, the same grammar */
      {e:"The company offers flexible hours.", h:"החברה מציעה שעות גמישות.", c:"work", r:1},
      {e:"I prefer direct feedback.", h:"אני מעדיף משוב ישיר.", c:"work", r:1},
      {e:"She manages a team of twelve people.", h:"היא מנהלת צוות של שנים־עשר אנשים.", c:"work", r:1},
      {e:"Most parents worry about screen time.", h:"רוב ההורים מודאגים מזמן מסך.", c:"home", r:1},
      {e:"The app installs updates every week.", h:"האפליקציה מתקינה עדכונים כל שבוע.", c:"tech", r:1},
      {e:"My wife handles the finances at home.", h:"אשתי מטפלת בכספים בבית.", c:"home", r:1},
      {e:"She always notices small changes.", h:"היא תמיד שמה לב לשינויים קטנים.", c:"learn", r:1},
      {e:"He explains complicated ideas in simple words.", h:"הוא מסביר רעיונות מסובכים במילים פשוטות.", c:"learn", r:1},
      {e:"This job requires patience.", h:"העבודה הזאת דורשת סבלנות.", c:"work", r:1},
      {e:"We share the responsibility equally.", h:"אנחנו חולקים את האחריות שווה בשווה.", c:"home", r:1},
      {e:"The museum attracts thousands of visitors.", h:"המוזיאון מושך אלפי מבקרים.", c:"travel", r:1},
      {e:"I usually avoid arguments.", h:"אני בדרך כלל נמנע מוויכוחים.", c:"feel", r:1},
      /* weekly fq-2026-12-18b */
      {e:"My manager meets clients on Tuesdays.", h:"המנהל שלי נפגש עם לקוחות בימי שלישי.", c:"work", r:1},
      {e:"I read the news on my phone before breakfast.", h:"אני קורא את החדשות בטלפון לפני ארוחת הבוקר.", c:"daily", r:1},
      {e:"She fixes computers for small businesses.", h:"היא מתקנת מחשבים לעסקים קטנים.", c:"tech", r:1, n:"אחרי x מוסיפים es ולא רק s, כי אחרת קשה לבטא את המילה: fix ← fixes."},
      {e:"My neighbor teaches physics at the university.", h:"השכן שלי מלמד פיזיקה באוניברסיטה.", c:"learn", r:1},
      {e:"The train to Haifa departs from platform four.", h:"הרכבת לחיפה יוצאת מרציף ארבע.", c:"travel", r:1},
      {e:"Our apartment has a view of the sea.", h:"לדירה שלנו יש נוף לים.", c:"home", r:1, n:"״יש ל…״ על דירה הוא has, כי דירה היא דבר אחד, כמו it. הפועל have הופך ל־has."},
      {e:"I often feel nervous before a presentation.", h:"לעתים קרובות אני מרגיש לחוץ לפני מצגת.", c:"feel", r:1},
      {e:"We usually split the bill at restaurants.", h:"בדרך כלל אנחנו מחלקים את החשבון במסעדות.", c:"food", r:1}
    ]
  },
  {
    id: "psn",
    name: "לא עושה: don't, doesn't",
    tag: "I don't… / She doesn't…",
    dis: ["not","no","isn't"],
    goal: "להגיד מה אתה לא עושה, מה לא קורה, ומה לא נכון באופן קבוע.",
    train: [["She","subj","מי"],["doesn't","do","does + not"],["work","v","פועל בבסיס"],["on Fridays","rest","השאר"]],
    hint: ["שלילה עם פועל רגיל: don't (I, you, we, they) או doesn't (he, she, it), ואחריו הפועל בצורת בסיס","אחרי doesn't הפועל בלי s: she doesn't work","יש be במשפט (tired, ready, at home)? not אחרי be, בלי do: I'm not","never כבר שלילית: I never eat, בלי don't"],
    chunks: [
      {e:"I don't know.", h:"אני לא יודע.", n:"משפט שלם. אפשר להוסיף על מה: I don't know him. I don't know the answer."},
      {e:"I don't understand.", h:"אני לא מבין.", n:"understand הוא פועל, ולכן השלילה היא עם don't. לא אומרים I'm not understand."},
      {e:"It doesn't matter.", h:"זה לא משנה.", n:"אומרים כדי להרגיע, כמו ״לא נורא״."},
      {e:"I don't mind.", h:"לא אכפת לי (מבחינתי זה בסדר).", n:"מנומס ונעים: מבחינתי זה בסדר גמור."},
      {e:"I don't have …", h:"אין לי …", n:"״אין לי״ = I don't have, ואחריו הדבר: I don't have time."},
      {e:"She doesn't …", h:"היא לא …", n:"ה־s של she כבר נמצאת בתוך doesn't, ולכן הפועל שאחריו בלי s: She doesn't work."},
      {e:"I never …", h:"אני אף פעם לא …", n:"never כבר אומר ״אף פעם לא״, ולכן לא מוסיפים don't: I never eat breakfast."},
      {e:"I don't really like …", h:"אני לא ממש אוהב …", n:"really אחרי don't מרכך: ״לא ממש אוהב״ ולא ״שונא״."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "כך אומרים שמשהו לא קורה בדרך כלל, או לא נכון באופן קבוע: I don't eat meat (זה ההרגל שלי). She doesn't work on Fridays (זו השגרה שלה). It doesn't matter (זה פשוט לא משנה).",
        "בכלי הקודם אמרת מה אתה עושה (I work). כאן אומרים מה לא: I don't work."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + don't / doesn't + פועל בבסיס + השאר",
        "עם I, you, we, they: don't, קיצור של do not. עם he, she, it: doesn't, קיצור של does not.",
        "הפועל שאחריהם תמיד בצורת בסיס, כלומר בדיוק כמו במילון, בלי s: I don't know, she doesn't know.",
        "בדיבור כמעט תמיד מקצרים. I do not know נשמע מודגש מאוד, כמעט כועס. ההגייה: don't נשמע ״דוֹנט״, ו־doesn't נשמע ״דַאזֶנט״."
      ]},
      {h:"ה־s עוברת ל־does", p:[
        "בחיוב ה־s יושבת על הפועל: She works. בשלילה היא עוברת ל־does (does הוא do עם s), ולכן הפועל חוזר לבסיס: She doesn't work.",
        "She doesn't works זה כמו להוסיף את ה־s פעמיים. הכלל: רק מילה אחת במשפט מקבלת את ה־s. אותו כלל יעבוד גם בשאלות: Does she work?"
      ]},
      {h:"למה צריך do בכלל", p:[
        "תחשוב על הרכבת. בשלילה, not נכנס מיד אחרי הקרון הראשון. ב־I'm not ready יש קרון (be), ו־not נכנס אחריו.",
        "ב־I work אין שום קרון לפני הפועל. לכן קוראים לקרון עזר בשם do. אין לו כאן משמעות של ״לעשות״: כל התפקיד שלו הוא לשאת את not, ובשאלות לקפוץ קדימה.",
        "§be + not → I'm not ready.",
        "§do + not → I don't work."
      ]},
      {h:"be או do", p:[
        "זו ההחלטה הכי חשובה בשלילה. יש פועל של פעולה, הרגל או מצב (work, like, eat, live, know, understand)? don't או doesn't: I don't understand.",
        "אין פועל כזה, אלא תיאור, הרגשה, מקום או מקצוע (tired, ready, at home, a teacher)? not אחרי be: I'm not tired. She isn't at home.",
        "שתי הטעויות של הבלבול הזה: I'm not understand (צריך don't, כי understand הוא פועל) ו־I don't tired (צריך I'm not, כי tired הוא תיאור)."
      ]},
      {h:"never: אף פעם", p:[
        "never כבר כוללת את השלילה, ולכן לא מוסיפים don't: I never eat breakfast.",
        "ומכיוון שאין doesn't שייקח את ה־s, עם he ו־she הפועל שאחרי never מקבל s: She never complains.",
        "בעברית ״אף פעם לא״ הן שתי מילים של שלילה, ולכן הראש רוצה לומר I don't never. באנגלית תקנית שלילה אחת מספיקה."
      ]},
      {h:"״אין לי״: I don't have", p:[
        "בעברית ״אין לי זמן״. באנגלית זו השלילה של I have: I don't have time. עם he ו־she: He doesn't have a car.",
        "אפשר גם I have no time, וזה נשמע קצת יותר נחרץ. There is no time to me לא קיים באנגלית."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש מילה אחת, ״לא״, לכל סוג של שלילה. באנגלית צריך לבחור: not אחרי be, או don't / doesn't לפני פועל.",
        "בגלל זה יוצא I not like או I no like. דובר אנגלית יבין, אבל ישמע מיד שהמשפט שבור."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "She don't know: נשמע כמו סלנג או דיאלקט, לא כמו אנגלית תקנית.",
        "It not works: השומע יבין שמשהו התקלקל, אבל חסר doesn't. אומרים It doesn't work.",
        "I not have time: השומע יבין, אבל have הוא פועל כמו כל פועל, וגם הוא צריך don't. אומרים I don't have time."
      ]}
    ],
    bridges: [
      {h:"אני לא יודע", e:"I don't know.", n:"know הוא פועל רגיל, ולכן ״לא״ הוא don't, והוא בא לפני הפועל."},
      {h:"היא לא אוכלת בשר", e:"She doesn't eat meat.", n:"עם she אומרים doesn't. ה־s כבר נמצאת בתוכו, ולכן eat נשאר בלי s."},
      {h:"אין לי זמן", e:"I don't have time.", n:"״אין לי״ הוא השלילה של I have. אין באנגלית מילה נפרדת ל״אין״."},
      {h:"זה לא משנה", e:"It doesn't matter.", n:"matter (להיות חשוב, לשנות) הוא פועל, ולכן doesn't ולא isn't."},
      {h:"לא אכפת לי (בסדר מבחינתי)", e:"I don't mind.", n:"כך מסכימים בנעימות, למשל כשמישהו שואל אם אפשר לפתוח חלון. זה לא ״לא מעניין אותי״."},
      {h:"אני אף פעם לא אוכל ארוחת בוקר", e:"I never eat breakfast.", n:"בעברית צריך גם ״אף פעם״ וגם ״לא״. never כולל את שניהם, ולכן אין כאן don't."},
      {h:"אני לא מבין", e:"I don't understand.", n:"understand הוא פועל, ולכן don't. I'm not מתאים רק לפני תיאור, כמו I'm not sure."}
    ],
    pairs: [
      {a:["I'm not tired.","אני לא עייף."], b:["I don't sleep well.","אני לא ישן טוב."], w:"הבדיקה: האם המילה אחרי ה״לא״ היא פועל? sleep הוא פועל, ולכן don't. tired הוא תיאור, ולכן am not."},
      {a:["I don't drink coffee.","אני לא שותה קפה (זה ההרגל שלי)."], b:["I'm not drinking coffee.","אני לא שותה קפה (עכשיו, או בתקופה הזאת)."], w:"don't עם הפועל לבד מתאר הרגל או משהו קבוע. be + not + ing מתאר מה שקורה עכשיו, ונלמד אותו בעולם 2."},
      {a:["She doesn't work.","היא לא עובדת."], b:["She never works.","היא אף פעם לא עובדת."], w:"never חזקה יותר: אף פעם. ושים לב: עם never אין doesn't, ולכן ה־s חוזרת לפועל: works."},
      {a:["I don't mind.","לא אכפת לי, מבחינתי זה בסדר."], b:["I don't care.","לא אכפת לי, זה לא מעניין אותי."], w:"I don't mind מנומס ונעים: אתה מסכים. I don't care יכול להישמע אדיש או אפילו גס, תלוי בטון."}
    ],
    examples: [
      {e:"I don't like coffee.", h:"אני לא אוהב קפה.", c:"food"},
      {e:"She doesn't work on Fridays.", h:"היא לא עובדת בימי שישי.", c:"work", n:"ה־s של she כבר נמצאת בתוך doesn't, ולכן הפועל חוזר לבסיס: work ולא works."},
      {e:"He doesn't eat meat.", h:"הוא לא אוכל בשר.", c:"food"},
      {e:"We don't have a car.", h:"אין לנו רכב.", c:"home", n:"״אין לנו״ הוא we don't have, כלומר ״אנחנו לא מחזיקים״. there is לא מתאים כאן."},
      {e:"They don't live here anymore.", h:"הם כבר לא גרים פה.", c:"home", n:"anymore בסוף משפט עם don't אומר ״כבר לא״: פעם כן, עכשיו לא."},
      {e:"It doesn't matter.", h:"זה לא משנה.", c:"feel"},
      {e:"I don't know.", h:"אני לא יודע.", c:"daily"},
      {e:"I don't understand.", h:"אני לא מבין.", c:"learn", n:"understand הוא פועל, ולכן השלילה היא עם don't. I'm not understand שגוי, כי am לא בא לפני פועל בבסיס."},
      {e:"My phone doesn't work.", h:"הטלפון שלי לא עובד.", c:"tech", n:"work הוא לא רק ״לעבוד״. על מכשיר הוא אומר ״לתפקד״: הטלפון לא עובד."},
      {e:"I don't have time today.", h:"אין לי זמן היום.", c:"work"},
      {e:"She doesn't speak Hebrew.", h:"היא לא מדברת עברית.", c:"friends"},
      {e:"He doesn't drive.", h:"הוא לא נוהג.", c:"travel"},
      {e:"The store doesn't open on Saturday.", h:"החנות לא נפתחת בשבת.", c:"daily"},
      {e:"I never eat breakfast.", h:"אני אף פעם לא אוכל ארוחת בוקר.", c:"food", n:"never כבר אומר ״אף פעם לא״, ולכן לא מוסיפים don't. בעברית יש שתי מילות שלילה, באנגלית אחת."},
      {e:"She never complains.", h:"היא אף פעם לא מתלוננת.", c:"feel", n:"never כבר שלילי, ולכן אין doesn't. ה־s של she נשארת על הפועל: complains."},
      {e:"I don't mind.", h:"לא אכפת לי (מבחינתי זה בסדר).", c:"feel"},
      {e:"We don't need help, thanks.", h:"אנחנו לא צריכים עזרה, תודה.", c:"daily"},
      {e:"The kids don't watch TV in the morning.", h:"הילדים לא רואים טלוויזיה בבוקר.", c:"home"},
      {e:"This app doesn't need the internet.", h:"האפליקציה הזאת לא צריכה אינטרנט.", c:"tech"},
      {e:"I don't usually cook.", h:"בדרך כלל אני לא מבשל.", c:"food", n:"בשלילה, usually בא אחרי don't ולפני הפועל: don't usually cook."},
      {e:"He doesn't answer his phone.", h:"הוא לא עונה לטלפון.", c:"friends"},
      {e:"I don't feel well.", h:"אני לא מרגיש טוב.", c:"feel"},
      {e:"My manager doesn't like long meetings.", h:"המנהל שלי לא אוהב ישיבות ארוכות.", c:"work"},
      {e:"It doesn't take long.", h:"זה לא לוקח הרבה זמן.", c:"daily"},
      {e:"I don't eat pork.", h:"אני לא אוכל חזיר.", c:"food"},
      {e:"She doesn't remember his name.", h:"היא לא זוכרת את השם שלו.", c:"friends"},
      {e:"They don't speak English at home.", h:"הם לא מדברים אנגלית בבית.", c:"learn"},
      {e:"I don't sleep well.", h:"אני לא ישן טוב.", c:"feel"},
      {e:"He doesn't work here.", h:"הוא לא עובד פה.", c:"work"},
      {e:"We don't watch the news.", h:"אנחנו לא צופים בחדשות.", c:"fun"},
      {e:"The bus doesn't stop here.", h:"האוטובוס לא עוצר כאן.", c:"travel"},
      {e:"I don't play video games.", h:"אני לא משחק במשחקי וידאו.", c:"fun"},
      {e:"It doesn't cost much.", h:"זה לא עולה הרבה.", c:"food"},
      {e:"He isn't at home, and he doesn't answer.", h:"הוא לא בבית, והוא לא עונה.", c:"friends", n:"שתי שלילות במשפט אחד: at home הוא מקום, ולכן isn't. answer הוא פועל, ולכן doesn't."},
      {e:"My laptop doesn't have a camera.", h:"למחשב הנייד שלי אין מצלמה.", c:"tech", n:"״אין לו״ על מכשיר הוא doesn't have, כלומר ״הוא לא מחזיק״. אחרי doesn't בא have, לא has."},
      /* richer words, the same grammar */
      {e:"He doesn't respond to emails on weekends.", h:"הוא לא עונה למיילים בסופי שבוע.", c:"work", r:1},
      {e:"I don't agree with that conclusion.", h:"אני לא מסכים עם המסקנה הזאת.", c:"work", r:1},
      {e:"The price doesn't include breakfast.", h:"המחיר לא כולל ארוחת בוקר.", c:"travel", r:1},
      {e:"They don't recognize my voice.", h:"הם לא מזהים את הקול שלי.", c:"friends", r:1},
      {e:"She doesn't share personal information online.", h:"היא לא משתפת מידע אישי ברשת.", c:"tech", r:1},
      {e:"We don't have access to the file.", h:"אין לנו גישה לקובץ.", c:"tech", r:1},
      {e:"This method doesn't suit every student.", h:"השיטה הזאת לא מתאימה לכל תלמיד.", c:"learn", r:1},
      {e:"I don't regret my decision.", h:"אני לא מתחרט על ההחלטה שלי.", c:"feel", r:1},
      {e:"The new policy doesn't affect our team.", h:"המדיניות החדשה לא משפיעה על הצוות שלנו.", c:"work", r:1},
      {e:"My parents don't trust online banks.", h:"ההורים שלי לא סומכים על בנקים ברשת.", c:"home", r:1},
      {e:"He doesn't admit his mistakes.", h:"הוא לא מודה בטעויות שלו.", c:"feel", r:1},
      {e:"The app doesn't support older phones.", h:"האפליקציה לא תומכת בטלפונים ישנים.", c:"tech", r:1},
      /* weekly fq-2026-12-18b */
      {e:"My landlord doesn't allow pets in the building.", h:"בעל הדירה שלי לא מרשה חיות מחמד בבניין.", c:"home", r:1},
      {e:"We don't ship orders on weekends.", h:"אנחנו לא שולחים הזמנות בסופי שבוע.", c:"work", r:1},
      {e:"The hotel doesn't provide free parking.", h:"המלון לא מספק חניה חינם.", c:"travel", r:1},
      {e:"Most of my friends don't use social media.", h:"רוב החברים שלי לא משתמשים ברשתות חברתיות.", c:"friends", r:1},
      {e:"She doesn't enjoy loud parties.", h:"היא לא נהנית ממסיבות רועשות.", c:"feel", r:1},
      {e:"The printer never works on Mondays.", h:"המדפסת אף פעם לא עובדת בימי שני.", c:"tech", r:1, n:"never כבר אומר ״אף פעם לא״, ולכן אין doesn't, וה־s נשארת על הפועל: works."},
      {e:"The restaurant doesn't take reservations.", h:"המסעדה לא מקבלת הזמנות מראש.", c:"food", r:1},
      {e:"She isn't shy, but she doesn't talk to strangers.", h:"היא לא ביישנית, אבל היא לא מדברת עם זרים.", c:"friends", r:1, n:"שתי שלילות במשפט אחד: shy הוא תיאור, ולכן isn't. talk הוא פועל, ולכן doesn't."}
    ]
  }
  ],
  traps: [
    {t:"ps", h:"אני גר ליד תל אביב.", w:"I am live near Tel Aviv.", o:["I live near Tel Aviv.","I am live near Tel Aviv.","I living near Tel Aviv."],
     y:"live הוא כבר הפועל של המשפט, ולכן הוא עומד לבד: I live. am בא רק כשאין פועל אחר (I'm tired). ישראלים רבים לומדים ש״אני״ הוא I am ומוסיפים אותו לפני כל פועל, וזו טעות נפוצה מאוד. I living חסר גם be וגם את המשמעות הנכונה: ing מתאר משהו שקורה עכשיו, ולא איפה אתה גר באופן קבוע."},
    {t:"ps", h:"היא עובדת בבנק.", w:"She work at a bank.", o:["She works at a bank.","She work at a bank.","She is work at a bank."],
     y:"עם she (וגם he, it, ואדם אחד) מוסיפים s לפועל בהווה: She works. בעברית הפועל משתנה לפי מי שעושה (עובד, עובדת), ובאנגלית זה השינוי היחיד, ולכן קל לשכוח אותו. She is work שגוי כי is לא בא לפני פועל רגיל. דובר אנגלית יבין את She work, אבל זו אחת הטעויות הכי בולטות."},
    {t:"ps", h:"יש לו רכב חדש.", w:"He have a new car.", o:["He has a new car.","He have a new car.","There is to him a new car."],
     y:"״יש לו״ באנגלית: he has. have עם he, she, it הופך ל־has, וזה החריג החשוב היחיד בסיומת s. There is to him הוא תרגום מילה במילה מעברית, ולא קיים באנגלית. He have יובן, אבל נשמע כמו טעות ברורה."},
    {t:"ps", h:"אני תמיד שותה קפה בבוקר.", w:"I drink always coffee in the morning.", o:["I always drink coffee in the morning.","I drink always coffee in the morning.","I always am drink coffee in the morning."],
     y:"always, usually, often, sometimes ו־never נכנסות לפני הפועל: I always drink. בעברית ״אני שותה תמיד״ אפשרי, ולכן הראש שם את always אחרי הפועל. דובר אנגלית יבין, אבל זה נשמע זר. השלישית שגויה כי am לא בא לפני פועל רגיל. רק עם be המילים האלה באות אחריו: I'm always late."},
    {t:"ps", h:"זה עולה 30 שקל.", w:"It's cost 30 shekels.", o:["It costs 30 shekels.","It's cost 30 shekels.","It cost 30 shekels."],
     y:"cost הוא פועל, ועם it מוסיפים s: It costs. It's cost מוסיף is מיותר לפני פועל. It cost בלי s הוא משפט נכון, אבל בעבר: ״זה עלה 30 שקל״. כאן רצינו הווה, ״זה עולה״, ולכן costs."},
    {t:"ps", h:"הוא לומד אנגלית בערב.", w:"He learn English in the evening.", o:["He learns English in the evening.","He learn English in the evening.","He is learn English in the evening."],
     y:"עם he מוסיפים s לפועל: He learns. בלי s, דובר אנגלית יבין אבל ישמע מיד את הטעות. He is learn שגוי כי is לא בא לפני פועל רגיל בלי ing. שים לב שבאנגלית אומרים in the evening, עם in."},
    {t:"psn", h:"אני לא אוהב קפה.", w:"I not like coffee.", o:["I don't like coffee.","I not like coffee.","I no like coffee."],
     y:"שלילה עם פועל רגיל צריכה את הקרון do: I don't like. בעברית ״לא״ נכנס לפני הפועל ונגמר, ולכן יוצא I not like או I no like. באנגלית not צריך קרון לשבת אחריו. כשאין be, הקרון הוא do."},
    {t:"psn", h:"היא לא עובדת בימי שישי.", w:"She don't work on Fridays.", o:["She doesn't work on Fridays.","She don't work on Fridays.","She doesn't works on Fridays."],
     y:"עם she משתמשים ב־doesn't (does + not). She don't נשמע כמו סלנג או דיאלקט, לא כמו אנגלית תקנית. She doesn't works שגוי כי ה־s כבר נמצאת ב־does, ולכן הפועל חוזר לבסיס: רק מילה אחת מקבלת את ה־s."},
    {t:"psn", h:"הוא לא אוכל בשר.", w:"He doesn't eats meat.", o:["He doesn't eat meat.","He doesn't eats meat.","He not eats meat."],
     y:"אחרי doesn't הפועל חוזר לצורת הבסיס: He doesn't eat. ה־s עברה ל־does, ולכן eats אחרי doesn't הוא כמו להוסיף s פעמיים. He not eats חסר את הקרון do: בלי קרון, not לא יכול להיכנס למשפט."},
    {t:"psn", h:"אני לא מבין.", w:"I'm not understand.", o:["I don't understand.","I'm not understand.","I not understand."],
     y:"understand הוא פועל, ולכן השלילה היא עם do: I don't understand. I'm not בא רק כשאין פועל, למשל I'm not tired. הבלבול בין be לבין do הוא מהנפוצים אצל ישראלים, כי בעברית יש ״לא״ אחד לכל דבר. דובר אנגלית יבין, אבל המשפט נשמע שבור."},
    {t:"psn", h:"אני אף פעם לא אוכל ארוחת בוקר.", w:"I don't never eat breakfast.", o:["I never eat breakfast.","I don't never eat breakfast.","I never don't eat breakfast."],
     y:"never כבר מכילה את השלילה, ולכן לא מוסיפים don't: I never eat. בעברית ״אף פעם לא״ הן שתי מילים של שלילה, וזה מה שמושך לתרגם ל־don't never. באנגלית תקנית שלילה אחת מספיקה. I never don't eat אומר בערך ״אף פעם לא קורה שאני לא אוכל״, כלומר ההפך."},
    {t:"psn", h:"אין לי זמן.", w:"There is no time to me.", o:["I don't have time.","There is no time to me.","I not have time."],
     y:"״אין לי״ באנגלית הוא השלילה של I have: I don't have time. There is no time to me הוא תרגום מילה במילה מעברית ולא קיים באנגלית. I not have חסר את הקרון do. אפשר גם I have no time, שנשמע קצת יותר נחרץ."},
    {t:"psn", h:"זה לא משנה.", w:"It's not matter.", o:["It doesn't matter.","It's not matter.","It don't matter."],
     y:"matter (״משנה״, ״חשוב״) הוא פועל, ולכן השלילה עם does: It doesn't matter. It's not matter מערבב be עם פועל. It don't matter שומעים בשירים ובסלנג, אבל באנגלית תקנית עם it אומרים doesn't."}
  ],
  choose: [
    {t:"ps", s:"She ___ in a hospital.", o:["works","work","is work"], y:"התשובה: works. she היא אחת, ולכן מוסיפים s לפועל. work בלי s מתאים ל־I, you, we, they. is work שגוי כי is לא בא לפני פועל רגיל."},
    {t:"ps", s:"I ___ near Tel Aviv.", o:["live","am live","lives"], y:"התשובה: live. עם I הפועל בצורת בסיס, כמו במילון. am live שגוי כי am לא בא לפני פועל רגיל, ו־lives (עם s) מתאים רק ל־he, she, it."},
    {t:"ps", s:"My brother ___ two kids.", o:["has","have","haves"], y:"התשובה: has. my brother הוא he, ועם he הפועל have הופך ל־has. זה החריג החשוב בסיומת s. haves לא קיים."},
    {t:"ps", s:"The bus ___ at seven.", o:["leaves","leave","is leave"], y:"התשובה: leaves. the bus הוא דבר אחד, כמו it, ולכן מוסיפים s. is leave שגוי כי is לא בא לפני פועל רגיל."},
    {t:"ps", s:"He ___ TV every evening.", o:["watches","watchs","watch"], y:"התשובה: watches. עם he מוסיפים s, ואחרי ch הסיומת היא es: watch ← watches. watchs לא קיים, ו־watch בלי s מתאים ל־I, you, we, they."},
    {t:"ps", s:"We ___ coffee every morning.", o:["drink","drinks","are drink"], y:"התשובה: drink. עם we הפועל בצורת בסיס, כמו במילון, בלי s. drinks מתאים רק ל־he, she, it, ו־are drink שגוי, כי are לא בא לפני פועל רגיל."},
    {t:"ps", s:"I ___ coffee in the morning.", o:["usually drink","drink usually","am usually drink"], y:"התשובה: usually drink. usually, always, often ו־never נכנסות לפני הפועל. drink usually נשמע זר, ו־am usually drink שגוי כי am לא בא לפני פועל רגיל."},
    {t:"ps", s:"It ___ 50 shekels.", o:["costs","cost","is cost"], y:"התשובה: costs. עם it מוסיפים s לפועל: costs. cost בלי s הוא בעבר (זה עלה), ו־is cost שגוי כי is לא בא לפני פועל רגיל."},
    {t:"ps", s:"She ___ English at night.", o:["studies","studys","study"], y:"התשובה: studies. עם she מוסיפים s, וכשהפועל נגמר בעיצור ואחריו y, ה־y הופכת ל־ies: study ← studies. studys לא קיים, ו־study בלי s מתאים ל־I, you, we, they."},
    {t:"ps", s:"I'm ___ late.", o:["always","always am","am always"], y:"התשובה: always, והמשפט המלא הוא I'm always late. עם am, is, are המילים של ״כמה פעמים״ באות אחריהם. ה־am כבר נמצא בתוך I'm, ולכן אסור להוסיף עוד אחד: בשתי האפשרויות האחרות am מופיע פעמיים (I'm always am late, I'm am always late)."},
    {t:"psn", s:"I ___ like coffee.", o:["don't","doesn't","am not"], y:"התשובה: don't. like הוא פועל, ולכן השלילה עם do: I don't like. doesn't מתאים ל־he, she, it, ו־am not בא רק כשאין פועל (I'm not tired)."},
    {t:"psn", s:"She ___ work on Fridays.", o:["doesn't","don't","isn't"], y:"התשובה: doesn't. עם she השלילה של פועל רגיל היא doesn't. don't מתאים ל־I, you, we, they, ו־isn't בא עם be, לא לפני פועל."},
    {t:"psn", s:"He doesn't ___ meat.", o:["eat","eats","eating"], y:"התשובה: eat. אחרי doesn't הפועל חוזר לבסיס, כי ה־s כבר עברה ל־does. eats אחרי doesn't זה s פעמיים, ו־eating לא בא אחרי doesn't."},
    {t:"psn", s:"They ___ live here.", o:["don't","doesn't","aren't"], y:"התשובה: don't. עם they משתמשים ב־don't. doesn't רק ל־he, she, it, ו־aren't שייך ל־be, ולא בא לפני פועל רגיל כמו live."},
    {t:"psn", s:"It ___ matter.", o:["doesn't","don't","isn't"], y:"התשובה: doesn't. matter הוא פועל, ו־it הוא כמו he, ולכן doesn't. It don't matter שומעים בשירים, אבל זה לא תקני. isn't בא עם be, לא עם פועל."},
    {t:"psn", s:"I ___ ready yet.", o:["am not","don't","doesn't"], y:"התשובה: am not (או בקיצור I'm not). ready הוא תיאור ולא פועל, ולכן השלילה היא not אחרי be. don't ו־doesn't באים רק לפני פועל רגיל."}
  ],
  meaning: [
    {t:"ps", e:"I work from home.", o:["אני עובד מהבית באופן קבוע","אני עובד מהבית רק היום","עבדתי מהבית"], y:"הפועל לבד (work) מתאר שגרה, משהו קבוע. אם זה רק היום, אומרים I'm working from home today. ״עבדתי״ הוא עבר: I worked from home."},
    {t:"ps", e:"She usually takes the bus.", o:["בדרך כלל היא נוסעת באוטובוס","היא נוסעת באוטובוס עכשיו","היא אף פעם לא נוסעת באוטובוס"], y:"usually פירושו ״בדרך כלל״, והפועל לבד מתאר הרגל. ״עכשיו״ היה She's taking the bus now, ו״אף פעם לא״ היה She never takes the bus."},
    {t:"ps", e:"He has two kids.", o:["יש לו שני ילדים","הוא שני ילדים","הוא בן שנתיים"], y:"has הוא have עם he, ו־have פירושו ״יש ל…״ (להחזיק, להיות בעל). ״הוא בן שנתיים״ היה He's two, עם be."},
    {t:"ps", e:"The store opens at nine.", o:["החנות נפתחת בתשע (בכל יום)","החנות פתוחה עד תשע","החנות נפתחה בתשע"], y:"הפועל לבד עם it (opens) מתאר שגרה קבועה, משהו שקורה כל יום. ״פתוחה עד תשע״ היה The store is open until nine, ו״נפתחה״ הוא עבר: opened."},
    {t:"psn", e:"She doesn't drink coffee.", o:["היא לא שותה קפה (זה ההרגל שלה)","היא לא שותה קפה ברגע זה","היא לא שתתה קפה"], y:"doesn't עם הפועל מתאר הרגל קבוע: היא פשוט לא שותה קפה. ״ברגע זה״ היה She isn't drinking coffee, ו״לא שתתה״ היה She didn't drink coffee, בעבר."},
    {t:"psn", e:"It doesn't matter.", o:["זה לא משנה, לא נורא","זה לא עובד","זה לא חומר טוב"], y:"matter כפועל פירושו ״להיות חשוב, לשנות״. It doesn't matter אומרים כשמשהו לא חשוב, או כדי להרגיע: לא נורא. ״זה לא עובד״ הוא It doesn't work. matter כשם של דבר הוא ״חומר״ או ״עניין״, אבל כאן הוא בא אחרי doesn't, ולכן הוא פועל. לכן זה לא ״זה לא חומר טוב״."},
    {t:"psn", e:"I don't mind.", o:["לא אכפת לי, מבחינתי זה בסדר","אני לא זוכר","אני לא מבין"], y:"I don't mind אומרים כשמסכימים בנעימות: מבחינתי זה בסדר. ״אני לא זוכר״ הוא I don't remember, ו״אני לא מבין״ הוא I don't understand."},
    {t:"psn", e:"He never eats meat.", o:["הוא אף פעם לא אוכל בשר","הוא לא אכל בשר היום","הוא אוכל בשר לפעמים"], y:"never פירושו ״אף פעם לא״, והוא כבר שלילי, ולכן הפועל עם s (eats) בלי doesn't. ״לא אכל היום״ היה He didn't eat meat today, ו״לפעמים״ היה He sometimes eats meat."}
  ],
  scene: {
    who: "Sarah · your new neighbor",
    intro: "ענה לשרה, השכנה החדשה, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לבחירות בתשובות לדוגמה: הפועל לבד לשגרה (I work, I usually start), s עם he ו־she,\u200F don't לפני פועל, ו־not אחרי be.",
    q: [
      {e:"Hi! I'm Sarah, I live upstairs. What do you do?", h:"ספר במה אתה עובד.", m:"Nice to meet you, Sarah. I'm a teacher. / I work in education."},
      {e:"Oh, nice! Where do you work?", h:"ספר איפה אתה עובד.", m:"I work at a school near Tel Aviv."},
      {e:"How do you get there every day?", h:"ספר איך אתה מגיע לעבודה.", m:"I usually take the train. Sometimes I drive."},
      {e:"What time do you usually start?", h:"ספר באיזו שעה אתה מתחיל.", m:"I usually start at eight, so I wake up at six thirty."},
      {e:"Do you like coffee? There's a great café downstairs.", h:"ענה אם אתה אוהב קפה, ומה אתה שותה.", m:"Yes, I do. I drink coffee every morning. / No, I don't. I drink tea."},
      {e:"And what do you do on the weekend?", h:"ספר מה אתה עושה בסוף השבוע, ומה אתה לא עושה.", m:"I usually spend time with my family. I don't work on the weekend."}
    ]
  }
});
