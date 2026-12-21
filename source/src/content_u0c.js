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
      {e:"I like …", h:"אני אוהב …", n:"אחרי like אפשר לשים כל דבר: I like coffee. I like my job."},
      {e:"I want …", h:"אני רוצה …", n:"נכון, אבל ישיר. כשמבקשים ממישהו, מנומס יותר לומר I'd like…, ותלמד את זה בהמשך."},
      {e:"I need …", h:"אני צריך …", n:"need חזק יותר מ־want: לא רק רוצה, אלא חייב את זה. I need help."},
      {e:"I have …", h:"יש לי …", n:"״יש לי״ הוא פועל אחד באנגלית: have. I have a car."},
      {e:"I live in …", h:"אני גר ב…", n:"in לפני עיר או מדינה: I live in Haifa. I live in Israel."},
      {e:"I work in …", h:"אני עובד ב…", n:"in לפני עיר. לפני שם של מקום עבודה אומרים בדרך כלל at: I work at a school."},
      {e:"We love …", h:"אנחנו אוהבים …", n:"love חזק יותר מ־like: ממש אוהבים, מתים על זה."},
      {e:"I speak …", h:"אני מדבר …", n:"שמות של שפות נכתבים באות גדולה: I speak Hebrew. I speak English."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "המשפט הכי בסיסי באנגלית בנוי משלושה חלקים, תמיד באותו סדר: מי (האדם שעושה), מה עושה (הפועל), ומה (הדבר). בדוגמה I drink coffee יש I (אני), drink (שותה) ו־coffee (קפה).",
        "אם תדע לבנות את המשפט הזה, אתה כבר יכול להגיד מאות דברים: I like music. I want water. I need help."
      ]},
      {h:"איך בונים", p:[
        "§מי: I, you, we, they",
        "§מה עושה: drink, like, want, need, live, work",
        "§מה: coffee, music, water, help",
        "עכשיו מחברים, משמאל לימין: I + like + music נותן I like music. אפשר להחליף כל חלק לבד: We like music. We need water. We need help. כל החלפה היא משפט חדש."
      ]},
      {h:"תמיד יש מי", p:[
        "בעברית אפשר להגיד ״שותה קפה״ או ״רוצה מים״, בלי ״אני״. באנגלית אי אפשר: חייבים I.",
        "לכן ״רוצה מים״ הוא I want water, ולא Want water. גם כשברור שמדובר בך, ה־I נשאר."
      ]},
      {h:"הפועל כמו במילון", p:[
        "אחרי I, you, we ו־they, הפועל נשאר בדיוק כמו במילון: I drink, you drink, we drink, they drink.",
        "לא מוסיפים am, is או are לפני פועל: I drink, ולא I am drink. המילים האלה באות כשאין פועל אחר במשפט, למשל I am tired (אני עייף).",
        "עם he, she ו־it הפועל מקבל s בסוף (She drinks). זה השינוי היחיד, ותלמד אותו בעולם 1. בינתיים עובדים עם I, you, we, they."
      ]},
      {h:"מקום וזמן בסוף", p:[
        "המקום בא בסוף: I work in Tel Aviv (אני עובד בתל אביב).",
        "גם הזמן בא בסוף: I drink coffee every morning (אני שותה קפה כל בוקר). אם יש גם מקום וגם זמן, המקום קודם: I work in Tel Aviv every day.",
        "הסדר תמיד נשאר: מי, פועל, מה, ורק אז איפה ומתי. לכן I in Tel Aviv work שגוי: המקום נכנס באמצע, לפני הפועל.",
        "כשרוצים להדגיש את הזמן, הוא יכול גם לפתוח את המשפט: Every morning I drink coffee (כל בוקר אני שותה קפה). אחריו הסדר הרגיל ממשיך: מי, פועל, מה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אני שותה״ נשמע כמו ״אני עייף״: ״אני״ ועוד מילה אחת. לכן הראש בונה את שניהם אותו דבר, ויוצא I am drink. באנגלית אלה שני מבנים: drink הוא פועל, והוא מספיק לבד. tired הוא תיאור, והוא צריך am.",
        "בעברית אפשר לוותר על ״אני״. באנגלית המשפט בלי I נשמע כמו פקודה (Drink coffee! = תשתה קפה!)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I every morning drink coffee: השומע יבין, אבל יצטרך לסדר את המשפט מחדש בראש. אומרים I drink coffee every morning.",
        "I drink coffee: נשמע טבעי ונכון. משפט קצר ונכון עדיף על משפט ארוך ושבור."
      ]}
    ],
    bridges: [
      {h:"אני שותה קפה", e:"I drink coffee.", n:"drink הוא כבר הפועל של המשפט, ולכן לא מוסיפים לפניו am."},
      {h:"אני גר בחיפה", e:"I live in Haifa.", n:"קודם מי ומה עושה (I live), והמקום בא בסוף, עם in לפני שם של עיר."},
      {h:"אנחנו אוהבים מוזיקה", e:"We like music.", n:"אחרי We הפועל נשאר כמו במילון: like, בלי s ובלי are."},
      {h:"אני רוצה מים", e:"I want water.", n:"בעברית אפשר לומר רק ״רוצה מים״. באנגלית חייבים להתחיל במי: I."},
      {h:"אני עובד בתל אביב", e:"I work in Tel Aviv.", n:"אותו סדר: I work, ורק אחר כך המקום, in Tel Aviv."},
      {h:"הם מדברים עברית", e:"They speak Hebrew.", n:"אחרי They הפועל נשאר כמו במילון: speak. שמות של שפות נכתבים באות גדולה: Hebrew."}
    ],
    pairs: [
      {a:["I am drink coffee.","(שגוי)"], b:["I drink coffee.","אני שותה קפה."], w:"am בא רק כשאין פועל אחר במשפט (I am tired). כאן יש פועל, drink, ולכן am מיותר."},
      {a:["Want water.","(נשמע כמו פקודה: ״תרצה מים!״)"], b:["I want water.","אני רוצה מים."], w:"בלי I המשפט מתחיל בפועל, וכך נשמעת פקודה באנגלית. I בהתחלה הופך אותו לאמירה על עצמך."},
      {a:["I in Tel Aviv work.","(סדר שגוי)"], b:["I work in Tel Aviv.","אני עובד בתל אביב."], w:"המקום לא נכנס בין מי לבין הפועל. קודם אומרים מי ומה הוא עושה (I work), ורק אז איפה (in Tel Aviv)."},
      {a:["I like very much music.","(סדר שגוי)"], b:["I like music very much.","אני מאוד אוהב מוזיקה."], w:"הפועל (like) והדבר (music) תמיד צמודים זה לזה. very much מחכה לסוף המשפט."}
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
      {e:"You know my brother.", h:"אתה מכיר את האח שלי.", c:"friends"},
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
      {e:"I call my mom every day.", h:"אני מתקשר לאימא שלי כל יום.", c:"home"},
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
      {e:"a big house", h:"בית גדול", n:"קודם big ואחריו house, הפוך מעברית."},
      {e:"a good friend", h:"חבר טוב"},
      {e:"a nice day", h:"יום נעים", n:"אומרים גם כברכה: Have a nice day!"},
      {e:"an old car", h:"מכונית ישנה", n:"an, כי old מתחילה בצליל של תנועה."},
      {e:"a new phone", h:"טלפון חדש"},
      {e:"It's big.", h:"זה גדול.", n:"It's הוא קיצור של It is. אחריו תיאור, בלי a."},
      {e:"The food is good.", h:"האוכל טוב.", n:"the, כי מדובר באוכל מסוים: זה שאנחנו אוכלים עכשיו."},
      {e:"I'm happy.", h:"אני שמח.", n:"I'm הוא קיצור של I am. אחריו אפשר לשים כל הרגשה: I'm tired. I'm hungry."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "תיאור הוא מילה שאומרת איך משהו: big (גדול), small (קטן), good (טוב), new (חדש). באנגלית יש לו שני מקומות: לפני הדבר שמתארים (a big house), או אחרי is (The house is big).",
        "שים לב להבדל: a big house פירושו ״בית גדול״, וזה עוד לא משפט שלם. The house is big פירושו ״הבית גדול״, וזה כן משפט."
      ]},
      {h:"לפני השם", p:[
        "§a / an",
        "§התיאור: big, good, new, old",
        "§שם הדבר: house, friend, phone, car",
        "מחברים משמאל לימין: a + big + house נותן a big house. בעברית הסדר הפוך: קודם ״בית״, ואחריו ״גדול״."
      ]},
      {h:"אחרי is", p:[
        "כשמתארים דבר, שמים is לפני התיאור: The house is big (הבית גדול). The food is good (האוכל טוב). My phone is new (הטלפון שלי חדש).",
        "כשיש יותר מדבר אחד, במקום is בא are: The kids are happy (הילדים שמחים). The rooms are small (החדרים קטנים).",
        "בלי is המשפט חסר: The house big נשמע כמו משפט שנקטע באמצע. באנגלית לכל משפט חייב להיות פועל, וכאן is הוא הפועל."
      ]},
      {h:"התיאור לא משתנה", p:[
        "בעברית התיאור משתנה (גדול, גדולה, גדולים, גדולות). באנגלית הוא תמיד אותו דבר: a big house, two big houses. ה־s של הרבים מצטרף לדבר עצמו (houses), ולא לתיאור.",
        "זה נכון גם אחרי are: The houses are big, ולא The houses are bigs. וגם אין הבדל בין גבר לאישה: He is tired, She is tired."
      ]},
      {h:"a או an", p:[
        "a ו־an הן אותה מילה, ״אחד״ או ״אחת״ כלשהם. בוחרים ביניהן רק לפי הצליל שבא אחריהן, כדי שיהיה קל להגות.",
        "an באה לפני צליל של תנועה, כלומר צליל כמו אָ, אֶ, אִי, אוֹ, אַ: an old car, an easy test. a באה לפני כל צליל אחר: a big car, a new phone.",
        "מסתכלים רק על המילה שבאה מיד אחרי. car מתחילה ב־c, ולכן a car. אבל ב־an old car המילה הצמודה היא old, ולכן an."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "גם כשדבר אחד מתאר דבר אחר, הסדר הפוך מהעברית: ״מספר טלפון״ הוא a phone number, ו״מורה לאנגלית״ הוא an English teacher.",
        "בעברית ״הבית הגדול״ ו״הבית גדול״ נבדלים רק באות אחת. באנגלית ההבדל הוא בסדר וב־is: the big house (הבית הגדול) מול The house is big (הבית גדול)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I have a house big: השומע מבין, אבל זה נשמע מוזר, כי התיאור בא אחרי הדבר, כמו בעברית.",
        "two big house: השומע יבין, כי אמרת two, אבל ישמע שחסרה s. אומרים two big houses."
      ]}
    ],
    bridges: [
      {h:"יש לי בית גדול", e:"I have a big house.", n:"סדר הפוך מעברית: קודם התיאור (big), ואחריו הדבר (house)."},
      {h:"הבית גדול", e:"The house is big.", n:"כאן זה משפט שלם על הבית, ולכן הדבר בא ראשון, אחריו is, ובסוף התיאור."},
      {h:"יש לי מכונית ישנה", e:"I have an old car.", n:"old מתחילה בצליל של תנועה, ולכן an ולא a."},
      {h:"היא חברה טובה", e:"She is a good friend.", n:"good לפני friend, ו־a בהתחלה. באנגלית friend היא אותה מילה לחבר ולחברה."},
      {h:"האוכל טוב", e:"The food is good.", n:"בעברית אין מילה בין ״האוכל״ ל״טוב״. באנגלית is מחבר בין The food לבין good."},
      {h:"הילדים שמחים", e:"The kids are happy.", n:"kids הם כמה ילדים, ולכן are ולא is. התיאור happy לא משתנה ברבים."}
    ],
    pairs: [
      {a:["I have a house big.","(סדר שגוי)"], b:["I have a big house.","יש לי בית גדול."], w:"קודם התיאור ואחריו הדבר: big house. בעברית זה הפוך, ולכן צריך להחליף את הסדר בראש."},
      {a:["The house big.","(חסר is)"], b:["The house is big.","הבית גדול."], w:"באנגלית לכל משפט חייב להיות פועל. בעברית ״הבית גדול״ הוא משפט שלם בלי שום פועל, ולכן ישראלים אומרים The house big. כשרק מתארים משהו, הפועל שממלא את המקום הוא is: The house is big."},
      {a:["two bigs houses","(שגוי)"], b:["two big houses","שני בתים גדולים"], w:"ה־s של הרבים מצטרף רק לדבר שסופרים (houses). התיאור big נשאר תמיד בלי s."},
      {a:["a old car","(שגוי)"], b:["an old car","מכונית ישנה"], w:"old מתחילה בצליל של תנועה (אוֹ), ולכן an. a old קשה להגייה, כי שתי תנועות נפגשות."}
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
     y:"drink הוא פועל, והוא מספיק לבד: I drink coffee. בעברית ״אני שותה״ ו״אני עייף״ נשמעים אותו דבר, ולכן מוסיפים am לשניהם. באנגלית am בא רק כשאין פועל אחר (I am tired). גם I drinking שגוי: הצורה עם ing מתארת משהו שקורה ברגע זה, והיא חייבת am לפניה (I am drinking), ותלמד אותה בעולם 2."},
    {t:"svo", h:"אני רוצה מים.", w:"Want water.", o:["I want water.","Want water.","Is want water."],
     y:"באנגלית תמיד יש מי: I want water. בעברית אפשר ״רוצה מים״ בלי ״אני״, אבל באנגלית Want water! נשמע כמו פקודה: ״תרצה מים!״. ו־Is want לא קיים: is לא בא לפני פועל."},
    {t:"svo", h:"אני עובד בתל אביב.", w:"I in Tel Aviv work.", o:["I work in Tel Aviv.","I in Tel Aviv work.","In Tel Aviv I am work."],
     y:"הסדר באנגלית קבוע: מי (I), מה עושה (work), ואז איפה (in Tel Aviv). המקום בא בסוף, ולא בין I לבין הפועל. באפשרות השלישית יש גם am מיותר לפני הפועל work. המשפט In Tel Aviv, I work קיים, אבל אומרים אותו רק כשרוצים להדגיש את המקום."},
    {t:"svo", h:"אנחנו אוהבים מוזיקה.", w:"We likes music.", o:["We like music.","We likes music.","We are like music."],
     y:"אחרי we הפועל כמו במילון: like, בלי s. ה־s מגיע רק עם he, she, it (תלמד את זה בעולם 1). are like שגוי: are לא בא לפני פועל. we like, you like, they like: אותה צורה. נסה תמיד את אותה בדיקה: we הם כמה אנשים, לכן בלי s."},
    {t:"svo", h:"אני מאוד אוהב מוזיקה.", w:"I very like music.", o:["I like music very much.","I very like music.","I like very much music."],
     y:"״מאוד אוהב״ באנגלית: I like music very much, עם very much בסוף המשפט. very לבד לא בא לפני like. ו־very much לא נכנס בין like לבין music. בעברית ״מאוד״ באמצע, ובאנגלית בסוף."},
    {t:"svo", h:"יש לי מכונית.", w:"There is to me a car.", o:["I have a car.","There is to me a car.","To me is a car."],
     y:"״יש לי״ באנגלית: I have. There is to me הוא תרגום מילולי של ״יש לי״, ולא קיים באנגלית. גם To me is שגוי. I have a car: מי (I), יש (have), מה (a car). אותו סדר כמו כל משפט."},
    {t:"adjn", h:"יש לי בית גדול.", w:"I have a house big.", o:["I have a big house.","I have a house big.","I have big a house."],
     y:"באנגלית התיאור (big) בא לפני השם (house): a big house. בעברית הסדר הפוך (״בית גדול״), ולכן יוצא a house big. ו־a בא לפני התיאור: a big house, ולא big a house."},
    {t:"adjn", h:"הבית גדול.", w:"The house big.", o:["The house is big.","The house big.","The house it big."],
     y:"בין הדבר (the house) לתיאור (big) צריך is: The house is big. בעברית ״הבית גדול״ בלי מילה באמצע, ולכן יוצא The house big. גם The house it big שגוי: it אומר ״הוא״ או ״זה״, אבל הוא לא פועל, והמשפט עדיין נשאר בלי פועל."},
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
    {t:"svo", s:"I ___ coffee.", o:["drink","am drink","drinks"], y:"התשובה: drink. אחרי I הפועל נשאר כמו במילון. am לא בא לפני פועל, ו־drinks עם s הוא רק ל־he, she, it (She drinks coffee)."},
    {t:"svo", s:"___ want water.", o:["I","(בלי מילה)","Is"], y:"התשובה: I. באנגלית תמיד יש מי. בלי I המשפט נשמע כמו פקודה, ו־Is לא בא לפני want. I want, I need, I like."},
    {t:"svo", s:"I work ___ Tel Aviv.", o:["in","at the","on"], y:"התשובה: in. לפני שם של עיר או מדינה אומרים in: in Tel Aviv, in Haifa, in Israel. on אומרים על משטח (on the table), ו־at the לפני מקום מסוים (at the office). המקום בא בסוף המשפט, כמו תמיד."},
    {t:"svo", s:"We ___ music.", o:["like","likes","are like"], y:"התשובה: like. אחרי we הפועל כמו במילון, בלי s. are like שגוי, כי are לא בא לפני פועל. we like, you like, they like. likes עם s מתאים רק ל־he, she, it."},
    {t:"svo", s:"I like music very ___.", o:["much","many","lot"], y:"התשובה: much. ״מאוד״ בסוף משפט הוא תמיד הצמד very much. many אומרים על דברים שסופרים (many books), ולכן הוא לא מתאים כאן. lot בא רק בביטוי a lot (I like music a lot), ולא אחרי very."},
    {t:"svo", s:"I ___ a car.", o:["have","has","am"], y:"התשובה: have. ״יש לי״ = I have. has הוא רק ל־he, she, it, ו־I am a car פירושו ״אני מכונית״."},
    {t:"svo", s:"They ___ Hebrew.", o:["speak","speaks","are speak"], y:"התשובה: speak. אחרי they הפועל כמו במילון, בלי s. are speak שגוי, כי are לא בא לפני פועל. they speak, we speak. speaks עם s מתאים רק ל־he, she, it."},
    {t:"adjn", s:"I have a ___ house.", o:["big","bigs","house big"], y:"התשובה: big. התיאור בא לפני השם, ולא משתנה. bigs שגוי, ו־house big הופך את הסדר. בעברית: ״בית גדול״."},
    {t:"adjn", s:"The house ___ big.", o:["is","(בלי מילה)","it"], y:"התשובה: is. בין הדבר (the house) לתיאור (big) צריך פועל, והפועל הוא is. בלי is המשפט חסר. it אומר ״הוא״ או ״זה״, אבל הוא לא פועל, ולכן לא מחליף את is."},
    {t:"adjn", s:"I have ___ old car.", o:["an","a","the an"], y:"התשובה: an. לפני צליל של תנועה (old) אומרים an. a בא לפני צליל של עיצור, כמו a car. מה שקובע זה המילה שמיד אחרי. the an לא קיים: בוחרים או the או an, אף פעם לא שתיהן יחד."},
    {t:"adjn", s:"The kids ___ happy.", o:["are","is","am"], y:"התשובה: are. עם רבים (the kids) משתמשים ב־are. is הוא לאחד, ו־am הוא רק עם I. The kid is happy, The kids are happy."},
    {t:"adjn", s:"two big ___", o:["houses","house","houses big"], y:"התשובה: houses. ה־s של הרבים הולך לשם, ולא לתיאור. house בלי s לא מתאים אחרי two. big נשאר big."},
    {t:"adjn", s:"I'm ___.", o:["hungry","hunger","have hungry"], y:"התשובה: hungry. אחרי I'm בא תיאור: I'm hungry (אני רעב). hunger הוא שם של דבר, ״רעב״ במובן של התופעה (hunger in the world), ולא תיאור של אדם. I'm have hungry מחבר שני פעלים, am ו־have, וזה לא אפשרי."},
    {t:"adjn", s:"It's a ___ day.", o:["nice","nicely","nices"], y:"התשובה: nice. לפני הדבר (day) בא תיאור: a nice day. nicely אומר ״יפה״ במובן של איך עושים משהו (She sings nicely), ולכן הוא לא מתאים ליום. nices לא קיים, כי תיאור אף פעם לא מקבל s. מכאן גם הברכה Have a nice day!"}
  ],
  meaning: [
    {t:"svo", e:"I drink coffee.", o:["אני שותה קפה","תשתה קפה!","הקפה שלי"], y:"I drink coffee = אני שותה קפה. I הוא ״אני״, drink הוא ״שותה״, coffee הוא ״קפה״. זה הסדר הבסיסי באנגלית. ״תשתה קפה!״ הוא Drink coffee!, בלי I בהתחלה. ״הקפה שלי״ הוא my coffee."},
    {t:"svo", e:"We like music.", o:["אנחנו אוהבים מוזיקה","אנחנו כמו מוזיקה","אנחנו מוזיקאים"], y:"like כאן פועל: אוהבים. we = אנחנו. like יכול להיות גם ״כמו״, אבל כאן הוא בא אחרי we, ולכן הוא פועל. ״אנחנו מוזיקאים״ הוא We are musicians."},
    {t:"svo", e:"I need help.", o:["אני צריך עזרה","אני עוזר","תעזור לי עכשיו!"], y:"I need help = אני צריך עזרה. need = צריך. זה משפט שימושי מאוד, ואפשר לשים אחרי need כל דבר: I need water. ״אני עוזר״ הוא I help, ו״תעזור לי עכשיו!״ הוא Help me now! שים לב ש־help יכול להיות גם ״עזרה״ וגם ״לעזור״."},
    {t:"svo", e:"They live near the sea.", o:["הם גרים ליד הים","הם חיים בתוך הים","הם אוהבים את הים"], y:"live = גרים, ו־near = ליד. They live near the sea = הם גרים ליד הים. המקום (near the sea) בא בסוף המשפט. ״בתוך הים״ היה in the sea, ו״אוהבים את הים״ היה They love the sea."},
    {t:"adjn", e:"I have a big house.", o:["יש לי בית גדול","הבית שלי קטן","אני בבית גדול"], y:"a big house = בית גדול. באנגלית big בא לפני house, ובעברית ״גדול״ בא אחרי ״בית״. I have = יש לי."},
    {t:"adjn", e:"The food is good.", o:["האוכל טוב","האוכל הטוב","תאכל טוב"], y:"The food is good = האוכל טוב. זה משפט שלם, כי יש בו is. ״האוכל הטוב״ הוא the good food, וזה רק חלק ממשפט: מחכים לשמוע מה איתו. ״תאכל טוב״ היא פקודה או ברכה: Eat well."},
    {t:"adjn", e:"I'm tired.", o:["אני עייף","אני מעייף","אני עייפות"], y:"I'm tired = I am tired = אני עייף. am מחבר בין I לבין התיאור. זה משפט שאומרים כל יום, כמו I'm hungry. ״אני מעייף״ (מישהו אחר) הוא I'm tiring, עם ing. ״עייפות״ כשם של דבר היא tiredness."},
    {t:"adjn", e:"It's an easy question.", o:["זו שאלה קלה","זו שאלה קשה","זה קל לשאול"], y:"an easy question = שאלה קלה. an בא לפני easy, כי easy מתחיל בצליל של תנועה. easy = קל. ״קשה״ הוא difficult, או hard. ״זה קל לשאול״ הוא It's easy to ask, בלי an ובלי question."}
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
