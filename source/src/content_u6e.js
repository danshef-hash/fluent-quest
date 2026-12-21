/* World 6, unit 5: the keynote. Openings (Good morning, everyone. Thank you for having me. It's a pleasure to be here. Let me start with a question. Raise your hand if… By the end of this talk, you'll… Here's what I'll cover. Can everyone hear me at the back?); closings (So, what does this all mean? To wrap up, … If you remember one thing from today, let it be this: … Let me leave you with… My challenge to you is… Thank you so much for listening. I'm happy to take a few questions. We're almost out of time. I'll be around after the talk.). */
window.UNITS.push({
  id: "u6e", world: 6, order: 5,
  chapter: "עולם 6 · הבמה",
  title: "הרצאה",
  story: "הרגע הגדול: אתה עולה לבמה המרכזית של הכנס. גב׳ פאטל, המנחה, מציגה אותך, ונותנת לך סימנים מהצד: כמה זמן נשאר, ומתי לסיים. בסוף היחידה תדע לפתוח הרצאה כך שכל האולם מקשיב מהמשפט הראשון, ולסיים כך שהם זוכרים אותך גם בדרך הביתה.",
  goals: [
    "לפתוח בביטחון: Good morning, everyone. Thank you for having me.",
    "לתפוס את הקהל: Raise your hand if… Let me start with a question.",
    "לתת מפה: By the end of this talk, you'll… Here's what I'll cover.",
    "לסכם במשפט אחד: If you remember one thing from today, let it be this: …",
    "לסיים ולהזמין: My challenge to you is… I'm happy to take a few questions."
  ],
  coach: "World 6 (C2+), unit 'The keynote': openings — greeting and thanks (Good morning, everyone. Thank you for having me. It's a pleasure to be here.), hooks (Let me start with a question. Raise your hand if… Show of hands: …, I'd like to start with a story.), roadmap (By the end of this talk, you'll… Here's what I'll cover today. I'm going to share three ideas. Let's dive in.), housekeeping (Can everyone hear me at the back? Feel free to interrupt.); closings — transition to the end (So, what does this all mean? To wrap up, … We're almost out of time, so…), the one message (If you remember one thing from today, let it be this: …), final image or challenge (Let me leave you with… My challenge to you is… Imagine if…), thanks and Q&A (Thank you so much for listening. I'm happy to take a few questions. I'll be around after the talk. You can find the slides at…). Typical Hebrew-speaker errors: opening with 'Hello, my name is… and I will talk about…', 'Thank you that you came', 'I'm happy to be here today with you all' repeated, 'In the end of my lecture you will know', 'Who that agrees, raise hand', 'That's it' as a closing, 'Questions?' alone, 'I will be here after if you want'.",
  ctx: window.FQ_CTX,
  mission: "w6",
  tools: [
  {
    id: "open",
    name: "לפתוח הרצאה: Thank you for having me",
    tag: "Thank you for having me. / Raise your hand if… / By the end of this talk, you'll…",
    goal: "לפתוח הרצאה כך שכל האולם מקשיב: תודה קצרה, משהו שתופס, ומפה של מה שיבוא.",
    train: [["Raise","v","הרימו"],["your hand","rest","את היד"],["if","q","אם"],["you've ever","have","אי פעם"],["forgotten a password.","rest","השאר"]],
    hint: ["תודה קצרה: Good morning, everyone. Thank you for having me.","תופסים: Let me start with a question. / Raise your hand if… / I'd like to start with a story.","מפה: By the end of this talk, you'll… / Here's what I'll cover. / I'm going to share three ideas.","יוצאים לדרך: Let's dive in. / So, let's get started."],
    dis: ["that","will","who","to"],
    chunks: [
      {e:"Thank you for having me.", h:"תודה שהזמנתם אותי."},
      {e:"It's a pleasure to be here.", h:"זה תענוג להיות כאן."},
      {e:"Let me start with a question.", h:"אתחיל בשאלה."},
      {e:"Raise your hand if …", h:"הרימו יד אם …"},
      {e:"By the end of this talk, you'll …", h:"בסוף ההרצאה הזאת, אתם …"},
      {e:"Here's what I'll cover today.", h:"הנה מה שאדבר עליו היום."},
      {e:"Let's dive in.", h:"בואו נצלול פנימה."},
      {e:"Can everyone hear me at the back?", h:"שומעים אותי שם מאחור?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "שלושים השניות הראשונות של הרצאה קובעות אם הקהל ייתן לך את שאר הזמן. פתיחה טובה עושה שלושה דברים: מודה בקצרה, תופסת את תשומת הלב, ונותנת מפה.",
        "Hello, my name is… and today I will talk about… היא הפתיחה הכי נפוצה, והכי חלשה. הקהל כבר יודע איך קוראים לך: זה כתוב בתוכנייה."
      ]},
      {h:"תודה קצרה", p:[
        "Good morning, everyone. Thank you for having me. It's a pleasure to be here (בוקר טוב לכולם. תודה שהזמנתם אותי. תענוג להיות כאן).",
        "אם מישהי הציגה אותך: Thank you, Ms. Patel, for that kind introduction (תודה, גברת פאטל, על ההצגה החמה).",
        "משפט או שניים של תודה מספיקים. אחר כך עוברים ישר לעניין, כל עוד כולם מקשיבים."
      ]},
      {h:"לתפוס את הקהל", p:[
        "Let me start with a question (אתחיל בשאלה). I'd like to start with a story (הייתי רוצה להתחיל בסיפור).",
        "Raise your hand if you've ever forgotten a password (הרימו יד אם שכחתם פעם סיסמה). אחרי if בא you've ever, כי שואלים על ניסיון בחיים, בלי זמן.",
        "Show of hands: who here is a teacher? (הרימו ידיים: מי כאן מורה?) Show of hands הוא ביטוי קבוע להצבעה בהרמת ידיים."
      ]},
      {h:"מפה", p:[
        "By the end of this talk, you'll know three ways to save an hour a day (עד סוף ההרצאה תכירו שלוש דרכים לחסוך שעה ביום). הקהל שומע מיד מה יוצא לו מזה.",
        "Here's what I'll cover today: first…, then…, and finally… (על זה אדבר היום: קודם…, אחר כך…, ולבסוף…).",
        "I'm going to share three ideas with you (אשתף אתכם בשלושה רעיונות). Let's dive in (בואו נצלול פנימה, כלומר נתחיל)."
      ]},
      {h:"סידורים קטנים", p:[
        "Can everyone hear me at the back? (שומעים אותי מאחור?) Is the microphone working? (המיקרופון עובד?)",
        "Feel free to interrupt me with questions (אתם מוזמנים לעצור אותי בשאלות). I'll take questions at the end (אענה על שאלות בסוף).",
        "אומרים את זה מהר, בחיוך, ולא מתנצלים יותר מדי על תקלות."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״תודה שבאתם״ יוצא Thank you that you came. אחרי Thank you באים for ופועל עם ing: Thank you for coming. כשאתה האורח, אומרים Thank you for having me (תודה שהזמנתם אותי).",
        "״בסוף ההרצאה תדעו…״ יוצא In the end of my lecture you will know. אומרים By the end of this talk, you'll know…: by הוא ״עד״, והרצאה מהסוג הזה היא talk."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Hello, my name is Daniel and I will talk about AI (שלום, שמי דניאל ואדבר על בינה מלאכותית): הקהל בודק את הטלפון.",
        "Raise your hand if you've ever sat in a class and understood nothing. Keep it up… Now look around. That's what I want to talk about today (הרימו יד אם ישבתם פעם בשיעור ולא הבנתם כלום. תשאירו אותה למעלה… עכשיו תסתכלו סביב. על זה אני רוצה לדבר היום): כל האולם מסתכל עליך."
      ]}
    ],
    bridges: [
      {h:"תודה שהזמנתם אותי", e:"Thank you for having me.", n:"having כאן הוא ״לארח״. אחרי for הפועל מקבל ing. מתאים לאורח, לא למי שמארגן."},
      {h:"הרימו יד אם שכחתם פעם סיסמה", e:"Raise your hand if you've ever forgotten a password.", n:"if you've ever שואל על כל החיים, ולכן forgotten, הצורה השלישית. hand ביחיד: כל אחד מרים יד אחת."},
      {h:"בסוף ההרצאה תדעו שלוש דרכים לחסוך שעה ביום", e:"By the end of this talk, you'll know three ways to save an hour a day.", n:"״עד סוף ההרצאה״. הקהל יודע מה ירוויח, ולכן נשאר. you'll know ולא you know."},
      {h:"אתחיל בשאלה", e:"Let me start with a question.", n:"Let me start with הוא ״תנו לי להתחיל ב…״. start בלי to, כי הוא בא אחרי let."},
      {h:"הנה מה שאדבר עליו היום", e:"Here's what I'll cover today.", n:"cover כאן הוא ״לעבור על נושאים״, ולא ״לכסות״. Here's what I'll, בסדר רגיל, כי זו לא שאלה."},
      {h:"בואו נצלול פנימה", e:"Let's dive in.", n:"״בואו נצלול פנימה״: די להקדמות. מתאים לטון קליל, פחות לטקס רשמי."}
    ],
    pairs: [
      {a:["Hello, my name is Daniel and I will talk about AI.","שלום, קוראים לי דניאל ואדבר על AI. (חלש)"], b:["Raise your hand if you've ever felt lost in a class.","הרימו יד אם הרגשתם פעם אבודים בשיעור. (תופס)"], w:"הראשון הוא פתיחה שכולם כבר שמעו, והקהל עוד לא הקשיב. השני גורם לאנשים לפעול (להרים יד) ולהיזכר ברגע משלהם, כבר מהשנייה הראשונה. את השם שלך אפשר לומר אחר כך, כשכבר מקשיבים."},
      {a:["Thank you that you came.","(שגוי)"], b:["Thank you for coming.","תודה שבאתם."], w:"אחרי Thank you for בא פועל עם ing: Thank you for coming. ״תודה שבאתם״ עם that הוא תרגום מעברית, והוא שגוי. וכשאתה האורח ומודים למארחים, אומרים Thank you for having me, ״תודה שהזמנתם אותי״."},
      {a:["In the end of my lecture you will know…","(שגוי)"], b:["By the end of this talk, you'll know…","עד סוף ההרצאה, תדעו…"], w:"By the end of פירושו ״עד הסוף של״: בזמן שנסיים, כבר תדעו. In the end פירושו ״בסופו של דבר״, וזה משהו אחר. talk היא הרצאה קצרה בכנס, ו־lecture היא הרצאה באוניברסיטה."},
      {a:["Who that agrees, raise hand.","(שגוי)"], b:["Raise your hand if you agree.","הרימו יד אם אתם מסכימים."], w:"Raise your hand if הוא המבנה הקבוע, ״הרימו יד אם…״. חייבים לומר your: באנגלית תמיד אומרים של מי היד. ו״מי ש…״ לא מתורגם כאן ל־who that, אלא פשוט ל־if you."}
    ],
    examples: [
      {e:"Thank you for having me.", h:"תודה שהזמנתם אותי.", c:"work"},
      {e:"Raise your hand if you've ever forgotten a password.", h:"הרימו יד אם שכחתם פעם סיסמה.", c:"tech"},
      {e:"By the end of this talk, you'll know three ways to save an hour a day.", h:"בסוף ההרצאה, תדעו שלוש דרכים לחסוך שעה ביום.", c:"work"},
      {e:"Let me start with a question.", h:"אתחיל בשאלה.", c:"learn"},
      {e:"Here's what I'll cover today.", h:"הנה מה שאדבר עליו היום.", c:"work"},
      {e:"Let's dive in.", h:"בואו נצלול פנימה.", c:"work"},
      {e:"Good morning, everyone. It's a pleasure to be here.", h:"בוקר טוב לכולם. זה תענוג להיות כאן.", c:"work"},
      {e:"Can everyone hear me at the back?", h:"שומעים אותי שם מאחור?", c:"learn"},
      {e:"I'd like to start with a story.", h:"אני רוצה להתחיל בסיפור.", c:"feel"},
      {e:"Show of hands: who here is a teacher?", h:"הצבעה: מי כאן מורה?", c:"learn"},
      {e:"Thank you, Ms. Patel, for that kind introduction.", h:"תודה, גב׳ פאטל, על ההצגה החמה.", c:"work"},
      {e:"I'm going to share three ideas with you.", h:"אני הולך לשתף אתכם בשלושה רעיונות.", c:"work"},
      {e:"Feel free to interrupt me with questions.", h:"אתם מוזמנים לעצור אותי עם שאלות.", c:"learn"},
      {e:"I'll take questions at the end.", h:"אענה על שאלות בסוף.", c:"work"},
      {e:"How many of you came here by train this morning?", h:"כמה מכם הגיעו לכאן ברכבת הבוקר?", c:"travel"},
      {e:"Before we begin, let me tell you who I am.", h:"לפני שנתחיל, תנו לי לספר לכם מי אני.", c:"work"},
      {e:"Raise your hand if you had breakfast today.", h:"הרימו יד אם אכלתם ארוחת בוקר היום.", c:"food"},
      {e:"Keep your hand up if you're still hungry.", h:"תשאירו את היד למעלה אם אתם עדיין רעבים.", c:"food"},
      {e:"Twenty years ago, I was sitting where you are now.", h:"לפני עשרים שנה ישבתי בדיוק איפה שאתם יושבים עכשיו.", c:"feel"},
      {e:"So, let's get started.", h:"אז בואו נתחיל.", c:"work"},
      {e:"I promise to keep it short.", h:"אני מבטיח לקצר.", c:"fun"},
      {e:"My talk has three parts.", h:"להרצאה שלי יש שלושה חלקים.", c:"work"},
      {e:"First, I'll tell you about the problem.", h:"קודם, אספר לכם על הבעיה.", c:"work"},
      {e:"Is the microphone working? Great.", h:"המיקרופון עובד? מעולה.", c:"tech"},
      {e:"Look at the person next to you. Say hi.", h:"תסתכלו על מי שיושב לידכם. תגידו שלום.", c:"friends"},
      {e:"What would you do if your phone disappeared for a week?", h:"מה הייתם עושים אם הטלפון שלכם היה נעלם לשבוע?", c:"tech"},
      {e:"Think about your favorite teacher for a moment.", h:"תחשבו לרגע על המורה האהוב עליכם.", c:"learn"},
      {e:"I'm a teacher, a father, and a very bad cook.", h:"אני מורה, אבא, ומבשל גרוע מאוד.", c:"home"},
      {e:"It's great to see so many familiar faces.", h:"כיף לראות כל כך הרבה פנים מוכרות.", c:"friends"},
      {e:"The slides will be online after the talk.", h:"השקפים יעלו לאינטרנט אחרי ההרצאה.", c:"tech"},
      {e:"Let me tell you why I'm here today.", h:"תנו לי לספר לכם למה אני כאן היום.", c:"work"},
      {e:"This trip to London is my first time on a stage this big.", h:"הנסיעה הזאת ללונדון היא הפעם הראשונה שלי על במה כל כך גדולה.", c:"travel"}
    ]
  },
  {
    id: "clos",
    name: "לסיים הרצאה: If you remember one thing…",
    tag: "To wrap up, … / If you remember one thing from today, … / My challenge to you is… / Thank you for listening.",
    goal: "לסיים הרצאה כך שהקהל זוכר את המסר: סימן שמגיעים לסוף, משפט אחד שנשאר, קריאה לפעולה, ותודה.",
    train: [["If you remember","rest","אם תזכרו"],["one thing","rest","דבר אחד"],["from today,","time","מהיום"],["let it be","v","שזה יהיה"],["this.","rest","זה"]],
    hint: ["מסמנים שמגיעים לסוף: So, what does this all mean? / To wrap up, …","מסר אחד: If you remember one thing from today, let it be this: …","קריאה לפעולה: My challenge to you is… / Let me leave you with…","תודה ושאלות: Thank you so much for listening. I'm happy to take a few questions."],
    dis: ["that's","it","finish","will"],
    chunks: [
      {e:"So, what does this all mean?", h:"אז מה כל זה אומר?"},
      {e:"To wrap up, …", h:"לסיכום, …"},
      {e:"If you remember one thing from today, let it be this: …", h:"אם תזכרו דבר אחד מהיום, שזה יהיה: …"},
      {e:"Let me leave you with …", h:"אשאיר אתכם עם …"},
      {e:"My challenge to you is …", h:"האתגר שלי אליכם הוא …"},
      {e:"Thank you so much for listening.", h:"תודה רבה שהקשבתם."},
      {e:"I'm happy to take a few questions.", h:"אשמח לענות על כמה שאלות."},
      {e:"I'll be around after the talk.", h:"אהיה פה אחרי ההרצאה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "הקהל זוכר בעיקר את ההתחלה ואת הסוף. סיום טוב לא אומר רק ״זהו, תודה״. הוא מסמן שמגיעים לסוף, חוזר על מסר אחד, משאיר את הקהל עם משהו לעשות, ומודה.",
        "That's it. Questions? הוא הסיום הכי נפוץ, והכי מבוזבז."
      ]},
      {h:"לסמן את הסוף", p:[
        "So, what does this all mean? (אז מה כל זה אומר?) To wrap up, … (לסיכום…). Let me bring this together (בואו נחבר את הכול).",
        "We're almost out of time, so let me finish with one thought (הזמן שלנו כמעט נגמר, אז אסיים במחשבה אחת).",
        "כשהקהל שומע את זה, הוא מתעורר: הוא יודע שעכשיו בא החלק החשוב."
      ]},
      {h:"מסר אחד", p:[
        "If you remember one thing from today, let it be this: every child deserves to be seen (אם תזכרו דבר אחד מהיום, שיהיה זה: לכל ילד מגיע שיראו אותו).",
        "let it be this הוא ״שיהיה זה הדבר הזה״. אחריו באה הפסקה קצרה, ואז משפט אחד קצר. אם המשפט ארוך, הקהל לא יזכור אותו.",
        "המסר הזה צריך להיות זהה למסר מהפתיחה, אבל עכשיו הקהל מבין אותו לעומק."
      ]},
      {h:"קריאה לפעולה ותמונה אחרונה", p:[
        "My challenge to you is simple: try it for one week (האתגר שלי אליכם פשוט: נסו את זה שבוע אחד). בקשה קטנה וברורה עדיפה על ״תחשבו על זה״.",
        "Let me leave you with a question: what would your classroom look like if…? (אשאיר אתכם עם שאלה: איך הייתה נראית הכיתה שלכם אם…?)",
        "Imagine if every school did this. That's the future I want to build, with you (דמיינו שכל בית ספר היה עושה את זה. זה העתיד שאני רוצה לבנות, ביחד איתכם)."
      ]},
      {h:"תודה ושאלות", p:[
        "Thank you so much for listening (תודה רבה שהקשבתם). אחרי התודה עוצרים ומחכים. לא ממשיכים לדבר לתוך מחיאות הכפיים.",
        "I'm happy to take a few questions (אשמח לענות על כמה שאלות). I'll be around after the talk if you'd like to chat (אהיה כאן אחרי ההרצאה אם תרצו לדבר).",
        "You can find the slides at… (אפשר למצוא את המצגת ב…). Feel free to connect with me on LinkedIn (אתם מוזמנים להתחבר איתי בלינקדאין)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״זהו, תודה רבה״ הוא סיום מקובל לגמרי. באנגלית, על במה, That's it נשמע כאילו נגמר לך החומר, ולא כאילו הגעת לשיא.",
        "״אני אהיה פה אחרי, אם אתם רוצים״ יוצא I will be here after if you want. אחרי after צריך לומר אחרי מה: I'll be around after the talk if you'd like to chat."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "So… that's it. Any questions? (אז… זהו. שאלות?): הקהל לא בטוח אם למחוא כפיים.",
        "ההפך: נואם שאומר את המסר שלו במשפט אחד קצר, מוסיף Thank you, ועוצר. שקט של שנייה, ואחריו מחיאות כפיים."
      ]}
    ],
    bridges: [
      {h:"לסיכום, הבעיה אמיתית, והפתרון בידיים שלנו", e:"To wrap up, the problem is real, and the solution is in our hands.", n:"wrap up הוא ״לסיים, לסגור״, כמו לעטוף חבילה. אחריו פסיק, ואז המסר במשפט אחד."},
      {h:"אם תזכרו דבר אחד מהיום, שזה יהיה הדבר הזה", e:"If you remember one thing from today, let it be this.", n:"בוחרים דבר אחד בלבד. let it be this, ואז עוצרים שנייה לפני שאומרים מהו."},
      {h:"האתגר שלי אליכם הוא פשוט", e:"My challenge to you is simple.", n:"My challenge to you הוא ״האתגר שאני מפנה אליכם״. קריאה לפעולה: משהו קטן שהקהל יכול לעשות מחר."},
      {h:"תודה רבה שהקשבתם", e:"Thank you so much for listening.", n:"so much חזק יותר מ־very much. אחרי for בא listening עם ing."},
      {h:"אשמח לענות על כמה שאלות", e:"I'm happy to take a few questions.", n:"take questions הוא ״לענות על שאלות״. a few אומר שהזמן מוגבל."},
      {h:"אני אהיה פה אחרי ההרצאה", e:"I'll be around after the talk.", n:"be around הוא ״להיות בסביבה״. הזמנה עדינה לגשת ולדבר."}
    ],
    pairs: [
      {a:["That's it. Questions?","זהו. שאלות? (חלש)"], b:["If you remember one thing from today, let it be this: every child matters. Thank you.","אם תזכרו דבר אחד מהיום: כל ילד חשוב. תודה. (חזק)"], w:"That's it אומר רק ״נגמר״, והקהל לא יודע אם למחוא כפיים. השני משאיר משפט אחד שאנשים ייקחו איתם, ו־Thank you בסוף מסמן שזה הרגע. let it be this פירושו ״שזה יהיה הדבר הזה״."},
      {a:["I will be here after if you want.","(תרגום מילולי)"], b:["I'll be around after the talk if you'd like to chat.","אהיה פה אחרי ההרצאה, אם תרצו לדבר."], w:"be around = להיות בסביבה. if you'd like נשמע מנומס יותר מ־if you want."},
      {a:["In conclusion, I said that…","לסיכום, אמרתי ש… (יבש)"], b:["So, what does this all mean?","אז מה כל זה אומר? (מעורר)"], w:"הראשון מודיע שחוזרים על מה שכבר נאמר, ואנשים מפסיקים להקשיב. השני שואל שאלה שלא מחכה לתשובה, ״אז מה כל זה אומר?״, ומעיר את הקהל בדיוק לפני המסר האחרון."},
      {a:["Thank you for your listening.","(שגוי)"], b:["Thank you so much for listening.","תודה רבה שהקשבתם."], w:"אחרי Thank you for בא פועל עם ing: for listening, for coming. העברית אומרת ״תודה על ההקשבה שלכם״, ולכן נוטים להוסיף your, אבל באנגלית זה נשמע לא טבעי."}
    ],
    examples: [
      {e:"To wrap up, the problem is real, and the solution is in our hands.", h:"לסיכום, הבעיה אמיתית, והפתרון בידיים שלנו.", c:"work"},
      {e:"If you remember one thing from today, let it be this.", h:"אם תזכרו דבר אחד מהיום, שזה יהיה הדבר הזה.", c:"learn"},
      {e:"My challenge to you is simple.", h:"האתגר שלי אליכם פשוט.", c:"work"},
      {e:"Thank you so much for listening.", h:"תודה רבה שהקשבתם.", c:"work"},
      {e:"I'm happy to take a few questions.", h:"אשמח לענות על כמה שאלות.", c:"work"},
      {e:"I'll be around after the talk.", h:"אני אהיה פה אחרי ההרצאה.", c:"friends"},
      {e:"So, what does this all mean?", h:"אז מה כל זה אומר?", c:"learn"},
      {e:"Let me leave you with a question.", h:"אשאיר אתכם עם שאלה.", c:"feel"},
      {e:"We're almost out of time, so let me finish with one thought.", h:"כמעט נגמר לנו הזמן, אז אסיים במחשבה אחת.", c:"work"},
      {e:"Try it for one week, and tell me what happens.", h:"נסו את זה שבוע אחד, וספרו לי מה קרה.", c:"daily"},
      {e:"You can find the slides on my website.", h:"אפשר למצוא את השקפים באתר שלי.", c:"tech"},
      {e:"Every child deserves to be seen. Thank you.", h:"כל ילד ראוי שיראו אותו. תודה.", c:"learn"},
      {e:"Let me bring this together.", h:"תנו לי לחבר את הכול.", c:"work"},
      {e:"Next time you cook dinner, think about who taught you.", h:"בפעם הבאה שתבשלו ארוחת ערב, תחשבו על מי שלימד אתכם.", c:"food"},
      {e:"Imagine if every school did this.", h:"דמיינו שכל בית ספר היה עושה את זה.", c:"learn"},
      {e:"That's the future I want to build, with you.", h:"זה העתיד שאני רוצה לבנות, איתכם.", c:"feel"},
      {e:"Feel free to connect with me on LinkedIn.", h:"אתם מוזמנים להתחבר אליי בלינקדאין.", c:"tech"},
      {e:"I'd love to hear your stories.", h:"אשמח לשמוע את הסיפורים שלכם.", c:"friends"},
      {e:"Go home tonight and ask your kids one question.", h:"לכו הביתה הערב ושאלו את הילדים שלכם שאלה אחת.", c:"home"},
      {e:"We started with a question. Let's end with an answer.", h:"התחלנו בשאלה. בואו נסיים בתשובה.", c:"learn"},
      {e:"Let's make it happen.", h:"בואו נגשים את זה.", c:"work"},
      {e:"If there's time, I'll take one more question.", h:"אם יש זמן, אענה על עוד שאלה אחת.", c:"work"},
      {e:"Thank you for having me, and enjoy the rest of the conference.", h:"תודה שהזמנתם אותי, ותיהנו משאר הכנס.", c:"travel"},
      {e:"The next step is yours.", h:"הצעד הבא הוא שלכם.", c:"feel"},
      {e:"It's been an honor to speak to you today.", h:"היה לי לכבוד לדבר אליכם היום.", c:"work"},
      {e:"In short: start small, start today.", h:"בקיצור: תתחילו בקטן, תתחילו היום.", c:"daily"},
      {e:"Before I go, one last thing.", h:"לפני שאני הולך, דבר אחרון.", c:"friends"},
      {e:"See you at the coffee break.", h:"נתראה בהפסקת הקפה.", c:"food"},
      {e:"So, the question I'd like to leave you with is this: why not?", h:"אז השאלה שאני רוצה להשאיר אתכם איתה היא: למה לא?", c:"feel"},
      {e:"That's all from me. Thank you!", h:"זה הכול ממני. תודה!", c:"fun"},
      {e:"Remember the girl from my story? She's a teacher now.", h:"זוכרים את הילדה מהסיפור שלי? היא מורה עכשיו.", c:"learn"},
      {e:"I'll leave the last slide up, with my email.", h:"אשאיר את השקף האחרון על המסך, עם המייל שלי.", c:"tech"}
    ]
  }
  ],
  traps: [
    {t:"open", h:"תודה שהזמנתם אותי (בפתיחת הרצאה).", w:"Thank you that you invited me.", o:["Thank you for having me.","Thank you that you invited me.","Thanks for invite me."],
     y:"״תודה ש…״ באנגלית: Thank you for + ing. כשאתה האורח: Thank you for having me, ביטוי קבוע. Thank you that… הוא תרגום מילולי. for invite שגוי: אחרי for בא ing (for inviting)."},
    {t:"open", h:"הרימו יד אם שכחתם פעם סיסמה.", w:"Who that forgot a password, raise hand.", o:["Raise your hand if you've ever forgotten a password.","Who that forgot a password, raise hand.","Raise the hand who forgot ever a password."],
     y:"המבנה הקבוע: Raise your hand if… ואחרי if בא you've ever, כי שואלים על ניסיון בחיים. Who that הוא תרגום של ״מי ש…״, ולא קיים. raise hand חסר your, ו־ever בא לפני הפועל: you've ever forgotten."},
    {t:"open", h:"בסוף ההרצאה תדעו שלוש דרכים…", w:"In the end of my lecture you will know three ways…", o:["By the end of this talk, you'll know three ways…","In the end of my lecture you will know three ways…","At the finish of this talk, you know three ways…"],
     y:"״עד סוף ההרצאה״: By the end of this talk. In the end of לא קיים: in the end (בלי of) פירושו ״בסוף, בסופו של דבר״. talk טבעי יותר מ־lecture בכנס. At the finish לא קיים, ו־you know חסר will."},
    {t:"open", h:"תנו לי להתחיל בשאלה (פתיחה חזקה, במקום ״שלום, קוראים לי…״).", w:"Hello, my name is Daniel and I will talk about AI.", o:["Let me start with a question.","Hello, my name is Daniel and I will talk about AI.","Hello, I am Daniel and this is my talk about AI."],
     y:"שתי הפתיחות האחרות נכונות בדקדוק, אבל הן הכי חלשות: הקהל כבר יודע מי אתה ועל מה תדבר. Let me start with a question תופס את הקהל מהשנייה הראשונה. את השם אפשר לתת אחר כך, בקצרה. ככל שהפתיחה קצרה ומסקרנת יותר, כך הקהל מקשיב יותר לפרטים שיבואו אחריה."},
    {t:"open", h:"שומעים אותי שם מאחור?", w:"You hear me there in the back?", o:["Can everyone hear me at the back?","You hear me there in the back?","Are you hearing me in the behind?"],
     y:"שאלה צריכה קרון: Can everyone hear me…? בלי קרון (You hear me?) זה נשמע לא מנומס. hear הוא פועל של קליטה, ולכן לא בא בדרך כלל עם ing. ״מאחור״ באולם: at the back, ולא in the behind."},
    {t:"open", h:"אני הולך לשתף אתכם בשלושה רעיונות.", w:"I'm going to share you three ideas.", o:["I'm going to share three ideas with you.","I'm going to share you three ideas.","I go to share three ideas with you."],
     y:"באנגלית הדבר (three ideas) בא בדרך כלל לפני with you: share three ideas with you. בלי with המשפט share you three ideas שגוי. I go to share אומר שאתה הולך פיזית לשתף. לתוכנית: I'm going to."},
    {t:"clos", h:"תודה רבה שהקשבתם. אשמח לענות על כמה שאלות. (סיום הרצאה)", w:"That's it. Questions?", o:["Thank you so much for listening. I'm happy to take a few questions.","That's it. Questions?","Finish. Who has questions?"],
     y:"That's it. Questions? נשמע על במה כאילו נגמר לך החומר, והקהל לא יודע אם למחוא כפיים. תודה ברורה, ואחריה I'm happy to take a few questions, מסמנים סוף והזמנה. Finish לבדו הוא פקודה (״תסיימו!״), ולא סיום."},
    {t:"clos", h:"תודה שהקשבתם.", w:"Thank you for your listening.", o:["Thank you so much for listening.","Thank you for your listening.","Thank you that you listened."],
     y:"Thank you for + ing, בלי your: Thank you for listening. your listening נשמע כמו תרגום. Thank you that you listened הוא תרגום מילולי של ״תודה שהקשבתם״. so much מחזק בצורה טבעית."},
    {t:"clos", h:"אם תזכרו דבר אחד מהיום, שזה יהיה הדבר הזה:", w:"If you will remember one thing from today, it will be this:", o:["If you remember one thing from today, let it be this:","If you will remember one thing from today, it will be this:","If you remember one thing from today, let it will be this:"],
     y:"אחרי if בא הווה, בלי will: If you remember. let it be this = ״שזה יהיה הדבר הזה״, ביטוי קבוע. it will be this הופך את זה לתחזית. let it will be שגוי: אחרי let בא פועל בבסיס."},
    {t:"clos", h:"אני אהיה פה אחרי ההרצאה, אם תרצו לדבר.", w:"I'll be around after the talk if you'd like chat.", o:["I'll be around after the talk if you'd like to chat.","I'll be around after the talk if you'd like chat.","I am here after the lecture if you want talk."],
     y:"be around = להיות בסביבה, זמין. אחרי you'd like בא to: if you'd like to chat, וזה מנומס יותר מ־if you want. גם ב־want talk חסר to, ו־I am here הוא הווה, ולא עתיד."},
    {t:"clos", h:"לסיכום, …", w:"For summary, …", o:["To wrap up, …","For summary, …","In summarize, …"],
     y:"״לסיכום״ בהרצאה: To wrap up, … (או To sum up, In conclusion). For summary הוא תרגום מילולי. summarize הוא פועל, ולכן In summarize שגוי. To wrap up נשמע טבעי וחם יותר מ־In conclusion."},
    {t:"clos", h:"האתגר שלי אליכם הוא פשוט.", w:"My challenge for you it is simple.", o:["My challenge to you is simple.","My challenge for you it is simple.","My challenge to you is easy simple."],
     y:"My challenge to you, עם to: האתגר שאני מפנה אליכם. it מיותר, כי My challenge כבר פותח את המשפט. easy simple מכפיל תיאורים. אחרי המשפט הזה בא האתגר עצמו, בקצרה: try it for one week."}
  ],
  choose: [
    {t:"open", s:"Thank you for ___ me.", o:["having","have","to have"], y:"התשובה: having. Thank you for + ing. Thank you for having me = תודה שהזמנתם אותי. have ו־to have לא באים אחרי for."},
    {t:"open", s:"Raise your hand ___ you've ever forgotten a password.", o:["if","who","that"], y:"התשובה: if. Raise your hand if… = הרימו יד אם…. who ו־that לא מתחברים כאן, גם אם בעברית ״מי ש…״."},
    {t:"open", s:"By the ___ of this talk, you'll know three ways to save time.", o:["end","finish","last"], y:"התשובה: end. By the end of = עד סוף. finish ו־last לא יוצרים את הביטוי הזה. talk טבעי יותר מ־lecture בכנס."},
    {t:"open", s:"Let me start ___ a question.", o:["with","by","from"], y:"התשובה: with. start with = להתחיל ב…. start by בא לפני ing (start by asking), ו־from לא מתאים כאן."},
    {t:"open", s:"Here's what I'll ___ today.", o:["cover","talk","say about"], y:"התשובה: cover. cover = לעבור על נושאים. talk צריך about, ו־say about לא טבעי כאן. מפה כזאת עוזרת לקהל לעקוב."},
    {t:"open", s:"Can everyone hear me ___ the back?", o:["at","to","on"], y:"התשובה: at. at the back = מאחור, באולם. to אומר תנועה לעבר משהו, ו־on the back פירושו על הגב. (באמריקאית אומרים גם in the back.)"},
    {t:"open", s:"Let's ___ in.", o:["dive","diving","to dive"], y:"התשובה: dive. Let's + פועל בבסיס. Let's dive in = בואו נצלול פנימה, נתחיל. diving ו־to dive לא באים אחרי Let's."},
    {t:"clos", s:"To ___ up, the problem is real.", o:["wrap","end","close"], y:"התשובה: wrap. To wrap up = לסיכום. end up פירושו ״להגיע בסוף ל…״, ו־close up פירושו ״לסגור את המקום״. אף אחד מהם לא פותח סיכום. אפשר גם To sum up."},
    {t:"clos", s:"If you remember one thing from today, ___ it be this.", o:["let","make","will"], y:"התשובה: let. let it be this = שזה יהיה הדבר הזה. make it be לא טבעי, ו־will it be הופך את זה לשאלה."},
    {t:"clos", s:"Thank you so much for ___.", o:["listening","your listening","listen"], y:"התשובה: listening. Thank you for + ing, בלי your. listen בבסיס לא בא אחרי for. so much מחזק."},
    {t:"clos", s:"I'm happy to ___ a few questions.", o:["take","answer to","receive"], y:"התשובה: take. take questions = לענות על שאלות מהקהל. answer to מיותר (answer questions), ו־receive לא טבעי."},
    {t:"clos", s:"I'll be ___ after the talk.", o:["around","among","round of"], y:"התשובה: around. be around = להיות בסביבה, זמין. among הוא ״בין״ (אנשים), ו־round of לא יוצר את הביטוי. זו הזמנה לשיחה."},
    {t:"clos", s:"My challenge ___ you is simple.", o:["to","at","on"], y:"התשובה: to. My challenge to you = האתגר שלי אליכם. at ו־on לא מתאימים כאן. (גם My challenge for you נכון.) אחריו בא האתגר עצמו, בקצרה."},
    {t:"clos", s:"We're almost out ___ time.", o:["of","from","with"], y:"התשובה: of. out of time = נגמר הזמן. from ו־with לא מתאימים, גם אם בעברית ״מ־״. זה סימן שמגיעים לסוף."}
  ],
  meaning: [
    {t:"open", e:"Thank you for having me.", o:["תודה שהזמנתם אותי","תודה שיש לכם אותי","תודה שאני שלכם"], y:"Thank you for having me = תודה שהזמנתם אותי, כשאתה האורח. have כאן פירושו לארח, ולא ״יש לי״. ״תודה שאני שלכם״ הוא תרגום מילולי של have בתור ״יש״, והוא לא קיים באנגלית במשמעות הזאת."},
    {t:"open", e:"Show of hands: who here is a teacher?", o:["הצבעה בהרמת ידיים: מי פה מורה?","תראו את הידיים שלכם","מי מראה למורה?"], y:"show of hands = הצבעה בהרמת ידיים. זו דרך לתפוס את הקהל ולגרום לו לפעול כבר בפתיחה, לפני שאמרת מילה על עצמך. ״מי מראה למורה?״ היה Who shows the teacher? כאן show הוא שם, ״הצגה״ של ידיים."},
    {t:"open", e:"Let's dive in.", o:["בואו נתחיל, נצלול לעניין","בואו נקפוץ לבריכה","בואו נשחה"], y:"dive in = לצלול פנימה: להתחיל בעניין עצמו, בלי עוד הקדמות. אין כאן מים אמיתיים. אחרי זה באה הנקודה הראשונה. במשמעות הפיזית אומרים dive into the pool, עם המקום."},
    {t:"open", e:"Feel free to interrupt me with questions.", o:["אתם מוזמנים לעצור אותי עם שאלות","אל תפריעו לי","שאלות רק בסוף"], y:"Feel free to הוא ״אתם מוזמנים ל…״, ו־interrupt הוא ״לעצור באמצע״. ביחד זו הזמנה: אל תחכו לסוף. ״אל תפריעו לי״ הוא Please don't interrupt me. ״שאלות רק בסוף״ הוא Please keep your questions until the end."},
    {t:"clos", e:"To wrap up, the problem is real.", o:["לסיכום, הבעיה אמיתית","לעטוף את הבעיה","הבעיה עטופה"], y:"To wrap up = לסיכום, לסגור. wrap פירושו לעטוף, אבל בביטוי הזה הוא אומר לסיים, כמו לעטוף מתנה בסוף. ״עטופה״ היה The problem is wrapped, בלי To ובלי up."},
    {t:"clos", e:"If you remember one thing from today, let it be this.", o:["אם תזכרו דבר אחד מהיום, שזה יהיה הדבר הזה","תזכרו הכול מהיום","תנו לי לזכור דבר אחד"], y:"let it be this = שזה יהיה הדבר הזה. הדובר בוחר מסר אחד, ומבקש מהקהל לקחת אותו הביתה, גם אם ישכח את כל השאר. ״תזכרו הכול״ הוא Remember everything. ״תנו לי לזכור״ הוא Let me remember."},
    {t:"clos", e:"I'll be around after the talk.", o:["אהיה פה בסביבה אחרי ההרצאה","אסתובב סביב ההרצאה","אחזור אחרי ההרצאה"], y:"be around = להיות בסביבה, זמין לשיחה. זו הזמנה לקהל לגשת אליך אחרי ההרצאה, ולשאול או להכיר. ״אחזור״ הוא I'll be back, ו־back ו־around קל לבלבל."},
    {t:"clos", e:"We're almost out of time.", o:["כמעט נגמר לנו הזמן","אנחנו כמעט מחוץ לזמן","אנחנו מאחרים"], y:"out of time = נגמר הזמן. almost = כמעט. זה סימן לקהל שמגיעים לסוף, ושעכשיו בא החלק החשוב: המסר. ״אנחנו מאחרים״ הוא We're running late."}
  ],
  scene: {
    who: "Ms. Patel · conference host",
    intro: "גב׳ פאטל, המנחה, מציגה אותך על הבמה המרכזית, ונותנת לך סימנים מהצד. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: Thank you for having me ו־Raise your hand if… פותחים בביטחון, By the end of this talk נותן מפה, ו־If you remember one thing… ו־I'm happy to take a few questions סוגרים כמו נואם מקצועי.",
    q: [
      {e:"Please welcome our next speaker! The stage is yours.", h:"פתח: בוקר טוב לכולם, ותודה שהזמנתם אותי.", m:"Good morning, everyone. Thank you for having me."},
      {e:"(The audience is quiet, waiting.)", h:"תפוס את הקהל: הרימו יד אם הרגשתם פעם אבודים בשיעור.", m:"Raise your hand if you've ever felt lost in a class."},
      {e:"(Many hands go up.)", h:"תן מפה: בסוף ההרצאה, תדעו שלוש דרכים לעזור לכל תלמיד.", m:"By the end of this talk, you'll know three ways to help every student."},
      {e:"(Ms. Patel shows you a sign: 5 minutes left.)", h:"סמן שמגיעים לסוף: כמעט נגמר לנו הזמן.", m:"We're almost out of time, so let me finish with one thought."},
      {e:"(The room is listening.)", h:"מסר אחד: אם תזכרו דבר אחד, שזה יהיה: כל ילד ראוי שיראו אותו.", m:"If you remember one thing from today, let it be this: every child deserves to be seen."},
      {e:"(Applause.) Do you have time for questions?", h:"הודה, ואמור שאתה שמח לענות על כמה שאלות.", m:"Thank you so much. I'm happy to take a few questions."}
    ]
  }
});
