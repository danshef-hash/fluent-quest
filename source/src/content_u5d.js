/* World 5, unit 4: collocations and idioms. Verb + noun (make a decision, take a risk, do research, pay attention, meet a deadline, reach an agreement, raise a question), adjective + noun (heavy traffic, strong coffee, a high price) and adverb + adjective (highly likely, deeply sorry, fully aware); common work and life idioms (on the same page, the ball is in your court, back to square one, a piece of cake, cut corners, a long shot, call it a day, break the ice, in a nutshell, up in the air, get the hang of it, under the weather). */
window.UNITS.push({
  id: "u5d", world: 5, order: 5,
  chapter: "עולם 5 · המקצוען",
  title: "ניבים וצירופים",
  story: "ג׳ייק, עמית אמריקאי מהקרן, מזמין אותך לארוחת צהריים עם הצוות שלו. הם מדברים מהר, עם ניבים וצירופים שלא לומדים בבית הספר. בסוף היחידה תבין אותם, תענה באותה שפה, ותחבר מילים כמו דובר אנגלית: make a decision, ולא do a decision.",
  goals: [
    "לבחור את הפועל הנכון לשם: make a decision, take a risk, do research.",
    "לחבר תיאור לשם: heavy traffic, strong coffee, a high price.",
    "לחזק נכון: highly likely, deeply sorry, fully aware.",
    "להבין ולהשתמש בניבים: on the same page, the ball is in your court.",
    "לדעת מתי ניב מתאים, ומתי הוא נשמע מאולץ."
  ],
  coach: "World 5 (C1), unit 'Collocations and idioms': verb + noun collocations (make a decision / a mistake / progress / an effort / money, do research / business / a favor / homework, take a risk / a break / time / a photo, pay attention / a visit, meet a deadline, reach an agreement / a decision, raise a question, set a goal, face a challenge, keep a promise, draw a conclusion, place an order, run a business, catch a cold), adjective + noun (heavy traffic / rain, strong coffee / wind, a high price, a tough decision, a close friend, a big mistake), adverb + adjective (highly likely, deeply sorry, fully aware, completely different, bitterly disappointed, strongly recommend); idioms (on the same page, the ball is in your court, back to square one, a piece of cake, cut corners, a long shot, call it a day, break the ice, in a nutshell, up in the air, get the hang of it, under the weather, hit the ground running, think outside the box, the elephant in the room, beat around the bush, touch base, a ballpark figure, keep me in the loop). Typical Hebrew-speaker errors: 'do a decision', 'take a decision' is fine in British English but 'do a mistake' is not, 'make research', 'strong traffic', 'expensive price', 'very likely' is fine but 'deeply likely' is not, 'take attention', 'catch a deadline', translating Hebrew idioms literally ('it's not on my head', 'on the way to'), overusing idioms in formal writing.",
  ctx: window.FQ_CTX,
  mission: "w5",
  tools: [
  {
    id: "col",
    name: "צירופים: make a decision",
    tag: "make a decision / take a risk / heavy traffic / highly likely",
    goal: "לחבר את המילים שדוברי אנגלית מחברים, כדי שהמשפט יישמע טבעי ולא מתורגם.",
    train: [["We","subj","מי"],["need to make","v","הפועל הנכון"],["a decision","rest","השם"],["today.","time","זמן"]],
    hint: ["make: a decision, a mistake, progress, money, an effort · do: research, business, homework, a favor","take: a risk, a break, a photo, time · pay: attention, a visit · meet: a deadline","תיאור + שם: heavy traffic, strong coffee, a high price","מחזקים: highly likely, deeply sorry, fully aware, completely different"],
    dis: ["do","big","very","make"],
    chunks: [
      {e:"make a decision", h:"לקבל החלטה"},
      {e:"take a risk", h:"לקחת סיכון"},
      {e:"do research", h:"לעשות מחקר"},
      {e:"pay attention to …", h:"לשים לב ל…"},
      {e:"meet a deadline", h:"לעמוד בדדליין"},
      {e:"heavy traffic", h:"פקקים כבדים"},
      {e:"highly likely", h:"סביר מאוד"},
      {e:"make progress", h:"להתקדם"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "יש מילים שדוברי השפה תמיד מחברים זו לזו (collocation). אין לזה כלל ואין הסבר: פשוט אומרים make a decision (לקבל החלטה), ולא do a decision. אומרים heavy traffic (פקקים כבדים), ולא strong traffic.",
        "משפט בלי שום טעות, אבל עם חיבור לא נכון, נשמע מיד כמו תרגום. ולהפך: חיבור נכון נשמע טבעי, גם אם יש במשפט טעות קטנה."
      ]},
      {h:"make או do", p:[
        "make מתאים כשנוצר משהו שלא היה קודם: make a decision (להחליט), make a mistake (לטעות), make progress (להתקדם), make money (להרוויח כסף), make an effort (להתאמץ), make a plan (לתכנן), make a suggestion (להציע), make friends (להכיר חברים).",
        "do מתאים לפעילות או למשימה: do research (לערוך מחקר), do business (לעשות עסקים), do homework (להכין שיעורי בית), do the dishes (לשטוף כלים), do a favor (לעשות טובה), do your best (לעשות כמיטב יכולתך).",
        "בעברית לשניהם מתאים לעתים קרובות ״לעשות״, ולכן זו הטעות הנפוצה ביותר. אם אתה מתלבט, שאל: נוצר משהו חדש? make. אני מבצע משימה? do."
      ]},
      {h:"take, pay, meet ועוד", p:[
        "take a risk (לקחת סיכון), take a break (לעשות הפסקה), take a photo (לצלם), take a seat (לשבת), pay attention (לשים לב), pay a visit (לבקר), pay a compliment (להחמיא), meet a deadline (לעמוד בזמנים), meet a need (לענות על צורך).",
        "ועוד: reach an agreement (להגיע להסכם), raise a question (להעלות שאלה), raise money (לגייס כסף), set a goal (להציב מטרה), face a challenge (להתמודד עם אתגר), keep a promise (לקיים הבטחה), draw a conclusion (להסיק מסקנה), place an order (לבצע הזמנה), run a business (לנהל עסק).",
        "לכן, כשאתה לומד שם חדש, למד איתו מיד את הפועל שלו: לא רק goal, אלא set a goal."
      ]},
      {h:"תיאור + שם", p:[
        "גם לפני שם יש תיאור קבוע: heavy rain (גשם חזק), strong coffee (קפה חזק), strong wind (רוח חזקה), a tough decision (החלטה קשה), a close friend (חבר קרוב), a big mistake (טעות גדולה), a narrow escape (הינצלות בנס).",
        "על מחיר אומרים high ולא expensive: a high price (מחיר גבוה). expensive מתאר את הדבר שקונים: an expensive car (מכונית יקרה)."
      ]},
      {h:"מחזקים", p:[
        "במקום very יש לפעמים מילה מדויקת יותר: highly likely (סביר מאוד), highly recommended (מומלץ מאוד), deeply sorry (מצטער מאוד), fully aware (מודע לגמרי), completely different (שונה לגמרי), bitterly disappointed (מאוכזב מרה), strongly recommend (להמליץ בחום).",
        "very sorry ו־very different נכונים לגמרי. החיבור המדויק רק נשמע מקצועי יותר, ולכן מספיק להכיר כמה כאלה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "לפעמים העברית עוזרת: ״לקחת סיכון״ הוא take a risk. לפעמים היא מטעה: ״לקבל החלטה״ הוא make a decision, ולא receive a decision. אי אפשר לנחש, ולכן לומדים כל חיבור בפני עצמו.",
        "גם ״חזק״ מטעה: קפה חזק הוא strong coffee, אבל גשם חזק הוא heavy rain. אותה מילה בעברית, שתי מילים באנגלית."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "We did a big decision and took research: השומע יבין, אבל ירגיש מיד שהמשפט תורגם.",
        "We made a tough decision after doing a lot of research (קיבלנו החלטה קשה אחרי הרבה מחקר): אותו רעיון, עם החיבורים הנכונים, ונשמע כמו מישהו שחי בשפה."
      ]}
    ],
    bridges: [
      {h:"אנחנו צריכים לקבל החלטה היום", e:"We need to make a decision today.", n:"״לקבל החלטה״ הוא make a decision. לא get, שהוא ״לקבל״ מתנה, ולא do."},
      {h:"היא לא מפחדת לקחת סיכונים", e:"She isn't afraid to take risks.", n:"כאן העברית עוזרת: ״לקחת סיכון״ הוא take a risk, אותן מילים."},
      {h:"עשינו הרבה מחקר", e:"We did a lot of research.", n:"״לעשות מחקר״ הוא do research. research לא סופרים, ולכן a lot of ובלי s."},
      {h:"היו פקקים כבדים בבוקר", e:"There was heavy traffic this morning.", n:"״פקקים״ הם traffic, תמיד ביחיד, ולכן was. ״כבדים״ הוא heavy, כמו בעברית."},
      {h:"סביר מאוד שהם יגידו כן", e:"It's highly likely that they'll say yes.", n:"highly מחזק את likely. very likely נכון גם הוא, ו־highly נשמע מקצועי יותר."},
      {h:"לא עמדנו בדדליין", e:"We didn't meet the deadline.", n:"״לעמוד בדדליין״ הוא meet the deadline, ״לפגוש״ אותו. לא stand in."}
    ],
    pairs: [
      {a:["We did a decision.","(שגוי)"], b:["We made a decision.","קיבלנו החלטה."], w:"decision הולך עם make. do הולך עם פעילויות: do research, do homework."},
      {a:["There was strong traffic.","(לא טבעי)"], b:["There was heavy traffic.","היו פקקים כבדים."], w:"בעברית אומרים ״פקקים כבדים״ או ״עומס כבד״, ובאנגלית traffic הולך תמיד עם heavy. strong הולך עם coffee ועם wind. strong traffic מובן, אבל שום דובר אנגלית לא אומר כך. לכן לומדים את שתי המילים יחד."},
      {a:["The price is expensive.","(לא טבעי)"], b:["The price is high.","המחיר גבוה."], w:"מחיר הוא מספר, ומספר הוא high או low. הדבר שקונים הוא expensive או cheap: an expensive phone. בעברית ״המחיר יקר״ נשמע רגיל, ולכן הטעות נפוצה. בדוק על מה אתה מדבר: על המחיר, או על הדבר."},
      {a:["I'm very sorry.","אני מצטער מאוד."], b:["I'm deeply sorry.","אני מצטער מעומק הלב."], w:"שניהם נכונים. deeply sorry חזק ורשמי יותר, למשל בהתנצלות מול לקוח."}
    ],
    examples: [
      {e:"We need to make a decision today.", h:"אנחנו צריכים לקבל החלטה היום.", c:"work"},
      {e:"She isn't afraid to take risks.", h:"היא לא מפחדת לקחת סיכונים.", c:"work"},
      {e:"We did a lot of research before the launch.", h:"עשינו הרבה מחקר לפני ההשקה.", c:"work"},
      {e:"There was heavy traffic this morning.", h:"היו פקקים כבדים הבוקר.", c:"daily"},
      {e:"It's highly likely that they'll say yes.", h:"סביר מאוד שהם יגידו כן.", c:"work"},
      {e:"We didn't meet the deadline.", h:"לא עמדנו בדדליין.", c:"work"},
      {e:"Please pay attention to the details.", h:"נא לשים לב לפרטים.", c:"learn"},
      {e:"I made a big mistake.", h:"עשיתי טעות גדולה.", c:"feel"},
      {e:"Let's take a short break.", h:"בוא ניקח הפסקה קצרה.", c:"work"},
      {e:"I'd like a strong coffee, please.", h:"אני רוצה קפה חזק, בבקשה.", c:"food"},
      {e:"You're making good progress.", h:"אתה מתקדם יפה.", c:"learn"},
      {e:"Could you do me a favor?", h:"תוכל לעשות לי טובה?", c:"friends"},
      {e:"We finally reached an agreement.", h:"סוף סוף הגענו להסכמה.", c:"work"},
      {e:"I'm deeply sorry for the delay.", h:"אני מצטער מאוד על העיכוב.", c:"work"},
      {e:"It was a tough decision.", h:"זו הייתה החלטה קשה.", c:"feel"},
      {e:"The price is too high for us.", h:"המחיר גבוה מדי בשבילנו.", c:"fun"},
      {e:"She runs a small business from home.", h:"היא מנהלת עסק קטן מהבית.", c:"home"},
      {e:"We're fully aware of the problem.", h:"אנחנו מודעים לגמרי לבעיה.", c:"work"},
      {e:"I strongly recommend this hotel.", h:"אני ממליץ בחום על המלון הזה.", c:"travel"},
      {e:"He's one of my closest friends.", h:"הוא אחד החברים הכי קרובים שלי.", c:"friends"},
      {e:"Can I take a photo of you?", h:"אפשר לצלם אותך?", c:"travel"},
      {e:"We set a goal of a thousand users.", h:"הצבנו יעד של אלף משתמשים.", c:"work"},
      {e:"Every startup faces challenges.", h:"כל סטארט־אפ מתמודד עם אתגרים.", c:"work"},
      {e:"You have to keep your promise.", h:"אתה חייב לקיים את ההבטחה שלך.", c:"home"},
      {e:"I caught a cold on the flight.", h:"הצטננתי בטיסה.", c:"travel"},
      {e:"The two apps are completely different.", h:"שתי האפליקציות שונות לגמרי.", c:"tech"},
      {e:"She raised an important question.", h:"היא העלתה שאלה חשובה.", c:"learn"},
      {e:"We placed an order online.", h:"ביצענו הזמנה באינטרנט.", c:"food"},
      {e:"It's hard to draw a conclusion from one test.", h:"קשה להסיק מסקנה מבדיקה אחת.", c:"tech"},
      {e:"The kids made a lot of new friends at camp.", h:"הילדים הכירו הרבה חברים חדשים במחנה.", c:"home"},
      {e:"We were bitterly disappointed with the result.", h:"התאכזבנו מאוד מהתוצאה.", c:"feel"},
      {e:"Heavy rain is expected tomorrow.", h:"צפוי גשם כבד מחר.", c:"daily"}
    ]
  },
  {
    id: "idm",
    name: "ניבים: on the same page",
    tag: "on the same page / the ball is in your court / back to square one",
    goal: "להבין ולהשתמש בניבים הנפוצים בעבודה ובחיים, במקום הנכון ובמינון הנכון.",
    train: [["Let's","rest","בוא"],["make sure","rest","נוודא"],["we're","be","ש…"],["on the same page.","rest","הניב"]],
    hint: ["ניב הוא יחידה אחת: לומדים אותו כמו מילה אחת, יחד עם המשמעות","לא מתרגמים מילה במילה: a piece of cake = קל מאוד, לא חתיכת עוגה","ניב אחד או שניים בשיחה נשמעים טבעי. עשרה ברצף נשמעים כמו ספר לימוד.","בכתיבה רשמית, ובמכתב לגוף רשמי, משתמשים בהם מעט"],
    dis: ["in","at","the","of"],
    chunks: [
      {e:"on the same page", h:"מסונכרנים, מסכימים על אותו דבר"},
      {e:"The ball is in your court.", h:"הכדור אצלך: עכשיו תורך להחליט."},
      {e:"back to square one", h:"חזרה לנקודת ההתחלה"},
      {e:"a piece of cake", h:"קל מאוד"},
      {e:"call it a day", h:"לסיים להיום"},
      {e:"a long shot", h:"סיכוי קלוש"},
      {e:"up in the air", h:"עוד לא הוחלט, באוויר"},
      {e:"in a nutshell", h:"בקיצור, בשורה אחת"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "ניב (idiom) הוא ביטוי שהמשמעות שלו שונה מהמילים. a piece of cake פירושו ״קל מאוד״, ולא חתיכת עוגה. call it a day פירושו ״לסיים להיום״.",
        "גם בעברית יש ניבים: ״על הפנים״, ״בול פגיעה״, ״לשים על זה פס״. דובר אנגלית שמנסה לתרגם אותם מילה במילה מתבלבל, בדיוק כמו שאנחנו מתבלבלים עם הניבים שלו."
      ]},
      {h:"ניבים בעבודה", p:[
        "on the same page (מסונכרנים) · touch base (ליצור קשר קצר) · keep me in the loop (לעדכן אותי) · the ball is in your court (תורך) · back to square one (חוזרים להתחלה) · up in the air (לא הוחלט) · a ballpark figure (הערכה גסה) · hit the ground running (להתחיל במלוא המרץ) · think outside the box (לחשוב מחוץ לקופסה)",
        "את רובם תשמע בפגישות, בזום ובמיילים לא רשמיים. במסמך רשמי כמעט לא תפגוש אותם."
      ]},
      {h:"ניבים בחיים", p:[
        "a piece of cake (קל מאוד) · under the weather (קצת חולה) · call it a day (לסיים להיום) · break the ice (לשבור את הקרח) · a long shot (סיכוי קלוש) · get the hang of it (להתרגל, לתפוס את העיקרון) · beat around the bush (לדבר מסביב) · the elephant in the room (הנושא שכולם נמנעים ממנו) · in a nutshell (בקיצור)",
        "ברוב המקרים אי אפשר לנחש את המשמעות. under the weather לא קשור למזג האוויר, ו־a long shot (״ירייה ארוכה״) הוא משהו שכנראה לא יצליח, כמו לירות למטרה רחוקה."
      ]},
      {h:"ניב לא משנים", p:[
        "ניב לומדים כמו מילה אחת, ולא מחליפים בו שום חלק: on the same page, ולא on the same paper. back to square one, ולא back to the first square.",
        "רק הפועל משתנה לפי הזמן: We called it a day (סיימנו להיום). She's getting the hang of it (היא מתחילה לתפוס את העניין)."
      ]},
      {h:"מינון", p:[
        "ניב אחד או שניים בשיחה נשמעים טבעי ובטוח. עשרה ברצף נשמעים כמו מישהו ששינן רשימה.",
        "במכתב רשמי, בדוח או במאמר, כמעט לא משתמשים בניבים. בפגישת צוות ובשיחה עם עמיתים, כן."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "אנחנו נוטים לתרגם ניב עברי מילה במילה: ״זה לא על הראש שלי״ ← It's not on my head. דובר אנגלית לא יבין. במקום זה אומרים It's not my responsibility (זו לא האחריות שלי).",
        "ניב כמו a piece of cake נשמע לנו לפעמים ילדותי. אצלם הוא רגיל לגמרי, גם בפגישה מקצועית, ולכן אין סיבה להתבייש בו."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "כשאומרים לך The ball is in your court, ואתה עונה OK, I'll send it today, השיחה ממשיכה לזרום. זה הרווח הגדול: קודם כול להבין, ורק אחר כך להשתמש.",
        "כשאתה משתמש בניב לא נכון (on the same paper), הוא מבין, אבל זה בולט. עדיף ניב אחד נכון מחמישה שבורים."
      ]}
    ],
    bridges: [
      {h:"בוא נוודא שאנחנו מסונכרנים", e:"Let's make sure we're on the same page.", n:"״באותו עמוד״: כולם קוראים את אותו דף, כלומר מבינים אותו דבר. on ולא in."},
      {h:"הכדור אצלך עכשיו", e:"The ball is in your court now.", n:"הדימוי מטניס: הכדור במגרש שלך, ותורך לשחק. כמעט אותו ניב כמו בעברית."},
      {h:"חזרנו לנקודת ההתחלה", e:"We're back to square one.", n:"״למשבצת מספר אחת״, כמו במשחק לוח שבו חוזרים להתחלה. אומרים אותו באכזבה."},
      {h:"המבחן היה קל מאוד", e:"The test was a piece of cake.", n:"״חתיכת עוגה״: קל ונעים. בדיבור בלבד, לא במסמך רשמי."},
      {h:"בוא נסיים להיום", e:"Let's call it a day.", n:"״נקרא לזה יום״: עשינו מספיק, אפשר ללכת הביתה."},
      {h:"זה עוד לא הוחלט", e:"It's still up in the air.", n:"״עוד באוויר״: שום דבר לא נחת עדיין. כמעט כמו בעברית, ורק מוסיפים up."}
    ],
    pairs: [
      {a:["We agree on the plan.","אנחנו מסכימים על התוכנית."], b:["We're on the same page.","אנחנו מסונכרנים."], w:"שניהם נכונים. on the same page, מילה במילה ״באותו עמוד״, אומר שכולם מבינים את המצב אותו דבר ומסכימים מה עושים. הניב נשמע טבעי ונינוח בפגישת צוות. במסמך רשמי עדיף הנוסח הראשון."},
      {a:["It's your decision now.","זו ההחלטה שלך עכשיו."], b:["The ball is in your court.","הכדור אצלך."], w:"המשפט הראשון רק קובע עובדה: ההחלטה שלך. הניב מוסיף משהו: אנחנו עשינו את החלק שלנו, ועכשיו מחכים למהלך שלך."},
      {a:["It's not on my head.","(תרגום מילולי, לא מובן)"], b:["It's not my responsibility.","זה לא באחריות שלי."], w:"ניב עברי לא עובר לאנגלית. מחליפים אותו במילים פשוטות, או בניב אנגלי מקביל."},
      {a:["Let's finish for today.","בוא נסיים להיום."], b:["Let's call it a day.","בוא נסגור את היום."], w:"call it a day, מילה במילה ״לקרוא לזה יום״, הוא הדרך הטבעית לסיים יום עבודה או ישיבה ארוכה: מספיק להיום. finish for today מובן, ונשמע כמו תרגום. אפשר גם בעבר: We called it a day at six."}
    ],
    examples: [
      {e:"Let's make sure we're on the same page.", h:"בוא נוודא שאנחנו מסונכרנים.", c:"work"},
      {e:"The ball is in your court now.", h:"הכדור אצלך עכשיו.", c:"work"},
      {e:"We're back to square one.", h:"חזרנו לנקודת ההתחלה.", c:"work"},
      {e:"The test was a piece of cake.", h:"המבחן היה קל מאוד.", c:"learn"},
      {e:"Let's call it a day.", h:"בוא נסיים להיום.", c:"work"},
      {e:"It's still up in the air.", h:"זה עוד לא הוחלט.", c:"work"},
      {e:"In a nutshell, we need more money.", h:"בקיצור, אנחנו צריכים עוד כסף.", c:"work"},
      {e:"It's a long shot, but let's try.", h:"הסיכוי קלוש, אבל בוא ננסה.", c:"friends"},
      {e:"I'm feeling a bit under the weather.", h:"אני מרגיש קצת לא טוב.", c:"feel"},
      {e:"You'll get the hang of it.", h:"אתה תתפוס את העיקרון.", c:"learn"},
      {e:"A joke is a good way to break the ice.", h:"בדיחה היא דרך טובה לשבור את הקרח.", c:"friends"},
      {e:"Please keep me in the loop.", h:"בבקשה תעדכן אותי.", c:"work"},
      {e:"Let's touch base next week.", h:"בוא נדבר בקצרה בשבוע הבא.", c:"work"},
      {e:"Can you give me a ballpark figure?", h:"אתה יכול לתת לי הערכה גסה?", c:"work"},
      {e:"Stop beating around the bush.", h:"תפסיק לדבר מסביב.", c:"friends"},
      {e:"We need to think outside the box.", h:"אנחנו צריכים לחשוב מחוץ לקופסה.", c:"work"},
      {e:"The new manager hit the ground running.", h:"המנהלת החדשה התחילה במלוא המרץ.", c:"work"},
      {e:"Nobody talked about the elephant in the room.", h:"אף אחד לא דיבר על הנושא שכולם נמנעו ממנו.", c:"home"},
      {e:"Don't cut corners on safety.", h:"אל תעגל פינות בבטיחות.", c:"work"},
      {e:"Cooking for ten people? That's a piece of cake for my mom.", h:"לבשל לעשרה אנשים? בשביל אימא שלי זה קל מאוד.", c:"food"},
      {e:"Our trip is still up in the air.", h:"הטיול שלנו עוד לא סגור.", c:"travel"},
      {e:"It took me a while to get the hang of the new app.", h:"לקח לי זמן להתרגל לאפליקציה החדשה.", c:"tech"},
      {e:"The bug came back, so we're back to square one.", h:"הבאג חזר, אז חזרנו להתחלה.", c:"tech"},
      {e:"I'm on the fence about the new job.", h:"אני מתלבט לגבי העבודה החדשה.", c:"feel"},
      {e:"Winning the lottery is a long shot.", h:"לזכות בלוטו זה סיכוי קלוש.", c:"fun"},
      {e:"In a nutshell, the movie is about friendship.", h:"בקיצור, הסרט עוסק בחברות.", c:"fun"},
      {e:"She was over the moon when she got the job.", h:"היא הייתה בעננים כשקיבלה את העבודה.", c:"feel"},
      {e:"It costs an arm and a leg to eat there.", h:"לאכול שם עולה הון.", c:"food"},
      {e:"Let's get the ball rolling.", h:"בוא נניע את העניינים.", c:"work"},
      {e:"I'll sleep on it and tell you tomorrow.", h:"אחשוב על זה בלילה ואגיד לך מחר.", c:"daily"},
      {e:"The kids were as good as gold today.", h:"הילדים היו מלאכים היום.", c:"home"},
      {e:"Better late than never.", h:"מוטב מאוחר מלעולם לא.", c:"daily"}
    ]
  }
  ],
  traps: [
    {t:"col", h:"אנחנו צריכים לקבל החלטה.", w:"We need to do a decision.", o:["We need to make a decision.","We need to do a decision.","We need to receive a decision."],
     y:"decision הולך עם make: make a decision. בעברית ״לעשות״ ו״לקבל״ מתחלפים, ולכן יוצא do או receive. receive a decision פירושו לקבל החלטה ממישהו אחר (מכתב מבית משפט), ולא להחליט בעצמך."},
    {t:"col", h:"עשיתי טעות גדולה.", w:"I did a big mistake.", o:["I made a big mistake.","I did a big mistake.","I made a big wrong."],
     y:"mistake הולך עם make: make a mistake. זו אחת הטעויות הכי נפוצות של דוברי עברית, כי בעברית ״עשיתי טעות״. wrong הוא תיאור (״שגוי״), לא שם של דבר, ולכן a big wrong לא קיים במשמעות הזאת. ו־I did a big mistake נשאר שגוי, גם אם הוא נשמע הגיוני בעברית."},
    {t:"col", h:"עשינו הרבה מחקר.", w:"We made a lot of researches.", o:["We did a lot of research.","We made a lot of researches.","We did many researches."],
     y:"research הולך עם do: do research. וגם: research היא מילה שלא סופרים, כמו information, ולכן אין לה s: a lot of research, ולא researches או many researches. רוצים לספור? a study, two studies."},
    {t:"col", h:"היו פקקים כבדים.", w:"There were strong traffics.", o:["There was heavy traffic.","There were strong traffics.","There was a heavy traffics."],
     y:"traffic הולך עם heavy: heavy traffic. strong הולך עם coffee ועם wind. traffic לא סופרים, ולכן There was, בלי s ובלי a. בעברית ״פקקים״ ברבים, אבל באנגלית traffic הוא מילה אחת לכל התנועה בכביש."},
    {t:"col", h:"המחיר יקר מדי.", w:"The price is too expensive.", o:["The price is too high.","The price is too expensive.","The price is too much expensive."],
     y:"מחיר הוא high או low, והדבר עצמו expensive: The price is too high, או It's too expensive. The price is too expensive נשמע לא טבעי (המחיר עצמו לא עולה כסף). ו־too much expensive שגוי: too בא ישר לפני התיאור."},
    {t:"col", h:"נא לשים לב לפרטים.", w:"Please put attention on the details.", o:["Please pay attention to the details.","Please put attention on the details.","Please take attention to the details."],
     y:"״לשים לב״ באנגלית הוא pay attention to. בעברית ״לשים״, ולכן מתפתים ל־put. take attention לא קיים. אחרי attention באה to, ולא on. זה צירוף שאי אפשר לנחש, ולכן לומדים אותו כמילה אחת."},
    {t:"idm", h:"בוא נוודא שאנחנו מסונכרנים.", w:"Let's make sure we're on the same paper.", o:["Let's make sure we're on the same page.","Let's make sure we're on the same paper.","Let's make sure we're in the same page."],
     y:"הניב הוא on the same page, בדיוק במילים האלה. paper במקום page שובר את הניב, ודובר אנגלית יבין, אבל ישים לב. ו־in במקום on: מילות היחס בניב קבועות, ולא משנים אותן לפי ההיגיון של העברית."},
    {t:"idm", h:"המבחן היה קל מאוד.", w:"The test was a piece from cake.", o:["The test was a piece of cake.","The test was a piece from cake.","The test was piece of a cake."],
     y:"a piece of cake = קל מאוד, ביטוי קבוע. of ולא from. a בא בהתחלה, לפני piece, ולא לפני cake. ניב הוא יחידה אחת: לא משנים בו אף מילה, ורק הפועל שלפניו (was, is) משתנה לפי הזמן."},
    {t:"idm", h:"זה לא באחריות שלי.", w:"It's not on my head.", o:["It's not my responsibility.","It's not on my head.","It's not over my head."],
     y:"״זה לא על הראש שלי״ הוא ניב עברי, ובאנגלית It's not on my head לא אומר כלום. over my head הוא ניב אחר: ״מעבר להבנה שלי״. במקום לתרגם ניב, אומרים את המשמעות במילים פשוטות: It's not my responsibility."},
    {t:"idm", h:"בוא נסיים להיום.", w:"Let's call the day.", o:["Let's call it a day.","Let's call the day.","Let's finish it a day."],
     y:"הניב הוא call it a day, עם it ועם a. Let's call the day חסר את it ונשמע כמו ״בוא נתקשר ליום״. finish it a day מערבב מילים מהניב עם מילים אחרות. ניב לומדים בשלמותו."},
    {t:"idm", h:"הכדור אצלך.", w:"The ball is in your side.", o:["The ball is in your court.","The ball is in your side.","The ball is on your court."],
     y:"court הוא מגרש טניס: The ball is in your court = הכדור במגרש שלך, תורך לפעול. side במקום court שובר את הניב. ו־in ולא on. הניב מתאים מאוד לסוף משא ומתן: עשינו הצעה, ועכשיו מחכים לך."},
    {t:"idm", h:"אני מרגיש קצת חולה.", w:"I'm feeling a bit under the rain.", o:["I'm feeling a bit under the weather.","I'm feeling a bit under the rain.","I'm feeling a bit below the weather."],
     y:"under the weather = קצת חולה, לא מרגיש טוב. rain במקום weather משנה את הניב ומבלבל. below במקום under: מילות היחס בניב קבועות. זה ניב נפוץ מאוד כשמבטלים פגישה או מסבירים למה אתה עייף."}
  ],
  choose: [
    {t:"col", s:"We need to ___ a decision today.", o:["make","do","take on"], y:"התשובה: make. make a decision = לקבל החלטה. do הולך עם פעילויות (do research), ו־take on פירושו לקבל על עצמך משימה."},
    {t:"col", s:"She isn't afraid to ___ risks.", o:["take","make","do"], y:"התשובה: take. take a risk = לקחת סיכון, כמו בעברית. make a risk ו־do a risk לא קיימים באנגלית."},
    {t:"col", s:"There was ___ traffic this morning.", o:["heavy","strong","big"], y:"התשובה: heavy. heavy traffic = פקקים כבדים. strong הולך עם coffee ועם wind, ו־big traffic לא נשמע טבעי."},
    {t:"col", s:"It's ___ likely that they'll say yes.", o:["highly","deeply","heavily"], y:"התשובה: highly. highly likely = סביר מאוד. deeply הולך עם sorry ועם concerned, ו־heavily לא מתאים ל־likely."},
    {t:"col", s:"We didn't ___ the deadline.", o:["meet","catch","do"], y:"התשובה: meet. meet a deadline = לעמוד בדדליין. catch ו־do לא מתאימים לדדליין, גם אם בעברית ״להספיק״."},
    {t:"col", s:"Please pay ___ to the details.", o:["attention","attentions","focus"], y:"התשובה: attention. ״לשים לב״ הוא pay attention, ואחריו to. attention לא סופרים, ולכן attentions לא מתאים. pay focus לא קיים: focus הוא פועל בפני עצמו (focus on this)."},
    {t:"col", s:"We did a lot of ___.", o:["research","researches","researching on"], y:"התשובה: research. ״לעשות מחקר״ הוא do research. research לא סופרים, ולכן researches לא מתאים גם אחרי a lot of. researching הוא פועל עם ing, ולא דבר שעושים."},
    {t:"idm", s:"Let's make sure we're on the same ___.", o:["page","paper","book"], y:"התשובה: page. on the same page = מסונכרנים, ניב קבוע. paper ו־book שוברים את הניב, גם אם המשמעות דומה. (on the same side קיים, ופירושו ״באותו צד״.)"},
    {t:"idm", s:"It's your decision now. The ball is in your ___.", o:["court","side","turn"], y:"התשובה: court. The ball is in your court = תורך לפעול. side ו־turn שוברים את הניב, שמגיע ממגרש טניס: court הוא המגרש."},
    {t:"idm", s:"We're back to square ___.", o:["one","first","zero"], y:"התשובה: one. back to square one = חזרה לנקודת ההתחלה. first ו־zero לא קיימים בניב הזה, גם אם בעברית ״חזרנו לאפס״."},
    {t:"idm", s:"Let's call it a ___.", o:["day","work","time"], y:"התשובה: day. call it a day = לסיים להיום. work ו־time לא קיימים כאן. יש גם call it a night, כשמסיימים ערב."},
    {t:"idm", s:"We haven't decided yet. It's still up in the ___.", o:["air","sky","wind"], y:"התשובה: air. up in the air = עוד לא הוחלט, תלוי באוויר. sky ו־wind לא מתאימים לניב, גם אם בעברית ״באוויר״ דומה."},
    {t:"idm", s:"You'll get the ___ of it.", o:["hang","hand","hold on"], y:"התשובה: hang. get the hang of it הוא ״לתפוס איך עושים את זה״. hand (יד) נשמע כמעט אותו דבר, אבל לא קיים בניב. hold on הוא ״רגע, חכה״, ביטוי אחר לגמרי."},
    {t:"idm", s:"In a ___, we need more money.", o:["nutshell","word only","shell"], y:"התשובה: nutshell. in a nutshell = בקיצור, בשורה אחת. אפשר גם in a word, אבל בלי only, ו־shell לבד לא קיים בניב."}
  ],
  meaning: [
    {t:"col", e:"We made good progress this week.", o:["התקדמנו יפה השבוע","עשינו התקדמות של מוצר","יצרנו תוכנית טובה"], y:"make progress = להתקדם. זה צירוף קבוע, ו־progress כאן הוא התקדמות בעבודה, לא מוצר או תוכנית."},
    {t:"col", e:"I'm fully aware of the risks.", o:["אני מודע לגמרי לסיכונים","אני מלא בסיכונים","אני ער בגלל הסיכונים"], y:"fully aware = מודע לגמרי. aware לא אומר ״ער״ (awake), ו־fully כאן מחזק, לא ״מלא״. זה צירוף נפוץ בעבודה. ״אני ער בגלל הסיכונים״ היה The risks keep me awake."},
    {t:"col", e:"She raised an important question.", o:["היא העלתה שאלה חשובה","היא גידלה שאלה חשובה","היא הרימה את היד"], y:"raise a question = להעלות שאלה או נושא. raise כאן לא אומר לגדל (raise kids) או להרים יד. עם money: raise money = לגייס כסף. ״לגדל״ ילדים או צמחים הוא raise או grow, אבל שאלה אי אפשר לגדל."},
    {t:"col", e:"We reached an agreement.", o:["הגענו להסכמה","הגענו למקום","הושטנו יד להסכם"], y:"reach an agreement = להגיע להסכמה. reach כאן לא מדבר על מקום או על הושטת יד. גם reach a decision = להגיע להחלטה. ״הושטנו יד״ הוא We reached out, עם out."},
    {t:"idm", e:"The ball is in your court.", o:["תורך להחליט או לפעול","הכדור במגרש שלך, לך להביא אותו","אתה בבית משפט"], y:"הניב מגיע מטניס: אחרי שהכדור עבר אליך, תורך לפעול. הוא לא מדבר על כדור אמיתי ולא על בית משפט."},
    {t:"idm", e:"It's a long shot.", o:["הסיכוי קלוש","זו זריקה ארוכה ומוצלחת","זה ייקח הרבה זמן"], y:"a long shot = סיכוי קלוש, משהו שכנראה לא יצליח. זה לא מדבר על זמן ולא על הצלחה. בדרך כלל אומרים: It's a long shot, but… ״זריקה ארוכה״ היא רק המשמעות המילולית, מספורט, ודווקא קשה לקלוע ממרחק. בשיחה כמעט תמיד מתכוונים לסיכוי קטן."},
    {t:"idm", e:"I'm feeling a bit under the weather.", o:["אני מרגיש קצת חולה","אני מרגיש את מזג האוויר","אני מתחת לגשם"], y:"under the weather = קצת חולה, לא מרגיש טוב. זה לא מדבר על מזג אוויר אמיתי. מתאים כשמבטלים פגישה בנימוס. ״אני מתחת לגשם״ הוא I'm in the rain."},
    {t:"idm", e:"Stop beating around the bush.", o:["תפסיק לדבר מסביב, תגיד את זה ישר","תפסיק להכות את השיח","תפסיק להסתובב בגינה"], y:"beat around the bush = לדבר מסביב בלי להגיע לעניין. אין כאן שיח אמיתי ולא גינה. המשמעות: תגיד את זה ישר."}
  ],
  scene: {
    who: "Jake · American colleague at lunch",
    intro: "ג׳ייק, עמית אמריקאי מהקרן, מזמין אותך לארוחת צהריים עם הצוות. הוא מדבר מהר ועם הרבה ניבים. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: make a decision, take a risk ו־heavy traffic הם צירופים שלא מנחשים, שומעים. on the same page, a piece of cake ו־back to square one הם ניבים שלמים, ולא משנים בהם אף מילה.",
    q: [
      {e:"Sorry I'm late. The traffic was crazy.", h:"הסכם: כן, היו פקקים כבדים הבוקר.", m:"Yes, there was heavy traffic this morning."},
      {e:"So, have you guys decided on the new office yet?", h:"אמור שתקבלו החלטה בשבוע הבא.", m:"We'll make a decision next week."},
      {e:"How was the demo yesterday? Hard?", h:"אמור עם ניב שזה היה קל מאוד.", m:"It was a piece of cake."},
      {e:"And the big client? Did they sign?", h:"אמור עם ניב שזה עוד לא הוחלט.", m:"It's still up in the air."},
      {e:"What happens if they say no?", h:"אמור עם ניב שתחזרו לנקודת ההתחלה.", m:"Then we're back to square one."},
      {e:"Well, keep me posted. Want another coffee?", h:"הסכם, ובקש קפה חזק.", m:"Sure, I'd love a strong coffee."}
    ]
  }
});
