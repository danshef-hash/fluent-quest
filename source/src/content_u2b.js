/* World 2, unit 2: what's happening now. Present continuous (be + -ing), and choosing between it and the present simple. */
window.UNITS.push({
  id: "u2b", world: 2, order: 2,
  chapter: "עולם 2 · התמקמות",
  title: "מה קורה עכשיו",
  story: "בן, חבר מלונדון, מתקשר אליך בשיחת וידאו. הוא שומע רעש ושואל מה אתה עושה, איפה כולם, ומה קורה אצלך בתקופה הזאת. בסוף היחידה תתאר מה קורה סביבך ברגע הזה, ותבחר בלי לחשוב בין ״עכשיו״ לבין ״בדרך כלל״.",
  goals: [
    "לתאר מה קורה ממש עכשיו: I'm cooking. It's raining. The kids are sleeping.",
    "לספר מה קורה בתקופה הזאת: I'm learning English these days.",
    "לשאול ולהגיד מה לא קורה: Are you listening? She isn't coming.",
    "לבחור בין I work לבין I'm working לפי המשמעות",
    "לזהות פעלים של מצב שלא באים עם ing: I know, I need, I understand"
  ],
  coach: "World 2 (A2), unit 'What's happening now': present continuous (am / is / are + -ing) for actions in progress now and for temporary situations (I'm working from home this week; I'm learning English these days), -ing spelling, questions and negatives with be (Are you listening? She isn't coming), and the contrast with the present simple for habits and facts (I usually drive, but today I'm taking the train), time signals (right now, at the moment, these days vs every day, usually), state verbs without -ing (know, like, want, need, understand, believe, belong, seem), verbs with two meanings (think, have, see, look, taste), and always + -ing for complaints. Typical Hebrew-speaker errors: 'I work now' for an action in progress, 'I working' without be, 'I am work' without -ing, 'Do you working?', 'I'm knowing', 'I'm needing', 'Raining.' without It's.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "pc",
    name: "מה קורה עכשיו",
    tag: "I'm working / It's raining",
    goal: "לתאר מה קורה ברגע הזה, או בתקופה הזאת.",
    time: "now",
    train: [["I'm","be","אני + am"],["cooking","ing","בתהליך"],["dinner","rest","השאר"],["right now","time","עכשיו"]],
    hint: ["קורה ממש עכשיו, או רק בתקופה הזאת? am, is, are ואחריו פועל עם ing","שאלה: be קופץ קדימה (Are you listening?). שלילה: not אחרי be (I'm not watching). בלי do","פעלים של מצב (know, need, want, understand) בלי ing, גם עכשיו"],
    dis: ["do","am","is","are"],
    chunks: [
      {e:"I'm … right now.", h:"אני … עכשיו.", n:"right now אומר ״ממש ברגע הזה״, חזק יותר מ־now."},
      {e:"What are you doing?", h:"מה אתה עושה (עכשיו)?", n:"״מה אתה עושה עכשיו?״ נפוץ גם בטלפון ובהודעות. What do you do? שואל על המקצוע."},
      {e:"I'm working on …", h:"אני עובד על …", n:"work on הוא לעבוד על משהו מסוים: I'm working on a new project."},
      {e:"I'm looking for …", h:"אני מחפש …", n:"look for הוא ״לחפש״. בלי for, המילה look אומרת רק ״להסתכל״."},
      {e:"We're waiting for …", h:"אנחנו מחכים ל…", n:"״לחכות ל…״ הוא wait for. לא wait to, ולא wait לבד לפני מי שמחכים לו."},
      {e:"It's raining.", h:"יורד גשם.", n:"בעברית ״יורד גשם״. באנגלית rain הוא הפועל עצמו, ומי ש״עושה״ הוא תמיד It."},
      {e:"These days I'm …", h:"בימים אלה אני …", n:"מתאים לדברים זמניים: These days I'm learning English."},
      {e:"I'm just looking, thanks.", h:"אני רק מסתכל, תודה (בחנות).", n:"כך עונים למוכר שמציע עזרה, כשלא צריך אותה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "be ואחריו פועל עם ing מתאר משהו שבתהליך: קורה ממש עכשיו, ברגע הדיבור (I'm cooking dinner), או קורה בתקופה הזאת, באופן זמני (I'm learning English these days. We're staying with my parents this week).",
        "בספרים קוראים לזה present continuous. ברכבת: קרון be, ואחריו הפועל עם הסיומת ing, שאומרת ״באמצע, בתהליך״."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + am / is / are + פועל עם ing + השאר",
        "be כאן הוא קרון: הוא נושא את מי שעושה ואת ההווה (I'm, she's, they're), והפועל עם ing אחריו אומר מה בתהליך.",
        "בדיבור כמעט תמיד מקצרים: I'm working, she's sleeping, they're playing.",
        "חייבים את שני החלקים. I working חסר את am, ו־I am work חסר את ה־ing. כל אחד מהם הוא חצי מבנה, ונשמע שבור."
      ]},
      {h:"איך מוסיפים ing", p:[
        "ברוב הפעלים מוסיפים ing בסוף: work ← working · eat ← eating · play ← playing.",
        "פועל שנגמר ב־e שלא שומעים אותה: מורידים את ה־e לפני ing: make ← making, write ← writing, come ← coming.",
        "מילה קצרה שנגמרת בתנועה אחת ואחריה עיצור אחד: מכפילים את העיצור: sit ← sitting, run ← running, swim ← swimming, stop ← stopping.",
        "בשני פעלים קצרים ie הופך ל־y לפני ing: lie ← lying · die ← dying.",
        "איך זה נשמע: הסיומת היא ״אִינג״ עם ng רך מהאף, בלי ״ג״ חזקה בסוף. working נשמע ״וֶורקִינג״, כשה־g כמעט לא נשמעת."
      ]},
      {h:"שאלה ושלילה: be עושה את העבודה", p:[
        "בשאלה, be קופץ לפני מי שעושה: Are you listening? Is it working? What are you doing?",
        "בשלילה, not בא אחרי am, is או are: I'm not watching (אני לא צופה). She isn't coming (היא לא באה). They aren't working today (הם לא עובדים היום).",
        "בלי do: Do you working? ו־I don't working שגויים. יש be במשפט, ולכן הוא הקרון שקופץ ומקבל not."
      ]},
      {h:"עכשיו, או בתקופה הזאת", p:[
        "״עכשיו״ לא חייב להיות השנייה הזאת. I'm reading a great book: אני באמצע הספר בתקופה הזאת, גם אם עכשיו אני לא קורא. He's looking for a new job: הוא בתהליך חיפוש.",
        "גם משהו שמשתנה לאט בתקופה הזאת: Prices are going up (המחירים עולים). The team is growing fast (הצוות גדל מהר).",
        "המילים שמסמנות את זה: now, right now, at the moment, today, this week, these days, currently, וגם Look! ו־Listen!"
      ]},
      {h:"פעלים שלא באים עם ing", p:[
        "יש פעלים שמתארים מצב ולא פעולה, והם כמעט תמיד בלי ing, גם כשמדברים על עכשיו: know, like, love, hate, want, need, prefer, understand, believe, remember, forget, mean, belong, seem.",
        "אלה מצבים, ולכן הם באים בלי ing גם כשזה נכון ברגע זה: I know the answer (לא I'm knowing). I need help now (לא I'm needing). Do you understand? (לא Are you understanding?)",
        "בכלי הבא נראה פעלים שיש להם שתי משמעויות, כמו think ו־have."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אני עובד״ אומר גם ״עכשיו״ וגם ״בדרך כלל״. אין הבחנה, ולכן הראש לא יודע שצריך לבחור. התוצאה: I work now במקום I'm working now, או I am work, חצי מבנה.",
        "בעברית ״יורד גשם״ הוא משפט שלם. באנגלית חייבים It: It's raining."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "She is cook: השומע ישמע ״היא טבחית״ עם a שנפלה, ולא ״היא מבשלת עכשיו״. אומרים She's cooking.",
        "I work now: יבין, אבל זה נשמע כמו ״מעכשיו אני עובד (באופן קבוע)״, ולא כמו ״אני באמצע לעבוד״."
      ]}
    ],
    bridges: [
      {h:"מה אתה עושה (עכשיו)?", e:"What are you doing?", n:"שתי מילים מסמנות ״עכשיו״: are, שעבר קדימה, וה־ing של doing."},
      {h:"אני עובד על פרויקט חדש", e:"I'm working on a new project.", n:"״לעבוד על״ הוא work on. גם אם ברגע זה אתה בהפסקה, אתה באמצע הפרויקט, ולכן ing."},
      {h:"יורד גשם", e:"It's raining.", n:"בעברית הגשם ״יורד״. באנגלית יש פועל אחד, rain, ולפניו חייב לבוא It's."},
      {h:"אני מחפש את המפתחות", e:"I'm looking for my keys.", n:"look for הוא ״לחפש״. בלי for,\u200F look הוא רק ״להסתכל״."},
      {h:"היא מדברת בטלפון", e:"She's talking on the phone.", n:"״בטלפון״ הוא on the phone, עם on ועם the."},
      {h:"אנחנו מחכים לך", e:"We're waiting for you.", n:"״לחכות ל…״ הוא wait for. ה־ל׳ העברית מושכת ל־to, אבל to you שגוי כאן."},
      {h:"אני לא מבין", e:"I don't understand.", n:"להבין הוא מצב ולא פעולה שרואים, ולכן בלי ing, גם כשמדברים על הרגע הזה."}
    ],
    pairs: [
      {a:["What do you do?","במה אתה עובד?"], b:["What are you doing?","מה אתה עושה עכשיו?"], w:"What do you do שואל מה אתה עושה בחיים, כלומר מה העבודה שלך. What are you doing שואל מה אתה עושה ברגע הזה."},
      {a:["It rains a lot here.","יורד פה הרבה גשם (בדרך כלל)."], b:["It's raining.","יורד גשם (עכשיו)."], w:"rains לבד מספר על האקלים: ככה זה פה. is raining מספר מה רואים עכשיו מהחלון."},
      {a:["Water boils at 100 degrees.","מים רותחים ב־100 מעלות (עובדה)."], b:["The water is boiling.","המים רותחים (עכשיו, בסיר)."], w:"עובדה שנכונה תמיד באה עם הפועל לבד. מה שקורה עכשיו בסיר בא עם ing."},
      {a:["I'm reading a great book.","אני קורא ספר מעולה (בתקופה הזאת)."], b:["I read a lot.","אני קורא הרבה (באופן כללי)."], w:"I'm reading: התחלתי ספר ועוד לא סיימתי, גם אם הוא מונח עכשיו בתיק. I read a lot: זה הרגל שלי."}
    ],
    examples: [
      {e:"I'm cooking dinner right now.", h:"אני מבשל ארוחת ערב עכשיו.", c:"food"},
      {e:"What are you doing?", h:"מה אתה עושה (עכשיו)?", c:"daily"},
      {e:"She's talking on the phone.", h:"היא מדברת בטלפון.", c:"friends"},
      {e:"It's raining again.", h:"שוב יורד גשם.", c:"daily"},
      {e:"We're waiting for the bus.", h:"אנחנו מחכים לאוטובוס.", c:"travel", n:"״מחכים ל…״ הוא wait for. בלי for המשפט שגוי, וגם to לא מתאים."},
      {e:"The kids are sleeping.", h:"הילדים ישנים.", c:"home"},
      {e:"I'm working on a new project.", h:"אני עובד על פרויקט חדש.", c:"work"},
      {e:"He's looking for a new job.", h:"הוא מחפש עבודה חדשה.", c:"work", n:"הוא לא מחפש ברגע זה ממש, אלא בתקופה הזאת. גם לזה מתאים be + ing."},
      {e:"I'm learning English these days.", h:"אני לומד אנגלית בימים אלה.", c:"learn"},
      {e:"Are you listening?", h:"אתה מקשיב?", c:"daily"},
      {e:"I'm not watching. You can turn it off.", h:"אני לא צופה, אפשר לכבות.", c:"fun"},
      {e:"Is it working now?", h:"זה עובד עכשיו?", c:"tech"},
      {e:"They're building a new mall near us.", h:"בונים קניון חדש לידנו.", c:"home", n:"בעברית ״בונים״ בלי לומר מי. באנגלית חייב להיות מי שעושה, ולכן They."},
      {e:"My phone is charging.", h:"הטלפון שלי בטעינה.", c:"tech"},
      {e:"She's wearing a red dress.", h:"היא לובשת שמלה אדומה.", c:"friends"},
      {e:"We're staying with my parents this week.", h:"אנחנו גרים אצל ההורים שלי השבוע.", c:"home", n:"this week אומר שזה זמני. אם זה היה קבוע, היינו אומרים We live with my parents."},
      {e:"Why are you laughing?", h:"למה אתה צוחק?", c:"feel"},
      {e:"I'm reading a great book.", h:"אני קורא ספר מעולה.", c:"learn", n:"לא בהכרח ברגע זה. התחלתי את הספר ועוד לא סיימתי, וזו התקופה של ״עכשיו״."},
      {e:"The water is boiling.", h:"המים רותחים.", c:"food"},
      {e:"Who's calling?", h:"מי מתקשר?", c:"friends", n:"Who's הוא הקיצור של Who is. ככה שואלים בטלפון ״מי מדבר?״"},
      {e:"I'm trying to fix the printer.", h:"אני מנסה לתקן את המדפסת.", c:"tech"},
      {e:"Prices are going up.", h:"המחירים עולים.", c:"food", n:"המחירים משתנים בתקופה הזאת, והשינוי עוד נמשך. לתהליך כזה מתאים be + ing."},
      {e:"He isn't feeling well today.", h:"הוא לא מרגיש טוב היום.", c:"feel"},
      {e:"We're having lunch. Can I call you back?", h:"אנחנו אוכלים צהריים. אפשר לחזור אליך?", c:"food", n:"have במובן ״יש לי״ הוא מצב, ובלי ing. כאן have lunch הוא ״לאכול צהריים״, פעולה, ולכן having."},
      {e:"Everyone is waiting for you.", h:"כולם מחכים לך.", c:"work", n:"everyone פירושו ״כולם״, אבל באנגלית מתייחסים אליו כמו לאדם אחד, ולכן is ולא are."},
      {e:"I'm thinking about it.", h:"אני חושב על זה (שוקל).", c:"feel"},
      {e:"The team is growing fast.", h:"הצוות גדל מהר.", c:"work"},
      {e:"My son is learning to ride a bike.", h:"הבן שלי לומד לרכוב על אופניים.", c:"home"},
      {e:"Are you still working there?", h:"אתה עדיין עובד שם?", c:"work"},
      {e:"I'm just looking, thanks.", h:"אני רק מסתכל, תודה.", c:"fun", n:"ככה עונים למוכר ששואל אם אפשר לעזור: ״אני רק מסתכל, תודה״."},
      {e:"The baby is crying.", h:"התינוק בוכה.", c:"home"},
      /* richer words, the same grammar */
      {e:"We're developing a new product.", h:"אנחנו מפתחים מוצר חדש.", c:"work", r:1},
      {e:"Prices are rising again.", h:"המחירים שוב עולים.", c:"daily", r:1},
      {e:"She's recovering from surgery.", h:"היא מחלימה מניתוח.", c:"feel", r:1},
      {e:"The company is hiring engineers.", h:"החברה מגייסת מהנדסים.", c:"work", r:1},
      {e:"I'm considering a career change.", h:"אני שוקל שינוי קריירה.", c:"work", r:1},
      {e:"They're renovating the kitchen this month.", h:"הם משפצים את המטבח החודש.", c:"home", r:1},
      {e:"The situation is improving this month.", h:"המצב משתפר החודש.", c:"work", r:1},
      {e:"He's struggling with the new system.", h:"הוא מתקשה עם המערכת החדשה.", c:"tech", r:1},
      {e:"Are you suggesting a different approach?", h:"אתה מציע גישה אחרת?", c:"work", r:1},
      {e:"The children are adapting to the new school.", h:"הילדים מסתגלים לבית הספר החדש.", c:"learn", r:1},
      {e:"We aren't making any progress.", h:"אנחנו לא מתקדמים בכלל.", c:"work", r:1},
      {e:"The system is processing your request.", h:"המערכת מעבדת את הבקשה שלך.", c:"tech", r:1}
    ]
  },
  {
    id: "pcs",
    name: "עכשיו או בדרך כלל",
    tag: "I work / I'm working",
    goal: "לבחור בין הפועל לבד (קבוע) לבין be + ing (עכשיו, זמני), ולזהות פעלים של מצב.",
    train: [["I","subj","מי"],["usually","adv","בדרך כלל"],["drive","v","הפועל לבד"],["but today I'm walking","rest","והיום: be + ing"]],
    hint: ["אפשר להוסיף ״בדרך כלל״, ״תמיד״ או ״כל יום״? הפועל לבד: I work","אפשר להוסיף ״ממש עכשיו״, ״בימים אלה״ או ״השבוע״? be + ing: I'm working","פעלים של מצב (know, want, need, like, understand): בלי ing, גם עכשיו"],
    dis: ["am","is","are","do"],
    chunks: [
      {e:"I usually …, but today I'm …", h:"בדרך כלל אני …, אבל היום אני …", n:"משפט אחד שמשתמש בשני הזמנים: ההרגל, ואז היום."},
      {e:"at the moment / these days", h:"כרגע / בימים אלה", n:"שני הביטויים אומרים ״עכשיו״ או ״בתקופה הזאת״, ולכן הפועל יבוא לרוב עם be + ing."},
      {e:"every day / usually / always", h:"כל יום / בדרך כלל / תמיד", n:"שלושתם רומזים לפועל לבד, בלי ing."},
      {e:"I think … / I'm thinking about …", h:"אני חושב ש… (דעה) / אני שוקל …", n:"think לבד הוא דעה. thinking about הוא שקילה."},
      {e:"You look …", h:"אתה נראה …", n:"look הוא כאן ״להיראות״, מצב ולא פעולה. לכן בלי ing: You look tired."},
      {e:"I know. / I understand. / I need …", h:"אני יודע. / אני מבין. / אני צריך …", n:"לדעת, להבין ולהצטרך הם מצבים, לא פעולות שאפשר לראות. לכן הם באים בלי ing."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "באנגלית יש שני זמני הווה, ובעברית אחד. הפועל לבד מתאר משהו קבוע: הרגל, שגרה, עובדה (I work in a bank). be + ing מתאר משהו שבתהליך: עכשיו, או רק בתקופה הזאת (I'm working from home this week).",
        "המשמעות היא שמחליטה, לא המילה בעברית. ״אני עובד״ יכול להיות כל אחד מהשניים."
      ]},
      {h:"מבחן מהיר", p:[
        "שאל את עצמך: אפשר להוסיף ״בדרך כלל״, ״תמיד״ או ״כל יום״? אז הפועל לבד.",
        "אפשר להוסיף ״ממש עכשיו״, ״בימים אלה״ או ״השבוע״? אז be + ing.",
        "§usually, always, every day → I work",
        "§right now, today, these days → I'm working"
      ]},
      {h:"המילים שעוזרות", p:[
        "מילים שמרמזות על הרגל: every day (כל יום), usually (בדרך כלל), always (תמיד), often (לעתים קרובות), sometimes (לפעמים), never (אף פעם), on Mondays (בימי שני).",
        "מילים שמרמזות על עכשיו: now (עכשיו), right now (ברגע זה), at the moment (כרגע), today (היום), this week (השבוע), these days (בימים אלה), Look! (תראה!), Listen! (תקשיב!)",
        "אפשר לחבר את שניהם במשפט אחד, וזה תרגיל מצוין: I usually drive to work, but today I'm taking the train. החצי הראשון מספר על ההרגל, והשני על היום."
      ]},
      {h:"פעלים של מצב", p:[
        "know, like, love, hate, want, need, prefer, understand, believe, remember, forget, mean, own, belong, seem, cost: הם מתארים מצב ולא פעולה, ולכן כמעט תמיד בלי ing, גם עכשיו.",
        "גם כשיש now במשפט, פועל של מצב נשאר בלי ing: I need a break now (אני צריך הפסקה עכשיו). Do you understand me? (אתה מבין אותי?) This bag belongs to me (התיק הזה שייך לי).",
        "איך מזהים פועל של מצב? נסה לדמיין מישהו באמצע הפעולה. אפשר לצלם אדם רץ או אוכל, אבל אי אפשר לצלם אדם ״יודע״ או ״צריך״. מה שאי אפשר לצלם, בדרך כלל בא בלי ing."
      ]},
      {h:"פעלים עם שתי משמעויות", p:[
        "think: דעה, בלי ing (I think it's a good idea), או תהליך של שקילה, עם ing (I'm thinking about changing jobs).",
        "have: ״יש לי״, בלי ing (I have two brothers), או פעולה כמו לאכול או לעשות, עם ing (I'm having lunch. We're having a great time).",
        "look: ״נראה״, בלי ing (You look tired), או ״מסתכל״, עם ing (What are you looking at?).",
        "taste: ״יש לו טעם״, בלי ing (This coffee tastes great), או ״טועם״, עם ing (I'm tasting the sauce)."
      ]},
      {h:"always עם ing: תלונה", p:[
        "בדרך כלל always בא עם הפועל לבד (She always takes the bus). אבל always עם be + ing מביע תלונה, משהו שקורה ״כל הזמן״ ומעצבן: She's always complaining. He's always losing his keys."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אין צורך לבחור, ולכן הבחירה באנגלית מרגישה כמו כלל דקדוקי מיותר. אבל לדובר אנגלית זה משנה משמעות: I'm working in a bank נשמע זמני (עבודה לתקופה), ו־I work in a bank נשמע קבוע.",
        "שתי טעויות נפוצות: He's playing basketball on Fridays, עם ing על הרגל, ו־I am understand, עם am לפני פועל שעומד לבד."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I'm working every day: נשמע כאילו זה זמני, לתקופה הזאת בלבד.",
        "I'm wanting a coffee: השומע יבין, אבל זה נשמע לא טבעי. אומרים I want a coffee, או I'd like a coffee.",
        "What are you doing? בשיחת היכרות: השומע יספר מה הוא עושה ברגע זה. על עבודה שואלים What do you do?"
      ]}
    ],
    bridges: [
      {h:"אני עובד בהייטק (קבוע)", e:"I work in high-tech.", n:"זו העבודה הקבועה שלך, עובדה על החיים. לכן הפועל לבד."},
      {h:"היום אני עובד מהבית", e:"Today I'm working from home.", n:"today מסמן שזה רק היום, שונה מהרגיל. לכן am עם ing."},
      {h:"אני חושב שזה טוב", e:"I think it's good.", n:"כאן ״חושב ש…״ הוא הדעה שלך. דעה היא מצב, ולכן בלי ing."},
      {h:"אני חושב על זה (שוקל)", e:"I'm thinking about it.", n:"כאן אתה באמצע לשקול משהו. זה תהליך, ולכן עם ing."},
      {h:"אתה נראה עייף", e:"You look tired.", n:"look כאן הוא ״להיראות״ ולא ״להסתכל״. זה מצב, ולכן בלי ing."},
      {h:"אני צריך הפסקה", e:"I need a break.", n:"״להצטרך״ הוא מצב, גם אם צריך ברגע זה. לכן I need, ולא I'm needing."}
    ],
    pairs: [
      {a:["I live in Tel Aviv.","אני גר בתל אביב (זה הבית שלי)."], b:["I'm living with my parents right now.","אני גר אצל ההורים שלי כרגע (באופן זמני)."], w:"live לבד אומר שזה הבית הקבוע שלי. I'm living אומר שאני שם בינתיים, עד שאמצא משהו אחר. אותו פועל ואותו מקום, אבל ing מוסיף את הרעיון ״זמני״. לכן על הבית הרגיל שלך אומרים I live."},
      {a:["She plays the piano.","היא מנגנת בפסנתר (יודעת לנגן, מנגנת באופן קבוע)."], b:["She's playing the piano.","היא מנגנת בפסנתר (עכשיו)."], w:"plays: היא יודעת לנגן ועושה את זה מדי פעם. is playing: אתה שומע אותה עכשיו."},
      {a:["I think so.","אני חושב שכן (דעה)."], b:["I'm thinking.","אני חושב (עכשיו, בתהליך)."], w:"I think so הוא תשובה: לדעתי כן. I'm thinking הוא בקשה לזמן: רגע, אני חושב."},
      {a:["He's always late.","הוא תמיד מאחר (עובדה)."], b:["He's always complaining.","הוא כל הזמן מתלונן (וזה מעצבן)."], w:"always late הוא עובדה, כי late הוא תיאור. always complaining עם ing מוסיף טון עצבני: שוב ושוב, ונמאס."}
    ],
    examples: [
      {e:"I usually drive to work, but today I'm taking the train.", h:"בדרך כלל אני נוסע לעבודה ברכב, אבל היום אני נוסע ברכבת.", c:"travel"},
      {e:"She works in a bank, but this month she's working from home.", h:"היא עובדת בבנק, אבל החודש היא עובדת מהבית.", c:"work"},
      {e:"I know the answer.", h:"אני יודע את התשובה.", c:"learn", n:"לדעת הוא מצב, לא פעולה שאפשר לראות. לכן know, ולא I'm knowing."},
      {e:"I need a break.", h:"אני צריך הפסקה.", c:"feel"},
      {e:"Do you understand me?", h:"אתה מבין אותי?", c:"learn"},
      {e:"We usually eat at seven.", h:"בדרך כלל אנחנו אוכלים בשבע.", c:"food"},
      {e:"Look! It's snowing.", h:"תראה! יורד שלג.", c:"daily"},
      {e:"He plays basketball on Fridays.", h:"הוא משחק כדורסל בימי שישי.", c:"fun", n:"on Fridays אומר שזה הרגל קבוע, ולכן הפועל לבד, עם s של he: plays."},
      {e:"He's playing basketball right now.", h:"הוא משחק כדורסל עכשיו.", c:"fun"},
      {e:"I think it's a good idea.", h:"אני חושב שזה רעיון טוב.", c:"work", n:"think הוא כאן ״לדעתי״. דעה היא מצב, ולכן בלי ing."},
      {e:"I'm thinking about changing jobs.", h:"אני שוקל להחליף עבודה.", c:"work", n:"thinking about הוא ״אני שוקל״: המחשבה נמשכת עכשיו, וזו פעולה. לכן כאן יש ing."},
      {e:"You look tired.", h:"אתה נראה עייף.", c:"feel"},
      {e:"What are you looking at?", h:"על מה אתה מסתכל?", c:"daily"},
      {e:"I have two brothers.", h:"יש לי שני אחים.", c:"home"},
      {e:"We're having a great time here.", h:"אנחנו נהנים פה מאוד.", c:"fun", n:"have a great time הוא ״ליהנות״, פעולה שקורה עכשיו. לכן having, אף ש״יש לי״ בא בלי ing."},
      {e:"This coffee tastes great.", h:"הקפה הזה טעים מאוד.", c:"food", n:"taste הוא כאן ״יש לו טעם״, תכונה של הקפה ולא פעולה. לכן tastes בלי ing."},
      {e:"She's always complaining about her job.", h:"היא כל הזמן מתלוננת על העבודה שלה.", c:"work", n:"always עם be + ing מביע תלונה: ״היא כל הזמן מתלוננת, וזה מעצבן״. בלי ing זו רק עובדה."},
      {e:"It rains a lot in winter.", h:"יורד הרבה גשם בחורף.", c:"daily"},
      {e:"I don't remember his name.", h:"אני לא זוכר את השם שלו.", c:"friends"},
      {e:"Are you using this chair?", h:"אתה משתמש בכיסא הזה?", c:"daily"},
      {e:"I use my laptop every day.", h:"אני משתמש במחשב הנייד שלי כל יום.", c:"tech"},
      {e:"These days I'm reading a lot about AI.", h:"בימים אלה אני קורא הרבה על AI.", c:"tech"},
      {e:"My brother lives in Berlin, but he's visiting us this week.", h:"אחי גר בברלין, אבל הוא מבקר אצלנו השבוע.", c:"home"},
      {e:"I want a coffee.", h:"אני רוצה קפה.", c:"food", n:"לרצות הוא מצב, ולכן I want, לא I'm wanting. בהזמנה, I'd like נשמע מנומס יותר."},
      {e:"This bag belongs to me.", h:"התיק הזה שלי.", c:"daily"},
      {e:"What does this button do?", h:"מה הכפתור הזה עושה?", c:"tech", n:"השאלה היא מה תפקיד הכפתור, תמיד ולא ברגע זה. לכן does והפועל בבסיס."},
      {e:"Why is the computer making that noise?", h:"למה המחשב עושה את הרעש הזה?", c:"tech", n:"הרעש נשמע ברגע זה, ולכן is + making."},
      {e:"I'm not feeling well, so I'm staying home today.", h:"אני לא מרגיש טוב, אז אני נשאר בבית היום.", c:"feel"},
      {e:"She speaks three languages.", h:"היא מדברת שלוש שפות.", c:"learn", n:"זו יכולת קבועה, גם כשהיא שותקת. She's speaking אומר שהיא מדברת ברגע זה."},
      {e:"She's speaking English with the new client.", h:"היא מדברת אנגלית עם הלקוח החדש (עכשיו).", c:"work"},
      {e:"Do you see that man over there?", h:"אתה רואה את האיש ההוא שם?", c:"friends", n:"see הוא מה שהעיניים קולטות, בלי מאמץ, ולכן הוא מצב ובא בלי ing. גם כשזה קורה עכשיו."},
      /* richer words, the same grammar */
      {e:"I usually work remotely, but this week I'm working at the office.", h:"אני בדרך כלל עובד מרחוק, אבל השבוע אני עובד במשרד.", c:"work", r:1},
      {e:"She rarely complains, but today she's complaining about everything.", h:"היא מתלוננת לעתים רחוקות, אבל היום היא מתלוננת על הכול.", c:"feel", r:1},
      {e:"The company sells software, and now it's developing an app.", h:"החברה מוכרת תוכנות, ועכשיו היא מפתחת אפליקציה.", c:"tech", r:1},
      {e:"I believe he's telling the truth.", h:"אני מאמין שהוא אומר את האמת.", c:"friends", r:1, n:"believe מתאר מצב ולא פעולה, ולכן הווה פשוט. telling היא פעולה באמצע."},
      {e:"He teaches history, but this year he's teaching math.", h:"הוא מלמד היסטוריה, אבל השנה הוא מלמד מתמטיקה.", c:"learn", r:1},
      {e:"We're staying with friends until the renovation ends.", h:"אנחנו גרים אצל חברים עד שהשיפוץ מסתיים.", c:"home", r:1},
      {e:"She seems calm, but she's hiding something.", h:"היא נראית רגועה, אבל היא מסתירה משהו.", c:"feel", r:1, n:"seem הוא מצב, ולכן בלי ing. hiding קורה עכשיו."},
      {e:"The committee meets once a month.", h:"הוועדה נפגשת פעם בחודש.", c:"work", r:1},
      {e:"I understand your concern.", h:"אני מבין את הדאגה שלך.", c:"work", r:1},
      {e:"They're testing a new treatment this year.", h:"השנה הם בודקים טיפול חדש.", c:"learn", r:1},
      {e:"The restaurant gets crowded on weekends.", h:"המסעדה מתמלאת בסופי שבוע.", c:"food", r:1},
      {e:"Are you waiting for a signature?", h:"אתה מחכה לחתימה?", c:"work", r:1}
    ]
  }
  ],
  traps: [
    {t:"pc", h:"אני עובד עכשיו (באמצע העבודה).", w:"I work now.", o:["I'm working now.","I work now.","I working now."],
     y:"כשמשהו בתהליך ברגע הזה, באנגלית משתמשים ב־be + ing: I'm working now. I work now יובן, אבל לדובר אנגלית הוא נשמע כמו ״מעכשיו אני עובד (באופן קבוע)״, למשל אחרי שמצאת עבודה. I working חסר את be, ונשמע שבור. בעברית ״אני עובד״ משמש לשתי המשמעויות, ולכן קל לפספס את הבחירה."},
    {t:"pc", h:"יורד גשם.", w:"Raining.", o:["It's raining.","Raining.","It rains now."],
     y:"באנגלית משפט חייב להתחיל במישהו או במשהו, ובמזג אוויר זה It: It's raining. בעברית ״יורד גשם״ ולא פותחים בשום מילה נוספת, ולכן הראש מדלג על It. Raining לבד נשמע כמו כותרת ולא כמו משפט. It rains now מערבב: rains לבד מתאר משהו שחוזר, ו־now מתאר את הרגע."},
    {t:"pc", h:"מה אתה עושה (עכשיו)?", w:"What do you doing?", o:["What are you doing?","What do you doing?","What you do now?"],
     y:"שאלה על משהו שבתהליך: be קופץ קדימה, והפועל עם ing: What are you doing? do לא בא עם be + ing, ולכן What do you doing שגוי. What you do now חסר קרון ונשמע שבור. שים לב: What do you do? היא שאלה אחרת, ״במה אתה עובד?״."},
    {t:"pc", h:"היא לא באה (היא לא מגיעה הערב).", w:"She doesn't coming.", o:["She isn't coming.","She doesn't coming.","She not coming."],
     y:"השלילה של be + ing: not אחרי be: She isn't coming (או She's not coming). doesn't לא בא עם ing. She not coming חסר את be. כאן be + ing מתאר תוכנית קרובה, וגם בה החוקים זהים."},
    {t:"pc", h:"אני מחפש את המפתחות שלי.", w:"I'm searching my keys.", o:["I'm looking for my keys.","I'm searching my keys.","I look my keys."],
     y:"״לחפש״ משהו שאבד הוא look for: I'm looking for my keys. I'm searching my keys פירושו שאתה בודק מה יש בתוך המפתחות, כמו search a bag (לחפש בתוך תיק). עם for זה כבר נכון (searching for my keys), אבל נשמע רשמי יותר. ב־I look my keys חסרים גם am עם ing וגם for."},
    {t:"pc", h:"אנחנו מחכים לך.", w:"We are wait to you.", o:["We're waiting for you.","We are wait to you.","We're waiting to you."],
     y:"שני דברים: be + ing צריך את ה־ing (waiting), ו״לחכות ל…״ באנגלית הוא wait for, לא wait to. We are wait חסר ing ונשמע שבור, ו־waiting to you הוא תרגום של ״ל־״ העברית. wait to בא רק לפני פועל: I can't wait to see you."},
    {t:"pcs", h:"אני יודע.", w:"I'm knowing.", o:["I know.","I'm knowing.","I am know."],
     y:"know הוא פועל של מצב, לא של פעולה, ולכן הוא לא בא עם ing, גם כשמדברים על עכשיו: I know. I'm knowing צורם מאוד לדובר אנגלית. I am know מערבב be עם פועל רגיל. אותו כלל ל־need, want, like, understand, remember."},
    {t:"pcs", h:"אני צריך עזרה.", w:"I'm needing help.", o:["I need help.","I'm needing help.","I am need help."],
     y:"need מתאר מצב, ולכן הפועל לבד: I need help, גם אם צריך את העזרה ממש עכשיו. I'm needing נשמע לא טבעי. I am need מערבב be עם פועל. בעברית ״אני צריך״ נשמע כמו פעולה, ולכן מתפתים להוסיף ing."},
    {t:"pcs", h:"אני עובד בהייטק (זו העבודה הקבועה שלי).", w:"I'm working in high-tech.", o:["I work in high-tech.","I'm working in high-tech.","I am work in high-tech."],
     y:"עבודה קבועה היא עובדה על החיים שלך, ולכן הפועל לבד: I work in high-tech. I'm working in high-tech אינו שגוי, אבל הוא נשמע זמני, כאילו זו עבודה לתקופה. I am work חסר ing ושבור."},
    {t:"pcs", h:"אני חושב שזה רעיון טוב.", w:"I'm thinking it's a good idea.", o:["I think it's a good idea.","I'm thinking it's a good idea.","I am think it's a good idea."],
     y:"think במובן ״זו הדעה שלי״ הוא מצב, ולכן בלי ing: I think it's a good idea. עם ing,\u200F think פירושו ״שוקל, באמצע תהליך״: I'm thinking about it. I'm thinking it's a good idea שומעים לפעמים, אבל הוא נשמע מהסס ולא כמו דעה. I am think שבור."},
    {t:"pcs", h:"הוא משחק כדורסל בימי שישי.", w:"He's playing basketball on Fridays.", o:["He plays basketball on Fridays.","He's playing basketball on Fridays.","He play basketball on Fridays."],
     y:"on Fridays (בכל יום שישי) מתאר הרגל, ולכן הפועל לבד, עם s: He plays. He's playing on Fridays נשמע זמני ומוזר, כאילו רק בתקופה הזאת. He play חסר את ה־s של he."},
    {t:"pcs", h:"התיק הזה שלי.", w:"This bag is belonging to me.", o:["This bag belongs to me.","This bag is belonging to me.","This bag belong to me."],
     y:"belong (שייך ל…) מתאר מצב, ולכן הפועל לבד, עם s כי the bag הוא it: This bag belongs to me. is belonging צורם. belong בלי s חסר את ה־s של it. אפשר גם לומר פשוט This bag is mine."}
  ],
  choose: [
    {t:"pc", s:"Shh! The baby ___.", o:["is sleeping","sleeps","sleeping"], y:"התשובה: is sleeping. Shh! אומר שזה קורה עכשיו, ולכן be + ing. sleeps מתאר הרגל, ו־sleeping לבד חסר be."},
    {t:"pc", s:"Look! It ___.", o:["is snowing","snows","snowing"], y:"התשובה: is snowing. Look! מסמן שזה קורה עכשיו, ולכן be + ing. snows מתאר משהו שחוזר (It snows in winter), ו־snowing לבד חסר be."},
    {t:"pc", s:"What ___ you doing?", o:["are","do","is"], y:"התשובה: are. doing בא עם ing, ולכן חייב לפניו am, is או are. עם you זה are, ו־is מתאים רק ל־he, she, it. do לא בא יחד עם ing."},
    {t:"pc", s:"I'm ___ for my keys.", o:["looking","look","looks"], y:"התשובה: looking. אחרי I'm (be) בא פועל עם ing: I'm looking for. look ו־looks אחרי be שגויים. look for פירושו ״לחפש״."},
    {t:"pc", s:"She ___ coming tonight.", o:["isn't","doesn't","not"], y:"התשובה: isn't. coming עם ing, ולכן השלילה היא not אחרי be: She isn't coming. doesn't לא בא עם ing, ו־not לבד חסר את be."},
    {t:"pc", s:"We ___ for the bus right now.", o:["are waiting","wait","waiting"], y:"התשובה: are waiting. right now מסמן את הרגע הזה, ולכן be + ing. wait לבד מתאר הרגל, ו־waiting לבד חסר be."},
    {t:"pc", s:"My phone ___. Can I call you later?", o:["is charging","charges","charging"], y:"התשובה: is charging. הטלפון בטעינה עכשיו, בתהליך, ולכן be + ing. charges מתאר משהו שחוזר, ו־charging לבד חסר be."},
    {t:"pcs", s:"I ___ the answer.", o:["know","am knowing","knowing"], y:"התשובה: know. know הוא פועל של מצב, ולכן בלי ing, גם עכשיו. am knowing צורם, ו־knowing לבד חסר גם be וגם משמעות נכונה."},
    {t:"pcs", s:"She usually ___ the bus.", o:["takes","is taking","take"], y:"התשובה: takes. usually מסמן הרגל, ולכן הפועל לבד, עם s כי she. is taking מתאר עכשיו, ו־take חסר את ה־s."},
    {t:"pcs", s:"Today she ___ a taxi.", o:["is taking","takes","take"], y:"התשובה: is taking. today, בניגוד להרגל, מסמן משהו זמני של היום, ולכן be + ing. takes מתאר הרגל, ו־take חסר s ומתאים ל־I, you, we, they."},
    {t:"pcs", s:"I ___ it's a great idea.", o:["think","am thinking","thinking"], y:"התשובה: think. כאן think הוא הדעה שלך, ודעה היא מצב, ולכן בלי ing. am thinking פירושו ״אני באמצע לשקול״, ונשמע מהסס לפני דעה. thinking לבד חסר את am."},
    {t:"pcs", s:"These days I ___ about changing jobs.", o:["am thinking","think","thinks"], y:"התשובה: am thinking. These days ו״לשקול״ הם תהליך שקורה בתקופה הזאת, ולכן be + ing. think about לבד מתאר הרגל (I often think about it), ו־thinks לא מתאים ל־I."},
    {t:"pcs", s:"He ___ basketball every Friday.", o:["plays","is playing","play"], y:"התשובה: plays. every Friday מסמן הרגל, ולכן הפועל לבד, עם s כי he. is playing מתאר עכשיו, ו־play חסר את ה־s."},
    {t:"pcs", s:"Do you ___ what I mean?", o:["understand","understanding","understands"], y:"התשובה: understand. אחרי do הפועל בבסיס, ו־understand הוא פועל של מצב שלא בא עם ing. understanding אחרי do שגוי, ו־understands עם s לא בא אחרי do."}
  ],
  meaning: [
    {t:"pc", e:"I'm just looking.", o:["אני רק מסתכל (בחנות, לא צריך עזרה)","אני מחפש משהו מסוים","אני רק מחכה"], y:"I'm just looking היא התשובה הרגילה בחנות כשמוכר שואל Can I help you? פירושה: אני רק מסתכל, תודה. ״אני מחפש משהו״ הוא I'm looking for something. ״אני רק מחכה״ הוא I'm just waiting."},
    {t:"pc", e:"What are you doing?", o:["מה אתה עושה עכשיו?","במה אתה עובד?","מה עשית?"], y:"be + ing שואל על הרגע הזה. ״במה אתה עובד?״ הוא What do you do? ו״מה עשית?״ הוא What did you do?"},
    {t:"pc", e:"It's raining.", o:["יורד גשם עכשיו","יורד פה הרבה גשם בדרך כלל","ירד גשם"], y:"is raining מתאר מה שקורה עכשיו. ״הרבה גשם בדרך כלל״ הוא It rains a lot, ו״ירד גשם״ הוא It rained."},
    {t:"pc", e:"He's looking for a job.", o:["הוא מחפש עבודה (בתקופה הזאת)","הוא מסתכל על העבודה שלו","הוא מצא עבודה"], y:"look for פירושו לחפש, ו־be + ing מתאר תהליך בתקופה הזאת. ״מסתכל על״ הוא look at, ו״מצא״ הוא found."},
    {t:"pcs", e:"She's always complaining.", o:["היא כל הזמן מתלוננת (וזה מעצבן)","היא תמיד צודקת","היא התלוננה פעם אחת"], y:"always עם be + ing מביע תלונה: משהו שקורה שוב ושוב ומעצבן. ״תמיד צודקת״ הוא She's always right, ו״התלוננה פעם אחת״ הוא She complained once."},
    {t:"pcs", e:"I'm thinking about it.", o:["אני שוקל את זה","אני חושב שזה טוב","חשבתי על זה"], y:"think עם ing פירושו שקילה, תהליך. ״אני חושב שזה טוב״ הוא דעה: I think it's good, בלי ing. ״חשבתי על זה״ הוא I thought about it."},
    {t:"pcs", e:"I'm having lunch.", o:["אני אוכל ארוחת צהריים עכשיו","יש לי ארוחת צהריים בתיק","אכלתי צהריים"], y:"have עם ing הוא פעולה, כאן ״לאכול״. ״יש לי ארוחת צהריים בתיק״ הוא I have lunch in my bag, בלי ing, ו״אכלתי״ הוא I had lunch."},
    {t:"pcs", e:"He plays the guitar.", o:["הוא מנגן בגיטרה (יודע, באופן קבוע)","הוא מנגן בגיטרה עכשיו","הוא ניגן אתמול"], y:"הפועל לבד מתאר יכולת או הרגל: הוא יודע לנגן, ומנגן מדי פעם. ״עכשיו״ הוא He's playing the guitar, ו״ניגן״ הוא He played."}
  ],
  scene: {
    who: "Ben · video call from London",
    intro: "ענה לבן כמו שאתה יכול עכשיו, גם אם לא בטוח. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: be + ing למה שקורה עכשיו ובתקופה הזאת, והפועל לבד למה שקורה בדרך כלל.",
    q: [
      {e:"Hey! I can hear some noise. What are you doing right now?", h:"ספר מה אתה עושה עכשיו.", m:"I'm cooking dinner. / I'm making coffee."},
      {e:"Where is everyone?", h:"ספר מה האנשים בבית עושים עכשיו.", m:"My family is watching TV in the living room."},
      {e:"Is it raining there? It's raining here, as usual.", h:"ספר מה מזג האוויר עכשיו.", m:"No, it isn't. It's sunny and hot."},
      {e:"What are you working on these days?", h:"ספר על מה אתה עובד בתקופה הזאת.", m:"I'm working on an automation project."},
      {e:"Do you still work at the same place?", h:"ענה אם אתה עדיין עובד באותו מקום, ומה אתה עושה שם בדרך כלל.", m:"Yes, I do. I usually teach in the morning."},
      {e:"Are you learning anything new?", h:"ספר מה אתה לומד בימים אלה.", m:"Yes. I'm learning English, and I'm practicing every day."}
    ]
  }
});
