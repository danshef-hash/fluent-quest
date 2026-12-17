/* World 3, unit 2: news and updates. have just / already + V3 for fresh news; yet, still and already in questions and negatives. */
window.UNITS.push({
  id: "u3b", world: 3, order: 2,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "חדשות ועדכונים",
  story: "בוקר ב־Nova Labs. ריטה, ראש הצוות, פותחת את ישיבת הבוקר: מה כבר עשית, מה עוד לא, ומה קרה הרגע. בסוף היחידה תדווח על חדשות ועל מה שעוד מחכה, בלי להתבלבל בין just, already, yet ו־still.",
  goals: [
    "לספר מה קרה הרגע: I've just sent you the file.",
    "להגיד מה כבר עשית: I've already paid.",
    "לשאול אם משהו כבר קרה: Have you finished yet?",
    "להגיד שעוד לא: I haven't decided yet. He still hasn't answered.",
    "לדעת מתי עוברים לעבר פשוט: I lost my keys yesterday."
  ],
  coach: "World 3 (B1), unit 'News and updates': present perfect for fresh news with a present result (I've lost my keys; The server has gone down), have just + V3 (just happened), have already + V3 (sooner than expected; in questions: surprise), switching to past simple once a finished time is named (I started on Sunday), gone to vs been to; yet in questions and negatives at the end (Have you finished yet? I haven't decided yet), still before haven't (He still hasn't answered) and still for continuing situations (I'm still waiting), not … anymore, short answers (Not yet. Yes, I have.); American past simple with just / already / yet is acceptable in speech. Typical Hebrew-speaker errors: 'I have just send', 'I've lost my keys yesterday', 'I already have paid', 'She just has left', 'I didn't eat yet' (acceptable in US speech, prefer present perfect), 'Did you finish already yet?', 'He didn't answer still', 'I'm yet waiting', 'I already didn't pay'.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "just",
    name: "חדשות: I've just…",
    tag: "I've just… / I've already… / I've lost my keys!",
    goal: "לספר מה קרה הרגע, מה כבר עשית, וחדשות שהתוצאה שלהן חשובה עכשיו.",
    train: [["I've","have","I + have"],["just","adv","הרגע"],["sent","v3","צורה שלישית"],["the file","rest","השאר"]],
    hint: ["קרה הרגע, וחשוב עכשיו? have + just + צורה שלישית (I've just sent it)","כבר עשית, מוקדם ממה שחשבו? have + already + צורה שלישית","חדשות בלי זמן (I've lost my keys)? have + צורה שלישית. ברגע שאומרים מתי (yesterday, at nine), עוברים לעבר פשוט","just ו־already נכנסים בין have לבין הצורה השלישית"],
    dis: ["did","yet","was","ago"],
    chunks: [
      {e:"I've just …", h:"הרגע …"},
      {e:"She's just …", h:"היא הרגע …"},
      {e:"I've already …", h:"כבר …"},
      {e:"Have you heard?", h:"שמעת?"},
      {e:"Guess what? I've …", h:"נחש מה? …"},
      {e:"It's just happened.", h:"זה קרה הרגע."},
      {e:"I've lost my …", h:"איבדתי את ה… (ועדיין אין לי)"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "have + הצורה השלישית מספר חדשות: משהו קרה, והתוצאה שלו חשובה עכשיו. I've lost my keys אומר ״איבדתי את המפתחות, ועכשיו אין לי אותם״. She's just left אומר ״היא יצאה הרגע, ולכן היא לא פה״.",
        "בחדשות כאלה לא אומרים מתי זה קרה. מה שחשוב הוא המצב עכשיו: אין מפתחות, היא לא פה."
      ]},
      {h:"איך בונים את זה", p:[
        "§I / you / we / they + have ('ve) + just + V3",
        "§he / she / it + has ('s) + just + V3",
        "§have + already + V3",
        "הסדר תמיד אותו דבר: קודם have או has, אחריו just או already, ואחריהם הצורה השלישית. למשל: I've just arrived. We've already paid. לא אומרים I just have arrived."
      ]},
      {h:"just: הרגע", p:[
        "just פירושו כאן ״הרגע״, לפני דקות ספורות: I've just arrived (הגעתי הרגע). The meeting has just started (הפגישה התחילה ממש עכשיו).",
        "בעברית ״הרגע הגעתי״ הוא עבר רגיל. באנגלית מוסיפים את have, כי ההגעה חשובה עכשיו: אני כאן.",
        "ל־just יש עוד משמעות, בלי שום קשר לזמן: ״רק״ או ״פשוט״. It's just a question הוא ״זו רק שאלה״. מבינים לפי ההקשר: אם יש לפניו have ואחריו צורה שלישית, הוא ״הרגע״."
      ]},
      {h:"already: כבר", p:[
        "already פירושו ״כבר״: זה נעשה, ואין צורך לחכות או להזכיר. I've already paid (כבר שילמתי). She's already left (היא כבר יצאה).",
        "בשאלה, already מביע הפתעה שזה קרה כל כך מוקדם: Have you already eaten? הוא ״מה, כבר אכלת?!״. שאלה רגילה, בלי הפתעה, נשאלת עם yet בסוף: Have you eaten yet?",
        "אפשר לשים את already גם בסוף המשפט: I've paid already. המשמעות זהה, וזה נשמע קצת יותר מודגש."
      ]},
      {h:"חדשות מול סיפור", p:[
        "חושבים על זה כמו על עיתון. הכותרת באה עם have, בלי זמן: I've found a new job! The company has opened a new office.",
        "אחרי הכותרת באים הפרטים: מתי, איך, עם מי. אותם מספרים בעבר פשוט, כי הם שייכים לרגע שכבר נגמר: I started on Sunday. It was great.",
        "לכן I've started on Sunday שגוי. on Sunday אומר בדיוק מתי, וזמן מדויק בעבר לא בא יחד עם have. אומרים I started on Sunday."
      ]},
      {h:"באנגלית אמריקאית", p:[
        "בארה״ב אומרים הרבה פעמים just ו־already עם עבר פשוט, בלי have: I just sent it. I already ate. זו לא טעות, אלא הדרך שבה מדברים שם.",
        "באנגלית בריטית ובכתיבה מסודרת אומרים I've just sent it. הצורה עם have מתאימה בכל מקום, ולכן היא הבחירה הבטוחה."
      ]},
      {h:"gone ו־been", p:[
        "He's gone to Paris: הוא נסע לפריז, והוא עדיין שם. אם תחפש אותו במשרד, לא תמצא אותו.",
        "He's been to Paris: הוא היה בפריז מתישהו וחזר. זה ניסיון בחיים, והוא יכול לשבת עכשיו לידך.",
        "gone מופיע גם בביטוי go down, שפירושו ״ליפול, להפסיק לעבוד״: The server has gone down (השרת נפל, והוא עדיין לא עובד)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״הרגע סיימתי״, ״כבר שילמתי״ ו״איבדתי מפתחות״ הם עבר רגיל, ושום דבר לא מסמן שהתוצאה חשובה עכשיו. לכן קל לשכוח שבאנגלית יש לזה קרון מיוחד, have.",
        "יש גם טעות הפוכה: מי שהתרגל ל־have משאיר אותו גם כשיש זמן מדויק, כמו I've lost my keys yesterday. עם yesterday, last week או at nine אומרים רק עבר פשוט: I lost my keys yesterday."
      ]}
    ],
    bridges: [
      {h:"הרגע שלחתי לך את הקובץ", e:"I've just sent you the file.", n:"״הרגע״ הוא just, והוא נכנס בין have לבין הפועל: I've just sent. אחריו הצורה השלישית."},
      {h:"כבר שילמתי", e:"I've already paid.", n:"already יושבת באותו מקום כמו just: בין have לבין הפועל."},
      {h:"הישיבה התחילה הרגע", e:"The meeting has just started.", n:"ישיבה היא דבר אחד, ולכן has. בעברית ״הרגע״ בא בסוף, ובאנגלית just באמצע."},
      {h:"איבדתי את המפתחות", e:"I've lost my keys.", n:"אתה מספר חדשה: המפתחות אינם. לא אמרת מתי, ולכן have."},
      {h:"היא יצאה הרגע", e:"She's just left.", n:"כאן She's הוא She has, ולא She is. רואים את זה לפי left, הצורה השלישית, שבאה אחריו."},
      {h:"מצאתי עבודה חדשה!", e:"I've found a new job!", n:"את החדשה עצמה אומרים עם have. אחר כך, כשמספרים פרטים, עוברים לעבר פשוט: I started on Sunday."}
    ],
    pairs: [
      {a:["I've lost my keys.","איבדתי את המפתחות (ועדיין אין לי)."], b:["I lost my keys yesterday.","איבדתי את המפתחות אתמול (סיפור, עם זמן)."], w:"I've lost: עכשיו אין לי מפתחות, וזו החדשה. I lost … yesterday: סיפור על אתמול, כי אמרת מתי."},
      {a:["She's just left.","היא יצאה הרגע."], b:["She left an hour ago.","היא יצאה לפני שעה."], w:"just הוא ״הרגע״, בלי שעה, ולכן בא עם have. an hour ago הוא זמן מדויק, ולכן left לבד, בעבר פשוט."},
      {a:["I've already eaten.","כבר אכלתי."], b:["Have you already eaten?","כבר אכלת?! (הפתעה)"], w:"במשפט רגיל already הוא ״כבר״. בשאלה הוא מוסיף הפתעה: כל כך מוקדם? לשאלה רגילה משתמשים ב־yet."},
      {a:["He's gone to Paris.","הוא נסע לפריז (והוא שם)."], b:["He's been to Paris.","הוא היה בפריז (וחזר)."], w:"gone: נסע, ואם תתקשר אליו עכשיו הוא יענה מפריז. been: ביקר שם וכבר חזר."}
    ],
    examples: [
      {e:"I've just sent you the file.", h:"הרגע שלחתי לך את הקובץ.", c:"work"},
      {e:"The meeting has just started.", h:"הישיבה התחילה הרגע.", c:"work"},
      {e:"She's just left.", h:"היא יצאה הרגע.", c:"work"},
      {e:"I've already paid.", h:"כבר שילמתי.", c:"food"},
      {e:"I've lost my keys!", h:"איבדתי את המפתחות!", c:"home"},
      {e:"We've just moved to a new apartment.", h:"הרגע עברנו לדירה חדשה.", c:"home"},
      {e:"Have you heard? Dana has found a new job.", h:"שמעת? דנה מצאה עבודה חדשה.", c:"friends"},
      {e:"I've already seen this movie.", h:"כבר ראיתי את הסרט הזה.", c:"fun"},
      {e:"The app has just crashed.", h:"האפליקציה קרסה הרגע.", c:"tech"},
      {e:"I've just woken up.", h:"הרגע התעוררתי.", c:"daily"},
      {e:"They've already left for the airport.", h:"הם כבר יצאו לשדה התעופה.", c:"travel"},
      {e:"Our flight has just landed.", h:"הטיסה שלנו נחתה הרגע.", c:"travel"},
      {e:"I've broken my phone.", h:"שברתי את הטלפון.", c:"tech"},
      {e:"Prices have gone up again.", h:"המחירים עלו שוב.", c:"daily"},
      {e:"I've just finished the report.", h:"הרגע סיימתי את הדוח.", c:"work"},
      {e:"Have you already eaten?", h:"כבר אכלת?", c:"food", n:"already בשאלה מביע הפתעה: ״כבר אכלת?!״. כששואלים בלי הפתעה, אומרים yet בסוף."},
      {e:"He's just called me.", h:"הוא הרגע התקשר אליי.", c:"friends"},
      {e:"The baby has just fallen asleep.", h:"התינוקת הרגע נרדמה.", c:"home"},
      {e:"I've already told you.", h:"כבר אמרתי לך.", c:"friends"},
      {e:"We've just launched the new version.", h:"הרגע השקנו את הגרסה החדשה.", c:"tech"},
      {e:"She's already done her homework.", h:"היא כבר הכינה את שיעורי הבית.", c:"learn"},
      {e:"I've cut my finger.", h:"חתכתי את האצבע.", c:"feel"},
      {e:"The rain has stopped.", h:"הגשם הפסיק.", c:"daily"},
      {e:"I've just remembered something.", h:"הרגע נזכרתי במשהו.", c:"feel"},
      {e:"Someone has taken my seat.", h:"מישהו לקח לי את המקום.", c:"travel"},
      {e:"I've already booked the hotel.", h:"כבר הזמנתי את המלון.", c:"travel"},
      {e:"The kids have just come home.", h:"הילדים הרגע הגיעו הביתה.", c:"home"},
      {e:"I've forgotten his name.", h:"שכחתי את השם שלו.", c:"friends"},
      {e:"You've already learned a lot.", h:"כבר למדת הרבה.", c:"learn"},
      {e:"The store has just opened.", h:"החנות הרגע נפתחה.", c:"fun"},
      {e:"I've just eaten, thanks.", h:"הרגע אכלתי, תודה.", c:"food"},
      {e:"The server has gone down.", h:"השרת נפל.", c:"tech", n:"go down, על שרת או אתר, הוא ״ליפול״, להפסיק לעבוד. has gone אומר שהוא עדיין לא עובד."}
    ]
  },
  {
    id: "yet",
    name: "עוד לא? yet, still, already",
    tag: "Have you … yet? / I haven't … yet. / I still haven't…",
    goal: "לשאול אם משהו כבר קרה, להגיד שעוד לא, ולהגיד מה עדיין נמשך.",
    train: [["I","subj","מי"],["haven't","have","have + not"],["finished","v3","צורה שלישית"],["yet","adv","עוד לא"]],
    hint: ["שואלים אם קרה, ומצפים שיקרה? Have you + צורה שלישית + yet?","עוד לא: haven't + צורה שלישית + yet. yet בא בסוף המשפט","עדיין לא, ומתחיל להיות מאוחר? still haven't: still לפני haven't","כבר, בחיוב: already באמצע. yet רק בשאלה ובשלילה"],
    dis: ["already","still","did","didn't"],
    chunks: [
      {e:"Have you … yet?", h:"כבר …?"},
      {e:"Not yet.", h:"עוד לא."},
      {e:"I haven't … yet.", h:"עוד לא …"},
      {e:"I still haven't …", h:"עדיין לא …"},
      {e:"Has it arrived yet?", h:"זה כבר הגיע?"},
      {e:"Not yet, but …", h:"עוד לא, אבל …"},
      {e:"I'm still …", h:"אני עדיין …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "yet פירושו ״עד עכשיו״. הוא בא רק בשאלה ובשלילה, ומי שאומר אותו מצפה שהדבר עוד יקרה.",
        "בשאלה הוא ״כבר״: Have you finished yet? הוא ״סיימת כבר?״. בשלילה הוא ״עוד״: I haven't finished yet הוא ״עוד לא סיימתי״, והשומע מבין שאסיים בהמשך."
      ]},
      {h:"איך בונים את זה", p:[
        "§Have / Has + מי + V3 + yet?",
        "§מי + haven't / hasn't + V3 + yet",
        "§מי + still + haven't / hasn't + V3",
        "שים לב למקום: yet בא בסוף המשפט (I haven't eaten yet), ו־still בא לפני haven't (I still haven't eaten). אי אפשר להחליף ביניהם."
      ]},
      {h:"already, yet, still", p:[
        "already הוא ״כבר״ במשפט חיובי: I've already paid (כבר שילמתי). אם הוא מופיע בשאלה, הוא מביע הפתעה.",
        "yet הוא ״כבר?״ בשאלה ו״עוד לא״ בשלילה: Have you paid yet? I haven't paid yet. במשפט חיובי רגיל הוא לא מופיע.",
        "still הוא ״עדיין״. still haven't אומר ״עדיין לא״, עם רמז שזה כבר היה צריך לקרות: He still hasn't answered (הוא עדיין לא ענה, וזה מעצבן). He hasn't answered yet רגוע יותר: ״הוא עוד לא ענה״."
      ]},
      {h:"תשובות קצרות", p:[
        "ארבע תשובות שמתאימות לכל שאלה עם yet: Not yet (עוד לא). Yes, I have (כן). No, I haven't (לא). Yes, just now (כן, ממש עכשיו).",
        "התשובה הקצרה חוזרת על המילה שפתחה את השאלה. שאלו Have you…? עונים עם have. לא Yes, I did, כי did לא הופיע בשאלה."
      ]},
      {h:"still עם משהו שנמשך", p:[
        "still מתאים גם למשהו שפשוט נמשך, בלי have: I'm still waiting (אני עדיין מחכה). She still lives there (היא עדיין גרה שם). It still doesn't work (זה עדיין לא עובד).",
        "המקום של still תלוי במילה שלידו. לפני פועל רגיל: She still lives there. אחרי am, is או are: I'm still waiting. לפני שלילה: It still doesn't work.",
        "ההפך של ״עדיין״ הוא ״כבר לא״: not באמצע ו־anymore בסוף. She doesn't live there anymore (היא כבר לא גרה שם)."
      ]},
      {h:"באנגלית אמריקאית", p:[
        "בארה״ב שומעים בדיבור גם Did you eat yet? ו־I didn't finish yet, עם did במקום have. שם זה מקובל.",
        "Have you eaten yet? ו־I haven't finished yet נכונים בכל מקום, ומתאימים גם לכתיבה. לכן אותם מתרגלים כאן."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״עוד לא אכלתי״ הוא בעברית עבר רגיל, ולכן הראש מתרגם I didn't eat yet. באנגלית yet מחבר את העבר לעכשיו, ולכן הוא מבקש את have: I haven't eaten yet.",
        "המילה ״כבר״ מתורגמת אוטומטית ל־already, גם במקום שבו צריך yet. זכור: already למשפט חיובי, yet לשאלה ולשלילה.",
        "״אני עדיין מחכה״ יוצא לפעמים I'm yet waiting. ״עדיין״ במשפט חיובי הוא still: I'm still waiting."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I didn't finish yet: אמריקאי לא יניד עפעף. בבריטניה, או בכתיבה, זה יישמע פחות מדויק מ־I haven't finished yet.",
        "I don't finished yet: טעות ברורה. התערבבו כאן don't של ההווה ו־finished של העבר. מתקנים ל־I haven't finished yet.",
        "I already didn't pay: השומע לא יבין אם שילמת או לא, כי already אומר ״זה נעשה״ ו־didn't אומר ״זה לא״. אומרים I haven't paid yet."
      ]}
    ],
    bridges: [
      {h:"סיימת כבר?", e:"Have you finished yet?", n:"yet בסוף השאלה היא ״כבר״: מחכים שזה יקרה. already כאן היה נשמע כמו הפתעה."},
      {h:"עוד לא", e:"Not yet.", n:"שתי מילים שהן תשובה שלמה. אפשר להוסיף: Not yet, but soon."},
      {h:"עוד לא אכלתי", e:"I haven't eaten yet.", n:"״עוד לא״ מתחלק לשניים: haven't לפני הפועל, ו־yet בסוף המשפט."},
      {h:"החבילה כבר הגיעה?", e:"Has the package arrived yet?", n:"חבילה היא דבר אחד, ולכן Has. yet מחכה לסוף השאלה."},
      {h:"הוא עדיין לא ענה", e:"He still hasn't answered.", n:"still בא לפני hasn't, ומוסיף תחושה של ״זה כבר לוקח יותר מדי זמן״."},
      {h:"אני עדיין מחכה", e:"I'm still waiting.", n:"כשאין שלילה, still בא אחרי am, is או are: I'm still waiting."}
    ],
    pairs: [
      {a:["Have you finished yet?","סיימת כבר? (שאלה רגילה)"], b:["Have you already finished?","כבר סיימת?! (הפתעה)"], w:"yet: אני רק בודק אם זה כבר קרה. already: אני מופתע שזה קרה כל כך מהר."},
      {a:["I haven't paid yet.","עוד לא שילמתי."], b:["I still haven't paid.","עדיין לא שילמתי (ומתחיל להיות מאוחר)."], w:"haven't … yet הוא דיווח רגוע: עוד לא, אבל יהיה. still haven't נשמע כמו תלונה: כמה זמן אפשר לחכות?"},
      {a:["I've already called.","כבר התקשרתי."], b:["I haven't called yet.","עוד לא התקשרתי."], w:"״כבר״ במשפט חיובי הוא already, ובאמצע המשפט. ״עוד לא״ הוא not … yet, ו־yet בסוף."},
      {a:["I'm still waiting.","אני עדיין מחכה."], b:["I'm not waiting anymore.","אני כבר לא מחכה."], w:"still: זה ממשיך. not … anymore: זה הפסיק. שים לב ש־anymore בא בסוף, ו־still באמצע."}
    ],
    examples: [
      {e:"Have you finished yet?", h:"סיימת כבר?", c:"work"},
      {e:"I haven't eaten yet.", h:"עוד לא אכלתי.", c:"food"},
      {e:"Has the package arrived yet?", h:"החבילה כבר הגיעה?", c:"home"},
      {e:"Not yet.", h:"עוד לא.", c:"daily"},
      {e:"He still hasn't answered my email.", h:"הוא עדיין לא ענה למייל שלי.", c:"work"},
      {e:"I'm still waiting for the bus.", h:"אני עדיין מחכה לאוטובוס.", c:"travel"},
      {e:"Have you seen the new episode yet?", h:"ראית כבר את הפרק החדש?", c:"fun"},
      {e:"We haven't decided yet.", h:"עוד לא החלטנו.", c:"home"},
      {e:"Has she called you back yet?", h:"היא כבר חזרה אליך?", c:"friends"},
      {e:"I haven't read it yet.", h:"עוד לא קראתי את זה.", c:"learn"},
      {e:"The doctor hasn't come yet.", h:"הרופא עוד לא הגיע.", c:"feel"},
      {e:"Have you booked the flights yet?", h:"הזמנת כבר את הטיסות?", c:"travel"},
      {e:"I still haven't found my keys.", h:"עדיין לא מצאתי את המפתחות.", c:"home"},
      {e:"She still lives with her parents.", h:"היא עדיין גרה עם ההורים שלה.", c:"home"},
      {e:"Has the meeting started yet?", h:"הישיבה כבר התחילה?", c:"work"},
      {e:"I haven't updated the app yet.", h:"עוד לא עדכנתי את האפליקציה.", c:"tech"},
      {e:"Are you still working on it?", h:"אתה עדיין עובד על זה?", c:"work"},
      {e:"Have you had lunch yet?", h:"אכלת כבר צהריים?", c:"food"},
      {e:"They haven't paid us yet.", h:"הם עוד לא שילמו לנו.", c:"work"},
      {e:"Is it still raining?", h:"עדיין יורד גשם?", c:"daily"},
      {e:"The results haven't come out yet.", h:"התוצאות עוד לא יצאו.", c:"learn"},
      {e:"I haven't told anyone yet.", h:"עוד לא סיפרתי לאף אחד.", c:"friends"},
      {e:"Have you tried the new café yet?", h:"ניסית כבר את בית הקפה החדש?", c:"food"},
      {e:"It still doesn't work.", h:"זה עדיין לא עובד.", c:"tech"},
      {e:"I'm not ready yet.", h:"אני עוד לא מוכן.", c:"daily", n:"yet מתאים גם למשפט עם be, לא רק עם have: ״אני עוד לא מוכן״. גם כאן הוא בסוף."},
      {e:"We still haven't met in person.", h:"עוד לא נפגשנו פנים אל פנים.", c:"friends"},
      {e:"Have you decided yet?", h:"החלטת כבר?", c:"fun"},
      {e:"I still feel tired.", h:"אני עדיין מרגיש עייף.", c:"feel"},
      {e:"He hasn't replied yet, but he will.", h:"הוא עוד לא ענה, אבל הוא יענה.", c:"work"},
      {e:"Has the new version come out yet?", h:"הגרסה החדשה כבר יצאה?", c:"tech"},
      {e:"The kids haven't gone to sleep yet.", h:"הילדים עוד לא הלכו לישון.", c:"home"},
      {e:"I haven't been to the new mall yet.", h:"עוד לא הייתי בקניון החדש.", c:"fun"}
    ]
  }
  ],
  traps: [
    {t:"just", h:"הרגע שלחתי לך את זה.", w:"I have just send it to you.", o:["I've just sent it to you.","I have just send it to you.","I'm just sent it to you."],
     y:"אחרי have באה הצורה השלישית: sent, לא send. ו־have, לא am: I'm just sent אומר משהו אחר לגמרי. בעברית ״הרגע שלחתי״ בעבר, ולכן קל לשכוח שאחרי have צריך את הצורה השלישית."},
    {t:"just", h:"איבדתי את המפתחות אתמול.", w:"I've lost my keys yesterday.", o:["I lost my keys yesterday.","I've lost my keys yesterday.","I've lose my keys yesterday."],
     y:"כשאומרים מתי (yesterday, last week, at nine) עוברים לעבר פשוט: I lost my keys yesterday. have לא בא עם זמן מוגדר שנגמר. בלי yesterday, כחדשות עם תוצאה עכשיו, אומרים I've lost my keys!"},
    {t:"just", h:"כבר שילמתי.", w:"I have already pay.", o:["I've already paid.","I have already pay.","I've paid already yet."],
     y:"already נכנס בין have לבין הצורה השלישית: I've already paid. אפשר גם בסוף: I've paid already. אחרי have באה הצורה השלישית, paid, ולא pay. already ו־yet לא באים יחד: yet רק בשאלה ובשלילה."},
    {t:"just", h:"היא יצאה הרגע.", w:"She just has left.", o:["She's just left.","She just has left.","She has left just."],
     y:"just בא אחרי has ולפני הצורה השלישית: She's just left (She has just left). just לפני has, או בסוף המשפט, נשמע לא טבעי. בדיבור אמריקאי אומרים גם She just left, בעבר פשוט."},
    {t:"just", h:"הוא נסע לאילת (והוא שם עכשיו).", w:"He's been to Eilat.", o:["He's gone to Eilat.","He's been to Eilat.","He's went to Eilat."],
     y:"gone to: נסע, ועדיין שם. been to: היה שם וחזר (ניסיון). went היא הצורה השנייה (עבר פשוט), והיא לא באה אחרי have, ולכן He's went שגוי."},
    {t:"just", h:"התחלתי עבודה חדשה ביום ראשון.", w:"I've started a new job on Sunday.", o:["I started a new job on Sunday.","I've started a new job on Sunday.","I've start a new job on Sunday."],
     y:"on Sunday הוא זמן מוגדר, ולכן עבר פשוט: I started. בכותרת בלי זמן אפשר have (I've started a new job!), אבל ברגע שמוסיפים מתי, עוברים לעבר פשוט. start בלי ed אחרי have שגוי בכל מקרה."},
    {t:"yet", h:"עוד לא אכלתי.", w:"I didn't eaten yet.", o:["I haven't eaten yet.","I didn't eaten yet.","I haven't eat yet."],
     y:"הדרך שנכונה בכל מקום: I haven't eaten yet (have + not + צורה שלישית). I didn't eaten מערבב: אחרי didn't הפועל כמו במילון. (בדיבור אמריקאי שומעים גם I didn't eat yet.) אחרי haven't באה הצורה השלישית (eaten), לא eat."},
    {t:"yet", h:"סיימת כבר?", w:"Did you finish already yet?", o:["Have you finished yet?","Did you finish already yet?","Have you finish yet?"],
     y:"שאלה רגילה של ״כבר?״: Have you + צורה שלישית + yet? already ו־yet לא באים יחד באותו משפט. אחרי have בא finished (צורה שלישית), לא finish."},
    {t:"yet", h:"הוא עדיין לא ענה.", w:"He didn't answer still.", o:["He still hasn't answered.","He didn't answer still.","He hasn't still answered."],
     y:"still בא לפני haven't או hasn't: He still hasn't answered (עדיין לא, ומתחיל להיות מאוחר). still בסוף המשפט, או בין hasn't לבין הפועל, נשמע לא טבעי. He didn't answer still שגוי משתי סיבות: still לא בא בסוף, וכשמדובר ב״עד עכשיו״ צריך hasn't ולא didn't."},
    {t:"yet", h:"עוד לא החלטנו.", w:"We haven't yet decided yet.", o:["We haven't decided yet.","We haven't yet decided yet.","We didn't decided yet."],
     y:"yet פעם אחת, בסוף: We haven't decided yet. פעמיים זו כפילות. ואחרי didn't הפועל חוזר לבסיס (decide), ולכן didn't decided שגוי בכל מקרה."},
    {t:"yet", h:"אני עדיין מחכה.", w:"I'm yet waiting.", o:["I'm still waiting.","I'm yet waiting.","I still wait now."],
     y:"״עדיין״ עם משהו שנמשך: still: I'm still waiting. yet לא אומר ״עדיין״ במשפט חיובי. I still wait now מערבב הרגל עם עכשיו: לפעולה שקורה עכשיו צריך be + ing."},
    {t:"yet", h:"עוד לא שילמתי.", w:"I already didn't pay.", o:["I haven't paid yet.","I already didn't pay.","I didn't already pay."],
     y:"already לא בא בשלילה. ״עוד לא״: haven't + צורה שלישית + yet: I haven't paid yet. בעברית ״כבר״ ו״עוד לא״ קרובים, ולכן מתבלבלים. already בחיוב (I've already paid), ו־yet בשלילה ובשאלה."}
  ],
  choose: [
    {t:"just", s:"I've just ___ you the file.", o:["sent","send","sending"], y:"התשובה: sent. אחרי have (ו־just) באה הצורה השלישית: sent. send הוא הבסיס, ו־sending צריך be לפניו, לא have."},
    {t:"just", s:"She ___ just left the office.", o:["has","have","is"], y:"התשובה: has. have עם she הוא has: She has just left (She's just left). She is left היה אומר שהיא ״נשארה״, משמעות אחרת."},
    {t:"just", s:"I lost my wallet ___.", o:["yesterday","just","already"], y:"התשובה: yesterday. lost בעבר פשוט מתאים לזמן מוגדר שנגמר. just ו־already באים עם have (I've just lost it), ובאמצע המשפט, לא בסוף."},
    {t:"just", s:"I've ___ paid. You don't need to.", o:["already","yet","ago"], y:"התשובה: already. ״כבר שילמתי״, בחיוב: already, בין have לבין הצורה השלישית. yet בא בשאלה ובשלילה, ו־ago בא אחרי משך זמן, עם עבר פשוט."},
    {t:"just", s:"He's ___ to London. He'll be back next week.", o:["gone","been","went"], y:"התשובה: gone. הוא שם עכשיו (יחזור בשבוע הבא), ולכן gone to. been to פירושו שביקר וחזר, ו־went לא בא אחרי have."},
    {t:"just", s:"The meeting ___ just started.", o:["has","is","did"], y:"התשובה: has. just + צורה שלישית בא אחרי have, ועם the meeting (it) זה has. is started שגוי כאן, ו־did just started מערבב שני מבנים."},
    {t:"just", s:"I've ___ my phone! I can't call anyone.", o:["broken","broke","break"], y:"התשובה: broken. אחרי have באה הצורה השלישית: broken. broke היא הצורה השנייה (עבר פשוט), ו־break הוא הבסיס."},
    {t:"yet", s:"Have you finished ___?", o:["yet","already yet","still"], y:"התשובה: yet. בשאלה ״כבר?״ yet בא בסוף. already yet הוא כפילות, ו־still (עדיין) לא מתאים לשאלה הזאת."},
    {t:"yet", s:"I haven't ___ it yet.", o:["read","readed","reading"], y:"התשובה: read. אחרי haven't באה הצורה השלישית, ושל read היא read (נכתבת אותו דבר, ונשמעת red). readed לא קיים, ו־reading צריך be. הצורה הראשונה נשמעת ״ריד״."},
    {t:"yet", s:"He ___ hasn't called me back.", o:["still","yet","already"], y:"התשובה: still. ״עדיין לא״: still לפני hasn't, ויש בזה תסכול. yet בא בסוף המשפט, ו־already לא בא בשלילה."},
    {t:"yet", s:"___ the package arrived yet?", o:["Has","Did","Is"], y:"התשובה: Has. שאלה עם yet בנויה עם have: Has the package arrived yet? Did צריך פועל בבסיס אחריו (Did it arrive), ו־Is arrived שגוי."},
    {t:"yet", s:"We haven't decided ___.", o:["yet","already","still"], y:"התשובה: yet. בשלילה, בסוף המשפט: yet. already לא בא בשלילה, ו־still בא לפני haven't, לא בסוף."},
    {t:"yet", s:"Is it ___ raining? (עדיין)", o:["still","yet","anymore"], y:"התשובה: still. ״עדיין יורד גשם?״: still, עם משהו שנמשך. yet לא אומר ״עדיין״, ו־anymore בא בסוף המשפט ועם שלילה: It isn't raining anymore."},
    {t:"yet", s:"I'm not ready ___.", o:["yet","still","already"], y:"התשובה: yet. ״עוד לא מוכן״: not ו־yet בסוף. still not ready אפשרי, אבל בסדר אחר (I'm still not ready). already לא בא בשלילה."}
  ],
  meaning: [
    {t:"just", e:"She's just left.", o:["היא יצאה הרגע","היא רק יצאה, לא יותר","היא תצא עוד מעט"], y:"have just + צורה שלישית: קרה הרגע, ממש עכשיו. ״תצא עוד מעט״ הוא She's about to leave, ו־just כאן לא אומר ״רק״. ״רק יצאה, לא יותר״ היה She only left."},
    {t:"just", e:"I've lost my keys.", o:["איבדתי את המפתחות, ועדיין אין לי אותם","איבדתי את המפתחות פעם, מזמן","אני מאבד מפתחות כל הזמן"], y:"have + צורה שלישית בלי זמן: חדשות, והתוצאה חשובה עכשיו. ״פעם, מזמן״ הוא I lost them years ago, ו״כל הזמן״ הוא I always lose my keys."},
    {t:"just", e:"Have you already eaten?", o:["כבר אכלת?! (מוקדם ממה שחשבתי)","עוד לא אכלת?","אתה אוכל עכשיו?"], y:"already בשאלה מראה הפתעה: כבר?! ״עוד לא אכלת?״ הוא Haven't you eaten yet?, ו״אתה אוכל עכשיו?״ הוא Are you eating?"},
    {t:"just", e:"He's been to Japan.", o:["הוא היה ביפן (וחזר)","הוא נמצא ביפן עכשיו","הוא נוסע ליפן"], y:"been to: ביקר וחזר, ניסיון. ״נמצא שם עכשיו״ הוא He's gone to Japan, ו״נוסע ליפן״ הוא He's going to Japan."},
    {t:"yet", e:"I haven't finished yet.", o:["עוד לא סיימתי (אבל אסיים)","לא אסיים בכלל","כבר סיימתי"], y:"haven't + yet: עוד לא, ומצפים שזה יקרה. ״לא אסיים בכלל״ הוא I won't finish, ו״כבר סיימתי״ הוא I've already finished."},
    {t:"yet", e:"He still hasn't paid.", o:["הוא עדיין לא שילם (וזה מתחיל להציק)","הוא שילם בשקט","הוא עוד ישלם"], y:"still haven't: עדיין לא, ויש בזה תסכול או דחיפות. ״הוא עוד ישלם״ הוא He'll pay later, ו״שילם בשקט״ הוא He paid quietly."},
    {t:"yet", e:"Not yet.", o:["עוד לא","כבר לא","בכלל לא"], y:"Not yet: עוד לא, אבל זה יקרה. ״כבר לא״ הוא Not anymore, ו״בכלל לא״ הוא Not at all. בעברית ״עוד לא״, ובאנגלית yet בסוף."},
    {t:"yet", e:"She still lives in Haifa.", o:["היא עדיין גרה בחיפה","היא גרה בשקט בחיפה","היא כבר לא גרה בחיפה"], y:"still: עדיין, משהו שנמשך. ״כבר לא גרה״ הוא She doesn't live in Haifa anymore, ו״בשקט״ הוא quietly."}
  ],
  scene: {
    who: "Rita · the morning stand-up",
    intro: "ריטה, ראש הצוות ב־Nova Labs, פותחת את ישיבת הבוקר ושואלת מה המצב. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: have + just או already + צורה שלישית לחדשות, haven't … yet ל״עוד לא״, ו־still לפני hasn't.",
    q: [
      {e:"Good morning! Have you finished the report yet?", h:"אמור שהרגע סיימת.", m:"Yes, I've just finished it."},
      {e:"Great. Have you sent it to the client?", h:"אמור שעוד לא, ושתשלח היום.", m:"Not yet. I'll send it today."},
      {e:"Has the client answered your email from Monday?", h:"אמור שהוא עדיין לא ענה.", m:"No, he still hasn't answered."},
      {e:"Hmm. Have you called him?", h:"אמור שכבר התקשרת פעמיים.", m:"Yes, I've already called him twice."},
      {e:"Any news from the tech team?", h:"ספר שהשרת נפל הרגע, אבל הם כבר מטפלים בזה.", m:"The server has just gone down, but they're already working on it."},
      {e:"Okay. Anything else?", h:"אמור שעוד לא קראת את המייל החדש שלה.", m:"Yes. I haven't read your new email yet. Sorry!"}
    ]
  }
});
