/* World 2, unit 3: plans. going to for plans and evidence; be + -ing for arrangements; will for decisions now, promises, offers and predictions. */
window.UNITS.push({
  id: "u2c", world: 2, order: 4,
  chapter: "עולם 2 · התמקמות",
  title: "לתכנן",
  story: "אתה מתכנן עם נועה, חברה מהעבודה, את סוף השבוע הארוך. מה כבר החלטתם, מה תחליטו עכשיו, מה תבטיח להביא, ומה לדעתך יקרה עם מזג האוויר. בסוף היחידה תדבר על העתיד בלי להתלבט בין going to לבין will.",
  goals: [
    "לספר על תוכניות שכבר החלטת: I'm going to visit my parents.",
    "לספר על פגישות שנקבעו: I'm meeting Dana at six.",
    "להחליט, להבטיח ולהציע ברגע הדיבור: I'll have the pasta. I'll call you.",
    "לנבא ולהביע דעה על העתיד: I think it'll rain. She's going to love it.",
    "לבחור בין going to לבין will לפי המשמעות"
  ],
  coach: "World 2 (A2), unit 'Plans': be going to + base verb for plans and intentions decided before speaking (I'm going to visit my parents) and for predictions from present evidence (Look at those clouds; it's going to rain), questions and negatives with be, gonna in speech; present continuous for fixed arrangements (I'm meeting Dana at six); will / 'll / won't for decisions made at the moment of speaking (I'll have the pasta; I'll get it), promises, offers (I'll help you; Shall I…?), requests (Will you…?) and predictions or opinions (I think it'll rain; I don't think he'll come; She'll probably be late); time phrases (tomorrow, next week, in two days). Typical Hebrew-speaker errors: 'I going to', 'I'm going to visiting', 'I don't going to', 'I will to call', 'I'll calling', 'I think he won't come' (less natural than I don't think he'll come), 'after two days' for in two days, 'I want the pasta' to a waiter, will for a plan already made.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "gt",
    name: "תוכנית: going to",
    tag: "I'm going to… / Are you going to…?",
    goal: "לספר על תוכניות שכבר החלטת עליהן, ועל מה שעומד לקרות לפי מה שרואים עכשיו.",
    time: "future",
    train: [["I'm","be","אני + am"],["going to","ing","תוכנית"],["visit","v","פועל בבסיס"],["my parents","rest","השאר"],["this weekend","time","זמן"]],
    hint: ["תוכנית שכבר החלטת עליה לפני הרגע הזה? am, is, are + going to + פועל בבסיס","שאלה: be קופץ (Are you going to…?). שלילה: not אחרי be (I'm not going to…)","פגישה שכבר נקבעה, עם שעה ומקום? be + ing: I'm meeting Dana at six","רואים עכשיו סימן שמשהו יקרה? going to: It's going to rain"],
    dis: ["will","to","do","going"],
    chunks: [
      {e:"I'm going to …", h:"אני הולך ל… / מתכוון ל…", n:"לפני מקום הוא ״הולך ל…״ (I'm going to the gym). לפני פועל הוא ״מתכוון ל…״ (I'm going to call)."},
      {e:"Are you going to …?", h:"אתה מתכוון ל…?", n:"שאלה על התוכנית של מישהו, לא בקשה."},
      {e:"I'm not going to …", h:"אני לא מתכוון ל…", n:"כך מספרים על החלטה לא לעשות משהו."},
      {e:"What are you going to do?", h:"מה אתה הולך לעשות?"},
      {e:"It's going to rain.", h:"עומד לרדת גשם.", n:"אומרים כשרואים סימן: עננים, רוח."},
      {e:"I'm meeting … at …", h:"קבעתי עם … ב…", n:"פגישה שכבר נקבעה: I'm meeting Dana at six. לפני שעה בא תמיד at."},
      {e:"in two days / next week / this weekend", h:"בעוד יומיים / בשבוע הבא / בסוף השבוע הזה", n:"in לפני משך, אבל next ו־this באים בלי שום מילה לפניהם."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "going to ואחריו פועל מתאר תוכנית או כוונה שכבר החלטת עליה, לפני הרגע הזה: I'm going to visit my parents this weekend. She's going to start a new job.",
        "going to מתאר גם משהו שעומד לקרות לפי מה שרואים עכשיו: Look at those clouds. It's going to rain."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + am / is / are + going to + פועל בבסיס",
        "am, is או are משתנה לפי מי שעושה (I'm, she's, they're). going to נשאר תמיד אותו דבר, ומתפקד כמו ״הולך ל…״ בעברית. אחריו הפועל כמו במילון: I'm going to call him.",
        "כל החלקים חובה: I going to (בלי be) ו־I'm going to calling (עם ing) שבורים."
      ]},
      {h:"שאלה ושלילה", p:[
        "בשאלה, am, is או are קופצים קדימה: Are you going to apply? (אתה מתכוון להגיש מועמדות?) What are you going to do? (מה אתה מתכוון לעשות?) Is it going to be expensive? (זה עומד להיות יקר?)",
        "בשלילה, not בא אחריהם: I'm not going to buy it (אני לא מתכוון לקנות את זה). She isn't going to like this (היא לא תאהב את זה).",
        "אין כאן do. I don't going to שגוי, כי am כבר נמצא במשפט: I'm not going to."
      ]},
      {h:"פגישות שנקבעו: be + ing", p:[
        "כשמשהו כבר קבוע, עם שעה, מקום או אנשים נוספים, באנגלית משתמשים הרבה פעמים ב־be + ing: I'm meeting Dana at six. We're flying to Rome on Friday. What time are you leaving?",
        "בעברית ״קבעתי עם דנה בשש״ או ״אנחנו טסים ביום שישי״. באנגלית זה נשמע הכי טבעי עם be + ing."
      ]},
      {h:"מילות זמן לעתיד", p:[
        "מילות זמן לעתיד: tomorrow (מחר), tonight (הערב), this weekend (בסוף השבוע הזה), next week (בשבוע הבא), next month (בחודש הבא), soon (בקרוב). לפני next לא שמים in.",
        "in two days (בעוד יומיים): in ואחריו משך. after two days פירושו ״אחרי שעברו יומיים״ מנקודה אחרת בסיפור, ולא מעכשיו."
      ]},
      {h:"איך זה נשמע", p:[
        "בדיבור going to לפני פועל נשמע gonna (״גֶנֶה״): I'm gonna call you later. כותבים going to, ושומעים gonna.",
        "לפני מקום (I'm going to the gym) זה לא gonna: כאן go הוא ״ללכת״, ו־to הוא ״ל…״."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש עתיד אחד (״אבקר״) לכל מצב, ולכן ישראלים בוחרים will לכל דבר. אבל I will visit my parents this weekend, על משהו שכבר תכננת, נשמע כמו החלטה שהתקבלה עכשיו, או כמו הבטחה.",
        "ועוד: going to נראה כמו ״הולך ל…״, ולכן מפתה להשתמש בו רק כשבאמת הולכים לאן שהוא. אבל ב־I'm going to sleep well tonight (אני אישן טוב הלילה) אין שום הליכה. זו כוונה או תחזית."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I'm going to home: השומע יבין, אבל לפני home אין to. אומרים I'm going home.",
        "Tomorrow I go to the doctor: נשמע כמו לוח זמנים של רכבת. על תוכנית אישית אומרים I'm going to the doctor tomorrow."
      ]}
    ],
    bridges: [
      {h:"אני הולך לבקר את ההורים בסוף השבוע", e:"I'm going to visit my parents this weekend.", n:"ההחלטה כבר התקבלה, ולכן going to. בעברית ״את ההורים״, ובאנגלית אומרים של מי: my parents."},
      {h:"מה אתה מתכנן לעשות?", e:"What are you going to do?", n:"are עובר לפני you. כל השאר נשאר במקום."},
      {h:"עומד לרדת גשם", e:"It's going to rain.", n:"רואים עננים עכשיו, ויודעים מה עומד לקרות. למזג אוויר צריך It."},
      {h:"קבעתי עם דנה בשש", e:"I'm meeting Dana at six.", n:"״קבעתי עם״ הוא פגישה עם שעה ידועה. באנגלית מתארים אותה עם ing, כאילו היא כבר בדרך."},
      {h:"אני לא מתכוון לקנות את זה", e:"I'm not going to buy it.", n:"not נכנס אחרי am. אחרי going to הפועל כמו במילון: buy."},
      {h:"בעוד יומיים", e:"in two days", n:"in כאן פירושה ״בעוד״, ונספרת מעכשיו. after two days היה ״יומיים אחרי״ משהו אחר."}
    ],
    pairs: [
      {a:["I'm going to call him.","אני הולך להתקשר אליו (תכננתי)."], b:["I'll call him.","אתקשר אליו (החלטתי עכשיו, או מבטיח)."], w:"I'm going to: התוכנית כבר הייתה לי בראש לפני השיחה. I'll: ההחלטה נולדה עכשיו, תוך כדי שאנחנו מדברים, או שאני מבטיח."},
      {a:["I'm going to the gym.","אני הולך לחדר כושר (עכשיו, או בתוכנית)."], b:["I go to the gym.","אני הולך לחדר כושר (הרגל)."], w:"I'm going: אני בדרך, או שזה בתוכנית להיום. I go: זה ההרגל שלי. אחרי שתיהן בא to the gym."},
      {a:["It's going to rain.","עומד לרדת גשם (רואים עננים)."], b:["It'll rain tomorrow.","מחר ירד גשם (תחזית)."], w:"going to: אני רואה עננים. will: קראתי תחזית, או שזו הדעה שלי. בשני המקרים ירד גשם, רק הסיבה שאני יודע שונה."},
      {a:["in two days","בעוד יומיים (מעכשיו)"], b:["two days ago","לפני יומיים (מעכשיו)"], w:"in מסתכלת קדימה ובאה לפני הזמן: in two days הוא ״בעוד יומיים״. ago מסתכלת אחורה ובאה אחרי הזמן: two days ago הוא ״לפני יומיים״. המקום במשפט הפוך מהעברית דווקא ב־ago, ושם רוב הטעויות."}
    ],
    examples: [
      {e:"I'm going to visit my parents this weekend.", h:"אני הולך לבקר את ההורים שלי בסוף השבוע.", c:"home"},
      {e:"She's going to start a new job next month.", h:"היא מתחילה עבודה חדשה בחודש הבא.", c:"work"},
      {e:"We're going to buy a new car.", h:"אנחנו הולכים לקנות רכב חדש.", c:"travel"},
      {e:"What are you going to do tomorrow?", h:"מה אתה הולך לעשות מחר?", c:"fun"},
      {e:"I'm not going to eat dessert tonight.", h:"אני לא מתכוון לאכול קינוח הערב.", c:"food"},
      {e:"Are you going to apply for the job?", h:"אתה מתכוון להגיש מועמדות לעבודה?", c:"work"},
      {e:"It's going to rain. Take an umbrella.", h:"עומד לרדת גשם. קח מטרייה.", c:"daily"},
      {e:"They're going to get married in June.", h:"הם מתחתנים ביוני.", c:"friends"},
      {e:"I'm going to learn Python this year.", h:"השנה אני הולך ללמוד פייתון.", c:"tech"},
      {e:"He's going to call you back in ten minutes.", h:"הוא יחזור אליך בעוד עשר דקות.", c:"work"},
      {e:"We're going to have a baby!", h:"אנחנו עומדים להיות הורים!", c:"home"},
      {e:"I'm going to take a short break.", h:"אני הולך לקחת הפסקה קצרה.", c:"work"},
      {e:"Is it going to be expensive?", h:"זה הולך להיות יקר?", c:"food"},
      {e:"Look at the traffic! We're going to be late.", h:"תראה את הפקקים! אנחנו הולכים לאחר.", c:"travel", n:"רואים את הפקק ומבינים מה יקרה. כשיש סימן ברור עכשיו, אומרים going to ולא will."},
      {e:"I'm meeting Dana at six.", h:"קבעתי עם דנה בשש.", c:"friends", n:"הפגישה כבר נקבעה עם דנה, ויש שעה. לתוכנית סגורה כזאת אפשר להשתמש ב־be + ing."},
      {e:"We're flying to Rome on Friday.", h:"אנחנו טסים לרומא ביום שישי.", c:"travel"},
      {e:"What time are you leaving?", h:"באיזו שעה אתה יוצא?", c:"travel"},
      {e:"I'm not going to tell anyone.", h:"אני לא מתכוון לספר לאף אחד.", c:"friends"},
      {e:"She's going to love this gift.", h:"היא הולכת לאהוב את המתנה הזאת.", c:"feel"},
      {e:"They're going to open a new branch in Haifa.", h:"הם הולכים לפתוח סניף חדש בחיפה.", c:"work"},
      {e:"How long are you going to stay?", h:"כמה זמן אתה מתכוון להישאר?", c:"travel"},
      {e:"I'm going to fix it tonight.", h:"אני הולך לתקן את זה הערב.", c:"tech"},
      {e:"Are you going to watch the game?", h:"אתה מתכוון לראות את המשחק?", c:"fun"},
      {e:"I'm going to cook pasta for dinner.", h:"אני הולך לבשל פסטה לארוחת ערב.", c:"food"},
      {e:"We're going to move in two months.", h:"אנחנו עוברים דירה בעוד חודשיים.", c:"home", n:"in two months הוא ״בעוד חודשיים״. in לפני משך זמן פירושו ״בעוד״."},
      {e:"He's not going to like this.", h:"הוא לא הולך לאהוב את זה.", c:"feel"},
      {e:"I'm gonna call you later.", h:"אני אתקשר אליך אחר כך.", c:"friends", n:"gonna הוא איך ש־going to נשמע בדיבור מהיר. שומעים את זה הרבה, אבל לא כותבים את זה במייל רשמי."},
      {e:"Where are you going to stay?", h:"איפה אתם מתכוונים להתאכסן?", c:"travel"},
      {e:"I'm going to start studying for the exam.", h:"אני הולך להתחיל ללמוד למבחן.", c:"learn"},
      {e:"Who's going to drive?", h:"מי הולך לנהוג?", c:"travel"},
      {e:"The kids are going to sleep at their grandparents' house.", h:"הילדים יישנו אצל סבא וסבתא.", c:"home"},
      /* richer words, the same grammar */
      {e:"We're going to launch the product in March.", h:"אנחנו הולכים להשיק את המוצר במרץ.", c:"work", r:1},
      {e:"I'm going to apply for the position.", h:"אני מתכוון להגיש מועמדות לתפקיד.", c:"work", r:1},
      {e:"They're going to renovate the whole building.", h:"הם הולכים לשפץ את כל הבניין.", c:"home", r:1},
      {e:"Are you going to accept the offer?", h:"אתה מתכוון לקבל את ההצעה?", c:"work", r:1},
      {e:"He isn't going to change his mind.", h:"הוא לא ישנה את דעתו.", c:"friends", r:1},
      {e:"The company is going to hire ten people.", h:"החברה הולכת לגייס עשרה אנשים.", c:"work", r:1},
      {e:"I'm going to confront him about it.", h:"אני מתכוון להתעמת איתו על זה.", c:"feel", r:1},
      {e:"We're not going to ignore this complaint.", h:"אנחנו לא נתעלם מהתלונה הזאת.", c:"work", r:1},
      {e:"She's going to specialize in education.", h:"היא מתכוונת להתמחות בחינוך.", c:"learn", r:1},
      {e:"How are you going to convince them?", h:"איך אתה מתכוון לשכנע אותם?", c:"work", r:1},
      {e:"This decision is going to affect everyone.", h:"ההחלטה הזאת הולכת להשפיע על כולם.", c:"work", r:1},
      {e:"I'm going to replace my old laptop.", h:"אני הולך להחליף את המחשב הישן שלי.", c:"tech", r:1}
    ]
  },
  {
    id: "wil",
    name: "החלטה, הבטחה, תחזית: will",
    tag: "I'll… / It'll be… / Will you…?",
    goal: "להחליט ברגע הדיבור, להבטיח, להציע ולבקש, ולהגיד מה לדעתך יקרה.",
    time: "future",
    train: [["I'll","have","אני + will"],["call","v","פועל בבסיס"],["you","rest","השאר"],["tomorrow","time","זמן"]],
    hint: ["החלטה ברגע הזה, הבטחה או הצעה? will (בקיצור 'll) + פועל בבסיס","will לא משתנה ובלי to: I'll call, she'll call","שלילה: won't. שאלה: Will you…? הצעה: Shall I…?","דעה על העתיד: I think … will / I don't think … will"],
    dis: ["going","to","do","am"],
    chunks: [
      {e:"I'll …", h:"אני א… (החלטה עכשיו)", n:"אחריו הפועל כמו במילון: I'll call. I'll help."},
      {e:"I'll have the …", h:"אני אקח את ה… (הזמנה)", n:"כך מזמינים במסעדה, עם please בסוף."},
      {e:"I'll call you.", h:"אתקשר אליך.", n:"הבטחה. אפשר להוסיף זמן: I'll call you tomorrow."},
      {e:"I won't …", h:"לא א… (מבטיח)", n:"הבטחה שלא לעשות: I won't forget. I won't be late."},
      {e:"Will you …?", h:"תוכל …? / האם …?", n:"בדרך כלל בקשה: Will you help me?"},
      {e:"Don't worry, it'll be fine.", h:"אל תדאג, יהיה בסדר.", n:"it'll הוא הקיצור של it will, והוא נשמע ״אִיטְל״. ביטוי קבוע להרגעה."},
      {e:"Shall I …?", h:"ש…? (הצעה)", n:"ככה מציעים לעשות משהו בשביל מישהו: Shall I open the window? הוא מעט רשמי, ונפוץ יותר בבריטניה."},
      {e:"I think … will … / I don't think … will …", h:"אני חושב ש… / אני לא חושב ש…", n:"בשלילה ה־don't בא לפני think, ולא אחריו."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "will ואחריו פועל מתאר עתיד שלא תוכנן מראש: החלטה ברגע הדיבור (I'll have the pasta), הבטחה (I'll call you tomorrow), הצעה (I'll help you), בקשה (Will you help me?), ותחזית או דעה על העתיד (It'll be fine. I think she'll win)."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + will ('ll) + פועל בבסיס",
        "will הוא קרון שלא משתנה: I'll, she'll, they'll. אחריו הפועל בבסיס, בלי to: I'll call, לא I'll to call ולא I'll calling.",
        "בדיבור כמעט תמיד מקצרים: I'll, you'll, it'll, we'll.",
        "איך זה נשמע: I'll נשמע ״אַייל״, ובדיבור מהיר כמעט ״אָל״. אם אתה מתקשה לשמוע אותו, חפש את ההקשר: הפועל שאחריו בא בלי שום דבר לפניו."
      ]},
      {h:"שלילה ושאלה", p:[
        "השלילה של will היא won't, הקיצור של will not: I won't tell anyone (אני לא אספר לאף אחד). It won't take long (זה לא ייקח הרבה זמן).",
        "בשאלה, Will קופץ קדימה: Will it be ready by Friday? (זה יהיה מוכן עד יום שישי?) Will you help me? (תעזור לי?)",
        "הצעה: Shall I…? או Should I…?: Shall I open the window? (שאפתח את החלון?)."
      ]},
      {h:"דעה על העתיד", p:[
        "כשמנחשים מה יקרה: I think it'll rain (אני חושב שירד גשם). She'll probably be late (היא כנראה תאחר). Maybe I'll join you (אולי אצטרף אליכם).",
        "בשלילה מזיזים את ה״לא״ ל־think: I don't think he'll come. I think he won't come אפשרי, אבל פחות טבעי.",
        "probably בא אחרי will (She'll probably…), ו־maybe בתחילת המשפט."
      ]},
      {h:"going to או will", p:[
        "תוכנית שכבר החלטת עליה: going to. החלטה עכשיו, הבטחה, הצעה: will.",
        "§כבר החלטתי קודם → I'm going to call him",
        "§מחליט עכשיו, מבטיח או מציע → I'll call him",
        "בתחזית על העתיד שתיהן נכונות. going to מתאים במיוחד כשרואים סימן עכשיו, למשל Look at the clouds! It's going to rain."
      ]},
      {h:"במסעדה ובחנות", p:[
        "I'll have the pasta, please. I'll take this one. אלה החלטות ברגע הזה, ולכן will.",
        "I want the pasta נכון דקדוקית, אבל נשמע חד מול מלצר.","במלון ובחנות זה אותו דבר: I'll pay by card (אשלם בכרטיס). We'll take two tickets (ניקח שני כרטיסים). בעברית אומרים ״אני אקח״, גם כן בעתיד, ולכן כאן התרגום הישיר דווקא עובד."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אתקשר״ היא מילה אחת. באנגלית יש שני חלקים: 'll ו־call, ולכן יוצא I will to call (כמו ״הולך ל…״) או I'll calling.",
        "ועוד: בעברית משתמשים בעתיד גם כדי לבקש: ״תתקשר אליי״. באנגלית זה לא will אלא הוראה, בלי מי שעושה: Call me. ובנימוס: Can you call me?"
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I'll call you when I will arrive: השומע יבין, אבל אחרי when אין will, גם כשמדברים על העתיד. אומרים I'll call you when I arrive (אתקשר כשאגיע).",
        "I'll be there: השומע ישמע הבטחה ויסמוך עליה. אם אתה לא בטוח, אמור I'll try to be there.",
        "Will you go out tonight?: נשמע כמו בקשה או הזמנה. אם רק רוצים לדעת מה התוכניות, אומרים Are you going out tonight?"
      ]}
    ],
    bridges: [
      {h:"אני אקח את הפסטה", e:"I'll have the pasta.", n:"כשמזמינים במסעדה מחליטים ברגע זה, ולכן I'll. ״לקחת״ מנה הוא בדרך כלל have. take נפוץ יותר בחנות: I'll take this one."},
      {h:"אתקשר אליך מחר", e:"I'll call you tomorrow.", n:"הבטחה: I'll. אחריו call כמו במילון, בלי to."},
      {h:"יהיה בסדר", e:"It'll be fine.", n:"״יהיה בסדר״ בלי מי. באנגלית מוסיפים It, ו־be נשאר כמו במילון."},
      {h:"לא אספר לאף אחד", e:"I won't tell anyone.", n:"won't הוא הקיצור של will not. אחריו anyone ולא nobody, כדי לא לשלול פעמיים."},
      {h:"שאפתח את החלון?", e:"Shall I open the window?", n:"Shall I פירושו ״אתה רוצה שאני…?״. באמריקה שומעים יותר Should I או Do you want me to."},
      {h:"אני לא חושב שהוא יבוא", e:"I don't think he'll come.", n:"ה״לא״ עובר ל־think, ו־will נשאר חיובי: I don't think he'll."}
    ],
    pairs: [
      {a:["I'll have the fish.","אני אקח את הדג (מזמין עכשיו)."], b:["I'm having fish tonight.","הערב אני אוכל דג (תוכנית)."], w:"I'll have: אני מסתכל בתפריט ומחליט עכשיו. I'm having: כבר החלטתי מה יהיה הערב."},
      {a:["Will you help me?","תעזור לי? (בקשה)"], b:["Are you going to help me?","אתה מתכוון לעזור לי? (שאלה על תוכנית)"], w:"Will you help me מבקש ממך לעזור. Are you going to help me רק שואל אם זה בתוכנית שלך, ויכול להישמע חסר סבלנות."},
      {a:["I won't go.","לא אלך (החלטה או הבטחה)."], b:["I'm not going to go.","אני לא מתכוון ללכת (תוכנית)."], w:"I won't נשמע כמו החלטה נחרצת, לפעמים אפילו סירוב. I'm not going to רק מספר שזה לא בתוכנית."},
      {a:["I think she'll win.","אני חושב שהיא תנצח."], b:["I don't think she'll win.","אני לא חושב שהיא תנצח."], w:"בעברית אומרים ״אני חושב שהיא לא תנצח״ או ״אני לא חושב שהיא תנצח״. באנגלית מעדיפים כמעט תמיד את השנייה."}
    ],
    examples: [
      {e:"I'll have the pasta, please.", h:"אני אקח את הפסטה, בבקשה.", c:"food"},
      {e:"I'll call you tomorrow.", h:"אתקשר אליך מחר.", c:"friends"},
      {e:"Don't worry, it'll be fine.", h:"אל תדאג, יהיה בסדר.", c:"feel"},
      {e:"I won't tell anyone.", h:"לא אספר לאף אחד.", c:"friends"},
      {e:"Will you help me with this?", h:"תעזור לי עם זה?", c:"work"},
      {e:"I think it'll rain later.", h:"אני חושב שירד גשם אחר כך.", c:"daily"},
      {e:"She'll probably be late.", h:"היא כנראה תאחר.", c:"work", n:"probably (כנראה) בא בין will לבין הפועל: She'll probably be."},
      {e:"The phone's ringing. I'll get it.", h:"הטלפון מצלצל. אני אענה.", c:"home", n:"הטלפון צלצל הרגע, וההחלטה לענות נולדה ברגע זה. לכן I'll ולא I'm going to."},
      {e:"I'll send you the file in five minutes.", h:"אשלח לך את הקובץ בעוד חמש דקות.", c:"work"},
      {e:"Will it be ready by Friday?", h:"זה יהיה מוכן עד יום שישי?", c:"work"},
      {e:"Shall I open the window?", h:"שאפתח את החלון?", c:"home"},
      {e:"I don't think he'll come.", h:"אני לא חושב שהוא יבוא.", c:"friends"},
      {e:"You'll love this place.", h:"אתה תאהב את המקום הזה.", c:"travel"},
      {e:"I'll be there in ten minutes.", h:"אהיה שם בעוד עשר דקות.", c:"travel"},
      {e:"It won't take long.", h:"זה לא ייקח הרבה זמן.", c:"daily"},
      {e:"I'll pay for the coffee.", h:"אני אשלם על הקפה.", c:"food", n:"I'll היא הדרך הרגילה להציע משהו: ״אני אשלם״. I pay לא נשמע כמו הצעה."},
      {e:"Maybe I'll join you later.", h:"אולי אצטרף אליכם אחר כך.", c:"friends"},
      {e:"The new version will be faster.", h:"הגרסה החדשה תהיה מהירה יותר.", c:"tech"},
      {e:"I promise I'll be on time.", h:"אני מבטיח שאגיע בזמן.", c:"work"},
      {e:"What will you do if it rains?", h:"מה תעשה אם ירד גשם?", c:"fun"},
      {e:"I'll help you carry the bags.", h:"אעזור לך לסחוב את התיקים.", c:"home"},
      {e:"Robots will do a lot of our jobs.", h:"רובוטים יעשו הרבה מהעבודות שלנו.", c:"tech"},
      {e:"I'll think about it.", h:"אחשוב על זה.", c:"work"},
      {e:"Will you marry me?", h:"תתחתני איתי?", c:"feel"},
      {e:"It'll be cold tonight.", h:"יהיה קר הלילה.", c:"daily"},
      {e:"I'll try my best.", h:"אעשה כמיטב יכולתי.", c:"learn"},
      {e:"We'll see.", h:"נראה.", c:"feel", n:"ביטוי קבוע: ״נראה״. אומרים אותו כשעוד לא החלטנו, או כשלא רוצים להתחייב."},
      {e:"I'll check and get back to you.", h:"אבדוק ואחזור אליך.", c:"work"},
      {e:"The store won't be open on Sunday.", h:"החנות לא תהיה פתוחה ביום ראשון.", c:"daily"},
      {e:"He'll be 40 next year.", h:"הוא יהיה בן 40 בשנה הבאה.", c:"home"},
      {e:"I'll take this one.", h:"אני אקח את זה.", c:"fun", n:"ככה אומרים למוכר מה בחרת: ״אני אקח את זה״. ההחלטה נופלת ברגע זה, ולכן I'll."},
      /* richer words, the same grammar */
      {e:"The results will surprise you.", h:"התוצאות יפתיעו אותך.", c:"work", r:1},
      {e:"I'll look into it and get back to you.", h:"אבדוק את זה ואחזור אליך.", c:"work", r:1},
      {e:"We won't reach an agreement today.", h:"לא נגיע להסכם היום.", c:"work", r:1},
      {e:"Will the new law affect small businesses?", h:"החוק החדש ישפיע על עסקים קטנים?", c:"work", r:1},
      {e:"I'll take responsibility for the mistake.", h:"אקח אחריות על הטעות.", c:"feel", r:1},
      {e:"This investment will pay off eventually.", h:"ההשקעה הזאת תשתלם בסופו של דבר.", c:"work", r:1},
      {e:"He won't admit that he's wrong.", h:"הוא לא יודה שהוא טועה.", c:"friends", r:1, n:"won't כאן הוא סירוב: הוא לא מוכן להודות, גם לא בעתיד."},
      {e:"Artificial intelligence will change education.", h:"בינה מלאכותית תשנה את החינוך.", c:"learn", r:1},
      {e:"I'll share my screen in a second.", h:"אשתף את המסך שלי עוד רגע.", c:"tech", r:1},
      {e:"They'll probably extend the deadline.", h:"הם כנראה יאריכו את המועד האחרון.", c:"work", r:1},
      {e:"You won't regret this trip.", h:"לא תתחרט על הטיול הזה.", c:"travel", r:1},
      {e:"I'll remind you an hour before the flight.", h:"אזכיר לך שעה לפני הטיסה.", c:"travel", r:1}
    ]
  }
  ],
  traps: [
    {t:"gt", h:"אני הולך לבקר את ההורים בסוף השבוע (כבר תכננתי).", w:"I going to visit my parents this weekend.", o:["I'm going to visit my parents this weekend.","I going to visit my parents this weekend.","I'm going to visiting my parents this weekend."],
     y:"going to תמיד צריך לפניו am, is או are. ב־I going to חסר ה־am, וזה נשמע שבור. אחרי going to הפועל בא כמו במילון (visit), ולכן going to visiting שגוי. בדיבור שומעים I'm gonna visit, וזה אותו דבר בדיוק."},
    {t:"gt", h:"עומד לרדת גשם.", w:"Is going to rain.", o:["It's going to rain.","Is going to rain.","It going to rain."],
     y:"על מזג אוויר פותחים באנגלית ב־It: It's going to rain. בעברית ״עומד לרדת גשם״ לא צריך שום מילה במקום It, ולכן מתפתים לדלג עליו. It going to חסר את is."},
    {t:"gt", h:"מה אתה הולך לעשות מחר?", w:"What you going to do tomorrow?", o:["What are you going to do tomorrow?","What you going to do tomorrow?","What do you going to do tomorrow?"],
     y:"בשאלה, be קופץ לפני מי שעושה: What are you going to do? בלי are המשפט חסר קרון. do לא בא עם going to. בדיבור מהיר שומעים Whatcha gonna do, אבל המבנה המלא כולל are."},
    {t:"gt", h:"אני לא מתכוון לקנות את זה.", w:"I don't going to buy it.", o:["I'm not going to buy it.","I don't going to buy it.","I'm not going to bought it."],
     y:"השלילה של going to: not אחרי be: I'm not going to buy it. don't לא בא עם going to. אחרי going to בא הפועל בבסיס (buy), לא bought."},
    {t:"gt", h:"אנחנו עוברים דירה בעוד חודשיים.", w:"We're moving after two months.", o:["We're moving in two months.","We're moving after two months.","We're moving two months later."],
     y:"״בעוד חודשיים״ מעכשיו: in two months. after two months פירושו ״אחרי שעברו חודשיים מאירוע אחר״, ו־two months later מספר על משהו שקרה חודשיים אחרי משהו אחר בסיפור. בעברית ״אחרי״ ו״בעוד״ קרובים, ובאנגלית ההבדל חשוב."},
    {t:"gt", h:"קבעתי עם דנה בשש.", w:"I'm meet Dana at six.", o:["I'm meeting Dana at six.","I'm meet Dana at six.","I'm meeting with Dana in six."],
     y:"לפגישה שנקבעה: be + ing: I'm meeting Dana at six. I'm meet מערבב be עם פועל בבסיס. in six פירושו ״בעוד שש (שעות?)״ ולא ״בשש״: לשעה אומרים at six."},
    {t:"wil", h:"אני אקח את הפסטה (במסעדה).", w:"I want the pasta.", o:["I'll have the pasta, please.","I want the pasta.","I will to have the pasta."],
     y:"במסעדה מזמינים עם will: I'll have the pasta, please. זו החלטה ברגע ההזמנה. I want the pasta נכון דקדוקית, אבל נשמע חד מול מלצר. I will to have שגוי כי אחרי will אין to."},
    {t:"wil", h:"אתקשר אליך מחר.", w:"I will to call you tomorrow.", o:["I'll call you tomorrow.","I will to call you tomorrow.","I'll calling you tomorrow."],
     y:"אחרי will בא הפועל בבסיס, בלי to ובלי ing: I'll call you. בעברית ״אתקשר״ היא מילה אחת, ולכן מתפתים להוסיף to, כמו ב־going to. I'll calling מערבב שני מבנים."},
    {t:"wil", h:"לא אספר לאף אחד.", w:"I will not to tell anyone.", o:["I won't tell anyone.","I will not to tell anyone.","I don't will tell anyone."],
     y:"השלילה של will: won't (will not), ואחריו הפועל בבסיס: I won't tell anyone. to לא בא אחרי will. don't לא בא עם will, כי will הוא קרון שמקבל not בעצמו."},
    {t:"wil", h:"אני לא חושב שהוא יבוא.", w:"I not think he will come.", o:["I don't think he'll come.","I not think he will come.","I don't think he will to come."],
     y:"באנגלית ה־not עובר ל־think: I don't think he'll come. I not think חסר את do. אחרי will אין to. בעברית ״אני לא חושב ש…״ בנוי באותו אופן, ולכן זה דווקא קל, אם זוכרים את do."},
    {t:"wil", h:"יהיה בסדר.", w:"Will be okay.", o:["It'll be fine.","Will be okay.","It will fine."],
     y:"באנגלית משפט חייב להתחיל במישהו או במשהו: It'll be fine (או It'll be okay). Will be okay חסר את It. It will fine חסר את be: fine הוא תיאור, ותיאור צריך be."},
    {t:"wil", h:"שאפתח את החלון?", w:"I open the window?", o:["Shall I open the window?","I open the window?","Will I open the window?"],
     y:"הצעה לעשות משהו בשביל השני: Shall I…? (או Should I…?). I open the window? עם מנגינה של שאלה נשמע לא ברור. Will I open שואל אם זה יקרה בעתיד, ולא מציע."}
  ],
  choose: [
    {t:"gt", s:"I'm ___ to visit my parents this weekend.", o:["going","go","gonna to"], y:"התשובה: going. המבנה הוא be + going to + פועל: I'm going to visit. go לבד לא מתאים כאן, ו־gonna כבר כולל את to, ולכן gonna to שגוי."},
    {t:"gt", s:"Look at those clouds! It's going to ___.", o:["rain","raining","rains"], y:"התשובה: rain. אחרי going to הפועל תמיד כמו במילון: בלי ing (raining) ובלי s (rains). רואים עננים עכשיו, ולכן going to מתאים לתחזית."},
    {t:"gt", s:"___ you going to apply for the job?", o:["Are","Do","Will"], y:"התשובה: Are. בשאלה עם going to, המילה שעוברת קדימה היא am, is או are. עם you זה are. Do לא בא עם going to, ו־Will שגוי כי will ו־going to הן שתי דרכים נפרדות לומר עתיד, ולא מחברים אותן."},
    {t:"gt", s:"She ___ going to start a new job.", o:["is","are","will"], y:"התשובה: is. עם she,\u200F be הוא is. are מתאים ל־you, we, they, ו־will going to שגוי. going to תמיד צריך be לפניו, שמשתנה לפי מי שעושה."},
    {t:"gt", s:"I'm not going ___ buy it.", o:["to","for","(בלי מילה)"], y:"התשובה: to. going to הוא ביטוי אחד, ו־to חלק ממנו. for לא מתאים, ובלי to המבנה חסר. בדיבור מהיר זה נשמע gonna."},
    {t:"gt", s:"We're moving ___ two months.", o:["in","after","before"], y:"התשובה: in. ״בעוד חודשיים״ מעכשיו: in two months. after two months פירושו ״חודשיים אחרי״ אירוע אחר, ולא אחרי עכשיו. before two months הוא תרגום מילולי של ״לפני חודשיים״, שבאנגלית הוא two months ago."},
    {t:"gt", s:"I'm ___ Dana at six. (כבר קבענו)", o:["meeting","meet","met"], y:"התשובה: meeting. לפגישה שנקבעה: be + ing: I'm meeting Dana at six. I'm meet שגוי, ו־met הוא עבר."},
    {t:"wil", s:"I'll ___ you tomorrow.", o:["call","to call","calling"], y:"התשובה: call. אחרי will הפועל כמו במילון, ולכן to call ו־calling שגויים. אותו כלל כמו אחרי can ו־must. בעברית ״אתקשר״ היא מילה אחת, ובאנגלית אלה שתיים: I'll ו־call."},
    {t:"wil", s:"The phone's ringing. ___ get it!", o:["I'll","I'm going to","I"], y:"התשובה: I'll. ההחלטה נולדה ברגע הזה, כשהטלפון צלצל, ולכן will. going to מתאים לתוכנית מוקדמת, ו־I get it לבד נשמע כמו ״אני מבין״."},
    {t:"wil", s:"I ___ tell anyone. I promise.", o:["won't","don't will","willn't"], y:"התשובה: won't. I promise מסמן הבטחה, ובשלילה אומרים won't, הקיצור של will not. don't will לא קיים, כי will לא צריך את do. willn't נשמע הגיוני, אבל הקיצור הוא חריג: won't."},
    {t:"wil", s:"I don't think he ___ come.", o:["will","won't","is"], y:"התשובה: will. ה־not כבר נמצא ב־don't think, ולכן will נשאר חיובי. won't כאן יוצר שלילה כפולה, ו־is come שגוי."},
    {t:"wil", s:"___ I open the window? (אני מציע לפתוח)", o:["Shall","Will","Am"], y:"התשובה: Shall. הצעה לעשות משהו בשביל השני: Shall I…? (או Should I…?). Will I שואל על העתיד, ו־Am לא בא לפני פועל רגיל."},
    {t:"wil", s:"Don't worry, it ___ be fine.", o:["will","is","are"], y:"התשובה: will. מרגיעים לגבי העתיד: it will be fine. באפשרויות האחרות יוצא it is be או it are be, שני פעלי be ברצף, וזה לא אפשרי. אחרי will בא be כמו במילון."},
    {t:"wil", s:"She'll ___ be late.", o:["probably","probable","probably to"], y:"התשובה: probably. ״היא כנראה תאחר״: probably בא אחרי will ולפני הפועל. probable הוא תיאור של דבר (a probable result, תוצאה סבירה), ולא מתאים לפני פועל. probably to שגוי, כי אחרי will אין to."}
  ],
  meaning: [
    {t:"gt", e:"I'm meeting Dana at six.", o:["קבעתי עם דנה בשש","אני פוגש את דנה כל יום בשש","פגשתי את דנה בשש"], y:"be + ing עם שעה מסוימת מתאר פגישה שכבר נקבעה. ״כל יום״ היה I meet Dana at six every day, ו״פגשתי״ הוא I met Dana."},
    {t:"gt", e:"It's going to rain.", o:["עומד לרדת גשם (רואים סימנים)","יורד גשם עכשיו","ירד גשם"], y:"going to בתחזית מבוסס על מה שרואים עכשיו, למשל עננים. ״יורד עכשיו״ הוא It's raining, ו״ירד״ הוא It rained."},
    {t:"gt", e:"I'm not going to tell her.", o:["אני לא מתכוון לספר לה","אני לא הולך אליה","לא סיפרתי לה"], y:"not going to + פועל מתאר כוונה: אני לא מתכוון. ״לא הולך אליה״ הוא I'm not going to her place, ו״לא סיפרתי״ הוא I didn't tell her."},
    {t:"gt", e:"We're moving in two months.", o:["אנחנו עוברים דירה בעוד חודשיים","עברנו דירה לפני חודשיים","אנחנו זזים במשך חודשיים"], y:"in two months פירושו ״בעוד חודשיים״ מעכשיו, ו־move כאן הוא ״לעבור דירה״. ״לפני חודשיים״ הוא two months ago. ״במשך חודשיים״ היה for two months."},
    {t:"wil", e:"I'll have the fish.", o:["אני אקח את הדג (מזמין)","יש לי דג","אכלתי דג"], y:"I'll have במסעדה היא הזמנה: החלטה ברגע הזה. ״יש לי דג״ הוא I have fish, ו״אכלתי״ הוא I had fish."},
    {t:"wil", e:"We'll see.", o:["נראה (עוד לא החלטתי)","אנחנו נראה אותך","ראינו"], y:"We'll see היא תשובה שדוחה החלטה: נראה, עוד לא יודע. ״נראה אותך״ הוא We'll see you. משתמשים בה כשלא רוצים להבטיח. ״ראינו״ הוא We saw."},
    {t:"wil", e:"It won't take long.", o:["זה לא ייקח הרבה זמן","זה לא לקח הרבה זמן","זה לא ארוך"], y:"won't הוא עתיד בשלילה: לא ייקח. ״לא לקח״ הוא It didn't take long, ו״זה לא ארוך״ הוא It isn't long."},
    {t:"wil", e:"Shall I call a taxi?", o:["שאזמין מונית? (הצעה)","אני חייב להזמין מונית?","הזמנתי מונית?"], y:"Shall I…? מציע לעשות משהו בשביל השני. ״אני חייב?״ הוא Do I have to…?, ו״הזמנתי?״ הוא Did I call…?"}
  ],
  scene: {
    who: "Noa · planning the long weekend",
    intro: "ענה לנועה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: going to למה שכבר תוכנן, will למה שמחליטים, מבטיחים או מציעים עכשיו, ו־I don't think … will לדעה.",
    q: [
      {e:"So, what are you going to do this weekend?", h:"ספר מה כבר תכננת.", m:"I'm going to visit my parents on Friday."},
      {e:"Nice! Are you going to drive?", h:"ענה איך תגיעו.", m:"No, we're going to take the train."},
      {e:"What about Saturday? Any plans?", h:"ענה שעוד אין לך תוכניות, ואולי תעשה משהו.", m:"Not yet. Maybe I'll go to the beach."},
      {e:"Do you want to join us for a hike?", h:"החלט עכשיו שתבוא, ושאל מתי יוצאים.", m:"Sure, I'll come! What time are you leaving?"},
      {e:"At seven. Do you think it'll rain?", h:"תן תחזית.", m:"I don't think it'll rain. It'll be sunny."},
      {e:"Great. Can you bring something to eat?", h:"הצע להביא משהו.", m:"Of course. I'll bring sandwiches."}
    ]
  }
});
