/* World 1, unit 6: a, an or the. a / an for one, new or any; the for the one we both know; no article for things in general. */
window.UNITS.push({
  id: "u1f", world: 1, order: 6,
  chapter: "עולם 1 · נחיתה",
  title: "a, an או the",
  story: "מצאת דירה בברוקלין, ואתה מספר לג'וש, חבר, בטלפון: מה יש בדירה, מה ראית בשכונה, ומה אתה אוהב באופן כללי. בסוף היחידה תדע מתי a, מתי the, ומתי בלי שום מילה, וזה יישמע טבעי.",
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
      {e:"a … / an …", h:"… (אחד, כלשהו)", n:"an לפני צליל של תנועה."},
      {e:"I'm a …", h:"אני … (מקצוע)"},
      {e:"What a …!", h:"איזה …!"},
      {e:"once a week / twice a day", h:"פעם בשבוע / פעמיים ביום"},
      {e:"a lot of …", h:"הרבה …"},
      {e:"a few … / a little …", h:"כמה … / קצת …"},
      {e:"30 dollars an hour", h:"30 דולר לשעה"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "a (או an) פירושו ״אחד, אחד כלשהו״. משתמשים בו כשמזכירים משהו בפעם הראשונה, כשלא חשוב או לא ידוע איזה בדיוק, ולפני מקצוע: I bought a phone. I need a pen. She's a nurse.",
        "בעברית אין מילה כזו, ולכן זו אחת הטעויות הכי מזוהות עם ישראלים: I bought new phone, She is nurse."
      ]},
      {h:"איך בונים את זה", p:[
        "§a / an + one thing you can count",
        "רק לפני דבר אחד שאפשר לספור: a car, a book, an idea.",
        "לא לפני רבים (a cars שגוי), ולא לפני דברים שלא סופרים, כמו water, money, advice, information, traffic: a water שגוי. במקומם: some water, a glass of water."
      ]},
      {h:"a או an: לפי הצליל", p:[
        "an לפני צליל של תנועה: an apple, an idea, an email, an hour (ה־h לא נשמעת), an honor, an MBA (״אֶם״).",
        "a לפני צליל של עיצור: a car, a university (״יוּ״), a European (״יוּ״), a one-way ticket (״וואן״).",
        "קובע הצליל, לא האות. ולכן an university ו־a hour שגויים."
      ]},
      {h:"מקצוע ותיאור", p:[
        "I'm a teacher. He's an engineer. She's a really good cook.",
        "It's a good idea. It was a great trip. That's an interesting question.",
        "אבל ברבים, בלי a: They're teachers. These are good ideas."
      ]},
      {h:"ביטויים עם a", p:[
        "a lot of (הרבה), a few (כמה, לדברים שסופרים), a little (קצת, לדברים שלא סופרים).",
        "תדירות ומחיר: once a week, twice a day, 30 dollars an hour, 100 kilometers an hour.",
        "התפעלות: What a beautiful day! What a mess!",
        "Wait a minute. Take a break. Have a look."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אין מילה ל״אחד, כלשהו״ לפני שם עצם, ולכן הראש משמיט אותה: I have car, It's good idea, She is nurse.",
        "וכשכבר זוכרים, בוחרים לפי האות ולא לפי הצליל: an university, a hour."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "It's good idea: מובן לגמרי, אבל מזוהה מיד עם דוברים של שפות בלי a, כמו עברית, רוסית וסינית.",
        "I have car: מובן, נשמע זר.",
        "an university: נשמע כמו טעות קטנה, אבל בולטת."
      ]}
    ],
    bridges: [
      {h:"קניתי טלפון חדש", e:"I bought a new phone.", n:"a: אחד, בפעם הראשונה"},
      {h:"היא אחות", e:"She's a nurse.", n:"a לפני מקצוע"},
      {h:"יש לי רעיון", e:"I have an idea.", n:"an לפני צליל של תנועה"},
      {h:"פעם בשבוע", e:"once a week", n:"a = ב… (לכל)"},
      {h:"איזה יום יפה!", e:"What a beautiful day!", n:"What a …!"},
      {h:"לפני שעה", e:"an hour ago", n:"an: ה־h לא נשמעת"}
    ],
    pairs: [
      {a:["I need a pen.","אני צריך עט (כלשהו)."], b:["I need the pen.","אני צריך את העט (המסוים)."], w:"a: כל עט שהוא. the: עט מסוים ששנינו יודעים עליו."},
      {a:["a university","אוניברסיטה (הצליל ״יו״)"], b:["an umbrella","מטרייה (הצליל ״אַ״)"], w:"שתיהן מתחילות באות u, אבל הצליל שונה, ולכן a ו־an."},
      {a:["She's a teacher.","היא מורה (המקצוע שלה)."], b:["She's the teacher.","היא המורה (המסוימת, של הכיתה)."], w:"a מציינת מקצוע או אחת מרבות. the מציינת מישהי מסוימת."},
      {a:["I'd like a coffee.","אני רוצה (כוס) קפה."], b:["I like coffee.","אני אוהב קפה (באופן כללי)."], w:"a coffee היא כוס אחת, בבית קפה. coffee בלי כלום הוא קפה באופן כללי."}
    ],
    examples: [
      {e:"I bought a new phone.", h:"קניתי טלפון חדש.", c:"tech"},
      {e:"She's a nurse.", h:"היא אחות.", c:"work", n:"a לפני מקצוע."},
      {e:"He's an engineer.", h:"הוא מהנדס.", c:"work"},
      {e:"I have an idea.", h:"יש לי רעיון.", c:"work"},
      {e:"It's a good question.", h:"זו שאלה טובה.", c:"learn"},
      {e:"We waited for an hour.", h:"חיכינו שעה.", c:"travel", n:"an hour: ה־h לא נשמעת."},
      {e:"I go to the gym twice a week.", h:"אני הולך לחדר כושר פעמיים בשבוע.", c:"fun", n:"a week = בשבוע."},
      {e:"What a beautiful day!", h:"איזה יום יפה!", c:"daily"},
      {e:"Can I have a glass of water?", h:"אפשר לקבל כוס מים?", c:"food", n:"water לא סופרים, אבל כוס כן."},
      {e:"There's a bank on the corner.", h:"יש בנק בפינה.", c:"daily"},
      {e:"She works at a university.", h:"היא עובדת באוניברסיטה.", c:"learn", n:"a university: הצליל ״יו״."},
      {e:"I need an umbrella.", h:"אני צריך מטרייה.", c:"daily"},
      {e:"He has a lot of friends.", h:"יש לו הרבה חברים.", c:"friends"},
      {e:"It was a great trip.", h:"זה היה טיול מעולה.", c:"travel"},
      {e:"I'm looking for an apartment.", h:"אני מחפש דירה.", c:"home"},
      {e:"We have a meeting at ten.", h:"יש לנו ישיבה בעשר.", c:"work"},
      {e:"It costs 30 dollars an hour.", h:"זה עולה 30 דולר לשעה.", c:"work", n:"an hour = לשעה."},
      {e:"She has an older brother.", h:"יש לה אח גדול.", c:"home"},
      {e:"I ate an apple and a banana.", h:"אכלתי תפוח ובננה.", c:"food"},
      {e:"That's an interesting idea.", h:"זה רעיון מעניין.", c:"work"},
      {e:"He's a really good cook.", h:"הוא מבשל ממש טוב.", c:"food"},
      {e:"I'd like a coffee, please.", h:"אני רוצה קפה, בבקשה.", c:"food", n:"a coffee = כוס קפה."},
      {e:"Is this a good time to talk?", h:"זה זמן טוב לדבר?", c:"work"},
      {e:"I have a few questions.", h:"יש לי כמה שאלות.", c:"learn"},
      {e:"Wait a minute!", h:"רגע!", c:"daily"},
      {e:"I got an email from the bank.", h:"קיבלתי מייל מהבנק.", c:"tech", n:"an email: צליל של תנועה."},
      {e:"They live in a small town.", h:"הם גרים בעיירה קטנה.", c:"home"},
      {e:"She's an amazing teacher.", h:"היא מורה מדהימה.", c:"learn"},
      {e:"I need a day off.", h:"אני צריך יום חופש.", c:"work"},
      {e:"It's an honor to meet you.", h:"זה כבוד לפגוש אותך.", c:"friends", n:"an honor: ה־h שקטה."},
      {e:"I saw a funny video yesterday.", h:"ראיתי סרטון מצחיק אתמול.", c:"fun"}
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
      {e:"the …", h:"ה… (המסוים)"},
      {e:"the best / the first / the same", h:"הכי טוב / הראשון / אותו"},
      {e:"in the morning / in the evening", h:"בבוקר / בערב"},
      {e:"at home / at work / to bed", h:"בבית / בעבודה / למיטה", n:"בלי the."},
      {e:"I like … (dogs, coffee, music)", h:"אני אוהב … (באופן כללי)", n:"בלי the."},
      {e:"the US / the UK", h:"ארצות הברית / בריטניה", n:"עם the, אבל Israel בלי."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "the הוא כמו ה׳ הידיעה: משהו מסוים, שהשומע יודע על איזה מדובר. Close the door (הדלת של החדר הזה). I saw a dog. The dog was huge (הכלב שכבר הזכרתי)."
      ]},
      {h:"מתי the", p:[
        "כבר הזכרנו: I bought a car. The car is red.",
        "ברור מהמצב: Pass the salt. Where's the bathroom? Turn off the lights.",
        "יש רק אחד: the sun, the moon, the internet, the president.",
        "הכי, הראשון, אותו, היחיד: the best, the first, the same, the only, the next."
      ]},
      {h:"בלי שום מילה: באופן כללי", p:[
        "כשמדברים על דברים באופן כללי, ברבים או על דברים שלא סופרים, באנגלית לא שמים שום מילה: I like dogs. Coffee is expensive. Life is short. Music helps me relax.",
        "בעברית לפעמים אומרים ״אני אוהב את הכלבים״ או ״החיים קצרים״ במובן כללי. באנגלית I like the dogs פירושו ״את הכלבים המסוימים האלה״, ו־The life is short נשמע מוזר."
      ]},
      {h:"שמות ומקומות", p:[
        "רוב השמות באים בלי the: Israel, London, Tel Aviv, Daniel, Google, English.",
        "אבל: the US, the UK, the Netherlands, ושמות של ימים ונהרות: the Dead Sea, the Mediterranean, the Jordan River."
      ]},
      {h:"ביטויים קבועים", p:[
        "בלי the: at home, at work, go to work, go to school, go to bed, by bus, by car, on Monday, next week, last year, at night.",
        "עם the: in the morning, in the afternoon, in the evening, the day after tomorrow.",
        "He's at home (בבית שלו). He's in the house (בתוך הבניין)."
      ]},
      {h:"איך הוגים", p:[
        "the לפני צליל של עיצור נשמע ״דְה״ חלש: the book, the car.",
        "לפני צליל של תנועה נשמע ״דִי״: the apple, the end, the hour.",
        "th כאן הוא הצליל הקולי של this ו־that. תרגול בנושא th בצלילים והגייה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "ה׳ הידיעה בעברית עובדת אחרת: ״החיים קצרים״, ״הבריאות הכי חשובה״. ולכן ישראלים מוסיפים the כשמדברים באופן כללי (The life is short, I love the music), או משמיטים אותו כשצריך (Close door)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "The life is short: נשמע כמו ״החיים המסוימים האלה״, מוזר.",
        "I like the dogs (כשרצית כלבים בכלל): השומע ישאל ״איזה כלבים?״.",
        "Close door: מובן, נשמע כמו פקודה של אנגלית שבורה."
      ]}
    ],
    bridges: [
      {h:"תסגור את הדלת", e:"Close the door.", n:"הדלת המסוימת"},
      {h:"החיים קצרים", e:"Life is short.", n:"כללי: בלי the"},
      {h:"אני אוהב כלבים", e:"I like dogs.", n:"כללי: בלי the"},
      {h:"הוא בבית", e:"He's at home.", n:"at home, בלי the"},
      {h:"זה המקום הכי טוב", e:"It's the best place.", n:"the לפני הכי"},
      {h:"בבוקר", e:"in the morning", n:"עם the"}
    ],
    pairs: [
      {a:["I like dogs.","אני אוהב כלבים (באופן כללי)."], b:["I like the dogs.","אני אוהב את הכלבים (האלה, המסוימים)."], w:"בלי the: כל הכלבים בעולם. עם the: הכלבים מסוימים ששנינו מכירים."},
      {a:["I need a pen.","אני צריך עט (כלשהו)."], b:["Can you pass the pen?","תעביר את העט? (זה שעל השולחן)"], w:"a לכל אחד מסוגו. the למסוים, שברור מהמצב."},
      {a:["He's at home.","הוא בבית (שלו)."], b:["He's in the house.","הוא בתוך הבית (הבניין)."], w:"at home הוא ביטוי קבוע: בבית, לא בחוץ. in the house מתאר מיקום בתוך בניין מסוים."},
      {a:["Coffee is good for you.","קפה בריא (באופן כללי)."], b:["The coffee here is great.","הקפה פה מעולה."], w:"קפה באופן כללי: בלי the. הקפה המסוים של המקום: the."}
    ],
    examples: [
      {e:"Close the door, please.", h:"תסגור את הדלת, בבקשה.", c:"home"},
      {e:"Where's the bathroom?", h:"איפה השירותים?", c:"travel"},
      {e:"I bought a car. The car is red.", h:"קניתי רכב. הרכב אדום.", c:"travel", n:"קודם a, ואחר כך the."},
      {e:"The sun is very strong today.", h:"השמש חזקה מאוד היום.", c:"daily"},
      {e:"It's the best pizza in town.", h:"זו הפיצה הכי טובה בעיר.", c:"food"},
      {e:"I like dogs.", h:"אני אוהב כלבים.", c:"home", n:"כללי: בלי the."},
      {e:"Life is short.", h:"החיים קצרים.", c:"feel", n:"כללי: בלי the."},
      {e:"Coffee is expensive here.", h:"קפה יקר פה.", c:"food"},
      {e:"The coffee here is great.", h:"הקפה פה מעולה.", c:"food", n:"הקפה המסוים של המקום: the."},
      {e:"He's at home.", h:"הוא בבית.", c:"home", n:"at home בלי the."},
      {e:"I go to work by bus.", h:"אני נוסע לעבודה באוטובוס.", c:"travel", n:"to work, by bus: בלי the."},
      {e:"I usually read in the morning.", h:"בדרך כלל אני קורא בבוקר.", c:"learn"},
      {e:"We're the first ones here.", h:"אנחנו הראשונים פה.", c:"friends"},
      {e:"Can you pass the salt?", h:"תוכל להעביר את המלח?", c:"food"},
      {e:"The internet is slow today.", h:"האינטרנט איטי היום.", c:"tech"},
      {e:"Music helps me relax.", h:"מוזיקה עוזרת לי להירגע.", c:"fun"},
      {e:"She lives in the US.", h:"היא גרה בארצות הברית.", c:"travel", n:"the US עם the."},
      {e:"I live in Israel.", h:"אני גר בישראל.", c:"home", n:"Israel בלי the."},
      {e:"The meeting is on Monday.", h:"הישיבה ביום שני.", c:"work"},
      {e:"It's the same problem again.", h:"זו שוב אותה בעיה.", c:"work"},
      {e:"Is this the right way to the station?", h:"זו הדרך הנכונה לתחנה?", c:"travel"},
      {e:"I love the movies he makes.", h:"אני אוהב את הסרטים שהוא עושה.", c:"fun", n:"הסרטים המסוימים שלו: the."},
      {e:"Kids need sleep.", h:"ילדים צריכים שינה.", c:"home", n:"כללי."},
      {e:"The kids are asleep.", h:"הילדים ישנים.", c:"home", n:"הילדים שלנו: the."},
      {e:"English is the language of business.", h:"אנגלית היא שפת העסקים.", c:"learn", n:"English בלי the."},
      {e:"Turn off the lights, please.", h:"כבה את האורות, בבקשה.", c:"home"},
      {e:"What's the name of this street?", h:"מה השם של הרחוב הזה?", c:"travel"},
      {e:"I'm going to bed.", h:"אני הולך לישון.", c:"daily", n:"to bed בלי the."},
      {e:"She's the only doctor in the village.", h:"היא הרופאה היחידה בכפר.", c:"work"},
      {e:"People are friendly here.", h:"האנשים פה ידידותיים.", c:"friends", n:"כללי: בלי the."},
      {e:"The end of the movie was sad.", h:"סוף הסרט היה עצוב.", c:"fun"},
      {e:"We saw the Dead Sea.", h:"ראינו את ים המלח.", c:"travel"}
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
    {t:"art", h:"היא עובדת באוניברסיטה.", w:"She works at an university.", o:["She works at a university.","She works at an university.","She works at university."],
     y:"university מתחילה בצליל ״יוּ״, צליל של עיצור, ולכן a university, למרות שהאות הראשונה היא u. at university בלי a אומרים בבריטניה על מי שלומד שם, לא על מי שעובד שם."},
    {t:"art", h:"אני צריך מים.", w:"I need a water.", o:["I need some water.","I need a water.","I need an water."],
     y:"water הוא דבר שלא סופרים, ולכן לא בא אחרי a. אומרים I need water, I need some water, או a glass of water. a water אפשרי רק כשמזמינים בקבוק במסעדה, וגם אז נשמע לא רשמי."},
    {t:"the", h:"החיים קצרים.", w:"The life is short.", o:["Life is short.","The life is short.","A life is short."],
     y:"כשמדברים על דבר באופן כללי, באנגלית לא שמים the: Life is short. בעברית ״החיים״ עם ה׳ הידיעה, ולכן מתפתים להוסיף the. The life נשמע כמו ״החיים המסוימים האלה״."},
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
    {t:"art", s:"He's ___ doctor.", o:["a","an","the"], y:"התשובה: a. לפני מקצוע באה a, ו־doctor מתחיל בצליל של עיצור. an בא לפני צליל של תנועה, ו־the הייתה אומרת ״הרופא המסוים״."},
    {t:"art", s:"I have ___ idea.", o:["an","a","the"], y:"התשובה: an. idea מתחילה בצליל של תנועה, ולכן an. the הייתה אומרת ״הרעיון המסוים״. an idea נשמע ״אַן אַיידיאה״, והמילים מתחברות."},
    {t:"art", s:"We waited for ___ hour.", o:["an","a","(בלי מילה)"], y:"התשובה: an. ב־hour ה־h לא נשמעת, והצליל הראשון הוא תנועה, ולכן an. בלי מילה חסר ״אחת״. אותו דבר: an honor, an hour ago."},
    {t:"art", s:"It's ___ good question.", o:["a","an","(בלי מילה)"], y:"התשובה: a. לפני תיאור של דבר אחד באה a, ו־good מתחיל בעיצור. בלי מילה נשמע זר. It's good idea היא אחת הטעויות הכי מזוהות עם דוברי עברית."},
    {t:"art", s:"I go there twice ___ week.", o:["a","the","one"], y:"התשובה: a. פעמיים בשבוע: twice a week. a כאן פירושו ״לכל״. the week ו־one week לא מתאימים בביטוי הזה."},
    {t:"art", s:"She studies at ___ university.", o:["a","an","the"], y:"התשובה: a. university מתחילה בצליל ״יו״, עיצור, ולכן a. the הייתה מתאימה רק אם מדובר באוניברסיטה מסוימת ששנינו יודעים עליה."},
    {t:"art", s:"What ___ beautiful day!", o:["a","an","the"], y:"התשובה: a. ״איזה…!״ = What a …! לפני beautiful (צליל של עיצור) באה a. What a mess! What a great idea! What a day!"},
    {t:"the", s:"Please close ___ door.", o:["the","a","(בלי מילה)"], y:"התשובה: the. הדלת המסוימת, שברור לשניכם על איזו מדובר. a הייתה אומרת ״דלת כלשהי״. כשהמצב מבהיר על מה מדובר, the."},
    {t:"the", s:"I love ___ music. (באופן כללי)", o:["(בלי מילה)","the","a"], y:"התשובה: בלי מילה: I love music. מוזיקה באופן כללי באה בלי the. the music היא מוזיקה מסוימת, ו־a music שגוי, כי music לא סופרים."},
    {t:"the", s:"___ sun is very strong today.", o:["The","A","(בלי מילה)"], y:"התשובה: The. יש רק שמש אחת, ולכן the sun. a sun הייתה אומרת ״שמש כלשהי״. כך גם the moon, the internet, the world."},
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
    {t:"the", e:"He's at home.", o:["הוא בבית (שלו)","הוא בתוך בניין כלשהו","הוא בדרך הביתה"], y:"at home הוא ביטוי קבוע: בבית, לא בחוץ. ״בדרך הביתה״ הוא on his way home. באותו אופן at work ו־at school, בלי the."},
    {t:"the", e:"Pass the salt.", o:["תעביר את המלח (שעל השולחן)","תעביר מלח כלשהו","תעבור ליד המלח"], y:"the salt הוא המלח המסוים, שברור לשניכם על איזה מדובר. pass כאן פירושו ״להעביר ליד״. כך מבקשים ליד שולחן אוכל, ומוסיפים please."},
    {t:"the", e:"It's the same problem.", o:["זו אותה בעיה","זו בעיה דומה","זו הבעיה הראשונה"], y:"the same פירושו ״אותו, אותה״. ״דומה״ הוא similar, ו״הראשונה״ הוא the first. לדוגמה: It's the same problem again (שוב אותה בעיה)."}
  ],
  scene: {
    who: "Josh · friend on the phone",
    intro: "ספר לג'וש על הדירה, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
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
