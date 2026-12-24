/* World 1, unit 3: asking questions. Yes/no questions with do / does and short answers; wh-questions; questions about the subject. */
window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u1c", world: 1, order: 4,
  chapter: "עולם 1 · נחיתה",
  title: "לשאול שאלות",
  story: "יום ראשון במשרד החדש. טום, המתכנת שיושב לידך, מציג את עצמו. הפעם אתה זה ששואל: מאיפה הוא, איפה הוא גר, מה הוא עושה ומה הוא אוהב. בסוף היחידה תנהל שיחת היכרות שלמה, ותשאל בלי לחשוב איפה לשים את do.",
  goals: [
    "לשאול שאלות כן/לא עם פועל רגיל: Do you speak English? Does she work here?",
    "לענות בקצרה ובטבעיות: Yes, I do. No, she doesn't.",
    "לבחור בין Are you…? לבין Do you…? בלי לחשוב",
    "לשאול שאלות מידע: Where do you live? What does she do? How often do you…?",
    "לשאול על מי שעושה, בלי do: Who lives here? What happens next?"
  ],
  coach: "World 1 (A1), unit 'Asking questions': yes/no questions with do / does + base verb (Do you speak English? Does she work here?), short answers (Yes, I do. No, she doesn't.), the be/do choice in questions (Are you tired? / Do you like coffee?), Do you have…? for 'יש לך', wh-questions with do / does (Where do you live? What does she do? What time does it start? How often do you…? How much does it cost? How many…?), prepositions at the end (Who do you live with?), What do you do? for jobs, and subject questions without do (Who lives here? What happens next?). Typical Hebrew-speaker errors: question by intonation only (You speak English?), 'Are you like…?', double -s (Does she works?), 'Yes, I like.', 'Where you live?', 'What means this word?', 'With who you live?', 'How much languages', 'Who does live here?' as a normal question.",
  ctx: {work:"עבודה",tech:"טכנולוגיה",travel:"טיולים",food:"אוכל",home:"בית ומשפחה",friends:"חברים",fun:"פנאי",feel:"רגשות",learn:"לימודים",daily:"יומיום"},
  mission: "w1",
  tools: [
  {
    id: "doq",
    name: "שאלות כן/לא: Do, Does",
    tag: "Do you…? / Does she…?",
    dis: ["is","does","am"],
    goal: "לשאול על הרגלים, עובדות ודברים קבועים, ולענות בקצרה.",
    train: [["Do","do","do קפץ קדימה"],["you","subj","מי"],["speak","v","פועל בבסיס"],["English?","rest","השאר"]],
    hint: ["שאלה עם פועל רגיל (like, live, work, have): Do או Does בהתחלה, אחריו מי שעושה, ואחריו הפועל בבסיס","he, she, it: Does, והפועל בלי s: Does she work…?","יש be במשפט (tired, ready, from)? be קופץ קדימה, בלי do: Are you…?","תשובה קצרה עם אותו קרון: Yes, I do. No, she doesn't."],
    chunks: [
      {e:"Do you …?", h:"אתה …? (שאלה)", n:"אחריו פועל בבסיס: Do you live here? Do you work?"},
      {e:"Does she …?", h:"היא …? (שאלה)", n:"ה־s של she כבר נמצאת ב־Does, ולכן הפועל שאחריו בלי s: Does she work?"},
      {e:"Do you have …?", h:"יש לך …?", n:"״יש לך…?״ ואחריו דבר: Do you have a minute?"},
      {e:"Do you know …?", h:"אתה מכיר / יודע …?", n:"גם ״מכיר״ וגם ״יודע״: Do you know Dana? Do you know the answer?"},
      {e:"Yes, I do. / No, I don't.", h:"כן. / לא. (תשובה לשאלה עם Do)", n:"המילה האחרונה, do או don't, מודגשת בקול."},
      {e:"Yes, she does. / No, she doesn't.", h:"כן. / לא. (תשובה לשאלה עם Does)", n:"על אדם אחד, לא עליך: Does she work here? Yes, she does."},
      {e:"Do you mind if I …?", h:"מפריע לך אם אני …?", n:"אחרי I הפועל רגיל: Do you mind if I sit here? כדי להסכים עונים No, go ahead."},
      {e:"Do you want …?", h:"אתה רוצה …?", n:"מתאים לחברים. עם זרים או אורחים מנומס יותר Would you like…?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "אלה שאלות שהתשובה עליהן היא כן או לא, על הרגלים, עובדות ודברים קבועים: Do you speak English? Does she work here? Do you have a pen?",
        "כבר למדת לומר You work here (אתה עובד פה). כאן הופכים את זה לשאלה: Do you work here? (אתה עובד פה?)"
      ]},
      {h:"איך בונים את זה", p:[
        "§Do / Does + מי + פועל בבסיס + השאר?",
        "בעברית שאלה היא אותו משפט עם מנגינה של שאלה: ״אתה מדבר אנגלית?״. באנגלית צריך קרון שיקפוץ לפני מי שעושה.",
        "במשפט I speak English אין קרון לפני הפועל, ולכן קוראים לקרון העזר do, והוא קופץ קדימה: Do you speak English? זה אותו do מהשלילה (I don't speak). אין לו כאן משמעות של ״לעשות״.",
        "איך זה נשמע: בדיבור מהיר Do you נדבק ונשמע ״דְיָה״ או אפילו ״ג׳ה״: ״דְיָה לייק קופי?״. הקול עולה בסוף השאלה."
      ]},
      {h:"Do או Does", p:[
        "עם I, you, we, they, או כמה אנשים: Do. עם he, she, it, או אדם אחד או דבר אחד: Does.",
        "וה־s עוברת ל־does, בדיוק כמו בשלילה: She works ← Does she work? הפועל חוזר לבסיס. רק מילה אחת מקבלת את ה־s.",
        "ב־Does she works? ה־s מופיעה פעמיים: פעם ב־Does ופעם ב־works. מספיקה פעם אחת: Does she work?"
      ]},
      {h:"תשובות קצרות", p:[
        "עונים עם הקרון מהשאלה, בלי לחזור על הפועל: Do you like it? Yes, I do. או No, I don't. Does he know? Yes, he does. או No, he doesn't.",
        "Yes, I like נשמע קטוע: like צריך משהו אחריו (Yes, I like it). Yes, I am שגוי, כי השאלה הייתה עם do ולא עם be.",
        "תשובה של מילה אחת (Yes. / No.) נכונה, אבל נשמעת קצרה וקרה. כשמוסיפים I do או I don't, היא נשמעת טבעית ומנומסת."
      ]},
      {h:"Are you או Do you", p:[
        "זו ההחלטה הכי חשובה ביחידה. מבחן: נסה להגיד את המשפט כחיוב, בלי שאלה.",
        "You like coffee: יש פועל רגיל (like), ולכן do קופץ קדימה: Do you like coffee?",
        "You are tired: יש be ואין פועל אחר, ולכן be קופץ קדימה: Are you tired?",
        "שתי הטעויות של הבלבול: Are you like coffee? ו־Do you are tired?. שים לב ש־Are you like…? נשמע לדובר אנגלית כמו ״אתה דומה ל…?״, כי like אחרי be פירושו ״כמו״."
      ]},
      {h:"״יש לך?״: Do you have", p:[
        "בעברית ״יש לך עט?״. באנגלית זו שאלה עם הפועל have: Do you have a pen? עם he ו־she: Does she have a car?",
        "גם התשובה היא עם do, ולא עם have: ל־Do you have a pen? עונים Yes, I do. בבריטניה שומעים גם Have you got a pen?, ועליה עונים Yes, I have.",
        "״יש לך?״ מילה במילה, Is there to you…?, לא קיים באנגלית. אומרים Do you have…?"
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אין מילה שמסמנת שאלה, וגם לא משנים את הסדר. לכן הראש לא ״מרגיש״ שחסר do, ויוצא You like coffee? עם מנגינה של שאלה.",
        "בשיחה חברית שומעים את זה לפעמים, אבל אז זה נשמע כמו הפתעה או בדיקה (״רגע, אתה אוהב קפה?״), ולא כמו שאלה רגילה."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Speak English?: נשמע קצר ופקודתי, כמו ״מדבר אנגלית?״ של שוטר. Do you speak English? נשמע מנומס.",
        "Do she work here?: הטעות בולטת, כי ה־s לא מופיעה בשום מקום. אומרים Does she work here?",
        "Do you like a coffee?: השומע לא בטוח אם שאלת מה הוא אוהב או הצעת לו קפה. הצעה היא Would you like a coffee?"
      ]}
    ],
    bridges: [
      {h:"אתה מדבר אנגלית?", e:"Do you speak English?", n:"במשפט הרגיל You speak English אין מילה שיכולה לקפוץ קדימה, ולכן מוסיפים Do בהתחלה."},
      {h:"יש לך עט?", e:"Do you have a pen?", n:"״יש לך?״ הוא שאלה עם הפועל have, ולכן Do בהתחלה. שים לב ל־a לפני pen."},
      {h:"היא עובדת פה?", e:"Does she work here?", n:"עם she אומרים Does. ה־s כבר בתוכו, ולכן work נשאר בלי s."},
      {h:"כן (על Do you…?)", e:"Yes, I do.", n:"חוזרים על Do מהשאלה, ולא על הפועל. Yes, I like נשמע לא גמור: אוהב מה?"},
      {h:"אתה אוהב קפה?", e:"Do you like coffee?", n:"like הוא פועל, ולכן Do. עם Are המשפט היה נשמע כמו ״אתה דומה לקפה?״."},
      {h:"מפריע לך אם אשב פה?", e:"Do you mind if I sit here?", n:"mind פירושו ״להיות אכפת״. לכן מי שמסכים עונה דווקא No: ״לא, לא אכפת לי״."},
      {h:"זה כואב?", e:"Does it hurt?", n:"it הוא אחד, ולכן Does. hurt (לכאוב) נשאר בלי s."}
    ],
    pairs: [
      {a:["Are you a teacher?","אתה מורה?"], b:["Do you teach?","אתה מלמד?"], w:"teacher הוא שם של מקצוע, ואין פועל, ולכן be. teach הוא פועל, ולכן do. המשמעות כמעט זהה, והמבנה שונה."},
      {a:["Do you like coffee?","אתה אוהב קפה (באופן כללי)?"], b:["Would you like some coffee?","אתה רוצה קפה (עכשיו)?"], w:"Do you like שואל על טעם, באופן כללי. Would you like היא הצעה מנומסת: אתה רוצה עכשיו?"},
      {a:["Do you work here?","אתה עובד כאן (באופן קבוע)?"], b:["Are you working today?","אתה עובד היום?"], w:"Do you work שואל על הקבוע: כאן מקום העבודה שלך? Are you working שואל רק על היום או על עכשיו, ותלמד אותו בעולם 2."},
      {a:["Does she know?","היא יודעת?"], b:["Is she sure?","היא בטוחה?"], w:"know הוא פועל רגיל (לדעת), ולכן השאלה מתחילה ב־Does, והפועל נשאר בלי s. sure הוא תיאור (בטוח), ולכן is פשוט קופץ להתחלה. Is she know? ו־Does she sure? שניהם שגויים, כי כל אחד לקח את הקרון של השני."}
    ],
    examples: [
      {e:"Do you speak English?", h:"אתה מדבר אנגלית?", c:"learn"},
      {e:"Do you live near here?", h:"אתה גר קרוב לכאן?", c:"home"},
      {e:"Does she work with you?", h:"היא עובדת איתך?", c:"work", n:"ה־s של she כבר נמצאת ב־Does, ולכן הפועל בלי s: work."},
      {e:"Do you like your job?", h:"אתה אוהב את העבודה שלך?", c:"work"},
      {e:"Does this bus go to the airport?", h:"האוטובוס הזה נוסע לשדה התעופה?", c:"travel"},
      {e:"Do you have a pen?", h:"יש לך עט?", c:"daily", n:"״יש לך?״ הוא Do you have?, כלומר ״האם אתה מחזיק?״. אין באנגלית מילה נפרדת ל״יש לך״."},
      {e:"Does it hurt?", h:"זה כואב?", c:"feel"},
      {e:"Do they have kids?", h:"יש להם ילדים?", c:"home"},
      {e:"Does he drink coffee?", h:"הוא שותה קפה?", c:"food"},
      {e:"Do you need help?", h:"אתה צריך עזרה?", c:"daily"},
      {e:"Does the hotel have a pool?", h:"יש במלון בריכה?", c:"travel", n:"״יש במלון בריכה״ הוא the hotel has a pool. בשאלה Does לוקח את ה־s, ולכן have ולא has."},
      {e:"Do you know her?", h:"אתה מכיר אותה?", c:"friends"},
      {e:"Does your son go to school?", h:"הבן שלך הולך לבית הספר?", c:"home"},
      {e:"Do you play any sports?", h:"אתה עושה ספורט?", c:"fun", n:"״לעשות ספורט״ הוא לרוב play sports, כלומר ״לשחק״. play מתאים במיוחד למשחקי כדור."},
      {e:"Do we have time?", h:"יש לנו זמן?", c:"work"},
      {e:"Does this app work offline?", h:"האפליקציה הזאת עובדת בלי אינטרנט?", c:"tech"},
      {e:"Do you take credit cards?", h:"אתם מקבלים כרטיסי אשראי?", c:"food", n:"״אתם מקבלים כרטיסי אשראי?״ נאמר באנגלית עם take (לוקחים). you הוא כאן העסק, לא המוכר עצמו."},
      {e:"Does the price include breakfast?", h:"המחיר כולל ארוחת בוקר?", c:"travel"},
      {e:"Do you understand?", h:"אתה מבין?", c:"learn"},
      {e:"Yes, I do.", h:"כן. (תשובה קצרה לשאלה Do you like it?)", c:"daily", n:"בתשובה קצרה חוזרים על המילה שפתחה את השאלה (Do), לא על הפועל. לא Yes, I like."},
      {e:"No, she doesn't.", h:"לא. (תשובה קצרה לשאלה Does she know?)", c:"friends"},
      {e:"Do you want some tea?", h:"אתה רוצה תה?", c:"food"},
      {e:"Does he know about the meeting?", h:"הוא יודע על הישיבה?", c:"work"},
      {e:"Do you often travel for work?", h:"אתה נוסע הרבה בשביל העבודה?", c:"travel", n:"often (לעתים קרובות) בא בין מי שעושה לבין הפועל: Do you often travel."},
      {e:"Does your phone have enough battery?", h:"יש לטלפון שלך מספיק סוללה?", c:"tech"},
      {e:"Do you remember me?", h:"אתה זוכר אותי?", c:"friends"},
      {e:"Does it rain a lot here in winter?", h:"יורד פה הרבה גשם בחורף?", c:"daily", n:"״יורד גשם״ הוא פועל אחד: it rains. מי ש״עושה״ הוא it, ולכן השאלה מתחילה ב־Does."},
      {e:"Do you feel better?", h:"אתה מרגיש יותר טוב?", c:"feel"},
      {e:"Are you tired, or do you just need coffee?", h:"אתה עייף, או שאתה פשוט צריך קפה?", c:"feel", n:"tired הוא תיאור, ולכן השאלה עם Are. need הוא פועל, ולכן השאלה עם do."},
      {e:"Do you mind if I sit here?", h:"מפריע לך אם אשב כאן?", c:"travel", n:"mind פירושו ״להפריע לך״. לכן מי שמסכים עונה No, not at all: ״לא, זה לא מפריע״."},
      {e:"Does your company use AI?", h:"החברה שלך משתמשת ב־AI?", c:"tech"},
      {e:"Do your parents live in Israel?", h:"ההורים שלך גרים בישראל?", c:"home", n:"your parents הם ״הם״ (they), ולכן Do ולא Does."},
      {e:"Do you watch series in English?", h:"אתה רואה סדרות באנגלית?", c:"fun"},
      {e:"Does the class start at nine?", h:"השיעור מתחיל בתשע?", c:"learn"},
      {e:"Do you cook at home?", h:"אתה מבשל בבית?", c:"food"},
      /* richer words, the same grammar */
      {e:"Does the company provide training?", h:"החברה מספקת הכשרה?", c:"work", r:1},
      {e:"Do you find this method useful?", h:"השיטה הזאת נראית לך שימושית?", c:"learn", r:1},
      {e:"Does this method actually work?", h:"השיטה הזאת באמת עובדת?", c:"learn", r:1},
      {e:"Do your clients pay in advance?", h:"הלקוחות שלך משלמים מראש?", c:"work", r:1},
      {e:"Does the ticket include insurance?", h:"הכרטיס כולל ביטוח?", c:"travel", r:1},
      {e:"Do they accept foreign currency?", h:"הם מקבלים מטבע זר?", c:"travel", r:1},
      {e:"Does your manager encourage new ideas?", h:"המנהלת שלך מעודדת רעיונות חדשים?", c:"work", r:1},
      {e:"Do most students finish the course?", h:"רוב התלמידים מסיימים את הקורס?", c:"learn", r:1},
      {e:"Does the program save my work in the cloud?", h:"התוכנה שומרת את העבודה שלי בענן?", c:"tech", r:1},
      {e:"Do you recommend this restaurant?", h:"אתה ממליץ על המסעדה הזאת?", c:"food", r:1},
      {e:"Does he deserve another chance?", h:"מגיע לו עוד סיכוי?", c:"feel", r:1, n:"״מגיע לו״ הוא he deserves. בשאלה ה־s עוברת אל Does."},
      {e:"Do the neighbors complain about the noise?", h:"השכנים מתלוננים על הרעש?", c:"home", r:1},
      /* weekly fq-2026-12-24a */
      {e:"Does your manager read your reports?", h:"המנהל שלך קורא את הדוחות שלך?", c:"work", r:1},
      {e:"Do you use a password manager?", h:"אתה משתמש במנהל סיסמאות?", c:"tech", r:1},
      {e:"Does your landlord allow pets?", h:"בעל הבית שלך מרשה חיות מחמד?", c:"home", r:1},
      {e:"Does this train stop in Haifa?", h:"הרכבת הזאת עוצרת בחיפה?", c:"travel", r:1},
      {e:"Do your guests eat fish?", h:"האורחים שלך אוכלים דגים?", c:"food", r:1},
      {e:"Do you understand this rule?", h:"אתה מבין את הכלל הזה?", c:"learn", r:1},
      {e:"Does the noise bother you?", h:"הרעש מפריע לך?", c:"feel", r:1, n:"בעברית ״מפריע לך״ עם ״ל״. באנגלית bother בא ישר עם האדם: bother you, בלי to."},
      {e:"Does she remember my name?", h:"היא זוכרת את השם שלי?", c:"friends", r:1}
    ]
  },
  {
    id: "whq",
    name: "שאלות מידע: Where, What, How",
    tag: "Where do you live? / What does she do?",
    dis: ["is","does","are"],
    goal: "לשאול איפה, מה, מתי, איך, למה, מי וכמה, ולשאול על מי שעושה.",
    train: [["Where","q","מילת שאלה"],["do","do","do קפץ"],["you","subj","מי"],["live?","v","פועל בבסיס"]],
    hint: ["מילת שאלה, ואחריה do או does, מי שעושה, והפועל בבסיס: Where do you live?","עם he, she, it: does, והפועל בלי s: What does she do?","שאלה עם be (from, tired, a teacher): מילת שאלה ואחריה be: Where are you from?","שאלה על מי שעושה (Who lives here?): בלי do, והפועל עם s"],
    chunks: [
      {e:"Where do you …?", h:"איפה אתה …?", n:"אחריו פועל: Where do you work? לא Where you work?"},
      {e:"What do you do?", h:"במה אתה עובד?", n:"שני do: הראשון קרון, השני ״לעשות״."},
      {e:"What time does … start?", h:"באיזו שעה … מתחיל?", n:"ה־does בא אחרי What time: What time does the movie start?"},
      {e:"How often do you …?", h:"כמה פעמים / באיזו תדירות אתה …?", n:"עונים במספר פעמים: Every day. Twice a week. Never."},
      {e:"How do you say … in English?", h:"איך אומרים … באנגלית?", n:"המשפט הכי שימושי כשחסרה לך מילה באמצע שיחה."},
      {e:"What does … mean?", h:"מה פירוש …? מה … אומר?", n:"שים את המילה שלא הבנת באמצע: What does this word mean?"},
      {e:"How much does it cost?", h:"כמה זה עולה?", n:"אפשר גם קצר יותר: How much is it?"},
      {e:"Who do you … with?", h:"עם מי אתה …?", n:"בעברית ״עם מי״ פותח את השאלה. באנגלית רק Who בהתחלה, ו־with נשאר בסוף: Who do you live with?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "אלה שאלות שמבקשות מידע, ולא רק כן או לא: איפה, מה, מתי, איך, למה, מי, כמה. Where do you live? What does she do? How often do you cook?","התשובה לשאלה כזאת היא אף פעם לא Yes או No, אלא פרט: In Haifa. She's a nurse. Twice a week. לכן מילת השאלה היא החלק הכי חשוב, והיא תמיד המילה הראשונה במשפט."
      ]},
      {h:"איך בונים את זה", p:[
        "§מילת שאלה + do / does + מי + פועל בבסיס + השאר?",
        "זו בדיוק שאלה של כן או לא, עם מילת שאלה לפניה. כל השאר נשאר במקום: Do you live here? ← Where do you live?",
        "עם he, she, it אומרים does, והפועל בלי s: Where does she live? (איפה היא גרה?) What does it mean? (מה זה אומר?)",
        "אם יש be ואין פועל אחר, be קופץ במקום do, כמו ביחידה הראשונה: Where are you from? How old is he?"
      ]},
      {h:"מילות השאלה", p:[
        "where: איפה, וגם לאן (Where does this train go?). what: מה. when: מתי. what time: באיזו שעה. why: למה. how: איך. who: מי. which: איזה, מתוך כמה אפשרויות (Which bus do I take?).",
        "how much: כמה, לכסף ולכמות שלא סופרים (How much does it cost? How much time do we have?). how many: כמה, לדברים שסופרים (How many kids do you have?).",
        "how often: כמה פעמים, באיזו תדירות. how long: כמה זמן. what kind of: איזה סוג."
      ]},
      {h:"What do you do?", p:[
        "השאלה הכי נפוצה בשיחת היכרות: ״במה אתה עובד?״. יש בה שני do: הראשון הוא הקרון שקפץ קדימה, והשני הוא הפועל ״לעשות״.",
        "עונים עם המקצוע או המקום: I'm a teacher. או I work in education. לא עונים I do teacher.",
        "What are you doing? היא שאלה אחרת: ״מה אתה עושה עכשיו?״, ברגע הזה."
      ]},
      {h:"מילת היחס נשארת בסוף", p:[
        "מילת יחס היא מילה קטנה כמו with (עם), for (בשביל), from (מ…), about (על). בעברית השאלה מתחילה בה: ״עם מי״, ״בשביל מה״, ״מאיפה״. באנגלית היא מחכה לסוף: Who do you live with? What is it for? Where are you from? What do you think about?",
        "With who do you live? נשמע כבד וזר. בשאלה רגילה מילת היחס בסוף."
      ]},
      {h:"שאלה על מי שעושה: בלי do", p:[
        "כשהשאלה היא על מי שעושה את הפעולה, מילת השאלה עצמה היא מי שעושה, ולכן אין צורך ב־do: Who lives here? What happens next? Who knows the answer?",
        "הפועל מקבל s, כי who ו־what מתנהגים כמו he: Who lives, What happens.",
        "השוואה: Who do you know here? (את מי אתה מכיר כאן? you הוא מי שעושה) מול Who knows you here? (מי מכיר אותך כאן? who הוא מי שעושה).",
        "Who does live here? נכון רק כשמדגישים (״אז מי כן גר פה?״). בשאלה רגילה: Who lives here?"
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״איפה אתה גר?״ בלי שום מילת עזר, ולכן הראש מתרגם Where you live?. דובר אנגלית יבין, אבל זה נשמע כמו אנגלית של תיירים.",
        "טעות נוספת: What means this word?, בסדר של עברית (״מה אומרת המילה הזאת?״). באנגלית: What does this word mean?"
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "How you say this in English?: השומע יבין, אבל חסר do. אומרים How do you say this in English?",
        "How it works?: שומעים את זה הרבה מישראלים, כי בעברית זה ״איך זה עובד?״. השאלה היא How does it work?",
        "Where does she lives?: ה־s מופיעה פעמיים. אומרים Where does she live?",
        "How much languages: מובן, אבל much עם דברים שסופרים צורם."
      ]}
    ],
    bridges: [
      {h:"איפה אתה גר?", e:"Where do you live?", n:"כמו Do you live here?, עם Where בהתחלה. בלי do המשפט נשמע שבור."},
      {h:"במה אתה עובד?", e:"What do you do?", n:"ה־do הראשון רק מסמן שאלה. השני הוא הפועל ״לעשות״: מה אתה עושה (בחיים)."},
      {h:"מה זה אומר?", e:"What does it mean?", n:"it הוא אחד, ולכן does. mean נשאר בלי s, כי ה־s כבר ב־does."},
      {h:"איך אומרים את זה באנגלית?", e:"How do you say this in English?", n:"בעברית ״אומרים״ בלי מי. באנגלית חייבים מי, ולכן שמים you במובן של ״אנשים, כולם״."},
      {h:"עם מי אתה גר?", e:"Who do you live with?", n:"״עם״ לא פותח את השאלה. with נשאר צמוד לפועל, בסוף."},
      {h:"כמה זה עולה?", e:"How much does it cost?", n:"does, כי it הוא אחד. אותה משמעות כמו How much is it?, רק עם הפועל cost (לעלות)."},
      {h:"לאן הרכבת הזאת נוסעת?", e:"Where does this train go?", n:"לאנגלית אין מילה נפרדת ל״לאן״. Where הוא גם ״איפה״ וגם ״לאן״."}
    ],
    pairs: [
      {a:["Who do you know?","את מי אתה מכיר?"], b:["Who knows you?","מי מכיר אותך?"], w:"ההבדל הוא רק ה־do. יש do? אז you הוא זה שמכיר. אין do? אז who הוא זה שמכיר, ולכן הפועל מקבל s."},
      {a:["What do you do?","במה אתה עובד?"], b:["What are you doing?","מה אתה עושה עכשיו?"], w:"הפועל לבד שואל על משהו קבוע, ולכן זו שאלה על עבודה. be + ing שואל על הרגע הזה."},
      {a:["How much time?","כמה זמן?"], b:["How many hours?","כמה שעות?"], w:"much עם דברים שלא סופרים (time, money, water). many עם דברים שסופרים (hours, kids, languages)."},
      {a:["Where are you from?","מאיפה אתה (במקור)?"], b:["Where do you live?","איפה אתה גר?"], w:"from הוא לא פועל, ולכן צריך are. live הוא פועל, ולכן צריך do. גם המשמעות שונה: מאיפה באת במקור, לעומת איפה הבית שלך היום."}
    ],
    examples: [
      {e:"Where do you live?", h:"איפה אתה גר?", c:"home"},
      {e:"What do you do?", h:"במה אתה עובד?", c:"work", n:"ה־do הראשון הוא רק קרון של שאלה, בלי תרגום. ה־do השני הוא הפועל ״לעשות״. ככה שואלים על מקצוע."},
      {e:"What does she do?", h:"במה היא עובדת?", c:"work"},
      {e:"Where do you work?", h:"איפה אתה עובד?", c:"work"},
      {e:"What time do you start work?", h:"באיזו שעה אתה מתחיל לעבוד?", c:"work"},
      {e:"When does the store open?", h:"מתי החנות נפתחת?", c:"daily"},
      {e:"How do you say this in English?", h:"איך אומרים את זה באנגלית?", c:"learn"},
      {e:"What does this word mean?", h:"מה המילה הזאת אומרת?", c:"learn", n:"this word הוא it, ולכן does. אחריו הפועל בבסיס: mean, לא means."},
      {e:"How often do you go to the gym?", h:"כמה פעמים אתה הולך לחדר כושר?", c:"fun"},
      {e:"Why do you want this job?", h:"למה אתה רוצה את העבודה הזאת?", c:"work"},
      {e:"How much does it cost?", h:"כמה זה עולה?", c:"food"},
      {e:"Where does this train go?", h:"לאן הרכבת הזאת נוסעת?", c:"travel", n:"״לאן״ ו״איפה״ הם אותה מילה באנגלית: Where. הפועל go מבהיר שמדובר בכיוון."},
      {e:"What do you usually eat for breakfast?", h:"מה אתה אוכל בדרך כלל לארוחת בוקר?", c:"food"},
      {e:"How do you get to work?", h:"איך אתה מגיע לעבודה?", c:"travel"},
      {e:"Who do you live with?", h:"עם מי אתה גר?", c:"home", n:"בעברית ״עם מי״ פותח את השאלה. באנגלית רק Who בהתחלה, ו־with נשאר בסוף."},
      {e:"What kind of music do you like?", h:"איזה סוג מוזיקה אתה אוהב?", c:"fun"},
      {e:"How long does it take?", h:"כמה זמן זה לוקח?", c:"daily"},
      {e:"What do you think?", h:"מה אתה חושב?", c:"friends"},
      {e:"Which bus do I take?", h:"באיזה אוטובוס לנסוע?", c:"travel"},
      {e:"Where do your parents live?", h:"איפה ההורים שלך גרים?", c:"home"},
      {e:"What time does the meeting start?", h:"באיזו שעה הישיבה מתחילה?", c:"work"},
      {e:"How do I turn it on?", h:"איך מדליקים את זה?", c:"tech", n:"בעברית שואלים ״איך מדליקים״ בלי לומר מי. באנגלית חייב להיות מי שעושה, ולכן I."},
      {e:"What does your app do?", h:"מה האפליקציה שלך עושה?", c:"tech"},
      {e:"Why does he always come late?", h:"למה הוא תמיד מגיע מאוחר?", c:"work"},
      {e:"How many languages do you speak?", h:"כמה שפות אתה מדבר?", c:"learn", n:"שפות אפשר לספור (אחת, שתיים, שלוש), ולכן How many ולא How much."},
      {e:"When do you have time?", h:"מתי יש לך זמן?", c:"friends"},
      {e:"Where do you usually go on vacation?", h:"לאן אתה נוסע בדרך כלל בחופשה?", c:"travel"},
      {e:"What do you do on the weekend?", h:"מה אתה עושה בסוף השבוע?", c:"fun"},
      {e:"How does it work?", h:"איך זה עובד?", c:"tech"},
      {e:"Who lives here?", h:"מי גר פה?", c:"home", n:"Who הוא כאן מי שעושה את הפעולה, ולכן אין do. מתייחסים אליו כמו ל־he, והפועל מקבל s: lives."},
      {e:"Who knows the answer?", h:"מי יודע את התשובה?", c:"learn", n:"השאלה היא מי יודע. Who הוא מי שעושה, ולכן אין do, והפועל מקבל s: knows."},
      {e:"What happens next?", h:"מה קורה אחר כך?", c:"daily", n:"השאלה היא מה קורה. What הוא מי ש״עושה״, ולכן אין do, והפועל מקבל s: happens."},
      {e:"How do you feel today?", h:"איך אתה מרגיש היום?", c:"feel"},
      {e:"What do you need?", h:"מה אתה צריך?", c:"daily"},
      {e:"Why don't you come with us?", h:"למה שלא תבוא איתנו?", c:"friends", n:"זו לא שאלה של ״למה לא״, אלא הזמנה: ״למה שלא תבוא איתנו?״"},
      /* richer words, the same grammar */
      {e:"How do you handle stress?", h:"איך אתה מתמודד עם לחץ?", c:"feel", r:1},
      {e:"What does this role involve?", h:"מה כולל התפקיד הזה?", c:"work", r:1},
      {e:"Why does the system require a password?", h:"למה המערכת דורשת סיסמה?", c:"tech", r:1},
      {e:"How often does the committee meet?", h:"באיזו תדירות הוועדה נפגשת?", c:"work", r:1},
      {e:"What do investors look for?", h:"מה משקיעים מחפשים?", c:"work", r:1},
      {e:"Where do they store the data?", h:"איפה הם שומרים את הנתונים?", c:"tech", r:1},
      {e:"How does he support his family?", h:"איך הוא מפרנס את המשפחה שלו?", c:"home", r:1},
      {e:"When does the registration close?", h:"מתי ההרשמה נסגרת?", c:"learn", r:1},
      {e:"Which approach do you prefer?", h:"איזו גישה אתה מעדיף?", c:"work", r:1},
      {e:"Why do people resist change?", h:"למה אנשים מתנגדים לשינוי?", c:"feel", r:1},
      {e:"How much does the repair cost?", h:"כמה עולה התיקון?", c:"daily", r:1},
      {e:"What does this expression mean?", h:"מה פירוש הביטוי הזה?", c:"learn", r:1},
      /* weekly fq-2026-12-24a */
      {e:"What time does your flight leave?", h:"באיזו שעה הטיסה שלך יוצאת?", c:"travel", r:1},
      {e:"Why does this app need my location?", h:"למה האפליקציה הזאת צריכה את המיקום שלי?", c:"tech", r:1},
      {e:"How many hours do you sleep?", h:"כמה שעות אתה ישן?", c:"feel", r:1},
      {e:"Where do you buy vegetables?", h:"איפה אתה קונה ירקות?", c:"food", r:1},
      {e:"Who teaches your children English?", h:"מי מלמד את הילדים שלך אנגלית?", c:"learn", r:1, n:"בשאלה ״מי מלמד״ המילה Who היא מי שעושה, ולכן אין do והפועל מקבל s: teaches."},
      {e:"What does your boss think about this plan?", h:"מה הבוס שלך חושב על התוכנית הזאת?", c:"work", r:1},
      {e:"How do you spell your last name?", h:"איך אתה מאיית את שם המשפחה שלך?", c:"daily", r:1},
      {e:"How often do you call your parents?", h:"כל כמה זמן אתה מתקשר להורים שלך?", c:"home", r:1}
    ]
  }
  ],
  traps: [
    {t:"doq", h:"אתה מדבר אנגלית? (שאלה רגילה)", w:"You speak English?", o:["Do you speak English?","You speak English?","Are you speak English?"],
     y:"בשאלה עם פועל רגיל, do קופץ לפני מי שעושה: Do you speak English? בעברית שאלה היא אותו משפט עם מנגינה, ולכן יוצא You speak English?. זה מובן, אבל נשמע כמו הפתעה (״רגע, אתה מדבר אנגלית?״) ולא כמו שאלה רגילה. Are you speak שגוי, כי be לא בא לפני פועל רגיל."},
    {t:"doq", h:"היא עובדת כאן?", w:"Does she works here?", o:["Does she work here?","Does she works here?","Is she work here?"],
     y:"ה־s עוברת ל־does, ולכן הפועל חוזר לבסיס: Does she work? Does she works הוא כמו להוסיף את ה־s פעמיים, טעות שדובר אנגלית מזהה מיד. Is she work שגוי כי be לא בא לפני פועל רגיל."},
    {t:"doq", h:"אתה אוהב קפה?", w:"Are you like coffee?", o:["Do you like coffee?","Are you like coffee?","Do you likes coffee?"],
     y:"like הוא פועל, ולכן do קופץ קדימה: Do you like coffee? מבחן: You like coffee, יש פועל, ולכן do. Are you like coffee נשמע לדובר אנגלית כמו ״אתה דומה לקפה?״, כי like אחרי be פירושו ״כמו״. Do you likes שגוי כי עם you אין s, ובשאלה ה־s ממילא עוברת ל־does."},
    {t:"doq", h:"כן (תשובה לשאלה Do you like it?)", w:"Yes, I like.", o:["Yes, I do.","Yes, I like.","Yes, I am."],
     y:"על שאלה עם do עונים עם do, בלי לחזור על הפועל: Yes, I do. Yes, I like נשמע קטוע, כי like צריך משהו אחריו (Yes, I like it). Yes, I am שגוי, כי השאלה הייתה עם do ולא עם be."},
    {t:"doq", h:"יש לך עט?", w:"Is there to you a pen?", o:["Do you have a pen?","Is there to you a pen?","Does you have a pen?"],
     y:"״יש לך?״ באנגלית היא שאלה עם הפועל have: Do you have a pen? Is there to you הוא תרגום מילה במילה מעברית, ולא קיים באנגלית. Does you שגוי, כי עם you משתמשים ב־Do. does רק ל־he, she, it."},
    {t:"doq", h:"זה כואב?", w:"Do it hurt?", o:["Does it hurt?","Do it hurt?","Does it hurts?"],
     y:"hurt (לכאוב) הוא פועל, ולכן does: Does it hurt? Do לא מתאים ל־it. (Is it hurt? היא שאלה אחרת: ״זה נפגע?״.) Does it hurts שגוי כי ה־s כבר ב־does."},
    {t:"whq", h:"איפה אתה גר?", w:"Where you live?", o:["Where do you live?","Where you live?","Where are you live?"],
     y:"אחרי מילת השאלה בא הקרון, ואז מי שעושה: Where do you live? בעברית ״איפה אתה גר?״ בלי מילת עזר, ולכן יוצא Where you live?. זה מובן, אבל נשמע כמו אנגלית של תיירים. Where are you live שגוי כי be לא בא לפני פועל רגיל."},
    {t:"whq", h:"מה המילה הזאת אומרת?", w:"What means this word?", o:["What does this word mean?","What means this word?","What does this word means?"],
     y:"mean הוא פועל, ולכן does קופץ: What does this word mean? What means this word הוא סדר המילים של העברית (״מה אומרת המילה״), ונשמע זר מאוד. What does this word means שגוי כי ה־s כבר עברה ל־does."},
    {t:"whq", h:"במה אתה עובד?", w:"In what do you work?", o:["What do you do?","In what do you work?","What are you work?"],
     y:"״במה אתה עובד?״ באנגלית היא What do you do?, עם שני do: הקרון והפועל ״לעשות״. In what do you work הוא תרגום מילה במילה ונשמע זר. What are you work שגוי כי be לא בא לפני פועל רגיל. אפשר גם Where do you work? אם שואלים על המקום."},
    {t:"whq", h:"עם מי אתה גר?", w:"With who you live?", o:["Who do you live with?","With who you live?","Who you live with?"],
     y:"באנגלית מילת היחס (with) נשארת בסוף השאלה: Who do you live with? בנוסף חסר הקרון do אחרי מילת השאלה. With who you live הולך לפי הסדר של העברית ונשמע זר, ו־Who you live with חסר do."},
    {t:"whq", h:"מה היא עושה (בעבודה)?", w:"What does she does?", o:["What does she do?","What does she does?","What she does?"],
     y:"ה־s נמצאת ב־does הראשון, הקרון, ולכן הפועל ״לעשות״ חוזר לבסיס: What does she do? What does she does הוא s פעמיים. What she does הוא סדר של משפט רגיל, לא של שאלה (הוא נכון רק בתוך משפט, כמו I know what she does)."},
    {t:"whq", h:"מי גר פה?", w:"Who does live here?", o:["Who lives here?","Who does live here?","Who live here?"],
     y:"כשהשאלה היא על מי שעושה, who עצמו הוא מי שעושה, ולכן אין do: Who lives here? הפועל מקבל s, כי who מתנהג כמו he. Who does live here נכון רק כשמדגישים (״אז מי כן גר פה?״). Who live here חסר את ה־s."},
    {t:"whq", h:"כמה שפות אתה מדבר?", w:"How much languages you speak?", o:["How many languages do you speak?","How much languages do you speak?","How many languages you speak?"],
     y:"שפות סופרים, ולכן how many. how much הוא לדברים שלא סופרים, כמו כסף, זמן ומים. בנוסף, אחרי How many languages בא הקרון do: How many languages do you speak? בשלישית חסר do."},
    {t:"whq", h:"באיזו שעה החנות נפתחת?", w:"In which hour the store opens?", o:["What time does the store open?","In which hour the store opens?","What time the store opens?"],
     y:"״באיזו שעה״ באנגלית: What time, בלי in. אחריו בא does (כי the store הוא it), והפועל בבסיס: What time does the store open? In which hour הוא תרגום מילה במילה. What time the store opens חסר את הקרון does."}
  ],
  choose: [
    {t:"doq", s:"___ you like spicy food?", o:["Do","Are","Does"], y:"התשובה: Do. like הוא פועל, ולכן do קופץ קדימה. Are לא בא עם פועל רגיל, ו־Does מתאים ל־he, she, it ולא ל־you."},
    {t:"doq", s:"___ your brother live in Haifa?", o:["Does","Do","Is"], y:"התשובה: Does. your brother הוא he, ועם he משתמשים ב־Does. Do מתאים ל־I, you, we, they, ו־Is לא בא עם פועל רגיל כמו live."},
    {t:"doq", s:"Does she ___ Hebrew?", o:["speak","speaks","speaking"], y:"התשובה: speak. אחרי does הפועל חוזר לבסיס, כי ה־s כבר ב־does. speaks זה s פעמיים, ו־speaking לא בא אחרי does."},
    {t:"doq", s:"___ you tired?", o:["Are","Do","Does"], y:"התשובה: Are. tired הוא תיאור ולא פועל, ולכן be קופץ קדימה: Are you tired? Do ו־Does באים רק כשיש פועל רגיל."},
    {t:"doq", s:"Do you like it? Yes, I ___.", o:["do","like","am"], y:"התשובה: do. על שאלה עם do עונים עם do: Yes, I do. like לבד נשמע קטוע, ו־am שייך לשאלות עם be."},
    {t:"doq", s:"Does he have kids? No, he ___.", o:["doesn't","don't","isn't"], y:"התשובה: doesn't. השאלה עם does, ולכן התשובה עם doesn't. don't מתאים ל־I, you, we, they, ו־isn't לשאלות עם be."},
    {t:"doq", s:"___ they have a car?", o:["Do","Does","Are"], y:"התשובה: Do. have הוא פועל, ו־they עם Do: Do they have a car? (יש להם רכב?). Does רק ל־he, she, it, ו־Are לא בא לפני הפועל have."},
    {t:"whq", s:"Where ___ you live?", o:["do","are","does"], y:"התשובה: do. live הוא פועל, ולכן אחרי Where בא do. are לא בא לפני פועל רגיל, ו־does מתאים ל־he, she, it."},
    {t:"whq", s:"What ___ she do?", o:["does","do","is"], y:"התשובה: does. she עם does, ואחריו הפועל do בבסיס: What does she do? (במה היא עובדת). is לא בא לפני פועל רגיל."},
    {t:"whq", s:"What does this word ___?", o:["mean","means","meaning"], y:"התשובה: mean. אחרי does הפועל בבסיס. means אחרי does זה s פעמיים, ו־meaning לא בא אחרי does."},
    {t:"whq", s:"How ___ does it cost?", o:["much","many","often"], y:"התשובה: much. כסף לא סופרים, ולכן how much. how many לדברים שסופרים, ו־how often שואל כמה פעמים."},
    {t:"whq", s:"How ___ kids do you have?", o:["many","much","long"], y:"התשובה: many. ילדים סופרים, ולכן how many. how much לדברים שלא סופרים, ו־how long שואל כמה זמן."},
    {t:"whq", s:"Who ___ here?", o:["lives","does lives","live"], y:"התשובה: lives. who הוא מי שעושה, ולכן אין do, והפועל מקבל s כמו עם he. does lives זה s פעמיים, ו־live חסר את ה־s."},
    {t:"whq", s:"___ time does the class start?", o:["What","Which","When"], y:"התשובה: What. ״באיזו שעה״ באנגלית: What time. When time ו־Which time לא אומרים. אפשר גם When does the class start?, בלי time."},
    {t:"whq", s:"Where ___ you from?", o:["are","do","does"], y:"התשובה: are. מאיפה אתה: אין פועל, ולכן be: Where are you from? do ו־does באים רק עם פועל רגיל."},
    {t:"whq", s:"How often ___ you go to the gym?", o:["do","are","does"], y:"התשובה: do. go הוא פועל, ו־you עם do. are לא בא לפני פועל רגיל, ו־does מתאים ל־he, she, it."}
  ],
  meaning: [
    {t:"doq", e:"Do you mind if I sit here?", o:["מפריע לך אם אשב כאן?","אתה זוכר אם ישבתי כאן?","אתה רוצה לשבת כאן?"], y:"Do you mind if…? פירושו ״מפריע לך אם…?״, שאלה מנומסת. התשובה המסכימה היא No, not at all, כלומר ״לא מפריע לי בכלל״. ״אתה רוצה לשבת?״ היה Do you want to sit here?"},
    {t:"doq", e:"Do you have a minute?", o:["יש לך רגע?","יש לך שעון?","אתה צריך דקה?"], y:"Do you have a minute? היא דרך נפוצה לשאול אם יש למישהו זמן לדבר. ״אתה צריך דקה?״ היה Do you need a minute? ״יש לך שעון?״ הוא Do you have a watch?, כי minute פירושו ״דקה״."},
    {t:"doq", e:"Do you like coffee?", o:["אתה אוהב קפה (באופן כללי)?","אתה רוצה קפה עכשיו?","שתית קפה?"], y:"Do you like שואל על טעם, באופן כללי. כדי להציע קפה עכשיו אומרים Would you like some coffee? ו״שתית קפה?״ הוא בעבר: Did you drink coffee?"},
    {t:"doq", e:"Does it hurt?", o:["זה כואב?","זה נפגע?","זה חם?"], y:"hurt כפועל פירושו ״לכאוב״, ולכן Does it hurt? = זה כואב? שואלים את זה אצל רופא או אחרי מכה. ״זה נפגע?״ היה Is it hurt? עם be."},
    {t:"whq", e:"What do you do?", o:["במה אתה עובד?","מה אתה עושה עכשיו?","מה עשית?"], y:"What do you do? שואלת על משהו קבוע, ולכן היא השאלה על המקצוע. ״מה אתה עושה עכשיו?״ הוא What are you doing? ו״מה עשית?״ הוא What did you do?"},
    {t:"whq", e:"What are you doing?", o:["מה אתה עושה עכשיו, ברגע זה?","במה אתה עובד?","מה תעשה?"], y:"be + ing מתאר מה שקורה עכשיו, ולכן What are you doing? = מה אתה עושה ברגע זה. ״במה אתה עובד?״ הוא What do you do? ו״מה תעשה?״ הוא What will you do?"},
    {t:"whq", e:"How often do you cook?", o:["באיזו תדירות אתה מבשל?","כמה זמן אתה מבשל?","איך אתה מבשל?"], y:"how often שואל כמה פעמים, באיזו תדירות, ועונים למשל twice a week או every day. ״כמה זמן?״ הוא how long, ו״איך?״ הוא how לבד."},
    {t:"whq", e:"How long does it take?", o:["כמה זמן זה לוקח?","כמה זה עולה?","כמה זה ארוך?"], y:"how long עם take שואל על משך: כמה זמן זה לוקח. ״כמה זה עולה?״ הוא How much does it cost? ו״כמה זה ארוך?״ (באורך) הוא How long is it?"},
    {t:"whq", e:"Who knows you here?", o:["מי מכיר אותך פה?","את מי אתה מכיר פה?","מי אתה פה?"], y:"אין כאן do, ולכן who הוא מי שעושה: מי מכיר אותך. ״את מי אתה מכיר?״ הוא Who do you know here? עם do."}
  ],
  scene: {
    who: "Tom · new colleague",
    intro: "הפעם אתה זה ששואל. טום, הקולגה החדש, מספר על עצמו, והרמז אומר לך מה לשאול אותו. אין ציון.",
    after: "שים לב לסדר בשאלות לדוגמה: מילת שאלה, ואחריה do או does ומי שעושה. עם be (from, a teacher) הקרון הוא be. ובשאלה על מי שעושה, בלי do.",
    q: [
      {e:"Hi, I'm Tom. I'm the new developer.", h:"שאל את טום מאיפה הוא.", m:"Nice to meet you, Tom. Where are you from?"},
      {e:"I'm from Boston, but I live in Tel Aviv now.", h:"שאל איפה בתל אביב הוא גר.", m:"Where do you live in Tel Aviv?"},
      {e:"Near the beach. I love it there.", h:"שאל אם הוא מדבר עברית.", m:"Do you speak Hebrew?"},
      {e:"A little. My wife is Israeli.", h:"שאל במה אשתו עובדת.", m:"What does she do?"},
      {e:"She's a doctor. She works at Ichilov.", h:"שאל אם היא עובדת הרבה שעות.", m:"Does she work long hours?"},
      {e:"Yes, she does! And what about you? Ask me anything about the team.", h:"שאל מי עוד עובד בצוות שלו.", m:"Who else works on your team?"}
    ]
  }
});
