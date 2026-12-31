/* World 1, unit 4: there is and I have. Two Hebrew "יש": something exists in a place, and something belongs to someone. */
window.UNITS.push({
  id: "u1d", world: 1, order: 6,
  chapter: "עולם 1 · נחיתה",
  title: "יש ואין",
  story: "הגעת לצ׳ק־אין במלון בניו יורק. פקידת הקבלה שואלת אם יש לך הזמנה ודרכון, ואתה שואל מה יש במלון ובשכונה: בריכה, Wi-Fi, בית קפה קרוב. בסוף היחידה תשאל ״יש…?״ ותענה ״יש לי״ או ״אין לי״ בלי לחשוב איזה ״יש״ צריך.",
  goals: [
    "להגיד מה יש במקום ומה אין: There's a pool. There aren't any towels.",
    "לשאול מה יש: Is there a café near here? Are there any questions?",
    "להגיד מה יש לך ומה אין לך: I have a reservation. I don't have a car.",
    "לשאול ״יש לך…?״: Do you have a minute? Does she have a passport?",
    "לבחור בין there is לבין have לפי המשמעות"
  ],
  coach: "World 1 (A1), unit 'There is and I have': there is / there are for things that exist in a place (There's a pool in the hotel. There are two beds.), questions and negatives (Is there…? Are there any…? There isn't / There aren't any / There's no…), short answers (Yes, there is.), there was / there were, there vs it; and have / has for possession (I have a question. She has two kids.), questions and negatives with do (Do you have…? I don't have time.), have got, and have in expressions (I have a headache, I have a cold, I have no idea, Do you have the time?). Typical Hebrew-speaker errors: 'In the hotel have a pool', 'There is two beds', 'Is a pool?', 'Have questions?', 'There is to me a question', 'I not have time', 'She have', 'Do you has'.",
  ctx: window.FQ_CTX,
  mission: "w1",
  tools: [
  {
    id: "thr",
    name: "יש במקום: there is",
    tag: "There's a… / Is there…? / There aren't any…",
    goal: "להגיד ולשאול מה יש (ומה אין) במקום מסוים.",
    train: [["There's","be","יש (אחד)"],["a pool","rest","מה"],["in the hotel","rest","איפה"]],
    hint: ["משהו קיים במקום (יש בריכה, יש פקקים)? There is לאחד, There are לכמה","שאלה: be קופץ לפני there: Is there…? Are there any…?","שלילה: There isn't a… / There aren't any… / There's no…"],
    dis: ["have","is","are","it"],
    chunks: [
      {e:"There's a …", h:"יש … (אחד)", n:"there's הוא הקיצור של there is. אחריו בא דבר אחד: There's a bank near here."},
      {e:"There are …", h:"יש … (כמה)", n:"אחריו תמיד רבים: There are two. There are many people."},
      {e:"Is there a … near here?", h:"יש … קרוב לכאן?", n:"השאלה הכי שימושית ברחוב: Is there a pharmacy near here? Is there an ATM near here?"},
      {e:"Are there any …?", h:"יש …? (ברבים)", n:"any כששואלים על כמה דברים, ולא יודעים אם יש בכלל."},
      {e:"There isn't a … / There aren't any …", h:"אין …", n:"a מתאים לדבר אחד: There isn't a pool. any מתאים לכמה דברים: There aren't any chairs."},
      {e:"There's no …", h:"אין … (בכלל)", n:"no פירושו ״אין שום״, והוא כבר עושה את השלילה. לכן There's, ולא There isn't."},
      {e:"There was / There were …", h:"היה / היו …", n:"was לאחד או לדבר שלא סופרים, were לכמה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "בעברית ״יש״ משמש לשני דברים: משהו שקיים במקום (״יש מעלית בבניין״), ומשהו ששייך למישהו (״יש לי רכב״). באנגלית אלה שני מבנים שונים: there is למשהו שקיים במקום, ו־have לבעלות.",
        "בכלי הזה לומדים את ה״יש״ של ״קיים במקום מסוים״, there is: There's a pool in the hotel (יש בריכה במלון). There are two beds in the room (יש שתי מיטות בחדר)."
      ]},
      {h:"איך בונים את זה", p:[
        "§There is / There are + מה יש + איפה",
        "דבר אחד: there is, ובקיצור there's. כמה דברים: there are. There's a café. There are three cafés.",
        "there כאן לא אומר ״שם״. הוא רק ממלא את המקום של ״מי״ בתחילת המשפט, כמו It ב־It's cold. רוצים לומר גם ״שם״? אומרים there פעמיים: There's a café there (יש שם בית קפה)."
      ]},
      {h:"שאלה ושלילה", p:[
        "בשאלה, is או are קופצים לפני there: Is there a pool? (יש בריכה?) Are there any towels? (יש מגבות?)",
        "״אין״ אפשר לומר בשתי דרכים. עם not: There isn't a pool. There aren't any towels. או עם no, ואז בלי not: There's no pool. There are no towels.",
        "תשובה קצרה חוזרת על המילה שפתחה את השאלה. שאלו Is there…? עונים Yes, there is, או No, there isn't. שאלו Are there…? עונים Yes, there are, או No, there aren't."
      ]},
      {h:"a, some, any", p:[
        "לפני דבר אחד שאפשר לספור בא a: There's a café on the corner (יש בית קפה בפינה).",
        "לפני כמה דברים, בחיוב: some (כמה): There are some mistakes in the report.",
        "בשאלה ובשלילה בא any: Are there any questions? (יש שאלות?) There aren't any towels (אין מגבות).",
        "דבר שלא סופרים (מים, זמן, רעש, פקקים) בא עם is: There's a lot of traffic. Is there any milk? (פרטים ביחידה ״כמה?״ בעולם 2.)"
      ]},
      {h:"בעבר: there was, there were", p:[
        "״היה״ הוא There was, ו״היו״ הוא There were: There was a problem (הייתה בעיה). There were twenty people at the party (היו עשרים איש במסיבה). בשאלה: Was there a problem with the order? (הייתה בעיה עם ההזמנה?)",
        "״היו הרבה פקקים״: There was a lot of traffic, כי traffic הוא דבר שלא סופרים."
      ]},
      {h:"there או it", p:[
        "there מציג משהו חדש: There's a museum here. it מדבר עליו אחר כך: It's very old.",
        "It's a pharmacy (זה בית מרקחת: מה זה) שונה מ־There's a pharmacy (יש פה בית מרקחת: שהוא קיים)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״יש״ בעברית לא משתנה ליחיד ולרבים, ואין לו נושא. לכן קשה לזכור גם את there וגם את הבחירה בין is ל־are. לפעמים יוצא In the hotel have a pool, שהוא תרגום מילה במילה של ״במלון יש בריכה״.",
        "דובר אנגלית יבין את In the hotel have a pool בקושי: have צריך מישהו שמחזיק, ו־in the hotel הוא מקום, לא מי שעושה."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "There is two beds: מובן, אבל צורם. בדיבור מהיר שומעים לפעמים There's two, אבל בכתב ובדיבור זהיר: There are.",
        "Is a pool?: השומע לא יבין מיד, כי חסר there. אומרים Is there a pool?",
        "Have questions?: נשמע כמו קיצור חד מדי של Do you have questions? מול קבוצה אומרים Are there any questions?"
      ]}
    ],
    bridges: [
      {h:"יש בריכה במלון", e:"There's a pool in the hotel.", n:"קודם אומרים שיש (There's), אחר כך מה יש (a pool), ובסוף איפה. בעברית המקום יכול לבוא ראשון, ובאנגלית עדיף בסוף."},
      {h:"יש שתי מיטות", e:"There are two beds.", n:"two beds הן שתיים, ולכן are. ״יש״ בעברית לא משתנה, ולכן צריך לזכור לבדוק: אחד או כמה?"},
      {h:"יש פה שירותים?", e:"Is there a bathroom here?", n:"במשפט הרגיל There is. בשאלה מחליפים מקום: Is there."},
      {h:"אין מגבות", e:"There aren't any towels.", n:"אחרי aren't באה any, ופירושה כאן ״שום״ או ״בכלל״. בעברית לא חייבים לומר אותה."},
      {h:"אין בעיה", e:"There's no problem.", n:"no לפני הדבר פירושה ״אין שום״. הפועל נשאר חיובי, בלי not."},
      {h:"היו הרבה פקקים", e:"There was a lot of traffic.", n:"traffic (תנועה, פקקים) באנגלית לא נספר, ולכן הוא מתנהג כמו דבר אחד: was ולא were."}
    ],
    pairs: [
      {a:["There's a pharmacy here.","יש פה בית מרקחת."], b:["It's a pharmacy.","זה בית מרקחת."], w:"There's אומר שהדבר קיים: אפשר למצוא פה בית מרקחת. It's אומר מה הדבר שמצביעים עליו."},
      {same:1, a:["There isn't any milk.","אין חלב."], b:["There's no milk.","אין חלב (בכלל)."], w:"שתי דרכים לאותו דבר. עם not צריך any. עם no לא צריך not, וזה נשמע קצת יותר חזק. את שתיהן יחד אסור לחבר."},
      {a:["There are some chairs.","יש כמה כיסאות."], b:["Are there any chairs?","יש כיסאות?"], w:"some במשפט חיובי, any בשאלה ובשלילה. שתיהן אומרות ״כמה״, בלי מספר מדויק."},
      {a:["There was a problem.","הייתה בעיה."], b:["We had a problem.","הייתה לנו בעיה."], w:"There was רק מספר שהייתה בעיה. We had אומר שהיא הייתה שלנו, שאנחנו התמודדנו איתה."}
    ],
    examples: [
      {e:"There's a pool in the hotel.", h:"יש בריכה במלון.", c:"travel"},
      {e:"There are two beds in the room.", h:"יש שתי מיטות בחדר.", c:"travel", n:"two beds הם יותר מדבר אחד, ולכן There are. ״יש״ בעברית לא משתנה, באנגלית כן."},
      {e:"Is there a pharmacy near here?", h:"יש בית מרקחת קרוב לכאן?", c:"daily"},
      {e:"Are there any vegetarian dishes?", h:"יש מנות צמחוניות?", c:"food"},
      {e:"There isn't an elevator.", h:"אין מעלית.", c:"home"},
      {e:"There aren't any towels in the bathroom.", h:"אין מגבות במקלחת.", c:"travel"},
      {e:"There's no Wi-Fi on the train.", h:"אין Wi-Fi ברכבת.", c:"tech", n:"no פירושו כאן ״אין שום״, ולכן לא מוסיפים not: There's no, ולא There isn't no."},
      {e:"There's a meeting at ten.", h:"יש ישיבה בעשר.", c:"work"},
      {e:"There are a lot of people here.", h:"יש פה הרבה אנשים.", c:"fun"},
      {e:"Is there a problem?", h:"יש בעיה?", c:"work"},
      {e:"Yes, there is.", h:"כן, יש. (תשובה ל־Is there…?)", c:"daily"},
      {e:"No, there aren't.", h:"לא, אין. (תשובה ל־Are there…?)", c:"daily"},
      {e:"There's a good café on the corner.", h:"יש בית קפה טוב בפינה.", c:"food"},
      {e:"There are three bedrooms in the apartment.", h:"יש שלושה חדרי שינה בדירה.", c:"home"},
      {e:"Is there any milk in the fridge?", h:"יש חלב במקרר?", c:"food", n:"milk הוא חומר שלא סופרים, ולכן Is ולא Are. בשאלה בא any."},
      {e:"There's something wrong with my phone.", h:"משהו לא בסדר עם הטלפון שלי.", c:"tech", n:"״משהו לא בסדר עם…״ הוא ביטוי קבוע: there's something wrong with."},
      {e:"There are no free tables.", h:"אין שולחנות פנויים.", c:"food"},
      {e:"There was a lot of traffic this morning.", h:"היו הרבה פקקים הבוקר.", c:"travel", n:"traffic הוא דבר שלא סופרים, ולכן was ולא were, גם כשהיו הרבה מכוניות."},
      {e:"There were twenty people at the party.", h:"היו עשרים אנשים במסיבה.", c:"friends"},
      {e:"Was there a problem with the order?", h:"הייתה בעיה עם ההזמנה?", c:"work"},
      {e:"There's a new message for you.", h:"יש לך הודעה חדשה.", c:"tech"},
      {e:"There aren't many good restaurants here.", h:"אין פה הרבה מסעדות טובות.", c:"food"},
      {e:"Is there a bus to the airport?", h:"יש אוטובוס לשדה התעופה?", c:"travel"},
      {e:"There's a park next to our building.", h:"יש פארק ליד הבניין שלנו.", c:"home"},
      {e:"There are some mistakes in the report.", h:"יש כמה טעויות בדוח.", c:"work", n:"במשפט חיובי אומרים some (כמה). mistakes ברבים, ולכן There are."},
      {e:"There isn't time for that now.", h:"אין זמן לזה עכשיו.", c:"work"},
      {e:"There's a museum here. It's very old.", h:"יש פה מוזיאון. הוא מאוד עתיק.", c:"travel", n:"There מציג משהו חדש (״יש כאן מוזיאון״). אחרי שהוא כבר מוכר, ממשיכים עם It."},
      {e:"Are there any questions?", h:"יש שאלות?", c:"learn"},
      {e:"There's a lot of noise outside.", h:"יש הרבה רעש בחוץ.", c:"home"},
      {e:"There's a class tonight at seven.", h:"יש שיעור הערב בשבע.", c:"learn"},
      {e:"There are two ways to do this.", h:"יש שתי דרכים לעשות את זה.", c:"learn"},
      /* richer words, the same grammar */
      {e:"There's a serious gap between the two reports.", h:"יש פער רציני בין שני הדוחות.", c:"work", r:1},
      {e:"There are several reasons for the delay.", h:"יש כמה סיבות לעיכוב.", c:"work", r:1},
      {e:"Is there a deadline for the application?", h:"יש מועד אחרון להגשת הבקשה?", c:"work", r:1},
      {e:"There isn't enough evidence.", h:"אין מספיק ראיות.", c:"learn", r:1},
      {e:"There are three candidates for the position.", h:"יש שלושה מועמדים לתפקיד.", c:"work", r:1},
      {e:"Is there an alternative route?", h:"יש מסלול חלופי?", c:"travel", r:1},
      {e:"There's a huge demand for this product.", h:"יש ביקוש עצום למוצר הזה.", c:"work", r:1},
      {e:"There aren't any hidden costs.", h:"אין עלויות נסתרות.", c:"daily", r:1},
      {e:"There's a risk of rain this weekend.", h:"יש סיכוי לגשם בסוף השבוע.", c:"travel", r:1},
      {e:"Are there any security problems?", h:"יש בעיות אבטחה?", c:"tech", r:1},
      {e:"There are clear rules in this house.", h:"יש כללים ברורים בבית הזה.", c:"home", r:1},
      {e:"There's a small misunderstanding between us.", h:"יש בינינו אי־הבנה קטנה.", c:"friends", r:1},
      /* weekly fq-2026-12-31a */
      {e:"There's a long delay at the border.", h:"יש עיכוב ארוך בגבול.", c:"travel", r:1},
      {e:"There are three bugs in the latest update.", h:"יש שלושה באגים בעדכון האחרון.", c:"tech", r:1},
      {e:"There was a power outage in our building this morning.", h:"הייתה הפסקת חשמל בבניין שלנו הבוקר.", c:"home", r:1},
      {e:"There were thousands of people at the concert.", h:"היו אלפי אנשים בקונצרט.", c:"fun", r:1},
      {e:"There's an important exam on Monday.", h:"יש מבחן חשוב ביום שני.", c:"learn", r:1},
      {e:"There's no hot water this morning.", h:"אין מים חמים הבוקר.", c:"home", r:1},
      {e:"There's something strange about this email.", h:"יש משהו מוזר באימייל הזה.", c:"tech", r:1},
      {e:"There are fresh vegetables at the local market.", h:"יש ירקות טריים בשוק המקומי.", c:"food", r:1}
    ]
  },
  {
    id: "hv",
    name: "יש לי: have",
    tag: "I have… / Do you have…? / I don't have…",
    goal: "להגיד מה יש לך ומה אין לך, ולשאול ״יש לך…?״.",
    train: [["She","subj","מי"],["has","v","יש לה"],["two kids","rest","מה"]],
    hint: ["״יש לי״ = I have. עם he, she, it: has","שאלה: Do / Does + מי + have? שלילה: don't / doesn't have","יש במקום (לא שייך לאף אחד)? There is"],
    dis: ["is","are","there","has"],
    chunks: [
      {e:"I have …", h:"יש לי …"},
      {e:"I don't have …", h:"אין לי …", n:"לא I haven't: have כאן הוא פועל רגיל, ולכן don't."},
      {e:"Do you have …?", h:"יש לך …?", n:"בלי דבר אחרי have המשפט לא גמור: יש לך מה?"},
      {e:"She has …", h:"יש לה …", n:"עם he, she, it הפועל have הופך ל־has: She has a car. עם כל השאר הוא נשאר have."},
      {e:"I have a question.", h:"יש לי שאלה.", n:"משפט מצוין לפתוח בו בשיעור, בפגישה או בשיחת טלפון."},
      {e:"I have no idea.", h:"אין לי מושג.", n:"חזק יותר מ־I don't know: ממש אין לי מושג."},
      {e:"Do you have a minute?", h:"יש לך רגע?", n:"כך מבקשים את תשומת הלב של מישהו, לפני ששואלים את השאלה עצמה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "״יש לי״ באנגלית הוא I have. בעברית זה לא פועל (״יש״ + ״לי״), ובאנגלית have הוא פועל רגיל: להחזיק, להיות בעל. I have a car. She has two kids. Do you have a minute?"
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + have / has + מה יש לו",
        "עם I, you, we, they אומרים have, ועם he, she, it אומרים has. גם דבר הוא it: My phone has a great camera (לטלפון שלי יש מצלמה מעולה). The hotel has a gym (במלון יש חדר כושר).",
        "המשפט מתחיל במי שיש לו: ״לאחי יש רכב״ = My brother has a car."
      ]},
      {h:"שאלה ושלילה: עם do", p:[
        "have כאן הוא פועל רגיל, ולכן בשאלה ובשלילה קוראים ל־do: Do you have a pen? Does she have a car? I don't have time. He doesn't have kids.",
        "תשובה קצרה: Yes, I do (כן, יש לי). No, she doesn't (לא, אין לה). לא עונים Yes, I have, כי השאלה נפתחה ב־Do.",
        "Have you a pen? ו־I haven't a car הם צורות ישנות. היום אומרים Do you have…? ו־I don't have…."
      ]},
      {h:"have got", p:[
        "בבריטניה, ובדיבור בכלל, שומעים גם have got: I've got two tickets. Have you got a pen? המשמעות זהה ל־have.",
        "הצורה הרגילה, בעיקר באמריקה, היא I have, ובשאלה Do you have…? אותה לומדים כאן."
      ]},
      {h:"have בביטויים", p:[
        "ארבעה משפטים שימושיים מאוד: I have a question (יש לי שאלה). I have an idea (יש לי רעיון). I have time (יש לי זמן). I have a problem (יש לי בעיה).",
        "בגוף: I have a headache (כואב לי הראש), I have a cold (אני מצונן, ולא ״קר לי״).",
        "ביטויים קבועים: I have no idea (אין לי מושג). Do you have the time? (יודע מה השעה?) עם the מדובר בשעה. בלי the, Do you have time?, שואלים אם אתה פנוי."
      ]},
      {h:"have או there is", p:[
        "שתי הדרכים לפעמים נכונות: The hotel has a pool. There's a pool in the hotel.",
        "have כשיש בעלים (אדם, מקום, מכשיר): We have a small apartment. there is כשמדברים על מה קיים במקום: There's a park near us."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״יש לי״ בנוי עם ״יש״, ולכן הראש מתרגם There is to me או To me is. באנגלית מי שיש לו הוא מי שעושה: I have.",
        "שתי טעויות נפוצות: She have במקום She has, ו־Do you has במקום Do you have (ה־s כבר עברה ל־does, ועם you אין s בכלל)."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Have a question: נשמע כמו הודעה קצרה, כי חסר מי. אומרים I have a question.",
        "I not have time: השומע יבין, אבל חסר do. אומרים I don't have time.",
        "My phone have a problem: קל לשכוח שגם דבר הוא it. אומרים My phone has a problem."
      ]}
    ],
    bridges: [
      {h:"יש לי שאלה", e:"I have a question.", n:"״יש לי״ בעברית הוא ״יש״ ועוד ״לי״. באנגלית אתה עומד בהתחלה, כי אתה זה שמחזיק: I have."},
      {h:"אין לי זמן", e:"I don't have time.", n:"have הוא פועל רגיל, ולכן ״אין לי״ הוא I don't have."},
      {h:"יש לך מטען?", e:"Do you have a charger?", n:"שאלה עם פועל רגיל, ולכן Do בהתחלה. אחרי have באה a, כי מבקשים מטען אחד."},
      {h:"יש לה שני ילדים", e:"She has two kids.", n:"עם she הצורה היא has. She have היא אחת הטעויות הבולטות ביותר."},
      {h:"כואב לי הראש", e:"I have a headache.", n:"אפשר לומר My head hurts, אבל הדרך הנפוצה היא ״יש לי כאב־ראש״, ובאנגלית זו מילה אחת: headache (״הֶדֵייק״)."},
      {h:"למלון יש בריכה", e:"The hotel has a pool.", n:"גם למקום יכול להיות משהו: המלון הוא ״מי״, ולכן has."}
    ],
    pairs: [
      {a:["I have a car.","יש לי רכב."], b:["I have to go.","אני חייב ללכת."], w:"הסתכל מה בא אחרי have. דבר (a car)? זה ״יש לי״. המילה to ואחריה פועל (to go)? זה ״אני חייב״."},
      {a:["There's a pool.","יש בריכה (במקום)."], b:["We have a pool.","יש לנו בריכה (שלנו)."], w:"There's a pool רק מספר שיש בריכה במקום הזה, בלי לומר של מי היא. We have a pool אומר שהיא שלנו. בעברית שני המשפטים מתחילים ב״יש״, ולכן צריך לשאול: יש במקום (there is), או יש למישהו (have)?"},
      {a:["I have a cold.","אני מצונן."], b:["I'm cold.","קר לי."], w:"cold הוא פעם ״קור״ ופעם ״הצטננות״. עם have a זו מחלה. עם am זו הרגשה."},
      {a:["Do you have time?","יש לך זמן (פנוי)?"], b:["Do you have the time?","מה השעה? (יודע מה השעה?)"], w:"מילה אחת קטנה משנה הכול: time בלי the הוא ״זמן פנוי״, ו־the time הוא ״השעה״."}
    ],
    examples: [
      {e:"I have a question.", h:"יש לי שאלה.", c:"learn"},
      {e:"I don't have time right now.", h:"אין לי זמן עכשיו.", c:"work"},
      {e:"Do you have a charger?", h:"יש לך מטען?", c:"tech"},
      {e:"She has two kids.", h:"יש לה שני ילדים.", c:"home"},
      {e:"We have a small apartment.", h:"יש לנו דירה קטנה.", c:"home"},
      {e:"They don't have a car.", h:"אין להם רכב.", c:"travel"},
      {e:"Does he have a passport?", h:"יש לו דרכון?", c:"travel"},
      {e:"I have an idea!", h:"יש לי רעיון!", c:"work"},
      {e:"My phone has a great camera.", h:"לטלפון שלי יש מצלמה מעולה.", c:"tech"},
      {e:"The hotel has a gym.", h:"למלון יש חדר כושר.", c:"travel"},
      {e:"I have a headache.", h:"כואב לי הראש.", c:"feel", n:"״כואב לי הראש״ נאמר באנגלית ״יש לי כאב ראש״: I have a headache. כך גם a stomachache, כאב בטן."},
      {e:"Do you have any brothers or sisters?", h:"יש לך אחים או אחיות?", c:"friends"},
      {e:"Yes, I do. I have one brother.", h:"כן. יש לי אח אחד.", c:"friends"},
      {e:"He doesn't have much experience.", h:"אין לו הרבה ניסיון.", c:"work"},
      {e:"We have a meeting at three.", h:"יש לנו ישיבה בשלוש.", c:"work"},
      {e:"Do you have a reservation?", h:"יש לך הזמנה?", c:"travel", n:"שאלה ששומעים בכניסה למלון או למסעדה. reservation הוא מקום שהזמנת מראש."},
      {e:"I have a reservation under the name Cohen.", h:"יש לי הזמנה על השם כהן.", c:"travel"},
      {e:"She has beautiful eyes.", h:"יש לה עיניים יפות.", c:"friends"},
      {e:"I don't have any money on me.", h:"אין עליי כסף.", c:"daily"},
      {e:"Does your apartment have a balcony?", h:"יש לדירה שלך מרפסת?", c:"home"},
      {e:"They have a dog and two cats.", h:"יש להם כלב ושני חתולים.", c:"home"},
      {e:"I have a cold.", h:"אני מצונן.", c:"feel", n:"I have a cold הוא ״אני מצונן״. ״קר לי״ הוא I'm cold, עם am ובלי a."},
      {e:"Do you have a minute?", h:"יש לך רגע?", c:"work"},
      {e:"We don't have any milk.", h:"אין לנו חלב.", c:"food"},
      {e:"The app has a dark mode.", h:"לאפליקציה יש מצב כהה.", c:"tech"},
      {e:"I have English class on Tuesdays.", h:"יש לי שיעור אנגלית בימי שלישי.", c:"learn"},
      {e:"Does it have Wi-Fi?", h:"יש בזה Wi-Fi?", c:"tech"},
      {e:"He has a lot of friends.", h:"יש לו הרבה חברים.", c:"friends"},
      {e:"I have no idea.", h:"אין לי מושג.", c:"learn", n:"no פירושו כאן ״אין לי שום״. הביטוי כולו אומר ״אין לי מושג״."},
      {e:"Do you have the time?", h:"מה השעה?", c:"daily", n:"the time הוא ״השעה״: ״יודע מה השעה?״. בלי the, Do you have time?, השאלה היא אם יש לך זמן פנוי."},
      {e:"We have a problem.", h:"יש לנו בעיה.", c:"work"},
      {e:"I've got two tickets for tonight.", h:"יש לי שני כרטיסים לערב הזה.", c:"fun", n:"I've got הוא עוד דרך לומר I have, בעיקר בדיבור. המשמעות זהה: ״יש לי״."},
      /* richer words, the same grammar */
      {e:"Do you have experience with children?", h:"יש לך ניסיון עם ילדים?", c:"learn", r:1},
      {e:"The company has branches in six countries.", h:"לחברה יש סניפים בשש מדינות.", c:"work", r:1},
      {e:"She has a strong opinion about everything.", h:"יש לה דעה חזקה על כל דבר.", c:"friends", r:1},
      {e:"We don't have a budget for this.", h:"אין לנו תקציב לזה.", c:"work", r:1},
      {e:"He has a unique perspective.", h:"יש לו נקודת מבט ייחודית.", c:"work", r:1},
      {e:"My son has trouble with math.", h:"לבן שלי יש קושי במתמטיקה.", c:"learn", r:1},
      {e:"Do they have permission to enter?", h:"יש להם אישור להיכנס?", c:"travel", r:1},
      {e:"This plan has one major advantage.", h:"לתוכנית הזאת יש יתרון אחד גדול.", c:"work", r:1},
      {e:"I don't have the patience for long meetings.", h:"אין לי סבלנות לישיבות ארוכות.", c:"feel", r:1},
      {e:"The old version has several bugs.", h:"בגרסה הישנה יש כמה באגים.", c:"tech", r:1},
      {e:"Does the apartment have a balcony?", h:"יש מרפסת בדירה?", c:"home", r:1},
      {e:"We have a lot in common.", h:"יש לנו הרבה במשותף.", c:"friends", r:1},
      /* weekly fq-2026-12-31a */
      {e:"My sister has a degree in economics.", h:"לאחותי יש תואר בכלכלה.", c:"learn", r:1},
      {e:"Do you have a spare key?", h:"יש לך מפתח רזרבי?", c:"home", r:1},
      {e:"We don't have any plans for Friday.", h:"אין לנו שום תוכניות ליום שישי.", c:"friends", r:1},
      {e:"He doesn't have a work visa.", h:"אין לו אשרת עבודה.", c:"travel", r:1},
      {e:"Our new office has a big kitchen.", h:"במשרד החדש שלנו יש מטבח גדול.", c:"work", r:1},
      {e:"Do they have a table for six?", h:"יש להם שולחן לשישה?", c:"food", r:1},
      {e:"I have a bad feeling about this.", h:"יש לי הרגשה רעה לגבי זה.", c:"feel", r:1},
      {e:"My daughter has a lot of homework today.", h:"לבת שלי יש הרבה שיעורי בית היום.", c:"home", r:1}
    ]
  }
  ],
  traps: [
    {t:"thr", h:"יש בריכה במלון.", w:"In the hotel have a pool.", o:["There's a pool in the hotel.","In the hotel have a pool.","Is a pool in the hotel."],
     y:"״יש״ במובן ״קיים במקום״ הוא there is: There's a pool in the hotel. In the hotel have a pool הוא תרגום מילה במילה של ״במלון יש בריכה״, אבל have צריך מישהו שמחזיק, ו־in the hotel הוא מקום. אפשר גם The hotel has a pool, כשהמשפט מתחיל במלון עצמו. Is a pool חסר there."},
    {t:"thr", h:"יש שתי מיטות בחדר.", w:"There is two beds in the room.", o:["There are two beds in the room.","There is two beds in the room.","Have two beds in the room."],
     y:"there is לדבר אחד, there are לכמה: There are two beds. בעברית ״יש״ לא משתנה, ולכן קל לשכוח. בדיבור מהיר שומעים לפעמים There's two beds, אבל זה נחשב לא תקני. Have two beds נשמע כמו פקודה, כי לא כתוב למי יש."},
    {t:"thr", h:"יש פה שירותים? (שאלה רגילה)", w:"Have here a bathroom?", o:["Is there a bathroom here?","Have here a bathroom?","There is a bathroom here?"],
     y:"בשאלה עם there is, ה־be קופץ לפני there: Is there a bathroom here? Have here הוא תרגום של ״יש פה״ ולא קיים באנגלית. There is a bathroom here? עם מנגינה של שאלה נשמע כמו הפתעה (״רגע, יש פה שירותים?״), ולא כמו שאלה רגילה."},
    {t:"thr", h:"אין מעלית.", w:"Not have an elevator.", o:["There's no elevator.","Not have an elevator.","There no elevator."],
     y:"״אין״ במקום: There's no elevator (או There isn't an elevator). no בא אחרי there's, בלי not. ב־Not have an elevator לא כתוב למי אין, ו־There no elevator חסר את is. בעברית ״אין״ היא מילה אחת, ובאנגלית צריך את כל המבנה."},
    {t:"thr", h:"היו הרבה אנשים.", w:"Were a lot of people.", o:["There were a lot of people.","Were a lot of people.","It was a lot of people."],
     y:"״היו״ במובן ״היו קיימים״ הוא There were. Were a lot of people חסר את there, שפותח את המשפט. It was a lot of people אומר בערך ״זה היה הרבה אנשים״, ונשמע לא טבעי. בעבר: there was לאחד או לדבר שלא סופרים, there were לרבים."},
    {t:"thr", h:"יש שאלות?", w:"Have questions?", o:["Are there any questions?","Have questions?","Is there any questions?"],
     y:"בסוף הרצאה או שיעור שואלים Are there any questions? (או Any questions? בקצרה). Have questions נשמע כמו קיצור חד של Do you have questions?. Is there any questions שגוי כי questions ברבים, ולכן are."},
    {t:"hv", h:"יש לי שאלה.", w:"There is to me a question.", o:["I have a question.","There is to me a question.","To me is a question."],
     y:"״יש לי״ באנגלית: I have. המשפט מתחיל במי שיש לו, ואחריו have: I have a question. There is to me ו־To me is הם תרגום מילה במילה של ״יש לי״, ולא קיימים באנגלית. דובר אנגלית יתבלבל."},
    {t:"hv", h:"אין לי זמן.", w:"I not have time.", o:["I don't have time.","I not have time.","Not to me time."],
     y:"have הוא פועל רגיל, ולכן השלילה עם do: I don't have time. I not have חסר את הקרון do. אפשר גם I have no time, שנשמע קצת יותר נחרץ."},
    {t:"hv", h:"יש לה שני ילדים.", w:"She have two kids.", o:["She has two kids.","She have two kids.","She is two kids."],
     y:"עם he, she, it הפועל have הופך ל־has: She has two kids. She have היא טעות בולטת. She is two kids אומר ״היא שני ילדים״, וזה לא הגיוני."},
    {t:"hv", h:"יש לך מטען?", w:"Do you has a charger?", o:["Do you have a charger?","Do you has a charger?","Have you charger?"],
     y:"שאלה עם have: Do you have…? עם you אין s, וגם כשיש s (he, she) היא עוברת ל־does: Does she have…?. Do you has שגוי. Have you charger חסר גם do וגם a."},
    {t:"hv", h:"כואב לי הראש.", w:"Is hurting me the head.", o:["I have a headache.","Is hurting me the head.","The head hurts to me."],
     y:"״כואב לי הראש״ באנגלית: I have a headache (או My head hurts). Is hurting me the head הוא תרגום מילה במילה, ולא אנגלית. The head hurts to me הוא תרגום של ״הראש כואב לי״: באנגלית אומרים my head, ובלי to me. כך גם stomachache, toothache, backache."},
    {t:"hv", h:"יש לו דרכון?", w:"Does he has a passport?", o:["Does he have a passport?","Does he has a passport?","Is he have a passport?"],
     y:"ה־s של he עוברת ל־does, ולכן have חוזר לבסיס: Does he have a passport? Does he has הוא s פעמיים. Is he have מערבב be עם פועל רגיל."}
  ],
  choose: [
    {t:"thr", s:"There ___ a pool in the hotel.", o:["is","are","have"], y:"התשובה: is. a pool הוא דבר אחד, ולכן there is. are מתאים לרבים, ו־have לא בא אחרי there. בעברית ״יש״ לא משתנה, ובאנגלית צריך לבחור לפי הכמות."},
    {t:"thr", s:"There ___ two beds in the room.", o:["are","is","have"], y:"התשובה: are. two beds הן כמה, ולכן there are. is מתאים לדבר אחד, ו־have לא בא אחרי there. בעברית ״יש״ לא משתנה, ובאנגלית צריך לבחור לפי הכמות."},
    {t:"thr", s:"___ there a pharmacy near here?", o:["Is","Are","Does"], y:"התשובה: Is. בשאלה, be קופץ לפני there, ו־a pharmacy הוא אחד, ולכן Is. Are מתאים לרבים, ו־Does לא בא עם there."},
    {t:"thr", s:"Are there ___ towels?", o:["any","a","much"], y:"התשובה: any. בשאלה, לפני רבים, באה any. a בא רק לפני דבר אחד, ו־much בא עם דברים שלא סופרים."},
    {t:"thr", s:"There ___ a lot of traffic yesterday.", o:["was","were","is"], y:"התשובה: was. yesterday מסמן עבר, ו־traffic הוא דבר שלא סופרים, ולכן was. were מתאים לרבים, ו־is הוא הווה."},
    {t:"thr", s:"There's ___ Wi-Fi on the train.", o:["no","not","any"], y:"התשובה: no. אחרי there's, ״אין״ הוא no: There's no Wi-Fi. not בא אחרי is בצורה There isn't any. any לבד אחרי there's שגוי."},
    {t:"thr", s:"Is there a bus to the airport? No, there ___.", o:["isn't","aren't","doesn't"], y:"התשובה: isn't. השאלה עם is (a bus, אחד), ולכן התשובה No, there isn't. aren't מתאים לרבים, ו־doesn't לא בא עם there."},
    {t:"hv", s:"I ___ a question.", o:["have","has","am"], y:"התשובה: have. ״יש לי״ = I have. has מתאים ל־he, she, it, ו־am אומר ״אני (משהו)״, לא ״יש לי״."},
    {t:"hv", s:"She ___ two kids.", o:["has","have","is"], y:"התשובה: has. עם she הפועל have הופך ל־has. is אומר ״היא (משהו)״. בעברית ״יש לה״ בנוי אחרת, ובאנגלית המשפט מתחיל במי שיש לה: She has."},
    {t:"hv", s:"___ you have a charger?", o:["Do","Are","Have"], y:"התשובה: Do. have הוא פועל רגיל, ולכן בשאלה do קופץ קדימה. Are לא בא לפני have, ו־Have you have שגוי."},
    {t:"hv", s:"He doesn't ___ a passport.", o:["have","has","having"], y:"התשובה: have. אחרי doesn't הפועל חוזר לבסיס, כי ה־s כבר ב־does. has אחרי doesn't זה s פעמיים, ו־having לא בא אחרי doesn't."},
    {t:"hv", s:"I ___ have time today.", o:["don't","haven't","not"], y:"התשובה: don't. השלילה של have כפועל רגיל: I don't have. haven't בא רק לפני הצורה השלישית (I haven't seen), ו־not לבד חסר את do."},
    {t:"hv", s:"Does your apartment have a balcony? Yes, it ___.", o:["does","has","is"], y:"התשובה: does. השאלה עם does, ולכן התשובה הקצרה: Yes, it does. Yes, it has נשמע לא טבעי בתשובה קצרה, ו־is לא מתאים לשאלה עם does."},
    {t:"hv", s:"I have a ___. (כואב לי הראש)", o:["headache","head hurt","pain head"], y:"התשובה: headache. ״כואב לי הראש״ = I have a headache. head hurt ו־pain head לא קיימים בצורה הזאת. אפשר גם My head hurts."}
  ],
  meaning: [
    {t:"thr", e:"There's no problem.", o:["אין בעיה","יש בעיה","זו לא הבעיה שלי"], y:"There's no problem פירושו ״אין בעיה״. no אחרי there's אומר ״אין בכלל״. ״זו לא הבעיה שלי״ הוא It's not my problem."},
    {t:"thr", e:"Is there a problem?", o:["יש בעיה?","זו בעיה?","הבעיה פה?"], y:"Is there…? שואל אם משהו קיים: יש בעיה? ״זו בעיה?״ הוא Is it a problem? או Is that a problem?"},
    {t:"thr", e:"There's something wrong with it.", o:["משהו לא בסדר איתו","יש בו משהו טוב","הוא לא נכון"], y:"There's something wrong with… פירושו ״משהו לא בסדר עם…״, למשל עם מכשיר. ״הוא לא נכון״ הוא It's wrong. ״יש בו משהו טוב״ הוא There's something good about it. wrong כאן פירושו ״לא תקין״."},
    {t:"thr", e:"There were a lot of people.", o:["היו הרבה אנשים","יש הרבה אנשים","יהיו הרבה אנשים"], y:"There were הוא עבר ברבים: היו. ״יש״ הוא There are, ו״יהיו״ הוא There will be. there were מתאר משהו שהיה קיים במקום, כמו אנשים במסיבה."},
    {t:"hv", e:"I have a cold.", o:["אני מצונן","קר לי","יש לי משהו קר"], y:"have a cold היא הצטננות: אני מצונן. ״קר לי״ הוא I'm cold, עם be. אותו מבנה: I have a headache (כואב לי הראש). ״יש לי משהו קר״ (לשתות, למשל) הוא I have something cold."},
    {t:"hv", e:"Do you have the time?", o:["מה השעה?","יש לך זמן פנוי?","יש לך שעון?"], y:"Do you have the time? היא שאלה מנומסת על השעה. ״יש לך זמן פנוי?״ הוא Do you have time? בלי the. ״יש לך שעון?״ הוא Do you have a watch?"},
    {t:"hv", e:"I have no idea.", o:["אין לי מושג","אין לי רעיונות","יש לי רעיון"], y:"I have no idea פירושו ״אין לי מושג״, לא יודע בכלל. ״יש לי רעיון״ הוא I have an idea. no אחרי have אומר ״שום״, ולכן התשובה חזקה יותר מ־I don't know."},
    {t:"hv", e:"Do you have a minute?", o:["יש לך רגע (לדבר)?","יש לך שעון?","אתה צריך דקה?"], y:"Do you have a minute? היא דרך נפוצה לבקש רגע של מישהו. ״אתה צריך דקה?״ הוא Do you need a minute? ״יש לך שעון?״ הוא Do you have a watch?"}
  ],
  scene: {
    who: "Front desk · hotel check-in",
    intro: "ענה לפקידת הקבלה ושאל אותה, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: I have ו־I don't have למה ששלך, ו־Is there…? למה שיש (או אין) במקום.",
    q: [
      {e:"Good evening! Do you have a reservation?", h:"ענה שיש לך הזמנה, ועל איזה שם.", m:"Yes, I do. I have a reservation under the name Cohen."},
      {e:"Great. Do you have your passport?", h:"ענה שכן.", m:"Yes, I have it right here."},
      {e:"Here's your key. Do you have any questions?", h:"שאל אם יש בריכה במלון.", m:"Yes. Is there a pool in the hotel?"},
      {e:"Yes, there's a pool on the roof. Anything else?", h:"שאל אם יש Wi-Fi בחדר.", m:"Is there Wi-Fi in the room?"},
      {e:"Of course. The password is on the card.", h:"שאל אם יש בית קפה טוב קרוב.", m:"Is there a good café near here?"},
      {e:"There are two on this street. Do you have a car?", h:"ענה שאין לך רכב.", m:"No, I don't. I don't have a car."}
    ]
  }
});
