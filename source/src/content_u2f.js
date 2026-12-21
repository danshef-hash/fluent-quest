/* World 2, unit 6: rules and advice. have to / has to / had to, must, don't have to vs mustn't / can't; should, shouldn't, Should I…?, had better, Why don't you…? */
window.UNITS.push({
  id: "u2f", world: 2, order: 9,
  chapter: "עולם 2 · התמקמות",
  title: "חובות ועצות",
  story: "השבוע הראשון שלך בעבודה חדשה. סאם, עובד ותיק, מסביר לך מה חייבים לעשות, מה לא חייבים, מה אסור, ונותן עצות. בסוף היחידה תשאל ״אני חייב…?״ ו״כדאי ש…?״, ותיתן עצה בעצמך, בלי להתבלבל בין ״לא חייב״ לבין ״אסור״.",
  goals: [
    "להגיד מה חייבים: I have to work on Sunday. She has to wake up early.",
    "להגיד מה לא חייבים ומה אסור: You don't have to pay. You can't smoke here.",
    "לשאול אם זו חובה: Do I have to bring anything?",
    "לתת עצה ולבקש עצה: You should rest. Should I call him? What should I do?",
    "להזהיר: You'd better hurry."
  ],
  coach: "World 2 (A2), unit 'Rules and advice': have to / has to + base verb for obligation (external rules, schedules), questions and negatives with do (Do I have to…? She doesn't have to…), had to for the past (must has no past), will have to; must + base verb for strong personal obligation, signs and written rules, and for confident conclusions (You must be tired); don't have to (not necessary) vs mustn't / can't (not allowed); should / shouldn't + base verb for advice, Should I…? and What should I…? for asking advice, I think you should… / I don't think you should…, Maybe you should…, Why don't you…? for suggestions, had better ('d better) + base verb for warnings, 'd better not. Typical Hebrew-speaker errors: 'I must to go', 'She have to', 'I have to going', 'Do I must…?', 'I don't must', mustn't used for 'not necessary', 'I musted', 'You should to rest', 'He shoulds', 'Do I should…?', 'What I should do?', 'You better to hurry'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "must",
    name: "חובה: have to, must",
    tag: "I have to… / You must… / You don't have to…",
    goal: "להגיד מה חייבים, מה לא חייבים, ומה אסור.",
    train: [["I","subj","מי"],["have to","have","חובה"],["work","v","פועל בבסיס"],["on Sunday","time","מתי"]],
    hint: ["חובה מבחוץ (כלל, בוס, לוח זמנים)? have to + פועל בבסיס (has to עם he, she, it)","חובה חזקה, הרגשה אישית, או שלט והוראות? must + פועל בבסיס, בלי to","לא חייבים, אין צורך (אבל מותר)? don't have to","אסור? mustn't, ובדיבור can't. בעבר: had to (ל־must אין עבר)"],
    dis: ["to","must","has","don't"],
    chunks: [
      {e:"I have to …", h:"אני חייב ל…", n:"הדרך הכי נפוצה לומר ״אני חייב״. I have to go."},
      {e:"She has to …", h:"היא חייבת ל…", n:"has ולא have, אבל הפועל אחריו בלי s."},
      {e:"Do I have to …?", h:"אני חייב ל…?", n:"have to מתנהג כמו פועל רגיל, ולכן השאלה נפתחת ב־Do: Do I have to wait?"},
      {e:"You don't have to …", h:"אתה לא חייב ל… (אין צורך)", n:"״אתה לא חייב״: אין צורך, אבל מותר. ״אסור״ הוא You mustn't או You can't."},
      {e:"You mustn't …", h:"אסור לך ל…", n:"חזק ורשמי. בדיבור אומרים יותר You can't."},
      {e:"I had to …", h:"הייתי חייב ל…", n:"ל־must אין צורת עבר משלו, ולכן ״הייתי חייב״ הוא תמיד I had to: I had to leave."},
      {e:"You can't … here.", h:"אסור … פה.", n:"מה שכתוב בשלט No parking, אומרים בפה You can't park here."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "חובה: משהו שאין ברירה אלא לעשות. I have to work on Sunday (אני חייב לעבוד ביום ראשון). You must wear a seatbelt (חובה לחגור).","בעברית ״חייב״ ו״צריך״ מתחלפים בחופשיות. באנגלית have to הוא הצורה הרגילה בשיחה, לכל חובה שבאה מבחוץ: עבודה, חוק, שעה. must חזק ורשמי יותר, ותמצא אותו בשלטים ובהוראות. כשאתה בספק, have to כמעט תמיד מתאים."
      ]},
      {h:"איך בונים את זה", p:[
        "§I / you / we / they + have to + פועל בבסיס",
        "§he / she / it + has to + פועל בבסיס",
        "§מי + must + פועל בבסיס",
        "have to מתנהג כמו פועל רגיל: שאלה עם do (Do I have to…? Does she have to…?) ושלילה עם don't (I don't have to…).",
        "must מתנהג כמו can: אין לפניו do, אין לו s עם he ו־she, ואין אחריו to. למשל: She must go (היא חייבת ללכת).",
        "איך זה נשמע: have to נשמע ״הֶפטֶה״, ו־has to נשמע ״הֶסטֶה״. בדיבור מהיר לא שומעים את ה־v."
      ]},
      {h:"have to או must?", p:[
        "have to: חובה שבאה מבחוץ: כלל, בוס, לוח זמנים, מצב. זו הצורה הכי נפוצה בדיבור: I have to leave at seven.",
        "must: חובה חזקה שאתה מרגיש בעצמך (I must call my mom), ובשלטים, בהוראות ובחוקים כתובים (Passengers must show their tickets).",
        "בשיחה רגילה must נשמע לפעמים תקיף. You must try this cake! מתאים כשממליצים בהתלהבות לחבר. כשמבקשים משהו מעמית, עדיף Can you…? או Could you…?"
      ]},
      {h:"don't have to מול mustn't", p:[
        "בחיוב must ו־have to כמעט זהים. בשלילה הם כמעט הפוכים, וזה ההבדל החשוב ביותר ביחידה.",
        "You don't have to come = אתה לא חייב לבוא. אין צורך, אבל אם תרצה, מותר.",
        "You mustn't come הוא ״אסור לך לבוא״. זה איסור, ולא ויתור.",
        "בדיבור אומרים הרבה can't במקום mustn't: You can't park here (אסור לחנות פה)."
      ]},
      {h:"עבר ועתיד", p:[
        "ל־must אין צורת עבר, ולכן בעבר תמיד had to: I had to work yesterday. ואחריו בסיס (had to work, לא had to worked).",
        "בעבר, שאלה: Did you have to wait? (היית צריך לחכות?) שלילה: I didn't have to pay (לא הייתי צריך לשלם).",
        "בעתיד אומרים will have to: You'll have to wait (תצטרך לחכות)."
      ]},
      {h:"must כמסקנה: ״בטח״", p:[
        "must be + תיאור הוא לרוב ניחוש בטוח, לא חובה: You must be tired (אתה בטח עייף). She must be at home (היא בטח בבית).",
        "מבינים לפי ההקשר: אף אחד לא מחייב אותך להיות עייף."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״חייב ללכת״ עם ל׳, ולכן יוצא must to go. אחרי must אין to: I must go. אחרי have ה־to דווקא חובה: I have to go.",
        "״לא חייב״ מתורגם ל־don't must או ל־mustn't, ו־mustn't פירושו בעצם ״אסור״. זו טעות שמשנה את המשמעות לגמרי.",
        "בשאלה יוצא Do I must go?, או Must I go? שנשמע ישן ורשמי. הדרך הרגילה היא Do I have to go?",
        "ובעברית ״צריך״ מתאים גם לדבר וגם לפעולה: ״אני צריך עזרה״, ״אני צריך ללכת״. באנגלית לפני דבר בא רק need: I need help. לפני פעולה אפשר I have to go, או I need to go."
      ]}
    ],
    bridges: [
      {h:"אני חייב ללכת", e:"I have to go.", n:"״חייב״ הוא have, וה־ל׳ של ״ללכת״ היא to. אחריהם הפועל כמו במילון: go."},
      {h:"היא חייבת לעבוד מחר", e:"She has to work tomorrow.", n:"עם she אומרים has to. work נשאר בלי s, כי ה־s כבר ב־has."},
      {h:"אתה לא חייב לשלם", e:"You don't have to pay.", n:"״לא חייב״: אין צורך, אבל מותר. don't have to, ולא mustn't, שפירושו ״אסור״."},
      {h:"אסור לעשן פה", e:"You can't smoke here.", n:"״אסור״ בדיבור הוא can't: אי אפשר, לא מרשים. mustn't נכון גם הוא, אבל נשמע רשמי."},
      {h:"הייתי חייב לחכות", e:"I had to wait.", n:"ל־must אין עבר, ולכן תמיד had to. אחריו wait ולא waited."},
      {h:"אני חייב להביא משהו?", e:"Do I have to bring anything?", n:"have to מתנהג כמו פועל רגיל, ולכן Do בהתחלה. בשאלה anything ולא something."}
    ],
    pairs: [
      {a:["You don't have to come.","אתה לא חייב לבוא (אבל מותר)."], b:["You mustn't come.","אסור לך לבוא."], w:"חשוב מאוד: don't have to משאיר לך בחירה. mustn't לא משאיר. אם תחליף ביניהם, תאסור על מישהו במקום לפטור אותו."},
      {a:["I have to work.","אני חייב לעבוד (הבוס, לוח הזמנים)."], b:["I must call my mom.","אני חייב להתקשר לאימא (אני מרגיש שצריך)."], w:"have to: מישהו או משהו מחייב אותי, כמו הבוס או השעון. must: אני עצמי מרגיש שצריך. אם אתה לא בטוח, have to תמיד מתאים."},
      {a:["I have to go.","אני חייב ללכת."], b:["I had to go.","הייתי חייב ללכת."], w:"had to הוא העבר של שניהם, גם של have to וגם של must. אחריו הפועל כמו במילון."},
      {a:["You must wear a helmet.","חובה לחבוש קסדה."], b:["You must be tired.","אתה בטח עייף."], w:"אחרי must פעולה (wear) היא בדרך כלל חובה. אחרי must המילה be עם תיאור (be tired) היא בדרך כלל ניחוש: ״אתה בטח…״."}
    ],
    examples: [
      {e:"I have to work on Sunday.", h:"אני חייב לעבוד ביום ראשון.", c:"work"},
      {e:"She has to wake up early tomorrow.", h:"היא חייבת לקום מוקדם מחר.", c:"daily"},
      {e:"Do I have to bring anything?", h:"אני חייב להביא משהו?", c:"friends"},
      {e:"You don't have to pay now.", h:"אתה לא חייב לשלם עכשיו.", c:"fun"},
      {e:"We had to wait two hours.", h:"היינו חייבים לחכות שעתיים.", c:"travel"},
      {e:"You must wear a seatbelt.", h:"חובה לחגור חגורת בטיחות.", c:"travel"},
      {e:"You can't smoke here.", h:"אסור לעשן פה.", c:"daily"},
      {e:"I must call my mom tonight.", h:"אני חייב להתקשר לאימא שלי הערב.", c:"home"},
      {e:"Does he have to work late?", h:"הוא חייב לעבוד עד מאוחר?", c:"work"},
      {e:"You mustn't touch that.", h:"אסור לך לגעת בזה.", c:"home"},
      {e:"I don't have to go to work today.", h:"אני לא חייב ללכת לעבודה היום.", c:"work"},
      {e:"Students must register by Friday.", h:"סטודנטים חייבים להירשם עד יום שישי.", c:"learn"},
      {e:"Did you have to show your passport?", h:"היית חייב להראות דרכון?", c:"travel"},
      {e:"You'll have to wait a few minutes.", h:"תצטרך לחכות כמה דקות.", c:"daily"},
      {e:"I have to finish this report today.", h:"אני חייב לסיים את הדוח הזה היום.", c:"work"},
      {e:"You must be tired after the flight.", h:"אתה בטח עייף אחרי הטיסה.", c:"travel", n:"must הוא כאן לא ״חייב״ אלא מסקנה: ״אתה בטח עייף״. מסיקים את זה מהטיסה."},
      {e:"We don't have to decide now.", h:"אנחנו לא חייבים להחליט עכשיו.", c:"work"},
      {e:"The kids have to go to bed at eight.", h:"הילדים חייבים ללכת לישון בשמונה.", c:"home"},
      {e:"You have to try this cake.", h:"אתה חייב לטעום את העוגה הזאת.", c:"food", n:"have to הוא כאן לא חובה אלא המלצה נלהבת: ״אתה חייב לטעום״, כמו בעברית."},
      {e:"I had to change my password.", h:"הייתי חייב להחליף סיסמה.", c:"tech"},
      {e:"Do we have to book a table?", h:"אנחנו חייבים להזמין שולחן?", c:"food"},
      {e:"You mustn't share your password.", h:"אסור לשתף את הסיסמה שלך.", c:"tech"},
      {e:"She doesn't have to wear a uniform.", h:"היא לא חייבת ללבוש מדים.", c:"work"},
      {e:"I have to study for the test.", h:"אני חייב ללמוד למבחן.", c:"learn"},
      {e:"You can't use your phone during the exam.", h:"אסור להשתמש בטלפון בזמן המבחן.", c:"learn"},
      {e:"We have to leave at seven.", h:"אנחנו חייבים לצאת בשבע.", c:"travel"},
      {e:"I must remember to buy milk.", h:"אני חייב לזכור לקנות חלב.", c:"food"},
      {e:"He had to take a taxi.", h:"הוא היה חייב לקחת מונית.", c:"travel"},
      {e:"You don't have to say sorry.", h:"אתה לא חייב להתנצל.", c:"feel"},
      {e:"I have to tell you something.", h:"אני חייב לספר לך משהו.", c:"friends"},
      {e:"The app has to update first.", h:"האפליקציה חייבת להתעדכן קודם.", c:"tech"},
      /* richer words, the same grammar */
      {e:"You have to submit the form by Thursday.", h:"אתה חייב להגיש את הטופס עד יום חמישי.", c:"work", r:1},
      {e:"Employees mustn't share their passwords.", h:"אסור לעובדים לשתף סיסמאות.", c:"tech", r:1},
      {e:"Do we have to attend the ceremony?", h:"אנחנו חייבים להשתתף בטקס?", c:"work", r:1},
      {e:"You don't have to justify your decision.", h:"אתה לא חייב להצדיק את ההחלטה שלך.", c:"feel", r:1},
      {e:"Drivers must obey the speed limit.", h:"נהגים חייבים לציית למהירות המותרת.", c:"travel", r:1},
      {e:"She has to meet strict deadlines.", h:"היא חייבת לעמוד בלוחות זמנים קשוחים.", c:"work", r:1},
      {e:"We had to cancel the conference.", h:"נאלצנו לבטל את הכנס.", c:"work", r:1, n:"״נאלצנו״ הוא העבר של have to: had to. למילה must אין עבר כזה."},
      {e:"You mustn't reveal confidential information.", h:"אסור לך לחשוף מידע סודי.", c:"work", r:1},
      {e:"He doesn't have to apologize.", h:"הוא לא חייב להתנצל.", c:"friends", r:1},
      {e:"Visitors must register at the entrance.", h:"מבקרים חייבים להירשם בכניסה.", c:"travel", r:1},
      {e:"We have to adapt to new technology.", h:"אנחנו חייבים להסתגל לטכנולוגיה חדשה.", c:"tech", r:1},
      {e:"Parents don't have to be perfect.", h:"הורים לא חייבים להיות מושלמים.", c:"home", r:1}
    ]
  },
  {
    id: "shd",
    name: "עצה: should, had better",
    tag: "You should… / You shouldn't… / Should I…?",
    goal: "לתת עצה, לבקש עצה, ולהזהיר, בעדינות או בתקיפות.",
    train: [["You","subj","מי"],["should","have","עצה"],["see","v","פועל בבסיס"],["a doctor","rest","השאר"]],
    hint: ["עצה או המלצה? should + פועל בבסיס, בלי to (You should rest)","עצה שלילית: shouldn't. בעדינות: I don't think you should…","מבקשים עצה? Should I…? (should קופץ, בלי do)","אזהרה, ״כדאי לך, אחרת…״? You'd better + בסיס (had better, לא would)"],
    dis: ["to","must","do","would"],
    chunks: [
      {e:"You should …", h:"כדאי לך ל…", n:"אחריו הפועל בלי to: You should rest."},
      {e:"You shouldn't …", h:"לא כדאי לך ל…", n:"עצה לא לעשות: You shouldn't worry."},
      {e:"Should I …?", h:"כדאי שאני …?", n:"מבקש עצה. התשובה: Yes, I think so, או Maybe not."},
      {e:"I think you should …", h:"אני חושב שכדאי לך …", n:"עדין יותר מ־You should לבד, כי זו רק דעה."},
      {e:"I don't think you should …", h:"אני לא חושב שכדאי לך …", n:"הדרך הטבעית לומר ״לא כדאי לך״. השלילה עוברת ל־think, וזה נשמע רך יותר מ־You shouldn't."},
      {e:"You'd better …", h:"כדאי לך (אחרת תהיה בעיה)", n:"עם אזהרה. לא מתאים למישהו שמעליך בעבודה."},
      {e:"Maybe you should …", h:"אולי כדאי לך …", n:"Maybe בתחילת המשפט הופך את העצה להצעה, ולכן היא נשמעת פחות כמו הוראה."},
      {e:"Why don't you …?", h:"למה שלא …?", n:"זו הצעה ידידותית (״אולי ת…?״), ולא שאלה אמיתית של ״למה לא״. אחריה הפועל בבסיס."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "should = עצה, המלצה, מה נכון או חכם לעשות: You should see a doctor. You shouldn't work so much.",
        "זו עצה ולא חובה. מי ששומע You should rest (כדאי לך לנוח) מחליט בעצמו."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + should + פועל בבסיס",
        "§מי + shouldn't + פועל בבסיס",
        "§Should + מי + פועל בבסיס?",
        "should אותו דבר לכולם (he should, לא he shoulds), ואחריו הפועל בבסיס, בלי to ובלי s.",
        "איך זה נשמע: ב־should לא שומעים את ה־l. אומרים ״שוּד״, וב־shouldn't ״שוּדנט״."
      ]},
      {h:"לבקש עצה", p:[
        "should קופץ לפני מי שעושה, בלי do: Should I call him? Should we wait?",
        "אפשר להוסיף מילת שאלה לפני should: What should I do? (מה כדאי לי לעשות?) Where should we go? (לאן כדאי לנו ללכת?) Which one should I buy? (איזה כדאי לי לקנות?)"
      ]},
      {h:"לרכך עצה", p:[
        "כדי לרכך עצה, פותחים ב־I think you should… (אני חושב שכדאי לך…), או Maybe you should… (אולי כדאי לך…). רך עוד יותר: You could… (אתה יכול…), שרק מציע אפשרות.",
        "בשלילה אומרים I don't think you should… השלילה עוברת ל־think. I think you shouldn't… מובן, אבל פחות טבעי.",
        "Why don't you…? היא הצעה ידידותית: Why don't you ask her? (למה שלא תשאל אותה?)."
      ]},
      {h:"had better: אזהרה", p:[
        "You'd better hurry = כדאי לך למהר, אחרת תאחר. חזק יותר מ־should, ויש בו אזהרה.",
        "'d כאן הוא קיצור של had, לא של would. בשלילה: You'd better not be late. אחריו בסיס, בלי to.",
        "בדיבור מהיר שומעים You better hurry, אבל כשמדברים או כותבים בצורה מסודרת ה־'d נשאר."
      ]},
      {h:"should, have to, must", p:[
        "should: עצה. אפשר לא לעשות: You should wear a jacket (כדאי, קר).",
        "have to ו־must: חובה, אין ברירה: You must wear a helmet (חובה).","כדי לבחור, שאל מה קורה אם לא עושים. לא קורה כלום, רק פחות טוב? should. יש עונש, סכנה או בעיה אמיתית? have to או must. מורה אומר You should practice (כדאי לך לתרגל), ושוטר אומר You must stop (אתה חייב לעצור)."
      ]},
      {h:"הצצה קדימה: should have", p:[
        "You should have called = היית צריך להתקשר (ולא התקשרת). זה ביקורת או חרטה על העבר, ותלמד אותו לעומק בעולם 4.","בינתיים מספיק לזהות: אם שמעת should have ואחריו פועל, מדברים על משהו שכבר קרה ואי אפשר לשנות. I should have slept more (הייתי צריך לישון יותר). בדיבור זה נשמע כמעט כמו ״שוּדֶב״, מילה אחת."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״כדאי לך לנוח״ בעברית עם ל׳, ולכן יוצא You should to rest. אחרי should אין to: You should rest.",
        "בשאלה בעברית הסדר לא משתנה (״מה אני צריך לעשות?״), ולכן יוצא What I should do?",
        "״אתה צריך ל…״ מתורגם הרבה ל־you need to, שנשמע כמו חובה. לעצה עדיף you should."
      ]}
    ],
    bridges: [
      {h:"כדאי לך לנוח", e:"You should rest.", n:"״כדאי לך״ הוא you should. ה־ל׳ של ״לנוח״ לא מתורגמת: rest בלי to."},
      {h:"לא כדאי לך לאכול את זה", e:"You shouldn't eat that.", n:"״לא כדאי״ הוא shouldn't. אחריו הפועל כמו במילון."},
      {h:"כדאי שאתקשר אליו?", e:"Should I call him?", n:"should עובר לפני I, בלי do. כך מבקשים עצה."},
      {h:"מה כדאי לי לעשות?", e:"What should I do?", n:"What בהתחלה, אחריו should, ואז I. בעברית הסדר לא משתנה, ולכן קל לטעות."},
      {h:"כדאי לך למהר", e:"You'd better hurry.", n:"You'd better הוא ״כדאי לך, אחרת…״: יש כאן אזהרה. ה־'d הוא had, ואחריו הפועל בלי to."},
      {h:"אני לא חושב שכדאי לך ללכת", e:"I don't think you should go.", n:"ה״לא״ עובר ל־think, ו־should נשאר חיובי. כך זה נשמע עדין יותר."}
    ],
    pairs: [
      {a:["You should wear a jacket.","כדאי לך ללבוש מעיל."], b:["You must wear a helmet.","חובה לחבוש קסדה."], w:"should היא המלצה, והשומע מחליט. must היא חובה, למשל בחוק, ואין מה להחליט."},
      {a:["You should leave now.","כדאי לך לצאת עכשיו."], b:["You'd better leave now.","כדאי לך לצאת עכשיו, אחרת תפספס."], w:"should: לדעתי זה רעיון טוב. had better: אם לא תעשה את זה, משהו רע יקרה. אל תגיד אותו לבוס, כי זה נשמע כמעט כמו איום."},
      {a:["I don't think you should go.","אני לא חושב שכדאי לך ללכת."], b:["I think you shouldn't go.","אני חושב שלא כדאי לך ללכת."], w:"שתיהן מובנות. באנגלית מעדיפים לומר קודם I don't think, וכך הביקורת נשמעת רכה יותר."},
      {a:["Should I call him?","כדאי שאתקשר אליו?"], b:["Do I have to call him?","אני חייב להתקשר אליו?"], w:"Should I שואל מה דעתך: האם זה רעיון טוב להתקשר? התשובה היא עצה. Do I have to שואל אם יש לי ברירה: האם אני חייב? התשובה היא כן או לא, והיא תלויה בכלל או בבוס, ולא בדעה."}
    ],
    examples: [
      {e:"You should see a doctor.", h:"כדאי לך ללכת לרופא.", c:"feel"},
      {e:"You shouldn't work so much.", h:"לא כדאי לך לעבוד כל כך הרבה.", c:"work"},
      {e:"Should I call him?", h:"כדאי שאתקשר אליו?", c:"friends"},
      {e:"What should I do?", h:"מה כדאי לי לעשות?", c:"feel"},
      {e:"You'd better hurry.", h:"כדאי לך למהר.", c:"daily", n:"You'd better הוא הקיצור של You had better. הוא חזק יותר מ־should ורומז: אחרת יקרה משהו לא טוב."},
      {e:"I think you should take the job.", h:"אני חושב שכדאי לך לקחת את העבודה.", c:"work"},
      {e:"I don't think you should buy it.", h:"אני לא חושב שכדאי לך לקנות את זה.", c:"fun"},
      {e:"Maybe you should talk to her.", h:"אולי כדאי לך לדבר איתה.", c:"friends"},
      {e:"Why don't you try the soup?", h:"למה שלא תטעם את המרק?", c:"food", n:"זו לא שאלה של ״למה לא״, אלא הצעה ידידותית: ״אולי תטעם את המרק?״"},
      {e:"You should drink more water.", h:"כדאי לך לשתות יותר מים.", c:"feel"},
      {e:"We should leave early.", h:"כדאי שנצא מוקדם.", c:"travel"},
      {e:"You'd better not be late.", h:"כדאי לך לא לאחר.", c:"work"},
      {e:"Where should we go for dinner?", h:"לאן כדאי שנלך לארוחת ערב?", c:"food"},
      {e:"You should visit Jerusalem.", h:"כדאי לך לבקר בירושלים.", c:"travel"},
      {e:"Should I bring something?", h:"כדאי שאביא משהו?", c:"friends"},
      {e:"You shouldn't eat so late.", h:"לא כדאי לך לאכול כל כך מאוחר.", c:"food"},
      {e:"He should study more.", h:"כדאי לו ללמוד יותר.", c:"learn"},
      {e:"You should update the app.", h:"כדאי לך לעדכן את האפליקציה.", c:"tech"},
      {e:"We'd better take an umbrella.", h:"כדאי שניקח מטרייה.", c:"daily"},
      {e:"You should practice every day.", h:"כדאי לך לתרגל כל יום.", c:"learn"},
      {e:"What time should I come?", h:"באיזו שעה כדאי שאבוא?", c:"work"},
      {e:"You shouldn't worry so much.", h:"לא כדאי לך לדאוג כל כך.", c:"feel"},
      {e:"Should we book the tickets now?", h:"כדאי שנזמין את הכרטיסים עכשיו?", c:"travel"},
      {e:"You should save your files.", h:"כדאי לך לשמור את הקבצים.", c:"tech"},
      {e:"Which one should I buy?", h:"איזה מהם כדאי לי לקנות?", c:"tech"},
      {e:"I'd better go now.", h:"כדאי שאלך עכשיו.", c:"friends"},
      {e:"You should get some rest.", h:"כדאי לך לנוח קצת.", c:"feel"},
      {e:"Kids shouldn't watch TV all day.", h:"לא כדאי שילדים יצפו בטלוויזיה כל היום.", c:"home"},
      {e:"You should ask your teacher.", h:"כדאי לך לשאול את המורה.", c:"learn"},
      {e:"Maybe we should start again.", h:"אולי כדאי שנתחיל מחדש.", c:"work"},
      {e:"You'd better check the address.", h:"כדאי לך לבדוק את הכתובת.", c:"travel"},
      {e:"Should I take a jacket?", h:"כדאי שאקח מעיל?", c:"daily"},
      /* richer words, the same grammar */
      {e:"You should negotiate before you sign.", h:"כדאי לך לנהל משא ומתן לפני שאתה חותם.", c:"work", r:1},
      {e:"We shouldn't underestimate the competition.", h:"אסור לנו לזלזל במתחרים.", c:"work", r:1, n:"העברית תקיפה, ״אסור לנו״, ובאנגלית shouldn't: עצה חזקה, ולא כלל."},
      {e:"Should I mention my weaknesses in an interview?", h:"כדאי לי להזכיר את החולשות שלי בריאיון?", c:"work", r:1},
      {e:"Schools should teach critical thinking.", h:"בתי ספר צריכים ללמד חשיבה ביקורתית.", c:"learn", r:1},
      {e:"You shouldn't take it personally.", h:"לא כדאי לך לקחת את זה אישית.", c:"feel", r:1},
      {e:"We should consider all the options.", h:"כדאי שנשקול את כל האפשרויות.", c:"work", r:1},
      {e:"He should consult a lawyer first.", h:"כדאי שהוא יתייעץ קודם עם עורכת דין.", c:"daily", r:1},
      {e:"What should we prioritize this quarter?", h:"במה כדאי לנו להתמקד ברבעון הזה?", c:"work", r:1},
      {e:"You should back up your files regularly.", h:"כדאי לך לגבות את הקבצים שלך באופן קבוע.", c:"tech", r:1},
      {e:"They shouldn't raise prices right now.", h:"לא כדאי להם להעלות מחירים עכשיו.", c:"work", r:1},
      {e:"Should parents limit screen time?", h:"הורים צריכים להגביל זמן מסך?", c:"home", r:1},
      {e:"You should challenge your assumptions.", h:"כדאי לך לערער על ההנחות שלך.", c:"learn", r:1}
    ]
  }
  ],
  traps: [
    {t:"must", h:"אני חייב ללכת.", w:"I must to go.", o:["I have to go.","I must to go.","I have to going."],
     y:"אחרי must בא הפועל בבסיס, בלי to: I must go. have to כבר כולל to: I have to go. אחרי to תמיד בא בסיס, ולכן have to going שגוי. בעברית ״חייב ל…״ עם ל׳, ולכן מתפתים להוסיף to אחרי must."},
    {t:"must", h:"היא חייבת לעבוד מחר.", w:"She have to work tomorrow.", o:["She has to work tomorrow.","She have to work tomorrow.","She must to work tomorrow."],
     y:"have to מתנהג כמו פועל רגיל, ולכן עם she, he, it הוא has to: She has to work. must לא משתנה (She must work), אבל בלי to. She have to היא הטעות הנפוצה ביותר כאן, כי בעברית ״חייב״ לא משתנה לפי הגוף."},
    {t:"must", h:"אתה לא חייב לשלם עכשיו.", w:"You mustn't pay now.", o:["You don't have to pay now.","You mustn't pay now.","You don't must pay now."],
     y:"״לא חייב״, אין צורך: don't have to. mustn't פירושו ״אסור״, ולכן You mustn't pay now אומר שאסור לך לשלם, וזו משמעות אחרת לגמרי. don't must לא קיים: must לא מקבל do."},
    {t:"must", h:"אני חייב להביא משהו?", w:"Do I must bring something?", o:["Do I have to bring anything?","Do I must bring something?","Must I to bring anything?"],
     y:"שאלה עם have to נבנית עם do: Do I have to…? must לא מקבל do, ולכן Do I must שגוי. Must I bring…? נכון, אבל רשמי וישן, ובלי to. ובשאלה פתוחה anything טבעי יותר מ־something."},
    {t:"must", h:"הייתי חייב לחכות שעתיים.", w:"I must waited two hours.", o:["I had to wait two hours.","I must waited two hours.","I musted wait two hours."],
     y:"ל־must אין צורת עבר, ולכן בעבר משתמשים ב־had to: I had to wait. אחרי had to הפועל בבסיס (wait), לא בעבר, כי had כבר אומר ״עבר״. musted לא קיים באנגלית."},
    {t:"must", h:"אסור לעשן פה.", w:"You don't have to smoke here.", o:["You can't smoke here.","You don't have to smoke here.","It's not must to smoke here."],
     y:"״אסור״ בדיבור: can't (או mustn't). You don't have to smoke here פירושו ״אתה לא חייב לעשן פה״, כאילו מותר ופשוט אין צורך. It's not must לא קיים באנגלית: must לא בא אחרי is."},
    {t:"shd", h:"כדאי לך לנוח.", w:"You should to rest.", o:["You should rest.","You should to rest.","You should resting."],
     y:"אחרי should בא הפועל בבסיס, בלי to: You should rest. כך גם אחרי can, must ו־will. בעברית ״כדאי לך לנוח״ עם ל׳, ולכן מתפתים להוסיף to. resting שגוי: אחרי should אין ing."},
    {t:"shd", h:"כדאי שאתקשר אליו? (מבקש עצה)", w:"Do I should call him?", o:["Should I call him?","Do I should call him?","I should call him?"],
     y:"should קופץ בעצמו לתחילת השאלה: Should I call him? הוא לא צריך do, ולכן Do I should שגוי. I should call him? עם סימן שאלה בלבד נשמע כמו הפתעה (״אני צריך להתקשר?!״), ולא כמו בקשת עצה."},
    {t:"shd", h:"הוא צריך ללמוד יותר.", w:"He shoulds study more.", o:["He should study more.","He shoulds study more.","He should studies more."],
     y:"should נשאר אותו דבר לכל מי שעושה: he should, she should, בלי s. גם הפועל שאחריו בבסיס: study, לא studies. עם he מתפתים להוסיף s כמו בהווה פשוט, אבל אחרי should אין s בשום מקום."},
    {t:"shd", h:"אני לא חושב שכדאי לך ללכת.", w:"I don't think you should to go.", o:["I don't think you should go.","I don't think you should to go.","I don't think you shouldn't go."],
     y:"באנגלית השלילה בדרך כלל עוברת ל־think: I don't think you should go. אחרי should הפועל בא מיד, בלי to. (גם I think you shouldn't go נכון, אבל פחות טבעי בדיבור.) שתי שלילות (don't think + shouldn't) הופכות את המשמעות: ״כדאי לך ללכת״."},
    {t:"shd", h:"כדאי לך למהר (אחרת תאחר).", w:"You better to hurry.", o:["You'd better hurry.","You better to hurry.","You'd better to hurry."],
     y:"had better (בקיצור 'd better) ואחריו בסיס, בלי to: You'd better hurry. בדיבור מהיר שומעים You better, אבל בצורה המסודרת ה־'d נשאר. 'd כאן הוא had, לא would, ואחריו אף פעם לא בא to."},
    {t:"shd", h:"מה כדאי לי לעשות?", w:"What I should do?", o:["What should I do?","What I should do?","What should I to do?"],
     y:"בשאלה עם מילת שאלה, should קופץ לפני מי שעושה: What should I do? בעברית הסדר לא משתנה (״מה אני צריך לעשות?״), ולכן יוצא What I should do. ואחרי should אין to."}
  ],
  choose: [
    {t:"must", s:"She ___ to work on Sunday.", o:["has","have","must"], y:"התשובה: has. have to עם she הוא has to. have to עם she שגוי, ו־must to שגוי, כי אחרי must אין to."},
    {t:"must", s:"It's free. You ___ have to pay.", o:["don't","mustn't","not"], y:"התשובה: don't. זה בחינם, ולכן ״לא חייב״: don't have to. mustn't have to לא קיים, ו־not לבד צריך do לפניו."},
    {t:"must", s:"I must ___ my mom tonight.", o:["call","to call","calling"], y:"התשובה: call. אחרי must הפועל כמו במילון: בלי to ובלי ing, ולכן to call ו־calling שגויים. בעברית ״חייב להתקשר״ עם ל׳, אבל באנגלית must בא ישר לפני הפועל."},
    {t:"must", s:"We ___ to wait two hours yesterday.", o:["had","must","have"], y:"התשובה: had. yesterday הוא עבר, ול־must אין עבר, ולכן had to. have to הוא הווה, ו־must to שגוי בכל מקרה."},
    {t:"must", s:"___ I have to bring anything?", o:["Do","Must","Am"], y:"התשובה: Do. have to מתנהג כמו פועל רגיל, ולכן השאלה עם do: Do I have to…? Must I have to מכפיל את החובה, ו־Am לא מתאים כי אין be במשפט."},
    {t:"must", s:"You ___ smoke here. It's not allowed.", o:["can't","don't have to","not must"], y:"התשובה: can't. ״אסור״ בדיבור: can't (או mustn't). don't have to פירושו ״לא חייב״, כאילו מותר, ו־not must לא קיים."},
    {t:"must", s:"You look pale. You ___ be tired.", o:["must","have to","has to"], y:"התשובה: must. כאן must הוא מסקנה בטוחה (אתה בטח עייף), לא חובה. have to לא משמש לניחוש כזה, ו־has to לא מתאים ל־you."},
    {t:"shd", s:"You should ___ a doctor.", o:["see","to see","seeing"], y:"התשובה: see. אחרי should הפועל כמו במילון, ולכן to see ו־seeing שגויים. בעברית ״הולכים לרופא״, ובאנגלית ״רואים רופא״: see a doctor."},
    {t:"shd", s:"___ I call him?", o:["Should","Do","Am"], y:"התשובה: Should. מבקשים עצה, ו־should קופץ לבד לתחילת השאלה, בלי do. Am לא מתאים, כי יש פועל (call) ואין be. Do לא מתאים, כי should לא צריך עזרה בשאלה."},
    {t:"shd", s:"What ___ I do?", o:["should","does","am"], y:"התשובה: should. מבקשים עצה: What should I do? does לא מתאים ל־I, ו־am לא מתאים כי יש פועל (do) ואין be."},
    {t:"shd", s:"You'd better ___ late.", o:["not be","don't be","not to be"], y:"התשובה: not be. השלילה של had better היא You'd better not + בסיס. don't לא בא אחרי had better, ו־to לא בא אחריו בכלל."},
    {t:"shd", s:"I don't think you ___ buy it.", o:["should","shouldn't","should to"], y:"התשובה: should. השלילה כבר נמצאת ב־don't think, ולכן should חיובי. shouldn't יוצר שלילה כפולה והופך את המשמעות. should to שגוי."},
    {t:"shd", s:"He ___ study more.", o:["should","shoulds","should to"], y:"התשובה: should. הוא נשאר אותו דבר עם כולם, ולכן shoulds לא קיים גם עם he. אחריו הפועל בלי to, ולכן should to שגוי. גם study נשאר כמו במילון, ולא studies."},
    {t:"shd", s:"It's going to rain. We'd ___ take an umbrella.", o:["better","good","should"], y:"התשובה: better. We'd better = כדאי לנו, אחרת נירטב. good לא נכנס לביטוי הזה: הוא תמיד better. (We'd rather קיים, אבל פירושו ״היינו מעדיפים״.) We'd should לא קיים, כי ה־'d כבר תופס את המקום של should."},
    {t:"shd", s:"It's cold. You ___ wear a jacket.", o:["should","must to","have"], y:"התשובה: should. זו עצה (כדאי), לא חובה. must to שגוי (אחרי must אין to), ו־You have wear חסר to."}
  ],
  meaning: [
    {t:"must", e:"You don't have to come.", o:["אתה לא חייב לבוא (אבל מותר)","אסור לך לבוא","אתה חייב לבוא"], y:"don't have to פירושו ״אין צורך״: תחליט בעצמך. ״אסור לך לבוא״ הוא You mustn't come, או You can't come."},
    {t:"must", e:"I had to leave early.", o:["הייתי חייב לצאת מוקדם","אני חייב לצאת מוקדם","היה לי כיף לצאת מוקדם"], y:"had to הוא העבר של have to ושל must: הייתי חייב. ״אני חייב״, בהווה, הוא I have to leave early. ״היה לי כיף לצאת מוקדם״ היה It was fun to leave early."},
    {t:"must", e:"You must be hungry.", o:["אתה בטח רעב","אתה חייב להיות רעב","אסור לך להיות רעב"], y:"must be + תיאור הוא בדרך כלל מסקנה בטוחה: אני בטוח שאתה רעב. אף אחד לא מחייב אותך להיות רעב."},
    {t:"must", e:"You mustn't tell anyone.", o:["אסור לך לספר לאף אחד","אתה לא חייב לספר לאף אחד","אתה חייב לספר לכולם"], y:"mustn't פירושו ״אסור״. ״לא חייב לספר״ הוא You don't have to tell anyone, ושם מותר לספר אם תרצה."},
    {t:"shd", e:"You'd better hurry.", o:["כדאי לך למהר, אחרת תאחר","היה עדיף שמיהרת","אתה ממהר יותר טוב"], y:"'d better הוא had better: עצה חזקה עם אזהרה. ״היה עדיף שמיהרת״ מדבר על העבר: You should have hurried. better כאן לא אומר ״יותר טוב״. הוא חלק מהצמד had better."},
    {t:"shd", e:"Should I call him?", o:["כדאי שאתקשר אליו?","אני חייב להתקשר אליו?","התקשרתי אליו?"], y:"Should I…? מבקש עצה: מה דעתך, כדאי? ״אני חייב?״ הוא Do I have to call him?, ו״התקשרתי?״ הוא Did I call him?"},
    {t:"shd", e:"Why don't you ask her?", o:["למה שלא תשאל אותה?","למה לא שאלת אותה?","למה אתה אף פעם לא שואל אותה?"], y:"Why don't you…? היא בדרך כלל הצעה ידידותית: למה שלא? ״למה לא שאלת?״, בעבר, הוא Why didn't you ask her? ״למה אתה אף פעם לא שואל אותה?״ הוא Why don't you ever ask her?"},
    {t:"shd", e:"I don't think you should go.", o:["לא כדאי לך ללכת, לדעתי","כדאי לך ללכת, לדעתי","אני לא יודע אם תלך"], y:"באנגלית השלילה עוברת ל־think, אבל המשמעות היא ״לא כדאי לך ללכת״, בעדינות. ״אני לא יודע אם תלך״ הוא I don't know if you'll go."}
  ],
  scene: {
    who: "Sam · your first week at work",
    intro: "סאם, עובד ותיק, עוזר לך בשבוע הראשון בעבודה החדשה. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: Do I have to…? עם do,\u200F Can I…? לרשות, Should I…? ו־Who should I…? בלי do,\u200F have to + בסיס, ו־must בלי to.",
    q: [
      {e:"So, do you have any questions about the office?", h:"שאל אם אתה חייב להגיע בשמונה.", m:"Yes. Do I have to come in at eight?"},
      {e:"No, you don't have to. Nine is fine. Anything else?", h:"שאל אם מותר לאכול ליד המחשב.", m:"Can I eat at my desk?"},
      {e:"Sorry, you can't eat here. There's a kitchen. What else?", h:"בקש עצה: עם מי כדאי לדבר על המחשב הנייד שלך.", m:"Who should I talk to about my laptop?"},
      {e:"You should talk to Dana in IT. What are you working on this week?", h:"ספר מה אתה חייב לסיים השבוע.", m:"I have to finish the training this week."},
      {e:"Do you need help with anything?", h:"אמור שכרגע לא, ובקש עצה: כדאי לשלוח לבוס עדכון כל יום?", m:"Not now, thanks. Should I send my boss an update every day?"},
      {e:"Yes, you'd better do that. She likes updates. Anything else?", h:"הודה, ואמור מה אתה חייב לזכור.", m:"No, thanks. I must remember to send it."}
    ]
  }
});
