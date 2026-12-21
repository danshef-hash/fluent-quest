/* World 1, unit 6: a, an or the. a / an for one, new or any; the for the one we both know; no article for things in general. */
window.UNITS.push({
  id: "u1f", world: 1, order: 8,
  chapter: "עולם 1 · נחיתה",
  title: "a, an או the",
  story: "מצאת דירה בברוקלין, ואתה מספר לג׳וש, חבר, בטלפון: מה יש בדירה, מה ראית בשכונה, ומה אתה אוהב באופן כללי. בסוף היחידה תדע מתי a, מתי the, ומתי בלי שום מילה, וזה יישמע טבעי.",
  goals: [
    "להשתמש ב־a ו־an לדבר אחד, חדש או כללי: I found an apartment. She's a nurse.",
    "לבחור בין a לבין an לפי הצליל: an hour, a university",
    "להשתמש ב־the לדבר שכבר ידוע: The apartment is small. Close the door.",
    "לדבר באופן כללי בלי שום מילה: I love coffee. Life is short.",
    "להכיר ביטויים קבועים: at home, to work, in the morning, once a week"
  ],
  coach: "World 1 (A1), unit 'a, an or the': a / an for one countable thing that is new, any or one of many, jobs and descriptions (She's a nurse. It's a good idea.), a vs an by sound (an hour, an MBA, a university, a European), expressions (a lot of, a few, once a week, 30 dollars an hour, What a day!); the for something specific both speakers know (already mentioned, clear from the situation, unique: the sun, the internet; superlatives and the same / the first / the only); no article for things in general (I like dogs. Coffee is expensive. Life is short. Music helps.), most names and countries (Israel, London) vs the US / the UK; fixed phrases (at home, to work, to bed, by bus, in the morning, at night). Typical Hebrew-speaker errors: dropping a (She is nurse. It's good idea.), a / an by spelling (an university, a hour), 'The life is short', 'I like the dogs' for a general statement, 'Close door', 'in the home', 'the Israel', 'It's best place'.",
  ctx: window.FQ_CTX,
  mission: "w1",
  tools: [
  {
    id: "art",
    name: "a ו־an: אחד, חדש, כללי",
    tag: "a phone / an hour / I'm a teacher",
    goal: "להשתמש ב־a ו־an לפני דבר אחד שמזכירים בפעם הראשונה, אחד כלשהו, או מקצוע.",
    train: [["I","subj","מי"],["bought","v2","עבר"],["a","rest","אחד"],["new phone","rest","מה"]],
    hint: ["דבר אחד שסופרים, ושהשומע עוד לא יודע על איזה? a או an","an לפני צליל של תנועה (an hour, an idea), a לפני צליל של עיצור (a university)","מקצוע ותיאור: I'm a teacher. It's a good idea. בעברית אין מילה, באנגלית חובה"],
    dis: ["the","an","a","one"],
    chunks: [
      {e:"a … / an …", h:"… (אחד, כלשהו)", n:"כשמספר הדברים הוא אחד, ולא חשוב איזה בדיוק."},
      {e:"I'm a …", h:"אני … (מקצוע)"},
      {e:"What a …!", h:"איזה …!", n:"התפעלות, לטוב או לרע: What a day! What a mess!"},
      {e:"once a week / twice a day", h:"פעם בשבוע / פעמיים ביום", n:"a פירושו כאן ״בכל״: פעם בכל שבוע, פעמיים בכל יום. לא מוסיפים in."},
      {e:"a lot of …", h:"הרבה …", n:"תמיד עם of לפני הדבר: a lot of people, a lot of time."},
      {e:"a few … / a little …", h:"כמה … / קצת …", n:"a few לדברים שסופרים (a few friends), a little לדברים שלא סופרים (a little water)."},
      {e:"30 dollars an hour", h:"30 דולר לשעה", n:"an hour פירושו כאן ״לשעה״, ולא צריך for. אפשר גם per hour, בעיקר בכתב."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "a (או an) פירושו ״אחד, אחד כלשהו״. משתמשים בו כשמזכירים משהו בפעם הראשונה, כשלא חשוב או לא ידוע איזה בדיוק, ולפני מקצוע: I have a car. I need a pen. She's a nurse.",
        "בעברית אין מילה כזו, ולכן זו אחת הטעויות הכי מזוהות עם ישראלים: I need new phone, She is nurse."
      ]},
      {h:"איך בונים את זה", p:[
        "§a / an + דבר אחד שאפשר לספור",
        "רק לפני דבר אחד שאפשר לספור: a car, a book, an idea.",
        "לא לפני רבים (a cars שגוי), ולא לפני דברים שלא סופרים, כמו water, money, advice, information, traffic: a water שגוי. במקומם: some water, a glass of water."
      ]},
      {h:"a או an: לפי הצליל", p:[
        "an באה לפני צליל של תנועה: an apple, an idea, an email. מה שקובע הוא מה ששומעים. ב־hour ה־h לא נשמעת (״אַוֶור״), ולכן an hour. כך גם an honor, וגם an MBA, כי שם האות M נשמע ״אֶם״.",
        "a באה לפני צליל של עיצור, גם אם האות הראשונה היא תנועה: a university ו־a European נשמעות ״יוּ…״, ו־a one-way ticket נשמע ״וואן…״.",
        "קובע הצליל, לא האות. ולכן an university ו־a hour שגויים.",
        "למה בכלל יש שתי צורות? נסה לומר a apple: הפה נתקע בין שתי תנועות. ה־n מחברת ביניהן, והמילים זורמות: ״אֶנֶאפֶּל״."
      ]},
      {h:"מקצוע ותיאור", p:[
        "לפני מקצוע או תפקיד: I'm a teacher (אני מורה). He's an engineer (הוא מהנדס). She's a really good cook (היא מבשלת ממש טובה).",
        "לפני תיאור ודבר: It's a good idea (זה רעיון טוב). It's a long trip (זה טיול ארוך). That's an interesting question (זו שאלה מעניינת).",
        "a פירושו ״אחד״, ולכן הוא נעלם כשיש הרבה: They're teachers (הם מורים). These are good ideas (אלה רעיונות טובים)."
      ]},
      {h:"ביטויים עם a", p:[
        "a lot of (הרבה), a few (כמה, לדברים שסופרים), a little (קצת, לדברים שלא סופרים).",
        "a אומר גם ״לכל״ או ״בכל״: once a week (פעם בשבוע), twice a day (פעמיים ביום), 30 dollars an hour (30 דולר לשעה), 100 kilometers an hour (100 קילומטר לשעה).",
        "בהתפעלות, אחרי What: What a beautiful day! (איזה יום יפה!) What a mess! (איזה בלגן!)",
        "ביטויים קבועים: Wait a minute (חכה רגע). Take a break (קח הפסקה). Have a look (תסתכל)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אין מילה ל״אחד, כלשהו״ לפני שם עצם, ולכן הראש משמיט אותה: I have car, It's good idea, She is nurse.",
        "הרגל שעוזר: אל תלמד מילה לבד. במקום car למד a car, ובמקום idea למד an idea. כך ה־a מגיעה מעצמה."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "It's good idea: מובן לגמרי, אבל מזוהה מיד עם דוברים של שפות בלי a, כמו עברית, רוסית וסינית.",
        "I'm good teacher: השומע יבין, אבל גם כשיש תיאור באמצע, ה־a נשארת. אומרים I'm a good teacher.",
        "I have a good news: השומע יבין, אבל news הוא דבר שלא סופרים, ולכן בלי a. אומרים I have good news."
      ]}
    ],
    bridges: [
      {h:"אני צריך טלפון חדש", e:"I need a new phone.", n:"מזכירים את הטלפון בפעם הראשונה, והשומע עוד לא יודע איזה. לכן a, והיא באה לפני התיאור: a new phone."},
      {h:"היא אחות", e:"She's a nurse.", n:"לפני מקצוע של אדם אחד תמיד a, גם אם בעברית אין שום מילה."},
      {h:"יש לי רעיון", e:"I have an idea.", n:"idea מתחילה בצליל ״אַי״, ולכן an."},
      {h:"פעם בשבוע", e:"once a week", n:"a כאן פירושה ״לכל״: פעם אחת לכל שבוע. בלי in: לא once in a week."},
      {h:"איזה יום יפה!", e:"What a beautiful day!", n:"״איזה…!״ של התפעלות הוא What a. התיאור והדבר באים אחריו, בלי is."},
      {h:"לפני שעה", e:"an hour ago", n:"ב־hour ה־h לא נשמעת, והמילה נשמעת ״אַוֶור״. לכן an, למרות האות h."}
    ],
    pairs: [
      {a:["I need a pen.","אני צריך עט (כלשהו)."], b:["I need the pen.","אני צריך את העט (המסוים)."], w:"a pen: כל עט יתאים, תן לי אחד. the pen: עט אחד מסוים, ושנינו יודעים איזה, למשל זה שהיה על השולחן. בעברית ההבדל הוא בין ״עט״ לבין ״העט״, ורק במקרה הראשון צריך להוסיף באנגלית מילה שבעברית לא קיימת."},
      {a:["a university","אוניברסיטה (הצליל ״יו״)"], b:["an umbrella","מטרייה (הצליל ״אַ״)"], w:"שתיהן מתחילות באות u, אבל האוזן שומעת דברים שונים: ״יוּניברסיטי״ לעומת ״אַמברלה״. לכן הולכים לפי הצליל ולא לפי האות."},
      {a:["She's a teacher.","היא מורה (המקצוע שלה)."], b:["She's the teacher.","היא המורה (המסוימת, של הכיתה)."], w:"a teacher אומר מה המקצוע שלה. the teacher אומר שהיא המורה המסוימת שדיברנו עליה."},
      {a:["I'd like a coffee.","אני רוצה (כוס) קפה."], b:["I like coffee.","אני אוהב קפה (באופן כללי)."], w:"a coffee הוא כוס אחת, כשמזמינים. coffee בלי כלום הוא המשקה באופן כללי."}
    ],
    examples: [
      {e:"I need a new phone.", h:"אני צריך טלפון חדש.", c:"tech"},
      {e:"She's a nurse.", h:"היא אחות.", c:"work", n:"לפני מקצוע של אדם אחד בא a. ״אחות״ בעברית באה לבד, באנגלית לא."},
      {e:"He's an engineer.", h:"הוא מהנדס.", c:"work"},
      {e:"I have an idea.", h:"יש לי רעיון.", c:"work"},
      {e:"It's a good question.", h:"זו שאלה טובה.", c:"learn"},
      {e:"We waited for an hour.", h:"חיכינו שעה.", c:"travel", n:"ה־h של hour לא נשמעת, והמילה מתחילה בצליל ״אָאוּ״. לכן an ולא a."},
      {e:"I go to the gym twice a week.", h:"אני הולך לחדר כושר פעמיים בשבוע.", c:"fun", n:"a פירושו כאן ״בכל״: twice a week הוא פעמיים בכל שבוע."},
      {e:"What a beautiful day!", h:"איזה יום יפה!", c:"daily"},
      {e:"Can I have a glass of water?", h:"אפשר לקבל כוס מים?", c:"food", n:"water לא סופרים, ולכן לא אומרים a water. כוס כן סופרים: a glass of water."},
      {e:"There's a bank on the corner.", h:"יש בנק בפינה.", c:"daily"},
      {e:"She works at a university.", h:"היא עובדת באוניברסיטה.", c:"learn", n:"university מתחילה באות u, אבל בצליל ״יוּ״, שהוא עיצור. לכן a ולא an."},
      {e:"I need an umbrella.", h:"אני צריך מטרייה.", c:"daily"},
      {e:"He has a lot of friends.", h:"יש לו הרבה חברים.", c:"friends"},
      {e:"It's a long trip.", h:"זה טיול ארוך.", c:"travel"},
      {e:"I'm looking for an apartment.", h:"אני מחפש דירה.", c:"home"},
      {e:"We have a meeting at ten.", h:"יש לנו ישיבה בעשר.", c:"work"},
      {e:"It costs 30 dollars an hour.", h:"זה עולה 30 דולר לשעה.", c:"work", n:"an פירושו כאן ״לכל״: 30 דולר לכל שעה. an ולא a, כי ה־h לא נשמעת."},
      {e:"She has an older brother.", h:"יש לה אח גדול.", c:"home"},
      {e:"I ate an apple and a banana.", h:"אכלתי תפוח ובננה.", c:"food"},
      {e:"That's an interesting idea.", h:"זה רעיון מעניין.", c:"work"},
      {e:"He's a really good cook.", h:"הוא מבשל ממש טוב.", c:"food"},
      {e:"I'd like a coffee, please.", h:"אני רוצה קפה, בבקשה.", c:"food", n:"coffee הוא חומר שלא סופרים, אבל כשמזמינים, a coffee פירושו ״כוס קפה אחת״."},
      {e:"Is this a good time to talk?", h:"זה זמן טוב לדבר?", c:"work"},
      {e:"I have a few questions.", h:"יש לי כמה שאלות.", c:"learn"},
      {e:"Wait a minute!", h:"רגע!", c:"daily"},
      {e:"I got an email from the bank.", h:"קיבלתי מייל מהבנק.", c:"tech", n:"email מתחילה בצליל של תנועה (״אִי״), ולכן an."},
      {e:"They live in a small town.", h:"הם גרים בעיירה קטנה.", c:"home"},
      {e:"She's an amazing teacher.", h:"היא מורה מדהימה.", c:"learn"},
      {e:"I need a day off.", h:"אני צריך יום חופש.", c:"work"},
      {e:"It's an honor to meet you.", h:"זה כבוד לפגוש אותך.", c:"friends", n:"ה־h של honor לא נשמעת, והמילה מתחילה בצליל ״אוֹ״. לכן an."},
      {e:"I have a funny video for you.", h:"יש לי סרטון מצחיק בשבילך.", c:"fun"},
      /* richer words, the same grammar */
      {e:"He works as an engineer for a small startup.", h:"הוא עובד כמהנדס בסטארטאפ קטן.", c:"work", r:1},
      {e:"It's an unusual solution.", h:"זה פתרון לא שגרתי.", c:"work", r:1},
      {e:"She has a talent for languages.", h:"יש לה כישרון לשפות.", c:"learn", r:1},
      {e:"I need a certificate from the university.", h:"אני צריך אישור מהאוניברסיטה.", c:"learn", r:1, n:"certificate הוא אישור אחד מתוך רבים, ולכן a. the university היא האוניברסיטה המסוימת שלך, ולכן the."},
      {e:"This is a temporary arrangement.", h:"זה סידור זמני.", c:"work", r:1},
      {e:"We have an hour before the flight.", h:"יש לנו שעה לפני הטיסה.", c:"travel", r:1},
      {e:"He's an honest politician.", h:"הוא פוליטיקאי ישר.", c:"daily", r:1},
      {e:"They want a European partner.", h:"הם רוצים שותף אירופי.", c:"work", r:1, n:"European מתחילה בצליל ״יו״, ולכן a, למרות שהאות הראשונה היא E."},
      {e:"It's an opportunity for both sides.", h:"זו הזדמנות לשני הצדדים.", c:"work", r:1},
      {e:"She has an MBA from London.", h:"יש לה תואר במנהל עסקים מלונדון.", c:"learn", r:1, n:"את MBA קוראים אם־בי־איי. הצליל הראשון הוא ״א״, ולכן an."},
      {e:"I have an idea for an app.", h:"יש לי רעיון לאפליקציה.", c:"tech", r:1},
      {e:"Is there a pharmacy near here?", h:"יש בית מרקחת קרוב לפה?", c:"daily", r:1}
    ]
  },
  {
    id: "the",
    name: "the, או בלי מילה",
    tag: "the door / the best / I love music",
    goal: "להשתמש ב־the לדבר מסוים ששני הצדדים יודעים עליו, ובלי שום מילה כשמדברים באופן כללי.",
    train: [["Close","v","פועל"],["the","rest","המסוים"],["door","rest","מה"]],
    hint: ["משהו מסוים ששנינו יודעים עליו (הזכרנו, ברור מהמצב, יש רק אחד)? the","באופן כללי (כלבים, קפה, החיים)? בלי שום מילה: I like dogs. Life is short","ביטויים קבועים בלי the: at home, to work, to bed, by bus"],
    dis: ["a","an","the","one"],
    chunks: [
      {e:"the …", h:"ה… (המסוים)", n:"השומע יודע על מה מדובר. אם הוא עלול לשאול ״איזה?״, כנראה צריך a."},
      {e:"the best / the first / the same", h:"הכי טוב / הראשון / אותו", n:"יש רק אחד שהוא הכי טוב, הראשון או אותו הדבר. השומע יודע איזה, ולכן תמיד the."},
      {e:"in the morning / in the evening", h:"בבוקר / בערב", n:"in the לחלקי היום, אבל at night בלי the."},
      {e:"at home / at work / to bed", h:"בבית / בעבודה / למיטה", n:"ביטויים קבועים. כך גם at school ו־go to bed."},
      {e:"I like … (dogs, coffee, music)", h:"אני אוהב … (באופן כללי)", n:"רבים (dogs) או דבר שלא סופרים (coffee, music), בלי שום מילה לפני."},
      {e:"the US / the UK", h:"ארצות הברית / בריטניה", n:"בשמות האלה יש מילה רגילה (States, Kingdom), ולכן the. לפני Israel או France אין the."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "the היא כמו ה׳ הידיעה: משהו מסוים, שגם אתה וגם השומע יודעים במה מדובר. Close the door (הדלת של החדר הזה). I see a dog. The dog is huge: בפעם הראשונה a, כי הכלב חדש בסיפור. בפעם השנייה the, כי כבר מכירים אותו."
      ]},
      {h:"מתי the", p:[
        "הדבר כבר הוזכר: I have a car. The car is red (יש לי מכונית. המכונית אדומה). בפעם השנייה השומע כבר יודע איזו.",
        "ברור מהמצב: Pass the salt (תעביר את המלח). Where's the bathroom? (איפה השירותים?) Turn off the lights (תכבה את האור). אין צורך להסביר איזה מלח.",
        "יש רק אחד כזה: the sun (השמש), the moon (הירח), the internet (האינטרנט), the president (הנשיא).",
        "הכי, הראשון, אותו, היחיד: the best, the first, the same, the only, the next."
      ]},
      {h:"בלי שום מילה: באופן כללי", p:[
        "כשמדברים על דברים באופן כללי, ברבים או על דברים שלא סופרים, באנגלית לא שמים שום מילה: I like dogs. Coffee is expensive. Life is short. Music helps me relax.",
        "בעברית לפעמים אומרים ״אני אוהב את הכלבים״ או ״החיים קצרים״ במובן כללי. באנגלית I like the dogs פירושו ״את הכלבים המסוימים האלה״, ו־The life is short נשמע מוזר."
      ]},
      {h:"שמות ומקומות", p:[
        "רוב השמות באים בלי the: מדינות וערים (Israel, London, Tel Aviv), אנשים (Daniel), חברות (Google) ושפות (English).",
        "אבל יש יוצאי דופן. מדינות ששמן הוא תיאור או צורת רבים: the US, the UK, the Netherlands. וגם שמות של נהרות ושל ימים: the Jordan River, the Dead Sea, the Mediterranean."
      ]},
      {h:"ביטויים קבועים", p:[
        "צירופים קבועים בלי the: at home (בבית), at work (בעבודה), go to school (ללכת לבית הספר), go to bed (ללכת לישון), by bus (באוטובוס), on Monday (ביום שני), next week (בשבוע הבא), last year (בשנה שעברה), at night (בלילה).",
        "צירופים קבועים עם the: in the morning (בבוקר), in the afternoon (אחר הצהריים), in the evening (בערב), the day after tomorrow (מחרתיים).",
        "ההבדל בין בית לבניין: He's at home אומר שהוא אצלו בבית, לא בעבודה ולא בחוץ. He's in the house אומר שהוא בתוך הבניין, למשל לא בחצר."
      ]},
      {h:"איך הוגים", p:[
        "the לפני צליל של עיצור נשמעת קצרה וחלשה, ״דֶה״: the book, the car.",
        "לפני צליל של תנועה היא נשמעת ״דִי״: the apple, the end, the hour (כי ה־h לא נשמעת).",
        "th כאן הוא הצליל הקולי של this ו־that. תרגול בנושא th בצלילים והגייה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "ה׳ הידיעה בעברית עובדת אחרת: ״החיים קצרים״, ״הבריאות הכי חשובה״. ולכן ישראלים מוסיפים the כשמדברים באופן כללי (The life is short, I love the music), או משמיטים אותה כשהיא צריכה לבוא (Close door)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I go to the home: השומע יחשוב על מוסד, למשל בית אבות. ״אני הולך הביתה״ הוא I go home, בלי to ובלי the.",
        "I play the football: השומע יבין, אבל לפני משחקי כדור אין the: I play football. לפני כלי נגינה הוא דווקא בא: I play the guitar.",
        "Close door: השומע יבין, אבל זה נשמע כמו אנגלית של שלט. אומרים Close the door, כי ברור איזו דלת."
      ]}
    ],
    bridges: [
      {h:"תסגור את הדלת", e:"Close the door.", n:"שניכם יודעים על איזו דלת מדובר: זו שבחדר. לכן the."},
      {h:"החיים קצרים", e:"Life is short.", n:"״החיים״ כאן הם החיים בכלל, של כולם. למשהו כללי לא מוסיפים the, גם אם בעברית יש ה׳."},
      {h:"אני אוהב כלבים", e:"I like dogs.", n:"כלבים בכלל, כל הכלבים: בלי the, ועם s של רבים."},
      {h:"הוא בבית", e:"He's at home.", n:"at home הוא ביטוי קבוע. גם כשבעברית אומרים ״בבית״, שמסתיר בתוכו ה׳, באנגלית אין the."},
      {h:"זה המקום הכי טוב", e:"It's the best place.", n:"יש רק מקום אחד שהוא הכי טוב, ולכן הוא תמיד מסוים: the best."},
      {h:"בבוקר", e:"in the morning", n:"לחלקי היום אומרים in the: in the morning, in the evening. יוצא דופן אחד: at night, בלי the."}
    ],
    pairs: [
      {a:["I like dogs.","אני אוהב כלבים (באופן כללי)."], b:["I like the dogs.","אני אוהב את הכלבים (האלה, המסוימים)."], w:"בלי the אתה מדבר על כלבים בכלל. עם the אתה מדבר על כלבים מסוימים, למשל אלה של השכן."},
      {a:["I need a pen.","אני צריך עט (כלשהו)."], b:["Can you pass the pen?","תעביר את העט? (זה שעל השולחן)"], w:"בפעם הראשונה, כל עט יעזור: a pen. כשמצביעים על עט מסוים שעל השולחן: the pen."},
      {a:["He's at home.","הוא בבית (שלו)."], b:["He's in the house.","הוא בתוך הבית (הבניין)."], w:"at home אומר ״אצלו בבית״, במובן של לא בעבודה ולא בחוץ. in the house אומר ״בתוך הבניין״, לא בחצר."},
      {a:["Coffee is good for you.","קפה בריא (באופן כללי)."], b:["The coffee here is great.","הקפה פה מעולה."], w:"קפה כמשקה, בכל העולם: בלי the. הקפה של המקום הזה: the coffee here."}
    ],
    examples: [
      {e:"Close the door, please.", h:"תסגור את הדלת, בבקשה.", c:"home"},
      {e:"Where's the bathroom?", h:"איפה השירותים?", c:"travel"},
      {e:"I have a car. The car is red.", h:"יש לי רכב. הרכב אדום.", c:"travel", n:"בפעם הראשונה המכונית חדשה לשומע: a car. בפעם השנייה הוא כבר יודע איזו: The car."},
      {e:"The sun is very strong today.", h:"השמש חזקה מאוד היום.", c:"daily"},
      {e:"It's the best pizza in town.", h:"זו הפיצה הכי טובה בעיר.", c:"food"},
      {e:"I like dogs.", h:"אני אוהב כלבים.", c:"home", n:"הכוונה לכלבים בכלל, לא לכלבים מסוימים, ולכן אין the."},
      {e:"Life is short.", h:"החיים קצרים.", c:"feel", n:"הכוונה לחיים בכלל. בעברית אומרים ״החיים״, ולכן קל להוסיף the בטעות."},
      {e:"Coffee is expensive here.", h:"קפה יקר פה.", c:"food"},
      {e:"The coffee here is great.", h:"הקפה פה מעולה.", c:"food", n:"here מבהיר שמדובר בקפה המסוים של המקום הזה, ולכן the."},
      {e:"He's at home.", h:"הוא בבית.", c:"home", n:"at home הוא צירוף קבוע בלי the. לא at the home."},
      {e:"I go to work by bus.", h:"אני נוסע לעבודה באוטובוס.", c:"travel", n:"שני צירופים קבועים בלי the: to work (לעבודה) ו־by bus (באוטובוס)."},
      {e:"I usually read in the morning.", h:"בדרך כלל אני קורא בבוקר.", c:"learn"},
      {e:"We're the first ones here.", h:"אנחנו הראשונים פה.", c:"friends"},
      {e:"Can you pass the salt?", h:"תוכל להעביר את המלח?", c:"food"},
      {e:"The internet is slow today.", h:"האינטרנט איטי היום.", c:"tech"},
      {e:"Music helps me relax.", h:"מוזיקה עוזרת לי להירגע.", c:"fun"},
      {e:"She lives in the US.", h:"היא גרה בארצות הברית.", c:"travel", n:"לפני שמות של מדינות לרוב אין the. the US יוצא דופן, כי בשם המלא יש States (מדינות)."},
      {e:"I live in Israel.", h:"אני גר בישראל.", c:"home", n:"לפני שם של מדינה לרוב אין the: Israel, France, Japan."},
      {e:"The meeting is on Monday.", h:"הישיבה ביום שני.", c:"work"},
      {e:"It's the same problem again.", h:"זו שוב אותה בעיה.", c:"work"},
      {e:"Is this the right way to the station?", h:"זו הדרך הנכונה לתחנה?", c:"travel"},
      {e:"I love the movies he makes.", h:"אני אוהב את הסרטים שהוא עושה.", c:"fun", n:"לא סרטים בכלל, אלא הסרטים שהוא עושה. ההמשך אומר אילו, ולכן the."},
      {e:"Kids need sleep.", h:"ילדים צריכים שינה.", c:"home", n:"הכוונה לילדים בכלל, בכל מקום, ולכן אין the. בעברית נגיד לפעמים ״הילדים״."},
      {e:"The kids are asleep.", h:"הילדים ישנים.", c:"home", n:"כאן מדובר בילדים מסוימים ששנינו מכירים, למשל הילדים שלנו, ולכן The."},
      {e:"English is the language of business.", h:"אנגלית היא שפת העסקים.", c:"learn", n:"לפני שם של שפה אין the. לפני language יש, כי ״של העסקים״ אומר איזו שפה."},
      {e:"Turn off the lights, please.", h:"כבה את האורות, בבקשה.", c:"home"},
      {e:"What's the name of this street?", h:"מה השם של הרחוב הזה?", c:"travel"},
      {e:"I'm going to bed.", h:"אני הולך לישון.", c:"daily", n:"to bed הוא צירוף קבוע, ופירושו ״לישון״. עם the הכוונה היא למיטה עצמה, כרהיט."},
      {e:"She's the only doctor in the village.", h:"היא הרופאה היחידה בכפר.", c:"work"},
      {e:"People are friendly here.", h:"האנשים פה ידידותיים.", c:"friends", n:"הכוונה לאנשים כאן באופן כללי, ולא לקבוצה מסוימת, ולכן אין the."},
      {e:"The end of the movie is sad.", h:"סוף הסרט עצוב.", c:"fun"},
      {e:"We love the Dead Sea.", h:"אנחנו אוהבים את ים המלח.", c:"travel"},
      /* richer words, the same grammar */
      {e:"The main problem is the budget.", h:"הבעיה העיקרית היא התקציב.", c:"work", r:1},
      {e:"Education is a basic right.", h:"חינוך הוא זכות בסיסית.", c:"learn", r:1, n:"חינוך באופן כללי, ולכן בלי the. The education in this school היה מדבר על החינוך שם."},
      {e:"The government supports small businesses.", h:"הממשלה תומכת בעסקים קטנים.", c:"work", r:1},
      {e:"The first impression is important.", h:"הרושם הראשוני חשוב.", c:"friends", r:1},
      {e:"Honesty is the best policy.", h:"יושר הוא המדיניות הטובה ביותר.", c:"feel", r:1},
      {e:"The internet is down again.", h:"האינטרנט שוב לא עובד.", c:"tech", r:1},
      {e:"The price of gas is very high.", h:"מחיר הדלק גבוה מאוד.", c:"daily", r:1},
      {e:"Technology changes the way we work.", h:"הטכנולוגיה משנה את הדרך שבה אנחנו עובדים.", c:"tech", r:1, n:"בעברית ״הטכנולוגיה״ עם ה״א, ובאנגלית מדברים עליה בכלל, ולכן בלי the."},
      {e:"The roof of the building is damaged.", h:"הגג של הבניין פגום.", c:"home", r:1},
      {e:"Patience is the key to good teaching.", h:"סבלנות היא המפתח להוראה טובה.", c:"learn", r:1},
      {e:"The sun rises at six.", h:"השמש זורחת בשש.", c:"daily", r:1},
      {e:"Nature is a great teacher.", h:"הטבע הוא מורה נהדר.", c:"travel", r:1}
    ]
  }
  ],
  traps: [
    {t:"art", h:"היא אחות.", w:"She is nurse.", o:["She's a nurse.","She is nurse.","She's an nurse."],
     y:"לפני מקצוע באנגלית באה a: She's a nurse. בעברית אין מילה כזו, ולכן מתפתים להשמיט אותה. דובר אנגלית יבין, אבל She is nurse נשמע מיד כמו אנגלית של מי שהשפה שלו בלי a. an בא רק לפני צליל של תנועה, ו־nurse מתחיל בעיצור."},
    {t:"art", h:"יש לי רעיון.", w:"I have a idea.", o:["I have an idea.","I have a idea.","I have idea."],
     y:"idea מתחילה בצליל של תנועה (״אַי״), ולכן an: an idea. a idea קשה להגייה ונשמע כמו טעות. I have idea חסר את a, ונשמע זר. ההגייה הנכונה: ״אַן אַיידיאה״."},
    {t:"art", h:"חיכינו שעה.", w:"We waited a hour.", o:["We waited an hour.","We waited a hour.","We waited hour."],
     y:"ב־hour ה־h לא נשמעת, והמילה מתחילה בצליל ״אַוּ״, ולכן an hour. קובע הצליל, לא האות. אותו דבר: an honor, an honest man. hour בלי כלום חסר את ״אחת״."},
    {t:"art", h:"זה רעיון טוב.", w:"It's good idea.", o:["It's a good idea.","It's good idea.","It's an good idea."],
     y:"לפני תיאור של דבר אחד באה a: It's a good idea. כאן a לפני good, ולכן a (צליל של עיצור), ולא an. It's good idea היא אחת הטעויות הכי מזוהות עם דוברי עברית."},
    {t:"art", h:"היא עובדת באוניברסיטה.", w:"She works at an university.", o:["She works at a university.","She works at an university.","She works at one the university."],
     y:"university מתחילה בצליל ״יוּ״, צליל של עיצור, ולכן a university, למרות שהאות הראשונה היא u. one the university שגוי, כי לפני דבר באה רק מילה אחת כזאת: a, the או one. (הביטוי at university, בלי a, קיים רק על מי שלומד שם.)"},
    {t:"art", h:"אני צריך מים.", w:"I need waters.", o:["I need some water.","I need waters.","I need an water."],
     y:"water הוא דבר שלא סופרים, ולכן לא בא אחרי a. אומרים I need water, I need some water, או a glass of water. מאותה סיבה אין גם waters, עם s. (במסעדה אפשר לשמוע a water, כלומר בקבוק אחד.) an water שגוי פעמיים: גם כי לא סופרים מים, וגם כי water מתחילה בצליל של עיצור (ו)."},
    {t:"the", h:"החיים קצרים.", w:"The life is short.", o:["Life is short.","The life is short.","A life is short."],
     y:"כשמדברים על דבר באופן כללי, באנגלית לא שמים the: Life is short. בעברית ״החיים״ עם ה׳ הידיעה, ולכן מתפתים להוסיף the. The life נשמע כמו ״החיים המסוימים האלה״. גם A life לא מתאים: הוא מדבר על חיים של אדם אחד, ולא על הרעיון הכללי."},
    {t:"the", h:"אני אוהב כלבים (באופן כללי).", w:"I like the dogs.", o:["I like dogs.","I like the dogs.","I like a dogs."],
     y:"כלבים באופן כללי: I like dogs, בלי the. I like the dogs נכון רק על כלבים מסוימים ששניכם מכירים, והשומע ישאל ״איזה כלבים?״. a dogs שגוי, כי a בא רק לפני אחד."},
    {t:"the", h:"תסגור את הדלת.", w:"Close door.", o:["Close the door.","Close door.","Close a door."],
     y:"הדלת המסוימת, שברור לשניכם על איזו מדובר: the door. Close door נשמע כמו אנגלית שבורה. Close a door פירושו ״תסגור דלת כלשהי״, וזה מוזר."},
    {t:"the", h:"הוא בבית.", w:"He's in the home.", o:["He's at home.","He's in the home.","He's at the home."],
     y:"״בבית״ במובן ״לא בחוץ, בבית שלו״ הוא ביטוי קבוע: at home, בלי the. in the home ו־at the home נשמעים כמו מוסד מסוים (למשל בית אבות)."},
    {t:"the", h:"אני גר בישראל.", w:"I live in the Israel.", o:["I live in Israel.","I live in the Israel.","I live at Israel."],
     y:"רוב שמות המדינות והערים באים בלי the: in Israel, in London. רק מעטים עם the, כמו the US ו־the UK. at Israel שגוי, כי לפני מדינה או עיר באה in."},
    {t:"the", h:"זה המקום הכי טוב.", w:"It's best place.", o:["It's the best place.","It's best place.","It's a best place."],
     y:"לפני ״הכי״ (best, biggest, most…) באה the: the best place. יש רק מקום אחד שהוא הכי טוב, ולכן הוא מסוים. a best שגוי. בלי the,\u200F It's best place נשמע שבור."}
  ],
  choose: [
    {t:"art", s:"He's ___ doctor.", o:["a","an","(בלי מילה)"], y:"התשובה: a. לפני מקצוע באה a, ו־doctor מתחיל בצליל של עיצור. an בא לפני צליל של תנועה, ובלי שום מילה המשפט חסר: בעברית אומרים ״הוא רופא״, ובאנגלית ״הוא אחד מהרופאים״."},
    {t:"art", s:"I have ___ idea.", o:["an","a","the"], y:"התשובה: an. idea מתחילה בצליל של תנועה, ״אַי״, ולכן an ולא a. the הייתה אומרת ״הרעיון המסוים שדיברנו עליו״. בדיבור המילים מתחברות: ״אֶנַיידיה״."},
    {t:"art", s:"We waited for ___ hour.", o:["an","a","(בלי מילה)"], y:"התשובה: an. ב־hour ה־h לא נשמעת. המילה נשמעת ״אַוֶור״, כלומר מתחילה בתנועה, ולכן an ולא a. בלי מילה בכלל חסר ״אחת״: חיכינו שעה אחת. אותו דבר: an honor, an hour ago."},
    {t:"art", s:"It's ___ good question.", o:["a","an","(בלי מילה)"], y:"התשובה: a. מדובר בשאלה אחת, ולכן צריך a, גם כשיש תיאור באמצע. הצליל שאחריה הוא ״ג״ של good, עיצור, ולכן a ולא an. בלי מילה (It's good question) זו אחת הטעויות הכי מזוהות עם דוברי עברית."},
    {t:"art", s:"I go there twice ___ week.", o:["a","the","one"], y:"התשובה: a. ״פעמיים בשבוע״ = twice a week, ו־a כאן פירושה ״לכל״. twice the week ו־twice one week לא אומרים. כך גם three times a day, once a month."},
    {t:"art", s:"There's ___ university near my house.", o:["a","an","(בלי מילה)"], y:"התשובה: a. university מתחילה בצליל ״יוּ״, עיצור, ולכן a ולא an, למרות האות u. בלי שום מילה המשפט חסר, כי מדובר באוניברסיטה אחת, ואפשר לספור אוניברסיטאות."},
    {t:"art", s:"What ___ beautiful day!", o:["a","an","the"], y:"התשובה: a. ״איזה…!״ = What a …! beautiful מתחילה בצליל ״ב״, עיצור, ולכן a ולא an. the לא באה בביטוי הזה, כי מתפעלים מיום אחד ולא מצביעים על יום מסוים. כך גם What a mess! What a great idea!"},
    {t:"the", s:"Please close ___ door.", o:["the","a","(בלי מילה)"], y:"התשובה: the. זו הדלת שבחדר, ושניכם יודעים איזו. a door הייתה אומרת ״דלת כלשהי״, וזה מוזר כשיש רק אחת. בלי מילה בכלל (close door) זה נשמע כמו אנגלית שבורה, כי לפני דבר אחד שסופרים תמיד צריכה לבוא מילה קטנה."},
    {t:"the", s:"I love ___ music. (באופן כללי)", o:["(בלי מילה)","the","a"], y:"התשובה: בלי מילה: I love music. מוזיקה באופן כללי באה בלי the. the music היא מוזיקה מסוימת, ו־a music שגוי, כי music לא סופרים."},
    {t:"the", s:"___ sun is very strong today.", o:["The","A","(בלי מילה)"], y:"התשובה: The. יש רק שמש אחת, ולכן היא תמיד מסוימת: the sun. A sun הייתה אומרת ״שמש כלשהי״, כאילו יש כמה. בלי מילה בכלל המשפט נשמע שבור. כך גם the moon, the internet, the world."},
    {t:"the", s:"He's at ___ now.", o:["home","the home","a home"], y:"התשובה: home. at home הוא ביטוי קבוע, בלי the. the home ו־a home שגויים בביטוי הזה. באותו אופן: at work, go to bed, go to school."},
    {t:"the", s:"It's ___ best restaurant in town.", o:["the","a","(בלי מילה)"], y:"התשובה: the. לפני ״הכי״ (best) באה the. a best שגוי, ובלי מילה נשמע זר. כך גם the biggest, the first, the most important."},
    {t:"the", s:"I live in ___.", o:["Israel","the Israel","a Israel"], y:"התשובה: Israel. רוב שמות המדינות באים בלי the. the Israel ו־a Israel שגויים. יוצאות דופן: the US, the UK, the Netherlands."},
    {t:"the", s:"She lives in ___ US.", o:["the","a","(בלי מילה)"], y:"התשובה: the. the US (ארצות הברית) היא אחת המדינות שבאות עם the, כמו the UK. a US שגוי, ובלי מילה נשמע חסר."}
  ],
  meaning: [
    {t:"art", e:"I need a pen.", o:["אני צריך עט כלשהו","אני צריך את העט המסוים","אני צריך עטים"], y:"a pen פירושו עט אחד, כל עט שהוא. את העט המסוים: the pen. עטים ברבים: pens. a מתאים כשכל עט יעזור לך."},
    {t:"art", e:"She's a teacher.", o:["היא מורה (זה המקצוע שלה)","היא המורה (המסוימת)","היא מלמדת עכשיו"], y:"a לפני מקצוע מתארת מה היא. ״המורה המסוימת״ הוא She's the teacher, ו״מלמדת עכשיו״ הוא She's teaching."},
    {t:"art", e:"It costs 20 dollars an hour.", o:["זה עולה 20 דולר לשעה","זה עלה 20 דולר לפני שעה","זה לוקח שעה ועולה 20"], y:"an hour אחרי מחיר פירושו ״לשעה״. אותו דבר: once a week (פעם בשבוע), 100 kilometers an hour."},
    {t:"art", e:"What a day!", o:["איזה יום! (מתיש או מדהים)","מה היום?","איזה יום היום בשבוע?"], y:"What a …! מביע התפעלות, לטוב או לרע. ״איזה יום היום?״ הוא What day is it today? האינטונציה מספרת אם היום היה טוב או רע."},
    {t:"the", e:"I like the dogs.", o:["אני אוהב את הכלבים האלה (המסוימים)","אני אוהב כלבים באופן כללי","אני אוהב כלב אחד"], y:"the dogs הם כלבים מסוימים ששנינו מכירים. כלבים באופן כללי: I like dogs, בלי the. בעברית ״אני אוהב את הכלבים״ יכול להיות כללי, ובאנגלית the תמיד מסוים."},
    {t:"the", e:"He's at home.", o:["הוא בבית (שלו)","הוא בתוך בניין כלשהו","הוא בדרך הביתה"], y:"at home הוא ביטוי קבוע: בבית, לא בחוץ. ״בדרך הביתה״ הוא on his way home. באותו אופן at work ו־at school, בלי the. ״בתוך בניין כלשהו״ הוא He's in a building."},
    {t:"the", e:"Pass the salt.", o:["תעביר את המלח (שעל השולחן)","תעביר מלח כלשהו","תעבור ליד המלח"], y:"the salt הוא המלח המסוים, שברור לשניכם על איזה מדובר. pass כאן פירושו ״להעביר ליד״. כך מבקשים ליד שולחן אוכל, ומוסיפים please."},
    {t:"the", e:"It's the same problem.", o:["זו אותה בעיה","זו בעיה דומה","זו הבעיה הראשונה"], y:"the same פירושו ״אותו, אותה״. ״דומה״ הוא similar, ו״הראשונה״ הוא the first. לדוגמה: It's the same problem again (שוב אותה בעיה)."}
  ],
  scene: {
    who: "Josh · friend on the phone",
    intro: "ספר לג׳וש על הדירה, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: a כשמזכירים משהו בפעם הראשונה, the כשהוא כבר ידוע, ובלי שום מילה כשמדברים באופן כללי.",
    q: [
      {e:"So, you found an apartment?", h:"ענה שכן, ואמור איזו.", m:"Yes! I found a small apartment in Brooklyn."},
      {e:"Nice! What's it like?", h:"תאר דבר אחד או שניים בדירה.", m:"It has a big kitchen and a balcony."},
      {e:"Cool. And the neighborhood?", h:"ספר מה יש בשכונה.", m:"There's a park and a great café on the corner."},
      {e:"Is the café good?", h:"ענה על בית הקפה המסוים.", m:"Yes, the coffee there is amazing."},
      {e:"You and your coffee! Do you like it that much?", h:"ספר מה אתה אוהב באופן כללי.", m:"I love coffee. And I like quiet places."},
      {e:"When can I visit?", h:"הצע זמן.", m:"Come on Saturday, in the afternoon."}
    ]
  }
});
