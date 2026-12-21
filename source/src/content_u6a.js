/* World 6, unit 1: persuasion. Rhetorical tools (Imagine…, rhetorical questions, the rule of three, Not X, but Y, The question isn't… it's…, speaking to "you", a call to action with Let's…); evidence that persuades (According to…, Research shows that…, For example / For instance, In fact, One in five…, X out of Y, That's the equivalent of…, To put this in perspective…). */
window.UNITS.push({
  id: "u6a", world: 6, order: 1,
  chapter: "עולם 6 · הבמה",
  title: "לשכנע",
  story: "הוזמנת לדבר בכנס חינוך בינלאומי בלונדון, מול 800 מורים, מנהלים ואנשי טכנולוגיה. ד״ר מאיה רוס, מאמנת נאומים, עובדת איתך על הפתיחה. בסוף היחידה תדע לבנות טיעון שמזיז אנשים: תמונה שהם רואים בראש, שאלה שהם עונים עליה בשקט, ומספר שהם זוכרים.",
  goals: [
    "לפתוח תמונה בראש של הקהל: Imagine a classroom where…",
    "לשאול שאלה רטורית: What if every child had…?",
    "לבנות שלשה וניגוד: It's faster, cheaper and fairer. Not a tool, but a partner.",
    "לחזק בנתונים: According to a recent study, one in five students…",
    "לשים מספר בפרופורציה: That's the equivalent of… To put this in perspective, …"
  ],
  coach: "World 6 (C2+), unit 'Persuasion': rhetorical tools — Imagine… / Picture a…, rhetorical questions (What if…?, How many of us…?, Why does this matter?), the rule of three (fast, simple and fair), contrast (not X, but Y; The question isn't…, it's…), speaking directly to the audience (you, we), repetition for effect, call to action (Let's…, I invite you to…, It's time to…); evidence — According to…, Research shows / suggests that…, A recent study found that…, For example / For instance, In fact, One in five…, three out of four, That's the equivalent of…, To put this in perspective, …, That's more than…. Typical Hebrew-speaker errors: 'According to the research of…' everywhere, 'Researches show', 'One from five students', 'Three from four', 'Imagine that you are in a class where…' (fine, but weaker than Imagine a class…), 'For example,' at the end of the sentence, 'In fact' used as 'actually' to correct, overloading with numbers, 'It's time that we will…'.",
  ctx: window.FQ_CTX,
  mission: "w6",
  tools: [
  {
    id: "prs",
    name: "לשכנע: Imagine… / What if…?",
    tag: "Imagine a… / What if…? / not X, but Y / Let's…",
    goal: "להשתמש בכלים הרטוריים של נואמים גדולים, כך שהקהל יראה, ירגיש ויזכור, ולא רק ישמע.",
    train: [["Imagine","v","דמיינו"],["a classroom","rest","תמונה"],["where","q","שבה"],["every child","subj","מי"],["feels seen.","rest","השאר"]],
    hint: ["פותחים תמונה: Imagine a… / Picture this: …","שאלה רטורית: What if…? / How many of us have…? (לא מחכים לתשובה)","שלשה: שלושה דברים ברצף, והאחרון הכי חזק: faster, cheaper and fairer","ניגוד וסיום: not X, but Y · It's time to… / Let's…"],
    dis: ["that","will","you","the"],
    chunks: [
      {e:"Imagine a world where …", h:"דמיינו עולם שבו …"},
      {e:"What if …?", h:"מה אם …?"},
      {e:"How many of us have …?", h:"כמה מאיתנו …?"},
      {e:"It's not about …, it's about …", h:"זה לא עניין של …, אלא של …"},
      {e:"Here's the thing: …", h:"העניין הוא כזה: …"},
      {e:"It's time to …", h:"הגיע הזמן ל…"},
      {e:"Let's …", h:"בואו …"},
      {e:"The question isn't …, it's …", h:"השאלה היא לא …, אלא …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "שכנוע הוא לא רק טיעון נכון. אנשים זוכרים תמונות, שאלות וסיפורים יותר ממשפטים נכונים. נואם טוב גורם לקהל לראות משהו בראש, לענות בשקט על שאלה, ולהרגיש שזה נוגע בו.",
        "לכלים האלה יש שמות קבועים באנגלית, ואפשר להשתמש בהם בכל נאום: בכנס, בפיץ׳, בישיבת הנהלה ואפילו בהודעה חשובה לצוות."
      ]},
      {h:"Imagine: תמונה בראש", p:[
        "Imagine a classroom where every child gets feedback in real time (דמיינו כיתה שבה כל ילד מקבל משוב בזמן אמת).",
        "אחרי Imagine עדיף לשים מיד את התמונה עצמה: a classroom, a world, a morning. Imagine that you are in a world… נכון, אבל המילים הראשונות שלו לא מראות שום דבר.",
        "גרסה קצרה: Picture this: it's Monday morning, and… (תארו לעצמכם: יום שני בבוקר, ו…)."
      ]},
      {h:"שאלה רטורית", p:[
        "What if every teacher had an assistant? (מה אם לכל מורה היה עוזר?) How many of us have sat in a meeting that should have been an email? (כמה מאיתנו ישבו בישיבה שהייתה צריכה להיות מייל?)",
        "על שאלה רטורית לא מחכים לתשובה. עוצרים שנייה, נותנים לקהל לענות בראש, וממשיכים."
      ]},
      {h:"שלשה וניגוד", p:[
        "שלושה דברים ברצף נשמעים שלמים, ונזכרים בקלות. שמים את החשוב ביותר בסוף: It's faster, it's cheaper, and it's fairer (זה מהיר יותר, זול יותר והוגן יותר).",
        "ניגוד: קודם מה שזה לא, ואז מה שזה כן. It's not about technology, it's about people (זה לא עניין של טכנולוגיה, אלא של אנשים). The question isn't whether we can, it's whether we should (השאלה היא לא אם אנחנו יכולים, אלא אם כדאי).",
        "הניגוד מתקן את מה שהקהל חושב, ושם את המסר שלך בסוף, בזרקור."
      ]},
      {h:"לדבר אל הקהל, ולקרוא לפעולה", p:[
        "מדברים אל הקהל עם you ו־we, ולא על people באופן כללי: You've all seen this (כולכם ראיתם את זה). We all know this feeling (כולנו מכירים את ההרגשה הזאת).",
        "מסיימים בבקשה לעשות משהו: It's time to… (הגיע הזמן ל…). Let's… (בואו נ…). I invite you to… (אני מזמין אתכם ל…).",
        "אחרי It's time בא to והפועל כמו במילון: It's time to act (הגיע הזמן לפעול). לא It's time that we will act."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית מקצועית נוטים להסביר הכול בפירוט ובהיגיון, והרטוריקה נשמעת לפעמים ״אמריקאית מדי״. אבל באנגלית, על במה, היא הדרך המקובלת להחזיק קהל.",
        "״הגיע הזמן שנפעל״ אפשר לומר גם עם מי שעושה, ואז הפועל דווקא בעבר: It's time we acted. זה אותו ״עבר של דמיון״ שמופיע אחרי If: זה עוד לא קורה, והיה כדאי שיקרה."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Our product improves learning outcomes (המוצר שלנו משפר תוצאות למידה): זה מידע. הקהל מהנהן ושוכח.",
        "Imagine a classroom where no child is left behind. That's not a dream. It's what we saw in forty schools this year (דמיינו כיתה שבה אף ילד לא נשאר מאחור. זה לא חלום. זה מה שראינו השנה בארבעים בתי ספר): תמונה, ניגוד ומספר. את זה הקהל זוכר."
      ]}
    ],
    bridges: [
      {h:"דמיינו כיתה שבה כל ילד מרגיש שרואים אותו", e:"Imagine a classroom where every child feels seen.", n:"Imagine בלי you ובלי that: ישר התמונה. where, כי הכיתה היא מקום. feels עם s, כי every child הוא אחד."},
      {h:"מה אם לכל מורה היה עוזר?", e:"What if every teacher had an assistant?", n:"״מה אם היה…?״ הוא דמיון, ולכן had בעבר, למרות שמדברים על העתיד."},
      {h:"זה לא עניין של טכנולוגיה, אלא של אנשים", e:"It's not about technology, it's about people.", n:"״עניין של״ הוא about, והוא חוזר בשני החלקים. החזרה היא שעושה את הרושם."},
      {h:"זה מהיר יותר, זול יותר והוגן יותר", e:"It's faster, cheaper and fairer.", n:"שלושה דברים ברצף נשמעים שלמים: שניים מעט מדי, ארבעה יותר מדי. and רק לפני האחרון."},
      {h:"הגיע הזמן לפעול", e:"It's time to act.", n:"It's time to ואחריו פועל כמו במילון. קצר, ומתאים לסוף של נאום."},
      {h:"כמה מאיתנו ישבו בישיבה מיותרת?", e:"How many of us have sat in a pointless meeting?", n:"שאלה שלא מחכים לתשובה עליה. have sat, כי שואלים על ניסיון בחיים. pointless הוא ״מיותר, בלי טעם״."}
    ],
    pairs: [
      {a:["Our product improves learning.","המוצר שלנו משפר למידה. (מידע)"], b:["Imagine a classroom where every child learns at their own pace.","דמיינו כיתה שבה כל ילד לומד בקצב שלו. (תמונה)"], w:"הראשון הוא טענה, והקהל שוכח טענות. השני פותח ב־Imagine, ״דמיינו״, וכל אחד רואה כיתה בראש שלו. מי שראה תמונה זוכר אותה גם אחרי ההרצאה. אחרי Imagine אפשר לבוא מיד עם דבר: Imagine a classroom."},
      {a:["Technology is not the main thing.","הטכנולוגיה היא לא העיקר."], b:["It's not about technology, it's about people.","זה לא עניין של טכנולוגיה, אלא של אנשים."], w:"שני המשפטים אומרים דבר דומה. השני חזק יותר, כי המילה החשובה (people) מגיעה בסוף, והסוף הוא מה שהקהל זוכר."},
      {a:["It's time that we will act.","(שגוי)"], b:["It's time to act.","הגיע הזמן לפעול."], w:"אחרי It's time בא to ואחריו הפועל כמו במילון: It's time to act. העברית אומרת ״הגיע הזמן שנפעל״, ולכן נוטים להוסיף that ו־will, אבל שניהם מיותרים כאן."},
      {a:["Imagine that you are in a class where…","דמיינו שאתם בכיתה שבה… (נכון, אבל חלש)"], b:["Imagine a class where…","דמיינו כיתה שבה… (חזק)"], w:"שניהם נכונים. הראשון ארוך, כמו תרגום של ״תדמיינו שאתם בכיתה״. אחרי Imagine אפשר לדלג על that you are ולומר מיד את הדבר: Imagine a class. זה קצר וחד יותר, וכך מדברים על במה."}
    ],
    examples: [
      {e:"Imagine a classroom where every child feels seen.", h:"דמיינו כיתה שבה כל ילד מרגיש שרואים אותו.", c:"learn"},
      {e:"What if every teacher had an assistant?", h:"מה אם לכל מורה היה עוזר?", c:"learn"},
      {e:"It's not about technology, it's about people.", h:"זה לא עניין של טכנולוגיה, אלא של אנשים.", c:"tech"},
      {e:"It's faster, cheaper and fairer.", h:"זה מהיר יותר, זול יותר והוגן יותר.", c:"work"},
      {e:"It's time to act.", h:"הגיע הזמן לפעול.", c:"work"},
      {e:"How many of us have sat in a pointless meeting?", h:"כמה מאיתנו ישבו בישיבה מיותרת?", c:"work"},
      {e:"Here's the thing: nobody reads long reports.", h:"העניין הוא כזה: אף אחד לא קורא דוחות ארוכים.", c:"work"},
      {e:"Picture this: it's Monday morning, and your inbox is full.", h:"תדמיינו: יום שני בבוקר, ותיבת המייל שלכם מלאה.", c:"daily"},
      {e:"The question isn't whether we can, it's whether we should.", h:"השאלה היא לא אם אנחנו יכולים, אלא אם כדאי לנו.", c:"tech"},
      {e:"Let's build schools that children love.", h:"בואו נבנה בתי ספר שילדים אוהבים.", c:"learn"},
      {e:"We've all been there.", h:"כולנו היינו שם.", c:"feel"},
      {e:"Why does this matter? Because every minute counts.", h:"למה זה חשוב? כי כל דקה חשובה.", c:"work"},
      {e:"Imagine a city with no traffic jams.", h:"דמיינו עיר בלי פקקים.", c:"travel"},
      {e:"What if I told you that it takes five minutes?", h:"מה אם אגיד לכם שזה לוקח חמש דקות?", c:"daily"},
      {e:"It's simple, it's cheap, and it works.", h:"זה פשוט, זה זול, וזה עובד.", c:"tech"},
      {e:"This isn't a cost. It's an investment.", h:"זו לא הוצאה. זו השקעה.", c:"work"},
      {e:"You don't need to be a chef to cook a great meal.", h:"לא צריך להיות שף כדי לבשל ארוחה מעולה.", c:"food"},
      {e:"Think about the last time you felt truly heard.", h:"תחשבו על הפעם האחרונה שהרגשתם שבאמת שומעים אתכם.", c:"feel"},
      {e:"I invite you to try it for one week.", h:"אני מזמין אתכם לנסות את זה שבוע אחד.", c:"fun"},
      {e:"Who here has ever forgotten a password?", h:"מי כאן שכח פעם סיסמה?", c:"tech"},
      {e:"It's not a problem of money, it's a problem of time.", h:"זו לא בעיה של כסף, אלא של זמן.", c:"work"},
      {e:"Imagine coming home to a dinner that's already made.", h:"דמיינו שאתם חוזרים הביתה לארוחת ערב שכבר מוכנה.", c:"home"},
      {e:"Every parent wants the same thing: a happy child.", h:"כל הורה רוצה אותו דבר: ילד מאושר.", c:"home"},
      {e:"We can wait, or we can lead.", h:"אנחנו יכולים לחכות, או להוביל.", c:"work"},
      {e:"What would you do with one extra hour a day?", h:"מה הייתם עושים עם שעה נוספת ביום?", c:"daily"},
      {e:"Small steps, big changes.", h:"צעדים קטנים, שינויים גדולים.", c:"feel"},
      {e:"Let's stop talking and start doing.", h:"בואו נפסיק לדבר ונתחיל לעשות.", c:"friends"},
      {e:"It's time we took this seriously.", h:"הגיע הזמן שניקח את זה ברצינות.", c:"work"},
      {e:"The best trip isn't the most expensive one.", h:"הטיול הכי טוב הוא לא הכי יקר.", c:"travel"},
      {e:"Ask yourself one question: is this working?", h:"תשאלו את עצמכם שאלה אחת: האם זה עובד?", c:"work"},
      {e:"Not tomorrow, not next year, but today.", h:"לא מחר, לא בשנה הבאה, אלא היום.", c:"work"},
      {e:"You have the power to change this.", h:"יש לכם את הכוח לשנות את זה.", c:"feel"}
    ]
  },
  {
    id: "evd",
    name: "ראיות: According to… / One in five…",
    tag: "According to… / Research shows that… / One in five… / That's the equivalent of…",
    goal: "לחזק טיעון בנתונים, בדוגמאות ובמקורות, ולהציג מספרים כך שהקהל ירגיש אותם, ולא רק ישמע.",
    train: [["According to","rest","לפי"],["a recent study,","rest","המקור"],["one in five","rest","אחד מכל חמישה"],["students","subj","מי"],["feels lonely.","rest","השאר"]],
    hint: ["מקור: According to… / A recent study found that… / Research shows that…","דוגמה: For example, … / For instance, … / Take Dana, for example.","מספר בפרופורציה: one in five, three out of four, That's the equivalent of…","חיזוק: In fact, … / What's more, … / To put this in perspective, …"],
    dis: ["from","researches","of","said"],
    chunks: [
      {e:"According to …", h:"לפי …"},
      {e:"A recent study found that …", h:"מחקר שנעשה לאחרונה מצא ש…"},
      {e:"Research shows that …", h:"מחקרים מראים ש…"},
      {e:"one in five …", h:"אחד מכל חמישה …"},
      {e:"three out of four …", h:"שלושה מתוך ארבעה …"},
      {e:"That's the equivalent of …", h:"זה שווה ערך ל…"},
      {e:"To put this in perspective, …", h:"כדי לשים את זה בפרופורציה, …"},
      {e:"For example, …", h:"למשל, …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "טיעון בלי ראיה הוא דעה. ראיה יכולה להיות מחקר, מספר, דוגמה או סיפור של אדם אחד. הכי משכנע: שילוב של מספר אחד ברור, ודוגמה אחת אנושית.",
        "באנגלית יש ביטויים קבועים שמציגים ראיה. הם אומרים לקהל: ״עכשיו בא משהו שאפשר לבדוק״."
      ]},
      {h:"להציג מקור", p:[
        "According to the World Bank, … (לפי הבנק העולמי…). A recent study found that… (מחקר שנערך לאחרונה מצא ש…). Research shows that… (מחקרים מראים ש…). Data from forty schools suggests that… (נתונים מארבעים בתי ספר מרמזים ש…).",
        "research היא מילה שלא סופרים, ולכן אין לה רבים: Research shows, ולא Researches show. אם רוצים לומר כמה מחקרים, אומרים studies: Two studies show…"
      ]},
      {h:"מספרים שמרגישים", p:[
        "one in five students (אחד מכל חמישה תלמידים) קל יותר לדמיין מ־20%. כך גם three out of four teachers (שלושה מכל ארבעה מורים) ו־half of all parents (חצי מההורים).",
        "אפשר להשוות לדבר מוכר: That's the equivalent of a full school day every week (זה שווה ערך ליום לימודים שלם בכל שבוע). That's more than the population of Tel Aviv (זה יותר מאוכלוסיית תל אביב).",
        "To put this in perspective, … הוא ״כדי להבין את הגודל…״. הוא מכריז שההשוואה מגיעה, ולכן שמים אותו מיד אחרי המספר הגדול."
      ]},
      {h:"דוגמה", p:[
        "For example ו־For instance הם שניהם ״לדוגמה״, ואחריהם פסיק: For example, some schools start later (לדוגמה, יש בתי ספר שמתחילים מאוחר יותר).",
        "Take Dana, for example (קחו למשל את דנה). אדם אחד עם שם משכנע יותר מעוד מספר, כי הקהל יכול לדמיין אותו."
      ]},
      {h:"חיזוק", p:[
        "In fact, … הוא ״ולמעשה…״, ואחריו בא משהו חזק יותר ממה שנאמר: Many teachers use it. In fact, some use it every day (הרבה מורים משתמשים בזה. למעשה, חלקם משתמשים בזה כל יום).",
        "What's more, … ו־On top of that, … הם ״ויותר מזה…״. הם מוסיפים עוד סיבה לאותו כיוון.",
        "In fact לרוב מחזק. כדי לתקן בעדינות משהו שמישהו אמר, מתאים יותר Actually, … (בעצם…)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אחד מכל חמישה״ יוצא one from five, כי ״מ״ נראית כמו from. באנגלית אומרים one in five, או one out of five.",
        "״לפי דעתי״ יוצא According to me. המילים according to שייכות למקור אחר: דוח, מומחה, עיתון. על עצמך אומרים In my opinion, או פשוט I think."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "שלושה מספרים ברצף, בלי הסבר ובלי דוגמה: הקהל מתנתק ולא זוכר אף אחד מהם.",
        "מספר אחד, בפרופורציה, ואחריו אדם אחד עם שם: הקהל מקשיב, מאמין וזוכר."
      ]}
    ],
    bridges: [
      {h:"לפי מחקר שנעשה לאחרונה, אחד מכל חמישה תלמידים מרגיש בודד", e:"According to a recent study, one in five students feels lonely.", n:"קודם המקור, ואז המספר. one in five הוא אחד, ולכן feels עם s."},
      {h:"מחקרים מראים שהפסקות קצרות עוזרות", e:"Research shows that short breaks help.", n:"research לא סופרים, ולכן בלי s, והפועל ביחיד: shows. רוצים רבים? Studies show."},
      {h:"שלושה מתוך ארבעה מורים השתמשו בזה", e:"Three out of four teachers used it.", n:"״שלושה מתוך ארבעה״ הוא three out of four. אפשר גם three in four."},
      {h:"זה שווה ערך ליום לימודים שלם בשבוע", e:"That's the equivalent of a full school day every week.", n:"״שווה ערך ל…״ הוא the equivalent of. כך מספר יבש הופך למשהו שאפשר לדמיין."},
      {h:"למשל, דנה חסכה שעתיים בשבוע", e:"For example, Dana saved two hours a week.", n:"מספר משכנע את הראש, ודוגמה עם שם משכנעת את הלב. For example בהתחלה, עם פסיק."},
      {h:"למעשה, חלקם משתמשים בזה כל יום", e:"In fact, some use it every day.", n:"In fact לא מתקן את מה שאמרת, אלא מוסיף משהו חזק יותר."}
    ],
    pairs: [
      {a:["One from five students feels lonely.","(שגוי)"], b:["One in five students feels lonely.","אחד מכל חמישה תלמידים מרגיש בודד."], w:"״אחד מחמישה״ הוא one in five, או one out of five. from היא ״מ…״ של מקום (from Israel), ולא של חלק מתוך קבוצה. שים לב גם לפועל: one הוא אחד, ולכן feels עם s, גם אם students ברבים."},
      {a:["Researches show that it works.","(שגוי)"], b:["Research shows that it works.","מחקרים מראים שזה עובד."], w:"research היא מילה שלא סופרים, כמו information ו־advice. לכן אין לה s, והפועל שאחריה ביחיד: Research shows. אם אתה רוצה לספור מחקרים, אומרים studies: Three studies show that it works."},
      {a:["We save 400 hours a year.","אנחנו חוסכים 400 שעות בשנה. (מופשט)"], b:["We save 400 hours a year. That's ten full work weeks.","אנחנו חוסכים 400 שעות בשנה. זה עשרה שבועות עבודה מלאים."], w:"קשה לדעת אם 400 שעות זה הרבה או מעט. המשפט הנוסף, ״זה עשרה שבועות עבודה״, הופך את המספר לדבר שכל אחד יכול לדמיין."},
      {a:["Many people use it.","הרבה אנשים משתמשים בזה."], b:["Take Dana, for example. She uses it every morning.","קחו את דנה, למשל. היא משתמשת בזה כל בוקר."], w:"״הרבה אנשים״ היא קבוצה בלי פנים, וקשה לדמיין אותה. אדם אחד עם שם ועם הרגל (היא משתמשת בזה כל בוקר) נשאר בזיכרון. Take Dana, for example פירושו ״קחו לדוגמה את דנה״, וכך עוברים ממספרים לסיפור."}
    ],
    examples: [
      {e:"According to a recent study, one in five students feels lonely.", h:"לפי מחקר שנעשה לאחרונה, אחד מכל חמישה תלמידים מרגיש בודד.", c:"learn"},
      {e:"Research shows that short breaks help.", h:"מחקרים מראים שהפסקות קצרות עוזרות.", c:"learn"},
      {e:"Three out of four teachers used it.", h:"שלושה מתוך ארבעה מורים השתמשו בזה.", c:"learn"},
      {e:"That's the equivalent of a full school day every week.", h:"זה שווה ערך ליום לימודים שלם בכל שבוע.", c:"learn"},
      {e:"For example, Dana saved two hours a week.", h:"למשל, דנה חסכה שעתיים בשבוע.", c:"work"},
      {e:"In fact, some use it every day.", h:"למעשה, חלקם משתמשים בזה כל יום.", c:"tech"},
      {e:"A recent study found that we check our phones 90 times a day.", h:"מחקר שנעשה לאחרונה מצא שאנחנו בודקים את הטלפון 90 פעמים ביום.", c:"tech"},
      {e:"To put this in perspective, that's more than the population of Haifa.", h:"כדי לשים את זה בפרופורציה, זה יותר מכל האוכלוסייה של חיפה.", c:"travel"},
      {e:"Take my neighbor, for example.", h:"קחו את השכן שלי, למשל.", c:"home"},
      {e:"According to the doctors, sleep is the key.", h:"לפי הרופאים, השינה היא המפתח.", c:"feel"},
      {e:"Half of all parents say they feel stressed.", h:"חצי מכל ההורים אומרים שהם מרגישים לחוצים.", c:"home"},
      {e:"What's more, it's completely free.", h:"ויותר מזה, זה חינמי לגמרי.", c:"fun"},
      {e:"For instance, you can order in three clicks.", h:"למשל, אפשר להזמין בשלוש לחיצות.", c:"food"},
      {e:"Studies show that people remember stories better than facts.", h:"מחקרים מראים שאנשים זוכרים סיפורים טוב יותר מעובדות.", c:"learn"},
      {e:"Nine out of ten users came back the next day.", h:"תשעה מכל עשרה משתמשים חזרו למחרת.", c:"tech"},
      {e:"The numbers speak for themselves.", h:"המספרים מדברים בעד עצמם.", c:"work"},
      {e:"In fact, sales doubled in six months.", h:"למעשה, המכירות הוכפלו בתוך חצי שנה.", c:"work"},
      {e:"According to our data, most users prefer the evening.", h:"לפי הנתונים שלנו, רוב המשתמשים מעדיפים את הערב.", c:"tech"},
      {e:"That's like flying to New York and back every week.", h:"זה כמו לטוס לניו יורק ובחזרה כל שבוע.", c:"travel"},
      {e:"One in three meals in this city is ordered online.", h:"אחת מכל שלוש ארוחות בעיר הזאת מוזמנת באינטרנט.", c:"food"},
      {e:"A survey of 500 teachers found the same thing.", h:"סקר של 500 מורים מצא את אותו הדבר.", c:"learn"},
      {e:"On top of that, it saves energy.", h:"ובנוסף לזה, זה חוסך אנרגיה.", c:"home"},
      {e:"The results were clear: scores went up by 15%.", h:"התוצאות היו ברורות: הציונים עלו ב־15%.", c:"learn"},
      {e:"Here's a real example from last month.", h:"הנה דוגמה אמיתית מהחודש שעבר.", c:"work"},
      {e:"Experts agree that this is only the beginning.", h:"המומחים מסכימים שזו רק ההתחלה.", c:"tech"},
      {e:"Two out of three friends I asked said yes.", h:"שניים מכל שלושה חברים ששאלתי אמרו כן.", c:"friends"},
      {e:"That's more than we spent in the whole of last year.", h:"זה יותר ממה שהוצאנו בכל השנה שעברה.", c:"work"},
      {e:"In other words, every second user is a teacher.", h:"במילים אחרות, כל משתמש שני הוא מורה.", c:"learn"},
      {e:"According to the reviews, the hotel is great.", h:"לפי הביקורות, המלון מעולה.", c:"travel"},
      {e:"The data tells a different story.", h:"הנתונים מספרים סיפור אחר.", c:"work"},
      {e:"In fact, I was one of those students.", h:"למעשה, אני הייתי אחד מהתלמידים האלה.", c:"feel"},
      {e:"For example, last summer we ran a pilot in ten schools.", h:"למשל, בקיץ שעבר הרצנו פיילוט בעשרה בתי ספר.", c:"learn"}
    ]
  }
  ],
  traps: [
    {t:"prs", h:"דמיינו כיתה שבה כל ילד מרגיש שרואים אותו.", w:"Imagine that you are in a class that every child feels seen.", o:["Imagine a classroom where every child feels seen.","Imagine that you are in a class that every child feels seen.","Imagine a classroom where every child feel seen."],
     y:"Imagine + שם (a classroom) + where פותח תמונה חדה. where ולא that, כי מדובר במקום (שבה). Imagine that you are… נכון בדקדוק, אבל ארוך וחלש על במה. every child הוא יחיד, ולכן feels עם s. ב־where every child feel חסר ה־s: every נשמע כמו הרבה, אבל הפועל אחריו תמיד ביחיד."},
    {t:"prs", h:"הגיע הזמן לפעול.", w:"It's time that we will act.", o:["It's time to act.","It's time that we will act.","It's the time for acting."],
     y:"אחרי It's time בא to + פועל בבסיס: It's time to act. will לא בא כאן. אפשר גם It's time we acted (עם עבר), אבל זה מבנה מתקדם יותר. the time for acting נשמע כמו תרגום, ולא כמו קריאה לפעולה."},
    {t:"prs", h:"זה לא עניין של טכנולוגיה, אלא של אנשים.", w:"It's not technology, it's yes people.", o:["It's not about technology, it's about people.","It's not technology, it's yes people.","It's not about technology, but it's people about."],
     y:"״עניין של״ באנגלית: about. It's not about X, it's about Y: מבנה ניגוד קבוע, עם about בשני החלקים. yes הוא תרגום של ״כן״ העברי, ולא קיים כאן. והסדר בחלק השני זהה לחלק הראשון: it's about people. ב־it's people about המילה about נפלה לסוף, כמו בשאלה, וכאן זו לא שאלה."},
    {t:"prs", h:"מה אם לכל מורה היה עוזר?", w:"What if every teacher will have an assistant?", o:["What if every teacher had an assistant?","What if every teacher will have an assistant?","What if every teachers had an assistant?"],
     y:"What if + עבר (had): שאלה של דמיון, כמו בתנאי הדמיוני. will לא בא אחרי if. every בא עם יחיד: every teacher, ולא every teachers. אפשר גם What if every teacher has…? בהווה, כשזה אפשרות ממשית."},
    {t:"prs", h:"כמה מאיתנו ישבו בישיבה מיותרת?", w:"How much from us sat in a pointless meeting?", o:["How many of us have sat in a pointless meeting?","How much from us sat in a pointless meeting?","How many from us have sat in a pointless meeting?"],
     y:"״כמה מאיתנו״: How many of us, עם many (אנשים סופרים) ועם of. from הוא תרגום של ״מ־״ העברית. אומרים have sat, כי זה ניסיון בחיים עד עכשיו. זו שאלה רטורית: לא מחכים לתשובה."},
    {t:"prs", h:"זה פשוט, זה זול, וזה עובד.", w:"It's simple and it's cheap and it's work.", o:["It's simple, it's cheap, and it works.","It's simple and it's cheap and it's work.","It's simple, cheap, and it's working good."],
     y:"שלשה: שלושה חלקים בקצב אחיד, עם פסיקים ו־and רק לפני האחרון. it works עם s, כי it הוא אחד, ו־work כאן פועל. it's work פירושו ״זו עבודה״. working good שגוי: good מתאר דבר, ואת הפעולה מתארים עם well."},
    {t:"evd", h:"אחד מכל חמישה תלמידים מרגיש בודד.", w:"One from five students feel lonely.", o:["One in five students feels lonely.","One from five students feel lonely.","One of five student feels lonely."],
     y:"״אחד מכל חמישה״: one in five (או one out of five). from הוא תרגום מילולי של ״מ־״. מדברים על one (אחד), ולכן feels עם s. ו־students ברבים, כי מדובר בחמישה תלמידים. one of five מתאים לקבוצה מסוימת של חמישה."},
    {t:"evd", h:"מחקרים מראים שזה עובד.", w:"Researches show that it works.", o:["Research shows that it works.","Researches show that it works.","The researches are showing that it works."],
     y:"research היא מילה שלא סופרים, כמו information, ולכן אין לה s, והפועל ביחיד: Research shows. רוצים רבים? Studies show. הווה מתמשך (are showing) לא מתאים כאן: זו קביעה כללית."},
    {t:"evd", h:"שלושה מתוך ארבעה מורים השתמשו בזה.", w:"Three from four teachers used it.", o:["Three out of four teachers used it.","Three from four teachers used it.","Three of four teacher used it."],
     y:"״מתוך״ באנגלית: out of. three out of four teachers, עם teachers ברבים. from לא מתאים כאן. three of four teacher חסר את ה־s של הרבים, ונשמע כאילו מדובר בקבוצה של ארבעה בלבד."},
    {t:"evd", h:"לפי מחקר חדש, …", w:"According to the research of a new study, …", o:["According to a recent study, …","According to the research of a new study, …","According a recent study, …"],
     y:"According to + המקור, ישר: According to a recent study. the research of a new study כופל את המילה ומבולגן. to חובה אחרי According: According a study שגוי. recent מתאים יותר מ־new למחקר שהתפרסם לאחרונה."},
    {t:"evd", h:"למשל, דנה חסכה שעתיים בשבוע.", w:"Dana saved two hours a week, for example like.", o:["For example, Dana saved two hours a week.","Dana saved two hours a week, for example like.","For example like Dana saved two hours a week."],
     y:"For example (או For instance) בא בדרך כלל בתחילת המשפט, עם פסיק: For example, Dana… like מיותר: for example כבר אומר ״למשל״. אפשר גם Take Dana, for example, ואז משפט חדש עליה."},
    {t:"evd", h:"למעשה, חלקם משתמשים בזה כל יום.", w:"In the fact, some using it every day.", o:["In fact, some use it every day.","In the fact, some using it every day.","In fact, some are use it every day."],
     y:"In fact, בלי the: ביטוי קבוע שמחזק את מה שנאמר. some use, עם פועל בהווה פשוט, כי זה הרגל. some using חסר פועל, ו־are use מחבר be עם פועל בבסיס, וזה שגוי."}
  ],
  choose: [
    {t:"prs", s:"Imagine a classroom ___ every child feels seen.", o:["where","that","which in"], y:"התשובה: where. Imagine a classroom where… = דמיינו כיתה שבה. where מתאים למקום. that ו־which in לא מתאימים כאן."},
    {t:"prs", s:"It's time ___ act.", o:["to","that we will","for"], y:"התשובה: to. It's time to + פועל בבסיס. will לא בא כאן, ו־for לא בא לפני פועל. זו קריאה לפעולה קלאסית בסוף נאום."},
    {t:"prs", s:"It's not ___ technology, it's about people.", o:["about","on","of"], y:"התשובה: about. It's not about X, it's about Y = זה לא עניין של X, אלא של Y. on ו־of לא יוצרים את הניגוד הזה."},
    {t:"prs", s:"What if every teacher ___ an assistant?", o:["had","will have","have"], y:"התשובה: had. What if + עבר: שאלה של דמיון. will לא בא אחרי if, ו־have לא מתאים ל־every teacher, שהוא יחיד."},
    {t:"prs", s:"How many ___ us have sat in a pointless meeting?", o:["of","from","in"], y:"התשובה: of. How many of us = כמה מאיתנו. from ו־in לא מתאימים, גם אם בעברית ״מ־״. זו שאלה רטורית."},
    {t:"prs", s:"The question isn't whether we can, ___ whether we should.", o:["it's","but it","so"], y:"התשובה: it's. The question isn't X, it's Y: ניגוד ששם את המסר בסוף. but it חסר is, ו־so לא יוצר ניגוד."},
    {t:"prs", s:"Let's ___ schools that children love.", o:["build","to build","building"], y:"התשובה: build. אחרי Let's הפועל תמיד כמו במילון, ולכן to build ו־building שגויים. זו קריאה לפעולה, שמכניסה גם את הדובר וגם את הקהל."},
    {t:"evd", s:"One ___ five students feels lonely.", o:["in","from","of the"], y:"התשובה: in. one in five = אחד מכל חמישה. from הוא תרגום מילולי, ו־of the five מתאים רק לקבוצה מסוימת שכבר הוזכרה."},
    {t:"evd", s:"___ shows that short breaks help.", o:["Research","Researches","A research"], y:"התשובה: Research. research לא סופרים: בלי s ובלי a, והפועל ביחיד (shows). אפשר גם Studies show, ברבים. לכן Researches ברבים לא מתאים, גם כשיש הרבה מחקרים."},
    {t:"evd", s:"Three ___ of four teachers used it.", o:["out","from","in of"], y:"התשובה: out. three out of four = שלושה מתוך ארבעה. from לא מתאים, ו־in of לא קיים. אחרי out of בא רבים: teachers."},
    {t:"evd", s:"According ___ a recent study, sleep matters.", o:["to","by","from"], y:"התשובה: to. According to + מקור = לפי. by ו־from לא באים אחרי according, גם אם בעברית ״לפי״ או ״מ־״."},
    {t:"evd", s:"That's the ___ of a full school day every week.", o:["equivalent","equal","same like"], y:"התשובה: equivalent. That's the equivalent of… = זה שווה ערך ל…. equal הוא תיאור, ו־same like שגוי (the same as)."},
    {t:"evd", s:"___ fact, some use it every day.", o:["In","At","On the"], y:"התשובה: In. In fact = למעשה, ביטוי קבוע שמחזק. At fact ו־On the fact לא קיימים. לתיקון של מישהו: Actually."},
    {t:"evd", s:"To put this in ___, that's more than the population of Haifa.", o:["perspective","proportion of","a perspective"], y:"התשובה: perspective. To put this in perspective = כדי לשים את זה בפרופורציה. בלי a, ו־proportion of לא יוצר את הביטוי."}
  ],
  meaning: [
    {t:"prs", e:"What if every teacher had an assistant?", o:["מה אם לכל מורה היה עוזר? (שאלה של דמיון)","מה קרה כשלכל מורה היה עוזר?","לכל מורה היה עוזר"], y:"What if + עבר היא שאלה רטורית של דמיון: ״תחשבו איך זה היה נראה״. היא לא מדברת על משהו שקרה בעבר."},
    {t:"prs", e:"We've all been there.", o:["כולנו היינו במצב הזה","כולנו ביקרנו שם","כולנו נמצאים שם עכשיו"], y:"We've all been there הוא ״כולנו היינו במצב הזה״. ״שם״ הוא המצב, ולא מקום. ״כולנו ביקרנו שם״, במקום אמיתי, הוא We've all visited it. ״כולנו נמצאים שם עכשיו״ הוא We're all there now."},
    {t:"prs", e:"It's time we took this seriously.", o:["הגיע הזמן שניקח את זה ברצינות","לקחנו את זה ברצינות בזמן","זה הזמן שלקחנו"], y:"It's time + עבר = הגיע הזמן ש…, עם ביקורת קלה: היה צריך לעשות את זה כבר. took כאן לא מדבר על עבר. ״זה הזמן שלקחנו״ היה It's the time we took, עם the."},
    {t:"prs", e:"This isn't a cost. It's an investment.", o:["זו לא הוצאה, אלא השקעה","זה לא עולה כסף","זו השקעה יקרה"], y:"It's not X, it's Y מחליף נקודת מבט: נראה לך שזו הוצאה, ובעצם זו השקעה שתחזיר את עצמה. ״זה לא עולה כסף״ הוא It's free, והמשפט לא אומר את זה. ״השקעה יקרה״ הייתה an expensive investment."},
    {t:"evd", e:"One in five students feels lonely.", o:["אחד מכל חמישה תלמידים מרגיש בודד","חמישה תלמידים מרגישים בודדים","תלמיד אחד מרגיש בודד חמש פעמים"], y:"one in five = אחד מכל חמישה, כלומר 20 אחוז. זו דרך להציג אחוזים כך שהקהל ירגיש אותם, ולא רק ישמע אותם. ״חמש פעמים״ היה five times. כאן in פירושה ״מתוך״."},
    {t:"evd", e:"That's the equivalent of a full school day every week.", o:["זה שווה ערך ליום לימודים שלם בכל שבוע","זה יום לימודים שווה","כל שבוע יש יום לימודים"], y:"That's the equivalent of… הופך מספר מופשט (שעות) למשהו שאפשר לדמיין (יום לימודים שלם), וכך הקהל מרגיש אותו."},
    {t:"evd", e:"The numbers speak for themselves.", o:["המספרים ברורים, לא צריך להסביר","המספרים מדברים בקול","המספרים מדברים על עצמם"], y:"The numbers speak for themselves = המספרים מדברים בעד עצמם: הם כל כך ברורים, שאין צורך בהסבר נוסף."},
    {t:"evd", e:"In fact, some use it every day.", o:["למעשה, חלקם משתמשים בזה כל יום (ואפילו יותר מזה)","בעובדה, חלק משתמשים","חלק משתמשים בזה, אבל לא באמת"], y:"In fact מוסיף משהו חזק יותר: לא רק שמשתמשים, אלא כל יום. ״בעובדה״ הוא תרגום מילולי, ובעברית הוא אומר משהו אחר (״הנה ההוכחה״). ״אבל לא באמת״ היה but not really, ההפך: In fact מחזק ולא מבטל."}
  ],
  scene: {
    who: "Dr. Maya Ross · speech coach",
    intro: "ד״ר מאיה רוס, מאמנת נאומים, עובדת איתך על הפתיחה של ההרצאה שלך בכנס בלונדון. היא מבקשת ממך משפט אחד בכל פעם. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: Imagine a… where… פותח תמונה, What if… היא שאלה רטורית, not X, but Y שם את המסר בסוף, ו־one in five ו־That's the equivalent of… הופכים מספר למשהו שמרגישים.",
    q: [
      {e:"Don't start with 'Hello, my name is'. Give me a picture.", h:"פתח בתמונה: דמיינו כיתה שבה כל ילד מרגיש שרואים אותו.", m:"Imagine a classroom where every child feels seen."},
      {e:"Good. Now a question they'll answer in their heads.", h:"שאל: מה אם לכל מורה היה עוזר?", m:"What if every teacher had an assistant?"},
      {e:"They'll think it's about technology. Correct them.", h:"אמור בניגוד: זה לא עניין של טכנולוגיה, אלא של אנשים.", m:"It's not about technology, it's about people."},
      {e:"Now a number. Something real.", h:"הבא נתון: לפי מחקר שנעשה לאחרונה, אחד מכל חמישה תלמידים מרגיש בודד.", m:"According to a recent study, one in five students feels lonely."},
      {e:"Make the hours you save feel real.", h:"אמור שזה שווה ערך ליום לימודים שלם בכל שבוע.", m:"That's the equivalent of a full school day every week."},
      {e:"And the last line of the opening?", h:"קרא לפעולה: הגיע הזמן לפעול.", m:"It's time to act."}
    ]
  }
});
