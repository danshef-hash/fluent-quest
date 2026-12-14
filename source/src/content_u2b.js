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
      {e:"I'm … right now.", h:"אני … עכשיו."},
      {e:"What are you doing?", h:"מה אתה עושה (עכשיו)?"},
      {e:"I'm working on …", h:"אני עובד על …"},
      {e:"I'm looking for …", h:"אני מחפש …", n:"look for = לחפש."},
      {e:"We're waiting for …", h:"אנחנו מחכים ל…", n:"wait for, עם for."},
      {e:"It's raining.", h:"יורד גשם.", n:"באנגלית חייבים It."},
      {e:"These days I'm …", h:"בימים אלה אני …"},
      {e:"I'm just looking, thanks.", h:"אני רק מסתכל, תודה (בחנות)."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "be ואחריו פועל עם ing מתאר משהו שבתהליך: קורה ממש עכשיו, ברגע הדיבור (I'm cooking dinner), או קורה בתקופה הזאת, באופן זמני (I'm learning English these days. We're staying with my parents this week).",
        "בספרים קוראים לזה present continuous. ברכבת: קרון be, ואחריו הפועל עם הסיומת ing, שאומרת ״באמצע, בתהליך״."
      ]},
      {h:"איך בונים את זה", p:[
        "§Subject + am / is / are + verb-ing + the rest",
        "be כאן הוא קרון: הוא נושא את מי שעושה ואת ההווה (I'm, she's, they're), והפועל עם ing אחריו אומר מה בתהליך.",
        "בדיבור כמעט תמיד מקצרים: I'm working, she's sleeping, they're playing.",
        "שני החלקים חובה: I working (בלי be) ו־I am work (בלי ing) שבורים."
      ]},
      {h:"איך מוסיפים ing", p:[
        "ברוב הפעלים מוסיפים ing: work ← working · eat ← eating · play ← playing.",
        "פועל שנגמר ב־e אחרי עיצור: מורידים את ה־e: make ← making · write ← writing · come ← coming.",
        "מילה קצרה שנגמרת בתנועה אחת ועיצור אחד: מכפילים את העיצור: sit ← sitting · run ← running · swim ← swimming · stop ← stopping.",
        "ie הופך ל־y: lie ← lying · die ← dying."
      ]},
      {h:"שאלה ושלילה: be עושה את העבודה", p:[
        "בשאלה, be קופץ לפני מי שעושה: Are you listening? Is it working? What are you doing?",
        "בשלילה, not נכנס אחרי be: I'm not watching. She isn't coming. They aren't working today.",
        "בלי do: Do you working? ו־I don't working שגויים. יש be במשפט, ולכן הוא הקרון שקופץ ומקבל not."
      ]},
      {h:"עכשיו, או בתקופה הזאת", p:[
        "״עכשיו״ לא חייב להיות השנייה הזאת. I'm reading a great book: אני באמצע הספר בתקופה הזאת, גם אם עכשיו אני לא קורא. He's looking for a new job: הוא בתהליך חיפוש.",
        "גם מגמה שמתפתחת: Prices are going up. The team is growing fast.",
        "המילים שמסמנות את זה: now, right now, at the moment, today, this week, these days, currently, וגם Look! ו־Listen!"
      ]},
      {h:"פעלים שלא באים עם ing", p:[
        "יש פעלים שמתארים מצב ולא פעולה, והם כמעט תמיד בלי ing, גם כשמדברים על עכשיו: know, like, love, hate, want, need, prefer, understand, believe, remember, forget, mean, belong, seem.",
        "I know the answer (לא I'm knowing). I need help now (לא I'm needing). Do you understand? (לא Are you understanding).",
        "בכלי הבא נראה פעלים שיש להם שתי משמעויות, כמו think ו־have."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אני עובד״ אומר גם ״עכשיו״ וגם ״בדרך כלל״. אין הבחנה, ולכן הראש לא יודע שצריך לבחור. התוצאה: I work now במקום I'm working now, או I am work, חצי מבנה.",
        "וגם: ״יורד גשם״ בלי נושא. באנגלית חייבים It: It's raining."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I working: חסר be, נשמע שבור.",
        "I work now: יבין, אבל זה נשמע כמו ״מעכשיו אני עובד (באופן קבוע)״, ולא כמו ״אני באמצע לעבוד״.",
        "I'm knowing: צורם מאוד, כמו טעות ברורה."
      ]}
    ],
    bridges: [
      {h:"מה אתה עושה (עכשיו)?", e:"What are you doing?", n:"are קפץ, doing עם ing"},
      {h:"אני עובד על פרויקט חדש", e:"I'm working on a new project.", n:"work on = לעבוד על"},
      {h:"יורד גשם", e:"It's raining.", n:"It + is + raining"},
      {h:"אני מחפש את המפתחות", e:"I'm looking for my keys.", n:"look for = לחפש"},
      {h:"היא מדברת בטלפון", e:"She's talking on the phone.", n:"on the phone"},
      {h:"אנחנו מחכים לך", e:"We're waiting for you.", n:"wait for"},
      {h:"אני לא מבין", e:"I don't understand.", n:"פועל מצב: בלי ing"}
    ],
    pairs: [
      {a:["What do you do?","במה אתה עובד?"], b:["What are you doing?","מה אתה עושה עכשיו?"], w:"הפועל לבד שואל על משהו קבוע, ולכן זו השאלה על המקצוע. be + ing שואל על הרגע הזה."},
      {a:["It rains a lot here.","יורד פה הרבה גשם (בדרך כלל)."], b:["It's raining.","יורד גשם (עכשיו)."], w:"rains לבד מתאר משהו שחוזר, אקלים. is raining מתאר מה קורה ברגע הזה."},
      {a:["Water boils at 100 degrees.","מים רותחים ב־100 מעלות (עובדה)."], b:["The water is boiling.","המים רותחים (עכשיו, בסיר)."], w:"עובדה קבועה: הפועל לבד. משהו שבתהליך עכשיו: be + ing."},
      {a:["I'm reading a great book.","אני קורא ספר מעולה (בתקופה הזאת)."], b:["I read a lot.","אני קורא הרבה (באופן כללי)."], w:"be + ing יכול לתאר משהו שאתה באמצעו בתקופה הזאת. הפועל לבד מתאר הרגל."}
    ],
    examples: [
      {e:"I'm cooking dinner right now.", h:"אני מבשל ארוחת ערב עכשיו.", c:"food"},
      {e:"What are you doing?", h:"מה אתה עושה (עכשיו)?", c:"daily"},
      {e:"She's talking on the phone.", h:"היא מדברת בטלפון.", c:"friends"},
      {e:"It's raining again.", h:"שוב יורד גשם.", c:"daily"},
      {e:"We're waiting for the bus.", h:"אנחנו מחכים לאוטובוס.", c:"travel", n:"wait for."},
      {e:"The kids are sleeping.", h:"הילדים ישנים.", c:"home"},
      {e:"I'm working on a new project.", h:"אני עובד על פרויקט חדש.", c:"work"},
      {e:"He's looking for a new job.", h:"הוא מחפש עבודה חדשה.", c:"work", n:"בתקופה הזאת, לא בהכרח ברגע זה."},
      {e:"I'm learning English these days.", h:"אני לומד אנגלית בימים אלה.", c:"learn"},
      {e:"Are you listening?", h:"אתה מקשיב?", c:"daily"},
      {e:"I'm not watching, you can turn it off.", h:"אני לא צופה, אפשר לכבות.", c:"fun"},
      {e:"Is it working now?", h:"זה עובד עכשיו?", c:"tech"},
      {e:"They're building a new mall near us.", h:"בונים קניון חדש לידנו.", c:"home", n:"״בונים״ בסתמי: they're building."},
      {e:"My phone is charging.", h:"הטלפון שלי בטעינה.", c:"tech"},
      {e:"She's wearing a red dress.", h:"היא לובשת שמלה אדומה.", c:"friends"},
      {e:"We're staying with my parents this week.", h:"אנחנו גרים אצל ההורים שלי השבוע.", c:"home", n:"זמני: השבוע."},
      {e:"Why are you laughing?", h:"למה אתה צוחק?", c:"feel"},
      {e:"I'm reading a great book.", h:"אני קורא ספר מעולה.", c:"learn", n:"בתקופה הזאת."},
      {e:"The water is boiling.", h:"המים רותחים.", c:"food"},
      {e:"Who's calling?", h:"מי מתקשר?", c:"friends", n:"who's = who is."},
      {e:"I'm trying to fix the printer.", h:"אני מנסה לתקן את המדפסת.", c:"tech"},
      {e:"Prices are going up.", h:"המחירים עולים.", c:"food", n:"מגמה שמתפתחת עכשיו."},
      {e:"He isn't feeling well today.", h:"הוא לא מרגיש טוב היום.", c:"feel"},
      {e:"We're having lunch. Can I call you back?", h:"אנחנו אוכלים צהריים. אפשר לחזור אליך?", c:"food", n:"have במובן ״לאכול״ הוא פעולה, ולכן ing."},
      {e:"Everyone is waiting for you.", h:"כולם מחכים לך.", c:"work", n:"everyone כמו he: is."},
      {e:"I'm thinking about it.", h:"אני חושב על זה (שוקל).", c:"feel"},
      {e:"The team is growing fast.", h:"הצוות גדל מהר.", c:"work"},
      {e:"My son is learning to ride a bike.", h:"הבן שלי לומד לרכוב על אופניים.", c:"home"},
      {e:"Are you still working there?", h:"אתה עדיין עובד שם?", c:"work"},
      {e:"I'm just looking, thanks.", h:"אני רק מסתכל, תודה.", c:"fun", n:"בחנות, כשמוכר שואל אם אפשר לעזור."},
      {e:"The baby is crying.", h:"התינוק בוכה.", c:"home"}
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
      {e:"I usually …, but today I'm …", h:"בדרך כלל אני …, אבל היום אני …"},
      {e:"at the moment / these days", h:"כרגע / בימים אלה"},
      {e:"every day / usually / always", h:"כל יום / בדרך כלל / תמיד"},
      {e:"I think … / I'm thinking about …", h:"אני חושב ש… (דעה) / אני שוקל …"},
      {e:"You look …", h:"אתה נראה …", n:"look במובן ״נראה״: בלי ing."},
      {e:"I know. / I understand. / I need …", h:"אני יודע. / אני מבין. / אני צריך …", n:"פעלים של מצב."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "באנגלית יש שני זמני הווה, ובעברית אחד. הפועל לבד מתאר משהו קבוע: הרגל, שגרה, עובדה (I work in a bank). be + ing מתאר משהו שבתהליך: עכשיו, או רק בתקופה הזאת (I'm working from home this week).",
        "המשמעות היא שמחליטה, לא המילה בעברית. ״אני עובד״ יכול להיות כל אחד מהשניים."
      ]},
      {h:"מבחן מהיר", p:[
        "שאל את עצמך: אפשר להוסיף ״בדרך כלל״, ״תמיד״ או ״כל יום״? אז הפועל לבד.",
        "אפשר להוסיף ״ממש עכשיו״, ״בימים אלה״ או ״השבוע״? אז be + ing.",
        "§usually, always, every day  →  I work",
        "§right now, today, these days  →  I'm working"
      ]},
      {h:"המילים שעוזרות", p:[
        "הרגל וקביעות: every day, usually, always, often, sometimes, never, on Mondays, in the morning.",
        "עכשיו או זמני: now, right now, at the moment, today, this week, these days, currently, Look!, Listen!",
        "אפשר לחבר את שניהם במשפט אחד: I usually drive to work, but today I'm taking the train."
      ]},
      {h:"פעלים של מצב", p:[
        "know, like, love, hate, want, need, prefer, understand, believe, remember, forget, mean, own, belong, seem, cost: הם מתארים מצב ולא פעולה, ולכן כמעט תמיד בלי ing, גם עכשיו.",
        "I need a break now. Do you understand me? This bag belongs to me. I want a coffee."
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
        "הטעויות הנפוצות: He's playing basketball on Fridays (הרגל עם ing, נשמע מוזר), I'm knowing, I'm needing, ו־I am understand."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I'm working every day: נשמע כאילו זה זמני, לתקופה הזאת בלבד.",
        "I'm wanting a coffee: יבין, אבל זה נשמע לא טבעי.",
        "I work now (במקום I'm working now): נשמע כמו ״מעכשיו אני עובד״."
      ]}
    ],
    bridges: [
      {h:"אני עובד בהייטק (קבוע)", e:"I work in high-tech.", n:"קבוע: הפועל לבד"},
      {h:"היום אני עובד מהבית", e:"Today I'm working from home.", n:"זמני: be + ing"},
      {h:"אני חושב שזה טוב", e:"I think it's good.", n:"דעה: בלי ing"},
      {h:"אני חושב על זה (שוקל)", e:"I'm thinking about it.", n:"שוקל: עם ing"},
      {h:"אתה נראה עייף", e:"You look tired.", n:"look = נראה: בלי ing"},
      {h:"אני צריך הפסקה", e:"I need a break.", n:"פועל מצב"}
    ],
    pairs: [
      {a:["I live in Tel Aviv.","אני גר בתל אביב (זה הבית שלי)."], b:["I'm living with my parents right now.","אני גר אצל ההורים שלי כרגע (באופן זמני)."], w:"live לבד מתאר את הבית הקבוע. be + ing מתאר מצב זמני."},
      {a:["She plays the piano.","היא מנגנת בפסנתר (יודעת לנגן, מנגנת באופן קבוע)."], b:["She's playing the piano.","היא מנגנת בפסנתר (עכשיו)."], w:"הפועל לבד מתאר יכולת או הרגל. be + ing מתאר מה שקורה ברגע הזה."},
      {a:["I think so.","אני חושב שכן (דעה)."], b:["I'm thinking.","אני חושב (עכשיו, בתהליך)."], w:"think כדעה הוא מצב, ולכן בלי ing. think כתהליך של מחשבה הוא פעולה, ולכן עם ing."},
      {a:["He's always late.","הוא תמיד מאחר (עובדה)."], b:["He's always complaining.","הוא כל הזמן מתלונן (וזה מעצבן)."], w:"be עם תיאור (late) מתאר עובדה. always עם be + ing מוסיף טון של תלונה."}
    ],
    examples: [
      {e:"I usually drive to work, but today I'm taking the train.", h:"בדרך כלל אני נוסע לעבודה ברכב, אבל היום אני נוסע ברכבת.", c:"travel"},
      {e:"She works in a bank, but this month she's working from home.", h:"היא עובדת בבנק, אבל החודש היא עובדת מהבית.", c:"work"},
      {e:"I know the answer.", h:"אני יודע את התשובה.", c:"learn", n:"פועל מצב: בלי ing."},
      {e:"I need a break.", h:"אני צריך הפסקה.", c:"feel"},
      {e:"Do you understand me?", h:"אתה מבין אותי?", c:"learn"},
      {e:"We usually eat at seven.", h:"בדרך כלל אנחנו אוכלים בשבע.", c:"food"},
      {e:"Look! It's snowing.", h:"תראה! יורד שלג.", c:"daily"},
      {e:"He plays basketball on Fridays.", h:"הוא משחק כדורסל בימי שישי.", c:"fun", n:"הרגל: הפועל לבד."},
      {e:"He's playing basketball right now.", h:"הוא משחק כדורסל עכשיו.", c:"fun"},
      {e:"I think it's a good idea.", h:"אני חושב שזה רעיון טוב.", c:"work", n:"דעה: בלי ing."},
      {e:"I'm thinking about changing jobs.", h:"אני שוקל להחליף עבודה.", c:"work", n:"שוקל: עם ing."},
      {e:"You look tired.", h:"אתה נראה עייף.", c:"feel"},
      {e:"What are you looking at?", h:"על מה אתה מסתכל?", c:"daily"},
      {e:"I have two brothers.", h:"יש לי שני אחים.", c:"home"},
      {e:"We're having a great time here.", h:"אנחנו נהנים פה מאוד.", c:"fun", n:"have a good time: פעולה, עם ing."},
      {e:"This coffee tastes great.", h:"הקפה הזה טעים מאוד.", c:"food", n:"taste = יש לו טעם: מצב."},
      {e:"She's always complaining about her job.", h:"היא כל הזמן מתלוננת על העבודה שלה.", c:"work", n:"always + ing: תלונה."},
      {e:"It rains a lot in winter.", h:"יורד הרבה גשם בחורף.", c:"daily"},
      {e:"I don't remember his name.", h:"אני לא זוכר את השם שלו.", c:"friends"},
      {e:"Are you using this chair?", h:"אתה משתמש בכיסא הזה?", c:"daily"},
      {e:"I use my laptop every day.", h:"אני משתמש במחשב הנייד שלי כל יום.", c:"tech"},
      {e:"These days I'm reading a lot about AI.", h:"בימים אלה אני קורא הרבה על AI.", c:"tech"},
      {e:"My brother lives in Berlin, but he's visiting us this week.", h:"אחי גר בברלין, אבל הוא מבקר אצלנו השבוע.", c:"home"},
      {e:"I want a coffee.", h:"אני רוצה קפה.", c:"food", n:"want: מצב, בלי ing."},
      {e:"This bag belongs to me.", h:"התיק הזה שלי.", c:"daily"},
      {e:"What does this button do?", h:"מה הכפתור הזה עושה?", c:"tech", n:"מה הוא עושה באופן קבוע: הפועל לבד."},
      {e:"Why is the computer making that noise?", h:"למה המחשב עושה את הרעש הזה?", c:"tech", n:"עכשיו: be + ing."},
      {e:"I'm not feeling well, so I'm staying home today.", h:"אני לא מרגיש טוב, אז אני נשאר בבית היום.", c:"feel"},
      {e:"She speaks three languages.", h:"היא מדברת שלוש שפות.", c:"learn", n:"יכולת קבועה."},
      {e:"She's speaking English with the new client.", h:"היא מדברת אנגלית עם הלקוח החדש (עכשיו).", c:"work"},
      {e:"Do you see that man over there?", h:"אתה רואה את האיש ההוא שם?", c:"friends", n:"see = לראות: מצב, בלי ing."}
    ]
  }
  ],
  traps: [
    {t:"pc", h:"אני עובד עכשיו (באמצע העבודה).", w:"I work now.", o:["I'm working now.","I work now.","I working now."],
     y:"כשמשהו בתהליך ברגע הזה, באנגלית משתמשים ב־be + ing: I'm working now. I work now יובן, אבל לדובר אנגלית הוא נשמע כמו ״מעכשיו אני עובד (באופן קבוע)״, למשל אחרי שמצאת עבודה. I working חסר את be, ונשמע שבור. בעברית ״אני עובד״ משמש לשתי המשמעויות, ולכן קל לפספס את הבחירה."},
    {t:"pc", h:"יורד גשם.", w:"Raining.", o:["It's raining.","Raining.","It rains now."],
     y:"באנגלית משפט חייב נושא, ובמזג אוויר הנושא הוא It: It's raining. בעברית ״יורד גשם״ בלי נושא, ולכן הראש מדלג עליו. Raining לבד נשמע כמו כותרת ולא כמו משפט. It rains now מערבב: rains לבד מתאר משהו שחוזר, ו־now מתאר את הרגע."},
    {t:"pc", h:"מה אתה עושה (עכשיו)?", w:"What do you doing?", o:["What are you doing?","What do you doing?","What you do now?"],
     y:"שאלה על משהו שבתהליך: be קופץ קדימה, והפועל עם ing: What are you doing? do לא בא עם be + ing, ולכן What do you doing שגוי. What you do now חסר קרון ונשמע שבור. שים לב: What do you do? היא שאלה אחרת, ״במה אתה עובד?״."},
    {t:"pc", h:"היא לא באה (היא לא מגיעה הערב).", w:"She doesn't coming.", o:["She isn't coming.","She doesn't coming.","She not coming."],
     y:"השלילה של be + ing: not אחרי be: She isn't coming (או She's not coming). doesn't לא בא עם ing. She not coming חסר את be. כאן be + ing מתאר תוכנית קרובה, וגם בה החוקים זהים."},
    {t:"pc", h:"אני מחפש את המפתחות שלי.", w:"I'm searching my keys.", o:["I'm looking for my keys.","I'm searching my keys.","I look my keys."],
     y:"״לחפש״ באנגלית יומיומית: look for: I'm looking for my keys. search my keys פירושו לחפש בתוך המפתחות (לסרוק אותם), כמו search the room. אם רוצים search, אומרים search for my keys, אבל זה פחות טבעי. I look my keys חסר גם be + ing וגם for."},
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
    {t:"pc", s:"What ___ you doing?", o:["are","do","is"], y:"התשובה: are. doing עם ing דורש be לפניו, ועם you,\u200F be הוא are. do לא בא עם ing, ו־is מתאים ל־he, she, it."},
    {t:"pc", s:"I'm ___ for my keys.", o:["looking","look","looks"], y:"התשובה: looking. אחרי I'm (be) בא פועל עם ing: I'm looking for. look ו־looks אחרי be שגויים. look for פירושו ״לחפש״."},
    {t:"pc", s:"She ___ coming tonight.", o:["isn't","doesn't","not"], y:"התשובה: isn't. coming עם ing, ולכן השלילה היא not אחרי be: She isn't coming. doesn't לא בא עם ing, ו־not לבד חסר את be."},
    {t:"pc", s:"We ___ for the bus right now.", o:["are waiting","wait","waiting"], y:"התשובה: are waiting. right now מסמן את הרגע הזה, ולכן be + ing. wait לבד מתאר הרגל, ו־waiting לבד חסר be."},
    {t:"pc", s:"My phone ___. Can I call you later?", o:["is charging","charges","charging"], y:"התשובה: is charging. הטלפון בטעינה עכשיו, בתהליך, ולכן be + ing. charges מתאר משהו שחוזר, ו־charging לבד חסר be."},
    {t:"pcs", s:"I ___ the answer.", o:["know","am knowing","knowing"], y:"התשובה: know. know הוא פועל של מצב, ולכן בלי ing, גם עכשיו. am knowing צורם, ו־knowing לבד חסר גם be וגם משמעות נכונה."},
    {t:"pcs", s:"She usually ___ the bus.", o:["takes","is taking","take"], y:"התשובה: takes. usually מסמן הרגל, ולכן הפועל לבד, עם s כי she. is taking מתאר עכשיו, ו־take חסר את ה־s."},
    {t:"pcs", s:"Today she ___ a taxi.", o:["is taking","takes","take"], y:"התשובה: is taking. today, בניגוד להרגל, מסמן משהו זמני של היום, ולכן be + ing. takes מתאר הרגל, ו־take חסר s ומתאים ל־I, you, we, they."},
    {t:"pcs", s:"I ___ it's a great idea.", o:["think","am thinking","thinking"], y:"התשובה: think. כאן think הוא דעה, מצב, ולכן בלי ing. am thinking פירושו ״שוקל״, ונשמע מהסס לפני דעה. thinking לבד חסר be."},
    {t:"pcs", s:"These days I ___ about changing jobs.", o:["am thinking","think","thinks"], y:"התשובה: am thinking. These days ו״לשקול״ הם תהליך שקורה בתקופה הזאת, ולכן be + ing. think about לבד מתאר הרגל (I often think about it), ו־thinks לא מתאים ל־I."},
    {t:"pcs", s:"He ___ basketball every Friday.", o:["plays","is playing","play"], y:"התשובה: plays. every Friday מסמן הרגל, ולכן הפועל לבד, עם s כי he. is playing מתאר עכשיו, ו־play חסר את ה־s."},
    {t:"pcs", s:"Do you ___ what I mean?", o:["understand","understanding","understands"], y:"התשובה: understand. אחרי do הפועל בבסיס, ו־understand הוא פועל של מצב שלא בא עם ing. understanding אחרי do שגוי, ו־understands עם s לא בא אחרי do."}
  ],
  meaning: [
    {t:"pc", e:"I'm just looking.", o:["אני רק מסתכל (בחנות, לא צריך עזרה)","אני מחפש משהו מסוים","אני רק מחכה"], y:"I'm just looking היא התשובה הרגילה בחנות כשמוכר שואל Can I help you? פירושה: אני רק מסתכל, תודה. ״אני מחפש משהו״ הוא I'm looking for something."},
    {t:"pc", e:"What are you doing?", o:["מה אתה עושה עכשיו?","במה אתה עובד?","מה עשית?"], y:"be + ing שואל על הרגע הזה. ״במה אתה עובד?״ הוא What do you do? ו״מה עשית?״ הוא What did you do?"},
    {t:"pc", e:"It's raining.", o:["יורד גשם עכשיו","יורד פה הרבה גשם בדרך כלל","ירד גשם"], y:"is raining מתאר מה שקורה עכשיו. ״הרבה גשם בדרך כלל״ הוא It rains a lot, ו״ירד גשם״ הוא It rained."},
    {t:"pc", e:"He's looking for a job.", o:["הוא מחפש עבודה (בתקופה הזאת)","הוא מסתכל על העבודה שלו","הוא מצא עבודה"], y:"look for פירושו לחפש, ו־be + ing מתאר תהליך בתקופה הזאת. ״מסתכל על״ הוא look at, ו״מצא״ הוא found."},
    {t:"pcs", e:"She's always complaining.", o:["היא כל הזמן מתלוננת (וזה מעצבן)","היא תמיד צודקת","היא התלוננה פעם אחת"], y:"always עם be + ing מביע תלונה: משהו שקורה שוב ושוב ומעצבן. ״תמיד צודקת״ הוא She's always right, ו״התלוננה פעם אחת״ הוא She complained once."},
    {t:"pcs", e:"I'm thinking about it.", o:["אני שוקל את זה","אני חושב שזה טוב","חשבתי על זה"], y:"think עם ing פירושו שקילה, תהליך. ״אני חושב שזה טוב״ הוא דעה: I think it's good, בלי ing. ״חשבתי על זה״ הוא I thought about it."},
    {t:"pcs", e:"I'm having lunch.", o:["אני אוכל ארוחת צהריים עכשיו","יש לי ארוחת צהריים בתיק","אכלתי צהריים"], y:"have עם ing הוא פעולה, כאן ״לאכול״. ״יש לי ארוחה בתיק״ הוא I have lunch in my bag, בלי ing, ו״אכלתי״ הוא I had lunch."},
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
