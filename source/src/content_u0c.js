/* World 0, unit 3: my first sentence. Subject + verb + thing (I drink coffee, I live in Haifa, We like music), always with a subject and the verb as in the dictionary; describing with an adjective before the noun (a big house, a good friend) or after is (The house is big), and a / an. Pre-A1: very short, very clear. */
window.UNITS.push({
  id: "u0c", world: 0, order: 3,
  chapter: "עולם 0 · יסודות",
  title: "המשפט הראשון שלי",
  story: "עברת דירה, ונועה, השכנה מהדלת ממול, באה להגיד שלום. היא מדברת אנגלית לאט וברור. בסוף היחידה תדע לבנות משפט שלם וקצר: מי, מה עושה, ומה. ותדע לתאר דברים: בית קטן, חברה טובה, יום נעים.",
  goals: [
    "לבנות משפט: מי + פועל + מה (I drink coffee).",
    "לזכור שבאנגלית תמיד יש מי: I, you, we, they.",
    "לשים מקום וזמן בסוף: I work in Tel Aviv.",
    "לתאר: התיאור לפני השם (a big house).",
    "לתאר עם is: The house is big."
  ],
  coach: "World 0 (Pre-A1), unit 'My first sentence': the basic word order subject + verb + object (I drink coffee, We like music, They live in Haifa), the subject is never dropped (Hebrew 'שותה קפה' → I drink coffee), the verb after I / you / we / they stays in its dictionary form (no am / is before a verb), place and time at the end (I work in Tel Aviv, I run every day); adjectives before the noun (a big house, a good friend, a new phone) or after is / are (The house is big, The kids are happy), adjectives never take s (big houses), a before a consonant sound, an before a vowel sound (an old car). Use very simple English. Typical Hebrew-speaker errors: 'I am drink coffee', 'Drink coffee' without I, 'I in Tel Aviv work', 'a house big', 'bigs houses', 'The house big', 'a old car', 'I like very much music'.",
  ctx: window.FQ_CTX,
  mission: "w0",
  tools: [
  {
    id: "svo",
    name: "המשפט הראשון: I + פועל",
    tag: "I drink coffee. / We like music. / I work in Tel Aviv.",
    goal: "לבנות משפט שלם ופשוט: מי, מה עושה, ומה. תמיד באותו סדר.",
    train: [["I","subj","מי"],["drink","v","מה עושה"],["coffee.","rest","מה"]],
    hint: ["סדר קבוע: מי + פועל + מה (I drink coffee).","באנגלית תמיד יש מי: I, you, we, they. לא מתחילים בפועל.","אחרי I, you, we, they הפועל כמו במילון, בלי am ובלי שינוי.","מקום וזמן בסוף: I work in Tel Aviv. I run every day."],
    dis: ["am","is","the","to"],
    chunks: [
      {e:"I like …", h:"אני אוהב …"},
      {e:"I want …", h:"אני רוצה …"},
      {e:"I need …", h:"אני צריך …"},
      {e:"I have …", h:"יש לי …"},
      {e:"I live in …", h:"אני גר ב…"},
      {e:"I work in …", h:"אני עובד ב…"},
      {e:"We love …", h:"אנחנו אוהבים …"},
      {e:"I speak …", h:"אני מדבר …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "המשפט הכי בסיסי באנגלית בנוי משלושה חלקים: מי, מה עושה, ומה. I drink coffee: אני (מי), שותה (מה עושה), קפה (מה).",
        "אם תדע לבנות את המשפט הזה, אתה כבר יכול להגיד מאות דברים: I like music. I want water. I need help."
      ]},
      {h:"איך בונים", p:[
        "§מי: I, you, we, they",
        "§מה עושה: drink, like, want, need, live, work",
        "§מה: coffee, music, water, help",
        "I + like + music = I like music."
      ]},
      {h:"תמיד יש מי", p:[
        "בעברית אפשר להגיד ״שותה קפה״ או ״רוצה מים״, בלי ״אני״. באנגלית אי אפשר: חייבים I.",
        "I want water. ולא Want water."
      ]},
      {h:"הפועל כמו במילון", p:[
        "אחרי I, you, we ו־they, הפועל נשאר בדיוק כמו במילון: I drink, you drink, we drink, they drink.",
        "לא מוסיפים am או is לפני פועל: I drink, ולא I am drink."
      ]},
      {h:"מקום וזמן בסוף", p:[
        "I work in Tel Aviv. (מקום בסוף)",
        "I drink coffee every morning. (זמן בסוף)",
        "לא I in Tel Aviv work. הסדר נשאר: מי, פועל, מה, ואז איפה ומתי."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אני שותה״, ו״שותה״ נשמע כמו תיאור. לכן מתפתים להגיד I am drink. באנגלית drink הוא פועל, והוא מספיק לבד.",
        "וגם: בעברית אפשר לוותר על ״אני״. באנגלית המשפט בלי I נשמע כמו פקודה (Drink coffee! = תשתה קפה!)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I am drink coffee: הוא מבין, אבל זה נשמע שבור.",
        "I drink coffee: נשמע טבעי ונכון. משפט קצר ונכון עדיף על משפט ארוך ושבור."
      ]}
    ],
    bridges: [
      {h:"אני שותה קפה", e:"I drink coffee.", n:"בלי am"},
      {h:"אני גר בחיפה", e:"I live in Haifa.", n:"מקום בסוף"},
      {h:"אנחנו אוהבים מוזיקה", e:"We like music.", n:"We + פועל"},
      {h:"אני רוצה מים", e:"I want water.", n:"תמיד I"},
      {h:"אני עובד בתל אביב", e:"I work in Tel Aviv.", n:"מקום בסוף"},
      {h:"הם מדברים עברית", e:"They speak Hebrew.", n:"They + פועל"}
    ],
    pairs: [
      {a:["I am drink coffee.","(שגוי)"], b:["I drink coffee.","אני שותה קפה."], w:"drink הוא פועל. הוא לא צריך am."},
      {a:["Want water.","תרצה מים. (נשמע כמו פקודה)"], b:["I want water.","אני רוצה מים."], w:"באנגלית תמיד אומרים מי: I."},
      {a:["I in Tel Aviv work.","(סדר שגוי)"], b:["I work in Tel Aviv.","אני עובד בתל אביב."], w:"קודם מי ומה עושה, ואז איפה."},
      {a:["I like very much music.","(סדר שגוי)"], b:["I like music very much.","אני מאוד אוהב מוזיקה."], w:"very much בא בסוף המשפט, ולא באמצע."}
    ],
    examples: [
      {e:"I drink coffee.", h:"אני שותה קפה.", c:"food"},
      {e:"I live in Haifa.", h:"אני גר בחיפה.", c:"home"},
      {e:"We like music.", h:"אנחנו אוהבים מוזיקה.", c:"fun"},
      {e:"I want water.", h:"אני רוצה מים.", c:"food"},
      {e:"I work in Tel Aviv.", h:"אני עובד בתל אביב.", c:"work"},
      {e:"They speak Hebrew.", h:"הם מדברים עברית.", c:"learn"},
      {e:"I need help.", h:"אני צריך עזרה.", c:"daily"},
      {e:"I have a car.", h:"יש לי מכונית.", c:"daily"},
      {e:"You speak English.", h:"אתה מדבר אנגלית.", c:"learn"},
      {e:"We love pizza.", h:"אנחנו אוהבים פיצה.", c:"food"},
      {e:"I read books.", h:"אני קורא ספרים.", c:"fun"},
      {e:"They play football.", h:"הם משחקים כדורגל.", c:"fun"},
      {e:"I like my job.", h:"אני אוהב את העבודה שלי.", c:"work"},
      {e:"We have two kids.", h:"יש לנו שני ילדים.", c:"home"},
      {e:"I eat breakfast every morning.", h:"אני אוכל ארוחת בוקר כל בוקר.", c:"food"},
      {e:"You know my brother.", h:"אתה מכיר את אח שלי.", c:"friends"},
      {e:"I want a ticket, please.", h:"אני רוצה כרטיס, בבקשה.", c:"travel"},
      {e:"We need a taxi.", h:"אנחנו צריכים מונית.", c:"travel"},
      {e:"I love my family.", h:"אני אוהב את המשפחה שלי.", c:"home"},
      {e:"They live near the sea.", h:"הם גרים ליד הים.", c:"home"},
      {e:"I use a computer at work.", h:"אני משתמש במחשב בעבודה.", c:"tech"},
      {e:"I like tea with milk.", h:"אני אוהב תה עם חלב.", c:"food"},
      {e:"We work together.", h:"אנחנו עובדים ביחד.", c:"work"},
      {e:"I learn English.", h:"אני לומד אנגלית.", c:"learn"},
      {e:"I run every day.", h:"אני רץ כל יום.", c:"daily"},
      {e:"They have a dog.", h:"יש להם כלב.", c:"home"},
      {e:"I feel good.", h:"אני מרגיש טוב.", c:"feel"},
      {e:"I miss you.", h:"אני מתגעגע אליך.", c:"feel"},
      {e:"We watch movies on Friday.", h:"אנחנו רואים סרטים ביום שישי.", c:"fun"},
      {e:"I call my mom every day.", h:"אני מתקשר לאמא שלי כל יום.", c:"home"},
      {e:"You have a nice phone.", h:"יש לך טלפון יפה.", c:"tech"},
      {e:"I go to work by bus.", h:"אני נוסע לעבודה באוטובוס.", c:"travel"}
    ]
  },
  {
    id: "adjn",
    name: "לתאר: a big house",
    tag: "a big house / a good friend / The house is big.",
    goal: "לתאר דברים ואנשים: התיאור בא לפני השם, או אחרי is.",
    train: [["I have","rest","יש לי"],["a","rest","אחד"],["big","adv","תיאור"],["house.","rest","שם"]],
    hint: ["התיאור בא לפני השם: a big house (בעברית הפוך: בית גדול).","או אחרי is: The house is big.","התיאור לא משתנה: a big house, two big houses (בלי s בתיאור).","a לפני צליל של עיצור (a big car), an לפני צליל של תנועה (an old car)."],
    dis: ["is","bigs","the","very"],
    chunks: [
      {e:"a big house", h:"בית גדול"},
      {e:"a good friend", h:"חבר טוב"},
      {e:"a nice day", h:"יום נעים"},
      {e:"an old car", h:"מכונית ישנה"},
      {e:"a new phone", h:"טלפון חדש"},
      {e:"It's big.", h:"זה גדול."},
      {e:"The food is good.", h:"האוכל טוב."},
      {e:"I'm happy.", h:"אני שמח."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "תיאור (big, small, good, new) אומר איך משהו נראה או איך הוא. באנגלית יש לו שני מקומות: לפני השם, או אחרי is.",
        "a big house = בית גדול. The house is big = הבית גדול."
      ]},
      {h:"לפני השם", p:[
        "§a / an",
        "§התיאור: big, good, new, old",
        "§השם: house, friend, phone, car",
        "a + big + house = a big house. בעברית הסדר הפוך: ״בית גדול״."
      ]},
      {h:"אחרי is", p:[
        "The house is big. The food is good. My phone is new.",
        "עם רבים: are. The kids are happy. The rooms are small.",
        "בלי is המשפט חסר: The house big לא נכון."
      ]},
      {h:"התיאור לא משתנה", p:[
        "a big house, two big houses. ה־s הולך לשם (houses), ולא לתיאור.",
        "a good friend, good friends. לא goods friends."
      ]},
      {h:"a או an", p:[
        "a לפני מילה שמתחילה בצליל של עיצור: a big car, a new phone.",
        "an לפני מילה שמתחילה בצליל של תנועה (a, e, i, o, u): an old car, an easy test.",
        "מה שקובע זה המילה שבאה מיד אחרי: a car, אבל an old car."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית התיאור בא אחרי השם (״בית גדול״), ולכן יוצא a house big. באנגלית הוא בא לפני.",
        "וגם: בעברית ״הבית גדול״ בלי ״הוא״ או ״זה״, ולכן יוצא The house big. באנגלית צריך is."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I have a house big: מבינים, אבל זה נשמע מוזר.",
        "I have a big house: נשמע טבעי, כמו דובר אנגלית."
      ]}
    ],
    bridges: [
      {h:"יש לי בית גדול", e:"I have a big house.", n:"התיאור לפני השם"},
      {h:"הבית גדול", e:"The house is big.", n:"התיאור אחרי is"},
      {h:"יש לי מכונית ישנה", e:"I have an old car.", n:"an לפני old"},
      {h:"היא חברה טובה", e:"She is a good friend.", n:"a good friend"},
      {h:"האוכל טוב", e:"The food is good.", n:"is + תיאור"},
      {h:"הילדים שמחים", e:"The kids are happy.", n:"are עם רבים"}
    ],
    pairs: [
      {a:["I have a house big.","(סדר שגוי)"], b:["I have a big house.","יש לי בית גדול."], w:"באנגלית התיאור בא לפני השם."},
      {a:["The house big.","(חסר is)"], b:["The house is big.","הבית גדול."], w:"צריך is בין השם לתיאור."},
      {a:["two bigs houses","(שגוי)"], b:["two big houses","שני בתים גדולים"], w:"התיאור לא מקבל s. רק השם."},
      {a:["a old car","(שגוי)"], b:["an old car","מכונית ישנה"], w:"לפני צליל של תנועה (old) אומרים an."}
    ],
    examples: [
      {e:"I have a big house.", h:"יש לי בית גדול.", c:"home"},
      {e:"The house is big.", h:"הבית גדול.", c:"home"},
      {e:"I have an old car.", h:"יש לי מכונית ישנה.", c:"travel"},
      {e:"She is a good friend.", h:"היא חברה טובה.", c:"friends"},
      {e:"The food is good.", h:"האוכל טוב.", c:"food"},
      {e:"The kids are happy.", h:"הילדים שמחים.", c:"home"},
      {e:"It's a nice day.", h:"זה יום נעים.", c:"daily"},
      {e:"I have a new phone.", h:"יש לי טלפון חדש.", c:"tech"},
      {e:"My phone is new.", h:"הטלפון שלי חדש.", c:"tech"},
      {e:"This is a small room.", h:"זה חדר קטן.", c:"travel"},
      {e:"The coffee is hot.", h:"הקפה חם.", c:"food"},
      {e:"He is a great teacher.", h:"הוא מורה מעולה.", c:"learn"},
      {e:"I'm tired.", h:"אני עייף.", c:"feel"},
      {e:"It's a beautiful city.", h:"זו עיר יפה.", c:"travel"},
      {e:"We have a small apartment.", h:"יש לנו דירה קטנה.", c:"home"},
      {e:"The test is easy.", h:"המבחן קל.", c:"learn"},
      {e:"It's an easy question.", h:"זו שאלה קלה.", c:"learn"},
      {e:"I want a cold drink.", h:"אני רוצה משקה קר.", c:"food"},
      {e:"The movie is long.", h:"הסרט ארוך.", c:"fun"},
      {e:"She has a red car.", h:"יש לה מכונית אדומה.", c:"daily"},
      {e:"I'm happy today.", h:"אני שמח היום.", c:"feel"},
      {e:"It's a good idea.", h:"זה רעיון טוב.", c:"work"},
      {e:"The office is quiet.", h:"המשרד שקט.", c:"work"},
      {e:"They have two big dogs.", h:"יש להם שני כלבים גדולים.", c:"home"},
      {e:"This is an interesting book.", h:"זה ספר מעניין.", c:"learn"},
      {e:"The weather is nice.", h:"מזג האוויר נעים.", c:"daily"},
      {e:"I have a busy day.", h:"יש לי יום עמוס.", c:"work"},
      {e:"My laptop is slow.", h:"המחשב הנייד שלי איטי.", c:"tech"},
      {e:"We need a bigger table.", h:"אנחנו צריכים שולחן גדול יותר.", c:"home"},
      {e:"He is a nice guy.", h:"הוא בחור נחמד.", c:"friends"},
      {e:"The beach is beautiful.", h:"החוף יפה.", c:"fun"},
      {e:"I'm hungry.", h:"אני רעב.", c:"food"}
    ]
  }
  ],
  traps: [
    {t:"svo", h:"אני שותה קפה.", w:"I am drink coffee.", o:["I drink coffee.","I am drink coffee.","I drinking coffee."],
     y:"drink הוא פועל, והוא מספיק לבד: I drink coffee. בעברית ״אני שותה״, ו״שותה״ נשמע כמו תיאור, ולכן מוסיפים am. אבל באנגלית am לא בא לפני פועל כמו drink. גם I drinking שגוי: חסר בו משהו."},
    {t:"svo", h:"אני רוצה מים.", w:"Want water.", o:["I want water.","Want water.","Is want water."],
     y:"באנגלית תמיד יש מי: I want water. בעברית אפשר ״רוצה מים״ בלי ״אני״, אבל באנגלית Want water! נשמע כמו פקודה: ״תרצה מים!״. ו־Is want לא קיים: is לא בא לפני פועל."},
    {t:"svo", h:"אני עובד בתל אביב.", w:"I in Tel Aviv work.", o:["I work in Tel Aviv.","I in Tel Aviv work.","In Tel Aviv I am work."],
     y:"הסדר באנגלית קבוע: מי (I), מה עושה (work), ואז איפה (in Tel Aviv). המקום בא בסוף, ולא באמצע. am לפני work שגוי, כי work הוא פועל. אפשר In Tel Aviv, I work, אבל זה פחות טבעי."},
    {t:"svo", h:"אנחנו אוהבים מוזיקה.", w:"We likes music.", o:["We like music.","We likes music.","We are like music."],
     y:"אחרי we הפועל כמו במילון: like, בלי s. ה־s מגיע רק עם he, she, it (תלמד את זה בעולם 1). are like שגוי: are לא בא לפני פועל. we like, you like, they like: אותה צורה."},
    {t:"svo", h:"אני מאוד אוהב מוזיקה.", w:"I very like music.", o:["I like music very much.","I very like music.","I like very much music."],
     y:"״מאוד אוהב״ באנגלית: I like music very much, עם very much בסוף המשפט. very לבד לא בא לפני like. ו־very much לא נכנס בין like לבין music. בעברית ״מאוד״ באמצע, ובאנגלית בסוף."},
    {t:"svo", h:"יש לי מכונית.", w:"There is to me a car.", o:["I have a car.","There is to me a car.","To me is a car."],
     y:"״יש לי״ באנגלית: I have. There is to me הוא תרגום מילולי של ״יש לי״, ולא קיים באנגלית. גם To me is שגוי. I have a car: מי (I), יש (have), מה (a car). אותו סדר כמו כל משפט."},
    {t:"adjn", h:"יש לי בית גדול.", w:"I have a house big.", o:["I have a big house.","I have a house big.","I have big a house."],
     y:"באנגלית התיאור (big) בא לפני השם (house): a big house. בעברית הסדר הפוך (״בית גדול״), ולכן יוצא a house big. ו־a בא לפני התיאור: a big house, ולא big a house."},
    {t:"adjn", h:"הבית גדול.", w:"The house big.", o:["The house is big.","The house big.","The house it big."],
     y:"בין השם לתיאור צריך is: The house is big. בעברית ״הבית גדול״ בלי מילה באמצע, ולכן יוצא The house big. it לא מחליף את is: The house it big שגוי. is הוא ״הוא / זה״ של המשפט."},
    {t:"adjn", h:"שני בתים גדולים.", w:"two bigs houses", o:["two big houses","two bigs houses","two big house"],
     y:"התיאור באנגלית לא משתנה: big, גם כשיש הרבה. רק השם מקבל s: houses. בעברית ״גדולים״ משתנה ברבים, ולכן מתפתים להוסיף s ל־big. two big house שגוי: אחרי two צריך רבים."},
    {t:"adjn", h:"מכונית ישנה.", w:"a old car", o:["an old car","a old car","an car old"],
     y:"לפני מילה שמתחילה בצליל של תנועה (o, a, e, i, u) אומרים an: an old car. מה שקובע זה המילה שמיד אחרי: a car, אבל an old car. והתיאור לפני השם: an old car, ולא an car old."},
    {t:"adjn", h:"הילדים שמחים.", w:"The kids is happy.", o:["The kids are happy.","The kids is happy.","The kids happy."],
     y:"עם רבים (the kids) משתמשים ב־are, ולא ב־is: The kids are happy. is רק עם אחד (The kid is happy). ובלי are בכלל (The kids happy) המשפט חסר, כמו The house big."},
    {t:"adjn", h:"אני רעב.", w:"I hungry.", o:["I'm hungry.","I hungry.","I have hungry."],
     y:"עם תיאור (hungry) צריך am: I'm hungry (I am hungry). בעברית ״אני רעב״ בלי מילה באמצע, ולכן יוצא I hungry. I have hungry הוא תרגום של ״יש לי רעב״, ולא קיים. כך גם I'm tired, I'm happy."}
  ],
  choose: [
    {t:"svo", s:"I ___ coffee.", o:["drink","am drink","drinks"], y:"התשובה: drink. אחרי I הפועל כמו במילון. am לא בא לפני פועל, ו־drinks עם s הוא רק ל־he, she, it."},
    {t:"svo", s:"___ want water.", o:["I","(בלי מילה)","Is"], y:"התשובה: I. באנגלית תמיד יש מי. בלי I המשפט נשמע כמו פקודה, ו־Is לא בא לפני want. I want, I need, I like."},
    {t:"svo", s:"I work ___ Tel Aviv.", o:["in","at the","on"], y:"התשובה: in. בעיר: in (in Tel Aviv, in Haifa). at the ו־on לא מתאימים לפני שם של עיר. המקום בא בסוף המשפט, כמו תמיד."},
    {t:"svo", s:"We ___ music.", o:["like","likes","are like"], y:"התשובה: like. אחרי we הפועל כמו במילון, בלי s. are like שגוי, כי are לא בא לפני פועל. we like, you like, they like."},
    {t:"svo", s:"I like music very ___.", o:["much","many","lot"], y:"התשובה: much. very much = מאוד, בסוף המשפט. many בא לפני דברים שסופרים, ו־very lot לא קיים."},
    {t:"svo", s:"I ___ a car.", o:["have","has","am"], y:"התשובה: have. ״יש לי״ = I have. has הוא רק ל־he, she, it, ו־I am a car פירושו ״אני מכונית״."},
    {t:"svo", s:"They ___ Hebrew.", o:["speak","speaks","are speak"], y:"התשובה: speak. אחרי they הפועל כמו במילון, בלי s. are speak שגוי, כי are לא בא לפני פועל. they speak, we speak."},
    {t:"adjn", s:"I have a ___ house.", o:["big","bigs","house big"], y:"התשובה: big. התיאור בא לפני השם, ולא משתנה. bigs שגוי, ו־house big הופך את הסדר. בעברית: ״בית גדול״."},
    {t:"adjn", s:"The house ___ big.", o:["is","(בלי מילה)","it"], y:"התשובה: is. בין השם לתיאור צריך is. בלי is המשפט חסר, ו־it לא מחליף את is. is הוא ״הוא / זה״ של המשפט."},
    {t:"adjn", s:"I have ___ old car.", o:["an","a","the an"], y:"התשובה: an. לפני צליל של תנועה (old) אומרים an. a בא לפני צליל של עיצור, כמו a car. מה שקובע זה המילה שמיד אחרי."},
    {t:"adjn", s:"The kids ___ happy.", o:["are","is","am"], y:"התשובה: are. עם רבים (the kids) משתמשים ב־are. is הוא לאחד, ו־am הוא רק עם I. The kid is happy, The kids are happy."},
    {t:"adjn", s:"two big ___", o:["houses","house","houses big"], y:"התשובה: houses. ה־s של הרבים הולך לשם, ולא לתיאור. house בלי s לא מתאים אחרי two. big נשאר big."},
    {t:"adjn", s:"I'm ___.", o:["hungry","hunger","have hungry"], y:"התשובה: hungry. I'm + תיאור: I'm hungry = אני רעב. hunger הוא שם (רעב, הרגשה), ו־have hungry שגוי."},
    {t:"adjn", s:"It's a ___ day.", o:["nice","nicely","nices"], y:"התשובה: nice. a nice day = יום נעים: התיאור לפני השם. nicely הוא תואר פועל, ו־nices שגוי. Have a nice day!"}
  ],
  meaning: [
    {t:"svo", e:"I drink coffee.", o:["אני שותה קפה","תשתה קפה!","הקפה שלי"], y:"I drink coffee = אני שותה קפה. I הוא ״אני״, drink הוא ״שותה״, coffee הוא ״קפה״. זה הסדר הבסיסי באנגלית."},
    {t:"svo", e:"We like music.", o:["אנחנו אוהבים מוזיקה","אנחנו כמו מוזיקה","אנחנו מוזיקאים"], y:"like כאן פועל: אוהבים. we = אנחנו. like יכול להיות גם ״כמו״, אבל כאן הוא בא אחרי we, ולכן הוא פועל."},
    {t:"svo", e:"I need help.", o:["אני צריך עזרה","אני עוזר","תעזור לי עכשיו!"], y:"I need help = אני צריך עזרה. need = צריך. זה משפט שימושי מאוד, ואפשר לשים אחרי need כל דבר: I need water."},
    {t:"svo", e:"They live near the sea.", o:["הם גרים ליד הים","הם חיים בתוך הים","הם אוהבים את הים"], y:"live = גרים, ו־near = ליד. They live near the sea = הם גרים ליד הים. המקום (near the sea) בא בסוף המשפט."},
    {t:"adjn", e:"I have a big house.", o:["יש לי בית גדול","הבית שלי קטן","אני בבית גדול"], y:"a big house = בית גדול. באנגלית big בא לפני house, ובעברית ״גדול״ בא אחרי ״בית״. I have = יש לי."},
    {t:"adjn", e:"The food is good.", o:["האוכל טוב","האוכל הטוב","תאכל טוב"], y:"The food is good = האוכל טוב: משפט שלם עם is. ״האוכל הטוב״ (בלי משפט) הוא the good food. is עושה ממנו משפט."},
    {t:"adjn", e:"I'm tired.", o:["אני עייף","אני מעייף","אני עייפות"], y:"I'm tired = I am tired = אני עייף. am מחבר בין I לבין התיאור. זה משפט שאומרים כל יום, כמו I'm hungry."},
    {t:"adjn", e:"It's an easy question.", o:["זו שאלה קלה","זו שאלה קשה","זה קל לשאול"], y:"an easy question = שאלה קלה. an בא לפני easy, כי easy מתחיל בצליל של תנועה. easy = קל. ״קשה״ הוא difficult, או hard."}
  ],
  scene: {
    who: "Noa · your new neighbor",
    intro: "עברת דירה, ונועה, השכנה מהדלת ממול, באה להגיד שלום. היא מדברת לאט וברור. ענה כמו שאתה יכול עכשיו, גם במילה אחת. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: כל משפט בנוי מאותו סדר: מי (I), מה עושה (live, like, work, have), ומה. ותיאור בא לפני השם: a small apartment, an old car.",
    q: [
      {e:"Hi! I'm Noa. I live next door.", h:"אמור: אני גר פה.", m:"I live here."},
      {e:"Nice to meet you! Do you like coffee?", h:"אמור שאתה אוהב קפה.", m:"I like coffee."},
      {e:"Me too! Where do you work?", h:"אמור שאתה עובד בתל אביב.", m:"I work in Tel Aviv."},
      {e:"Cool. Is your apartment big?", h:"אמור שיש לך דירה קטנה.", m:"I have a small apartment."},
      {e:"Do you have a car?", h:"אמור שיש לך מכונית ישנה.", m:"I have an old car."},
      {e:"Well, welcome! Have a nice day!", h:"אחל לה גם יום נעים.", m:"Thank you! Have a nice day!"}
    ]
  }
});
