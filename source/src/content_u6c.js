/* World 6, unit 3: humor and irony. Irony and sarcasm (Well, that went well. Great, just what I needed. Oh, perfect timing.), understatement and self-deprecation (It wasn't my finest hour. It could have gone better. Let's just say…, shall we say, a bit of a…, not exactly), fixed witty lines (What could possibly go wrong? Famous last words. No pressure. I'll take that as a compliment. To be fair, … Easier said than done. If I had a dollar for every time…, Spoiler alert:, Plot twist:, Jokes aside, …). */
window.UNITS.push({
  id: "u6c", world: 6, order: 3,
  chapter: "עולם 6 · הבמה",
  title: "הומור ואירוניה",
  story: "בערב הגאלה של הכנס, כריס, מנחה ובדרן בריטי, מעלה אותך לבמה לשיחה קצרה מול כל המשתתפים. הוא מתבדח, עוקץ קצת, ומחכה לראות אם תחזיר. בסוף היחידה תבין אירוניה בריטית ואמריקאית, תצחק על עצמך בביטחון, ותדע מתי בדיחה עוזרת ומתי עדיף לוותר.",
  goals: [
    "לזהות אירוניה ולהשתמש בה: Well, that went well. Great, just what I needed.",
    "להמעיט בהומור: It wasn't my finest hour. It could have gone better.",
    "לרמוז בלי לפרט: Let's just say it didn't go as planned.",
    "להשתמש בשורות מוכרות: What could possibly go wrong? Famous last words.",
    "לענות לעקיצה בחיוך: I'll take that as a compliment. To be fair, …"
  ],
  coach: "World 6 (C2+), unit 'Humor and irony': irony and sarcasm through tone (Well, that went well. Great, just what I needed. Oh, perfect timing. Thanks a lot.), understatement (It wasn't my finest hour, It could have gone better, a bit of a…, not exactly a…, slightly), self-deprecating humor (My English was, shall we say, creative. Let's just say…), structures (Nothing like + -ing…, Of all the days to…, Who knew…?), fixed witty lines (What could possibly go wrong?, Famous last words, No pressure, I'll take that as a compliment, To be fair, Easier said than done, If I had a dollar for every time…, I'd be rich, Spoiler alert:, Plot twist:, You had one job, Don't quote me on that, Jokes aside / But seriously, …, Just kidding). Cultural notes: British humor relies on understatement and deadpan; American humor is more explicit; self-deprecation shows confidence; avoid jokes about groups. Typical Hebrew-speaker errors: missing irony and answering literally, 'Let's say just…', 'Famous last word', 'If I had a dollar for each time, I was rich', 'I take it like a compliment', 'Jokes on the side', translating Hebrew jokes and puns, sarcasm that sounds aggressive without the light tone.",
  ctx: window.FQ_CTX,
  mission: "w6",
  tools: [
  {
    id: "iron",
    name: "אירוניה והקטנה: Well, that went well",
    tag: "Well, that went well. / It wasn't my finest hour. / Let's just say…",
    goal: "להבין אירוניה, להשתמש בה בעדינות, ולצחוק על עצמך בביטחון, כמו שדוברי אנגלית עושים כל הזמן.",
    train: [["Well,","rest","נו,"],["that","subj","זה"],["went","v2","הלך"],["well.","adv","טוב (באירוניה)"]],
    hint: ["אירוניה: אומרים את ההפך, והטון מגלה: Well, that went well. / Great, just what I needed.","הקטנה מצחיקה: It wasn't my finest hour. / It could have gone better.","רמז בלי לפרט: Let's just say it didn't go as planned.","הומור עצמי: My English was, shall we say, creative."],
    dis: ["very","good","so","bad"],
    chunks: [
      {e:"Well, that went well.", h:"נו, זה הלך מצוין. (אירוניה: הלך גרוע)"},
      {e:"Great, just what I needed.", h:"נהדר, בדיוק מה שהייתי צריך. (אירוניה)"},
      {e:"It wasn't my finest hour.", h:"זה לא היה הרגע הכי גדול שלי."},
      {e:"It could have gone better.", h:"זה היה יכול ללכת טוב יותר."},
      {e:"Let's just say …", h:"בוא נגיד ש…"},
      {e:"shall we say", h:"איך לומר"},
      {e:"Nothing like … to …", h:"אין כמו … כדי ל… (אירוניה)"},
      {e:"Of all the days to …", h:"דווקא היום, מכל הימים, …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "אירוניה היא לומר דבר אחד ולהתכוון להפך. Well, that went well (נו, זה הלך טוב), אחרי מצגת שקרסה, פירושו ״זה היה אסון״. המצב והטון מגלים לשומע מה הכוונה.",
        "באנגלית, ובמיוחד באנגלית בריטית, אירוניה והקטנה הן חלק מהשפה היומיומית. מי שלא מזהה אותן עונה ברצינות, ומפספס את הבדיחה."
      ]},
      {h:"אירוניה", p:[
        "Well, that went well. (הלך גרוע) · Great, just what I needed. (בדיוק מה שלא הייתי צריך) · Oh, perfect timing. (תזמון גרוע) · Thanks a lot. (לא באמת תודה)",
        "הטון: שטוח, קצת איטי, לפעמים עם חיוך קטן. בכתב קשה לזהות אירוניה, ולכן בהודעות כדאי להיזהר איתה."
      ]},
      {h:"הקטנה", p:[
        "מה אומרים, ומה באמת קרה: It wasn't my finest hour (״זו לא הייתה השעה היפה שלי״) אחרי משהו מביך מאוד. It could have gone better (״זה היה יכול ללכת טוב יותר״) אחרי כישלון. a bit of a disaster (״קצת אסון״) על אסון של ממש. not exactly a success story (״לא בדיוק סיפור הצלחה״) על כישלון גמור.",
        "זה מצחיק כי כולם יודעים כמה גרוע זה היה באמת. זה גם מראה שאתה מסוגל לחייך על הטעות שלך."
      ]},
      {h:"לרמוז בלי לפרט", p:[
        "Let's just say… הוא ״בוא נגיד ככה…״: Let's just say it didn't go as planned (בוא נגיד שזה לא הלך לפי התוכנית). Let's just say I won't be singing again (בוא נגיד שאני לא אשיר שוב). השומע משלים לבד את החלק המביך.",
        "shall we say הוא ״איך לומר״, והוא בא באמצע, לפני מילה עדינה מדי: My English was, shall we say, creative (האנגלית שלי הייתה, איך לומר, יצירתית)."
      ]},
      {h:"מבנים מצחיקים", p:[
        "Nothing like a fire alarm to wake you up (אין כמו אזעקת אש כדי להתעורר). התבנית: Nothing like, הדבר המעצבן, to, ומה שהוא ״עוזר״ לעשות.",
        "Of all the days to forget my laptop, I chose the conference (מכל הימים לשכוח את המחשב, בחרתי ביום של הכנס). כמובן שאף אחד לא בחר, וזו הבדיחה.",
        "Who knew that cooking for twenty people was hard? (מי היה מאמין שלבשל לעשרים איש זה קשה?) התשובה היא ״כולם ידעו, חוץ ממני״."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ההומור ישיר יותר, ואירוניה נשמעת לפעמים כמו עקיצה. באנגלית, אירוניה עדינה על עצמך נשמעת כמו ביטחון, ולא כמו חולשה.",
        "כשמישהו אומר Well, that went well, אנחנו עונים לפעמים ברצינות: Really? I think it was bad. כך הבדיחה הולכת לאיבוד. מספיק לחייך, או לענות באותו טון: Could have been worse (היה יכול להיות גרוע יותר)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "נואם שאומר It wasn't my finest hour על טעות שלו נשמע אנושי, בטוח ונעים. הקהל עובר לצדו.",
        "אירוניה על אחרים, ובמיוחד על קבוצות, נשמעת מרושעת. הכלל: צוחקים על עצמך או על המצב, ולא על אנשים."
      ]}
    ],
    bridges: [
      {h:"נו, זה הלך מצוין (אחרי כישלון)", e:"Well, that went well.", n:"המילים אומרות ״מצוין״, והמצב אומר הפוך. Well בהתחלה, עם עצירה, הוא הסימן לאירוניה."},
      {h:"זה לא היה הרגע הכי גדול שלי", e:"It wasn't my finest hour.", n:"״לא הרגע הכי גדול שלי״ כשבעצם היה אסון. מקטינים, והקהל צוחק ומבין."},
      {h:"בוא נגיד שזה לא הלך לפי התוכנית", e:"Let's just say it didn't go as planned.", n:"אתה רומז שהיה רע, ונותן לקהל לדמיין. planned כאן הוא ״כמתוכנן״, בלי it was."},
      {h:"נהדר, בדיוק מה שהייתי צריך", e:"Great, just what I needed.", n:"אומרים כשקורה עוד דבר רע. needed בעבר, גם כשזה קורה עכשיו."},
      {h:"האנגלית שלי הייתה, איך לומר, יצירתית", e:"My English was, shall we say, creative.", n:"shall we say הוא ״איך לומר״, לפני מילה עדינה מדי. העצירה לפני creative היא הבדיחה."},
      {h:"דווקא היום, מכל הימים, שכחתי את המחשב", e:"Of all the days to forget my laptop!", n:"דווקא היום! ״מכל״ כאן הוא Of, ולא from. אחריו to ופועל."}
    ],
    pairs: [
      {a:["The demo was very bad.","הדמו היה גרוע מאוד."], b:["Let's just say the demo wasn't our finest hour.","בוא נגיד שהדמו לא היה הרגע הכי גדול שלנו."], w:"הראשון הוא דיווח, והוא נשמע כבד. השני מודה באותו כישלון, אבל בחיוך: ״בואו נגיד שזו לא הייתה השעה הכי יפה שלנו״. כך אתה מראה שאתה מודע למה שקרה, ושאתה רגוע ובטוח."},
      {a:["Really? I thought it was bad.","באמת? חשבתי שזה היה רע. (תשובה רצינית)"], b:["Yeah, that went brilliantly.","כן, זה הלך מבריק. (ממשיכים את האירוניה)"], w:"כשמישהו אומר Well, that went well אחרי משהו שנכשל, הוא מתבדח ומתכוון להפך. Really? I thought it was bad לוקח אותו ברצינות, והבדיחה נופלת. Yeah, that went brilliantly מצטרף למשחק: גם אתה מגזים לכיוון השני."},
      {a:["It was a big disaster.","זה היה אסון גדול."], b:["It was a bit of a disaster.","זה היה קצת אסון."], w:"a bit of הקטנה בריטית קלאסית: המשמעות היא אסון של ממש, אבל הטון קליל."},
      {a:["Let's say just it was not good.","(שגוי)"], b:["Let's just say it wasn't great.","בוא נגיד שזה לא היה משהו."], w:"הסדר קבוע: Let's just say, ״בואו רק נגיד״, עם just לפני say. ואחריו באה הקטנה: wasn't great, ״לא היה מדהים״, כשכולם יודעים שהיה נורא. not good ישיר מדי, ומבטל את הבדיחה."}
    ],
    examples: [
      {e:"Well, that went well.", h:"נו, זה הלך מצוין.", c:"work"},
      {e:"It wasn't my finest hour.", h:"זה לא היה הרגע הכי גדול שלי.", c:"feel"},
      {e:"Let's just say it didn't go as planned.", h:"בוא נגיד שזה לא הלך לפי התוכנית.", c:"work"},
      {e:"Great, just what I needed.", h:"נהדר, בדיוק מה שהייתי צריך.", c:"daily"},
      {e:"My English was, shall we say, creative.", h:"האנגלית שלי הייתה, איך לומר, יצירתית.", c:"learn"},
      {e:"Of all the days to forget my laptop!", h:"דווקא היום, מכל הימים, לשכוח את המחשב!", c:"tech"},
      {e:"It could have gone better.", h:"זה היה יכול ללכת טוב יותר.", c:"work"},
      {e:"Oh, perfect timing.", h:"אה, תזמון מושלם.", c:"daily"},
      {e:"Nothing like a fire alarm to wake you up.", h:"אין כמו אזעקת אש כדי להעיר אותך.", c:"home"},
      {e:"It was a bit of a disaster.", h:"זה היה קצת אסון.", c:"fun"},
      {e:"The hotel wasn't exactly five stars.", h:"המלון לא בדיוק היה חמישה כוכבים.", c:"travel"},
      {e:"Thanks a lot. Now I'm hungry.", h:"תודה רבה. עכשיו אני רעב.", c:"food"},
      {e:"I'm not saying it was a disaster, but the client cried.", h:"אני לא אומר שזה היה אסון, אבל הלקוח בכה.", c:"work"},
      {e:"Who knew that cooking for twenty people was hard?", h:"מי ידע שלבשל לעשרים איש זה קשה?", c:"food"},
      {e:"Let's just say I won't be singing again.", h:"בוא נגיד שאני לא אשיר שוב.", c:"fun"},
      {e:"As you can imagine, I was thrilled.", h:"כמו שאתם יכולים לדמיין, הייתי מאושר.", c:"feel"},
      {e:"My cooking is, shall we say, an acquired taste.", h:"הבישול שלי הוא, איך לומר, טעם נרכש.", c:"food"},
      {e:"Rain on our only beach day. Lovely.", h:"גשם ביום החוף היחיד שלנו. נחמד.", c:"travel"},
      {e:"I'm a great driver. Just ask my car.", h:"אני נהג מעולה. רק תשאלו את האוטו שלי.", c:"daily"},
      {e:"The meeting was slightly longer than planned. By three hours.", h:"הישיבה הייתה קצת יותר ארוכה מהמתוכנן. בשלוש שעות.", c:"work"},
      {e:"That's one way to start a Monday.", h:"זו דרך אחת להתחיל יום שני.", c:"work"},
      {e:"Of course the printer broke today.", h:"ברור שהמדפסת התקלקלה דווקא היום.", c:"work"},
      {e:"I'm not exactly a morning person.", h:"אני לא בדיוק אדם של בוקר.", c:"daily"},
      {e:"Well, that's a first.", h:"טוב, זו פעם ראשונה.", c:"friends"},
      {e:"The kids were very helpful. They helped me eat the cake.", h:"הילדים עזרו מאוד. הם עזרו לי לאכול את העוגה.", c:"home"},
      {e:"Our first app had two users. My mom and me.", h:"לאפליקציה הראשונה שלנו היו שני משתמשים. אמא שלי ואני.", c:"tech"},
      {e:"I may have slightly overestimated my skills.", h:"ייתכן שהערכתי קצת יותר מדי את הכישורים שלי.", c:"learn"},
      {e:"It was, let's say, a learning experience.", h:"זו הייתה, בוא נגיד, חוויה מלמדת.", c:"learn"},
      {e:"Brilliant. The Wi-Fi is down again.", h:"מבריק. הוויי־פיי שוב נפל.", c:"tech"},
      {e:"I had one job, and I forgot the tickets.", h:"הייתה לי משימה אחת, ושכחתי את הכרטיסים.", c:"friends"},
      {e:"That could have gone worse. I'm not sure how, but it could.", h:"זה היה יכול להיות גרוע יותר. אני לא בטוח איך, אבל היה יכול.", c:"feel"},
      {e:"The flight was only six hours late. No big deal.", h:"הטיסה איחרה רק בשש שעות. לא נורא.", c:"travel"}
    ]
  },
  {
    id: "wit",
    name: "שורות שנונות: What could possibly go wrong?",
    tag: "What could possibly go wrong? / Famous last words. / I'll take that as a compliment.",
    goal: "להשתמש בשורות הקבועות שדוברי אנגלית אומרים כדי להצחיק, להוריד מתח ולענות לעקיצה, בזמן הנכון ובמינון הנכון.",
    train: [["If I had","rest","אילו היה לי"],["a dollar","rest","דולר"],["for every time","rest","על כל פעם ש…"],["I'd be rich.","rest","הייתי עשיר"]],
    hint: ["שורות מוכרות מצחיקות כי כולם מכירים אותן: What could possibly go wrong? / Famous last words.","No pressure: כשבעצם יש המון לחץ","עונים לעקיצה בחיוך: I'll take that as a compliment. / To be fair, …","חוזרים לרצינות: Jokes aside, … / But seriously, …"],
    dis: ["was","like","each","side"],
    chunks: [
      {e:"What could possibly go wrong?", h:"מה כבר יכול להשתבש? (אירוניה)"},
      {e:"Famous last words.", h:"מילים אחרונות מפורסמות."},
      {e:"No pressure.", h:"בלי לחץ. (אירוניה: יש המון)"},
      {e:"I'll take that as a compliment.", h:"אקח את זה כמחמאה."},
      {e:"To be fair, …", h:"כדי להיות הוגן, …"},
      {e:"Easier said than done.", h:"קל להגיד, קשה לעשות."},
      {e:"If I had a dollar for every time …, I'd be rich.", h:"אילו היה לי דולר על כל פעם ש…, הייתי עשיר."},
      {e:"Jokes aside, …", h:"בלי צחוק, …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "יש באנגלית עשרות שורות קבועות שכולם מכירים, ושמשמשות להומור. הן מצחיקות דווקא כי הן מוכרות: השומע מזהה את השורה, ומבין את הבדיחה.",
        "השורות האלה מורידות מתח בפגישה, שוברות קרח על במה, ומראות שאתה מרגיש בבית בשפה."
      ]},
      {h:"שורות של אירוניה", p:[
        "What could possibly go wrong? (מה כבר יכול להשתבש?) אומרים את זה לפני משהו מסוכן, כשברור לכולם שהרבה יכול להשתבש.",
        "Famous last words (״מילים אחרונות מפורסמות״). אומרים את זה אחרי שמישהו הבטיח ״זה יהיה קל״. הרמז: עוד מעט תתחרט על המשפט הזה.",
        "No pressure (בלי לחץ). אומרים את זה דווקא כשהלחץ עצום, למשל כשמבקשים ממך משהו קשה מול כולם.",
        "You had one job (היה לך תפקיד אחד). אומרים את זה למי שפספס את הדבר היחיד שהיה עליו לעשות. מתאים לחברים, לא למנהל."
      ]},
      {h:"לענות לעקיצה", p:[
        "I'll take that as a compliment (אני אקח את זה כמחמאה). מישהו עקץ אותך, ואתה בוחר לשמוע מחמאה.",
        "To be fair, … הוא ״האמת, בהגינות…״. אתה מודה בחלק מהעקיצה: To be fair, my first slide was terrible (האמת, השקף הראשון שלי באמת היה נורא).",
        "Guilty as charged (אשם כפי שהואשמתי). הודאה מחויכת כשתפסו אותך: ״נכון, זה אני״."
      ]},
      {h:"שורות של חוכמה עממית", p:[
        "Easier said than done (קל להגיד, קשה לעשות). Time flies when you're having fun (הזמן עובר מהר כשנהנים). Better safe than sorry (עדיף להיזהר מלהצטער).",
        "If I had a dollar for every time someone asked me that, I'd be rich (אם הייתי מקבל דולר על כל פעם ששאלו אותי את זה, הייתי עשיר). מתאים לשאלה שכולם שואלים אותך."
      ]},
      {h:"מקדימים הפתעה, וחוזרים לרצינות", p:[
        "Spoiler alert: it didn't work (אזהרת ספוילר: זה לא עבד). Plot twist: the client was my old teacher (תפנית בעלילה: הלקוחה הייתה המורה שלי לשעבר). שניהם מכינים את הקהל להפתעה.",
        "Jokes aside, … (בדיחות בצד…) או But seriously, … (אבל ברצינות…). אחרי שהקהל צחק, הם מחזירים אותו לנקודה החשובה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "שורות כאלה נשמעות לנו לפעמים כמו קלישאות, ולכן אנחנו נמנעים מהן. אבל באנגלית הן חלק נורמלי מהשיחה, גם בעבודה.",
        "כשמתרגמים אותן מהעברית, הן נשברות: ״בדיחות בצד״ יוצא Jokes on the side, ואומרים Jokes aside. ״אני לוקח את זה כמחמאה״ יוצא I take it like a compliment, ואומרים I'll take that as a compliment."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "שורה מוכרת בזמן הנכון (No pressure!, כשהמנחה מציג אותך כ״המומחה הגדול בעולם״) מצחיקה את כל האולם.",
        "אותה שורה בזמן הלא נכון, או חמש שורות ברצף, נשמעות מאולצות. בדיחה אחת טובה עדיפה על חמש בינוניות."
      ]}
    ],
    bridges: [
      {h:"מה כבר יכול להשתבש?", e:"What could possibly go wrong?", n:"כששואלים ״מה כבר יכול להשתבש?״ ברור לכולם שהרבה. possibly מחזק את האירוניה."},
      {h:"מילים אחרונות מפורסמות", e:"Famous last words.", n:"מישהו הבטיח ״אין שום סיכוי שזה ייפול״, ואתה עונה כך: נחכה ונראה."},
      {h:"אקח את זה כמחמאה", e:"I'll take that as a compliment.", n:"מישהו עקץ אותך, ואתה בוחר לשמוע מחמאה. take הוא ״לקבל״, as הוא ״כ…״."},
      {h:"כדי להיות הוגן, השקף הראשון שלי היה נוראי", e:"To be fair, my first slide was terrible.", n:"״כדי להיות הוגן״: מודים באשמה קטנה, והקהל מחבב אותך יותר."},
      {h:"קל להגיד, קשה לעשות", e:"Easier said than done.", n:"״קל יותר להגיד מאשר לעשות״. אין כאן It's, כי זה ניב שלם."},
      {h:"בלי צחוק, זה חשוב מאוד", e:"Jokes aside, this is really important.", n:"״בדיחות הצידה״: סימן לקהל שמה שבא עכשיו רציני."}
    ],
    pairs: [
      {a:["I take it like a compliment.","(שגוי)"], b:["I'll take that as a compliment.","אקח את זה כמחמאה."], w:"״לקחת משהו כמחמאה״ הוא take as, ולא take like. ואומרים I'll ולא I, כי זו החלטה של הרגע: שמעת, והחלטת לקחת את זה יפה. זו תשובה מצוינת להערה שלא ברור אם היא מחמאה או עקיצה."},
      {a:["Jokes on the side, …","(תרגום מילולי)"], b:["Jokes aside, …","בלי צחוק, …"], w:"Jokes aside הוא הביטוי הקבוע. on the side פירושו ״בצד״ במובן אחר (תוספת, עבודה צדדית)."},
      {a:["If I had a dollar for each time, I was rich.","(שגוי)"], b:["If I had a dollar for every time someone asked, I'd be rich.","אילו היה לי דולר על כל פעם שמישהו שאל, הייתי עשיר."], w:"זה תנאי דמיוני: If + עבר, ואז I'd (would). ו־every time, לא each time."},
      {a:["It will be easy, I promise.","זה יהיה קל, אני מבטיח."], b:["Famous last words.","מילים אחרונות מפורסמות."], w:"הראשון מבטיח שיהיה קל. Famous last words, ״מילים אחרונות מפורסמות״, היא תגובה מבודחת לביטחון מופרז: ככה כולם אומרים, רגע לפני שהכול משתבש. אפשר לומר את זה גם על עצמך, אחרי הבטחה גדולה."}
    ],
    examples: [
      {e:"What could possibly go wrong?", h:"מה כבר יכול להשתבש?", c:"tech"},
      {e:"Famous last words.", h:"מילים אחרונות מפורסמות.", c:"friends"},
      {e:"I'll take that as a compliment.", h:"אקח את זה כמחמאה.", c:"work"},
      {e:"To be fair, my first slide was terrible.", h:"כדי להיות הוגן, השקף הראשון שלי היה נוראי.", c:"work"},
      {e:"Easier said than done.", h:"קל להגיד, קשה לעשות.", c:"feel"},
      {e:"Jokes aside, this is really important.", h:"בלי צחוק, זה ממש חשוב.", c:"work"},
      {e:"No pressure.", h:"בלי לחץ.", c:"work"},
      {e:"If I had a dollar for every time someone asked me that, I'd be rich.", h:"אילו היה לי דולר על כל פעם שמישהו שאל אותי את זה, הייתי עשיר.", c:"work"},
      {e:"Spoiler alert: it didn't work.", h:"ספוילר: זה לא עבד.", c:"tech"},
      {e:"Plot twist: the client was my old teacher.", h:"טוויסט בעלילה: הלקוח היה המורה הישן שלי.", c:"learn"},
      {e:"Time flies when you're having fun.", h:"הזמן טס כשנהנים.", c:"fun"},
      {e:"Better safe than sorry.", h:"עדיף להיזהר מאשר להצטער.", c:"travel"},
      {e:"You had one job!", h:"הייתה לך משימה אחת!", c:"friends"},
      {e:"Guilty as charged.", h:"אשם באשמה.", c:"friends"},
      {e:"Don't quote me on that.", h:"אל תצטט אותי על זה.", c:"work"},
      {e:"But seriously, thank you all for coming.", h:"אבל ברצינות, תודה לכולכם שבאתם.", c:"work"},
      {e:"Just kidding. The food is great.", h:"סתם, צוחק. האוכל מעולה.", c:"food"},
      {e:"That escalated quickly.", h:"זה הסלים מהר.", c:"friends"},
      {e:"Been there, done that.", h:"הייתי שם, עשיתי את זה.", c:"travel"},
      {e:"I'm on a diet. A cookie diet.", h:"אני בדיאטה. דיאטת עוגיות.", c:"food"},
      {e:"Speaking of food, is anyone else hungry?", h:"אם כבר מדברים על אוכל, עוד מישהו רעב?", c:"food"},
      {e:"Two kids, one bathroom. What could possibly go wrong?", h:"שני ילדים, שירותים אחדים. מה כבר יכול להשתבש?", c:"home"},
      {e:"It works on my computer.", h:"אצלי במחשב זה עובד.", c:"tech"},
      {e:"I'd tell you a joke about the server, but it's down.", h:"הייתי מספר לכם בדיחה על השרת, אבל הוא נפל.", c:"tech"},
      {e:"To be fair, he did warn us.", h:"כדי להיות הוגן, הוא הזהיר אותנו.", c:"friends"},
      {e:"I'll take that as a yes.", h:"אקח את זה ככן.", c:"daily"},
      {e:"No offense, but this coffee is terrible.", h:"בלי להיעלב, אבל הקפה הזה נוראי.", c:"food"},
      {e:"Long time no see!", h:"הרבה זמן לא התראינו!", c:"friends"},
      {e:"It's not rocket science.", h:"זה לא מדע טילים.", c:"learn"},
      {e:"I'm not lazy, I'm in energy-saving mode.", h:"אני לא עצלן, אני במצב חיסכון באנרגיה.", c:"feel"},
      {e:"Jokes aside, we learned a lot.", h:"בלי צחוק, למדנו הרבה.", c:"learn"},
      {e:"Easier said than done, especially with three kids.", h:"קל להגיד, קשה לעשות, במיוחד עם שלושה ילדים.", c:"home"}
    ]
  }
  ],
  traps: [
    {t:"iron", h:"נו, זה הלך מצוין (אחרי שהמצגת קרסה).", w:"Really? I think it was very bad.", o:["Well, that went well.","Really? I think it was very bad.","That went very good."],
     y:"אחרי כישלון, Well, that went well הוא אירוניה: הוא אומר ״זה היה אסון״, אבל בטון קליל. Really? I think it was very bad עונה ברצינות ומפספס את הבדיחה. went very good שגוי: אחרי פועל בא well, ולא good."},
    {t:"iron", h:"בוא נגיד שזה לא הלך לפי התוכנית.", w:"Let's say just it didn't go like the plan.", o:["Let's just say it didn't go as planned.","Let's say just it didn't go like the plan.","Let just say it didn't go as planned."],
     y:"Let's just say, עם just אחרי Let's: ביטוי קבוע לרמז בלי לפרט. as planned = לפי התוכנית, ביטוי קבוע. like the plan הוא תרגום מילולי. Let just say חסר את ה־'s של let us."},
    {t:"iron", h:"זה לא היה הרגע הכי גדול שלי.", w:"It wasn't my most big moment.", o:["It wasn't my finest hour.","It wasn't my most big moment.","It was not my fine hour."],
     y:"It wasn't my finest hour הוא ביטוי קבוע של הקטנה: היה מביך מאוד. most big שגוי: הצורה היא biggest. fine hour בלי est לא קיים כביטוי. הביטוי מצחיק דווקא כי הוא נשמע רשמי ודרמטי על משהו קטן."},
    {t:"iron", h:"זה היה קצת אסון.", w:"It was a little bit disaster.", o:["It was a bit of a disaster.","It was a little bit disaster.","It was a bit disaster."],
     y:"לפני שם: a bit of a + שם: a bit of a disaster. a little bit ו־a bit באים לפני תיאור (a bit late), ולא לפני שם. זו הקטנה בריטית קלאסית: המשמעות היא אסון של ממש, והטון קליל."},
    {t:"iron", h:"האנגלית שלי הייתה, איך לומר, יצירתית.", w:"My English was, how to say, creative.", o:["My English was, shall we say, creative.","My English was, how to say, creative.","My English was, let's to say, creative."],
     y:"״איך לומר״ באמצע משפט, לפני מילה מנומסת מדי: shall we say, או let's say. how to say הוא תרגום מילולי שנשמע כמו שאתה מחפש מילה. let's to say שגוי: אחרי let's בא פועל בבסיס, בלי to."},
    {t:"iron", h:"דווקא היום, מכל הימים, שכחתי את המחשב.", w:"From all the days I forgot my laptop today.", o:["Of all the days to forget my laptop!","From all the days I forgot my laptop today.","Of all days, to forget my laptop it was today."],
     y:"״מכל הימים״ באנגלית: Of all the days to + פועל. from הוא תרגום של ״מ־״. Of all the days to forget my laptop! הוא משפט קריאה שלם, אירוני: מכל הימים האפשריים, דווקא היום. בלי the הביטוי נשמע לא טבעי. הסדר קבוע: Of all the days, ואז to ופועל. אל תוסיף it was."},
    {t:"wit", h:"אקח את זה כמחמאה.", w:"I take it like a compliment.", o:["I'll take that as a compliment.","I take it like a compliment.","I'll take it for compliment."],
     y:"take something as = לקבל משהו כ…: I'll take that as a compliment. like לא מתאים כאן. I'll, כי זו החלטה של הרגע. take it for בא במבנה אחר (I took him for a doctor = חשבתי שהוא רופא). וצריך a לפני compliment."},
    {t:"wit", h:"בלי צחוק, זה חשוב מאוד.", w:"Jokes on the side, it's very important.", o:["Jokes aside, this is really important.","Jokes on the side, it's very important.","Without jokes, it's very important."],
     y:"״בלי צחוק״ באנגלית: Jokes aside, או But seriously. Jokes on the side הוא תרגום מילולי שלא קיים. Without jokes נשמע כאילו אתה מבקש מאנשים להפסיק להתבדח. Jokes aside מסמן שעוברים מהבדיחה לנקודה הרצינית."},
    {t:"wit", h:"אילו היה לי דולר על כל פעם ששאלו אותי, הייתי עשיר.", w:"If I had a dollar for each time they asked me, I was rich.", o:["If I had a dollar for every time someone asked me that, I'd be rich.","If I had a dollar for each time they asked me, I was rich.","If I would have a dollar for every time, I'd be rich."],
     y:"זה תנאי דמיוני: If + עבר (had), ובחלק השני I'd be (would be). I was rich שגוי בחלק השני. would לא בא אחרי if. והביטוי הקבוע הוא for every time, ולא for each time."},
    {t:"wit", h:"מה כבר יכול להשתבש? (באירוניה)", w:"What can maybe go wrong?", o:["What could possibly go wrong?","What can maybe go wrong?","What could possible go wrong?"],
     y:"השורה המוכרת היא What could possibly go wrong?, עם could ועם possibly. maybe לא בא באמצע כך. possible מתאר דבר. ליד פועל צריך את הצורה עם ly: possibly. השורה מצחיקה כי ברור לכולם שהרבה יכול להשתבש."},
    {t:"wit", h:"קל להגיד, קשה לעשות.", w:"Easy to say, hard to do it.", o:["Easier said than done.","Easy to say, hard to do it.","More easy said than done."],
     y:"הביטוי הקבוע: Easier said than done: קל יותר להגיד מאשר לעשות. Easy to say, hard to do it הוא תרגום מילולי, ומובן, אבל לא הביטוי. more easy שגוי: easy הופך ל־easier."},
    {t:"wit", h:"כדי להיות הוגן, הוא הזהיר אותנו.", w:"For being fair, he warned us.", o:["To be fair, he did warn us.","For being fair, he warned us.","To be fairly, he warned us."],
     y:"To be fair, … פותח הודאה הוגנת, לפעמים בחיוך. For being fair הוא תרגום של ״בשביל להיות הוגן״. fairly מתאר איך עושים משהו, ואחרי be בא תיאור רגיל: fair. did warn מדגיש: הוא באמת הזהיר."}
  ],
  choose: [
    {t:"iron", s:"Well, that went ___.", o:["well","good","nice"], y:"התשובה: well. את הפעולה (went) מתארים עם well. good ו־nice הם תיאורים. וכאן זו אירוניה: הכוונה שזה הלך רע."},
    {t:"iron", s:"Let's ___ say it didn't go as planned.", o:["just","only","say"], y:"התשובה: just. Let's just say = בוא נגיד ש…, רמז בלי לפרט. only לא מתאים כאן, ו־say say לא קיים."},
    {t:"iron", s:"It wasn't my ___ hour.", o:["finest","most fine","fine"], y:"התשובה: finest. It wasn't my finest hour = זה לא היה הרגע הכי גדול שלי. most fine שגוי, ו־fine hour לא קיים כביטוי."},
    {t:"iron", s:"It was a bit ___ a disaster.", o:["of","(בלי מילה)","from"], y:"התשובה: of. a bit of a + שם = קצת…, הקטנה. בלי of המבנה שבור, ו־from לא מתאים. לפני תיאור: a bit (a bit late)."},
    {t:"iron", s:"My English was, ___ we say, creative.", o:["shall","should","will"], y:"התשובה: shall. shall we say = איך לומר, באמצע משפט. should ו־will לא יוצרים את הביטוי הזה. אפשר גם let's say."},
    {t:"iron", s:"Of all the days ___ forget my laptop!", o:["to","that","for"], y:"התשובה: to. Of all the days to + פועל = דווקא היום, מכל הימים. that ו־for לא מתאימים לפני פועל בבסיס."},
    {t:"iron", s:"Nothing ___ a fire alarm to wake you up.", o:["like","as","than"], y:"התשובה: like. Nothing like… to… = אין כמו… כדי ל…, לפעמים באירוניה. as ו־than לא יוצרים את המבנה."},
    {t:"wit", s:"I'll take that ___ a compliment.", o:["as","like","for"], y:"התשובה: as. take something as = לקבל משהו כ…. like לא מתאים כאן, ו־take for הוא מבנה אחר. I'll, כי זו החלטה של הרגע."},
    {t:"wit", s:"Jokes ___, this is really important.", o:["aside","on the side","beside"], y:"התשובה: aside. Jokes aside = בלי צחוק. on the side הוא תרגום מילולי, ו־beside פירושו ליד. אפשר גם But seriously."},
    {t:"wit", s:"What could ___ go wrong?", o:["possibly","possible","possibility"], y:"התשובה: possibly. ליד פועל (go) בא תיאור עם ly. possible מתאר דבר (a possible problem), ו־possibility הוא שם של דבר (אפשרות)."},
    {t:"wit", s:"___ said than done.", o:["Easier","More easy","Easy"], y:"התשובה: Easier. Easier said than done = קל להגיד, קשה לעשות. more easy שגוי, ו־Easy לבד שובר את ההשוואה."},
    {t:"wit", s:"To be ___, he did warn us.", o:["fair","fairly","fairness"], y:"התשובה: fair. אחרי be בא תיאור: To be fair. fairly מתאר איך עושים משהו, ו־fairness הוא ״הוגנות״. הביטוי מודה בנקודה, בחיוך."},
    {t:"wit", s:"If I had a dollar for every time, I'___ be rich.", o:["d","ll","m"], y:"התשובה: d. כל המשפט הוא דמיון: If I had (אין לי), ולכן I'd be, הקיצור של I would be. I'll be הוא עתיד אמיתי, כאילו זה באמת יקרה. I'm be מחבר am עם be, וזה לא אפשרי."},
    {t:"wit", s:"___ alert: it didn't work.", o:["Spoiler","Spoil","Spoiling"], y:"התשובה: Spoiler. Spoiler alert = ספוילר, אזהרה לפני שמגלים את הסוף. Spoil ו־Spoiling לא יוצרים את הביטוי."}
  ],
  meaning: [
    {t:"iron", e:"Well, that went well.", o:["זה הלך רע (אירוניה)","זה הלך מצוין, באמת","זה הלך לבאר"], y:"אחרי משהו שנכשל, Well, that went well הוא אירוניה: הכוונה הפוכה למילים. הטון והמצב מגלים את זה. well הוא גם ״באר״, אבל אז אומרים the well או a well."},
    {t:"iron", e:"It wasn't my finest hour.", o:["היה מביך, לא הצלחתי","זו לא הייתה השעה הכי טובה שלי בשעון","לא הייתה לי שעה פנויה"], y:"It wasn't my finest hour = לא הייתי במיטבי, היה מביך. זו הקטנה עם הומור עצמי, ולא מדובר בשעה אמיתית."},
    {t:"iron", e:"Great, just what I needed.", o:["בדיוק מה שלא הייתי צריך (אירוניה)","מעולה, בדיוק מה שרציתי","גדול, רק זה מה שאני צריך"], y:"Great, just what I needed נאמר כשמשהו רע קורה: אירוניה. בטון רציני הוא יכול להיות אמיתי, אבל בדרך כלל זה הפוך. Great הוא גם ״גדול״, אבל בתחילת משפט עם פסיק הוא תמיד ״נהדר״, כאן בציניות."},
    {t:"iron", e:"I'm not exactly a morning person.", o:["אני ממש לא אוהב בקרים","אני לא בדיוק בן אדם","אני אדם של בוקר, בדיוק"], y:"not exactly = הקטנה: ״ממש לא״, בצורה מצחיקה. a morning person = מי שאוהב לקום מוקדם ופעיל בבוקר. ״לא בדיוק בן אדם״ היה not exactly a person. כאן morning לפני person הוא העיקר."},
    {t:"wit", e:"Famous last words.", o:["בדיחה על ביטחון מופרז (זה עוד יתפוצץ)","מילים אחרונות של אדם מפורסם","המילים האחרונות בנאום"], y:"Famous last words נאמר אחרי שמישהו מבטיח שהכול יהיה בסדר: בדיחה שרומזת שזה דווקא יתפוצץ לו בפנים. שים לב: הביטוי לא מדבר על אדם מפורסם ולא על נאום. הוא תמיד תגובה להבטחה של מישהו."},
    {t:"wit", e:"No pressure.", o:["יש המון לחץ (אירוניה)","באמת אין שום לחץ","אל תלחץ על הכפתור"], y:"No pressure בדרך כלל אירוני: נאמר כשמישהו מצפה ממך להרבה מאוד, ומוריד את המתח עם חיוך קטן ומבין. ״אל תלחץ על הכפתור״ הוא Don't press the button. pressure הוא ״לחץ״ נפשי, לא לחיצה."},
    {t:"wit", e:"I'll take that as a compliment.", o:["אני בוחר לשמוע את זה כמחמאה","אני לוקח את המחמאה שלך הביתה","זו הייתה מחמאה ברורה"], y:"I'll take that as a compliment נאמר בחיוך אחרי עקיצה או הערה דו־משמעית: אתה בוחר לשמוע בה דבר חיובי. לא היית אומר אותו אחרי מחמאה ברורה. עליה עונים פשוט Thank you."},
    {t:"wit", e:"It's not rocket science.", o:["זה לא מסובך","זה מדע טילים","זה לא מדעי"], y:"It's not rocket science = זה לא מסובך, לא צריך להיות גאון. הביטוי משתמש במדע טילים כדוגמה לדבר הכי קשה. ״זה לא מדעי״ הוא It's not scientific."}
  ],
  scene: {
    who: "Chris · MC at the gala dinner",
    intro: "בערב הגאלה, כריס, מנחה ובדרן בריטי, מעלה אותך לשיחה קצרה על הבמה. הוא מתבדח ועוקץ קצת. ענה כמו שאתה יכול עכשיו, עם חיוך. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: I'll take that as a compliment ו־To be fair עונים לעקיצה בחיוך. Let's just say ו־It wasn't my finest hour צוחקים על עצמך בביטחון. ו־Jokes aside מחזיר לרצינות.",
    q: [
      {e:"Our next guest is, I'm told, the world's greatest expert on everything.", h:"ענה באירוניה: בלי לחץ.", m:"No pressure."},
      {e:"I hear your first demo was quite something.", h:"אמור עם רמז: בוא נגיד שזה לא הלך לפי התוכנית.", m:"Let's just say it didn't go as planned."},
      {e:"Your slides this morning were very… colorful.", h:"ענה לעקיצה: אקח את זה כמחמאה.", m:"I'll take that as a compliment."},
      {e:"Is it true you practiced your talk in the shower?", h:"הודה בהומור: כדי להיות הוגן, האמבטיה היא הקהל הכי טוב שלי.", m:"To be fair, my shower is my best audience."},
      {e:"And tomorrow you're doing a live demo with no internet!", h:"אמור באירוניה: מה כבר יכול להשתבש?", m:"What could possibly go wrong?"},
      {e:"Any serious words before you go?", h:"חזור לרצינות: בלי צחוק, תודה לכל המורים כאן.", m:"Jokes aside, thank you to all the teachers here."}
    ]
  }
});
