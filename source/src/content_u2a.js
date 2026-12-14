/* World 2, unit 1: what I did. Past simple: regular and irregular verbs, was / were, questions and negatives with did. */
window.UNITS.push({
  id: "u2a", world: 2, order: 1,
  chapter: "עולם 2 · התמקמות",
  title: "לספר מה עשיתי",
  story: "יום שני בבוקר במשרד בניו יורק. מאיה, הקולגה, שואלת איך היה סוף השבוע, ואתה רוצה לספר לה: לאן הלכת, מה אכלתם, מה היה טוב ומה פחות. בסוף היחידה תספר סיפור קצר מההתחלה ועד הסוף, ותשאל אותה בחזרה.",
  goals: [
    "לספר מה עשית: I went to the beach. We had a great time.",
    "להשתמש בפעלים הנפוצים בעבר בלי לחשוב: went, had, saw, made, got, took, bought",
    "להשתמש ב־was ו־were: It was great. We weren't at home.",
    "לשאול ולהגיד מה לא קרה: Did you see it? I didn't sleep well.",
    "לספר סיפור קצר לפי הסדר: first, then, after that"
  ],
  coach: "World 2 (A2), unit 'What I did': past simple for finished events at a specific time (yesterday, last week, two days ago, in 2024), regular -ed (spelling and the three pronunciations /t/ /d/ /id/) and common irregular verbs (went, had, saw, made, got, took, bought, told, met, left), was / were, questions and negatives with did / didn't + base verb (Did you see…? I didn't sleep), was / were questions without did, wh-questions (What did you do? Where did you go?), subject questions without did (What happened? Who called?), short answers, and sequencing (first, then, after that). Typical Hebrew-speaker errors: a present verb with a past time word (I go yesterday), regularized irregulars (goed, buyed), double past (Did you went? I didn't saw), 'before two years' instead of two years ago, 'in the last week' for last week, 'It was to me' for I had, 'Where did you born?'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "pst",
    name: "מה עשיתי: עבר פשוט",
    tag: "I went / I worked / It was",
    goal: "לספר על משהו שקרה ונגמר, בזמן מסוים בעבר.",
    time: "past",
    train: [["I","subj","מי"],["went","v2","צורת עבר"],["to the beach","rest","השאר"],["yesterday","time","זמן מוגדר"]],
    hint: ["קרה ונגמר, ויש זמן בעבר (yesterday, last week, ago, in 2024)? צורת העבר של הפועל: I went, I worked","פועל רגיל: מוסיפים ed. חריג: צורה משלו (go ← went · have ← had · see ← saw)","be בעבר: was עם I, he, she, it; were עם you, we, they","״היה לי״ = I had. ״היה קר״ = It was cold"],
    dis: ["go","was","did","have"],
    chunks: [
      {e:"I went to …", h:"הלכתי / נסעתי ל…"},
      {e:"I had a great time.", h:"נהניתי מאוד.", n:"״היה לי״ = I had."},
      {e:"It was …", h:"זה היה … / היה …", n:"It was cold. It was amazing."},
      {e:"yesterday / last night / last week", h:"אתמול / אתמול בלילה / בשבוע שעבר", n:"last בלי the ובלי in."},
      {e:"… ago", h:"לפני … (מעכשיו)", n:"two days ago: המשך ואחריו ago."},
      {e:"First, … Then, … After that, …", h:"קודם … אחר כך … אחרי זה …"},
      {e:"When I was a kid, …", h:"כשהייתי ילד, …"},
      {e:"We were …", h:"היינו …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "צורת העבר מספרת על משהו שקרה ונגמר, בזמן מסוים בעבר: אתמול, בשבוע שעבר, ב־2019, לפני שעתיים. I went to the beach yesterday. She called me last night.",
        "בספרים קוראים לזה past simple. ברכבת זה הכי פשוט שיש: מי שעושה, ואחריו הפועל בצורת עבר. בלי קרונות לפני הפועל.",
        "ההבדל מהעברית קטן: בעברית ״הלכתי״, ״הלכנו״, ״הלכה״ משתנים לפי מי שעושה. באנגלית צורת העבר זהה לכולם: I went, she went, they went."
      ]},
      {h:"איך בונים את זה", p:[
        "§Subject + past verb (V2) + the rest",
        "אין כאן s, ואין am, is או are: I worked, she worked, they worked.",
        "לפועל יש שתי אפשרויות: פועל רגיל, שמוסיפים לו ed, או פועל חריג, שיש לו צורת עבר משלו."
      ]},
      {h:"פעלים רגילים: ed", p:[
        "ברוב הפעלים מוסיפים ed: work ← worked · visit ← visited · call ← called.",
        "פועל שנגמר ב־e: מוסיפים רק d: live ← lived · like ← liked.",
        "עיצור ואחריו y: ה־y הופכת ל־ied: study ← studied · try ← tried. אבל תנועה ואחריה y: רק ed: play ← played.",
        "מילה קצרה שנגמרת בתנועה אחת ועיצור אחד: מכפילים את העיצור: stop ← stopped · plan ← planned.",
        "בהגייה יש שלושה צלילים: t אחרי צליל אטום (worked נשמע ״וורקט״, watched), d (lived, played), ו״איד״ רק אחרי t ו־d (visited, needed). worked זו הברה אחת, לא ״וורקד״ ולא ״וורקֶד״."
      ]},
      {h:"פעלים חריגים", p:[
        "לכמה עשרות פעלים נפוצים יש צורת עבר משלהם. אלה הנפוצים ביותר: go ← went · have ← had · see ← saw · eat ← ate · do ← did · make ← made · get ← got · take ← took · come ← came · buy ← bought · say ← said · tell ← told · think ← thought · find ← found · give ← gave · know ← knew · leave ← left · meet ← met · pay ← paid · sleep ← slept · lose ← lost · send ← sent · feel ← felt · forget ← forgot.",
        "לא צריך לשנן אותם ברשימה. הם חוזרים שוב ושוב בדוגמאות ובתרגול, ובעולם 3 הם מסודרים במשפחות שחוזרות על עצמן.",
        "יש פעלים שצורת העבר שלהם זהה לבסיס: cost, put, cut, hit, let. The tickets cost 200 shekels."
      ]},
      {h:"be בעבר: was ו־were", p:[
        "I, he, she, it: was. you, we, they: were. I was tired. The movie was great. We were at home.",
        "״היה״ בעברית מתורגם לפי המשמעות: It was cold (היה קר: מזג אוויר). I had a great day (היה לי יום נהדר: ״היה לי״ = I had). There was a problem (הייתה בעיה: משהו היה קיים).",
        "It was to me או There was to me לא קיימים באנגלית."
      ]},
      {h:"מילות זמן בעבר", p:[
        "yesterday (אתמול), last night (אתמול בלילה), last week, last year, last summer: last בלי the ובלי in.",
        "two days ago (לפני יומיים): המשך הזמן, ואחריו ago. ago נמדד מעכשיו. before two days שגוי.",
        "in 2019, in May, on Monday, at nine, when I was a kid.",
        "שים לב: in the last week פירושו ״בשבוע האחרון, עד עכשיו״, וזה כבר שייך ל־have (עולם 3). ״בשבוע שעבר״ הוא last week."
      ]},
      {h:"לספר סיפור לפי הסדר", p:[
        "סיפור בעבר הוא רצף של משפטים קצרים, לפי סדר האירועים: First, we had breakfast. Then, we went to the museum. After that, we ate lunch by the river. Finally, we took a taxi home.",
        "המילים first, then, after that, later, finally עוזרות לשומע לעקוב, ונותנות לך שנייה לחשוב על המשפט הבא."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אין פעלים חריגים: כל פועל מתנהג לפי הבניין שלו. באנגלית צריך להכיר את החריגים, ולכן יוצא goed, buyed, eated, כמו אצל ילדים דוברי אנגלית.",
        "טעות נוספת: להשאיר את הפועל בהווה ולסמוך על מילת הזמן: I go to the beach yesterday. דובר אנגלית יבין, אבל המשפט צורם: הפועל אומר הווה, ו־yesterday אומר עבר.",
        "I buyed נשמע ילדותי. Yesterday I was go נשמע שבור. I go yesterday מובן אבל לא נכון."
      ]}
    ],
    bridges: [
      {h:"הלכתי לים אתמול", e:"I went to the beach yesterday.", n:"went: go בעבר"},
      {h:"היה לי יום טוב", e:"I had a good day.", n:"״היה לי״ = I had"},
      {h:"היה קר", e:"It was cold.", n:"It + was"},
      {h:"לפני שבועיים", e:"two weeks ago", n:"ago אחרי המשך"},
      {h:"בשבוע שעבר", e:"last week", n:"בלי the ובלי in"},
      {h:"כשהייתי ילד", e:"when I was a kid", n:"was עם I"},
      {h:"נהניתי", e:"I had a great time.", n:"לא I enjoyed (בלי משהו אחריו)"}
    ],
    pairs: [
      {a:["I work from home.","אני עובד מהבית (בדרך כלל)."], b:["I worked from home yesterday.","עבדתי מהבית אתמול."], w:"הפועל לבד מתאר שגרה. עם ed הוא מספר על משהו שקרה ונגמר בזמן מסוים."},
      {a:["I have a car.","יש לי רכב."], b:["I had a car.","היה לי רכב (ועכשיו כבר אין)."], w:"have בהווה: יש לי עכשיו. had: היה לי פעם, וזה כבר נגמר."},
      {a:["It was cold.","היה קר (מזג האוויר)."], b:["I was cold.","היה לי קר."], w:"It was מתאר את מזג האוויר או את המקום. I was מתאר מה הרגשת."},
      {a:["I left two hours ago.","יצאתי לפני שעתיים."], b:["I left after two hours.","יצאתי אחרי שעתיים."], w:"ago נמדד מעכשיו: לפני שעתיים מהרגע הזה. after נמדד מנקודה אחרת בסיפור: אחרי שעתיים שם."}
    ],
    examples: [
      {e:"I went to the beach yesterday.", h:"הלכתי לים אתמול.", c:"fun", n:"go ← went."},
      {e:"We had a great weekend.", h:"היה לנו סוף שבוע נהדר.", c:"fun", n:"״היה לנו״ = we had."},
      {e:"She called me last night.", h:"היא התקשרה אליי אתמול בלילה.", c:"friends"},
      {e:"I worked from home on Monday.", h:"עבדתי מהבית ביום שני.", c:"work", n:"worked נשמע ״וורקט״, הברה אחת."},
      {e:"It was really cold.", h:"היה ממש קר.", c:"daily"},
      {e:"They moved to Haifa two years ago.", h:"הם עברו לחיפה לפני שנתיים.", c:"home", n:"ago אחרי המשך הזמן."},
      {e:"I saw a great movie last week.", h:"ראיתי סרט מעולה בשבוע שעבר.", c:"fun", n:"see ← saw."},
      {e:"He bought a new phone.", h:"הוא קנה טלפון חדש.", c:"tech", n:"buy ← bought."},
      {e:"We ate at a new restaurant.", h:"אכלנו במסעדה חדשה.", c:"food", n:"eat ← ate."},
      {e:"I was tired after work.", h:"הייתי עייף אחרי העבודה.", c:"feel"},
      {e:"The kids were at school.", h:"הילדים היו בבית הספר.", c:"home"},
      {e:"She studied English in London.", h:"היא למדה אנגלית בלונדון.", c:"learn", n:"study ← studied."},
      {e:"I met my wife at university.", h:"הכרתי את אשתי באוניברסיטה.", c:"friends", n:"״הכרתי״ במובן ״פגשתי לראשונה״ = met."},
      {e:"The meeting started at nine.", h:"הישיבה התחילה בתשע.", c:"work"},
      {e:"I forgot my keys at home.", h:"שכחתי את המפתחות בבית.", c:"daily", n:"forget ← forgot."},
      {e:"We stayed at a small hotel.", h:"התאכסנו במלון קטן.", c:"travel"},
      {e:"I lost my wallet on the train.", h:"איבדתי את הארנק ברכבת.", c:"travel", n:"lose ← lost."},
      {e:"He told me a funny story.", h:"הוא סיפר לי סיפור מצחיק.", c:"friends", n:"tell ← told."},
      {e:"I cooked dinner for my family.", h:"בישלתי ארוחת ערב למשפחה שלי.", c:"food"},
      {e:"My parents visited us last Saturday.", h:"ההורים שלי ביקרו אותנו בשבת שעברה.", c:"home", n:"visited: אחרי t, הסיומת נשמעת ״איד״."},
      {e:"The app crashed this morning.", h:"האפליקציה קרסה הבוקר.", c:"tech", n:"הבוקר כבר נגמר, ולכן עבר."},
      {e:"I felt much better the next day.", h:"הרגשתי הרבה יותר טוב למחרת.", c:"feel", n:"feel ← felt."},
      {e:"We took a taxi to the airport.", h:"לקחנו מונית לשדה התעופה.", c:"travel", n:"take ← took."},
      {e:"She sent me the file an hour ago.", h:"היא שלחה לי את הקובץ לפני שעה.", c:"work", n:"send ← sent."},
      {e:"When I was a kid, I played football every day.", h:"כשהייתי ילד, שיחקתי כדורגל כל יום.", c:"fun", n:"הרגל שהיה ונגמר: עדיין עבר."},
      {e:"I finished the course in 2024.", h:"סיימתי את הקורס ב־2024.", c:"learn"},
      {e:"First, we had breakfast. Then, we went to the museum.", h:"קודם אכלנו ארוחת בוקר. אחר כך הלכנו למוזיאון.", c:"travel"},
      {e:"The tickets cost 200 shekels.", h:"הכרטיסים עלו 200 שקל.", c:"fun", n:"cost בעבר נשאר cost."},
      {e:"I learned a lot from this project.", h:"למדתי הרבה מהפרויקט הזה.", c:"learn"},
      {e:"He was late again yesterday.", h:"הוא איחר שוב אתמול.", c:"work", n:"״איחר״ = was late."},
      {e:"I fixed the bug last night.", h:"תיקנתי את הבאג אתמול בלילה.", c:"tech"},
      {e:"It rained all day.", h:"ירד גשם כל היום.", c:"daily"}
    ]
  },
  {
    id: "pstq",
    name: "שאלות ושלילה בעבר",
    tag: "Did you…? / I didn't… / Was it…?",
    goal: "לשאול מה קרה, ולהגיד מה לא קרה.",
    time: "past",
    train: [["Did","do","did קפץ קדימה"],["you","subj","מי"],["see","v","פועל בבסיס"],["the game?","rest","השאר"]],
    hint: ["שאלה או שלילה עם פועל רגיל בעבר: did או didn't, והפועל אחריו בבסיס: Did you go? I didn't see","did כבר אומר ״עבר״, ולכן הפועל לא בעבר: Did you see, לא Did you saw","עם was ו־were אין did: Was it good? I wasn't at home","שאלה על מי שעושה (What happened? Who called?): בלי did"],
    dis: ["went","saw","was","does"],
    chunks: [
      {e:"Did you …?", h:"…ת? (שאלה בעבר)"},
      {e:"I didn't …", h:"לא …תי"},
      {e:"What did you do …?", h:"מה עשית …?"},
      {e:"Where did you go?", h:"לאן הלכת / נסעת?"},
      {e:"How was …?", h:"איך היה …?", n:"בלי did, כי was."},
      {e:"Was it …? / Were you …?", h:"זה היה …? / היית …?"},
      {e:"Yes, I did. / No, I didn't.", h:"כן. / לא."},
      {e:"What happened?", h:"מה קרה?", n:"בלי did."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "כך שואלים מה קרה, ומספרים מה לא קרה, בעבר: Did you see the game? I didn't sleep well. Was it expensive?"
      ]},
      {h:"איך בונים את זה", p:[
        "§Did + subject + base verb + the rest?",
        "§Subject + didn't + base verb + the rest",
        "זה בדיוק כמו do ו־does בהווה, רק עם did. did מתאים לכל מי שעושה: Did you, Did she, Did they. didn't הוא קיצור של did not."
      ]},
      {h:"did לוקח את העבר", p:[
        "זוכר את הכלל של ה־s? רק מילה אחת במשפט מסמנת אותו. אותו דבר כאן: רק מילה אחת מסמנת עבר.",
        "בשאלה ובשלילה, did כבר אומר ״עבר״, ולכן הפועל חוזר לבסיס: Did you go? (לא Did you went?). I didn't see him (לא I didn't saw him).",
        "Did you went זה כמו לומר ״עבר״ פעמיים, ודובר אנגלית שומע את זה מיד."
      ]},
      {h:"was ו־were: בלי did", p:[
        "עם be הכלל לא משתנה בעבר: be קופץ קדימה בשאלה ומקבל not בשלילה, בלי did.",
        "Was it good? Were you at home? It wasn't expensive. We weren't ready.",
        "Did it was? ו־Did you were? שגויים. מבחן: יש בחיוב was או were? אז בשאלה הם קופצים. יש פועל אחר? אז did."
      ]},
      {h:"שאלות מידע", p:[
        "מילת שאלה, ואחריה did, מי שעושה והפועל בבסיס: What did you do yesterday? Where did you go? When did it start? Who did you meet?",
        "עם be: How was the trip? Where were you? (בלי did).",
        "שאלה על מי שעושה, בלי did: What happened? Who called? Who told you? כאן מילת השאלה היא מי שעושה, והפועל בעבר."
      ]},
      {h:"תשובות קצרות", p:[
        "Did you like it? Yes, I did. או No, I didn't. Was it far? Yes, it was. או No, it wasn't.",
        "לא חוזרים על הפועל: לא Yes, I liked."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״ראית את המשחק?״ זה אותו משפט כמו ״ראית את המשחק״, עם מנגינה של שאלה. לכן הראש לא מחפש did, ויוצא You saw the game? או Did you saw.",
        "עוד טעות: ״נולדתי״ בעברית הוא פועל, ובאנגלית זה be born: I was born, Where were you born? ולא Where did you born?"
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Did you went?: טעות ברורה, עבר כפול.",
        "Where you went?: מובן, נשמע כמו אנגלית שבורה.",
        "What did happen?: נשמע כמו הדגשה מוזרה (״אז מה כן קרה?״). השאלה הרגילה: What happened?"
      ]}
    ],
    bridges: [
      {h:"ראית את המשחק?", e:"Did you see the game?", n:"did, ו־see בבסיס"},
      {h:"לא ישנתי טוב", e:"I didn't sleep well.", n:"didn't + בסיס"},
      {h:"מה עשית בסוף השבוע?", e:"What did you do on the weekend?", n:"שני do: did הוא הקרון"},
      {h:"איך היה?", e:"How was it?", n:"בלי did, כי was"},
      {h:"זה היה יקר?", e:"Was it expensive?", n:"was קפץ קדימה"},
      {h:"מה קרה?", e:"What happened?", n:"what הוא מי שעושה: בלי did"},
      {h:"איפה נולדת?", e:"Where were you born?", n:"be born"}
    ],
    pairs: [
      {a:["Did you like it?","אהבת את זה? (אז, בפעם ההיא)"], b:["Do you like it?","אתה אוהב את זה? (עכשיו, באופן כללי)"], w:"did שואל על חוויה שהייתה ונגמרה. do שואל על טעם קבוע."},
      {a:["What happened?","מה קרה?"], b:["What did you do?","מה עשית?"], w:"בלי did,\u200F what הוא מי שעושה: מה קרה. עם did,\u200F you הוא מי שעושה: מה אתה עשית."},
      {a:["Was it good?","זה היה טוב?"], b:["Did it go well?","זה עבר טוב?"], w:"good הוא תיאור, ולכן was. go הוא פועל, ולכן did. שתי השאלות שואלות בערך אותו דבר."},
      {a:["I didn't see him.","לא ראיתי אותו (בפעם מסוימת)."], b:["I haven't seen him.","לא ראיתי אותו (עד עכשיו)."], w:"didn't מדבר על זמן מסוים שנגמר. haven't מסתכל על כל הזמן עד הרגע הזה, ונלמד אותו בעולם 3."}
    ],
    examples: [
      {e:"Did you see the game last night?", h:"ראית את המשחק אתמול בלילה?", c:"fun"},
      {e:"I didn't sleep well.", h:"לא ישנתי טוב.", c:"feel"},
      {e:"What did you do on the weekend?", h:"מה עשית בסוף השבוע?", c:"fun"},
      {e:"Where did you go on vacation?", h:"לאן נסעת בחופשה?", c:"travel"},
      {e:"How was your trip?", h:"איך היה הטיול שלך?", c:"travel", n:"How + was, בלי did."},
      {e:"Was it expensive?", h:"זה היה יקר?", c:"food"},
      {e:"Were you at home yesterday?", h:"היית בבית אתמול?", c:"home"},
      {e:"She didn't come to the meeting.", h:"היא לא באה לישיבה.", c:"work"},
      {e:"We didn't have time.", h:"לא היה לנו זמן.", c:"daily", n:"״לא היה לנו״ = we didn't have."},
      {e:"Did he call you back?", h:"הוא חזר אליך (בטלפון)?", c:"friends", n:"call back = לחזור למישהו בטלפון."},
      {e:"When did you start this job?", h:"מתי התחלת את העבודה הזאת?", c:"work"},
      {e:"I didn't know that.", h:"לא ידעתי את זה.", c:"learn"},
      {e:"It wasn't my fault.", h:"זה לא היה באשמתי.", c:"feel"},
      {e:"They weren't ready.", h:"הם לא היו מוכנים.", c:"work"},
      {e:"What happened?", h:"מה קרה?", c:"daily", n:"what הוא מי שעושה: בלי did."},
      {e:"Who told you?", h:"מי סיפר לך?", c:"friends", n:"who הוא מי שעושה: בלי did."},
      {e:"Did you like the food?", h:"אהבת את האוכל?", c:"food"},
      {e:"Yes, I did.", h:"כן. (תשובה לשאלה Did you like it?)", c:"daily", n:"לא Yes, I liked."},
      {e:"No, she didn't.", h:"לא. (תשובה לשאלה Did she call?)", c:"friends"},
      {e:"Why didn't you tell me?", h:"למה לא סיפרת לי?", c:"friends"},
      {e:"How did you find this place?", h:"איך מצאת את המקום הזה?", c:"travel"},
      {e:"I didn't understand the question.", h:"לא הבנתי את השאלה.", c:"learn"},
      {e:"Did the update work?", h:"העדכון עבד?", c:"tech"},
      {e:"The app didn't save my changes.", h:"האפליקציה לא שמרה את השינויים שלי.", c:"tech"},
      {e:"How long did it take?", h:"כמה זמן זה לקח?", c:"daily"},
      {e:"Did you have a good time?", h:"נהנית?", c:"fun", n:"״נהנית?״ באנגלית: Did you have a good time?"},
      {e:"We didn't eat out last week.", h:"לא אכלנו בחוץ בשבוע שעבר.", c:"food"},
      {e:"Was the hotel nice?", h:"המלון היה נחמד?", c:"travel"},
      {e:"Where were you born?", h:"איפה נולדת?", c:"home", n:"״נולדתי״ = I was born, עם be."},
      {e:"I wasn't sure, so I didn't say anything.", h:"לא הייתי בטוח, אז לא אמרתי כלום.", c:"feel", n:"wasn't עם be (sure), didn't עם פועל (say)."},
      {e:"What did your manager say?", h:"מה המנהל שלך אמר?", c:"work"},
      {e:"Did you get my message?", h:"קיבלת את ההודעה שלי?", c:"tech"}
    ]
  }
  ],
  traps: [
    {t:"pst", h:"הלכתי לים אתמול.", w:"I go to the beach yesterday.", o:["I went to the beach yesterday.","I go to the beach yesterday.","I goed to the beach yesterday."],
     y:"כשמספרים על משהו שקרה ונגמר אתמול, הפועל עצמו עובר לעבר: went. בעברית הפועל משתנה ממילא (״הלכתי״), אבל כשמתרגמים מהר, הראש לפעמים משאיר את go וסומך על yesterday. דובר אנגלית יבין, אבל ישמע סתירה: הפועל בהווה והזמן בעבר. goed לא קיים: go הוא פועל חריג, וצורת העבר שלו היא went."},
    {t:"pst", h:"היה לי יום ארוך.", w:"It was to me a long day.", o:["I had a long day.","It was to me a long day.","There was to me a long day."],
     y:"״היה לי״ באנגלית הוא I had, עבר של I have (״יש לי״). It was to me ו־There was to me הם תרגום מילה במילה מעברית, ולא קיימים באנגלית. דובר אנגלית יבין אולי, אבל יתקשה. אותו כלל בהווה: ״יש לי״ = I have, ובעבר: ״היה לי״ = I had."},
    {t:"pst", h:"קניתי טלפון חדש.", w:"I buyed a new phone.", o:["I bought a new phone.","I buyed a new phone.","I was buy a new phone."],
     y:"buy הוא פועל חריג, וצורת העבר שלו היא bought (נשמע ״בוֹט״). buyed נשמע כמו ילד שעוד לומד לדבר, כי הוא מוסיף ed לפועל שאין לו ed. I was buy שגוי כי was לא בא לפני פועל רגיל. אותה משפחה של צלילים: think ← thought · bring ← brought."},
    {t:"pst", h:"הם עברו דירה לפני שנתיים.", w:"They moved before two years.", o:["They moved two years ago.","They moved before two years.","They moved ago two years."],
     y:"״לפני שנתיים״ (מעכשיו) באנגלית: two years ago. קודם המשך הזמן, ואחריו ago. before two years הוא תרגום מילה במילה, ונשמע לדובר אנגלית כמו ״לפני שעברו שנתיים״, שזו משמעות אחרת. ago two years הוא הסדר ההפוך, וגם הוא שגוי."},
    {t:"pst", h:"בשבוע שעבר הייתי בחיפה.", w:"In the last week I was in Haifa.", o:["Last week I was in Haifa.","In the last week I was in Haifa.","The last week I was in Haifa."],
     y:"״בשבוע שעבר״ באנגלית: last week, בלי in ובלי the. in the last week פירושו ״במהלך השבוע האחרון, עד עכשיו״, וזו משמעות אחרת, שבאה בדרך כלל עם have (עולם 3). the last week לבד נשמע כמו ״השבוע האחרון (של משהו)״."},
    {t:"pst", h:"הייתי עייף.", w:"I were tired.", o:["I was tired.","I were tired.","I tired."],
     y:"be בעבר: was עם I, he, she, it, ו־were עם you, we, they. לכן I was tired. I were נשמע כמו טעות ברורה (הוא נכון רק במשפטי דמיון כמו If I were you, בעולם 3). I tired חסר את be: tired הוא תיאור, ותיאור צריך be."},
    {t:"pst", h:"אתמול עבדתי מהבית.", w:"Yesterday I was work from home.", o:["Yesterday I worked from home.","Yesterday I was work from home.","Yesterday I work from home."],
     y:"בעבר פשוט הפועל עצמו מקבל ed: worked. was לא בא לפני פועל רגיל, בדיוק כמו ש־am לא בא לפני פועל בהווה (I am work). I work נשאר בהווה, ולכן סותר את yesterday. worked נשמע ״וורקט״, הברה אחת."},
    {t:"pstq", h:"ראית את המשחק?", w:"Did you saw the game?", o:["Did you see the game?","Did you saw the game?","Do you saw the game?"],
     y:"did כבר מסמן שזו שאלה בעבר, ולכן הפועל אחריו חוזר לבסיס: see. Did you saw אומר ״עבר״ פעמיים, ודובר אנגלית מזהה את זה מיד. זה אותו כלל כמו ה־s: רק מילה אחת במשפט מקבלת את הסימן. Do you saw מערבב הווה ועבר."},
    {t:"pstq", h:"לא ישנתי טוב.", w:"I didn't slept well.", o:["I didn't sleep well.","I didn't slept well.","I not slept well."],
     y:"אחרי didn't הפועל בבסיס, כי did כבר נושא את העבר: I didn't sleep. slept אחרי didn't זה עבר כפול. I not slept חסר את הקרון: כדי ש־not ייכנס, צריך קרון, וכשאין be, הקרון הוא did."},
    {t:"pstq", h:"לאן נסעת?", w:"Where you went?", o:["Where did you go?","Where you went?","Where did you went?"],
     y:"שאלה בעבר עם פועל רגיל: מילת השאלה, אחריה did, מי שעושה, והפועל בבסיס: Where did you go? Where you went הוא סדר של עברית ונשמע שבור. Where did you went אומר עבר פעמיים. ״לאן״ באנגלית הוא Where."},
    {t:"pstq", h:"זה היה יקר?", w:"Did it was expensive?", o:["Was it expensive?","Did it was expensive?","Did it be expensive?"],
     y:"expensive הוא תיאור, ולכן המשפט בנוי עם be: It was expensive. בשאלה, was עצמו קופץ קדימה: Was it expensive? did לא בא עם be, לא בהווה ולא בעבר. Did it be שגוי מאותה סיבה."},
    {t:"pstq", h:"מה קרה?", w:"What did happen?", o:["What happened?","What did happen?","What was happen?"],
     y:"כאן what הוא מי שעושה (מה קרה), ולכן אין did, והפועל בעבר: What happened? What did happen נשמע כמו הדגשה (״אז מה כן קרה?״) ולא כמו שאלה רגילה. What was happen שגוי כי was לא בא לפני פועל רגיל."},
    {t:"pstq", h:"לא היה לנו זמן.", w:"There wasn't to us time.", o:["We didn't have time.","There wasn't to us time.","We didn't had time."],
     y:"״לא היה לנו״ היא השלילה של We had: We didn't have time. There wasn't to us הוא תרגום מילה במילה ולא קיים באנגלית. We didn't had שגוי כי אחרי didn't הפועל בבסיס: have."},
    {t:"pstq", h:"איפה נולדת?", w:"Where did you born?", o:["Where were you born?","Where did you born?","Where you were born?"],
     y:"״להיוולד״ באנגלית הוא be born, ולכן ״נולדתי״ הוא I was born, והשאלה: Where were you born? were קופץ קדימה, כמו בכל שאלה עם be. Where did you born שגוי כי born הוא לא פועל שעומד לבד. Where you were born הוא סדר של משפט רגיל, לא של שאלה."}
  ],
  choose: [
    {t:"pst", s:"I ___ to Eilat last summer.", o:["went","go","goed"], y:"התשובה: went. last summer הוא זמן שנגמר, ולכן עבר. go הוא פועל חריג, וצורת העבר שלו היא went. go נשאר בהווה, ו־goed לא קיים."},
    {t:"pst", s:"We ___ a great time at the party.", o:["had","have","haved"], y:"התשובה: had. ״נהנינו״ באנגלית: We had a great time. had היא צורת העבר של have. have נשאר בהווה, ו־haved לא קיים."},
    {t:"pst", s:"It ___ really hot yesterday.", o:["was","were","is"], y:"התשובה: was. yesterday מסמן עבר, ועם it משתמשים ב־was. were מתאים ל־you, we, they, ו־is הוא הווה."},
    {t:"pst", s:"She ___ me an hour ago.", o:["called","calls","was call"], y:"התשובה: called. an hour ago (לפני שעה) מסמן עבר, ו־call הוא פועל רגיל, ולכן מוסיפים ed. calls הוא הווה, ו־was call שגוי כי was לא בא לפני פועל רגיל."},
    {t:"pst", s:"They ___ to Haifa in 2020.", o:["moved","move","moving"], y:"התשובה: moved. in 2020 היא שנה בעבר, ו־move פועל רגיל: מוסיפים d (כי הוא נגמר ב־e). move הוא הווה, ו־moving לבד חסר be ולא מתאים לאירוע שנגמר."},
    {t:"pst", s:"I ___ my keys this morning.", o:["lost","losed","lose"], y:"התשובה: lost. הבוקר כבר נגמר, ולכן עבר. lose הוא פועל חריג: lose ← lost. losed לא קיים, ו־lose הוא הווה."},
    {t:"pst", s:"We ___ at home all day.", o:["were","was","did"], y:"התשובה: were. at home הוא מקום ולא פעולה, ולכן be. עם we,\u200F be בעבר הוא were. was מתאים ל־I, he, she, it, ו־did לא בא לפני מקום."},
    {t:"pstq", s:"___ you see the game last night?", o:["Did","Do","Were"], y:"התשובה: Did. השאלה על אתמול בלילה, ולכן עבר, ו־see הוא פועל, ולכן did קופץ קדימה. Do הוא הווה, ו־Were לא בא לפני פועל רגיל."},
    {t:"pstq", s:"I didn't ___ well last night.", o:["sleep","slept","sleeping"], y:"התשובה: sleep. אחרי didn't הפועל בבסיס, כי did כבר נושא את העבר. slept אחרי didn't זה עבר כפול, ו־sleeping לא בא אחרי didn't."},
    {t:"pstq", s:"Where ___ you go last night?", o:["did","were","do"], y:"התשובה: did. go הוא פועל, last night מסמן עבר, ולכן did אחרי מילת השאלה. were לא בא לפני פועל רגיל, ו־do הוא הווה."},
    {t:"pstq", s:"___ it expensive?", o:["Was","Did","Were"], y:"התשובה: Was. expensive הוא תיאור, ולכן be, ועם it,\u200F be בעבר הוא was. Did לא בא עם תיאור, ו־Were מתאים ל־you, we, they."},
    {t:"pstq", s:"What ___ at the meeting?", o:["happened","did happen","was happen"], y:"התשובה: happened. what הוא מי שעושה (מה קרה), ולכן אין did, והפועל בעבר. did happen נשמע כמו הדגשה מוזרה, ו־was happen שגוי כי was לא בא לפני פועל רגיל."},
    {t:"pstq", s:"She ___ come to the party.", o:["didn't","wasn't","don't"], y:"התשובה: didn't. come הוא פועל, ולכן השלילה בעבר היא didn't, והפועל בבסיס. wasn't בא עם תיאור או מקום, ו־don't הוא הווה ולא מתאים ל־she."},
    {t:"pstq", s:"___ you at home last night?", o:["Were","Did","Was"], y:"התשובה: Were. at home הוא מקום, ולכן be, ועם you,\u200F be בעבר הוא were. Did לא בא לפני מקום, ו־Was מתאים ל־I, he, she, it."}
  ],
  meaning: [
    {t:"pst", e:"I had a great time.", o:["נהניתי מאוד","הייתה לי שעה טובה","היה לי זמן פנוי"], y:"I had a great time הוא הביטוי הרגיל ל״נהניתי מאוד״. time כאן פירושו ״חוויה״, לא ״שעה״. ״היה לי זמן פנוי״ הוא I had free time."},
    {t:"pst", e:"They moved two years ago.", o:["הם עברו דירה לפני שנתיים","הם יעברו בעוד שנתיים","הם גרים שם שנתיים"], y:"moved הוא עבר, ו־ago פירושו ״לפני״, נמדד מעכשיו. ״בעוד שנתיים״ הוא in two years, ו״גרים שם שנתיים״ הוא They've lived there for two years."},
    {t:"pst", e:"I was cold.", o:["היה לי קר","היה קר בחוץ","הייתי מצונן"], y:"I was cold מתאר מה הרגשת: היה לך קר. מזג האוויר הוא It was cold, ו״הייתי מצונן״ הוא I had a cold."},
    {t:"pst", e:"She left an hour ago.", o:["היא יצאה לפני שעה","היא יצאה אחרי שעה","היא תצא בעוד שעה"], y:"left הוא עבר של leave (לצאת, לעזוב), ו־ago פירושו לפני, מעכשיו. ״אחרי שעה״ הוא after an hour, ו״בעוד שעה״ הוא in an hour."},
    {t:"pstq", e:"Did you have a good time?", o:["נהנית?","היה לך זמן?","השעה הייתה טובה?"], y:"Did you have a good time? היא הדרך הרגילה לשאול ״נהנית?״. ״היה לך זמן?״ הוא Did you have time? בלי good."},
    {t:"pstq", e:"What happened?", o:["מה קרה?","מה עשית?","מה יקרה?"], y:"happened הוא עבר של happen (לקרות), ואין did כי what הוא מי שעושה. ״מה עשית?״ הוא What did you do? ו״מה יקרה?״ הוא What will happen?"},
    {t:"pstq", e:"Where were you born?", o:["איפה נולדת?","איפה גדלת?","איפה היית?"], y:"be born פירושו ״להיוולד״, ולכן Where were you born? = איפה נולדת. ״איפה גדלת?״ הוא Where did you grow up? ו״איפה היית?״ הוא Where were you?"},
    {t:"pstq", e:"Why didn't you tell me?", o:["למה לא סיפרת לי?","למה אתה לא מספר לי?","למה סיפרת לי?"], y:"didn't הוא שלילה בעבר, ולכן ״למה לא סיפרת לי?״. ״למה אתה לא מספר לי?״ הוא Why don't you tell me? בהווה, ו״למה סיפרת לי?״ הוא Why did you tell me?"}
  ],
  scene: {
    who: "Maya · coworker, Monday morning",
    intro: "ענה למאיה כמו שאתה יכול עכשיו, גם אם לא בטוח. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: הפועל בצורת עבר (went, had, got), was ו־were לתיאור, ו־didn't עם פועל בבסיס.",
    q: [
      {e:"Hey! How was your weekend?", h:"ספר איך היה סוף השבוע.", m:"It was great, thanks. / It was nice and quiet."},
      {e:"What did you do?", h:"ספר מה עשית.", m:"I went to the beach with my family."},
      {e:"Oh, nice! Was it crowded?", h:"ענה אם היה עמוס.", m:"No, it wasn't. It was quiet."},
      {e:"Did you eat anything good?", h:"ספר מה אכלתם.", m:"Yes, we did. We had fish at a small restaurant."},
      {e:"What time did you get home?", h:"ספר מתי חזרתם הביתה.", m:"We got home at about eight."},
      {e:"And did you watch the game on Saturday?", h:"ענה אם ראית את המשחק, ולמה.", m:"No, I didn't. I was too tired."}
    ]
  }
});
