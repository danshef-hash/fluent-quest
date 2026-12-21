/* World 2, unit 4: comparing. Comparatives (bigger than, more expensive than, as … as) and superlatives (the biggest, the most…). */
window.UNITS.push({
  id: "u2d", world: 2, order: 6,
  chapter: "עולם 2 · התמקמות",
  title: "להשוות",
  story: "אתה ומאיה מחפשים דירה, ויש שתי אפשרויות על השולחן. אתם משווים: איזו גדולה יותר, זולה יותר, קרובה יותר לעבודה, ואיזו הכי טובה מכל מה שראיתם. בסוף היחידה תשווה בין כל שני דברים, ותגיד מה הכי טוב, בלי להתבלבל בין more לבין er.",
  goals: [
    "להשוות בין שני דברים: This one is bigger than that one.",
    "להשתמש ב־more עם מילים ארוכות: It's more expensive than…",
    "להגיד ״כמו״ ו״לא כמו״: It's not as expensive as I thought.",
    "להגיד ״הכי״: It's the best day of my life. It's the most important thing.",
    "להגיד ״אחד הכי…״: one of the best restaurants in town"
  ],
  coach: "World 2 (A2), unit 'Comparing': comparatives with -er for short adjectives (bigger, cheaper, faster, with spelling: nicer, easier, hotter) and more for longer ones (more expensive, more comfortable), irregulars (better, worse, farther), than (not from / then), much / a bit + comparative, as … as and not as … as, get + comparative for change (getting better); superlatives with the + -est and the most / the least, the best / the worst, in (place) vs of, the … I've ever …, one of the + plural, my best friend. Typical Hebrew-speaker errors: 'more big', 'more bigger', 'expensiver', 'faster from', 'then' for than, 'very better', 'the most big', 'the most good', 'best of the world', 'one of the best restaurant', 'the my best friend'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "cmp",
    name: "יותר: bigger than",
    tag: "bigger than / more expensive than / as … as",
    goal: "להשוות בין שני דברים, ולהגיד ״כמו״ או ״לא כמו״.",
    train: [["This one","subj","מי"],["is","be","be"],["bigger","rest","תיאור + er"],["than that one","rest","מ…"]],
    hint: ["מילה קצרה (הברה אחת)? מוסיפים er: bigger, cheaper. מילה ארוכה? more: more expensive","״מ…״ בהשוואה = than, לא from","שווים? as … as. לא שווים? not as … as","חריגים: good ← better · bad ← worse"],
    dis: ["more","from","then","most"],
    chunks: [
      {e:"… is bigger than …", h:"… גדול יותר מ…", n:"למילה קצרה מוסיפים er, ואחריה than, שפירושו ״מ…״: bigger than my room."},
      {e:"… is more … than …", h:"… יותר … מ…", n:"לפני מילה ארוכה שמים more, והמילה עצמה לא משתנה: more expensive than."},
      {e:"much better / a bit cheaper", h:"הרבה יותר טוב / קצת יותר זול", n:"אותו דבר: a lot better, a little cheaper."},
      {e:"as … as …", h:"… כמו …", n:"שני הדברים שווים: as big as, as fast as."},
      {e:"not as … as …", h:"לא … כמו …", n:"דרך עדינה לומר ״פחות״: not as good as."},
      {e:"better / worse", h:"יותר טוב / יותר גרוע", n:"החריגים של good ו־bad. לא more good."},
      {e:"It's getting better.", h:"זה משתפר.", n:"get כאן פירושו ״להיעשות״: It's getting cold (מתקרר)."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "משווים בין שני דברים: This apartment is bigger than that one (הדירה הזאת גדולה מההיא). The train is faster than the bus (הרכבת מהירה מהאוטובוס). Tel Aviv is more expensive than Haifa (תל אביב יקרה מחיפה)."
      ]},
      {h:"איך בונים את זה", p:[
        "§A + is + תיאור עם er + than + B",
        "§A + is + more + תיאור ארוך + than + B",
        "מילה קצרה, בת הברה אחת: מוסיפים er: big ← bigger · cheap ← cheaper · fast ← faster.",
        "מילה ארוכה, שתי הברות ומעלה: more לפניה: more expensive · more comfortable · more interesting.",
        "מילים בנות שתי הברות שנגמרות ב־y מקבלות ier: easy ← easier · busy ← busier · happy ← happier."
      ]},
      {h:"כתיב", p:[
        "תיאור שנגמר ב־e מקבל רק r: nice ← nicer, large ← larger.",
        "יש גם מילים בנות שתי הברות שלא נגמרות ב־y. רובן מקבלות more ולא משתנות: more modern (יותר מודרני), more famous (יותר מפורסם).",
        "תיאור קצר שנגמר בתנועה אחת ואחריה עיצור אחד: מכפילים את העיצור: big ← bigger, hot ← hotter, thin ← thinner."
      ]},
      {h:"חריגים", p:[
        "good ← better · bad ← worse · far ← farther (או further).",
        "many / much ← more · little ← less.",
        "אף פעם לא מחברים את שתי הדרכים: more bigger ו־more better שגויים."
      ]},
      {h:"than: ״מ…״ בהשוואה", p:[
        "״גדול מ…״ באנגלית הוא bigger than. שתי מילים דומות מבלבלות כאן: from היא ״מ…״ של מקום (from Haifa), ו־then פירושה ״אז״ או ״אחר כך״. than ו־then נשמעות כמעט אותו דבר, אבל נכתבות אחרת.",
        "בדיבור אומרים She's taller than me. בכתב רשמי אפשר גם than I am."
      ]},
      {h:"as … as: שווים", p:[
        "The bus is as fast as the train (מהיר כמו). It's not as expensive as I thought (לא יקר כמו שחשבתי).",
        "not as … as היא דרך רכה לומר ״פחות״: He's not as tall as his father."
      ]},
      {h:"כמה יותר: much, a bit", p:[
        "much better (הרבה יותר טוב), a lot cheaper (הרבה יותר זול), a bit faster (קצת יותר מהר), a little bigger (קצת יותר גדול).",
        "very לא בא לפני השוואה: very better שגוי. ״הרבה יותר טוב״ הוא much better.",
        "כשמשהו משתנה לאט, אומרים get ואחריו ההשוואה: My English is getting better (האנגלית שלי משתפרת). Prices are getting higher (המחירים הולכים ועולים)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״יותר״ בא לפני כל תיאור (יותר גדול, יותר יקר), ולכן יוצא more big. ו״גדול מ…״ מתורגם ל־bigger from.",
        "דובר אנגלית יבין את more big, אבל ישמע מיד שזו טעות. faster from מבלבל יותר, כי from נשמע כמו ״מגיע מ…״."
      ]}
    ],
    bridges: [
      {h:"הדירה הזאת יותר גדולה", e:"This apartment is bigger.", n:"big היא מילה קצרה, ולכן er בסוף, ו־g כפולה. more big אין."},
      {h:"הרכבת מהירה יותר מהאוטובוס", e:"The train is faster than the bus.", n:"״מהאוטובוס״: ה־מ׳ של ההשוואה היא than. from מתאימה רק ל״מ…״ של מקום."},
      {h:"זה הרבה יותר טוב", e:"It's much better.", n:"״הרבה״ לפני השוואה הוא much. very בא רק לפני תיאור רגיל: very good."},
      {h:"זה לא יקר כמו שחשבתי", e:"It's not as expensive as I thought.", n:"שתי as עוטפות את התיאור: not as expensive as. באמצע התיאור נשאר רגיל, בלי more."},
      {h:"האנגלית שלי משתפרת", e:"My English is getting better.", n:"״משתפר״ הוא ״נעשה יותר טוב״: getting better. אין כאן good."},
      {h:"היא גבוהה ממני", e:"She's taller than me.", n:"קודם כול ״גבוהה יותר״ (taller), ואז than. ״ממני״ בדיבור הוא than me."}
    ],
    pairs: [
      {a:["It's bigger than ours.","היא גדולה יותר משלנו."], b:["It's as big as ours.","היא גדולה כמו שלנו."], w:"bigger than אומר שיש הבדל. as big as אומר שאין הבדל, שתיהן אותו גודל."},
      {a:["more expensive","יקר יותר (מילה ארוכה)"], b:["cheaper","זול יותר (מילה קצרה)"], w:"ספור הברות. cheap היא הברה אחת, ולכן cheaper. expensive היא שלוש, ולכן more expensive. אף פעם לא שתי הדרכים יחד."},
      {a:["much faster","הרבה יותר מהר"], b:["a bit faster","קצת יותר מהר"], w:"much ו־a bit באות לפני ההשוואה ואומרות כמה גדול ההפרש: הרבה, או קצת."},
      {a:["better","יותר טוב"], b:["worse","יותר גרוע"], w:"אלה שתי מילים חדשות, לא good עם סיומת: good ← better, bad ← worse. לכן אין gooder ואין badder."}
    ],
    examples: [
      {e:"This apartment is bigger than the other one.", h:"הדירה הזאת גדולה יותר מהשנייה.", c:"home"},
      {e:"The train is faster than the bus.", h:"הרכבת מהירה יותר מהאוטובוס.", c:"travel"},
      {e:"Tel Aviv is more expensive than Haifa.", h:"תל אביב יקרה יותר מחיפה.", c:"home", n:"expensive היא מילה ארוכה (שלוש הברות), ולכן לא מוסיפים er אלא שמים לפניה more."},
      {e:"My new laptop is much lighter.", h:"המחשב הנייד החדש שלי הרבה יותר קל.", c:"tech"},
      {e:"This one is a bit cheaper.", h:"זה קצת יותר זול.", c:"fun"},
      {e:"She's taller than me.", h:"היא גבוהה ממני.", c:"friends", n:"אחרי than אומרים בדיבור me. בכתיבה רשמית אפשר גם than I am."},
      {e:"Today is hotter than yesterday.", h:"היום חם יותר מאתמול.", c:"daily", n:"hot היא מילה קצרה שנגמרת בתנועה אחת ואחריה עיצור, ולכן מכפילים את ה־t: hot ← hotter."},
      {e:"English is easier than I thought.", h:"אנגלית קלה יותר ממה שחשבתי.", c:"learn"},
      {e:"I feel much better now.", h:"אני מרגיש הרבה יותר טוב עכשיו.", c:"feel"},
      {e:"The traffic is worse in the morning.", h:"הפקקים גרועים יותר בבוקר.", c:"travel"},
      {e:"This app is more useful than that one.", h:"האפליקציה הזאת שימושית יותר מההיא.", c:"tech"},
      {e:"The bus is as fast as the train.", h:"האוטובוס מהיר כמו הרכבת.", c:"travel"},
      {e:"It's not as expensive as I thought.", h:"זה לא יקר כמו שחשבתי.", c:"food"},
      {e:"My English is getting better.", h:"האנגלית שלי משתפרת.", c:"learn", n:"get better הוא ״להשתפר״, ו־is getting אומר שזה קורה בהדרגה, עכשיו."},
      {e:"Is it farther than the station?", h:"זה רחוק יותר מהתחנה?", c:"travel"},
      {e:"Can you speak a little louder?", h:"אתה יכול לדבר קצת יותר חזק?", c:"learn"},
      {e:"The new office is more comfortable.", h:"המשרד החדש נוח יותר.", c:"work"},
      {e:"This year was busier than last year.", h:"השנה הייתה עמוסה יותר מהשנה שעברה.", c:"work"},
      {e:"Coffee here is cheaper than in Tel Aviv.", h:"הקפה פה זול יותר מבתל אביב.", c:"food"},
      {e:"My brother is two years older than me.", h:"אחי גדול ממני בשנתיים.", c:"home"},
      {e:"The second movie was more interesting.", h:"הסרט השני היה מעניין יותר.", c:"fun"},
      {e:"It's healthier to walk.", h:"בריא יותר ללכת ברגל.", c:"feel"},
      {e:"Can we meet earlier?", h:"אפשר להיפגש מוקדם יותר?", c:"work"},
      {e:"The weather is nicer in spring.", h:"מזג האוויר נעים יותר באביב.", c:"daily"},
      {e:"Life here is slower and calmer.", h:"החיים פה איטיים ורגועים יותר.", c:"home"},
      {e:"He's not as tall as his father.", h:"הוא לא גבוה כמו אבא שלו.", c:"home"},
      {e:"This version is more stable than the old one.", h:"הגרסה הזאת יציבה יותר מהישנה.", c:"tech"},
      {e:"The test was harder than I expected.", h:"המבחן היה קשה יותר ממה שציפיתי.", c:"learn"},
      {e:"I need a bigger table.", h:"אני צריך שולחן גדול יותר.", c:"home"},
      {e:"Prices are higher this year.", h:"המחירים גבוהים יותר השנה.", c:"food"},
      {e:"Your idea is better than mine.", h:"הרעיון שלך טוב יותר משלי.", c:"work"},
      /* richer words, the same grammar */
      {e:"The second proposal is more realistic than the first.", h:"ההצעה השנייה ריאלית יותר מהראשונה.", c:"work", r:1},
      {e:"Remote work is more flexible, but lonelier.", h:"עבודה מרחוק גמישה יותר, אבל בודדה יותר.", c:"work", r:1},
      {e:"This version is far more stable.", h:"הגרסה הזאת הרבה יותר יציבה.", c:"tech", r:1},
      {e:"Experience is more valuable than a degree.", h:"ניסיון שווה יותר מתואר.", c:"learn", r:1},
      {e:"The situation is worse than we thought.", h:"המצב גרוע יותר משחשבנו.", c:"work", r:1},
      {e:"Her argument is more convincing than his.", h:"הטיעון שלה משכנע יותר משלו.", c:"learn", r:1},
      {e:"Public transport is cheaper than a car.", h:"תחבורה ציבורית זולה יותר מרכב.", c:"travel", r:1},
      {e:"He's less patient than his wife.", h:"הוא פחות סבלני מאשתו.", c:"home", r:1},
      {e:"The new process is simpler and faster.", h:"התהליך החדש פשוט ומהיר יותר.", c:"work", r:1},
      {e:"I feel more confident than last year.", h:"אני מרגיש בטוח בעצמי יותר מבשנה שעברה.", c:"feel", r:1},
      {e:"The exams are getting harder every year.", h:"הבחינות נעשות קשות יותר בכל שנה.", c:"learn", r:1},
      {e:"Homemade bread is healthier than store bread.", h:"לחם ביתי בריא יותר מלחם מהחנות.", c:"food", r:1}
    ]
  },
  {
    id: "sup",
    name: "הכי: the biggest, the most",
    tag: "the best / the most expensive / one of the…",
    goal: "להגיד מה הכי מתוך קבוצה: הכי טוב, הכי גדול, הכי חשוב.",
    train: [["It's","be","זה"],["the","rest","ה…"],["best","rest","הכי טוב"],["day of my life","rest","השאר"]],
    hint: ["״הכי״: the + est (the biggest) למילים קצרות, the most למילים ארוכות","the תמיד לפני ״הכי״: the best, לא best","״אחד הכי…״: one of the + רבים: one of the best restaurants","במקום: in (the biggest city in Israel)"],
    dis: ["more","most","a","than"],
    chunks: [
      {e:"the best …", h:"ה… הכי טוב", n:"the best הוא ״הכי טוב״. אחריו בא הדבר שמדברים עליו: the best pizza in town."},
      {e:"the most …", h:"ה… הכי …", n:"לפני מילה ארוכה שמים the most, והמילה עצמה לא משתנה: the most interesting book."},
      {e:"one of the best …s", h:"אחד ה… הכי טובים", n:"״אחד מהכי טובים״: יש כמה כאלה, ולכן השם תמיד ברבים: one of the best books."},
      {e:"the … I've ever …", h:"ה… הכי … שאי פעם …", n:"אחרי ever באה הצורה השלישית: the best movie I've ever seen."},
      {e:"the worst …", h:"ה… הכי גרוע", n:"ההפך של the best. לא the baddest."},
      {e:"the least …", h:"הכי פחות …", n:"ההפך של the most: the least expensive."},
      {e:"my best friend", h:"החבר הכי טוב שלי", n:"my כבר אומר איזה חבר, ולכן לא מוסיפים the: my best friend."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "״הכי״ מתוך קבוצה: the biggest city (העיר הכי גדולה), the best day (היום הכי טוב), the most expensive phone (הטלפון הכי יקר).","כשמשווים שני דברים אומרים bigger, ״יותר גדול״. כשמשווים אחד לכל השאר אומרים the biggest, ״הכי גדול״. בעברית שתי המילים, ״יותר״ ו״הכי״, באות ליד תואר שלא משתנה. באנגלית התואר עצמו משתנה, ותמיד בא לפניו the."
      ]},
      {h:"איך בונים את זה", p:[
        "§the + תיאור עם est",
        "§the + most + תיאור ארוך",
        "מילה קצרה: est: the cheapest, the fastest, the biggest (עם אותם כללי כתיב של er).",
        "למילה ארוכה לא מוסיפים est, אלא שמים לפניה the most: the most expensive (הכי יקר), the most interesting (הכי מעניין), the most important (הכי חשוב).",
        "חריגים: the best, the worst, the farthest. the most גם לבד: ״הכי הרבה״ (She has the most experience)."
      ]},
      {h:"the חובה", p:[
        "לפני ״הכי״ תמיד בא the: the best, ולא best, a best או most best. יש רק אחד שהוא ״הכי״, ולכן הוא מסוים.",
        "יוצא מן הכלל: עם my, your, his: my best friend (החבר הכי טוב שלי), בלי the."
      ]},
      {h:"in, of, ever", p:[
        "״הכי… במקום״ הוא עם in: the biggest city in Israel, the best in the world. בקבוצה של אנשים אומרים on או in: the best player on the team. ה־ב׳ העברית עוזרת כאן.",
        "כשה״הכי״ הוא מתוך תקופה, אומרים of: the best day of my life (היום הכי טוב בחיי), the busiest day of the week (היום הכי עמוס בשבוע).",
        "״הכי … שאי פעם…״: the best movie I've ever seen (על המבנה הזה לומדים בעולם 3)."
      ]},
      {h:"one of the …: ברבים", p:[
        "״אחד הכי טובים״: one of the best restaurants, עם s. מתוך הרבה מסעדות, זו אחת.",
        "אותו כלל עובד גם בלי ״הכי״: one of my friends (אחד החברים שלי), one of the questions (אחת השאלות).","ההיגיון: קודם יש קבוצה של המסעדות הכי טובות, ולכן רבים. אחר כך בוחרים אחת מתוכה. הפועל מתאים לאחת: One of the best restaurants is near my house (אחת המסעדות הכי טובות נמצאת ליד הבית שלי)."
      ]},
      {h:"the least: הכי פחות", p:[
        "ההפך של the most הוא the least, ״הכי פחות״: the least expensive (הכי פחות יקר), the least interesting (הכי פחות מעניין).","בשיחה אפשר גם להשתמש בהפך: במקום the least expensive אומרים לרוב the cheapest. הביטוי at least הוא משהו אחר, ״לפחות״: It costs at least fifty shekels (זה עולה לפחות חמישים שקל)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״הכי״ בא לפני כל תיאור, בלי שינוי, ולכן יוצא the most big.",
        "״הכי״ בעברית בא גם לפני פועל: ״אני הכי אוהב שוקולד״. באנגלית הוא עובר לסוף: I like chocolate the most, או I like chocolate best."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "the most cheapest: השומע ישמע ״הכי״ פעמיים. או est או most, ואף פעם לא שניהם: the cheapest.",
        "the most good: נשמע כמו ילד שעוד לומד לדבר. ל־good יש צורה משלו: the best.",
        "the best of the world: השומע יבין, אבל זה נשמע זר. עם מקום אומרים in: the best in the world."
      ]}
    ],
    bridges: [
      {h:"זה היום הכי טוב", e:"It's the best day.", n:"יש רק יום אחד שהוא הכי טוב, ולכן חייבים the. good הופך ל־best."},
      {h:"העיר הכי גדולה בישראל", e:"the biggest city in Israel", n:"״בישראל״ הוא מקום, ולכן in. לא of Israel."},
      {h:"אחת המסעדות הכי טובות", e:"one of the best restaurants", n:"״אחת מתוך״ כמה מסעדות, ולכן restaurants עם s. בלי s המשפט לא הגיוני."},
      {h:"הסרט הכי טוב שראיתי", e:"the best movie I've ever seen", n:"״שראיתי אי פעם״ הוא I've ever seen. ever נכנס לפני seen."},
      {h:"הכי חשוב", e:"the most important", n:"important היא מילה ארוכה, ולכן the most לפניה, ולא est בסוף."},
      {h:"החבר הכי טוב שלי", e:"my best friend", n:"my כבר אומר איזה חבר, ולכן אין the. בעברית יש שם ה׳, ולכן מתבלבלים."}
    ],
    pairs: [
      {a:["the best restaurant","המסעדה הכי טובה"], b:["a better restaurant","מסעדה טובה יותר"], w:"better משווה בין שני דברים: המסעדה הזו טובה יותר ממסעדה אחרת אחת. the best מנצחת את כולן, ולכן היא תמיד עם the. אם אפשר להוסיף ״מ…״ (טובה יותר מהקודמת), צריך better. אם אפשר להוסיף ״מכולן״, צריך the best."},
      {a:["the most expensive","הכי יקר"], b:["the least expensive","הכי פחות יקר (הכי זול)"], w:"least הוא ההפך של most. the least expensive הוא בפועל הזול ביותר, רק בניסוח עדין."},
      {a:["the biggest city in Israel","העיר הכי גדולה בישראל"], b:["one of the biggest cities in Israel","אחת הערים הכי גדולות בישראל"], w:"the biggest city היא רק אחת. one of the biggest cities אומר שיש כמה גדולות, וזו אחת מהן. לכן cities ברבים."},
      {a:["She has the most experience.","יש לה הכי הרבה ניסיון."], b:["Most people like it.","רוב האנשים אוהבים את זה."], w:"ה־the משנה את המשמעות. the most experience: יותר מכולם. most people, בלי the: רוב האנשים."}
    ],
    examples: [
      {e:"It's the best day of my life.", h:"זה היום הכי טוב בחיים שלי.", c:"feel"},
      {e:"Jerusalem is the biggest city in Israel.", h:"ירושלים היא העיר הכי גדולה בישראל.", c:"travel"},
      {e:"This is the most expensive phone in the store.", h:"זה הטלפון הכי יקר בחנות.", c:"tech"},
      {e:"She's the smartest person I know.", h:"היא האדם הכי חכם שאני מכיר.", c:"friends"},
      {e:"It's one of the best restaurants in town.", h:"זו אחת המסעדות הכי טובות בעיר.", c:"food", n:"one of the הוא ״אחד מ…״, ולכן אחריו תמיד רבים: restaurants, לא restaurant."},
      {e:"That was the worst movie I've ever seen.", h:"זה היה הסרט הכי גרוע שראיתי אי פעם.", c:"fun"},
      {e:"What's the fastest way to the airport?", h:"מה הדרך הכי מהירה לשדה התעופה?", c:"travel"},
      {e:"The most important thing is to start.", h:"הדבר הכי חשוב הוא להתחיל.", c:"learn"},
      {e:"My best friend lives in Haifa.", h:"החבר הכי טוב שלי גר בחיפה.", c:"friends", n:"my כבר אומר איזה חבר, ולכן לא מוסיפים the: my best friend, ולא the my best friend."},
      {e:"This is the cheapest option.", h:"זו האפשרות הכי זולה.", c:"fun"},
      {e:"Friday is the busiest day of the week.", h:"יום שישי הוא היום הכי עמוס בשבוע.", c:"work"},
      {e:"Who's the oldest in your family?", h:"מי הכי מבוגר במשפחה שלך?", c:"home"},
      {e:"It was the hardest year of my career.", h:"זו הייתה השנה הכי קשה בקריירה שלי.", c:"work"},
      {e:"This is the most comfortable chair.", h:"זה הכיסא הכי נוח.", c:"home"},
      {e:"He's the best player on the team.", h:"הוא השחקן הכי טוב בקבוצה.", c:"fun"},
      {e:"What's the best time to call you?", h:"מה הזמן הכי טוב להתקשר אליך?", c:"work"},
      {e:"Mount Everest is the highest mountain in the world.", h:"האוורסט הוא ההר הכי גבוה בעולם.", c:"learn"},
      {e:"It's the easiest app to use.", h:"זו האפליקציה הכי קלה לשימוש.", c:"tech"},
      {e:"That's the funniest thing I've ever heard.", h:"זה הדבר הכי מצחיק ששמעתי אי פעם.", c:"fun"},
      {e:"Summer is the hottest time of the year.", h:"הקיץ הוא הזמן הכי חם בשנה.", c:"daily"},
      {e:"She has the most experience on the team.", h:"יש לה הכי הרבה ניסיון בצוות.", c:"work", n:"the most לפני שם פירושו ״הכי הרבה״: יותר ניסיון מכל האחרים."},
      {e:"This is the least expensive hotel.", h:"זה המלון הכי פחות יקר.", c:"travel"},
      {e:"It's one of the most popular apps in the world.", h:"זו אחת האפליקציות הכי פופולריות בעולם.", c:"tech"},
      {e:"You're the kindest person here.", h:"אתה האדם הכי נחמד פה.", c:"feel"},
      {e:"What's the most interesting place you've visited?", h:"מה המקום הכי מעניין שביקרת בו?", c:"travel"},
      {e:"The first day is always the hardest.", h:"היום הראשון תמיד הכי קשה.", c:"learn"},
      {e:"This is the biggest mistake of my life.", h:"זו הטעות הכי גדולה בחיים שלי.", c:"feel"},
      {e:"He lives the farthest from the office.", h:"הוא גר הכי רחוק מהמשרד.", c:"work"},
      {e:"It's the best pizza I've ever eaten.", h:"זו הפיצה הכי טובה שאכלתי אי פעם.", c:"food"},
      {e:"The youngest kid is three.", h:"הילד הכי קטן בן שלוש.", c:"home"},
      {e:"Which line is the shortest?", h:"איזה תור הכי קצר?", c:"daily"},
      /* richer words, the same grammar */
      {e:"This is the most complicated case of the year.", h:"זה המקרה הכי מסובך השנה.", c:"work", r:1},
      {e:"He's the most experienced person on the team.", h:"הוא האדם הכי מנוסה בצוות.", c:"work", r:1},
      {e:"It was the worst decision of my career.", h:"זו הייתה ההחלטה הכי גרועה בקריירה שלי.", c:"feel", r:1},
      {e:"What's the most efficient way to learn?", h:"מהי הדרך הכי יעילה ללמוד?", c:"learn", r:1},
      {e:"The cheapest option isn't always the best one.", h:"האפשרות הכי זולה היא לא תמיד הטובה ביותר.", c:"daily", r:1},
      {e:"She's the least predictable person I know.", h:"היא האדם הכי פחות צפוי שאני מכיר.", c:"friends", r:1},
      {e:"This is the latest version of the contract.", h:"זו הגרסה העדכנית ביותר של החוזה.", c:"work", r:1},
      {e:"The most important lesson is patience.", h:"השיעור הכי חשוב הוא סבלנות.", c:"learn", r:1},
      {e:"It's one of the oldest cities in the world.", h:"זו אחת הערים הכי עתיקות בעולם.", c:"travel", r:1},
      {e:"Trust is the most valuable thing we have.", h:"אמון הוא הדבר הכי יקר שיש לנו.", c:"friends", r:1},
      {e:"That was the hardest conversation of my life.", h:"זו הייתה השיחה הכי קשה בחיים שלי.", c:"feel", r:1},
      {e:"Which platform has the highest ratings?", h:"לאיזו פלטפורמה יש הדירוגים הכי גבוהים?", c:"tech", r:1}
    ]
  }
  ],
  traps: [
    {t:"cmp", h:"הדירה הזאת יותר גדולה.", w:"This apartment is more big.", o:["This apartment is bigger.","This apartment is more big.","This apartment is more bigger."],
     y:"big היא מילה קצרה, ולכן מוסיפים er: bigger. more בא רק לפני מילים ארוכות (more expensive). בעברית ״יותר״ בא לפני כל תיאור, ולכן מתפתים ל־more big. more bigger מחבר את שתי הדרכים, וזו טעות כפולה."},
    {t:"cmp", h:"הרכבת מהירה יותר מהאוטובוס.", w:"The train is faster from the bus.", o:["The train is faster than the bus.","The train is faster from the bus.","The train is faster then the bus."],
     y:"״מ…״ בהשוואה באנגלית הוא than: faster than the bus. from הוא תרגום של ״מ…״ העברית, ונשמע כמו ״מגיע מהאוטובוס״. then פירושו ״אז״, ונשמע כמעט כמו than, אבל נכתב אחרת."},
    {t:"cmp", h:"זה הרבה יותר טוב.", w:"It's very better.", o:["It's much better.","It's very better.","It's more better."],
     y:"״הרבה יותר״ לפני השוואה: much (או a lot): much better. very לא בא לפני השוואה. better הוא כבר ״יותר טוב״, ולכן more better שגוי."},
    {t:"cmp", h:"זה לא יקר כמו שחשבתי.", w:"It's not expensive like I thought.", o:["It's not as expensive as I thought.","It's not expensive like I thought.","It's not more expensive than I thought."],
     y:"״לא יקר כמו שחשבתי״ הוא not as expensive as I thought, עם as לפני התיאור ואחריו. like לא עושה את העבודה הזאת בהשוואה. האפשרות השלישית, It's not more expensive than I thought, היא אנגלית תקינה, אבל היא אומרת דבר אחר: ״זה לא יקר יותר ממה שחשבתי״, כלומר אולי בדיוק כמו שחשבת."},
    {t:"cmp", h:"תל אביב יקרה יותר מחיפה.", w:"Tel Aviv is expensiver than Haifa.", o:["Tel Aviv is more expensive than Haifa.","Tel Aviv is expensiver than Haifa.","Tel Aviv is more expensiver than Haifa."],
     y:"expensive היא מילה ארוכה (שלוש הברות), ולכן more לפניה: more expensive. er בא רק למילים קצרות. more expensiver מחבר את שתי הדרכים."},
    {t:"cmp", h:"האנגלית שלי משתפרת.", w:"My English is becoming more good.", o:["My English is getting better.","My English is becoming more good.","My English is improving more good."],
     y:"״משתפר״ באנגלית יומיומית: getting better (או improving לבד). good הוא חריג: good ← better, ולכן more good שגוי. become אפשרי, אבל get הרבה יותר טבעי בדיבור."},
    {t:"sup", h:"זו העיר הכי גדולה בישראל.", w:"It's the most big city in Israel.", o:["It's the biggest city in Israel.","It's the most big city in Israel.","It's biggest city in Israel."],
     y:"big קצרה, ולכן ״הכי״ הוא the + est: the biggest (מכפילים g). the most בא רק לפני מילים ארוכות. בלי the המשפט חסר: לפני ״הכי״ תמיד the."},
    {t:"sup", h:"זה היום הכי טוב בחיים שלי.", w:"It's the most good day of my life.", o:["It's the best day of my life.","It's the most good day of my life.","It's the better day of my life."],
     y:"good הוא חריג: the best. the most good שגוי. better הוא ״יותר טוב״ (בין שניים), ולא ״הכי טוב״. בעברית ״הכי״ בא לפני כל תיאור, ולכן מתפתים ל־the most good."},
    {t:"sup", h:"אחת המסעדות הכי טובות בעיר.", w:"one of the best restaurant in town", o:["one of the best restaurants in town","one of the best restaurant in town","one of best restaurants in town"],
     y:"אחרי one of the בא תמיד רבים: restaurants. המשמעות היא ״אחת מתוך המסעדות הכי טובות״, כלומר יש כמה. באפשרות השנייה חסר ה־s, ובשלישית חסר ה־the לפני best. גם בעברית אומרים ״אחת המסעדות״, ברבים."},
    {t:"sup", h:"הסרט הכי טוב שראיתי אי פעם.", w:"The best movie that I saw ever.", o:["The best movie I've ever seen.","The best movie that I saw ever.","The most good movie I ever saw."],
     y:"״הכי … שאי פעם…״: the best … I've ever + צורה שלישית: I've ever seen. ever בא לפני הפועל, לא בסוף. באנגלית אמריקאית מדוברת שומעים גם I ever saw, אבל the most good שגוי בכל מקרה."},
    {t:"sup", h:"הכי טוב בעולם", w:"the best of the world", o:["the best in the world","the best of the world","the most best in the world"],
     y:"״בעולם״ במובן ״במקום״: in the world: the best in the world. of מתאים לזמן ולקבוצה (the best of all, the best day of my life). most best מחבר שתי דרכים של ״הכי״."},
    {t:"sup", h:"החבר הכי טוב שלי", w:"the my best friend", o:["my best friend","the my best friend","my the best friend"],
     y:"עם my, your, his (״שלי״, ״שלך״), אין the: my best friend. the my ו־my the שגויים. בעברית ״החבר הכי טוב שלי״ עם ה׳ הידיעה, ובאנגלית my מחליף את the."}
  ],
  choose: [
    {t:"cmp", s:"This apartment is ___ than ours.", o:["bigger","more big","biggest"], y:"התשובה: bigger. big קצרה, ולכן er (ומכפילים g). more big שגוי, ו־biggest הוא ״הכי״, לא ״יותר״."},
    {t:"cmp", s:"Tel Aviv is ___ expensive than Haifa.", o:["more","much","most"], y:"התשובה: more. expensive ארוכה, ולכן more לפניה. much expensive שגוי (much בא לפני השוואה מוכנה: much more expensive), ו־most הוא ״הכי״."},
    {t:"cmp", s:"The train is faster ___ the bus.", o:["than","from","then"], y:"התשובה: than. ״מ…״ בהשוואה הוא than. from הוא ״מ…״ של מקום, ו־then פירושו ״אז״. than ו־then נשמעים כמעט אותו דבר."},
    {t:"cmp", s:"I feel ___ better now.", o:["much","very","more"], y:"התשובה: much. ״הרבה יותר טוב״ = much better. very לא בא לפני השוואה, ו־more better שגוי כי better כבר כולל ״יותר״."},
    {t:"cmp", s:"It's not ___ expensive as I thought.", o:["as","than","like"], y:"התשובה: as. ״לא … כמו…״ = not as … as. than בא אחרי השוואה (more expensive than), ו־like לא בונה את המבנה הזה."},
    {t:"cmp", s:"My English is getting ___.", o:["better","more good","gooder"], y:"התשובה: better. good הוא חריג: good ← better. more good ו־gooder לא קיימים. getting better = משתפר."},
    {t:"cmp", s:"Today is ___ than yesterday.", o:["hotter","hoter","more hot"], y:"התשובה: hotter. hot קצרה, עם תנועה אחת ועיצור אחד בסוף, ולכן מכפילים: hotter. hoter שגוי בכתיב, ו־more hot שגוי כי המילה קצרה."},
    {t:"sup", s:"It's ___ best day of my life.", o:["the","a","(בלי מילה)"], y:"התשובה: the. לפני ״הכי״ תמיד the, כי יש רק יום אחד שהוא הכי טוב. a best ובלי מילה שגויים. (רק עם my, your בלי the.)"},
    {t:"sup", s:"Jerusalem is the ___ city in Israel.", o:["biggest","bigger","most big"], y:"התשובה: biggest. ״הכי״ למילה קצרה: est. bigger הוא ״יותר״, ו־most big שגוי. big ← biggest: מכפילים את g."},
    {t:"sup", s:"This is the ___ expensive phone.", o:["most","more","much"], y:"התשובה: most. expensive ארוכה, ולכן ״הכי״ הוא the most. more הוא ״יותר״, ו־much לא בונה ״הכי״."},
    {t:"sup", s:"It's one of the best ___.", o:["restaurants","restaurant","restaurant's"], y:"התשובה: restaurants. one of the ואחריו רבים: אחת מתוך הרבה מסעדות. restaurant ביחיד שגוי, ו־restaurant's הוא ״של המסעדה״."},
    {t:"sup", s:"That was the worst movie I've ever ___.", o:["seen","saw","see"], y:"התשובה: seen. אחרי I've (I have) באה הצורה השלישית: seen. saw הוא עבר פשוט, ו־see הוא בסיס."},
    {t:"sup", s:"Mount Everest is the highest mountain ___ the world.", o:["in","of","from"], y:"התשובה: in. במקום: the highest mountain in the world. of מתאים לזמן או לקבוצה (the best day of my life), ו־from לא מתאים."},
    {t:"sup", s:"She has ___ experience on the team.", o:["the most","the more","most of"], y:"התשובה: the most. ״הכי הרבה״ = the most. the more ו־most of לא מתאימים כאן. most בלי the פירושו ״רוב״."}
  ],
  meaning: [
    {t:"cmp", e:"It's not as big as I thought.", o:["זה קטן ממה שחשבתי","זה גדול כמו שחשבתי","זה גדול ממה שחשבתי"], y:"not as … as אומר שזה פחות ממה שחשבת: לא גדול כמו שחשבתי, כלומר קטן יותר. ״גדול כמו שחשבתי״ הוא It's as big as I thought."},
    {t:"cmp", e:"My English is getting better.", o:["האנגלית שלי משתפרת","האנגלית שלי הכי טובה","האנגלית שלי טובה מאוד"], y:"get better פירושו להשתפר, תהליך. ״הכי טובה״ הוא the best, ו״טובה מאוד״ הוא very good. getting מראה שזה קורה עכשיו."},
    {t:"cmp", e:"She's two years older than me.", o:["היא גדולה ממני בשנתיים","היא בת שנתיים","אני גדול ממנה בשנתיים"], y:"older than me: מבוגרת ממני, וההפרש בא לפני: two years older. אם אני הייתי המבוגר: I'm two years older than her. ״היא בת שנתיים״ הוא She's two years old, בלי older ובלי than."},
    {t:"cmp", e:"It's a bit cheaper.", o:["זה קצת יותר זול","זה הרבה יותר זול","זה הכי זול"], y:"a bit לפני השוואה: קצת. ״הרבה יותר״ הוא much cheaper, ו״הכי זול״ הוא the cheapest. a little אומר אותו דבר."},
    {t:"sup", e:"one of the best", o:["אחד הטובים ביותר","הכי טוב, היחיד","אחד טוב"], y:"one of the best פירושו ״אחד מתוך הטובים ביותר״. ״הכי טוב, היחיד״ הוא the best, ו״אחד טוב״ הוא a good one."},
    {t:"sup", e:"the least expensive", o:["הכי פחות יקר (הכי זול)","הכי יקר","פחות יקר מ…"], y:"the least הוא ההפך של the most: הכי פחות. ״פחות יקר מ…״ הוא less expensive than. בפועל זה ״הכי זול״."},
    {t:"sup", e:"the best movie I've ever seen", o:["הסרט הכי טוב שראיתי אי פעם","הסרט האחרון שראיתי","סרט טוב שראיתי פעם"], y:"the best … I've ever seen: הכי טוב מכל מה שראיתי בחיים. ״האחרון שראיתי״ הוא the last movie I saw. ״סרט טוב שראיתי פעם״ היה a good movie I once saw."},
    {t:"sup", e:"She has the most experience.", o:["יש לה הכי הרבה ניסיון","יש לה רוב הניסיון","יש לה יותר ניסיון ממני"], y:"the most לבד פירושו ״הכי הרבה״. ״יותר ממני״ הוא more experience than me. ו־most בלי the הוא ״רוב״."}
  ],
  scene: {
    who: "Maya · apartment hunting",
    intro: "השווה עם מאיה בין שתי הדירות, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: er למילים קצרות (bigger, cheaper, closer), more למילים ארוכות, than ולא from, ו־the … est או the most ל״הכי״.",
    q: [
      {e:"So, which apartment do you like more?", h:"אמור איזו דירה אתה מעדיף, ולמה.", m:"I like the first one more. It's bigger."},
      {e:"But the second one is cheaper, right?", h:"השווה מחיר וגודל.", m:"Yes, it's a bit cheaper, but it's smaller."},
      {e:"Which one is closer to your work?", h:"השווה מרחק.", m:"The first one is closer. It's only ten minutes by bus."},
      {e:"What about the neighborhoods?", h:"השווה בין השכונות.", m:"The second neighborhood is quieter, but the first one is more interesting."},
      {e:"Is it the best apartment you've seen?", h:"ענה בעזרת ״הכי״.", m:"Yes, it's the best apartment I've seen so far."},
      {e:"So what's the most important thing for you?", h:"אמור מה הכי חשוב לך.", m:"The most important thing is the location."}
    ]
  }
});
