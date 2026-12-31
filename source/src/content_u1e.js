/* World 1, unit 5: what I can do. can / can't for ability and possibility; Can I…? / Could you…? for permission and requests. */
window.UNITS.push({
  id: "u1e", world: 1, order: 7,
  chapter: "עולם 1 · נחיתה",
  title: "מה אני יכול",
  story: "יום ראשון בעבודה בחברה בניו יורק. לינדה, המנהלת, שואלת מה אתה יודע לעשות, ואתה צריך גם לבקש: את הסיסמה ל־Wi-Fi, מקום לשים את התיק, ושידברו קצת יותר לאט. בסוף היחידה תספר מה אתה יכול ומה לא, ותבקש בנימוס, כמו דובר אנגלית.",
  goals: [
    "להגיד מה אתה יודע לעשות ומה לא: I can swim. I can't drive.",
    "לשאול על יכולת: Can you speak Hebrew? Yes, I can.",
    "להגיד מה אפשר ומה אסור: You can park here. You can't smoke here.",
    "לבקש רשות ודברים: Can I sit here? Can I have a coffee, please?",
    "לבקש בנימוס ממישהו: Could you help me? Could you speak more slowly?"
  ],
  coach: "World 1 (A1), unit 'What I can do': can / can't + base verb for ability (I can swim), possibility and permission (You can park here; You can't smoke here), questions and short answers without do (Can you drive? Yes, I can.), could / couldn't as the past of can (I couldn't sleep), know how to; and requests: Can I…? for permission, Can I have…? for asking for things, Can / Could you…, please? for asking others (could is more polite), replies (Sure. Of course. Sorry, I can't.). Typical Hebrew-speaker errors: 'I know to swim', 'I can to swim', 'She cans', 'Do you can…?', 'I no can', 'I didn't can', 'Possible to sit here?', 'Give me a coffee' (too direct), 'Can you help you?'.",
  ctx: window.FQ_CTX,
  mission: "w1",
  tools: [
  {
    id: "can",
    name: "יכול: can, can't",
    tag: "I can swim / I can't come / Can you…?",
    goal: "להגיד מה אתה יודע או יכול לעשות, ומה אפשר ומה אסור.",
    train: [["I","subj","מי"],["can","have","יכול"],["swim","v","פועל בבסיס"]],
    hint: ["יכולת או אפשרות: can ואחריו הפועל בבסיס, בלי to","can לא משתנה: I can, she can (בלי s)","שאלה: Can קופץ קדימה. שלילה: can't. בלי do","בעבר: could / couldn't"],
    dis: ["to","do","cans","is"],
    chunks: [
      {e:"I can …", h:"אני יכול / יודע ל…", n:"גם יכולת (I can swim) וגם אפשרות (I can come at six)."},
      {e:"I can't …", h:"אני לא יכול / לא יודע ל…", n:"ההדגשה בקול היא על can't. כך השומע מבחין בינו לבין can."},
      {e:"Can you …?", h:"אתה יכול / יודע ל…?", n:"בין חברים זו גם בקשה: Can you help me?"},
      {e:"Yes, I can. / No, I can't.", h:"כן. / לא.", n:"לא חוזרים על הפועל: לא Yes, I can swim."},
      {e:"You can … / You can't …", h:"אפשר … / אסור …", n:"you כאן הוא כל אחד, כמו ״אפשר״ ו״אסור״ בעברית."},
      {e:"I can't wait!", h:"אני לא יכול לחכות! (מחכה בקוצר רוח)", n:"בדרך כלל אומרים את זה על משהו טוב שמחכים לו."},
      {e:"I couldn't …", h:"לא הצלחתי … / לא יכולתי …", n:"couldn't הוא העבר של can't: ״לא יכולתי״ או ״לא הצלחתי״. אחריו הפועל בבסיס: I couldn't sleep."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "can מתאר יכולת (I can swim: אני יודע לשחות), אפשרות (You can park here: אפשר לחנות פה), ואי־יכולת או איסור (I can't come tonight. You can't smoke here)."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + can / can't + פועל בבסיס",
        "can הוא קרון, מילה שבאה לפני הפועל, והוא נשאר אותו דבר לכולם: I can, she can, they can. אין לו צורה עם s, ולכן She cans שגוי.",
        "אחריו הפועל בבסיס, בלי to: I can swim, ולא I can to swim."
      ]},
      {h:"שאלה ושלילה: can עושה הכול לבד", p:[
        "ב־can לא צריך את do. הוא עושה את שתי העבודות לבד: בשאלה הוא עובר קדימה (You can swim ← Can you swim?), ובשלילה הוא מקבל not (can't). הצורה המלאה cannot נכתבת במילה אחת.",
        "הסיבה: do הוא קרון חלופי, שנכנס רק כשאין קרון אחר. can כבר קרון, ולכן Do you can? ו־I don't can שגויים.",
        "תשובה קצרה: Yes, I can (כן, אני יכול). No, I can't (לא, אני לא יכול). לא Yes, I do, כי השאלה נפתחה ב־Can."
      ]},
      {h:"״יודע ל…״", p:[
        "בעברית ״אני יודע לשחות״, עם ״יודע״. באנגלית: I can swim. I know to swim שגוי.",
        "אפשר גם I know how to swim, ״אני יודע איך לשחות״, אבל can קצר וטבעי יותר.",
        "״לא מוצא״, ״לא שומע״, ״לא מבין״ (ברגע מסוים) הם הרבה פעמים can't: I can't find my keys. I can't hear you."
      ]},
      {h:"could: can בעבר", p:[
        "I could swim when I was five (ידעתי לשחות). I couldn't sleep last night (לא הצלחתי לישון). We couldn't find parking (לא מצאנו חניה).",
        "I didn't can שגוי, כי could כבר אומר עבר. ״לא יכולתי״ הוא I couldn't."
      ]},
      {h:"איך זה נשמע", p:[
        "בחיוב, can נבלע ונשמע ״קְן״ חלש: I can GO. בשלילה, can't חזק ומודגש, ״קֶנְט״: I CAN'T go. לפעמים ה־t כמעט לא נשמע, ולכן ההבדל הוא בעיקר בהדגשה.",
        "בנושא ״can או can't״ בצלילים והגייה יש תרגיל שמאמן בדיוק את זה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״יכול״ הוא פועל רגיל: הוא משתנה (יכול, יכולה, יכולים) ומקבל אחריו ״ל״ (״יכול לשחות״). באנגלית can הוא לא פועל רגיל, ולכן אין לו s, אין אחריו to, ואין לידו do.",
        "ל־can אין צורה משלו לעתיד, ו־I will can לא קיים. אומרים I can come tomorrow (אני יכול לבוא מחר), או I'll be able to come (אוכל לבוא)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Can I? בלי פועל: נכון, כשברור על מה מדובר. למשל כשמצביעים על כיסא פנוי (״אפשר?״).",
        "Can you cook? היא שאלה על יכולת (״אתה יודע לבשל?״). Can you cook tonight? כבר נשמעת כמו בקשה. ההמשך קובע איך מבינים.",
        "I no can come: נשמע כמו אנגלית של תייר מאוד מתחיל."
      ]}
    ],
    bridges: [
      {h:"אני יודע לשחות", e:"I can swim.", n:"״יודע ל…״ במובן של יכולת הוא can. know הוא לדעת מידע: I know the answer."},
      {h:"אני לא יכול לבוא", e:"I can't come.", n:"אחרי can't הפועל כמו במילון, בלי to: come. ה־ל׳ של ״לבוא״ לא מתורגמת."},
      {h:"אתה יודע לנהוג?", e:"Can you drive?", n:"Can עובר לפני you, בלי do. כאן הוא שואל על יכולת: אתה יודע לנהוג?"},
      {h:"אפשר לחנות פה", e:"You can park here.", n:"ב״אפשר״ לא אומרים מי. באנגלית חייבים, ולכן אומרים you במובן של ״כל אחד״."},
      {h:"לא הצלחתי לישון", e:"I couldn't sleep.", n:"בעבר can הופך ל־could. ״לא הצלחתי״ ברגע מסוים הוא כמעט תמיד I couldn't."},
      {h:"אני לא מוצא את המפתחות", e:"I can't find my keys.", n:"״לא מוצא״, ״לא רואה״, ״לא שומע״ הם באנגלית ״לא יכול למצוא, לראות, לשמוע״: can't find, can't see, can't hear."}
    ],
    pairs: [
      {a:["I can swim.","אני יודע לשחות."], b:["I'm swimming.","אני שוחה (עכשיו)."], w:"can מספר מה אתה יודע לעשות, גם כשאתה יושב בבית. I'm swimming אומר שאתה במים עכשיו."},
      {a:["I can't come.","אני לא יכול לבוא."], b:["I don't want to come.","אני לא רוצה לבוא."], w:"can't אומר שמשהו מונע ממך. I don't want to אומר שפשוט לא בא לך. כדי לסרב להזמנה, can't עדין הרבה יותר."},
      {a:["I could swim at five.","ידעתי לשחות בגיל חמש."], b:["I can swim.","אני יודע לשחות."], w:"could הוא can בעבר: מה שידעת לעשות אז. כדי לומר מה אתה יודע היום, חוזרים ל־can."},
      {a:["You can't park here.","אסור לחנות פה."], b:["You don't have to park here.","אתה לא חייב לחנות פה."], w:"אלה כמעט הפכים. can't סוגר את האפשרות: אסור. don't have to משאיר אותה פתוחה: לא חייבים, אבל אפשר."}
    ],
    examples: [
      {e:"I can swim.", h:"אני יודע לשחות.", c:"fun"},
      {e:"I can't come tonight.", h:"אני לא יכול לבוא הערב.", c:"friends"},
      {e:"Can you drive?", h:"אתה יודע לנהוג?", c:"travel"},
      {e:"She can speak three languages.", h:"היא יודעת לדבר שלוש שפות.", c:"learn"},
      {e:"We can meet on Sunday.", h:"אנחנו יכולים להיפגש ביום ראשון.", c:"friends"},
      {e:"You can park here.", h:"אפשר לחנות פה.", c:"travel", n:"ל״אפשר״ אין מילה אחת באנגלית. אומרים You can, ו־you הוא כל אדם, לא רק מי שמולך."},
      {e:"You can't smoke here.", h:"אסור לעשן פה.", c:"daily", n:"can't הוא לא רק ״לא יכול״ אלא גם ״אסור״. כאן מדובר בכלל של המקום."},
      {e:"I can't find my keys.", h:"אני לא מוצא את המפתחות שלי.", c:"daily"},
      {e:"Can you hear me?", h:"אתה שומע אותי?", c:"tech", n:"בעברית ״שומעים אותי?״. באנגלית מוסיפים Can. זו השאלה הקבועה בתחילת שיחת וידאו."},
      {e:"I can't hear you.", h:"אני לא שומע אותך.", c:"tech"},
      {e:"He can't cook at all.", h:"הוא בכלל לא יודע לבשל.", c:"food"},
      {e:"Yes, I can.", h:"כן. (תשובה ל־Can you…?)", c:"daily"},
      {e:"No, she can't.", h:"לא. (תשובה ל־Can she…?)", c:"daily"},
      {e:"I can help you with that.", h:"אני יכול לעזור לך עם זה.", c:"work"},
      {e:"I can't wait!", h:"אני לא יכול לחכות! (מחכה בקוצר רוח)", c:"feel"},
      {e:"You can use my laptop.", h:"אתה יכול להשתמש במחשב שלי.", c:"tech"},
      {e:"Can you see the sign?", h:"אתה רואה את השלט?", c:"travel"},
      {e:"I can't understand his accent.", h:"אני לא מבין את המבטא שלו.", c:"learn"},
      {e:"Kids can be very funny.", h:"ילדים יכולים להיות מצחיקים מאוד.", c:"home"},
      {e:"The app can translate in real time.", h:"האפליקציה יודעת לתרגם בזמן אמת.", c:"tech"},
      {e:"I could swim when I was five.", h:"ידעתי לשחות כשהייתי בן חמש.", c:"fun", n:"could הוא העבר של can: ״ידעתי״ או ״יכולתי״. גם אחריו הפועל בבסיס: swim."},
      {e:"I couldn't sleep last night.", h:"לא הצלחתי לישון אתמול בלילה.", c:"feel"},
      {e:"We couldn't find a parking spot.", h:"לא מצאנו חניה.", c:"travel"},
      {e:"Where can I buy a SIM card?", h:"איפה אפשר לקנות כרטיס סים?", c:"travel", n:"״איפה אפשר…?״ הוא Where can I…?, כי באנגלית חייבים לומר מי עושה."},
      {e:"What can I do?", h:"מה אני יכול לעשות?", c:"feel"},
      {e:"How can I help?", h:"איך אני יכול לעזור?", c:"work"},
      {e:"I can't eat that. It's not kosher.", h:"אני לא יכול לאכול את זה. זה לא כשר.", c:"food"},
      {e:"You can do it!", h:"אתה יכול!", c:"feel"},
      {e:"It can get very hot here in summer.", h:"בקיץ יכול להיות פה חם מאוד.", c:"daily", n:"can אומר כאן ״לפעמים זה קורה״: לא חם תמיד, אבל יכול להיות חם מאוד."},
      {e:"I can't believe it!", h:"אני לא מאמין!", c:"feel"},
      {e:"Can she come with us?", h:"היא יכולה לבוא איתנו?", c:"friends"},
      /* richer words, the same grammar */
      {e:"I can handle the pressure.", h:"אני יכול להתמודד עם הלחץ.", c:"feel", r:1},
      {e:"She can negotiate in three languages.", h:"היא יודעת לנהל משא ומתן בשלוש שפות.", c:"work", r:1},
      {e:"We can't ignore the problem anymore.", h:"אנחנו כבר לא יכולים להתעלם מהבעיה.", c:"work", r:1},
      {e:"He can explain anything to anyone.", h:"הוא יכול להסביר כל דבר לכל אחד.", c:"learn", r:1},
      {e:"The battery can last for two days.", h:"הסוללה יכולה להחזיק יומיים.", c:"tech", r:1},
      {e:"I can't concentrate in an open office.", h:"אני לא מצליח להתרכז במשרד פתוח.", c:"work", r:1, n:"״לא מצליח״, כיכולת קבועה, הוא פשוט can't."},
      {e:"Small habits can change your life.", h:"הרגלים קטנים יכולים לשנות את החיים שלך.", c:"daily", r:1},
      {e:"We can't afford a bigger apartment.", h:"אנחנו לא יכולים להרשות לעצמנו דירה גדולה יותר.", c:"home", r:1},
      {e:"Children can learn two languages at once.", h:"ילדים יכולים ללמוד שתי שפות בבת אחת.", c:"learn", r:1},
      {e:"This program can analyze huge amounts of data.", h:"התוכנה הזאת יכולה לנתח כמויות עצומות של נתונים.", c:"tech", r:1},
      {e:"He can't accept criticism.", h:"הוא לא יודע לקבל ביקורת.", c:"feel", r:1},
      {e:"You can cancel the reservation for free.", h:"אפשר לבטל את ההזמנה בחינם.", c:"travel", r:1},
      /* weekly fq-2026-12-31a */
      {e:"My daughter can read in two languages.", h:"הבת שלי יודעת לקרוא בשתי שפות.", c:"learn", r:1},
      {e:"He can fix almost any computer problem.", h:"הוא יודע לתקן כמעט כל בעיה במחשב.", c:"tech", r:1},
      {e:"You can pay by card at the front desk.", h:"אפשר לשלם בכרטיס אשראי בדלפק הקבלה.", c:"travel", r:1},
      {e:"We can start the meeting at nine.", h:"אנחנו יכולים להתחיל את הישיבה בתשע.", c:"work", r:1},
      {e:"My grandfather can't use a smartphone.", h:"סבא שלי לא יודע להשתמש בסמארטפון.", c:"home", r:1},
      {e:"Can you open the window, please?", h:"אתה יכול לפתוח את החלון, בבקשה?", c:"daily", r:1},
      {e:"I can see the sea from our balcony.", h:"אני יכול לראות את הים מהמרפסת שלנו.", c:"home", r:1},
      {e:"My mother can't drive at night.", h:"אמא שלי לא יכולה לנהוג בלילה.", c:"daily", r:1}
    ]
  },
  {
    id: "canr",
    name: "לבקש: Can I…? Could you…?",
    tag: "Can I…? / Could you…, please?",
    goal: "לבקש רשות, לבקש דברים, ולבקש ממישהו לעשות משהו, בנימוס.",
    train: [["Could","have","בקשה מנומסת"],["you","subj","מי"],["help","v","פועל בבסיס"],["me, please?","rest","השאר"]],
    hint: ["מבקש רשות לעצמך? Can I…? (אפשר ש…)","מבקש משהו? Can I have…, please?","מבקש ממישהו לעשות משהו? Could you…, please? (could מנומס יותר)"],
    dis: ["to","do","possible","give"],
    chunks: [
      {e:"Can I …?", h:"אפשר …? / מותר לי …?", n:"אתה זה שיעשה: Can I sit here? Can I open the window?"},
      {e:"Can I have …, please?", h:"אפשר לקבל …, בבקשה?", n:"״לקבל״ = have. מתאים לבית קפה, למסעדה ולחנות."},
      {e:"Could you …, please?", h:"תוכל …, בבקשה?", n:"האדם השני יעשה: Could you help me, please?"},
      {e:"Could you say that again?", h:"תוכל לחזור על זה?", n:"המשפט שיציל אותך כשלא הבנת. שמור אותו מוכן."},
      {e:"Could you speak more slowly, please?", h:"אפשר לדבר לאט יותר, בבקשה?", n:"אפשר לצרף הסבר: I'm learning English."},
      {e:"Can I ask you something?", h:"אפשר לשאול אותך משהו?"},
      {e:"Sure. / Of course. / Sorry, you can't.", h:"בטח. / כמובן. / סליחה, אי אפשר.", n:"לא עונים Yes, I could. התשובה הטבעית היא Sure."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "can ו־could משמשים גם לבקש: רשות לעצמך (Can I sit here? אפשר לשבת פה?), דבר שאתה רוצה (Can I have a coffee, please?), ועזרה ממישהו (Could you help me?)."
      ]},
      {h:"איך בונים את זה", p:[
        "§Can + I + פועל בבסיס?",
        "§Can / Could + you + פועל בבסיס, please?",
        "בחר לפי מי שיעשה את הפעולה. אתה תעשה אותה (לשבת, לשאול, לקחת)? Can I…? האדם השני יעשה אותה (לעזור, לחזור, לפתוח)? Can you…? או Could you…?"
      ]},
      {h:"could: יותר מנומס", p:[
        "Could you…? נשמע רך ומנומס יותר מ־Can you…?. עם זרים, בעבודה ובשירות: could. עם חברים: can מספיק.",
        "יש דרכים מנומסות עוד יותר, כמו Would you…? ו־Do you mind…?, ותלמד אותן בהמשך. בינתיים Could you…? מתאים לכל מצב.",
        "could הוא בדרך כלל ״יכול היה״, אבל בבקשה הוא לא עבר. Could you help me? הוא ״תוכל לעזור לי?״, עכשיו, ורק מנומס יותר מ־Can you."
      ]},
      {h:"״אפשר לקבל…?״", p:[
        "בבית קפה, במסעדה ובחנות: Can I have a coffee, please? או Could I have…?. באמריקאית שומעים הרבה גם Can I get…?.",
        "I want a coffee נשמע חד, ו־Give me a coffee נשמע כמו פקודה, גם אם לא התכוונת לכך. ההבדל בין מנומס לגס הוא כאן רק במילים, לא בטון."
      ]},
      {h:"תשובות", p:[
        "להסכים: Sure (בטח). Of course (כמובן). No problem (אין בעיה). Go ahead (בבקשה, תעשה את זה).",
        "לסרב: Sorry, I can't (מצטער, אני לא יכול). I'm afraid not (לצערי לא). Sorry, you can't park here (מצטער, אסור לחנות פה).",
        "על Could you…? לא עונים Yes, I could, כי זה נשמע כמו ״כן, הייתי יכול…״ ואז מחכים ל״אבל״. אומרים Sure, או Of course."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אפשר…?״ בלי מי שעושה. באנגלית חייבים להגיד מי: Can I…? (אני), Can you…? (אתה). לכן יוצא Possible to sit here? או Can sit here?.",
        "בעברית בקשה ישירה (״תן לי קפה״) נשמעת רגילה. באנגלית היא נשמעת גסה, ולכן חשוב להכיר את הצורות המנומסות."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "One coffee, please: מקובל לגמרי ליד דלפק, כשיש תור. בשולחן, מול מלצר, Can I have a coffee, please? נעים יותר.",
        "Can you me help?: השומע יבין, אבל הסדר שבור. me בא אחרי הפועל: Can you help me?",
        "Can you help you?: מבלבל. מוכר שמציע עזרה אומר Can I help you?."
      ]}
    ],
    bridges: [
      {h:"אפשר לשבת פה?", e:"Can I sit here?", n:"״אפשר…?״ כשאתה זה שיעשה הוא Can I…? חייבים להגיד I."},
      {h:"אפשר לקבל קפה?", e:"Can I have a coffee, please?", n:"״לקבל״ כאן הוא have. please בסוף הוא חלק מהבקשה, ובלעדיו היא נשמעת קצרה מדי."},
      {h:"תוכל לעזור לי?", e:"Could you help me?", n:"״תוכל״ מנומס הוא Could you. זה לא עבר, אלא צורה רכה של can."},
      {h:"תוכל לחזור על זה?", e:"Could you say that again?", n:"אחרי say בא מה שאומרים: that (את זה). again (שוב) בא בסוף."},
      {h:"אפשר לדבר לאט יותר?", e:"Could you speak more slowly, please?", n:"slowly (לאט) מתאר איך מדברים. ״לאט יותר״ הוא more slowly."},
      {h:"אפשר לשאול משהו?", e:"Can I ask you something?", n:"הסדר: ask, אחר כך את מי (you), ואחר כך מה (something). בלי to לפני you."}
    ],
    pairs: [
      {a:["Can I help you?","אני יכול לעזור לך? (הצעה)"], b:["Can you help me?","אתה יכול לעזור לי? (בקשה)"], w:"I ו־you מחליפים תפקידים. Can I: אני עושה בשבילך. Can you: אתה עושה בשבילי."},
      {same:1, a:["Can you open the door?","אתה יכול לפתוח את הדלת?"], b:["Could you open the door?","תוכל לפתוח את הדלת, בבקשה?"], w:"שתיהן נכונות. Can מתאים לחברים ולמשפחה. Could בטוח יותר עם זרים, בעבודה ובשירות."},
      {a:["Can I have a coffee, please?","אפשר לקבל קפה, בבקשה?"], b:["I want a coffee.","אני רוצה קפה."], w:"המלצר יבין את שתיהן. Can I have נשמע כמו בקשה, ו־I want נשמע כמו דרישה."},
      {a:["Could you open the window?","תוכל לפתוח את החלון? (בקשה, עכשיו)"], b:["Could you swim as a kid?","ידעת לשחות בתור ילד? (יכולת בעבר)"], w:"אותה מילה בשני תפקידים. כשמבקשים ממישהו משהו, could הוא נימוס. כששואלים על הילדות, הוא העבר של can."}
    ],
    examples: [
      {e:"Can I sit here?", h:"אפשר לשבת פה?", c:"travel"},
      {e:"Can I have a coffee, please?", h:"אפשר לקבל קפה, בבקשה?", c:"food"},
      {e:"Could you help me, please?", h:"תוכל לעזור לי, בבקשה?", c:"daily"},
      {e:"Could you say that again?", h:"תוכל לחזור על זה?", c:"learn"},
      {e:"Could you speak more slowly, please?", h:"אפשר לדבר לאט יותר, בבקשה?", c:"learn"},
      {e:"Can I ask you something?", h:"אפשר לשאול אותך משהו?", c:"friends"},
      {e:"Can I pay by card?", h:"אפשר לשלם בכרטיס?", c:"food"},
      {e:"Could you send me the file?", h:"תוכל לשלוח לי את הקובץ?", c:"work"},
      {e:"Can I use your phone?", h:"אפשר להשתמש בטלפון שלך?", c:"tech"},
      {e:"Could you open the window, please?", h:"תוכל לפתוח את החלון, בבקשה?", c:"home"},
      {e:"Can I get the check, please?", h:"אפשר לקבל את החשבון, בבקשה?", c:"food", n:"check הוא החשבון במסעדה באנגלית אמריקאית. בבריטניה אומרים bill."},
      {e:"Can you show me how it works?", h:"אתה יכול להראות לי איך זה עובד?", c:"tech"},
      {e:"Could you spell that, please?", h:"תוכל לאיית את זה, בבקשה?", c:"learn"},
      {e:"Can I come in?", h:"אפשר להיכנס?", c:"work"},
      {e:"Could I leave a bit early today?", h:"אפשר לצאת קצת מוקדם היום?", c:"work"},
      {e:"Can you take a photo of us?", h:"אתה יכול לצלם אותנו?", c:"travel"},
      {e:"Could you tell me the way to the station?", h:"תוכל להגיד לי איך מגיעים לתחנה?", c:"travel"},
      {e:"Can I try this on?", h:"אפשר למדוד את זה?", c:"fun", n:"try on הוא למדוד בגד. this בא באמצע, בין try ל־on."},
      {e:"Can you call me back later?", h:"אתה יכול לחזור אליי אחר כך?", c:"friends"},
      {e:"Sure, no problem.", h:"בטח, אין בעיה.", c:"daily"},
      {e:"Sorry, you can't park here.", h:"סליחה, אסור לחנות פה.", c:"travel"},
      {e:"Could you turn the music down?", h:"תוכל להנמיך את המוזיקה?", c:"home"},
      {e:"Can I have the Wi-Fi password?", h:"אפשר לקבל את הסיסמה ל־Wi-Fi?", c:"tech"},
      {e:"Could you check it for me?", h:"תוכל לבדוק את זה בשבילי?", c:"work"},
      {e:"Can I bring a friend?", h:"אפשר להביא חבר?", c:"friends"},
      {e:"Could you wait a minute?", h:"תוכל לחכות רגע?", c:"daily"},
      {e:"Can we sit outside?", h:"אפשר לשבת בחוץ?", c:"food"},
      {e:"Could you explain that again?", h:"תוכל להסביר את זה שוב?", c:"learn"},
      {e:"Can I help you?", h:"אפשר לעזור לך?", c:"fun", n:"זו הצעה לעזור, והיא הפתיחה הקבועה של מוכרים. אפשר לענות I'm just looking, thanks."},
      {e:"Could you keep an eye on my bag?", h:"תוכל לשים עין על התיק שלי?", c:"travel"},
      {e:"Of course. Go ahead.", h:"כמובן. בבקשה.", c:"daily", n:"Go ahead פירושו ״בבקשה, תעשה את זה״. ככה נותנים רשות."},
      /* richer words, the same grammar */
      {e:"Can you send me a summary of the meeting?", h:"אתה יכול לשלוח לי סיכום של הישיבה?", c:"work", r:1},
      {e:"Could you clarify the last point?", h:"תוכל להבהיר את הנקודה האחרונה?", c:"work", r:1},
      {e:"Can I postpone my appointment?", h:"אפשר לדחות את התור שלי?", c:"daily", r:1},
      {e:"Could we discuss this in private?", h:"אפשר לדבר על זה ביחידות?", c:"work", r:1},
      {e:"Can you share the document with everyone?", h:"אתה יכול לשתף את המסמך עם כולם?", c:"tech", r:1},
      {e:"Could you recommend a quiet hotel?", h:"תוכל להמליץ על מלון שקט?", c:"travel", r:1},
      {e:"Can I get a refund?", h:"אפשר לקבל החזר כספי?", c:"daily", r:1},
      {e:"Could you watch my suitcase for a minute?", h:"תוכל לשמור רגע על המזוודה שלי?", c:"travel", r:1},
      {e:"Can you give me an honest opinion?", h:"אתה יכול לתת לי דעה כנה?", c:"friends", r:1},
      {e:"Could I change the subject for a moment?", h:"אפשר להחליף נושא לרגע?", c:"friends", r:1},
      {e:"Can you lower the volume, please?", h:"אתה יכול להנמיך, בבקשה?", c:"home", r:1},
      {e:"Could you describe the problem in detail?", h:"תוכל לתאר את הבעיה בפירוט?", c:"tech", r:1}
    ]
  }
  ],
  traps: [
    {t:"can", h:"אני יודע לשחות.", w:"I know to swim.", o:["I can swim.","I know to swim.","I can to swim."],
     y:"״יודע ל…״ במובן יכולת הוא באנגלית can: I can swim. I know to swim הוא תרגום מילה במילה, ולא קיים כך. אפשר לומר I know how to swim, אבל can קצר וטבעי יותר. I can to swim שגוי כי אחרי can בא הפועל בבסיס, בלי to."},
    {t:"can", h:"היא יודעת לנהוג.", w:"She cans drive.", o:["She can drive.","She cans drive.","She can drives."],
     y:"can הוא קרון שלא משתנה: I can, she can, they can, בלי s. והפועל אחריו בבסיס: drive, לא drives. בעברית ״יכולה״ משתנה לפי מי שעושה, ולכן מתפתים להוסיף s."},
    {t:"can", h:"אתה יודע לבשל? (שאלה רגילה)", w:"Do you can cook?", o:["Can you cook?","Do you can cook?","You can cook?"],
     y:"can הוא קרון, ולכן הוא עצמו קופץ קדימה בשאלה: Can you cook? אין צורך ב־do. Do you can שגוי. You can cook? עם מנגינה של שאלה נשמע כמו הפתעה (״רגע, אתה יודע לבשל?״)."},
    {t:"can", h:"אני לא יכול לבוא.", w:"I no can come.", o:["I can't come.","I no can come.","I don't can come."],
     y:"השלילה של can: can't (או cannot): I can't come. no לא בא לפני can, ו־don't לא בא עם can, כי can הוא כבר קרון שמקבל not בעצמו."},
    {t:"can", h:"לא הצלחתי לישון.", w:"I didn't can sleep.", o:["I couldn't sleep.","I didn't can sleep.","I can't slept."],
     y:"העבר של can הוא could, והשלילה couldn't: I couldn't sleep. I didn't can שגוי כי can לא בא אחרי did. I can't slept מערבב הווה ועבר."},
    {t:"can", h:"איפה אפשר לקנות כרטיס?", w:"Where possible to buy a ticket?", o:["Where can I buy a ticket?","Where possible to buy a ticket?","Where I can buy a ticket?"],
     y:"״איפה אפשר…?״ באנגלית: Where can I…? באנגלית צריך להגיד מי, ו־can קופץ אחרי מילת השאלה. Where possible הוא תרגום מילה במילה. Where I can buy הוא סדר של משפט רגיל, לא של שאלה."},
    {t:"canr", h:"אפשר לשבת פה?", w:"Possible to sit here?", o:["Can I sit here?","Possible to sit here?","Can sit here?"],
     y:"כשמבקשים רשות לעצמך: Can I…? באנגלית חייבים את I: Can I sit here? Possible to sit here הוא תרגום של ״אפשר לשבת״, ונשמע שבור. Can sit here חסר את מי שעושה."},
    {t:"canr", h:"אפשר לקבל קפה? (בבית קפה)", w:"Give me a coffee.", o:["Can I have a coffee, please?","Give me a coffee.","Can I to have a coffee?"],
     y:"Give me a coffee נכון דקדוקית, אבל באנגלית הוא נשמע כמו פקודה, גס. הצורה הרגילה והמנומסת: Can I have a coffee, please? (או Can I get…?). Can I to have שגוי כי אחרי can אין to."},
    {t:"canr", h:"תוכל לחזור על זה?", w:"Can you say again?", o:["Could you say that again?","Can you say again?","Could you to say that again?"],
     y:"say צריך משהו אחריו: say that again (תגיד את זה שוב). Can you say again חסר את that. could מנומס יותר מ־can, ואחריו הפועל בבסיס, בלי to."},
    {t:"canr", h:"תוכל לעזור לי? (בקשה)", w:"You can help me?", o:["Could you help me?","You can help me?","Could you helping me?"],
     y:"בבקשה, הקרון (could או can) קופץ לפני you: Could you help me? You can help me? עם מנגינה של שאלה נשמע כמו בדיקה או הפתעה, ולא כמו בקשה מנומסת. אחרי could בא הפועל בבסיס, לא helping."},
    {t:"canr", h:"אפשר לדבר לאט יותר?", w:"Can you speak more slow?", o:["Could you speak more slowly, please?","Can you speak more slow?","Can you slow speak?"],
     y:"״לאט״ כשמתארים איך מדברים הוא slowly: speak more slowly. בדיבור שומעים לפעמים speak slower, אבל more slow נשמע שבור. could ו־please הופכים את הבקשה למנומסת. Can you slow speak בסדר מילים לא נכון."},
    {t:"canr", h:"אפשר לעזור לך? (מוכר בחנות)", w:"Can you help you?", o:["Can I help you?","Can you help you?","Do I can help you?"],
     y:"מוכר שמציע עזרה אומר Can I help you?: אני (I) מציע לעזור לך (you). Can you help you מבלבל את מי עושה מה. Do I can שגוי כי can לא בא עם do."}
  ],
  choose: [
    {t:"can", s:"I ___ swim.", o:["can","cans","can to"], y:"התשובה: can. can לא משתנה ובא בלי to: I can swim. cans לא קיים, ו־can to שגוי. can הוא קרון, ולכן הוא לא מקבל s ולא to."},
    {t:"can", s:"She can ___ three languages.", o:["speak","speaks","to speak"], y:"התשובה: speak. אחרי can הפועל תמיד כמו במילון. speaks עם s שגוי גם עם she, כי אחרי can אף פעם אין s. to speak שגוי כי ה־ל׳ של ״יכולה לדבר״ לא מתורגמת. She can speak."},
    {t:"can", s:"___ you drive? (אתה יודע לנהוג?)", o:["Can","Are","Does"], y:"התשובה: Can. שאלה על יכולת: can קופץ קדימה. Are לא בא לפני פועל רגיל, ו־Does לא מתאים ל־you. (יש גם Do you drive?, אבל זו שאלה על הרגל: ״אתה נוהג?״.) התשובה הקצרה תהיה Yes, I can."},
    {t:"can", s:"I ___ come tonight, sorry.", o:["can't","don't can","no can"], y:"התשובה: can't. השלילה של can היא can't (cannot). don't can ו־no can שגויים. בדיבור can't מודגש, וכך השומע מבחין בינו לבין can."},
    {t:"can", s:"I ___ sleep last night.", o:["couldn't","can't","didn't can"], y:"התשובה: couldn't. last night מסמן עבר, והעבר של can הוא could. can't הוא הווה, ו־didn't can שגוי."},
    {t:"can", s:"Can you hear me? Yes, I ___.", o:["can","do","am"], y:"התשובה: can. על שאלה עם can עונים עם can: Yes, I can. do ו־am שייכים לשאלות אחרות. לא חוזרים על הפועל: לא Yes, I can hear."},
    {t:"can", s:"You ___ smoke here. It's not allowed.", o:["can't","don't","aren't"], y:"התשובה: can't. ״אסור״ באנגלית יומיומית: you can't. don't smoke היא הוראה (״אל תעשן״), אבל כאן מתארים חוק. aren't לא בא לפני פועל."},
    {t:"canr", s:"___ I sit here?", o:["Can","Do","Am"], y:"התשובה: Can. בקשת רשות: Can I…? Do I sit שואל על הרגל, ו־Am I sit שגוי. Can I…? היא הדרך הרגילה לבקש רשות לעצמך."},
    {t:"canr", s:"Could you ___ me, please?", o:["help","helping","to help"], y:"התשובה: help. אחרי could הפועל כמו במילון: בלי to ובלי ing, ולכן helping ו־to help שגויים. could כאן הוא נימוס ולא עבר: ״תוכל לעזור לי, בבקשה?״."},
    {t:"canr", s:"Can I ___ a coffee, please?", o:["have","to have","having"], y:"התשובה: have. ״אפשר לקבל…?״ = Can I have…? אחרי can הפועל כמו במילון, ולכן to have ו־having שגויים. Can I have מנומס הרבה יותר מ־Give me."},
    {t:"canr", s:"___ you say that again?", o:["Could","Do","Are"], y:"התשובה: Could. בקשה מנומסת: Could you…? Do you say שואל על הרגל, ו־Are you say שגוי. Could you…? מתאים לזרים, בעבודה ובשירות."},
    {t:"canr", s:"Can you speak more ___, please?", o:["slowly","slowing","slows"], y:"התשובה: slowly. כשמתארים איך עושים משהו (מדברים לאט), משתמשים ב־slowly. slowing ו־slows הם צורות של פועל, ולא מתאימים כאן."},
    {t:"canr", s:"Could you open the window? ___!", o:["Sure","Yes, I could","You're welcome"], y:"התשובה: Sure. על בקשה עונים Sure או Of course. Yes, I could נשמע מוזר, כי could כאן הוא נימוס ולא שאלה על יכולת. You're welcome עונים על תודה."},
    {t:"canr", s:"___ I have the check, please?", o:["Can","Do","Will"], y:"התשובה: Can. ״אפשר לקבל את החשבון?״ = Can I have the check? (או Could I). Do I have the check? פירושו ״החשבון אצלי?״, ו־Will I have the check? שואל מה יקרה בעתיד. שתיהן לא בקשות."}
  ],
  meaning: [
    {t:"can", e:"I can't wait!", o:["אני מחכה בקוצר רוח, מתרגש","אני לא יכול לחכות יותר, אני הולך","אסור לי לחכות"], y:"I can't wait! אומרים כשמתרגשים ממשהו שיקרה: ״אני לא יכול לחכות!״. זה לא אומר שהולכים. ״אני לא מחכה יותר״ הוא I'm not waiting anymore."},
    {t:"can", e:"You can't park here.", o:["אסור לחנות פה","אתה לא יודע לחנות","אין מקום פנוי"], y:"You can't + פועל היא הדרך היומיומית לומר ״אסור״. ״אתה לא יודע לחנות״ היה You don't know how to park. ״אין מקום פנוי״ הוא There's no space. בשלטים כתוב No parking, ובדיבור אומרים You can't park here."},
    {t:"can", e:"I can't believe it!", o:["אני לא מאמין! (הפתעה)","אסור לי להאמין","אני לא יודע"], y:"I can't believe it! מביע הפתעה גדולה, טובה או רעה, ולא חוסר אמון אמיתי: I got the job! I can't believe it! ״אסור לי להאמין״ לא מתאים, כי can't כאן הוא ״לא מצליח״ ולא ״אסור״. ״אני לא יודע״ הוא I don't know."},
    {t:"can", e:"It can get cold at night.", o:["לפעמים קר בלילה","חייב להיות קר בלילה","יהיה קר הלילה"], y:"can כאן מתאר משהו שקורה לפעמים: לא כל לילה קר, אבל זה אפשרי. ״חייב להיות קר״ היה It must be cold, ו״יהיה קר הלילה״ הוא It will be cold tonight."},
    {t:"canr", e:"Could you say that again?", o:["תוכל לחזור על זה?","יכולת להגיד את זה קודם","תגיד משהו אחר"], y:"Could you…? היא בקשה מנומסת, ו־say that again פירושו ״להגיד את זה שוב״. could כאן לא אומר עבר, ולכן זה לא ״יכולת להגיד קודם״. ״תגיד משהו אחר״ היה Say something else."},
    {t:"canr", e:"Can I help you?", o:["אני יכול לעזור לך? (הצעה)","אתה יכול לעזור לי?","אתה צריך לעזור"], y:"Can I help you? היא הצעה: ״אפשר לעזור לך?״, כמו שמוכר שואל. ״אתה יכול לעזור לי?״ הוא Can you help me?"},
    {t:"canr", e:"Can I get the check?", o:["אפשר לקבל את החשבון?","אפשר לבדוק?","אפשר לקבל צ׳ק?"], y:"check במסעדה אמריקאית הוא החשבון, ו־Can I get…? = אפשר לקבל…? ״אפשר לבדוק?״ היה Can I check?, כי שם check הוא פועל. צ׳ק של בנק נקרא גם הוא check, אבל במסעדה תמיד מתכוונים לחשבון. בבריטניה אומרים the bill."},
    {t:"canr", e:"Go ahead.", o:["בבקשה, תעשה (רשות)","תתקדם קדימה","לך מפה"], y:"Go ahead היא תשובה שנותנת רשות, כמו ״בבקשה״ בעברית: Can I sit here? Go ahead. תרגום מילה במילה מטעה כאן: זה לא ״תתקדם קדימה״ (Move forward), ובוודאי לא ״לך מפה״ (Go away)."}
  ],
  scene: {
    who: "Linda · your new manager",
    intro: "ענה ללינדה ובקש ממנה, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: can ו־can't עם פועל בבסיס, Could you…? ו־Could I…? לבקשות מנומסות.",
    q: [
      {e:"Welcome to the team! Can you tell me a little about your skills?", h:"ספר מה אתה יודע לעשות.", m:"Sure. I can build automations, and I can teach."},
      {e:"Great. Can you use Python?", h:"ענה אם אתה יודע, ובאיזו רמה.", m:"Yes, I can, but I can't write very complex code yet."},
      {e:"No problem. Do you need anything?", h:"בקש בנימוס את הסיסמה ל־Wi-Fi.", m:"Yes. Could I have the Wi-Fi password, please?"},
      {e:"Here you go. Anything else?", h:"שאל איפה אפשר להשאיר את התיק.", m:"Where can I leave my bag?"},
      {e:"In the closet over there. We talk fast here, sorry!", h:"בקש שידברו קצת יותר לאט.", m:"Could you speak a little more slowly, please?"},
      {e:"Of course! Can you come to the meeting at two?", h:"ענה שאתה לא יכול, ואמור למה.", m:"Sorry, I can't. I have a training session at two."}
    ]
  }
});
