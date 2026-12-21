/* World 4, unit 2: guessing what happened. must have / can't have + V3 (certain), might / may / could have + V3 (possible), and must be / might be about now. */
window.UNITS.push({
  id: "u4b", world: 4, order: 2,
  chapter: "עולם 4 · מוביל פרויקטים",
  title: "לנחש מה קרה",
  story: "הלקוח לא הגיע לפגישה ולא עונה לטלפון. בן, מהצוות, מנסה להבין איתך מה קרה: מה בטוח, מה אולי, ומה לא ייתכן. בסוף היחידה תסיק מסקנות על העבר לפי סימנים, ותגיד בדיוק כמה אתה בטוח.",
  goals: [
    "להסיק בביטחון מה קרה: They must have left.",
    "להגיד שלא ייתכן: He can't have seen it.",
    "לנחש אפשרות: She might have missed the bus. It may have gone to spam.",
    "להגיד ״אולי לא״: He might not have seen the message.",
    "להסיק על עכשיו: You must be tired. She might be in a meeting."
  ],
  coach: "World 4 (B2), unit 'Guessing what happened': modals of deduction about the past: must have + V3 (almost certain, from evidence), can't have / couldn't have + V3 (certain it didn't happen; mustn't have is not used for this), might / may / could have + V3 (possible), might not / may not have (possibly not) vs couldn't have (certainly not), could have been worse; about the present: must be, can't be, might be, could be (+ adjective, noun or -ing); a certainty scale (must have > probably > might have > might not have > can't have); maybe + past simple vs might have + V3; must for obligation vs deduction. Typical Hebrew-speaker errors (Hebrew uses בטח / אולי + past): 'They must left', 'He mustn't have seen it' for can't have, 'You must to be tired', 'It must rain last night', 'It must be hard' about a finished event, 'must have took', 'She might missed', couldn't have used for 'maybe not', 'Maybe he has forget', 'It could be worse' about the past.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "mh",
    name: "בטח קרה: must have, can't have",
    tag: "They must have left. / He can't have seen it. / You must be tired.",
    goal: "להסיק בביטחון מה קרה, לפי סימנים: בטוח שכן, או בטוח שלא.",
    train: [["They","subj","מי"],["must have","have","בטח"],["left","v3","צורה שלישית"],["already","rest","השאר"]],
    hint: ["בטוח שקרה, לפי סימנים? must have + צורה שלישית (The lights are off. They must have left)","בטוח שלא קרה? can't have או couldn't have + צורה שלישית (לא mustn't have)","על עכשיו, לא על העבר? must be או can't be (You must be tired)","כאן must לא אומר ״חובה״: must have = ״בטח״, מסקנה"],
    dis: ["mustn't","had","did","to"],
    chunks: [
      {e:"You must be …", h:"אתה בטח …"},
      {e:"It must have been …", h:"זה בטח היה …"},
      {e:"She must have …", h:"היא בטח …"},
      {e:"He can't have …", h:"לא ייתכן שהוא …"},
      {e:"That can't be right.", h:"זה לא יכול להיות נכון."},
      {e:"Someone must have …", h:"מישהו בטח …"},
      {e:"There must be a mistake.", h:"בטח יש טעות."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "must have + הצורה השלישית הוא ״בטח…״ על משהו שכבר קרה. לא ראיתי את זה, אבל יש סימנים, ואני כמעט בטוח.",
        "The lights are off. They must have left (האורות כבויים. הם בטח יצאו). האורות הם הסימן, והיציאה היא המסקנה."
      ]},
      {h:"איך בונים את זה", p:[
        "§must have + V3 (בטוח שכן, על העבר)",
        "§can't have / couldn't have + V3 (בטוח שלא, על העבר)",
        "§must be / can't be + תיאור או ing (על עכשיו)","דוגמה לכל שורה: She must have left (היא בטח כבר הלכה). He can't have finished already (לא יכול להיות שהוא כבר סיים). You must be hungry (אתה בטח רעב). They can't be serious (לא יכול להיות שהם רציניים). שים לב שבשתי השורות הראשונות יש have, והוא זה שמעביר את הניחוש לעבר."
      ]},
      {h:"ההפך: can't have", p:[
        "״בטוח שלא קרה״ הוא can't have או couldn't have: He can't have seen it. He was in London (לא ייתכן שהוא ראה את זה. הוא היה בלונדון).",
        "היה הגיוני לומר mustn't have, אבל לא אומרים כך, כי mustn't פירושו ״אסור״. לכן ההפך של must have הוא can't have."
      ]},
      {h:"על עכשיו", p:[
        "כשהמסקנה היא על עכשיו, אין have. אומרים must be ואחריו תיאור, או פועל עם ing: You must be tired (אתה בטח עייף). She must be working (היא בטח עובדת עכשיו).",
        "גם כאן ההפך הוא can't: That can't be true (לא יכול להיות שזה נכון). You can't be serious! (אתה לא רציני!)"
      ]},
      {h:"must: חובה או מסקנה?", p:[
        "ל־must יש שתי משמעויות. הראשונה היא חובה: You must wear a seatbelt (חייבים לחגור חגורה).",
        "השנייה היא מסקנה: She must be at home (היא בטח בבית). גם בעברית אומרים ״היא חייבת להיות בבית״ בלי להתכוון לפקודה.",
        "לפי ההקשר תדע באיזו משמעות מדובר. אם אחרי must בא have עם צורה שלישית, למשל must have left, זו כמעט תמיד מסקנה."
      ]},
      {h:"מהסימן למסקנה", p:[
        "הדרך הטבעית היא שני משפטים: קודם מה רואים, ואז מה מסיקים. His car isn't here. He must have gone home (המכונית שלו לא כאן. הוא בטח הלך הביתה).",
        "עוד דוגמה: The floor is wet. It must have rained (הרצפה רטובה. בטח ירד גשם). הסדר הזה, סימן ואחריו מסקנה, נשמע משכנע גם בישיבת עבודה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״הוא בטח שכח״ בנוי מ״בטח״ ומעבר רגיל. לכן הראש שם עבר רגיל מיד אחרי must, ויוצא He must forgot. חסר כאן have, וגם הצורה לא נכונה.",
        "אומרים He must have forgotten. אפשר גם He probably forgot (הוא כנראה שכח), וזה קל יותר לבנייה, אבל נשמע פחות בטוח."
      ]}
    ],
    bridges: [
      {h:"הם בטח יצאו", e:"They must have left.", n:"אתה רואה חניה ריקה, ומסיק: ״הם בטח יצאו״. מסקנה על העבר היא must have ואחריה צורה שלישית."},
      {h:"בטח ירד גשם", e:"It must have rained.", n:"הרצפה רטובה, ומזה מבינים מה קרה. הסימן קיים עכשיו, והאירוע כבר עבר."},
      {h:"לא ייתכן שהוא ראה את זה", e:"He can't have seen it.", n:"ההפך של must have במסקנה הוא can't have. mustn't לא מתאים, כי הוא אומר רק ״אסור״."},
      {h:"אתה בטח עייף", e:"You must be tired.", n:"המסקנה היא על עכשיו, ולכן אין have: must be."},
      {h:"זה לא יכול להיות נכון", e:"That can't be right.", n:"״לא יכול להיות״ הוא can't be. אומרים את זה גם כשמופתעים ממספר או מחדשה."},
      {h:"מישהו בטח לקח את זה", e:"Someone must have taken it.", n:"אחרי must have באה הצורה השלישית: taken. took היא העבר הפשוט, ולא באה אחרי have."}
    ],
    pairs: [
      {a:["You must wear a helmet.","חובה לחבוש קסדה."], b:["You must be tired.","אתה בטח עייף."], w:"פעולה אחרי must (wear) היא בדרך כלל חובה. be ותיאור אחרי must (be tired) הם בדרך כלל ניחוש בטוח."},
      {a:["He must have forgotten.","הוא בטח שכח (כמעט בטוח)."], b:["He probably forgot.","הוא כנראה שכח."], w:"must have: יש לי סימן, ואני כמעט בטוח. probably: זה מה שאני חושב, אבל פחות בטוח."},
      {a:["She must have seen it.","היא בטח ראתה את זה."], b:["She can't have seen it.","לא ייתכן שהיא ראתה את זה."], w:"אלה הפכים. must have אומר ״בטוח שכן״: יש סימן שהיא ראתה, למשל היא הגיבה. can't have אומר ״בטוח שלא״: משהו מראה שזה לא ייתכן. ההפך של must have הוא לא mustn't have אלא can't have."},
      {a:["It must be him.","זה בטח הוא (עכשיו)."], b:["It must have been him.","זה בטח היה הוא (אז)."], w:"must be מדבר על מי שדופק בדלת עכשיו. must have been מדבר על מי שדפק קודם."}
    ],
    examples: [
      {e:"They must have left already.", h:"הם בטח כבר יצאו.", c:"work"},
      {e:"It must have rained last night.", h:"בטח ירד גשם בלילה.", c:"daily"},
      {e:"He can't have seen it. He was in London.", h:"לא ייתכן שהוא ראה את זה. הוא היה בלונדון.", c:"work"},
      {e:"You must be tired after the flight.", h:"אתה בטח עייף אחרי הטיסה.", c:"travel"},
      {e:"That can't be right.", h:"זה לא יכול להיות נכון.", c:"learn"},
      {e:"Someone must have taken my pen.", h:"מישהו בטח לקח את העט שלי.", c:"work"},
      {e:"She must have forgotten about the meeting.", h:"היא בטח שכחה מהפגישה.", c:"work"},
      {e:"You must have been so proud!", h:"בטח היית כל כך גאה!", c:"feel"},
      {e:"There must be a mistake.", h:"בטח יש טעות.", c:"work"},
      {e:"He must be at home. His car is outside.", h:"הוא בטח בבית. הרכב שלו בחוץ.", c:"home"},
      {e:"They can't have finished already!", h:"לא ייתכן שהם כבר סיימו!", c:"learn"},
      {e:"I must have left my keys in the car.", h:"בטח השארתי את המפתחות ברכב.", c:"home"},
      {e:"The baby must be hungry.", h:"התינוקת בטח רעבה.", c:"home"},
      {e:"It must have cost a fortune.", h:"זה בטח עלה הון.", c:"fun"},
      {e:"She can't have said that. She's always so polite.", h:"לא ייתכן שהיא אמרה את זה. היא תמיד כל כך מנומסת.", c:"friends"},
      {e:"The server must have crashed.", h:"השרת בטח קרס.", c:"tech"},
      {e:"You must have heard the news.", h:"בטח שמעת את החדשות.", c:"friends"},
      {e:"He must be joking!", h:"הוא בטח צוחק!", c:"friends"},
      {e:"They must have been really busy.", h:"הם בטח היו ממש עסוקים.", c:"work"},
      {e:"The package can't have arrived yet.", h:"לא ייתכן שהחבילה כבר הגיעה.", c:"home"},
      {e:"I must have made a mistake.", h:"בטח טעיתי.", c:"learn"},
      {e:"It must have been a hard decision.", h:"זו בטח הייתה החלטה קשה.", c:"feel"},
      {e:"You must be Dana. Nice to meet you!", h:"את בטח דנה. נעים להכיר!", c:"friends"},
      {e:"The restaurant must be good. It's always full.", h:"המסעדה בטח טובה. היא תמיד מלאה.", c:"food"},
      {e:"He couldn't have done it alone.", h:"לא ייתכן שהוא עשה את זה לבד.", c:"work"},
      {e:"She must have worked here for years.", h:"היא בטח עובדת פה כבר שנים.", c:"work"},
      {e:"It must be really cold there now.", h:"בטח ממש קר שם עכשיו.", c:"travel"},
      {e:"The app must have updated overnight.", h:"האפליקציה בטח התעדכנה בלילה.", c:"tech"},
      {e:"You can't be serious!", h:"אתה לא רציני!", c:"feel"},
      {e:"They must have got lost.", h:"הם בטח הלכו לאיבוד.", c:"travel"},
      {e:"The cake must have taken hours to make.", h:"להכין את העוגה הזאת בטח לקח שעות.", c:"food"},
      {e:"He must have studied a lot.", h:"הוא בטח למד הרבה.", c:"learn"}
    ]
  },
  {
    id: "mgh",
    name: "אולי קרה: might have, may have",
    tag: "She might have missed the bus. / It could have been worse.",
    goal: "לנחש אפשרויות כשלא בטוחים: אולי קרה, אולי לא, ואולי קורה עכשיו.",
    train: [["She","subj","מי"],["might have","have","אולי"],["missed","v3","צורה שלישית"],["the bus","rest","השאר"]],
    hint: ["אולי קרה, לא בטוח? might have / may have / could have + צורה שלישית","אולי לא קרה? might not have / may not have. (couldn't have = בטוח שלא)","אולי עכשיו? might be / could be (She might be in a meeting)","must have = כמעט בטוח. might have = אולי, בערך חצי"],
    dis: ["must","maybe","will","to"],
    chunks: [
      {e:"He might have …", h:"אולי הוא …"},
      {e:"It might have been …", h:"אולי זה היה …"},
      {e:"She may have …", h:"ייתכן שהיא …"},
      {e:"It could have been worse.", h:"זה היה יכול להיות גרוע יותר."},
      {e:"He might not have …", h:"אולי הוא לא …"},
      {e:"She might be …", h:"אולי היא … (עכשיו)"},
      {e:"It could be …", h:"זה יכול להיות …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "might have + הצורה השלישית הוא ״אולי…״ על משהו שכבר קרה. אין מספיק סימנים, ולכן רק מעלים אפשרות: She's late. She might have missed the bus (היא מאחרת. אולי היא פספסה את האוטובוס)."
      ]},
      {h:"איך בונים את זה", p:[
        "§might / may / could + have + V3 (אולי קרה)",
        "§might not / may not + have + V3 (אולי לא קרה)",
        "§might / could + be + … (אולי עכשיו)","דוגמה לכל שורה: He might have missed the bus (אולי הוא פספס את האוטובוס). She may not have seen it (אולי היא לא ראתה את זה). They could be in a meeting (אולי הם בפגישה עכשיו). שלוש המילים אומרות ״אולי״, ורק have אומר אם מדובר במה שכבר קרה."
      ]},
      {h:"might, may, could", p:[
        "might, may ו־could מתחלפים כמעט בחופשיות, וכולם ״אולי״. may רשמי קצת יותר, ו־might הוא הנפוץ בדיבור.",
        "ל־could have יש גם משמעות שנייה, ״היה יכול לקרות, ולמזלנו לא קרה״: It could have been worse (זה היה יכול להיות גרוע יותר)."
      ]},
      {h:"השלילה: זהירות", p:[
        "might not have הוא ״אולי לא״: He might not have seen it (אולי הוא לא ראה את זה). אתה לא יודע.",
        "couldn't have הוא ״בטוח שלא״: He couldn't have seen it (לא ייתכן שהוא ראה את זה). אתה בטוח, בדיוק כמו עם can't have.",
        "שני המשפטים נראים כמעט זהים, אבל הראשון הוא ספק והשני הוא ביטחון מלא. אם תתבלבל ביניהם, השומע יבין שאתה בטוח במשהו שרק ניחשת."
      ]},
      {h:"סולם הביטחון", p:[
        "מהבטוח ביותר ועד הבטוח שלא: must have (כמעט בטוח שכן), probably (כנראה), might / may / could have (אולי כן), might not have (אולי לא), can't / couldn't have (בטוח שלא).",
        "בישיבת עבודה הסולם הזה עוזר לומר בדיוק כמה אתה בטוח. The server might have crashed לא מחייב אותך, ו־The server must have crashed כבר כן."
      ]},
      {h:"maybe או might", p:[
        "Maybe he forgot ו־He might have forgotten אומרים אותו דבר: ״אולי הוא שכח״.",
        "ההבדל הוא במבנה. maybe בא בתחילת המשפט, ואחריו משפט רגיל לגמרי. might בא באמצע, אחרי מי שעושה. לא מערבבים אותם: אין He maybe have forgotten."
      ]},
      {h:"על עכשיו ועל העתיד", p:[
        "על מה שקורה עכשיו אומרים might be, בלי have: She might be in a meeting (אולי היא בישיבה).",
        "על העתיד אומרים might והפועל כמו במילון: It might rain later (אולי ירד גשם אחר כך)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אולי הוא שכח״ יוצא Maybe he forgot. זה נכון לגמרי ואפשר להמשיך לומר את זה. הכלי הזה נותן לך דרך נוספת, שנשמעת שקולה יותר: He might have forgotten.",
        "הטעות הנפוצה היא לשים עבר רגיל מיד אחרי might: He might forgot. כשמדברים על העבר, אחרי might באים תמיד have והצורה השלישית: might have forgotten."
      ]}
    ],
    bridges: [
      {h:"אולי היא פספסה את האוטובוס", e:"She might have missed the bus.", n:"״אולי״ על העבר הוא might have ואחריו צורה שלישית. אין לי סימן חזק, אני רק מנחש."},
      {h:"אולי הוא לא ראה את ההודעה", e:"He might not have seen the message.", n:"ה־not נכנס בין might ל־have: might not have seen."},
      {h:"ייתכן שהם כבר יצאו", e:"They may have left already.", n:"may ו־might כמעט זהות. may נשמעת קצת יותר רשמית, ומתאימה למייל."},
      {h:"זה היה יכול להיות גרוע יותר", e:"It could have been worse.", n:"כך מרגיעים: היה יכול להיות אסון, ולא קרה. worse הוא ״יותר גרוע״."},
      {h:"אולי היא בישיבה", e:"She might be in a meeting.", n:"ה״אולי״ הוא על עכשיו, ולכן בלי have: might be."},
      {h:"אולי זה היה דן", e:"It might have been Dan.", n:"״אולי זה היה״ הוא It might have been. been היא הצורה השלישית של be."}
    ],
    pairs: [
      {a:["He must have forgotten.","הוא בטח שכח."], b:["He might have forgotten.","אולי הוא שכח."], w:"must: אתה כמעט בטוח, כי יש סימן (הטלפון שלו נשאר על השולחן). might: חצי חצי, סתם אפשרות אחת מכמה. אחרי שניהם בא have והצורה השלישית, ולכן ההבדל היחיד הוא במידת הביטחון שלך."},
      {a:["He might not have seen it.","אולי הוא לא ראה את זה."], b:["He couldn't have seen it.","לא ייתכן שהוא ראה את זה."], w:"might not have: אולי לא ראה, אני לא יודע. couldn't have: אין מצב שראה, למשל כי הוא היה בטיסה."},
      {same:1, a:["Maybe she left early.","אולי היא יצאה מוקדם."], b:["She might have left early.","ייתכן שהיא יצאה מוקדם."], w:"אותה משמעות, שתי דרכים. maybe בא בתחילת המשפט ואחריו עבר פשוט. might have נכנס לתוך המשפט."},
      {a:["It could have been worse.","זה היה יכול להיות גרוע יותר (ולא היה)."], b:["It could be worse.","זה יכול להיות גרוע יותר (עכשיו)."], w:"could have been: על משהו שכבר נגמר. could be: על המצב עכשיו, כמו ״לא נורא, יש גרוע מזה״."}
    ],
    examples: [
      {e:"She might have missed the bus.", h:"אולי היא פספסה את האוטובוס.", c:"daily"},
      {e:"He might not have seen the message.", h:"אולי הוא לא ראה את ההודעה.", c:"tech"},
      {e:"They may have left already.", h:"ייתכן שהם כבר יצאו.", c:"work"},
      {e:"It could have been worse.", h:"זה היה יכול להיות גרוע יותר.", c:"feel"},
      {e:"She might be in a meeting.", h:"אולי היא בישיבה.", c:"work"},
      {e:"It might have been Dan.", h:"אולי זה היה דן.", c:"work"},
      {e:"I might have left my phone at the café.", h:"אולי השארתי את הטלפון בבית הקפה.", c:"tech"},
      {e:"The email may have gone to spam.", h:"ייתכן שהמייל הלך לספאם.", c:"tech"},
      {e:"He could have taken the wrong train.", h:"אולי הוא עלה על הרכבת הלא נכונה.", c:"travel"},
      {e:"They might not have received the invitation.", h:"אולי הם לא קיבלו את ההזמנה.", c:"friends"},
      {e:"It might rain later.", h:"אולי ירד גשם אחר כך.", c:"daily"},
      {e:"You may have heard about our new product.", h:"ייתכן ששמעתם על המוצר החדש שלנו.", c:"work"},
      {e:"She could be right.", h:"ייתכן שהיא צודקת.", c:"learn"},
      {e:"The shop might be closed today.", h:"אולי החנות סגורה היום.", c:"fun"},
      {e:"We might have met before.", h:"אולי כבר נפגשנו פעם.", c:"friends"},
      {e:"The file may have been deleted.", h:"ייתכן שהקובץ נמחק.", c:"tech"},
      {e:"He might have been sick.", h:"אולי הוא היה חולה.", c:"feel"},
      {e:"It could have been an accident.", h:"אולי זו הייתה תאונה.", c:"daily"},
      {e:"They might be waiting for us outside.", h:"אולי הם מחכים לנו בחוץ.", c:"friends"},
      {e:"I may have made a mistake in the report.", h:"ייתכן שטעיתי בדוח.", c:"work"},
      {e:"The kids might have eaten all the cookies.", h:"אולי הילדים אכלו את כל העוגיות.", c:"food"},
      {e:"She might not have understood the question.", h:"אולי היא לא הבינה את השאלה.", c:"learn"},
      {e:"The price could go up next month.", h:"המחיר עלול לעלות בחודש הבא.", c:"fun"},
      {e:"He may have forgotten his password.", h:"ייתכן שהוא שכח את הסיסמה.", c:"tech"},
      {e:"It might have been the best day of my life.", h:"אולי זה היה היום הכי טוב בחיים שלי.", c:"feel"},
      {e:"They could have gone to the beach.", h:"אולי הם הלכו לים.", c:"fun"},
      {e:"The restaurant might be full on Friday.", h:"אולי המסעדה תהיה מלאה ביום שישי.", c:"food"},
      {e:"You might have read his book.", h:"אולי קראת את הספר שלו.", c:"learn"},
      {e:"Dana may not have known about the change.", h:"ייתכן שדנה לא ידעה על השינוי.", c:"work"},
      {e:"The flight might be delayed.", h:"אולי הטיסה תתעכב.", c:"travel"},
      {e:"He might have been joking.", h:"אולי הוא צחק.", c:"friends"},
      {e:"Someone could have seen us.", h:"מישהו היה יכול לראות אותנו.", c:"daily"}
    ]
  }
  ],
  traps: [
    {t:"mh", h:"הם בטח יצאו.", w:"They must left.", o:["They must have left.","They must left.","They must to have left."],
     y:"מסקנה על העבר: must have + צורה שלישית: They must have left. must left מדלג על have, ובלי have זה לא מדבר על העבר. אחרי must אין to."},
    {t:"mh", h:"לא ייתכן שהוא ראה את זה.", w:"He mustn't see it.", o:["He can't have seen it.","He mustn't see it.","He must not saw it."],
     y:"״בטוח שלא״ במסקנה: can't have (או couldn't have) + צורה שלישית. He mustn't see it פירושו ״אסור לו לראות את זה״, ולא מסקנה. must not saw מערבב שני מבנים."},
    {t:"mh", h:"אתה בטח עייף.", w:"You must to be tired.", o:["You must be tired.","You must to be tired.","You must are tired."],
     y:"מסקנה על עכשיו: must be + תיאור: You must be tired. אחרי must אין to, ואחריו בא be בבסיס, לא are. בעברית ״בטח״ לא משנה את הפועל, ולכן קל להוסיף מילים מיותרות."},
    {t:"mh", h:"בטח ירד גשם בלילה.", w:"It must rain last night.", o:["It must have rained last night.","It must rain last night.","It must rained last night."],
     y:"על העבר (last night): must have + צורה שלישית: It must have rained. It must rain מדבר על חובה או על עכשיו, ולא מתחבר ל־last night. must rained חסר have. המילה last night היא הרמז: היא מחייבת have, שמעביר את הניחוש לעבר."},
    {t:"mh", h:"זה בטח היה קשה.", w:"It must be hard.", o:["It must have been hard.","It must be hard.","It must was hard."],
     y:"על משהו שכבר קרה: must have been. It must be hard מדבר על עכשיו (זה בטח קשה לך עכשיו). must was לא קיים: אחרי must בא בסיס."},
    {t:"mh", h:"מישהו בטח לקח את העט שלי.", w:"Someone must have took my pen.", o:["Someone must have taken my pen.","Someone must have took my pen.","Someone must took my pen."],
     y:"אחרי have באה הצורה השלישית: taken. took היא הצורה השנייה (עבר פשוט), והיא לא באה אחרי have. must took מדלג על have. must have = ״בטח״, מסקנה לפי סימנים."},
    {t:"mgh", h:"אולי היא פספסה את האוטובוס.", w:"She might missed the bus.", o:["She might have missed the bus.","She might missed the bus.","She might to have missed the bus."],
     y:"״אולי״ על העבר הוא might have ואחריו הצורה השלישית: missed. ב־She might missed חסר have. ב־might to have נכנס to מיותר: אחרי might, כמו אחרי can ו־should, אף פעם אין to."},
    {t:"mgh", h:"אולי הוא לא ראה את ההודעה.", w:"He couldn't have seen the message.", o:["He might not have seen the message.","He couldn't have seen the message.","He might have not saw the message."],
     y:"״אולי לא״: might not have + צורה שלישית. couldn't have פירושו ״לא ייתכן״, בטוח שלא, וזה חזק מדי כשאתה רק מנחש. ו־saw היא הצורה השנייה, לא השלישית (seen)."},
    {t:"mgh", h:"אולי הוא שכח.", w:"Maybe he has forget.", o:["He might have forgotten.","Maybe he has forget.","He might forgot."],
     y:"שתי דרכים נכונות: Maybe he forgot, או He might have forgotten. Maybe he has forget מערבב מבנים: אחרי has באה צורה שלישית (forgotten). might forgot חסר have."},
    {t:"mgh", h:"זה היה יכול להיות גרוע יותר.", w:"It could be worse.", o:["It could have been worse.","It could be worse.","It could was worse."],
     y:"על משהו שכבר קרה: could have been worse (היה אפשר שיהיה גרוע יותר, ולא היה). It could be worse מדבר על עכשיו. could was לא קיים: אחרי could בא בסיס."},
    {t:"mgh", h:"ייתכן שהם כבר יצאו.", w:"They may already left.", o:["They may have left already.","They may already left.","They may have leave already."],
     y:"״ייתכן שהם כבר יצאו״ הוא may have left already. ב־may already left חסר have. ב־may have leave יש have, אבל הפועל נשאר כמו במילון, וצריך את הצורה השלישית: left."},
    {t:"mgh", h:"אולי היא בישיבה (עכשיו).", w:"She might have been in a meeting now.", o:["She might be in a meeting.","She might have been in a meeting now.","She mights be in a meeting."],
     y:"now אומר שהניחוש הוא על עכשיו, ולכן might be. might have been מדבר על ישיבה שכבר הייתה, ולכן הוא סותר את now. mights לא קיים: might לא מקבל s גם עם she."}
  ],
  choose: [
    {t:"mh", s:"They must have ___ already.", o:["left","leave","leaving"], y:"התשובה: left. must have + צורה שלישית: left. leave הוא הבסיס, ו־leaving לא בא אחרי have כאן."},
    {t:"mh", s:"He ___ have seen it. He was in London.", o:["can't","isn't","doesn't"], y:"התשובה: can't. בטוח שלא, לפי הסימן (הוא היה בלונדון): can't have. isn't have ו־doesn't have seen שגויים: לפני have + צורה שלישית בא כאן רק קרון כמו can't, might או must."},
    {t:"mh", s:"You must ___ tired after the flight.", o:["be","are","to be"], y:"התשובה: be. מסקנה על עכשיו: must be. אחרי must בא בסיס בלי to, ולכן לא are ולא to be. must have = ״בטח״, מסקנה לפי סימנים."},
    {t:"mh", s:"It must have ___ last night.", o:["rained","rain","rains"], y:"התשובה: rained. must have + צורה שלישית, על העבר (last night). rain ו־rains לא באים אחרי have."},
    {t:"mh", s:"It must have ___ a hard decision.", o:["been","be","was"], y:"התשובה: been. אחרי have באה הצורה השלישית של be: been. be ו־was לא באים אחרי have. must have = ״בטח״, מסקנה לפי סימנים."},
    {t:"mh", s:"That ___ be right. Let me check again.", o:["can't","isn't","don't"], y:"התשובה: can't. ״זה לא יכול להיות נכון״: can't be. isn't לא בא לפני be (או That isn't right, או That can't be right), ו־don't be הוא פקודה (״אל תהיה״)."},
    {t:"mh", s:"Someone must have ___ my pen.", o:["taken","took","take"], y:"התשובה: taken. אחרי have באה הצורה השלישית של take: taken. took היא הצורה השנייה, ו־take הבסיס."},
    {t:"mgh", s:"She might have ___ the bus.", o:["missed","miss","missing"], y:"התשובה: missed. אחרי might have באה הצורה השלישית. miss היא צורת המילון, ו־missing היא הצורה עם ing. שתיהן לא באות אחרי have. המשמעות: אולי היא פספסה את האוטובוס."},
    {t:"mgh", s:"He might ___ have seen the message.", o:["not","don't","no"], y:"התשובה: not. ״אולי הוא לא ראה״ הוא might not have seen. might לא צריך את don't, כי הוא מקבל not בעצמו. no בא רק לפני שם (no message), ולא בתוך הפועל."},
    {t:"mgh", s:"It could have ___ worse.", o:["been","be","was"], y:"התשובה: been. אחרי could have באה הצורה השלישית של be, והיא been. be היא צורת המילון, ו־was היא העבר הפשוט. המשפט כולו הוא דרך להרגיע: היה יכול להיות גרוע יותר."},
    {t:"mgh", s:"She ___ be in a meeting right now.", o:["might","might have","mights"], y:"התשובה: might. right now אומר שהניחוש הוא על עכשיו, ולכן might be. might have מדבר על העבר, ו־might have be הוא גם צורה שלא קיימת. mights לא קיים, כי might לא מקבל s."},
    {t:"mgh", s:"The email ___ have gone to spam.", o:["may","may to","mays"], y:"התשובה: may. ״ייתכן שהמייל הלך לספאם״. אחרי may אין to, ולכן may to have שגוי. may לא מקבל s, גם כשהנושא הוא דבר אחד כמו the email, ולכן mays לא קיים."},
    {t:"mgh", s:"___ he forgot. Let's call him.", o:["Maybe","Might","May have"], y:"התשובה: Maybe. בתחילת משפט, עם עבר רגיל (forgot): Maybe. Might he forgot ו־May have he forgot שגויים."},
    {t:"mgh", s:"It ___ rain later. Take an umbrella.", o:["might","might have","must have"], y:"התשובה: might. later אומר שמדובר בעתיד, ולכן might ואחריו הפועל כמו במילון: might rain. might have ו־must have מדברים על העבר, וצריכים אחריהם צורה שלישית (rained)."}
  ],
  meaning: [
    {t:"mh", e:"They must have left.", o:["הם בטח יצאו (אני כמעט בטוח)","הם חייבים לצאת","אולי הם יצאו"], y:"must have + צורה שלישית: מסקנה בטוחה על העבר. ״חייבים לצאת״ הוא They must leave, ו״אולי״ הוא might have."},
    {t:"mh", e:"He can't have seen it.", o:["לא ייתכן שהוא ראה את זה","אסור לו לראות את זה","הוא לא יכול לראות את זה עכשיו"], y:"can't have + צורה שלישית: בטוח שלא קרה. ״אסור לו לראות״ הוא He mustn't see it, ו״לא יכול לראות עכשיו״ הוא He can't see it."},
    {t:"mh", e:"You must be tired.", o:["אתה בטח עייף","אתה חייב להיות עייף","היית עייף"], y:"must be כאן הוא מסקנה, לא חובה: אני מבין שאתה עייף. ״היית עייף״ הוא You were tired, או You must have been tired. ״אתה חייב להיות עייף״ לא הגיוני, כי אי אפשר לחייב מישהו להיות עייף. זה הסימן שמדובר במסקנה."},
    {t:"mh", e:"It must have been expensive.", o:["זה בטח היה יקר","זה חייב להיות יקר","זה יהיה יקר"], y:"must have been: מסקנה על העבר. ״חייב להיות יקר״ הוא דרישה, ו״יהיה יקר״ הוא It will be expensive."},
    {t:"mgh", e:"She might have missed the bus.", o:["אולי היא פספסה את האוטובוס","היא בטח פספסה את האוטובוס","היא תפספס את האוטובוס"], y:"might have + צורה שלישית: אולי, לא בטוח. ״בטח פספסה״ הוא must have missed, ו״תפספס״ הוא will miss."},
    {t:"mgh", e:"He might not have seen it.", o:["אולי הוא לא ראה את זה","לא ייתכן שהוא ראה את זה","הוא לא יראה את זה"], y:"might not have אומר ״אולי לא״: אני לא יודע אם הוא ראה. ״לא ייתכן שהוא ראה״ הוא He can't have seen it, וזה בטוח. ״הוא לא יראה את זה״, על העתיד, הוא He won't see it."},
    {t:"mgh", e:"It could have been worse.", o:["זה היה יכול להיות גרוע יותר (ולא היה)","זה היה גרוע מאוד","זה יהיה גרוע יותר"], y:"could have been מדבר על אפשרות שלא קרתה: היה יכול להיות גרוע יותר, ויצאנו בזול. ״זה היה גרוע מאוד״ הוא It was very bad. ״זה יהיה גרוע יותר״ הוא It will be worse."},
    {t:"mgh", e:"She might be in a meeting.", o:["אולי היא בישיבה עכשיו","היא הייתה בישיבה","היא חייבת להיות בישיבה"], y:"might be: אולי, על עכשיו. ״הייתה בישיבה״ הוא She was in a meeting, ו״חייבת״ הוא She must be."}
  ],
  scene: {
    who: "Ben · the client is late",
    intro: "הלקוח לא הגיע לפגישה, ולא עונה לטלפון. בן, מהצוות, מנסה להבין איתך מה קרה. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: must have לניחוש בטוח, might have ל״אולי״, can't have ל״לא ייתכן״, ו־might be על עכשיו.",
    q: [
      {e:"The client is twenty minutes late. What do you think happened?", h:"נחש: אולי הוא תקוע בפקקים.", m:"He might be stuck in traffic."},
      {e:"But he isn't answering his phone either.", h:"נחש: אולי הסוללה שלו נגמרה.", m:"His phone might have died."},
      {e:"Did we send him the right address?", h:"אמור שבטוח שכן: שלחתם אותה פעמיים.", m:"He must have got it. We sent it twice."},
      {e:"Could he have forgotten about the meeting?", h:"אמור שלא ייתכן: הוא אישר אתמול.", m:"He can't have forgotten. He confirmed yesterday."},
      {e:"Look, I just got an email from him.", h:"אמור שהוא בטח שלח אותו מהדרך.", m:"He must have sent it on his way."},
      {e:"He says he's at our other office!", h:"הסק שהוא בטח התבלבל בין המשרדים.", m:"He must have mixed up the offices."}
    ]
  }
});
