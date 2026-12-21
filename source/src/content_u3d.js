/* World 3, unit 4: imagining. Real conditions (If it rains, we'll…; when / as soon as + present) and unreal ones (If I had…, I'd…; If I were you; I wish). */
window.UNITS.push({
  id: "u3d", world: 3, order: 5,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "לדמיין",
  story: "ארוחת צהריים עם הצוות. עומר מציע משחק: ״מה היית עושה אם…״, ובדרך מתכננים גם את המסיבה של יום שישי. בסוף היחידה תדבר על מה שיקרה אם…, ועל מה שהיה קורה אילו…, בלי להכניס will או would למקום הלא נכון.",
  goals: [
    "תנאי אמיתי בעתיד: If it rains, we'll stay home.",
    "להשאיר את if ו־when בהווה: When I get home, I'll call you.",
    "לדמיין: If I had more time, I'd learn Spanish.",
    "לתת עצה: If I were you, I'd take the job.",
    "להגיד ״הלוואי״: I wish I had more time."
  ],
  coach: "World 3 (B1), unit 'Imagining': first conditional for real future conditions (If + present simple, will / can / might / imperative), no will after if, when, as soon as, before, after, until (When I get home, I'll call you), unless = if not, zero conditional for general truths (If you heat ice, it melts); second conditional for unreal or unlikely present and future situations (If + past simple, would / 'd + base verb; could, might), the past form does not mean past time, were with I / he / she / it (If I were you, I'd…; was is common in speech), What would you do if…?, I'd love to…, It would be great if…, I wish + past (I wish I had…, I wish I could…) vs I hope + will. Typical Hebrew-speaker errors: 'If it will rain', 'When I will get home', 'As soon as I'll know', 'unless I won't be', 'If I would have money, I would buy', 'If I was you, I will', 'I wish I have', 'What will you do if you would win'.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "if1",
    name: "אם… אז: If it rains, we'll…",
    tag: "If + הווה, will + פועל / When I get home, I'll…",
    goal: "לדבר על תנאי אמיתי: משהו שיכול לקרות, ומה יקרה אז.",
    time: "future",
    train: [["If","q","אם"],["it rains,","rest","הווה פשוט"],["we'll","have","will"],["stay","v","פועל בבסיס"],["home","rest","השאר"]],
    hint: ["תנאי אמיתי, שיכול לקרות? If + הווה פשוט, ואז will + בסיס","אחרי if לא בא will, גם כשמדברים על העתיד: If it rains (לא If it will rain)","אותו כלל אחרי when, as soon as, before, after, until: When I get home, I'll call you","אמת כללית, שקורה תמיד? If + הווה, ואז שוב הווה: If you heat ice, it melts"],
    dis: ["will","would","rained","when"],
    chunks: [
      {e:"If you want, I'll …", h:"אם תרצה, אני …"},
      {e:"If I have time, I'll …", h:"אם יהיה לי זמן, …"},
      {e:"If it rains, …", h:"אם ירד גשם, …"},
      {e:"When I get home, I'll …", h:"כשאגיע הביתה, …"},
      {e:"as soon as …", h:"ברגע ש…"},
      {e:"unless …", h:"אלא אם כן …"},
      {e:"What will you do if …?", h:"מה תעשה אם …?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "תנאי אמיתי: משהו שבהחלט יכול לקרות, ומה יקרה אם הוא יקרה. If it rains, we'll stay home (אם ירד גשם, נישאר בבית). If you need help, call me (אם תצטרך עזרה, תתקשר אליי)."
      ]},
      {h:"איך בונים את זה", p:[
        "§If + הווה פשוט, will + פועל בבסיס",
        "§will + פועל בבסיס + if + הווה פשוט",
        "הסדר חופשי. כשהחלק של if בא ראשון, שמים אחריו פסיק: If it rains, we'll stay home. כשהוא בא שני, בלי פסיק: We'll stay home if it rains."
      ]},
      {h:"אחרי if: בלי will", p:[
        "באנגלית החלק של if נשאר בהווה, גם כשהוא מדבר על העתיד: If I see him, I'll tell him (אם אראה אותו, אגיד לו). לא If I will see him. ה־will בחלק השני כבר מספר לשומע שמדובר בעתיד, ופעם אחת מספיקה.",
        "יש מקרה אחד שבו שומעים will אחרי if: בקשה מנומסת. If you'll wait a moment, I'll check (אם תוכל לחכות רגע, אבדוק). בתנאי רגיל אין שם will."
      ]},
      {h:"when, as soon as, before, after, until", p:[
        "אותו כלל מתאים גם למילים של זמן: when (כש…), as soon as (ברגע ש…), before (לפני ש…), after (אחרי ש…), until (עד ש…). When I get home, I'll call you. As soon as I know, I'll tell you. I'll wait until you come.",
        "if אומר ״אולי זה יקרה״, ו־when אומר ״זה בטוח יקרה, רק לא ברור מתי״. If he calls הוא ״אם הוא יתקשר״, ו־When he calls הוא ״כשהוא יתקשר״."
      ]},
      {h:"בחלק השני: לא רק will", p:[
        "בחלק השני לא חייב להיות will. אפשר לתת הוראה, ואז פותחים ישר בפועל: If you're tired, go to sleep (אם אתה עייף, לך לישון).",
        "אפשר גם can, might או should: If you need help, you can call me (אתה יכול להתקשר אליי). If it's sunny, we might go to the beach (אולי נלך לים)."
      ]},
      {h:"unless: אלא אם כן", p:[
        "unless פירושו ״אלא אם כן״. I'll be there unless I'm sick הוא ״אהיה שם, אלא אם כן אהיה חולה״.",
        "גם אחרי unless הפועל בהווה, בלי will. ולא מוסיפים not, כי השלילה כבר נמצאת בתוך המילה: unless I'm sick, ולא unless I'm not sick."
      ]},
      {h:"אמת כללית", p:[
        "כשמשהו קורה תמיד, כמו חוק טבע, שני החלקים בהווה ואין will: If you heat water to 100 degrees, it boils (מים רותחים ב־100 מעלות). If you mix blue and yellow, you get green (כחול וצהוב נותנים ירוק)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אם״ בעברית פותחת גם שאלה עקיפה: ״אני לא יודע אם הוא יבוא״. שם דווקא יש will: I don't know if he'll come. הכלל ״בלי will״ חל רק כש־if פותחת תנאי.",
        "״כשאגיע״ הוא בעברית עתיד, ולכן יוצא When I will arrive. גם כאן באנגלית רק חלק התוצאה בא עם will: When I arrive, I'll call you."
      ]}
    ],
    bridges: [
      {h:"אם ירד גשם, נישאר בבית", e:"If it rains, we'll stay home.", n:"״אם ירד״ בעברית הוא עתיד. באנגלית אחרי if בא הווה (rains), וה־will מופיע רק בחלק השני."},
      {h:"אם תצטרך עזרה, תתקשר אליי", e:"If you need help, call me.", n:"החלק השני לא חייב להיות עתיד. אפשר גם לבקש: call me."},
      {h:"כשאגיע הביתה, אתקשר אליך", e:"When I get home, I'll call you.", n:"אחרי when של עתיד בא הווה, בדיוק כמו אחרי if: When I get home, ולא When I will get."},
      {h:"ברגע שאדע, אגיד לך", e:"As soon as I know, I'll tell you.", n:"as soon as הוא ״ברגע ש…״. גם אחריו הווה: As soon as I know."},
      {h:"אבוא, אלא אם כן אהיה חולה", e:"I'll come unless I'm sick.", n:"unless כבר כולל ״לא״, ולכן הפועל אחריו חיובי: unless I'm sick."},
      {h:"מה תעשה אם לא תקבל את העבודה?", e:"What will you do if you don't get the job?", n:"בשאלה will עובר לפני you. החלק של if נשאר בהווה, גם כשהוא בסוף: if you don't get."}
    ],
    pairs: [
      {a:["If it rains, we'll stay home.","אם ירד גשם, נישאר בבית."], b:["When it rains, we stay home.","כשיורד גשם, אנחנו נשארים בבית (תמיד)."], w:"If … we'll stay: פעם אחת, ואולי לא יקרה. When … we stay: כל פעם שיורד גשם, תמיד."},
      {a:["If I see him, I'll tell him.","אם אראה אותו, אגיד לו (אולי אראה)."], b:["When I see him, I'll tell him.","כשאראה אותו, אגיד לו (בטוח שאראה)."], w:"if: לא בטוח שאפגוש אותו. when: ברור שאפגוש, רק לא יודע מתי. בעברית ההבדל הוא ״אם״ מול ״כש…״."},
      {a:["I'll come if I'm not sick.","אבוא אם לא אהיה חולה."], b:["I'll come unless I'm sick.","אבוא, אלא אם כן אהיה חולה."], w:"אותה משמעות, שתי דרכים. ב־unless ה״לא״ כבר בפנים, ולכן לא אומרים unless I'm not."},
      {a:["If you're tired, go to sleep.","אם אתה עייף, לך לישון."], b:["If you're tired, you should rest.","אם אתה עייף, כדאי לך לנוח."], w:"אחרי If you're tired יכולה לבוא פקודה חברית (go to sleep) או עצה עדינה יותר (you should rest)."}
    ],
    examples: [
      {e:"If it rains, we'll stay home.", h:"אם ירד גשם, נישאר בבית.", c:"daily"},
      {e:"If you need help, call me.", h:"אם תצטרך עזרה, תתקשר אליי.", c:"friends"},
      {e:"When I get home, I'll call you.", h:"כשאגיע הביתה, אתקשר אליך.", c:"home"},
      {e:"I'll tell him if I see him.", h:"אגיד לו אם אראה אותו.", c:"work"},
      {e:"If you're tired, go to sleep.", h:"אם אתה עייף, לך לישון.", c:"feel"},
      {e:"As soon as I know, I'll tell you.", h:"ברגע שאדע, אגיד לך.", c:"work"},
      {e:"What will you do if you don't get the job?", h:"מה תעשה אם לא תקבל את העבודה?", c:"work"},
      {e:"If we leave now, we'll catch the train.", h:"אם נצא עכשיו, נספיק לתפוס את הרכבת.", c:"travel"},
      {e:"I'll be there unless I'm sick.", h:"אהיה שם, אלא אם כן אהיה חולה.", c:"friends"},
      {e:"If you heat ice, it melts.", h:"אם מחממים קרח, הוא נמס.", c:"learn", n:"זו אמת כללית שנכונה תמיד, ולכן הווה בשני החלקים, בלי will."},
      {e:"If the app crashes, restart your phone.", h:"אם האפליקציה קורסת, תפעיל מחדש את הטלפון.", c:"tech"},
      {e:"I won't buy it if it's too expensive.", h:"לא אקנה את זה אם זה יקר מדי.", c:"fun"},
      {e:"If you practice every day, you'll improve fast.", h:"אם תתרגל כל יום, תשתפר מהר.", c:"learn"},
      {e:"We'll start when everyone arrives.", h:"נתחיל כשכולם יגיעו.", c:"work"},
      {e:"If it's sunny tomorrow, we might go to the beach.", h:"אם יהיה שמשי מחר, אולי נלך לים.", c:"fun"},
      {e:"I'll wait here until you come back.", h:"אחכה פה עד שתחזור.", c:"daily"},
      {e:"If you don't hurry, you'll miss the bus.", h:"אם לא תמהר, תפספס את האוטובוס.", c:"travel"},
      {e:"If I have time, I'll cook dinner.", h:"אם יהיה לי זמן, אבשל ארוחת ערב.", c:"food"},
      {e:"Call me before you leave.", h:"תתקשר אליי לפני שאתה יוצא.", c:"travel"},
      {e:"If the baby wakes up, I'll feed her.", h:"אם התינוקת תתעורר, אאכיל אותה.", c:"home"},
      {e:"You can stay with us if you want.", h:"אתה יכול להישאר אצלנו אם תרצה.", c:"friends"},
      {e:"If you send me the file, I'll check it today.", h:"אם תשלח לי את הקובץ, אבדוק אותו היום.", c:"work"},
      {e:"If it doesn't work, try again.", h:"אם זה לא עובד, תנסה שוב.", c:"tech"},
      {e:"I'll buy the tickets as soon as they're available.", h:"אקנה את הכרטיסים ברגע שהם יהיו זמינים.", c:"fun"},
      {e:"If you eat too much sugar, you'll feel tired.", h:"אם תאכל יותר מדי סוכר, תרגיש עייף.", c:"food"},
      {e:"We won't finish on time unless we work harder.", h:"לא נסיים בזמן, אלא אם כן נעבוד קשה יותר.", c:"work"},
      {e:"If I pass the exam, I'll celebrate.", h:"אם אעבור את המבחן, אחגוג.", c:"learn"},
      {e:"If you get lost, ask someone.", h:"אם תלך לאיבוד, תשאל מישהו.", c:"travel"},
      {e:"If you mix blue and yellow, you get green.", h:"אם מערבבים כחול וצהוב, מקבלים ירוק.", c:"learn"},
      {e:"I'll feel better after I sleep.", h:"ארגיש טוב יותר אחרי שאשן.", c:"feel"},
      {e:"If it's cold, take a jacket.", h:"אם קר, קח מעיל.", c:"daily"},
      {e:"If the price goes down, I'll buy it.", h:"אם המחיר ירד, אקנה את זה.", c:"tech"}
    ]
  },
  {
    id: "if2",
    name: "לדמיין: If I had…, I'd…",
    tag: "If + עבר, would + פועל / If I were you… / I wish…",
    goal: "לדמיין מצב שלא קיים עכשיו, ולהגיד מה היה קורה אז.",
    time: "unreal",
    train: [["If","q","אם"],["I had","v2","עבר (דמיון)"],["more time,","rest","השאר"],["I'd","have","would"],["travel","v","פועל בבסיס"]],
    hint: ["דמיון: לא אמיתי עכשיו, או כמעט בלתי אפשרי? If + עבר פשוט, would ('d) + בסיס","העבר אחרי if לא מדבר על העבר: If I had money = אילו היה לי כסף (עכשיו)","עצה: If I were you, I'd… (were גם עם I)","גם כאן: אחרי if בלי would (If I had, לא If I would have)"],
    dis: ["will","have","would","was"],
    chunks: [
      {e:"If I were you, I'd …", h:"במקומך, הייתי …"},
      {e:"If I had …, I'd …", h:"אם היה לי …, הייתי …"},
      {e:"What would you do if …?", h:"מה היית עושה אם …?"},
      {e:"I'd love to …", h:"הייתי שמח ל…"},
      {e:"It would be great if …", h:"היה נהדר אם …"},
      {e:"I wish I had …", h:"הלוואי שהיה לי …"},
      {e:"I wouldn't …", h:"לא הייתי …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "דמיון: מצב שלא קיים עכשיו, או שכמעט אין סיכוי שיקרה. If I had more time, I'd learn Spanish (אם היה לי יותר זמן, הייתי לומד ספרדית; אבל אין לי). If I won the lottery, I'd buy a house (אם הייתי זוכה בלוטו, הייתי קונה בית)."
      ]},
      {h:"איך בונים את זה", p:[
        "§If + עבר פשוט, would ('d) + פועל בבסיס",
        "§would + פועל בבסיס + if + עבר פשוט",
        "would זהה לכולם: I would, she would, they would. בדיבור הוא מתקצר ל־'d ונצמד למי שעושה: I'd, she'd, they'd."
      ]},
      {h:"עבר שהוא לא עבר", p:[
        "had או lived אחרי if נראים כמו עבר, אבל הם לא מספרים על העבר. הם רק מסמנים ״זה לא אמיתי״: If I lived in Paris הוא ״אילו גרתי בפריז״, עכשיו.",
        "ואיך מדמיינים על העבר עצמו, כמו ״אם הייתי יודע אתמול״? לזה יש מבנה נפרד, If I had known, ותלמד אותו בעולם 4. הכלי הזה מדבר רק על עכשיו או על העתיד."
      ]},
      {h:"were", p:[
        "במשפטי דמיון אומרים were לכולם, גם עם I, he, she, it: If I were you… (אם הייתי במקומך). If she were here… (אם היא הייתה פה).",
        "בדיבור שומעים גם was, למשל If I was rich, וזה בסדר. אבל If I were you הוא ביטוי קבוע, ושם עדיף להישאר עם were."
      ]},
      {h:"תנאי אמיתי או דמיון?", p:[
        "If I have time, I'll call you: אולי יהיה לי זמן ואולי לא. זה אפשרי באמת, ולכן הווה ו־will.",
        "If I had time, I'd call you: אין לי זמן, ואני רק מדמיין. לכן עבר ו־would.",
        "הבחירה תלויה במה שאתה חושב שיכול לקרות. מי שמאמין שיזכה יגיד If I win, ומי שחולם יגיד If I won."
      ]},
      {h:"עצה: If I were you", p:[
        "If I were you, I'd take the job הוא ״במקומך הייתי לוקח את העבודה״. זו דרך רכה ונפוצה מאוד לייעץ, כי אתה מדבר על עצמך ולא אומר לשני מה לעשות.",
        "אפשר להשמיט את החלק הראשון ולהישאר עם I'd take it (אני הייתי לוקח). בשלילה: I wouldn't worry (אני לא הייתי דואג)."
      ]},
      {h:"I wish: הלוואי", p:[
        "I wish הוא ״הלוואי״: I wish I had more time (הלוואי שהיה לי יותר זמן). I wish I could speak French (הלוואי שיכולתי לדבר צרפתית). I wish it weren't so hot (הלוואי שלא היה כל כך חם).",
        "גם אחרי I wish הפועל בעבר, כי גם זה דמיון. אם הדבר באמת יכול לקרות, אומרים I hope, ואז בלי עבר: I hope I have time tomorrow (אני מקווה שיהיה לי זמן מחר)."
      ]},
      {h:"could ו־might", p:[
        "במקום would אפשר לומר could, ״הייתי יכול״: If I had a car, I could drive you (אם הייתה לי מכונית, הייתי יכול להסיע אותך).",
        "אפשר גם might, ״אולי היה״: If you asked him, he might say yes (אם היית שואל אותו, אולי הוא היה מסכים)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אם היה לי כסף, הייתי קונה בית״ נשמע דומה בשני החלקים, עם ״היה״ ו״הייתי״. לכן הראש שם would בשניהם, ויוצא If I would have money, I would buy a house.",
        "באנגלית לכל חלק יש תפקיד אחר. אחרי if בא עבר פשוט (If I had money), ורק בחלק של התוצאה בא would (I'd buy a house)."
      ]}
    ],
    bridges: [
      {h:"אם היה לי יותר זמן, הייתי לומד ספרדית", e:"If I had more time, I'd learn Spanish.", n:"אין לי זמן, ואני מדמיין. הדמיון מסומן בעבר (had), ובחלק השני ״הייתי״ הוא would, בקיצור I'd."},
      {h:"במקומך, הייתי לוקח את העבודה", e:"If I were you, I'd take the job.", n:"״במקומך״ הוא If I were you, משפט קבוע. אחריו תמיד I'd ופועל."},
      {h:"מה היית עושה אם היית זוכה בלוטו?", e:"What would you do if you won the lottery?", n:"would עובר לפני you. won הוא עבר רק בצורה: לא מדברים על לוטו שהיה, אלא על דמיון."},
      {h:"הלוואי שהייתי יכול לבוא", e:"I wish I could come.", n:"״הלוואי״ הוא I wish, ואחריו צורת עבר: could ולא can, כי זה לא אפשרי."},
      {h:"היה נהדר אם תוכל לעזור", e:"It would be great if you could help.", n:"בעברית ״אם תוכל״. באנגלית could, כי זו בקשה עדינה, כאילו רק מדמיינים שתעזור."},
      {h:"לא הייתי עושה את זה", e:"I wouldn't do that.", n:"wouldn't לבד הוא גם עצה מנומסת: ״אני במקומך לא הייתי עושה את זה״."}
    ],
    pairs: [
      {a:["If I have time, I'll call you.","אם יהיה לי זמן, אתקשר (אולי)."], b:["If I had time, I'd call you.","אם היה לי זמן, הייתי מתקשר (אין לי)."], w:"If I have time: אולי באמת יהיה לי. If I had time: אין לי, ואני רק מדמיין. אותה מילה, have או had, משנה את כל התמונה."},
      {a:["I would go.","הייתי הולך."], b:["I will go.","אני אלך."], w:"would הוא ״הייתי…״, ויש מאחוריו ״אם״. will הוא ״אני…״, החלטה אמיתית."},
      {a:["If I were you…","במקומך…"], b:["If I was there…","אילו הייתי שם… (דיבור)"], w:"אחרי if של דמיון הצורה התקנית היא were, גם עם I. בדיבור אומרים הרבה פעמים was, חוץ מהביטוי If I were you, שנשאר קבוע."},
      {a:["I wish I had a car.","הלוואי שהיה לי רכב (אין)."], b:["I hope I'll have a car.","אני מקווה שיהיה לי רכב (אולי)."], w:"I wish על משהו שאין עכשיו, ולכן צורת עבר (had). I hope על משהו שעוד יכול לקרות, ולכן will."}
    ],
    examples: [
      {e:"If I had more time, I'd learn Spanish.", h:"אם היה לי יותר זמן, הייתי לומד ספרדית.", c:"learn"},
      {e:"If I were you, I'd take the job.", h:"במקומך, הייתי לוקח את העבודה.", c:"work"},
      {e:"What would you do if you won the lottery?", h:"מה היית עושה אם היית זוכה בלוטו?", c:"fun"},
      {e:"I'd travel the world if I had the money.", h:"הייתי מטייל בעולם אם היה לי הכסף.", c:"travel"},
      {e:"If I lived closer, I'd visit more often.", h:"אם הייתי גר קרוב יותר, הייתי מבקר יותר.", c:"friends"},
      {e:"I wish I had more free time.", h:"הלוואי שהיה לי יותר זמן פנוי.", c:"feel"},
      {e:"It would be great if you could help.", h:"היה נהדר אם תוכל לעזור.", c:"work"},
      {e:"If she knew the answer, she'd tell us.", h:"אם היא הייתה יודעת את התשובה, היא הייתה אומרת לנו.", c:"learn"},
      {e:"I wouldn't do that if I were you.", h:"לא הייתי עושה את זה במקומך.", c:"friends"},
      {e:"If we had a bigger car, we could take everyone.", h:"אם היה לנו רכב גדול יותר, היינו יכולים לקחת את כולם.", c:"travel"},
      {e:"If I could live anywhere, I'd live by the sea.", h:"אם הייתי יכול לגור בכל מקום, הייתי גר ליד הים.", c:"home"},
      {e:"I'd love to come, but I'm busy.", h:"הייתי שמח לבוא, אבל אני עסוק.", c:"friends"},
      {e:"If it were cheaper, I'd buy it.", h:"אם זה היה זול יותר, הייתי קונה את זה.", c:"fun"},
      {e:"If I didn't have to work, I'd sleep late.", h:"אם לא הייתי צריך לעבוד, הייתי ישן עד מאוחר.", c:"daily"},
      {e:"What would you change if you were the boss?", h:"מה היית משנה אם היית הבוס?", c:"work"},
      {e:"If I spoke English better, I'd feel more confident.", h:"אם הייתי מדבר אנגלית טוב יותר, הייתי מרגיש בטוח יותר.", c:"learn"},
      {e:"I wish I could cook like my mother.", h:"הלוואי שהייתי יודע לבשל כמו אימא שלי.", c:"food"},
      {e:"If the app were faster, more people would use it.", h:"אם האפליקציה הייתה מהירה יותר, יותר אנשים היו משתמשים בה.", c:"tech"},
      {e:"If I had a dog, I'd walk it every morning.", h:"אם היה לי כלב, הייתי מוציא אותו כל בוקר.", c:"home"},
      {e:"Would you move abroad if you had the chance?", h:"היית עובר לחו״ל אם הייתה לך הזדמנות?", c:"travel"},
      {e:"If I knew his number, I'd call him.", h:"אם הייתי יודע את המספר שלו, הייתי מתקשר אליו.", c:"friends"},
      {e:"She'd be happier if she worked less.", h:"היא הייתה מאושרת יותר אם הייתה עובדת פחות.", c:"feel"},
      {e:"If computers could think, what would happen?", h:"אם מחשבים היו יכולים לחשוב, מה היה קורה?", c:"tech"},
      {e:"I wish it weren't so hot today.", h:"הלוואי שלא היה כל כך חם היום.", c:"daily"},
      {e:"If we ate out every night, we'd spend too much.", h:"אם היינו אוכלים בחוץ כל ערב, היינו מוציאים יותר מדי.", c:"food"},
      {e:"He'd help you if you asked him.", h:"הוא היה עוזר לך אם היית מבקש ממנו.", c:"work"},
      {e:"If I were rich, I'd open a school.", h:"אם הייתי עשיר, הייתי פותח בית ספר.", c:"learn"},
      {e:"If you could have any job, what would it be?", h:"אם היית יכול לבחור כל עבודה שתרצה, מה היית בוחר?", c:"work"},
      {e:"I wouldn't worry about it.", h:"לא הייתי דואג בגלל זה.", c:"feel"},
      {e:"If I had a robot, it would do the dishes.", h:"אם היה לי רובוט, הוא היה שוטף את הכלים.", c:"tech"},
      {e:"If it snowed in Tel Aviv, everyone would go crazy.", h:"אם היה יורד שלג בתל אביב, כולם היו משתגעים.", c:"daily"},
      {e:"It would be nice to have a garden.", h:"היה נחמד אם הייתה לנו גינה.", c:"home"}
    ]
  }
  ],
  traps: [
    {t:"if1", h:"אם ירד גשם, נישאר בבית.", w:"If it will rain, we'll stay home.", o:["If it rains, we'll stay home.","If it will rain, we'll stay home.","If it rains, we stay home tomorrow."],
     y:"אחרי if בא הווה פשוט, גם כשמדברים על העתיד: If it rains. will בא רק בחלק השני (we'll stay). בעברית ״אם ירד״ בעתיד, ולכן זו הטעות הנפוצה ביותר. בלי will בחלק השני (we stay) עם tomorrow לא טבעי."},
    {t:"if1", h:"כשאגיע הביתה, אתקשר אליך.", w:"When I will get home, I'll call you.", o:["When I get home, I'll call you.","When I will get home, I'll call you.","When I get home, I call you."],
     y:"אחרי when (וגם as soon as, before, after, until) בא הווה, גם בעתיד: When I get home. will רק בחלק השני. בלי will בחלק השני (I call you) זה נשמע כמו הרגל, ולא כמו הבטחה."},
    {t:"if1", h:"אם תצטרך עזרה, תתקשר אליי.", w:"If you will need help, call me.", o:["If you need help, call me.","If you will need help, call me.","If you needed help, call me."],
     y:"תנאי אמיתי: If + הווה: If you need help. will לא בא אחרי if. needed (עבר) מתאים לדמיון (If you needed help, I'd come), לא לתנאי אמיתי עם הוראה."},
    {t:"if1", h:"אבוא, אלא אם כן אהיה חולה.", w:"I'll come unless I won't be sick.", o:["I'll come unless I'm sick.","I'll come unless I won't be sick.","I'll come if I'm sick."],
     y:"unless כבר אומר ״אם לא״, ולכן אחריו חיובי ובהווה: unless I'm sick. won't אחרי unless הוא גם will אחרי מילת תנאי וגם שלילה כפולה. if I'm sick הופך את המשמעות."},
    {t:"if1", h:"ברגע שאדע, אגיד לך.", w:"As soon as I'll know, I'll tell you.", o:["As soon as I know, I'll tell you.","As soon as I'll know, I'll tell you.","As soon as I knew, I'll tell you."],
     y:"אחרי as soon as, כמו אחרי if ו־when, בא הווה: As soon as I know. 'll אחרי as soon as שגוי. knew (עבר) לא מתאים לעתיד אמיתי."},
    {t:"if1", h:"אם מחממים קרח, הוא נמס.", w:"If you will heat ice, it melts.", o:["If you heat ice, it melts.","If you will heat ice, it melts.","If you heat ice, it would melt."],
     y:"אמת כללית, שקורה תמיד: הווה בשני החלקים: If you heat ice, it melts. will לא בא אחרי if. would מתאים לדמיון, לא לעובדה מדעית."},
    {t:"if2", h:"אם היה לי כסף, הייתי קונה בית.", w:"If I would have money, I would buy a house.", o:["If I had money, I'd buy a house.","If I would have money, I would buy a house.","If I have money, I would buy a house."],
     y:"בדמיון, אחרי if בא עבר פשוט: If I had money. would בא רק בחלק של התוצאה. בעברית ״הייתי״ מופיע בשני החלקים, ולכן מתפתים ל־If I would have. If I have עם would מערבב תנאי אמיתי עם דמיון."},
    {t:"if2", h:"במקומך, הייתי לוקח את העבודה.", w:"If I was you, I will take the job.", o:["If I were you, I'd take the job.","If I was you, I will take the job.","If I am you, I'd take the job."],
     y:"עצה בדמיון: If I were you, I'd (I would) take the job. were גם עם I, בביטוי הקבוע הזה. will לא מתאים, כי זה דמיון (אני לא אתה). If I am you לא הגיוני."},
    {t:"if2", h:"הלוואי שהיה לי יותר זמן.", w:"I wish I have more time.", o:["I wish I had more time.","I wish I have more time.","I wish I will have more time."],
     y:"אחרי wish, כמו אחרי if בדמיון, בא עבר: I wish I had more time (אין לי). have בהווה ו־will have בעתיד לא מתאימים ל־wish. לתקווה אמיתית אומרים I hope I'll have more time."},
    {t:"if2", h:"מה היית עושה אם היית זוכה בלוטו?", w:"What will you do if you would win the lottery?", o:["What would you do if you won the lottery?","What will you do if you would win the lottery?","What would you do if you will win the lottery?"],
     y:"דמיון: would בשאלה, ועבר אחרי if: What would you do if you won…? would לא בא אחרי if, ו־will לא מתאים לדמיון. won היא הצורה השנייה של win."},
    {t:"if2", h:"הוא היה עוזר לך אם היית מבקש.", w:"He helps you if you asked him.", o:["He'd help you if you asked him.","He helps you if you asked him.","He'll help you if you would ask him."],
     y:"דמיון: would + בסיס בתוצאה, ו־if + עבר: He'd help you if you asked. helps (הווה) עם asked (עבר) לא מתחברים. would אחרי if שגוי בכל מקרה."},
    {t:"if2", h:"היה נהדר אם תוכל לבוא.", w:"It will be great if you could come.", o:["It would be great if you could come.","It will be great if you could come.","It would be great if you can came."],
     y:"could אחרי if מסמן דמיון או בקשה מנומסת, ולכן בחלק השני would: It would be great. will עם could מערבב שני סוגים. אחרי can ו־could בא בסיס (come), לא came."}
  ],
  choose: [
    {t:"if1", s:"If it ___ tomorrow, we'll stay home.", o:["rains","will rain","rained"], y:"התשובה: rains. תנאי אמיתי: אחרי if בא הווה, גם כשמדברים על מחר. will rain לא בא אחרי if, ו־rained מתאים לדמיון."},
    {t:"if1", s:"When I ___ home, I'll call you.", o:["get","will get","got"], y:"התשובה: get. אחרי when (בעתיד) בא הווה, כמו אחרי if. will get שגוי אחרי when, ו־got הוא עבר."},
    {t:"if1", s:"If you don't hurry, you ___ miss the bus.", o:["will","would","did"], y:"התשובה: will. תנאי אמיתי: הווה אחרי if, ו־will בתוצאה (בדיבור you'll). would מתאים לדמיון, ו־did לא בונה עתיד."},
    {t:"if1", s:"I'll come ___ I'm sick.", o:["unless","if","when"], y:"התשובה: unless. ״אלא אם כן אהיה חולה״: unless = if not. if I'm sick הופך את המשמעות (אבוא אם אהיה חולה), ו־when לא הגיוני כאן."},
    {t:"if1", s:"If you heat ice, it ___.", o:["melts","would melt","melted"], y:"התשובה: melts. אמת כללית שקורה תמיד: הווה בשני החלקים. would melt מתאים לדמיון, ו־melted הוא עבר."},
    {t:"if1", s:"I'll tell you as soon as I ___.", o:["know","will know","knew"], y:"התשובה: know. אחרי as soon as, כמו אחרי if ו־when, בא הווה גם בעתיד. will know שגוי כאן, ו־knew הוא עבר."},
    {t:"if1", s:"If you need help, ___ me.", o:["call","you called","would call"], y:"התשובה: call. בחלק השני של תנאי אמיתי אפשר גם לתת הוראה: call me. you called הוא עבר, ו־would call מתאים לדמיון."},
    {t:"if2", s:"If I ___ more time, I'd learn Spanish.", o:["had","have","would have"], y:"התשובה: had. דמיון: אחרי if בא עבר פשוט (אין לי זמן). have מתאים לתנאי אמיתי עם will, ו־would have לא בא אחרי if."},
    {t:"if2", s:"If I ___ you, I'd take the job.", o:["were","am","would be"], y:"התשובה: were. If I were you: ביטוי קבוע לעצה, were גם עם I. am לא הגיוני (אני לא אתה), ו־would be לא בא אחרי if."},
    {t:"if2", s:"What ___ you do if you won the lottery?", o:["would","will","did"], y:"התשובה: would. דמיון: What would you do? will מתאים לתנאי אמיתי, ו־did שואל על העבר. בדמיון, would קופץ בשאלה לפני you."},
    {t:"if2", s:"I wish I ___ speak French.", o:["could","can","will"], y:"התשובה: could. אחרי wish בא עבר: could (אני לא יכול עכשיו). can ו־will לא באים אחרי wish במשמעות הזאת."},
    {t:"if2", s:"He'd help you if you ___ him.", o:["asked","ask","would ask"], y:"התשובה: asked. דמיון: would בתוצאה, ועבר אחרי if. ask מתאים לתנאי אמיתי (He'll help you if you ask), ו־would ask לא בא אחרי if."},
    {t:"if2", s:"If it ___ cheaper, I'd buy it.", o:["were","is","will be"], y:"התשובה: were. דמיון: עבר אחרי if, ו־were גם עם it (בדיבור שומעים גם was). is ו־will be לא מתאימים ל־I'd בחלק השני."},
    {t:"if2", s:"It ___ be great if you could come.", o:["would","will","is"], y:"התשובה: would. could אחרי if מסמן דמיון או בקשה מנומסת, ולכן would בתוצאה. will ו־is לא מתאימים ל־could."}
  ],
  meaning: [
    {t:"if1", e:"If I see him, I'll tell him.", o:["אם אראה אותו, אגיד לו (אולי אראה)","אילו ראיתי אותו, הייתי אומר לו","כשאני רואה אותו, אני אומר לו"], y:"If + הווה, will: תנאי אמיתי, יכול לקרות. ״אילו ראיתי, הייתי אומר״ הוא דמיון (If I saw him, I'd tell him), ו״כשאני רואה״ הוא הרגל."},
    {t:"if1", e:"I'll come unless I'm sick.", o:["אבוא, אלא אם כן אהיה חולה","אבוא רק אם אהיה חולה","לא אבוא כי אני חולה"], y:"unless = if not: אבוא אם לא אהיה חולה. ״רק אם אהיה חולה״ הוא only if I'm sick, ו״כי אני חולה״ הוא because I'm sick."},
    {t:"if1", e:"When I get home, I'll call you.", o:["כשאגיע הביתה, אתקשר אליך","כשהגעתי הביתה, התקשרתי אליך","אם אגיע הביתה, אולי אתקשר"], y:"When + הווה, will: בעתיד, ובטוח שאגיע. ״כשהגעתי, התקשרתי״ הוא עבר (When I got home, I called you), ו־if היה מוסיף ספק."},
    {t:"if1", e:"If you heat ice, it melts.", o:["אם מחממים קרח, הוא נמס (תמיד)","אם תחמם קרח, אולי הוא יימס","אילו חיממת קרח, הוא היה נמס"], y:"הווה בשני החלקים מתאר אמת שקורה תמיד: מחממים קרח, והוא נמס. ״אולי הוא יימס״, בפעם אחת, הוא If you heat the ice, it might melt. ״אילו חיממת…״ הוא דמיון: If you heated ice, it would melt."},
    {t:"if2", e:"If I had more time, I'd learn Spanish.", o:["אין לי מספיק זמן, אבל אם היה לי, הייתי לומד ספרדית","פעם היה לי זמן, ולמדתי ספרדית","אם יהיה לי זמן, אלמד ספרדית"], y:"If + עבר, would: דמיון. העבר כאן לא מדבר על העבר, הוא אומר ״לא אמיתי עכשיו״. ״אם יהיה לי זמן, אלמד״ הוא If I have time, I'll learn. ״פעם היה לי זמן, ולמדתי״ הוא I had time, and I learned Spanish, בלי if ובלי would."},
    {t:"if2", e:"If I were you, I'd say no.", o:["במקומך, הייתי מסרב","הייתי אתה, ואמרתי לא","אני אגיד לא"], y:"If I were you, I'd say no היא עצה מנומסת: ״במקומך הייתי מסרב״. ״אני אגיד לא״ הוא I'll say no, עם will. המשפט גם לא מספר שמישהו כבר אמר לא, כי were כאן הוא דמיון ולא עבר."},
    {t:"if2", e:"I wish I could come.", o:["הלוואי שהייתי יכול לבוא (אבל אני לא יכול)","אני מקווה שאוכל לבוא","יכולתי לבוא"], y:"wish + could: משהו שלא אפשרי עכשיו, וחבל. ״מקווה שאוכל״ הוא I hope I can come, ו״יכולתי לבוא״ הוא I could come, בעבר."},
    {t:"if2", e:"What would you do if you lost your job?", o:["מה היית עושה אם היית מאבד את העבודה? (דמיון)","מה עשית כשאיבדת את העבודה?","מה תעשה כשתאבד את העבודה?"], y:"would + if עם עבר: שאלה דמיונית, לא מצפים שזה יקרה. ״מה עשית כש…״ הוא What did you do when…, ו״מה תעשה כש…״ הוא What will you do when…"}
  ],
  scene: {
    who: "Omar · lunch with the team",
    intro: "בארוחת צהריים עם הצוות, עומר מציע משחק: ״מה היית עושה אם…״. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: If + עבר ו־would ('d) לדמיון, If I were you לעצה, wish + עבר, ו־If + הווה עם will לתנאי אמיתי.",
    q: [
      {e:"Okay, first question: what would you do if you won a million dollars?", h:"אמור מה היית עושה.", m:"I'd buy a house and travel for a year."},
      {e:"Nice! And if you could live anywhere, where would you live?", h:"בחר מקום, ואמור למה.", m:"I'd live in Lisbon, because it's beautiful."},
      {e:"If you weren't working here, what would you do?", h:"אמור מה היית עושה.", m:"I'd probably be a teacher again."},
      {e:"I'm thinking about leaving my job to start a company. What do you think?", h:"תן עצה עם If I were you.", m:"If I were you, I'd start it on the side first."},
      {e:"Good idea. Are you coming to the party on Friday?", h:"אמור שתבוא אם תסיים את העבודה בזמן.", m:"If I finish my work on time, I'll come."},
      {e:"Great. Is there anything you wish you could change?", h:"אמור מה היית רוצה (I wish…).", m:"I wish I had more time for my family."}
    ]
  }
});
