/* World 5, unit 2: hedging and diplomacy. Hedging claims (It seems that…, The data suggests…, tend to, be likely to, may / might, to some extent, arguably, I'd say); diplomatic criticism and bad news (not entirely, not quite, a little, less than ideal, room for improvement, we instead of you, passive to avoid blame, negative questions as suggestions). */
window.UNITS.push({
  id: "u5b", world: 5, order: 2,
  chapter: "עולם 5 · המקצוען",
  title: "לרכך",
  story: "קארן, אנליסטית של קרן ההשקעות, עוברת על הנתונים שלך לפני הפגישה עם השותפים. כל משפט שאתה אומר הוא הבטחה. בסוף היחידה תדע לטעון בזהירות, בלי להבטיח יותר ממה שהנתונים אומרים, ולמסור ביקורת וחדשות רעות בלי להאשים.",
  goals: [
    "לטעון בזהירות: It seems that… The data suggests that…",
    "לתאר נטייה וסבירות: Users tend to… Sales are likely to grow.",
    "להגביל טענה: to some extent, in most cases, I'd say…",
    "לבקר בעדינות: That's not entirely accurate. There may be some room for improvement.",
    "למסור חדשות רעות בלי להאשים: The deadline was missed. We may need to look at this again."
  ],
  coach: "World 5 (C1), unit 'Hedging and diplomacy': hedging claims with seem / appear (It seems that…, It appears to be…), The data suggests / indicates that…, tend to + verb, be likely / unlikely to + verb, It's likely that…, may / might / could, adverbs (probably, arguably, generally, possibly), limiters (to some extent, in most cases, to a large degree, I'd say, as far as we know), avoiding always / never / everyone; diplomatic language: understatement (not entirely, not quite, a little, slightly, less than ideal, not ideal, could be better), There may be some room for improvement, It's not quite what we had in mind, we instead of you (We may need to…), passive to avoid blame (The deadline was missed, Mistakes were made), negative questions as suggestions (Shouldn't we…?, Isn't it a bit…?). Typical Hebrew-speaker errors: 'It seems me that', 'It seems like that', 'Users are tend to', 'Sales are likely grow', 'Sales likely to grow', 'Everyone loves it' in a pitch, 'You did it wrong', 'Your report is bad', overusing 'I think' instead of varied hedges, stacking hedges ('It might possibly perhaps').",
  ctx: window.FQ_CTX,
  mission: "w5",
  tools: [
  {
    id: "hedge",
    name: "לטעון בזהירות: It seems that…",
    tag: "It seems that… / tend to / is likely to / to some extent",
    goal: "לטעון טענות בזהירות, בלי להבטיח יותר ממה שהנתונים אומרים, כמו שעושים בעולם המקצועי והאקדמי.",
    train: [["It seems","rest","נראה"],["that","q","ש…"],["users","subj","מי"],["prefer","v","פועל"],["short lessons.","rest","השאר"]],
    hint: ["במקום עובדה מוחלטת: It seems that… / It appears that… / The data suggests that…","הרגל כללי: tend to + פועל בבסיס (Users tend to leave after a week).","סבירות: is likely to / is unlikely to + בסיס, או may, might ו־could","הגבלה: to some extent / in most cases / I'd say / arguably"],
    dis: ["always","will","sure","are"],
    chunks: [
      {e:"It seems that …", h:"נראה ש…"},
      {e:"The data suggests that …", h:"הנתונים מרמזים ש…"},
      {e:"… tend to …", h:"… נוטים ל…"},
      {e:"… is likely to …", h:"סביר ש… / צפוי ל…"},
      {e:"to some extent", h:"במידה מסוימת"},
      {e:"in most cases", h:"ברוב המקרים"},
      {e:"I'd say that …", h:"הייתי אומר ש…"},
      {e:"as far as we know", h:"ככל הידוע לנו"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "״לגדר״ טענה (hedging) הוא להשאיר בה מקום לספק. Users like it (המשתמשים אוהבים את זה) הוא הבטחה, ומספיק משתמש אחד כדי לסתור אותה. It seems that users like it (נראה שהמשתמשים אוהבים את זה) הוא תיאור זהיר של מה שראית.",
        "בפגישה עם משקיעים, במאמר, בדוח או מול לקוח, טענה מוחלטת שמתבררת כלא מדויקת פוגעת באמינות שלך. טענה זהירה נשמעת מקצועית ובוגרת."
      ]},
      {h:"ארגז הכלים", p:[
        "§פעלים: seem, appear, suggest, indicate, tend to",
        "§מילות ״אולי״: may, might, could",
        "§מילות הסתייגות: probably, possibly, generally, arguably",
        "§ביטויים: to some extent, in most cases, as far as we know, I'd say",
        "seem ו־appear הם ״נראה ש…״. suggest ו־indicate הם ״מרמז, מצביע על…״. tend to הוא ״נוטה ל…״. arguably הוא ״אפשר לטעון ש…״. to some extent הוא ״במידה מסוימת״. as far as we know הוא ״עד כמה שידוע לנו״. בוחרים אחד או שניים במשפט, לא את כולם."
      ]},
      {h:"seem ו־appear", p:[
        "It seems that the problem is the price (נראה שהבעיה היא המחיר). It appears that the server was down (ככל הנראה השרת היה למטה). appear רשמי קצת יותר.",
        "אפשר גם לפתוח בדבר עצמו, ואז בא to: The problem seems to be the price (נראה שהבעיה היא המחיר). The app appears to work (נראה שהאפליקציה עובדת).",
        "אחרי seem יכול לבוא גם תיאור: She seems happy (היא נראית שמחה). אם רוצים לומר ״לי״, מוסיפים to: It seems to me. לא It seems me."
      ]},
      {h:"tend to ו־likely", p:[
        "tend to הוא ״נוטה ל…״: זה קורה בדרך כלל, אבל לא תמיד. Users tend to leave after a week (משתמשים נוטים לעזוב אחרי שבוע). People tend to forget (אנשים נוטים לשכוח).",
        "be likely to הוא ״סביר ש…״: Sales are likely to grow (סביר שהמכירות יגדלו). ההפך הוא unlikely: It's unlikely to rain (לא סביר שיירד גשם).",
        "אפשר לומר גם It's likely that sales will grow. שים לב להבדל: אחרי that בא משפט עם will, ואחרי likely to בא הפועל כמו במילון, בלי will."
      ]},
      {h:"לא להגזים", p:[
        "It might possibly perhaps be a problem אומר ״אולי״ שלוש פעמים, ונשמע מפוחד. פעם אחת מספיקה: It might be a problem (זו עלולה להיות בעיה).",
        "מה שאתה יודע בוודאות, אמור בביטחון, בלי גידור. אם הכול ״אולי״, הקהל לא יודע במה להאמין."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״כולם אוהבים את זה״ או ״זה תמיד עובד״ נשמעים רגיל וחיובי. באנגלית של עבודה everyone (כולם), always (תמיד) ו־never (אף פעם) מזמינים את השאלה ״באמת כולם?״.",
        "״נראה לי ש…״ יוצא It seems me that, כי ל״לי״ אין בעברית מילה נפרדת של ״ל״. באנגלית צריך to: It seems to me that, או פשוט It seems that."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Our app will double your sales (האפליקציה תכפיל לך את המכירות) נשמע כמו פרסומת. Our data suggests that schools using the app tend to see better results (הנתונים שלנו מרמזים שבתי ספר שמשתמשים בה נוטים להשיג תוצאות טובות יותר) נשמע כמו מישהו שאפשר לסמוך עליו.",
        "משקיע שומע בגידור הנכון סימן לכך שאתה מכיר את הנתונים שלך, ואת הגבולות שלהם."
      ]}
    ],
    bridges: [
      {h:"נראה שהמשתמשים מעדיפים שיעורים קצרים", e:"It seems that users prefer short lessons.", n:"״נראה ש…״ צריך It בהתחלה. כך אתה מדווח מה רואים, ולא קובע עובדה."},
      {h:"הנתונים מרמזים שהמחיר הוא הבעיה", e:"The data suggests that the price is the problem.", n:"suggests כאן הוא ״מרמז״, ולא ״מציע״. הנתונים מדברים, ולא אתה, ולכן קשה להתווכח."},
      {h:"אנשים נוטים לשכוח סיסמאות", e:"People tend to forget passwords.", n:"״נוטים ל…״ הוא tend to, ואחריו הפועל כמו במילון. המשמעות: בדרך כלל, לא תמיד."},
      {h:"סביר שהמכירות יעלו בשנה הבאה", e:"Sales are likely to grow next year.", n:"likely כבר מדבר על העתיד, ולכן אין will. לפניו are, כי sales ברבים."},
      {h:"במידה מסוימת, אתה צודק", e:"To some extent, you're right.", n:"בא בתחילת המשפט, עם פסיק אחריו. אתה מסכים, ומשאיר לעצמך מקום להסתייג."},
      {h:"הייתי אומר שזה מוקדם מדי", e:"I'd say it's too early.", n:"״הייתי אומר״ הוא I'd say. זו דעה רכה: השומע יכול לחשוב אחרת."}
    ],
    pairs: [
      {a:["Everyone loves our app.","כולם אוהבים את האפליקציה שלנו. (הבטחה)"], b:["Most users seem to love our app.","נראה שרוב המשתמשים אוהבים את האפליקציה שלנו. (זהיר)"], w:"הראשון קל להפריך: מספיק משתמש אחד שלא אוהב. השני מדויק, ולכן אמין יותר."},
      {a:["Sales will grow.","המכירות יעלו."], b:["Sales are likely to grow.","סביר שהמכירות יעלו."], w:"will היא הבטחה. likely to היא תחזית זהירה, וזה מה שמשקיע מצפה לשמוע."},
      {a:["Users leave after a week.","משתמשים עוזבים אחרי שבוע."], b:["Users tend to leave after a week.","משתמשים נוטים לעזוב אחרי שבוע."], w:"tend to אומר ״נוטים ל…״: בדרך כלל, ולא תמיד. בלי זה המשפט נשמע כמו חוק בלי יוצא מן הכלל, ומספיקה דוגמה אחת הפוכה כדי להפריך אותו. אחרי tend to בא פועל בבסיס: tend to leave."},
      {a:["The price is the problem.","המחיר הוא הבעיה."], b:["The data suggests that the price is the problem.","הנתונים מרמזים שהמחיר הוא הבעיה."], w:"הראשון קובע עובדה, והאחריות כולה עליך. השני אומר על מה הטענה נשענת: על הנתונים, ולא על תחושה. אם מישהו לא מסכים, הוא מתווכח עם הנתונים ולא איתך. suggests הוא ״מרמז ש…״."}
    ],
    examples: [
      {e:"It seems that users prefer short lessons.", h:"נראה שהמשתמשים מעדיפים שיעורים קצרים.", c:"learn"},
      {e:"The data suggests that the price is the problem.", h:"הנתונים מרמזים שהמחיר הוא הבעיה.", c:"work"},
      {e:"People tend to forget their passwords.", h:"אנשים נוטים לשכוח את הסיסמאות שלהם.", c:"tech"},
      {e:"Sales are likely to grow next year.", h:"סביר שהמכירות יעלו בשנה הבאה.", c:"work"},
      {e:"To some extent, you're right.", h:"במידה מסוימת, אתה צודק.", c:"friends"},
      {e:"I'd say it's too early.", h:"הייתי אומר שזה מוקדם מדי.", c:"work"},
      {e:"The problem seems to be the battery.", h:"נראה שהבעיה היא הסוללה.", c:"tech"},
      {e:"In most cases, the app works fine.", h:"ברוב המקרים, האפליקציה עובדת בסדר.", c:"tech"},
      {e:"It appears that the server was down.", h:"נראה שהשרת היה למטה.", c:"tech"},
      {e:"Kids tend to learn faster with games.", h:"ילדים נוטים ללמוד מהר יותר עם משחקים.", c:"learn"},
      {e:"It's unlikely to rain tomorrow.", h:"לא סביר שירד גשם מחר.", c:"travel"},
      {e:"As far as we know, nobody else is doing this.", h:"ככל הידוע לנו, אף אחד אחר לא עושה את זה.", c:"work"},
      {e:"This could be the reason for the delay.", h:"ייתכן שזו הסיבה לעיכוב.", c:"work"},
      {e:"Arguably, it's the best pizza in town.", h:"אפשר לטעון שזו הפיצה הכי טובה בעיר.", c:"food"},
      {e:"She seems a bit tired today.", h:"היא נראית קצת עייפה היום.", c:"feel"},
      {e:"Prices are likely to go up in the summer.", h:"סביר שהמחירים יעלו בקיץ.", c:"travel"},
      {e:"Our results suggest that the method works.", h:"התוצאות שלנו מרמזות שהשיטה עובדת.", c:"learn"},
      {e:"Teenagers tend to sleep late on weekends.", h:"בני נוער נוטים לישון עד מאוחר בסופי שבוע.", c:"home"},
      {e:"It might be worth trying a different approach.", h:"אולי כדאי לנסות גישה אחרת.", c:"work"},
      {e:"Generally speaking, our clients are happy.", h:"באופן כללי, הלקוחות שלנו מרוצים.", c:"work"},
      {e:"It's likely that the meeting will be postponed.", h:"סביר שהפגישה תידחה.", c:"work"},
      {e:"The restaurant seems to be closed.", h:"נראה שהמסעדה סגורה.", c:"food"},
      {e:"There seems to be a mistake in the bill.", h:"נראה שיש טעות בחשבון.", c:"food"},
      {e:"This is probably the most important point.", h:"זו כנראה הנקודה הכי חשובה.", c:"work"},
      {e:"To a large extent, the plan worked.", h:"במידה רבה, התוכנית עבדה.", c:"work"},
      {e:"The numbers indicate a slight drop in sales.", h:"המספרים מצביעים על ירידה קלה במכירות.", c:"work"},
      {e:"He tends to be late to meetings.", h:"הוא נוטה לאחר לפגישות.", c:"friends"},
      {e:"It seems to me that we need more data.", h:"נראה לי שאנחנו צריכים עוד נתונים.", c:"work"},
      {e:"Most people seem to enjoy the game.", h:"נראה שרוב האנשים נהנים מהמשחק.", c:"fun"},
      {e:"The new version is unlikely to be ready by May.", h:"לא סביר שהגרסה החדשה תהיה מוכנה עד מאי.", c:"tech"},
      {e:"I'd say we're about halfway there.", h:"הייתי אומר שאנחנו בערך באמצע הדרך.", c:"work"},
      {e:"It appears to be a small problem.", h:"נראה שזו בעיה קטנה.", c:"daily"}
    ]
  },
  {
    id: "polite",
    name: "ביקורת דיפלומטית: not entirely…",
    tag: "That's not entirely accurate. / There may be some room for improvement.",
    goal: "לתת ביקורת ולמסור חדשות רעות בלי להאשים ובלי לפגוע, כמו מנהל בכיר, כך שהאדם השני יקשיב ולא יתגונן.",
    train: [["That's","be","זה"],["not entirely","adv","לא לגמרי"],["accurate.","rest","מדויק"]],
    hint: ["ממעיטים: not entirely, not quite, a little, slightly, not ideal","מעבירים את האשמה למצב: The deadline was missed (מה קרה), ולא You missed the deadline","we במקום you: We may need to look at this again.","שאלה שלילית כהצעה: Shouldn't we…? Isn't it a bit…?"],
    dis: ["you","wrong","bad","very"],
    chunks: [
      {e:"That's not entirely accurate.", h:"זה לא לגמרי מדויק."},
      {e:"It's not quite what we had in mind.", h:"זה לא בדיוק מה שחשבנו עליו."},
      {e:"There may be some room for improvement.", h:"אולי יש מקום לשיפור."},
      {e:"It's not ideal.", h:"זה לא אידיאלי."},
      {e:"We may need to …", h:"ייתכן שנצטרך …"},
      {e:"Mistakes were made.", h:"נעשו טעויות."},
      {e:"It could be better.", h:"זה יכול להיות טוב יותר."},
      {e:"Shouldn't we …?", h:"לא כדאי ש…?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "ביקורת דיפלומטית אומרת את האמת, אבל בשלוש דרכים רכות יותר. היא מקטינה (not entirely, לא לגמרי), היא מדברת על הבעיה ולא על האדם, והיא משאירה לשני דרך לתקן בלי להתבייש.",
        "בעולם העסקי באנגלית, ובמיוחד מול בריטים, ביקורת ישירה נשמעת כמו התקפה. ביקורת דיפלומטית נשמעת כמו מנהיגות."
      ]},
      {h:"הקטנה: understatement", p:[
        "מה אומרים, ומה באמת מתכוונים: not entirely accurate הוא ״לא לגמרי מדויק״, כלומר לא נכון. not quite right הוא ״לא בדיוק״, כלומר שגוי. a little late הוא ״קצת מאוחר״, כלומר מאוחר מדי. not ideal הוא ״לא אידאלי״, כלומר גרוע. could be better הוא ״יכול להיות טוב יותר״, כלומר חלש.",
        "דובר אנגלית מבין את המשמעות האמיתית. לכן, כשאומרים לך This is not ideal, כדאי לקחת את זה ברצינות ולשאול מה לתקן."
      ]},
      {h:"מה קרה, במקום מי אשם", p:[
        "You missed the deadline ← The deadline was missed.",
        "You made mistakes ← Some mistakes were made.",
        "המשפט החדש מספר מה קרה (התאריך פוספס, נעשו טעויות), ולא מי אשם. כולם יודעים מי זה היה, אבל אפשר לעבור מהר לשאלה ״מה עושים עכשיו״."
      ]},
      {h:"we במקום you", p:[
        "You need to fix this ← We may need to look at this again.",
        "Your plan won't work ← I'm not sure the plan will work as it is.",
        "we (אנחנו) הופך ביקורת למשימה משותפת: הבעיה היא של הצוות, ואתה חלק מהפתרון."
      ]},
      {h:"שאלה במקום קביעה", p:[
        "ביקורת בצורת שאלה: Shouldn't we test it first? (לא כדאי שנבדוק קודם?) Isn't it a bit too long? (זה לא קצת ארוך מדי?) Wouldn't it be better to wait? (לא עדיף לחכות?)",
        "שאלה שמתחילה ב־Shouldn't או Isn't רומזת על הדעה שלך, אבל משאירה את ההחלטה לשני. הוא יכול לענות You're right, ולהרגיש שזו הייתה גם המחשבה שלו."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״הדוח לא טוב, צריך לתקן״ זה דוגרי, ונשמע ענייני. The report is bad באנגלית נשמע פוגע, גם כשלא התכוונת.",
        "אנחנו לא רגילים להקטין, ולכן not entirely accurate נשמע לנו חלש מדי, כאילו לא אמרנו כלום. דובר אנגלית שומע בו ביקורת ברורה."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Your numbers are wrong (המספרים שלך שגויים): השני שומע התקפה, מתגונן ומפסיק להקשיב.",
        "I think some of the numbers may not be entirely accurate. Shall we go through them together? (נראה לי שחלק מהמספרים לא לגמרי מדויקים. נעבור עליהם ביחד?): אותה ביקורת, אבל השני עובד איתך."
      ]}
    ],
    bridges: [
      {h:"זה לא לגמרי מדויק", e:"That's not entirely accurate.", n:"not entirely הוא ״לא לגמרי״. דובר אנגלית מבין שיש טעות, ובכל זאת לא נעלב."},
      {h:"אולי יש מקום לשיפור", e:"There may be some room for improvement.", n:"room כאן הוא ״מקום״ במובן של אפשרות, ולא ״חדר״. may ו־some מרככים עוד קצת."},
      {h:"פספסנו את הדדליין", e:"The deadline was missed.", n:"״פספסנו״ אומר מי. The deadline was missed אומר רק מה קרה, ולכן אף אחד לא מואשם."},
      {h:"אולי נצטרך לבדוק את זה שוב", e:"We may need to look at this again.", n:"we במקום you: הבעיה של כולנו, ונפתור אותה יחד."},
      {h:"לא כדאי שנבדוק את זה קודם?", e:"Shouldn't we test it first?", n:"בעברית ״לא כדאי ש…?״ הוא גם הצעה. Shouldn't עובר לפני we, בלי do."},
      {h:"זה לא בדיוק מה שחשבנו", e:"It's not quite what we had in mind.", n:"not quite הוא ״לא בדיוק״, ו־what we had in mind הוא ״מה שדמיינו״. דרך מנומסת לדחות עבודה של מישהו."}
    ],
    pairs: [
      {a:["That's wrong.","זה לא נכון."], b:["That's not entirely accurate.","זה לא לגמרי מדויק."], w:"אותו מסר: יש כאן טעות. That's wrong נשמע כמו דלת שנטרקת. not entirely accurate פירושו ״לא לגמרי מדויק״: הוא מוריד את החום, והאדם השני מוכן לשמוע את התיקון במקום להתגונן."},
      {a:["You missed the deadline.","פספסת את הדדליין."], b:["The deadline was missed.","הדדליין לא נעמד."], w:"המשפט מדבר על הבעיה, לא על האדם. מתאים כשהמטרה היא פתרון, ולא אשמה."},
      {a:["Your report is bad.","הדוח שלך גרוע."], b:["There may be some room for improvement in the report.","אולי יש מקום לשיפור בדוח."], w:"הראשון שופט את כל הדוח, והכותב שומע ״אתה לא טוב״. השני מדבר על הדוח ולא על האדם, ואומר שיש מה לשפר. room for improvement הוא ״מקום לשיפור״. זו עדיין ביקורת ברורה, והיא מזמינה לעבוד על זה."},
      {a:["We should test it first.","צריך לבדוק את זה קודם."], b:["Shouldn't we test it first?","לא כדאי שנבדוק את זה קודם?"], w:"השאלה השלילית היא הצעה שקשה לסרב לה, אבל היא משאירה את ההחלטה אצל האדם השני."}
    ],
    examples: [
      {e:"That's not entirely accurate.", h:"זה לא לגמרי מדויק.", c:"work"},
      {e:"There may be some room for improvement.", h:"אולי יש מקום לשיפור.", c:"work"},
      {e:"The deadline was missed.", h:"הדדליין לא נעמד.", c:"work"},
      {e:"We may need to look at this again.", h:"ייתכן שנצטרך לבדוק את זה שוב.", c:"work"},
      {e:"Shouldn't we test it first?", h:"לא כדאי שנבדוק את זה קודם?", c:"tech"},
      {e:"It's not quite what we had in mind.", h:"זה לא בדיוק מה שחשבנו עליו.", c:"work"},
      {e:"The soup is a little salty.", h:"המרק קצת מלוח.", c:"food"},
      {e:"Some mistakes were made in the report.", h:"נעשו כמה טעויות בדוח.", c:"work"},
      {e:"Isn't it a bit too long?", h:"זה לא קצת ארוך מדי?", c:"learn"},
      {e:"The timing isn't ideal.", h:"התזמון לא אידיאלי.", c:"work"},
      {e:"The hotel was less than perfect.", h:"המלון היה רחוק מלהיות מושלם.", c:"travel"},
      {e:"I'm not sure the plan will work as it is.", h:"אני לא בטוח שהתוכנית תעבוד כמו שהיא.", c:"work"},
      {e:"The design could be a little clearer.", h:"העיצוב יכול להיות קצת יותר ברור.", c:"tech"},
      {e:"Wouldn't it be better to ask the client?", h:"לא עדיף לשאול את הלקוח?", c:"work"},
      {e:"The results were slightly disappointing.", h:"התוצאות היו מאכזבות במקצת.", c:"work"},
      {e:"It could be better, but it's a good start.", h:"זה יכול להיות טוב יותר, אבל זו התחלה טובה.", c:"learn"},
      {e:"The order was sent to the wrong address.", h:"ההזמנה נשלחה לכתובת הלא נכונה.", c:"daily"},
      {e:"Your essay is good, but the ending could be stronger.", h:"החיבור שלך טוב, אבל הסוף יכול להיות חזק יותר.", c:"learn"},
      {e:"I'm afraid the numbers don't quite add up.", h:"לצערי המספרים לא ממש מסתדרים.", c:"work"},
      {e:"The meal wasn't quite what we expected.", h:"הארוחה לא הייתה בדיוק מה שציפינו.", c:"food"},
      {e:"We might want to rethink the price.", h:"אולי כדאי שנחשוב מחדש על המחיר.", c:"work"},
      {e:"The room is a bit smaller than in the photos.", h:"החדר קצת קטן יותר מאשר בתמונות.", c:"travel"},
      {e:"It wasn't the best idea to invite him.", h:"זה לא היה הרעיון הכי טוב להזמין אותו.", c:"friends"},
      {e:"The app was a little slow this morning.", h:"האפליקציה הייתה קצת איטית הבוקר.", c:"tech"},
      {e:"Perhaps we could find a better time.", h:"אולי נוכל למצוא זמן טוב יותר.", c:"friends"},
      {e:"Mistakes were made, and we're fixing them.", h:"נעשו טעויות, ואנחנו מתקנים אותן.", c:"work"},
      {e:"The movie was not exactly a masterpiece.", h:"הסרט לא בדיוק היה יצירת מופת.", c:"fun"},
      {e:"Shouldn't the kids be in bed by now?", h:"הילדים לא אמורים להיות כבר במיטה?", c:"home"},
      {e:"I wasn't entirely happy with the result.", h:"לא הייתי מרוצה לגמרי מהתוצאה.", c:"feel"},
      {e:"The instructions weren't very clear.", h:"ההוראות לא היו ממש ברורות.", c:"daily"},
      {e:"It's not ideal, but we can live with it.", h:"זה לא אידיאלי, אבל אפשר לחיות עם זה.", c:"home"},
      {e:"That's an interesting idea, but I have a few concerns.", h:"זה רעיון מעניין, אבל יש לי כמה חששות.", c:"work"}
    ]
  }
  ],
  traps: [
    {t:"hedge", h:"נראה לי שאנחנו צריכים עוד נתונים.", w:"It seems me that we need more data.", o:["It seems to me that we need more data.","It seems me that we need more data.","It seems like me we need more data."],
     y:"״נראה לי״ הוא It seems to me, עם to: ה־ל׳ של ״לי״ צריכה מילה משלה. ב־It seems me היא חסרה. ב־It seems like me המשמעות אחרת לגמרי: ״זה נראה כמוני״. אפשר גם לוותר על me: It seems that we need more data, וזה נשמע אפילו מקצועי יותר."},
    {t:"hedge", h:"משתמשים נוטים לעזוב אחרי שבוע.", w:"Users are tend to leave after a week.", o:["Users tend to leave after a week.","Users are tend to leave after a week.","Users tend leaving after a week."],
     y:"tend הוא פועל, ולכן בלי are: Users tend to leave. בעברית ״נוטים״ נשמע כמו תיאור, ולכן מוסיפים are. ואחרי tend בא to + פועל בבסיס, לא ing: tend to leave, ולא tend leaving."},
    {t:"hedge", h:"סביר שהמכירות יעלו בשנה הבאה.", w:"Sales are likely will grow next year.", o:["Sales are likely to grow next year.","Sales are likely will grow next year.","Sales likely to grow next year."],
     y:"be likely to + פועל בבסיס: Sales are likely to grow. likely כבר אומר שמדובר בעתיד, ולכן לא מוסיפים will. ובלי are (Sales likely to grow) זו כותרת של עיתון, לא משפט. אפשר גם It's likely that sales will grow. במילים אחרות: are הוא הפועל של המשפט, ו־likely הוא רק תיאור."},
    {t:"hedge", h:"נראה שרוב המשתמשים שלנו אוהבים את המוצר (בזהירות, בפיץ׳).", w:"Everyone loves our product.", o:["Most of our users seem to love the product.","Everyone loves our product.","All people always love our product."],
     y:"בפיץ׳ או בדוח, everyone ו־always נשמעים כמו פרסומת, ומשקיע יפריך אותם בשאלה אחת. Most of our users seem to love the product זהיר ומדויק, ולכן אמין יותר. בעברית ״כולם אוהבים״ נשמע חיובי, אבל באנגלית מקצועית זה נשמע תמים."},
    {t:"hedge", h:"נראה שהבעיה היא הסוללה.", w:"The problem seems be the battery.", o:["The problem seems to be the battery.","The problem seems be the battery.","The problem is seem the battery."],
     y:"אחרי seem בא to + פועל: seems to be. בלי to (seems be) המבנה חסר. is seem משלב שני פעלים בלי חיבור. אפשר גם It seems that the problem is the battery, עם that ומשפט מלא."},
    {t:"hedge", h:"זה אולי בעיה (בלי להגזים).", w:"It might possibly perhaps be a problem.", o:["It might be a problem.","It might possibly perhaps be a problem.","It is maybe might a problem."],
     y:"מגדרים פעם אחת: It might be a problem. שלוש מילות ספק ברצף (might, possibly, perhaps) נשמעות מפוחדות ומוחקות את המסר. It is maybe might אומר ״אולי״ פעמיים, ובסדר שגוי. גידור טוב הוא מדויק, לא מבוהל."},
    {t:"polite", h:"זה לא נכון (מול לקוח, בעדינות).", w:"That's wrong.", o:["That's not entirely accurate.","That's wrong.","That's not entirely wrong accurate."],
     y:"That's wrong נשמע מול לקוח או בכיר כמו התקפה. That's not entirely accurate אומר אותו דבר, ובצורה מקצועית: דובר אנגלית מבין שזה לא נכון. בעברית ״לא לגמרי מדויק״ נשמע חלש, אבל באנגלית זו ביקורת ברורה."},
    {t:"polite", h:"פספסת את הדדליין (בלי להאשים).", w:"You missed the deadline.", o:["The deadline was missed.","You missed the deadline.","The deadline missed."],
     y:"הצורה was missed מדברת על מה שקרה, ולא על מי אשם, וכך אפשר לעבור לפתרון. You missed מצביע על האדם. The deadline missed בלי was אומר שהדדליין עצמו פספס משהו, וזה שגוי: בסביל חייבים be."},
    {t:"polite", h:"אולי יש מקום לשיפור.", w:"Maybe there is place to improve.", o:["There may be some room for improvement.","Maybe there is place to improve.","There may be some place for improve."],
     y:"״מקום לשיפור״ באנגלית: room for improvement. room כאן פירושו מרחב, ולא חדר. place הוא מקום פיזי, ולכן place to improve נשמע מוזר. ואחרי for בא שם (improvement), לא פועל בבסיס (improve)."},
    {t:"polite", h:"לא כדאי שנבדוק את זה קודם?", w:"We not should test it first?", o:["Shouldn't we test it first?","We not should test it first?","Should we not to test it first?"],
     y:"שאלה שלילית כהצעה: Shouldn't we…? הקרון השלילי (shouldn't) קופץ לפני we. We not should לא קיים באנגלית: not בא אחרי should. ואחרי should אין to. השאלה הזאת היא הצעה עדינה, שהתשובה הצפויה לה היא כן."},
    {t:"polite", h:"אולי יש מקום לשיפור בדוח (לומר בעדינות שהוא לא טוב).", w:"Your report is not good.", o:["There may be some room for improvement in the report.","Your report is not good.","Your report is a little bit bad."],
     y:"Your report is not good מצביע על האדם ועל העבודה שלו, ונשמע פוגע. room for improvement ממקד בשיפור, ולא בכישלון. a little bit bad הוא ניסיון לרכך, אבל bad נשאר מילה קשה. מחליפים את המילה עצמה, ולא רק מוסיפים לה a little."},
    {t:"polite", h:"זה לא בדיוק מה שחשבנו עליו.", w:"It's not exactly what we thought on.", o:["It's not quite what we had in mind.","It's not exactly what we thought on.","It's not quite what we had in head."],
     y:"״מה שחשבנו עליו״ במובן של ״מה שתכננו״ הוא what we had in mind, ביטוי קבוע. thought on הוא תרגום מילולי, ו־in head לא קיים כך. not quite מרכך: ״לא בדיוק״. דובר אנגלית שומע: זה לא מה שרצינו, נא לתקן."}
  ],
  choose: [
    {t:"hedge", s:"It ___ that users prefer short lessons.", o:["seems","seem","is seem"], y:"התשובה: seems. It seems that… = נראה ש…. עם it צריך s בהווה: seems. is seem מחבר שני פעלים בלי סיבה."},
    {t:"hedge", s:"People tend ___ forget their passwords.", o:["to","for","(בלי מילה)"], y:"התשובה: to. tend to + פועל בבסיס: נוטים ל…. for לא בא לפני פועל, ובלי to (tend forget) המבנה חסר."},
    {t:"hedge", s:"Sales are likely ___ grow next year.", o:["to","will","that"], y:"התשובה: to. be likely to + בסיס. will לא בא אחרי likely, ו־that מתאים רק במבנה It's likely that sales will grow."},
    {t:"hedge", s:"To some ___, you're right.", o:["extent","degree of","point that"], y:"התשובה: extent. to some extent = במידה מסוימת, ביטוי קבוע. אפשר גם to some degree, אבל בלי of. point that לא מתאים כאן."},
    {t:"hedge", s:"The data ___ that the price is the problem.", o:["suggests","suggest me","is suggesting to"], y:"התשובה: suggests. The data suggests that… = הנתונים מרמזים ש…. suggest me שגוי, ו־is suggesting to לא בא לפני that."},
    {t:"hedge", s:"It's ___ to rain tomorrow.", o:["unlikely","not likely will","unlike"], y:"התשובה: unlikely. It's unlikely to rain = לא סביר שירד גשם. unlike פירושו ״בשונה מ…״, ו־will לא בא אחרי likely."},
    {t:"hedge", s:"It seems ___ me that we need more data.", o:["to","for","(בלי מילה)"], y:"התשובה: to. It seems to me = נראה לי. בלי to (It seems me) זה תרגום מילולי ושגוי, ו־for לא מתאים כאן."},
    {t:"polite", s:"That's not ___ accurate.", o:["entirely","enough","total"], y:"התשובה: entirely. not entirely accurate = לא לגמרי מדויק, ביקורת עדינה וברורה. enough לא בא כך לפני תיאור, ו־total בא רק לפני שם של דבר (a total failure)."},
    {t:"polite", s:"There may be some ___ for improvement.", o:["room","place","space to"], y:"התשובה: room. room for improvement = מקום לשיפור, ביטוי קבוע. place הוא מקום פיזי, ו־space to לא מתאים לפני שם."},
    {t:"polite", s:"The deadline ___ missed.", o:["was","has","did"], y:"התשובה: was. סביל: was + צורה שלישית, בלי להאשים מישהו. has missed אומר שהדדליין עצמו פספס, ו־did missed שגוי."},
    {t:"polite", s:"___ we test it first?", o:["Shouldn't","Don't should","Not should"], y:"התשובה: Shouldn't. שאלה שלילית כהצעה: Shouldn't we…? Don't should ו־Not should לא קיימים, כי should לא צריך do."},
    {t:"polite", s:"It's not quite what we had in ___.", o:["mind","head","thought"], y:"התשובה: mind. what we had in mind = מה שתכננו, מה שחשבנו עליו. in head ו־in thought לא קיימים כביטוי."},
    {t:"polite", s:"We may need ___ look at this again.", o:["to","(בלי מילה)","for"], y:"התשובה: to. ״צריך ל…״ הוא need to, ואחריו פועל כמו במילון. for בא לפני דבר (We need time for this), ולא לפני פועל. בלי מילה בכלל המשפט שבור, כי שני הפעלים נפגשים בלי חיבור. we במקום you הופך את הביקורת למשימה משותפת."},
    {t:"polite", s:"The soup is a ___ salty.", o:["little","few","small"], y:"התשובה: little. a little + תיאור = קצת, ממעיט. a few בא לפני רבים שסופרים, ו־small הוא תיאור של גודל."}
  ],
  meaning: [
    {t:"hedge", e:"Users tend to leave after a week.", o:["משתמשים בדרך כלל עוזבים אחרי שבוע","משתמשים תמיד עוזבים אחרי שבוע","משתמשים מתכוונים לעזוב"], y:"tend to = נוטים ל…, בדרך כלל ולא תמיד. ״תמיד״ הוא always. tend לא אומר ״מתכוונים״ (intend)."},
    {t:"hedge", e:"Sales are likely to grow.", o:["סביר שהמכירות יעלו","המכירות אוהבות לעלות","המכירות יעלו בוודאות"], y:"likely to = סביר ש…, תחזית זהירה. like כאן לא אומר ״אוהב״. ״בוודאות״ הוא will definitely, וזו כבר הבטחה."},
    {t:"hedge", e:"To some extent, you're right.", o:["במידה מסוימת אתה צודק","אתה צודק לגמרי","אתה צודק בפעם הזאת"], y:"to some extent = במידה מסוימת, הסכמה חלקית. ״לגמרי״ הוא completely, ו״בפעם הזאת״ הוא this time."},
    {t:"hedge", e:"As far as we know, nobody else is doing this.", o:["ככל הידוע לנו, אף אחד אחר לא עושה את זה","אנחנו יודעים בוודאות שאף אחד לא עושה את זה","כמה רחוק אנחנו יודעים?"], y:"far כאן לא מדבר על מרחק: as far as we know הוא ״עד כמה שידוע לנו״. הדובר משאיר מקום לטעות. ״אנחנו יודעים בוודאות״ הוא We know for sure, ההפך מהזהירות הזאת. ״כמה רחוק?״ הוא How far?"},
    {t:"polite", e:"That's not entirely accurate.", o:["זה לא נכון (בעדינות)","זה מדויק לגמרי","זה כמעט מושלם"], y:"not entirely accurate נשמע כמו ״כמעט נכון״, אבל זה נימוס: הכוונה היא ״זה לא נכון״. ״מדויק לגמרי״ הוא entirely accurate, בלי not. ״כמעט מושלם״ הוא almost perfect."},
    {t:"polite", e:"There may be some room for improvement.", o:["צריך לשפר את זה (בעדינות)","יש חדר לשיפוץ","הכול מושלם"], y:"room for improvement = מקום לשיפור, ביטוי קבוע. room כאן לא אומר חדר. המשמעות: זה לא מספיק טוב עדיין. ״הכול מושלם״ הוא Everything is perfect."},
    {t:"polite", e:"The deadline was missed.", o:["לא עמדנו בדדליין (בלי להאשים מישהו)","הדדליין התגעגע","מישהו פספס את הדדליין, והוא אשם"], y:"הצורה was missed מתארת מה קרה, בלי לציין מי. miss כאן אומר לפספס, לא להתגעגע. המטרה היא לדבר על פתרון."},
    {t:"polite", e:"Shouldn't we test it first?", o:["לא כדאי שנבדוק את זה קודם? (הצעה)","אסור לנו לבדוק את זה","בדקנו את זה קודם?"], y:"Shouldn't we…? הוא הצעה: ״לא כדאי ש…?״. ״אסור לנו לבדוק״ הוא We mustn't test it, בלי שאלה. ״בדקנו את זה קודם?״, על העבר, הוא Did we test it first?"}
  ],
  scene: {
    who: "Karen · analyst at the fund",
    intro: "קארן, אנליסטית בקרן ההשקעות, עוברת על הנתונים שלך לפני הפגישה עם השותפים. היא בודקת כל הבטחה. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: It seems that, tend to ו־likely to מגדרים טענה בלי למחוק אותה. not entirely, room for improvement והסביל (was delayed) מוסרים ביקורת וחדשות רעות בלי להאשים.",
    q: [
      {e:"You wrote that teachers love your app. All teachers?", h:"גדר: נראה שרוב המורים אוהבים אותה.", m:"Most teachers seem to love it."},
      {e:"Will your sales grow next year?", h:"אמור שסביר שהמכירות יעלו.", m:"Sales are likely to grow next year."},
      {e:"How long do students use the app?", h:"תאר נטייה: תלמידים נוטים להשתמש בה עשר דקות ביום.", m:"Students tend to use it for ten minutes a day."},
      {e:"Your competitor says your data is wrong.", h:"אמור בעדינות שזה לא לגמרי מדויק.", m:"That's not entirely accurate."},
      {e:"Was the last version late?", h:"מסור את החדשות בלי להאשים: הגרסה התעכבה.", m:"Yes, the release was delayed."},
      {e:"Anything you'd change in your own plan?", h:"אמור שאולי יש מקום לשיפור בשיווק.", m:"There may be some room for improvement in our marketing."}
    ]
  }
});
