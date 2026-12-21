/* World 3, unit 7: joining sentences. Relative clauses (who, which, that, where, whose; dropping that; preposition at the end) and connectors (because / because of, so, but, although, even though, however, to / so that, while). */
window.UNITS.push({
  id: "u3g", world: 3, order: 10,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "לחבר משפטים",
  story: "ערב מקצועי אחרי העבודה. שרה, מפתחת מחברה אחרת, שואלת על החברה שלך, על מה שאתה עושה ולמה עברת מהוראה לטכנולוגיה. בסוף היחידה תדבר ברצף: תתאר אנשים ודברים בתוך המשפט, ותחבר סיבה, תוצאה, ניגוד ומטרה, במקום שורה של משפטים קצרים.",
  goals: [
    "לתאר אדם, דבר או מקום בתוך המשפט: a friend who lives in Berlin, the app I use, the city where I was born",
    "להשאיר את מילת היחס בסוף: the people I work with",
    "לתת סיבה ותוצאה: because, because of, so",
    "להגיד ניגוד: but, although, even though, however",
    "להגיד מטרה: to + פועל, so that + משפט"
  ],
  coach: "World 3 (B1), unit 'Joining sentences': defining relative clauses with who (people), which (things), that (both, common in speech), where (places), whose (possession), no repeated pronoun inside the clause (the app that I use, not …use it), dropping that / who when it is the object (the movie I saw), preposition at the end (the people I work with), what = the thing that (I need what you have), commas for extra information (My brother, who lives in London, …); connectors: because + clause vs because of + noun, so for results, but, although / even though without but, however at the start of a new sentence with a comma, to + infinitive and so that + clause for purpose (not for to), while for time and contrast, That's why. Typical Hebrew-speaker errors: 'a friend which', 'the thing what', 'the app that I use it', 'the man who he lives', 'the city which I was born', 'the people with who I work them', 'Although…, but…', 'because the rain', 'I came for to help', 'because of I want', 'however' joining two clauses with a comma.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "rel",
    name: "ש…: who, which, that, where",
    tag: "the man who… / the app that… / the city where…",
    goal: "לחבר תיאור לאדם, לדבר או למקום, במקום שני משפטים קצרים.",
    train: [["I have","rest","השאר"],["a friend","rest","על מי"],["who","q","ש…"],["lives","v","פועל"],["in Berlin","rest","השאר"]],
    hint: ["ש… על אדם? who (או that): the woman who called","ש… על דבר? which או that: the app that I use","ש… על מקום? where: the city where I was born","אחרי who, which או that לא חוזרים על he, it או them: the app that I use (בלי it)"],
    dis: ["what","he","it","which"],
    chunks: [
      {e:"someone who …", h:"מישהו ש…"},
      {e:"something that …", h:"משהו ש…"},
      {e:"the place where …", h:"המקום שבו …"},
      {e:"the one that …", h:"זה ש…"},
      {e:"the reason why …", h:"הסיבה ש…"},
      {e:"a friend whose …", h:"חבר ש… שלו"},
      {e:"the people I work with", h:"האנשים שאני עובד איתם"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "זו ה״ש״ שמוסיפה מידע על מישהו או משהו: I have a friend who lives in Berlin (יש לי חבר שגר בברלין).",
        "במקום שני משפטים קצרים, I have a friend. He lives in Berlin, יוצא משפט אחד. זה נשמע פחות מקוטע, והשומע מבין מיד על איזה חבר מדובר."
      ]},
      {h:"איך בונים את זה", p:[
        "§אדם + who + פועל",
        "§דבר + which / that + פועל",
        "§מקום + where + מי + פועל",
        "who מתאים לאנשים, ו־which לדברים. that מתאים לשניהם, ובדיבור הוא הנפוץ ביותר. אם אתה בספק, that כמעט תמיד יעבוד."
      ]},
      {h:"לא חוזרים על מה שכבר נאמר", p:[
        "who, which ו־that כבר תופסים את המקום של he, it או them, ולכן לא חוזרים עליהם. אומרים the man who lives here, ולא the man who he lives here.",
        "בעברית אומרים ״האפליקציה שאני משתמש בה״, עם ״בה״ בסוף. באנגלית אין ״בה״: the app that I use, ולא the app that I use it."
      ]},
      {h:"מתי אפשר לוותר על that", p:[
        "לפעמים אפשר להשמיט את ה״ש״. אם מיד אחריה בא מישהו אחר שעושה (I, you, we), היא לא חובה: the movie that I saw, או the movie I saw. שניהם ״הסרט שראיתי״.",
        "אם מיד אחריה בא פועל, היא חובה: the man who called (האיש שהתקשר). בלי who,\u200F the man called הוא כבר משפט אחר: ״האיש התקשר״."
      ]},
      {h:"where, when ו־why", p:[
        "על מקום אומרים where: the city where I was born (העיר שבה נולדתי). על זמן אומרים when: the day when we met (היום שבו נפגשנו). על סיבה אומרים why: the reason why I left (הסיבה שעזבתי). את when ואת why אפשר גם להשמיט."
      ]},
      {h:"מילת היחס בסוף", p:[
        "בעברית אומרים ״האנשים שאיתם אני עובד״. באנגלית מדוברת המילה with נשארת בסוף, צמודה לפועל שלה: the people I work with. כך גם in: the house I grew up in (הבית שגדלתי בו).",
        "במסמכים רשמיים תראה גם the people with whom I work. זה נכון, אבל בשיחה זה נשמע מנופח."
      ]},
      {h:"whose ו־what", p:[
        "whose הוא ״ש… שלו״ או ״ש… שלה״: a friend whose wife is a doctor (חבר שאשתו רופאה). אחרי whose בא מיד הדבר ששייך לו: wife.",
        "what הוא ״מה ש…״, והוא בא כשאין לפניו שום דבר: I need what you have (אני צריך את מה שיש לך). אם כבר יש לפניו מילה כמו the thing, אומרים that: the thing that you have, ולא the thing what you have."
      ]},
      {h:"פסיקים: מידע נוסף", p:[
        "לפעמים ה״ש״ רק מוסיפה פרט בדרך אגב, ואז שמים אותה בין שני פסיקים: My brother, who lives in London, is a doctor. גם בלי הפרט הזה ברור על מי מדברים (״אחי, שאגב גר בלונדון, הוא רופא״).",
        "בין פסיקים אומרים רק who או which. לא that, ואי אפשר להשמיט אותם."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש ״ש״ אחת לכל דבר, ולכן קל לבחור את המילה הלא מתאימה: a friend which lives here, או the book who I read. which היא לדברים ו־who לאנשים.",
        "יש גם ״ש״ אחרת, שבאה אחרי פועל: ״אני חושב ש…״, ״הוא אמר ש…״. היא לא מתארת אדם או דבר, ולכן היא תמיד that, ואף פעם לא which או who: I think that he's right."
      ]}
    ],
    bridges: [
      {h:"יש לי חבר שגר בברלין", e:"I have a friend who lives in Berlin.", n:"״ש…״ על אדם הוא who. אחריו lives עם s, כי חבר הוא אחד."},
      {h:"זו האפליקציה שאני משתמש בה", e:"This is the app I use.", n:"בעברית אומרים ״משתמש בה״. באנגלית ה״בה״ נעלם: the app I use, בלי it."},
      {h:"העיר שבה נולדתי", e:"the city where I was born", n:"״שבה״ על מקום הוא where. לא צריך להוסיף in it."},
      {h:"האישה שהתקשרה אתמול", e:"the woman who called yesterday", n:"האישה היא זו שהתקשרה, ולכן חייבים who. בלי who המשפט מתפרק."},
      {h:"האנשים שאני עובד איתם", e:"the people I work with", n:"״איתם״ הוא with, והוא נשאר בסוף, בלי them: the people I work with."},
      {h:"חבר שאשתו רופאה", e:"a friend whose wife is a doctor", n:"whose מחבר בין החבר לאשתו: ״שאשתו״. אחריו בא הדבר ששייך, בלי the."}
    ],
    pairs: [
      {a:["the man who called","האיש שהתקשר"], b:["the man (who) I called","האיש שהתקשרתי אליו"], w:"שאל מי עשה. האיש התקשר? who חובה. אני התקשרתי אליו? אפשר להשמיט את who."},
      {a:["a friend who lives in Berlin","חבר שגר בברלין"], b:["a city where I lived","עיר שגרתי בה"], w:"who לאנשים ו־where למקומות. בעברית שניהם ״ש…״, ולכן צריך לבדוק על מה מדברים."},
      {a:["I need a phone that works.","אני צריך טלפון שעובד."], b:["I need what you have.","אני צריך את מה שיש לך."], w:"that צריך שם לפניו: a phone that. what מחליף גם את השם וגם את ה״ש…״: ״את מה שיש לך״."},
      {a:["My brother who lives in London is a doctor.","האח שלי שגר בלונדון רופא (יש לי עוד אחים)."], b:["My brother, who lives in London, is a doctor.","אחי, שגר בלונדון, רופא (מידע נוסף)."], w:"שני פסיקים משנים משמעות. בלעדיהם: יש לי כמה אחים, ואני מדבר על זה שבלונדון. איתם: יש לי אח אחד, ואגב הוא גר בלונדון."}
    ],
    examples: [
      {e:"I have a friend who lives in Berlin.", h:"יש לי חבר שגר בברלין.", c:"friends"},
      {e:"This is the app I use every day.", h:"זו האפליקציה שאני משתמש בה כל יום.", c:"tech"},
      {e:"That's the city where I was born.", h:"זו העיר שבה נולדתי.", c:"home"},
      {e:"The woman who called yesterday is my boss.", h:"האישה שהתקשרה אתמול היא הבוסית שלי.", c:"work"},
      {e:"I need a phone that works.", h:"אני צריך טלפון שעובד.", c:"tech"},
      {e:"The people I work with are great.", h:"האנשים שאני עובד איתם נהדרים.", c:"work"},
      {e:"Do you know a place where we can talk?", h:"אתה מכיר מקום שבו נוכל לדבר?", c:"friends"},
      {e:"This is the book I told you about.", h:"זה הספר שסיפרתי לך עליו.", c:"learn"},
      {e:"He's the guy who fixed my car.", h:"הוא הבחור שתיקן לי את הרכב.", c:"daily"},
      {e:"I found the keys that I lost.", h:"מצאתי את המפתחות שאיבדתי.", c:"home"},
      {e:"The restaurant where we met has closed.", h:"המסעדה שבה נפגשנו נסגרה.", c:"food"},
      {e:"She's someone who always helps.", h:"היא מישהי שתמיד עוזרת.", c:"feel"},
      {e:"Is this the bus that goes to the airport?", h:"זה האוטובוס שנוסע לשדה התעופה?", c:"travel"},
      {e:"The movie we saw last night was amazing.", h:"הסרט שראינו אתמול בערב היה מדהים.", c:"fun"},
      {e:"I have a friend whose wife is a doctor.", h:"יש לי חבר שאשתו רופאה.", c:"friends"},
      {e:"The house I grew up in was small.", h:"הבית שגדלתי בו היה קטן.", c:"home"},
      {e:"That's the reason why I left.", h:"זו הסיבה שעזבתי.", c:"feel"},
      {e:"Students who study every day improve faster.", h:"תלמידים שלומדים כל יום משתפרים מהר יותר.", c:"learn"},
      {e:"This is the hotel where we stayed.", h:"זה המלון שבו התאכסנו.", c:"travel"},
      {e:"The code that you wrote works perfectly.", h:"הקוד שכתבת עובד מצוין.", c:"tech"},
      {e:"The dish I ordered was cold.", h:"המנה שהזמנתי הייתה קרה.", c:"food"},
      {e:"Anyone who wants to come is welcome.", h:"כל מי שרוצה לבוא מוזמן.", c:"friends"},
      {e:"I remember the day we met.", h:"אני זוכר את היום שבו נפגשנו.", c:"feel"},
      {e:"We need someone who speaks Spanish.", h:"אנחנו צריכים מישהו שמדבר ספרדית.", c:"work"},
      {e:"The town where my parents live is very quiet.", h:"העיירה שבה ההורים שלי גרים שקטה מאוד.", c:"home"},
      {e:"What's the name of the song that's playing?", h:"מה השם של השיר שמתנגן?", c:"fun"},
      {e:"The teacher who taught me English was amazing.", h:"המורה שלימדה אותי אנגלית הייתה מדהימה.", c:"learn"},
      {e:"The things I need are in my bag.", h:"הדברים שאני צריך נמצאים בתיק.", c:"daily"},
      {e:"Is there anything I can do for you?", h:"יש משהו שאני יכול לעשות בשבילך?", c:"feel"},
      {e:"The company I work for makes software.", h:"החברה שאני עובד בה מפתחת תוכנה.", c:"work"},
      {e:"I like people who are honest.", h:"אני אוהב אנשים שהם כנים.", c:"friends"},
      {e:"The café where I work has the best coffee.", h:"בבית הקפה שבו אני עובד יש את הקפה הכי טוב.", c:"food"}
    ]
  },
  {
    id: "conn",
    name: "לחבר: because, so, although",
    tag: "because / so / but / although / however / to / so that",
    goal: "לחבר שני רעיונות: סיבה, תוצאה, ניגוד ומטרה, כדי לדבר ברצף.",
    train: [["I stayed home","rest","משפט 1"],["because","q","כי"],["I was sick","rest","משפט 2"]],
    hint: ["סיבה (כי)? because + משפט. בגלל + שם? because of","תוצאה (אז, ולכן)? so + משפט","ניגוד: but באמצע. although או even though = ״למרות ש…״, ובלי but אחריו","מטרה (כדי)? to + פועל, או so that + משפט. לא for to"],
    dis: ["but","for","then","of"],
    chunks: [
      {e:"… because …", h:"… כי …"},
      {e:"because of …", h:"בגלל …"},
      {e:"…, so …", h:"…, אז / ולכן …"},
      {e:"Although …, …", h:"למרות ש…, …"},
      {e:"even though …", h:"אף על פי ש…, למרות ש…"},
      {e:"However, …", h:"עם זאת, …"},
      {e:"… so that …", h:"… כדי ש…"},
      {e:"That's why …", h:"בגלל זה …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "מילים שמחברות שני משפטים לרעיון אחד: סיבה (because), תוצאה (so), ניגוד (but, although) ומטרה (to, so that).",
        "בלעדיהן הדיבור נשמע מקוטע: I was sick. I stayed home. עם מילה אחת באמצע זה כבר רעיון שלם: I was sick, so I stayed home."
      ]},
      {h:"סיבה: because", p:[
        "§because + מי + פועל + השאר",
        "§because of + שם",
        "because הוא ״כי״, ואחריו בא משפט שלם: I stayed home because I was sick (נשארתי בבית כי הייתי חולה). because of הוא ״בגלל״, ואחריו בא רק שם של דבר: The flight was delayed because of the weather (הטיסה התעכבה בגלל מזג האוויר).",
        "אפשר גם לפתוח בסיבה, ואז שמים פסיק באמצע: Because it was late, we took a taxi (כיוון שהיה מאוחר, לקחנו מונית)."
      ]},
      {h:"תוצאה: so", p:[
        "§משפט, so + משפט",
        "so הוא ״אז״ או ״ולכן״: I was sick, so I stayed home (הייתי חולה, אז נשארתי בבית). אם רוצים לפתוח משפט חדש, אומרים That's why: I was sick. That's why I stayed home (בגלל זה נשארתי בבית).",
        "because ו־so מספרים אותו סיפור משני הכיוונים. אחרי because באה הסיבה (הייתי חולה), ואחרי so באה התוצאה (נשארתי בבית)."
      ]},
      {h:"ניגוד: but, although, even though", p:[
        "but הוא ״אבל״, והוא בא באמצע: It's small, but it's cozy (זה קטן, אבל נעים).",
        "although הוא ״למרות ש…״: Although it was cold, we went out (למרות שהיה קר, יצאנו). אם השתמשת ב־although, לא מוסיפים but. אחד מהם מספיק.",
        "even though הוא אותו דבר, רק חזק יותר, כשהניגוד מפתיע: Even though he's busy, he always answers (אף על פי שהוא עסוק, הוא תמיד עונה)."
      ]},
      {h:"however", p:[
        "however הוא ״עם זאת״. הוא פותח משפט חדש, ואחריו פסיק: The plan is good. However, it's expensive (התוכנית טובה. עם זאת, היא יקרה).",
        "הוא מתאים למייל, למסמך או למצגת. בשיחה רגילה פשוט אומרים but."
      ]},
      {h:"מטרה: to, so that", p:[
        "§to + פועל בבסיס (כשאותו אדם עושה)",
        "§so that + משפט (כשמישהו אחר, או עם can / could)",
        "כשאותו אדם עושה את שני הדברים, מספיק to: I came to help (באתי כדי לעזור). כשמישהו אחר עושה את הדבר השני, אומרים so that: I'll send it now so that you can read it tonight (אשלח עכשיו כדי שתוכל לקרוא הערב). לא אומרים for to help."
      ]},
      {h:"while", p:[
        "while הוא ״בזמן ש…״: While I was cooking, the phone rang (בזמן שבישלתי, הטלפון צלצל).",
        "הוא יכול גם להשוות בין שני דברים, כמו ״ואילו״: I like tea, while my wife likes coffee (אני אוהב תה, ואילו אשתי אוהבת קפה)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אז״ בעברית הוא גם ״ולכן״ וגם ״אחר כך״. באנגלית אלה שתי מילים: I was sick, so I stayed home (ולכן). We had dinner, then we went home (ואחר כך).",
        "״כדי לעזור״ יוצא for to help, ו״בגלל הגשם״ יוצא because the rain. בראשון מוחקים את for ונשאר to help. בשני מוסיפים of ונשאר because of the rain."
      ]}
    ],
    bridges: [
      {h:"נשארתי בבית כי הייתי חולה", e:"I stayed home because I was sick.", n:"אחרי because בא משפט שלם: I was sick. לא because sick."},
      {h:"הייתי עייף, אז הלכתי לישון", e:"I was tired, so I went to sleep.", n:"״אז״ של תוצאה הוא so. לפניו פסיק, ואחריו מה שקרה בגלל זה."},
      {h:"למרות שהיה קר, יצאנו", e:"Although it was cold, we went out.", n:"although כבר אומר ״למרות״, ולכן לא מוסיפים but באמצע. מספיק פסיק."},
      {h:"בגלל הגשם", e:"because of the rain", n:"״בגלל״ ואחריו דבר: because of. ״כי״ ואחריו משפט: because."},
      {h:"באתי כדי לעזור", e:"I came to help.", n:"״כדי לעזור״ הוא פשוט to help. לא for help ולא for to help."},
      {h:"הרעיון טוב. עם זאת, הוא יקר", e:"The idea is good. However, it's expensive.", n:"However מתחיל משפט חדש ורשמי. לפניו נקודה, ואחריו פסיק. בדיבור אומרים but."}
    ],
    pairs: [
      {a:["I stayed home because I was sick.","נשארתי בבית כי הייתי חולה."], b:["I was sick, so I stayed home.","הייתי חולה, אז נשארתי בבית."], w:"שני משפטים עם אותו סיפור. because מוביל אל הסיבה, ו־so מוביל אל התוצאה."},
      {a:["because it rained","כי ירד גשם"], b:["because of the rain","בגלל הגשם"], w:"it rained הוא משפט עם פועל, ולכן because. the rain הוא דבר, ולכן because of."},
      {a:["It's small, but it's cozy.","היא קטנה, אבל נעימה."], b:["Although it's small, it's cozy.","למרות שהיא קטנה, היא נעימה."], w:"אותו ניגוד, במקום אחר. but בא באמצע. although פותח את המשפט. לא משתמשים בשניהם יחד."},
      {a:["I came to help.","באתי כדי לעזור."], b:["I came so that you could rest.","באתי כדי שתוכל לנוח."], w:"אני באתי ואני עוזר, אותו אדם: to. אני באתי ואתה נח, שני אנשים: so that."}
    ],
    examples: [
      {e:"I stayed home because I was sick.", h:"נשארתי בבית כי הייתי חולה.", c:"feel"},
      {e:"I was tired, so I went to bed early.", h:"הייתי עייף, אז הלכתי לישון מוקדם.", c:"daily"},
      {e:"Although it was cold, we went to the beach.", h:"למרות שהיה קר, הלכנו לים.", c:"fun"},
      {e:"The flight was delayed because of the weather.", h:"הטיסה התעכבה בגלל מזג האוויר.", c:"travel"},
      {e:"It's small, but it's very cozy.", h:"היא קטנה, אבל נעימה מאוד.", c:"home"},
      {e:"I came early to help you.", h:"באתי מוקדם כדי לעזור לך.", c:"friends"},
      {e:"The plan is good. However, it's too expensive.", h:"התוכנית טובה. עם זאת, היא יקרה מדי.", c:"work"},
      {e:"Even though he's busy, he always answers.", h:"למרות שהוא עסוק, הוא תמיד עונה.", c:"work"},
      {e:"I'm learning English because I want a better job.", h:"אני לומד אנגלית כי אני רוצה עבודה טובה יותר.", c:"learn"},
      {e:"It was late, so we took a taxi.", h:"היה מאוחר, אז לקחנו מונית.", c:"travel"},
      {e:"I'll send it now so that you can read it tonight.", h:"אשלח את זה עכשיו כדי שתוכל לקרוא הערב.", c:"work"},
      {e:"She likes tea, while her husband likes coffee.", h:"היא אוהבת תה, ואילו בעלה אוהב קפה.", c:"food"},
      {e:"We didn't go out because it was raining.", h:"לא יצאנו כי ירד גשם.", c:"daily"},
      {e:"I saved money so I could travel.", h:"חסכתי כסף כדי שאוכל לטייל.", c:"travel"},
      {e:"That's why I'm here.", h:"בגלל זה אני פה.", c:"feel"},
      {e:"The app is free, but it has ads.", h:"האפליקציה חינמית, אבל יש בה פרסומות.", c:"tech"},
      {e:"Although I studied hard, I failed the test.", h:"למרות שלמדתי קשה, נכשלתי במבחן.", c:"learn"},
      {e:"I called her to say sorry.", h:"התקשרתי אליה כדי להתנצל.", c:"friends"},
      {e:"The restaurant was full, so we went somewhere else.", h:"המסעדה הייתה מלאה, אז הלכנו למקום אחר.", c:"food"},
      {e:"He's tired because he worked all night.", h:"הוא עייף כי הוא עבד כל הלילה.", c:"work"},
      {e:"Even though it's expensive, it's worth it.", h:"למרות שזה יקר, זה שווה את זה.", c:"fun"},
      {e:"I use this app because it's simple.", h:"אני משתמש באפליקציה הזאת כי היא פשוטה.", c:"tech"},
      {e:"While I was cooking, the phone rang.", h:"בזמן שבישלתי, הטלפון צלצל.", c:"home"},
      {e:"It's a good idea. However, we need more time.", h:"זה רעיון טוב. עם זאת, אנחנו צריכים יותר זמן.", c:"work"},
      {e:"I opened the window to get some fresh air.", h:"פתחתי את החלון כדי לקבל קצת אוויר צח.", c:"home"},
      {e:"I don't eat meat, so I ordered the salad.", h:"אני לא אוכל בשר, אז הזמנתי את הסלט.", c:"food"},
      {e:"She stayed calm although she was scared.", h:"היא נשארה רגועה למרות שפחדה.", c:"feel"},
      {e:"We left early so that we wouldn't miss the train.", h:"יצאנו מוקדם כדי שלא נפספס את הרכבת.", c:"travel"},
      {e:"I'm happy because you're here.", h:"אני שמח כי אתה פה.", c:"feel"},
      {e:"He speaks English well, but he's shy.", h:"הוא מדבר אנגלית טוב, אבל הוא ביישן.", c:"learn"},
      {e:"I restarted the computer, but it still doesn't work.", h:"הפעלתי מחדש את המחשב, אבל הוא עדיין לא עובד.", c:"tech"},
      {e:"Because the traffic was bad, I was late.", h:"בגלל שהפקקים היו קשים, איחרתי.", c:"travel"}
    ]
  }
  ],
  traps: [
    {t:"rel", h:"יש לי חבר שגר בברלין.", w:"I have a friend which lives in Berlin.", o:["I have a friend who lives in Berlin.","I have a friend which lives in Berlin.","I have a friend what lives in Berlin."],
     y:"״ש…״ על אדם: who (או that): a friend who lives. which רק לדברים, ו־what לא בא אחרי שם. בעברית ״ש״ אחת לכל דבר, ולכן קל להתבלבל."},
    {t:"rel", h:"זו האפליקציה שאני משתמש בה.", w:"This is the app that I use it.", o:["This is the app that I use.","This is the app that I use it.","This is the app what I use."],
     y:"אחרי that לא חוזרים על הדבר: the app that I use, בלי it. בעברית ״שאני משתמש בה״ יש ״בה״, ולכן מתפתים להוסיף it. what לא בא אחרי שם."},
    {t:"rel", h:"האיש שגר פה הוא רופא.", w:"The man who he lives here is a doctor.", o:["The man who lives here is a doctor.","The man who he lives here is a doctor.","The man lives here is a doctor."],
     y:"who כבר מחליף את he, ולכן לא חוזרים עליו: the man who lives here. בלי who (The man lives here is…) יש שני פעלים בלי חיבור. כשה״ש…״ הוא מי שעושה, אי אפשר לוותר עליו. כך גם בעברית: ״האיש גר פה הוא רופא״ נשמע חסר, כי אין ״ש…״."},
    {t:"rel", h:"העיר שבה נולדתי.", w:"the city which I was born", o:["the city where I was born","the city which I was born","the city where I was born there"],
     y:"״שבה״ על מקום: where: the city where I was born. which צריך מילת יחס בסוף (the city which I was born in), ולכן which בלי in חסר. there בסוף כפול: where כבר אומר ״שם״."},
    {t:"rel", h:"האנשים שאני עובד איתם.", w:"the people with who I work them", o:["the people I work with","the people with who I work them","the people I work with them"],
     y:"באנגלית מדוברת מילת היחס עוברת לסוף, ולא חוזרים על them: the people I work with. בעברית ״איתם״ באמצע, ולכן מוסיפים them. with whom I work נכון, אבל רשמי מאוד."},
    {t:"rel", h:"אני צריך את מה שיש לך.", w:"I need the thing what you have.", o:["I need what you have.","I need the thing what you have.","I need that you have."],
     y:"what פירושו ״מה ש…״, והוא בא בלי שם לפניו: I need what you have. אחרי שם באים that או which (the thing that you have). I need that you have חסר: that צריך שם לפניו."},
    {t:"conn", h:"למרות שהיה קר, יצאנו.", w:"Although it was cold, but we went out.", o:["Although it was cold, we went out.","Although it was cold, but we went out.","Although cold, but we went out."],
     y:"although כבר עושה את הניגוד, ולכן אחריו לא בא but: Although it was cold, we went out. בעברית ״למרות ש… אבל…״ נשמע טבעי, ולכן קל להוסיף but. אחרי although צריך משפט שלם, עם מי שעושה ומה הוא עושה."},
    {t:"conn", h:"בגלל הגשם", w:"because the rain", o:["because of the rain","because the rain","because from the rain"],
     y:"לפני שם בא because of: because of the rain. because לבד בא לפני משפט שלם (because it rained). from לא מתאים כאן, גם אם בעברית ״מ…״."},
    {t:"conn", h:"באתי כדי לעזור.", w:"I came for to help.", o:["I came to help.","I came for to help.","I came for help you."],
     y:"״כדי ל…״ עם פועל: to + בסיס: I came to help. for to שגוי. for בא לפני שם (I came for the meeting), לא לפני פועל. בעברית ״בשביל ל…״, ולכן נכנס for."},
    {t:"conn", h:"הייתי עייף, אז הלכתי לישון.", w:"I was tired, because I went to sleep.", o:["I was tired, so I went to sleep.","I was tired, because I went to sleep.","I was tired, then so I went to sleep."],
     y:"התוצאה באה אחרי so: I was tired, so I went to sleep. because הופך את הכיוון: ״הייתי עייף כי הלכתי לישון״. then so מחבר שתי מילים מיותרות."},
    {t:"conn", h:"הרעיון טוב. עם זאת, הוא יקר.", w:"The idea is good. However, but it's expensive.", o:["The idea is good. However, it's expensive.","The idea is good. However, but it's expensive.","The idea is good. However it expensive."],
     y:"however מתחיל משפט חדש, עם נקודה לפניו ופסיק אחריו: The idea is good. However, it's expensive. however ו־but אומרים אותו דבר, ולכן בוחרים אחד מהם. בתוך אותו משפט, אחרי פסיק, אומרים but. ואחרי however צריך משפט שלם (it's expensive). באפשרות However it expensive חסרים גם הפסיק וגם is."},
    {t:"conn", h:"אני לומד אנגלית כי אני רוצה עבודה טובה יותר.", w:"I learn English because of I want a better job.", o:["I'm learning English because I want a better job.","I learn English because of I want a better job.","I'm learning English because want a better job."],
     y:"לפני משפט (I want…) בא because, בלי of. because of רק לפני שם. אחרי because צריך לומר מי: because I want, לא because want. ו־I'm learning מתאר תקופה של עכשיו, ולכן מתאים יותר."}
  ],
  choose: [
    {t:"rel", s:"I have a friend ___ lives in Berlin.", o:["who","which","what"], y:"התשובה: who. על אדם: who (או that). which לדברים, ו־what לא בא אחרי שם. בעברית ״ש״ אחת לכל דבר, ובאנגלית בוחרים לפי מה שלפניה."},
    {t:"rel", s:"This is the app ___ I use every day.", o:["that","who","where"], y:"התשובה: that. על דבר: that (או which, או בלי מילה בכלל). who לאנשים, ו־where למקומות. אחרי that לא חוזרים על it."},
    {t:"rel", s:"That's the city ___ I was born.", o:["where","which","who"], y:"התשובה: where. על מקום, ״שבה״: where. which צריך in בסוף (which I was born in), ו־who לאנשים."},
    {t:"rel", s:"The man ___ called you is my boss.", o:["who","he","what"], y:"התשובה: who. ה״ש…״ כאן הוא מי שעשה (התקשר), ולכן חובה who או that. he לא מחבר משפטים, ו־what לא בא אחרי שם."},
    {t:"rel", s:"I have a friend ___ wife is a doctor.", o:["whose","who","who's"], y:"התשובה: whose. ״שאשתו״ = whose wife. who לבד לא אומר ״שלו״, ו־who's הוא who is. whose בא תמיד לפני שם."},
    {t:"rel", s:"These are the people I work ___.", o:["with","with them","them"], y:"התשובה: with. מילת היחס בסוף, בלי לחזור על them: the people I work with. with them כפול. בעברית ״איתם״ באמצע."},
    {t:"rel", s:"I need ___ you have.", o:["what","that","which"], y:"התשובה: what. ״את מה ש…״, בלי שם לפניו: what. that ו־which באים אחרי שם (the thing that you have)."},
    {t:"conn", s:"I stayed home ___ I was sick.", o:["because","so","although"], y:"התשובה: because. הסיבה (הייתי חולה) באה אחרי because. so היה הופך את הכיוון, ו־although אומר ״למרות ש…״."},
    {t:"conn", s:"It was late, ___ we took a taxi.", o:["so","because","although"], y:"התשובה: so. התוצאה (לקחנו מונית) באה אחרי so. because היה אומר שהיה מאוחר בגלל המונית, ו־although לא הגיוני כאן."},
    {t:"conn", s:"___ it was cold, we went to the beach.", o:["Although","Because","So"], y:"התשובה: Although. ניגוד: למרות שהיה קר, הלכנו. Because לא הגיוני (הלכנו לים כי קר?), ו־So לא בא בתחילת המשפט הזה."},
    {t:"conn", s:"The flight was delayed because ___ the weather.", o:["of","(בלי מילה)","from"], y:"התשובה: of. לפני שם (the weather): because of. בלי of המשפט חסר, ו־from לא מתאים. because לבד בא לפני משפט שלם (because it rained)."},
    {t:"conn", s:"I came early ___ help you.", o:["to","for","for to"], y:"התשובה: to. ״כדי ל…״ לפני פועל: to + בסיס. for בא לפני שם, ו־for to שגוי. I came to help = באתי כדי לעזור."},
    {t:"conn", s:"The plan is good. ___, it's too expensive.", o:["However","But although","Because"], y:"התשובה: However. ניגוד בתחילת משפט חדש, עם פסיק: However. But although מחבר שתי מילות ניגוד, ו־Because לא מתאים."},
    {t:"conn", s:"Even ___ he's busy, he always answers.", o:["though","that","so"], y:"התשובה: though. even though = ״למרות ש…״, חזק. even that הוא תרגום של ״למרות ש…״ ולא קיים, ו־even so פירושו ״ובכל זאת״ ובא בתחילת משפט נפרד. (יש גם even if, ופירושו ״גם אם״.)"}
  ],
  meaning: [
    {t:"rel", e:"the man who called", o:["האיש שהתקשר","האיש שהתקשרו אליו","מי האיש שהתקשר?"], y:"who הוא מי שעשה: האיש עשה את הפעולה. ״שהתקשרו אליו״ הוא the man (who) they called, וזו גם לא שאלה."},
    {t:"rel", e:"the people I work with", o:["האנשים שאני עובד איתם","האנשים שעובדים בשבילי","האנשים שאני עובד בשבילם"], y:"work with בסוף: עובד איתם. ״בשבילם״ הוא the people I work for, ו״עובדים בשבילי״ הוא the people who work for me."},
    {t:"rel", e:"a friend whose brother is famous", o:["חבר שאחיו מפורסם","חבר מפורסם של אחי","אח מפורסם של חבר שלי"], y:"whose + שם: ״ש… שלו״: החבר הוא זה שאחיו מפורסם. ״חבר מפורסם של אחי״ הוא my brother's famous friend. ״אח מפורסם של חבר שלי״ הוא my friend's famous brother. הפרטים דומים, אבל שם מדברים על האח, וכאן על החבר."},
    {t:"rel", e:"the place where we met", o:["המקום שבו נפגשנו","המקום שאליו נלך","איפה נפגשנו?"], y:"where אחרי שם של מקום הוא ״שבו״: the place where we met. ״איפה נפגשנו?״ הוא שאלה, ולכן יש בה did: Where did we meet? ״המקום שנלך אליו״ הוא the place we'll go to."},
    {t:"conn", e:"Although it was expensive, I bought it.", o:["למרות שזה היה יקר, קניתי","בגלל שזה היה יקר, קניתי","זה היה יקר, אז לא קניתי"], y:"although: ״למרות ש…״, ניגוד. ״בגלל ש…״ הוא because, ו״אז לא קניתי״ הוא so I didn't buy it. אחרי although לא בא but."},
    {t:"conn", e:"I was sick, so I stayed home.", o:["הייתי חולה, ולכן נשארתי בבית","נשארתי בבית, ולכן הייתי חולה","הייתי חולה, אבל נשארתי בבית"], y:"so מציג תוצאה: המחלה גרמה להישאר. ״ולכן הייתי חולה״ הופך את הכיוון, ו״אבל״ הוא but. because היה הופך את הסדר: I stayed home because I was sick."},
    {t:"conn", e:"because of the traffic", o:["בגלל הפקקים","למרות הפקקים","כדי לעקוף את הפקקים"], y:"because of + שם: בגלל. ״למרות״ הוא despite (או in spite of), ו״כדי״ הוא to או so that. because בלי of בא לפני משפט שלם."},
    {t:"conn", e:"I'll send it now so that you can read it tonight.", o:["אשלח עכשיו כדי שתוכל לקרוא הערב","אשלח עכשיו, אז קראת הערב","אשלח עכשיו כי קראת הערב"], y:"so that אומר מטרה: ״כדי ש…״. הקריאה עוד לא קרתה, ולכן באה אחריו can: so that you can read it. בתוצאה (״אז קראת״) אומרים so לבד, ובסיבה (״כי קראת״) אומרים because."}
  ],
  scene: {
    who: "Sarah · a meetup after work",
    intro: "בערב מקצועי אחרי העבודה, שרה, מפתחת מחברה אחרת, מתעניינת בך ובעבודה שלך. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: who, that ו־where כדי לתאר בתוך המשפט, because ו־so לסיבה ולתוצאה, although לניגוד, ו־to + פועל למטרה.",
    q: [
      {e:"So, what does your company do?", h:"תאר את החברה במשפט אחד, עם that.", m:"It's a company that builds AI tools for schools."},
      {e:"Interesting! And what's your job there?", h:"אמור שאתה עובד עם האנשים שבונים את המוצר.", m:"I work with the people who build the product."},
      {e:"Why did you leave teaching?", h:"תן סיבה עם because.", m:"I left because I wanted to work with technology."},
      {e:"Was it hard to change careers?", h:"אמור שהיה קשה, אבל אתה שמח שעשית את זה (although).", m:"Although it was hard, I'm happy I did it."},
      {e:"Where do you live?", h:"אמור שאתה גר בעיר שבה גדלת (where).", m:"I live in the town where I grew up."},
      {e:"Do you come to these meetups often?", h:"אמור שאתה בא כדי ללמוד, ולכן תחזור בחודש הבא.", m:"I come to learn, so I'll be back next month."}
    ]
  }
});
