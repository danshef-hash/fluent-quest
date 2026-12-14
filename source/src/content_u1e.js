/* World 1, unit 5: what I can do. can / can't for ability and possibility; Can I…? / Could you…? for permission and requests. */
window.UNITS.push({
  id: "u1e", world: 1, order: 5,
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
      {e:"I can …", h:"אני יכול / יודע ל…"},
      {e:"I can't …", h:"אני לא יכול / לא יודע ל…"},
      {e:"Can you …?", h:"אתה יכול / יודע ל…?"},
      {e:"Yes, I can. / No, I can't.", h:"כן. / לא."},
      {e:"You can … / You can't …", h:"אפשר … / אסור …"},
      {e:"I can't wait!", h:"אני לא יכול לחכות! (מחכה בקוצר רוח)"},
      {e:"I couldn't …", h:"לא הצלחתי … / לא יכולתי …", n:"could = can בעבר."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "can מתאר יכולת (I can swim: אני יודע לשחות), אפשרות (You can park here: אפשר לחנות פה), ואי־יכולת או איסור (I can't come tonight. You can't smoke here)."
      ]},
      {h:"איך בונים את זה", p:[
        "§Subject + can / can't + base verb",
        "can הוא קרון שנשאר אותו דבר לכל מי שעושה: I can, she can, they can. בלי s: She cans שגוי.",
        "אחריו הפועל בבסיס, בלי to: I can swim, ולא I can to swim."
      ]},
      {h:"שאלה ושלילה: can עושה הכול לבד", p:[
        "can הוא קרון, ולכן הוא קופץ קדימה בשאלה (Can you swim?) ומקבל not בשלילה (cannot, בדיבור can't).",
        "בלי do: Do you can? ו־I don't can שגויים.",
        "תשובה קצרה: Yes, I can. No, I can't. Yes, she can."
      ]},
      {h:"״יודע ל…״", p:[
        "בעברית ״אני יודע לשחות״, עם ״יודע״. באנגלית: I can swim. I know to swim שגוי.",
        "אפשר גם I know how to swim, ״אני יודע איך לשחות״, אבל can קצר וטבעי יותר.",
        "״לא מוצא״, ״לא שומע״, ״לא מבין״ (ברגע מסוים) הם הרבה פעמים can't: I can't find my keys. I can't hear you."
      ]},
      {h:"could: can בעבר", p:[
        "I could swim when I was five (ידעתי לשחות). I couldn't sleep last night (לא הצלחתי לישון). We couldn't find parking.",
        "I didn't can שגוי: could כבר אומר עבר."
      ]},
      {h:"איך זה נשמע", p:[
        "בחיוב, can נבלע ונשמע ״קְן״ חלש: I can GO. בשלילה, can't חזק ומודגש, ״קֶנְט״: I CAN'T go. לפעמים ה־t כמעט לא נשמע, ולכן ההבדל הוא בעיקר בהדגשה.",
        "בנושא ״can או can't״ בצלילים והגייה יש תרגיל שמאמן בדיוק את זה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״יכול״ מתנהג כמו פועל רגיל (יכול, יכולה, יכולים), ולכן יוצא She cans, Do you can, ו־I can to, כמו ״יכול ל…״.",
        "ו״יודע ל…״ מתורגם ל־know to, שלא קיים כך באנגלית."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I can to swim: מובן, שבור.",
        "Do you can cook?: נשמע כמו טעות ברורה.",
        "I no can come: נשמע כמו אנגלית של תייר מאוד מתחיל."
      ]}
    ],
    bridges: [
      {h:"אני יודע לשחות", e:"I can swim.", n:"לא I know to swim"},
      {h:"אני לא יכול לבוא", e:"I can't come.", n:"can't + בסיס"},
      {h:"אתה יודע לנהוג?", e:"Can you drive?", n:"Can קפץ קדימה"},
      {h:"אפשר לחנות פה", e:"You can park here.", n:"״אפשר״ = you can"},
      {h:"לא הצלחתי לישון", e:"I couldn't sleep.", n:"could = can בעבר"},
      {h:"אני לא מוצא את המפתחות", e:"I can't find my keys.", n:"״לא מוצא״ = can't find"}
    ],
    pairs: [
      {a:["I can swim.","אני יודע לשחות."], b:["I'm swimming.","אני שוחה (עכשיו)."], w:"can מתאר יכולת. be + ing מתאר מה שקורה ברגע הזה."},
      {a:["I can't come.","אני לא יכול לבוא."], b:["I don't want to come.","אני לא רוצה לבוא."], w:"can't אומר שמשהו מונע ממך. don't want אומר שאתה לא רוצה. can't נשמע עדין יותר."},
      {a:["I could swim at five.","ידעתי לשחות בגיל חמש."], b:["I can swim.","אני יודע לשחות."], w:"could הוא can בעבר: יכולת שהייתה אז."},
      {a:["You can't park here.","אסור לחנות פה."], b:["You don't have to park here.","אתה לא חייב לחנות פה."], w:"can't = אסור. don't have to = אין חובה, אבל מותר."}
    ],
    examples: [
      {e:"I can swim.", h:"אני יודע לשחות.", c:"fun"},
      {e:"I can't come tonight.", h:"אני לא יכול לבוא הערב.", c:"friends"},
      {e:"Can you drive?", h:"אתה יודע לנהוג?", c:"travel"},
      {e:"She can speak three languages.", h:"היא יודעת לדבר שלוש שפות.", c:"learn"},
      {e:"We can meet on Sunday.", h:"אנחנו יכולים להיפגש ביום ראשון.", c:"friends"},
      {e:"You can park here.", h:"אפשר לחנות פה.", c:"travel", n:"״אפשר״ = you can."},
      {e:"You can't smoke here.", h:"אסור לעשן פה.", c:"daily", n:"can't גם ״אסור״."},
      {e:"I can't find my keys.", h:"אני לא מוצא את המפתחות שלי.", c:"daily"},
      {e:"Can you hear me?", h:"אתה שומע אותי?", c:"tech", n:"בשיחות וידאו: Can you hear me?"},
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
      {e:"I could swim when I was five.", h:"ידעתי לשחות כשהייתי בן חמש.", c:"fun", n:"could = can בעבר."},
      {e:"I couldn't sleep last night.", h:"לא הצלחתי לישון אתמול בלילה.", c:"feel"},
      {e:"We couldn't find a parking spot.", h:"לא מצאנו חניה.", c:"travel"},
      {e:"Where can I buy a SIM card?", h:"איפה אפשר לקנות כרטיס סים?", c:"travel", n:"״איפה אפשר…?״ = Where can I…?"},
      {e:"What can I do?", h:"מה אני יכול לעשות?", c:"feel"},
      {e:"How can I help?", h:"איך אני יכול לעזור?", c:"work"},
      {e:"I can't eat that. It's not kosher.", h:"אני לא יכול לאכול את זה. זה לא כשר.", c:"food"},
      {e:"You can do it!", h:"אתה יכול!", c:"feel"},
      {e:"It can get very hot here in summer.", h:"בקיץ יכול להיות פה חם מאוד.", c:"daily", n:"can = יכול לקרות לפעמים."},
      {e:"I can't believe it!", h:"אני לא מאמין!", c:"feel"},
      {e:"Can she come with us?", h:"היא יכולה לבוא איתנו?", c:"friends"}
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
      {e:"Can I …?", h:"אפשר …? / מותר לי …?"},
      {e:"Can I have …, please?", h:"אפשר לקבל …, בבקשה?"},
      {e:"Could you …, please?", h:"תוכל …, בבקשה?"},
      {e:"Could you say that again?", h:"תוכל לחזור על זה?"},
      {e:"Could you speak more slowly, please?", h:"אפשר לדבר לאט יותר, בבקשה?"},
      {e:"Can I ask you something?", h:"אפשר לשאול אותך משהו?"},
      {e:"Sure. / Of course. / Sorry, you can't.", h:"בטח. / כמובן. / סליחה, אי אפשר."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "can ו־could משמשים גם לבקש: רשות לעצמך (Can I sit here? אפשר לשבת פה?), דבר שאתה רוצה (Can I have a coffee, please?), ועזרה ממישהו (Could you help me?)."
      ]},
      {h:"איך בונים את זה", p:[
        "§Can I + base verb …?",
        "§Can / Could you + base verb …, please?",
        "Can I…? כשאתה זה שיעשה. Can you…? או Could you…? כשהשני יעשה."
      ]},
      {h:"could: יותר מנומס", p:[
        "Could you…? נשמע רך ומנומס יותר מ־Can you…?. עם זרים, בעבודה ובשירות: could. עם חברים: can מספיק.",
        "please בסוף הבקשה, או אחרי you: Could you please send me the file?",
        "כאן could לא אומר עבר. הוא פשוט צורה מנומסת."
      ]},
      {h:"״אפשר לקבל…?״", p:[
        "בבית קפה, במסעדה ובחנות: Can I have a coffee, please? או Could I have…?. באמריקאית שומעים הרבה גם Can I get…?.",
        "I want a coffee נשמע חד, ו־Give me a coffee נשמע כמו פקודה, גם אם זו לא הכוונה."
      ]},
      {h:"תשובות", p:[
        "כן: Sure. Of course. No problem. Go ahead (בבקשה, תעשה).",
        "לא: Sorry, I can't. I'm afraid not. Sorry, you can't (park) here.",
        "על Could you…? לא עונים Yes, I could. אומרים Sure או Of course."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אפשר…?״ בלי מי שעושה. באנגלית חייבים להגיד מי: Can I…? (אני), Can you…? (אתה). לכן יוצא Possible to sit here? או Can sit here?.",
        "ובנוסף, בעברית בקשה ישירה (״תן לי קפה״) נשמעת רגילה. באנגלית היא נשמעת גסה, ולכן חשוב להכיר את הצורות המנומסות."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Give me a coffee: נשמע כמו פקודה, גס.",
        "Possible to sit here?: מובן, שבור.",
        "Can you help you?: מבלבל. מוכר שמציע עזרה אומר Can I help you?."
      ]}
    ],
    bridges: [
      {h:"אפשר לשבת פה?", e:"Can I sit here?", n:"Can I…?"},
      {h:"אפשר לקבל קפה?", e:"Can I have a coffee, please?", n:"לא Give me"},
      {h:"תוכל לעזור לי?", e:"Could you help me?", n:"could מנומס"},
      {h:"תוכל לחזור על זה?", e:"Could you say that again?", n:"say that again"},
      {h:"אפשר לדבר לאט יותר?", e:"Could you speak more slowly, please?", n:"slowly"},
      {h:"אפשר לשאול משהו?", e:"Can I ask you something?", n:"ask you something"}
    ],
    pairs: [
      {a:["Can I help you?","אני יכול לעזור לך? (הצעה)"], b:["Can you help me?","אתה יכול לעזור לי? (בקשה)"], w:"Can I מציע לעשות משהו בשביל השני. Can you מבקש מהשני."},
      {a:["Can you open the door?","אתה יכול לפתוח את הדלת?"], b:["Could you open the door?","תוכל לפתוח את הדלת, בבקשה?"], w:"אותה בקשה. could נשמע מנומס ורך יותר."},
      {a:["Can I have a coffee, please?","אפשר לקבל קפה, בבקשה?"], b:["I want a coffee.","אני רוצה קפה."], w:"שתיהן מובנות. Can I have נשמע מנומס, ו־I want נשמע חד מול מלצר."},
      {a:["Could you open the window?","תוכל לפתוח את החלון? (בקשה, עכשיו)"], b:["Could you swim as a kid?","ידעת לשחות בתור ילד? (יכולת בעבר)"], w:"could בבקשה הוא נימוס, לא עבר. could בשאלה על ילדות הוא can בעבר."}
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
      {e:"Can I get the check, please?", h:"אפשר לקבל את החשבון, בבקשה?", c:"food", n:"check = חשבון במסעדה (אמריקאית)."},
      {e:"Can you show me how it works?", h:"אתה יכול להראות לי איך זה עובד?", c:"tech"},
      {e:"Could you spell that, please?", h:"תוכל לאיית את זה, בבקשה?", c:"learn"},
      {e:"Can I come in?", h:"אפשר להיכנס?", c:"work"},
      {e:"Could I leave a bit early today?", h:"אפשר שאצא קצת מוקדם היום?", c:"work"},
      {e:"Can you take a photo of us?", h:"אתה יכול לצלם אותנו?", c:"travel"},
      {e:"Could you tell me the way to the station?", h:"תוכל להגיד לי איך מגיעים לתחנה?", c:"travel"},
      {e:"Can I try this on?", h:"אפשר למדוד את זה?", c:"fun", n:"בחנות בגדים."},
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
      {e:"Can I help you?", h:"אפשר לעזור לך?", c:"fun", n:"מוכר בחנות: הצעה."},
      {e:"Could you keep an eye on my bag?", h:"תוכל לשים עין על התיק שלי?", c:"travel"},
      {e:"Of course. Go ahead.", h:"כמובן. בבקשה.", c:"daily", n:"Go ahead = בבקשה, תעשה."}
    ]
  }
  ],
  traps: [
    {t:"can", h:"אני יודע לשחות.", w:"I know to swim.", o:["I can swim.","I know to swim.","I can to swim."],
     y:"״יודע ל…״ במובן יכולת באנגלית: can: I can swim. I know to swim הוא תרגום מילה במילה, ולא קיים כך. אפשר לומר I know how to swim, אבל can קצר וטבעי יותר. I can to swim שגוי כי אחרי can בא הפועל בבסיס, בלי to."},
    {t:"can", h:"היא יודעת לנהוג.", w:"She cans drive.", o:["She can drive.","She cans drive.","She can drives."],
     y:"can הוא קרון שלא משתנה: I can, she can, they can, בלי s. והפועל אחריו בבסיס: drive, לא drives. בעברית ״יכולה״ משתנה לפי מי שעושה, ולכן מתפתים להוסיף s."},
    {t:"can", h:"אתה יודע לבשל?", w:"Do you can cook?", o:["Can you cook?","Do you can cook?","You can cook?"],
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
    {t:"canr", h:"תוכל לעזור לי?", w:"You can help me?", o:["Could you help me?","You can help me?","Could you helping me?"],
     y:"בבקשה, הקרון (could או can) קופץ לפני you: Could you help me? You can help me? עם מנגינה של שאלה נשמע כמו בדיקה או הפתעה, ולא כמו בקשה מנומסת. אחרי could בא הפועל בבסיס, לא helping."},
    {t:"canr", h:"אפשר לדבר לאט יותר?", w:"Can you speak more slow?", o:["Could you speak more slowly, please?","Can you speak more slow?","Can you slow speak?"],
     y:"״לאט״ כשמתארים איך מדברים הוא slowly: speak more slowly. בדיבור שומעים לפעמים speak slower, אבל more slow נשמע שבור. could ו־please הופכים את הבקשה למנומסת. Can you slow speak בסדר מילים לא נכון."},
    {t:"canr", h:"אפשר לעזור לך? (מוכר בחנות)", w:"Can you help you?", o:["Can I help you?","Can you help you?","Do I can help you?"],
     y:"מוכר שמציע עזרה אומר Can I help you?: אני (I) מציע לעזור לך (you). Can you help you מבלבל את מי עושה מה. Do I can שגוי כי can לא בא עם do."}
  ],
  choose: [
    {t:"can", s:"I ___ swim.", o:["can","cans","can to"], y:"התשובה: can. can לא משתנה ובא בלי to: I can swim. cans לא קיים, ו־can to שגוי. can הוא קרון, ולכן הוא לא מקבל s ולא to."},
    {t:"can", s:"She can ___ three languages.", o:["speak","speaks","to speak"], y:"התשובה: speak. אחרי can הפועל בבסיס: בלי s ובלי to. can כבר עושה את העבודה של ״יכול״, והפועל אחריו פשוט כמו במילון: She can speak."},
    {t:"can", s:"___ you drive?", o:["Can","Do","Are"], y:"התשובה: Can. שאלה על יכולת: can קופץ קדימה. Do לא בא עם can, ו־Are לא בא לפני פועל רגיל. התשובה הקצרה תהיה Yes, I can."},
    {t:"can", s:"I ___ come tonight, sorry.", o:["can't","don't can","no can"], y:"התשובה: can't. השלילה של can היא can't (cannot). don't can ו־no can שגויים. בדיבור can't מודגש, וכך השומע מבחין בינו לבין can."},
    {t:"can", s:"I ___ sleep last night.", o:["couldn't","can't","didn't can"], y:"התשובה: couldn't. last night מסמן עבר, והעבר של can הוא could. can't הוא הווה, ו־didn't can שגוי."},
    {t:"can", s:"Can you hear me? Yes, I ___.", o:["can","do","am"], y:"התשובה: can. על שאלה עם can עונים עם can: Yes, I can. do ו־am שייכים לשאלות אחרות. לא חוזרים על הפועל: לא Yes, I can hear."},
    {t:"can", s:"You ___ smoke here. It's not allowed.", o:["can't","don't","aren't"], y:"התשובה: can't. ״אסור״ באנגלית יומיומית: you can't. don't smoke היא הוראה (״אל תעשן״), אבל כאן מתארים חוק. aren't לא בא לפני פועל."},
    {t:"canr", s:"___ I sit here?", o:["Can","Do","Am"], y:"התשובה: Can. בקשת רשות: Can I…? Do I sit שואל על הרגל, ו־Am I sit שגוי. Can I…? היא הדרך הרגילה לבקש רשות לעצמך."},
    {t:"canr", s:"Could you ___ me, please?", o:["help","helping","to help"], y:"התשובה: help. אחרי could הפועל בבסיס, בלי to ובלי ing. could כאן הוא נימוס ולא עבר, והפועל אחריו בבסיס כמו אחרי can."},
    {t:"canr", s:"Can I ___ a coffee, please?", o:["have","to have","having"], y:"התשובה: have. ״אפשר לקבל…?״ = Can I have…? אחרי can הפועל בבסיס, בלי to ובלי ing. Can I have…? מנומס הרבה יותר מ־Give me…."},
    {t:"canr", s:"___ you say that again?", o:["Could","Do","Are"], y:"התשובה: Could. בקשה מנומסת: Could you…? Do you say שואל על הרגל, ו־Are you say שגוי. Could you…? מתאים לזרים, בעבודה ובשירות."},
    {t:"canr", s:"Can you speak more ___, please?", o:["slowly","slowing","slows"], y:"התשובה: slowly. כשמתארים איך עושים משהו (מדברים לאט), משתמשים ב־slowly. slowing ו־slows הם צורות של פועל, ולא מתאימים כאן."},
    {t:"canr", s:"Could you open the window? ___!", o:["Sure","Yes, I could","You're welcome"], y:"התשובה: Sure. על בקשה עונים Sure או Of course. Yes, I could נשמע מוזר, כי could כאן הוא נימוס ולא שאלה על יכולת. You're welcome עונים על תודה."},
    {t:"canr", s:"___ I have the check, please?", o:["Can","Do","Will"], y:"התשובה: Can. ״אפשר לקבל את החשבון?״ = Can I have the check? (או Could I). Do ו־Will לא יוצרים בקשה כזו."}
  ],
  meaning: [
    {t:"can", e:"I can't wait!", o:["אני מחכה בקוצר רוח, מתרגש","אני לא יכול לחכות יותר, אני הולך","אסור לי לחכות"], y:"I can't wait! אומרים כשמתרגשים ממשהו שיקרה: ״אני לא יכול לחכות!״. זה לא אומר שהולכים. ״אני לא מחכה יותר״ הוא I'm not waiting anymore."},
    {t:"can", e:"You can't park here.", o:["אסור לחנות פה","אתה לא יודע לחנות","אין מקום פנוי"], y:"You can't + פועל הוא הדרך היומיומית לומר ״אסור״. ״אין מקום״ הוא There's no space. בשלטים כתוב No parking, ובדיבור אומרים You can't park here."},
    {t:"can", e:"I can't believe it!", o:["אני לא מאמין! (הפתעה)","אסור לי להאמין","אני לא יודע"], y:"I can't believe it! מביע הפתעה גדולה, טובה או רעה. זה לא באמת ״לא מאמין״. אומרים את זה גם על חדשות טובות: I got the job! I can't believe it!"},
    {t:"can", e:"It can get cold at night.", o:["לפעמים קר בלילה","חייב להיות קר בלילה","יהיה קר הלילה"], y:"can כאן מתאר משהו שיכול לקרות לפעמים. ״יהיה קר הלילה״ הוא It will be cold tonight. can כזה מתאר משהו אפשרי, שקורה מדי פעם."},
    {t:"canr", e:"Could you say that again?", o:["תוכל לחזור על זה?","יכולת להגיד את זה קודם","תגיד משהו אחר"], y:"Could you…? היא בקשה מנומסת, ו־say that again פירושו ״תחזור על זה״. could כאן לא אומר עבר. התשובה המסכימה: Sure."},
    {t:"canr", e:"Can I help you?", o:["אני יכול לעזור לך? (הצעה)","אתה יכול לעזור לי?","אתה צריך לעזור"], y:"Can I help you? היא הצעה: ״אפשר לעזור לך?״, כמו שמוכר שואל. ״אתה יכול לעזור לי?״ הוא Can you help me?"},
    {t:"canr", e:"Can I get the check?", o:["אפשר לקבל את החשבון?","אפשר לבדוק?","אפשר לקבל צ'ק?"], y:"check במסעדה אמריקאית הוא החשבון. Can I get…? = אפשר לקבל…?. בבריטניה אומרים the bill. הבקשה עצמה מנומסת: Can I get the check, please?"},
    {t:"canr", e:"Go ahead.", o:["בבקשה, תעשה (רשות)","תתקדם קדימה","לך מפה"], y:"Go ahead היא תשובה שנותנת רשות: ״בבקשה, תעשה״. למשל: Can I sit here? Go ahead. זו הסכמה נעימה, לא פקודה."}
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
      {e:"Of course! Can you come to the meeting at two?", h:"ענה שאתה לא יכול, ואמור למה.", m:"Sorry, I can't. I have a training at two."}
    ]
  }
});
