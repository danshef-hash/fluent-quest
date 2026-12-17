/* World 3, unit 6: what was done, not who did it. Passive in the present and past (is made, was built), and with will, have, modals and being (will be sent, has been fixed, can be done, is being repaired). */
window.UNITS.push({
  id: "u3f", world: 3, order: 6,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "מה נעשה, ולא מי עשה",
  story: "המערכת של לקוח חשוב נפלה בבוקר, ומר גרנט מתקשר, כועס. צריך להסביר מה קרה, מה כבר תוקן ומה ייעשה, בלי להאשים אף אחד. בסוף היחידה תדווח כמו איש מקצוע: The issue has been fixed. A new system will be installed.",
  goals: [
    "להגיד מה נעשה בלי להגיד מי: The house was built in 1920. My bike was stolen.",
    "להשתמש בביטויים הקבועים: I was born… It's made in… What is this called?",
    "לשאול ולשלול בסביל: Where was it made? The email wasn't sent.",
    "לדווח על מה שכבר נעשה ומה ייעשה: The bug has been fixed. It will be sent tomorrow.",
    "להגיד מה אפשר או חייבים לעשות: This can be done online. The form must be signed."
  ],
  coach: "World 3 (B1), unit 'Passive': be + past participle in the present (is / are made, cleaned, spoken, included, called) and past (was / were built, stolen, born, invited, cancelled, delayed), by + agent only when useful, questions and negatives with be (Where was it made? It wasn't sent), common fixed passives (I was born, It's called, It's made of / in, I was told, It's included, It's located); passive with other forms: will be + V3, has / have been + V3, can / must / should be + V3, is / are being + V3 (in progress); professional, non-blaming reports (The issue has been resolved; Mistakes were made; Your request will be handled). Typical Hebrew-speaker errors (Hebrew uses one-word nif'al / pu'al forms): 'The house built in 1920', 'I born in', 'My bike stole', 'was build', 'The email didn't sent', 'Where it was taken?', subjectless 'Speak English here', 'It will send tomorrow', 'The bug has fixed', 'Can do it online', 'The road is repairing', 'The form must sign'.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "pas",
    name: "סביל: It's made in…",
    tag: "is made / was built / were invited",
    goal: "להגיד מה נעשה, כשמי שעשה לא חשוב, לא ידוע, או ברור מעצמו.",
    train: [["This phone","subj","מה"],["was","be","be בעבר"],["made","v3","צורה שלישית"],["in China","rest","השאר"]],
    hint: ["חשוב מה נעשה, ולא מי? be + צורה שלישית (It was built in 1990)","הזמן עובר ל־be: is / are בהווה, was / were בעבר. הצורה השלישית לא משתנה","רוצים להגיד מי עשה? by בסוף: It was written by a student","שאלה: be קופץ (Where was it made?). שלילה: not אחרי be (It wasn't sent)"],
    dis: ["did","does","make","from"],
    chunks: [
      {e:"It's made in …", h:"זה מיוצר ב…"},
      {e:"It was built in …", h:"זה נבנה ב…"},
      {e:"I was born in …", h:"נולדתי ב…"},
      {e:"What is this called?", h:"איך קוראים לזה?"},
      {e:"It was written by …", h:"זה נכתב על ידי …"},
      {e:"I was told to …", h:"אמרו לי ל…"},
      {e:"Is … included?", h:"… כלול?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "לפעמים לא חשוב מי עשה, אלא מה נעשה. בעברית אומרים ״הבית נבנה״ במקום ״מישהו בנה את הבית״, וגם באנגלית יש לזה צורה: This house was built in 1920 (הבית הזה נבנה ב־1920). Coffee is grown in Brazil (קפה גדל בברזיל, כלומר מגדלים אותו שם).",
        "המשפט נפתח בדבר עצמו (הבית, הקפה), ולא באדם. לצורה הזאת קוראים ״סביל״, או passive באנגלית."
      ]},
      {h:"איך בונים את זה", p:[
        "§מה + am / is / are + V3 (הווה)",
        "§מה + was / were + V3 (עבר)",
        "be אומר מתי זה קורה, והצורה השלישית אומרת מה נעשה. רק be משתנה: is made (מיוצר), was made (יוצר), were made (יוצרו, רבים). made נשאר אותו דבר."
      ]},
      {h:"מתי משתמשים", p:[
        "כשלא יודעים מי עשה: My bike was stolen (האופניים שלי נגנבו). אם היינו יודעים מי, היינו אומרים את שמו.",
        "כשזה לא חשוב: The room is cleaned every day (החדר מנוקה כל יום). לא משנה מי מנקה.",
        "כשזה ברור מעצמו: He was arrested (הוא נעצר). כולם מבינים שהמשטרה עשתה את זה.",
        "את הצורה הזאת פוגשים הרבה בחדשות, בהוראות שימוש, במיילים של חברות ובשלטים. לכן כדאי לזהות אותה, גם אם בדיבור משתמשים בה פחות."
      ]},
      {h:"by: מי עשה", p:[
        "אם בכל זאת רוצים לומר מי עשה, מוסיפים בסוף by: The book was written by a teacher (הספר נכתב על ידי מורה). The photo was taken by my son (הבן שלי צילם את התמונה).",
        "מוסיפים by רק כשזה מעניין. אין טעם לומר The room is cleaned by someone."
      ]},
      {h:"שאלה ושלילה", p:[
        "be מתנהג כמו תמיד. בשאלה הוא קופץ קדימה: Where was it made? (איפה זה יוצר?) Is breakfast included? (ארוחת הבוקר כלולה?) בשלילה not בא אחריו: It wasn't sent (זה לא נשלח).",
        "אין כאן did ואין does, כי be עושה את העבודה לבדו. לכן Where did it made? ו־It didn't sent שגויים."
      ]},
      {h:"ביטויים קבועים בסביל", p:[
        "יש ביטויים שכמעט תמיד באים בצורה הזאת: I was born in… (נולדתי ב…). It's called… (קוראים לזה…). It's made of wood (זה עשוי מעץ). It's made in China (זה מיוצר בסין).",
        "ועוד כמה: I was told… (אמרו לי ש…). We were invited… (הוזמנו…). It's included (זה כלול). It's located in… (זה נמצא ב…). כדאי ללמוד כל אחד מהם כמשפט שלם, בלי לפרק אותו בכל פעם."
      ]},
      {h:"״אומרים״, ״מדברים״", p:[
        "בעברית אפשר לומר ״מדברים פה אנגלית״ בלי לציין מי. באנגלית משפט חייב להתחיל במישהו או במשהו, ולכן אומרים English is spoken here, או בפשטות They speak English here. They הוא כאן ״אנשים״, לא קבוצה מסוימת."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית מספיקה מילה אחת: נבנה, נגנב, נכתב, נולד. באנגלית צריך תמיד שתיים: be והצורה השלישית, למשל was built.",
        "לכן קל לשכוח את הראשונה, ויוצא The house built in 1920 או I born in Jerusalem. בלי was המשפט שבור.",
        "טעות נוספת היא לשים את הפועל כמו במילון: was build. אחרי be באה תמיד הצורה השלישית: was built."
      ]}
    ],
    bridges: [
      {h:"הבית נבנה ב־1920", e:"The house was built in 1920.", n:"לבית לא איכפת מי בנה אותו, ולכן מתחילים בו. ״נבנה״ הוא שתי מילים: was built."},
      {h:"האופניים שלי נגנבו", e:"My bike was stolen.", n:"האופניים ברבים בעברית. באנגלית bike הוא אחד, ולכן was. לא ידוע מי גנב, ולכן לא אומרים."},
      {h:"זה מיוצר בסין", e:"It's made in China.", n:"נכון גם היום, ולכן is ולא was. made הוא הצורה השלישית של make."},
      {h:"נולדתי בירושלים", e:"I was born in Jerusalem.", n:"״נולדתי״ הוא תמיד I was born: אמא ילדה, ואתה ״נולדת״ על ידה."},
      {h:"ארוחת בוקר כלולה?", e:"Is breakfast included?", n:"is עובר לפני breakfast. included הוא ״כלול״."},
      {h:"הספר נכתב על ידי מורה", e:"The book was written by a teacher.", n:"by היא ״על ידי״. מוסיפים אותה רק כשחשוב לדעת מי עשה."}
    ],
    pairs: [
      {a:["Someone stole my bike.","מישהו גנב לי את האופניים."], b:["My bike was stolen.","האופניים שלי נגנבו."], w:"המשפט הראשון מתחיל במישהו, למרות שלא יודעים מי. השני מתחיל באופניים, במה שחשוב לך, ולכן הוא טבעי יותר כאן."},
      {a:["They clean the room every day.","מנקים את החדר כל יום."], b:["The room is cleaned every day.","החדר מנוקה כל יום."], w:"they בראשון הוא ״מישהו, הצוות״. בשני העובדים נעלמים, והחדר במרכז. כך כותבים בשלטים ובאתרים של מלונות."},
      {a:["It was built in 1920.","זה נבנה ב־1920."], b:["It was built by my grandfather.","זה נבנה על ידי סבא שלי."], w:"in אומרת מתי, ו־by אומרת מי. רוב המשפטים בסביל בלי by, כי לא חשוב מי עשה."},
      {a:["The email was sent.","המייל נשלח."], b:["The email wasn't sent.","המייל לא נשלח."], w:"כדי לשלול מוסיפים not אחרי was. didn't לא מתאים, כי הפועל הראשי כאן הוא was."}
    ],
    examples: [
      {e:"This phone was made in China.", h:"הטלפון הזה יוצר בסין.", c:"tech"},
      {e:"The house was built in 1920.", h:"הבית נבנה ב־1920.", c:"home"},
      {e:"My bike was stolen last night.", h:"האופניים שלי נגנבו אתמול בלילה.", c:"daily"},
      {e:"I was born in Jerusalem.", h:"נולדתי בירושלים.", c:"home"},
      {e:"Is breakfast included?", h:"ארוחת הבוקר כלולה?", c:"travel"},
      {e:"English is spoken all over the world.", h:"מדברים אנגלית בכל העולם.", c:"learn"},
      {e:"The meeting was cancelled.", h:"הישיבה בוטלה.", c:"work"},
      {e:"The room is cleaned every day.", h:"החדר מנוקה כל יום.", c:"travel"},
      {e:"The book was written by a teacher.", h:"הספר נכתב על ידי מורה.", c:"learn"},
      {e:"What is this called in English?", h:"איך קוראים לזה באנגלית?", c:"learn"},
      {e:"Coffee is grown in Brazil.", h:"מגדלים קפה בברזיל.", c:"food"},
      {e:"We were invited to the wedding.", h:"הוזמנו לחתונה.", c:"friends"},
      {e:"The email wasn't sent.", h:"המייל לא נשלח.", c:"tech"},
      {e:"The bridge was closed for repairs.", h:"הגשר נסגר לתיקונים.", c:"travel"},
      {e:"Where were these photos taken?", h:"איפה צולמו התמונות האלה?", c:"fun"},
      {e:"The results are published every Monday.", h:"התוצאות מתפרסמות כל יום שני.", c:"work"},
      {e:"I was told to wait here.", h:"אמרו לי לחכות פה.", c:"daily"},
      {e:"The pizza was delivered late.", h:"הפיצה הגיעה באיחור.", c:"food"},
      {e:"Our flight was delayed.", h:"הטיסה שלנו התעכבה.", c:"travel"},
      {e:"The windows are opened every morning.", h:"פותחים את החלונות כל בוקר.", c:"home"},
      {e:"He was hired last month.", h:"הוא התקבל לעבודה בחודש שעבר.", c:"work"},
      {e:"This song was written in 1975.", h:"השיר הזה נכתב ב־1975.", c:"fun"},
      {e:"The data is stored in the cloud.", h:"המידע נשמר בענן.", c:"tech"},
      {e:"The thief was caught.", h:"הגנב נתפס.", c:"daily"},
      {e:"Smoking isn't allowed here.", h:"אסור לעשן פה.", c:"daily"},
      {e:"These cars are made in Germany.", h:"המכוניות האלה מיוצרות בגרמניה.", c:"tech"},
      {e:"The decision was made yesterday.", h:"ההחלטה התקבלה אתמול.", c:"work"},
      {e:"I wasn't invited.", h:"לא הזמינו אותי.", c:"feel"},
      {e:"The bread is baked every morning.", h:"הלחם נאפה כל בוקר.", c:"food"},
      {e:"Was the package delivered?", h:"החבילה נמסרה?", c:"home"},
      {e:"She was given a prize.", h:"היא קיבלה פרס.", c:"learn", n:"בעברית אומרים ״היא קיבלה״. באנגלית אפשר לפתוח במי שקיבל ולומר was given, ״ניתן לה״."},
      {e:"The office is located in Tel Aviv.", h:"המשרד נמצא בתל אביב.", c:"work"}
    ]
  },
  {
    id: "pasm",
    name: "סביל בכל הזמנים: will be, has been",
    tag: "will be sent / has been fixed / can be done / is being repaired",
    goal: "להגיד מה ייעשה, מה כבר נעשה, ומה אפשר או צריך לעשות, בלי להגיד מי.",
    train: [["The bug","subj","מה"],["has been","have","have + been"],["fixed","v3","צורה שלישית"]],
    hint: ["עתיד: will be + צורה שלישית (It will be sent tomorrow)","כבר נעשה, והתוצאה חשובה עכשיו: has / have been + צורה שלישית","אפשר, חייבים, כדאי: can / must / should be + צורה שלישית","קורה עכשיו, בתהליך: is / are being + צורה שלישית"],
    dis: ["is","did","was","be"],
    chunks: [
      {e:"It will be done by …", h:"זה ייעשה עד …"},
      {e:"It has been fixed.", h:"זה תוקן."},
      {e:"It can be done.", h:"אפשר לעשות את זה."},
      {e:"It must be signed.", h:"חייבים לחתום על זה."},
      {e:"It's being repaired.", h:"זה בתיקון עכשיו."},
      {e:"You'll be told.", h:"יודיעו לך."},
      {e:"It should be checked.", h:"כדאי לבדוק את זה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "זה אותו רעיון של הכלי הקודם (״נשלח״, ״תוקן״), אבל גם לעתיד, לדבר שכבר נעשה, ולדבר שאפשר או צריך לעשות.",
        "הסוף תמיד זהה: צורה כלשהי של be, ואחריה הצורה השלישית. רק ההתחלה משתנה: will be sent (יישלח), has been fixed (תוקן), can be done (אפשר לעשות), is being repaired (נמצא בתיקון)."
      ]},
      {h:"איך בונים את זה", p:[
        "§will be + V3 (עתיד)",
        "§has / have been + V3 (כבר נעשה)",
        "§can / must / should be + V3",
        "§is / are being + V3 (בתהליך, עכשיו)","בכל השורות יש be, והוא זה שמשתנה. הצורה השלישית נשארת אותו דבר: It will be fixed (זה יתוקן). It has been fixed (זה כבר תוקן). It can be fixed (אפשר לתקן את זה). It's being fixed (מתקנים את זה עכשיו). לכן מספיק ללמוד את be, והשאר כבר מוכן."
      ]},
      {h:"will be: עתיד", p:[
        "לעתיד אומרים will be: It will be sent tomorrow (זה יישלח מחר). You'll be told (יגידו לך). The winners will be announced on Friday (הזוכים יוכרזו ביום שישי)."
      ]},
      {h:"has been: כבר נעשה", p:[
        "למשהו שכבר נעשה, והתוצאה שלו חשובה עכשיו, אומרים has been: The bug has been fixed (הבאג תוקן, ועכשיו זה עובד). Your order has been shipped (ההזמנה שלך נשלחה, והיא בדרך).",
        "ככה מדווחים בעבודה: מה כבר נעשה, בלי לומר מי עשה ובלי לומר מתי. אם מוסיפים זמן מדויק, חוזרים ל־was: The bug was fixed yesterday."
      ]},
      {h:"can, must, should", p:[
        "אחרי can, must ו־should שמים be: This can be done online (אפשר לעשות את זה באינטרנט). The form must be signed (חייבים לחתום על הטופס). It should be checked again (כדאי לבדוק את זה שוב). It can't be opened (אי אפשר לפתוח את זה).",
        "למה be ולא is? כי אחרי can, must ו־should הפועל תמיד בא כמו במילון, ובמילון is הוא be."
      ]},
      {h:"being: בתהליך", p:[
        "כשהדבר קורה ממש עכשיו, מוסיפים being: The road is being repaired (הכביש נמצא עכשיו בתיקון). My car is being fixed (מתקנים לי עכשיו את המכונית).",
        "being הוא מה שאומר ״עכשיו, באמצע״. בלעדיו, The road is repaired every year אומר שמתקנים את הכביש כל שנה, ולאו דווקא עכשיו."
      ]},
      {h:"בעבודה ובשירות לקוחות", p:[
        "במיילים של עבודה ושל שירות לקוחות הצורה הזאת נשמעת מקצועית ורגועה: The issue has been resolved (הבעיה נפתרה). Your request will be handled (הבקשה שלך תטופל). Mistakes were made (נעשו טעויות).",
        "כשמשהו השתבש, היא מאפשרת לדבר על הפתרון בלי להצביע על אשם. מצד שני, אם אתה זה שטעה, I made a mistake נשמע ישר יותר."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אפשר לעשות את זה באינטרנט״ לא אומר מי עושה. באנגלית המשפט מתחיל בדבר עצמו: This can be done online. לא Can to do this online.",
        "״יישלח״ הוא מילה אחת, ובאנגלית צריך שלוש: will be sent. כשמשמיטים את be יוצא It will send, שפירושו ״זה ישלח משהו״, כאילו החבילה עצמה שולחת."
      ]}
    ],
    bridges: [
      {h:"זה יישלח מחר", e:"It will be sent tomorrow.", n:"״יישלח״ הוא שלוש מילים: will (עתיד), be, sent (הצורה השלישית)."},
      {h:"הבאג תוקן", e:"The bug has been fixed.", n:"חדשות: תוקן, ועכשיו עובד. has כי הבאג הוא אחד, ואחריו been ו־fixed."},
      {h:"אפשר לעשות את זה אונליין", e:"This can be done online.", n:"״אפשר לעשות״ בלי לומר מי. באנגלית מתחילים בדבר: This can be done."},
      {h:"חייבים לחתום על הטופס", e:"The form must be signed.", n:"״חייבים״ בלי לומר מי. הטופס ״חייב להיות חתום״: must be signed."},
      {h:"מתקנים את הכביש", e:"The road is being repaired.", n:"״מתקנים״ עכשיו, ולכן being. הוא מקביל ל־ing של משפט רגיל."},
      {h:"יודיעו לך", e:"You'll be told.", n:"״יודיעו לך״: אתה במרכז, ולכן You'll be told. הפועל told הוא הצורה השלישית של tell."}
    ],
    pairs: [
      {a:["It was fixed yesterday.","זה תוקן אתמול."], b:["It has been fixed.","זה תוקן (ועכשיו עובד)."], w:"יש זמן שכבר עבר (yesterday)? אומרים was fixed. אין זמן, והעיקר הוא שעכשיו זה עובד? אומרים has been fixed. לכן It has been fixed yesterday שגוי: has been לא מסתדר עם רגע שנגמר."},
      {a:["They will send it.","הם ישלחו את זה."], b:["It will be sent.","זה יישלח."], w:"אותו אירוע בעתיד. בראשון רואים מי ישלח. בשני רואים רק מה יישלח, וזה מתאים למייל רשמי."},
      {a:["The road is repaired.","הכביש מתוקן (מצב)."], b:["The road is being repaired.","הכביש בתיקון עכשיו."], w:"is repaired: התיקון נגמר, הכביש כבר תקין. is being repaired: הפועלים שם עכשיו, ויש פקק."},
      {a:["It can be done.","אפשר לעשות את זה."], b:["It must be done.","חייבים לעשות את זה."], w:"אחרי can, must ו־should המבנה זהה: be ואחריו הצורה השלישית. רק המילה הראשונה משתנה, והיא קובעת אם אפשר, חייבים או כדאי."}
    ],
    examples: [
      {e:"It will be sent tomorrow.", h:"זה יישלח מחר.", c:"work"},
      {e:"The bug has been fixed.", h:"הבאג תוקן.", c:"tech"},
      {e:"This can be done online.", h:"אפשר לעשות את זה אונליין.", c:"tech"},
      {e:"The form must be signed.", h:"חייבים לחתום על הטופס.", c:"work"},
      {e:"The road is being repaired.", h:"מתקנים את הכביש.", c:"travel"},
      {e:"You'll be told when it's ready.", h:"יודיעו לך כשזה יהיה מוכן.", c:"daily"},
      {e:"Your order has been shipped.", h:"ההזמנה שלך נשלחה.", c:"tech"},
      {e:"The winners will be announced on Friday.", h:"הזוכים יוכרזו ביום שישי.", c:"fun"},
      {e:"This should be checked again.", h:"כדאי לבדוק את זה שוב.", c:"work"},
      {e:"My car is being fixed.", h:"הרכב שלי בתיקון.", c:"daily"},
      {e:"All the tickets have been sold.", h:"כל הכרטיסים נמכרו.", c:"fun"},
      {e:"The meeting has been moved to Thursday.", h:"הישיבה הועברה ליום חמישי.", c:"work"},
      {e:"Dinner will be served at eight.", h:"ארוחת הערב תוגש בשמונה.", c:"food"},
      {e:"It can't be opened without a password.", h:"אי אפשר לפתוח את זה בלי סיסמה.", c:"tech"},
      {e:"The house is being painted.", h:"צובעים את הבית.", c:"home"},
      {e:"New rules will be introduced next year.", h:"כללים חדשים ייכנסו בשנה הבאה.", c:"learn"},
      {e:"Has the problem been solved?", h:"הבעיה נפתרה?", c:"work"},
      {e:"The kids must be picked up by four.", h:"חייבים לאסוף את הילדים עד ארבע.", c:"home"},
      {e:"Your request will be handled soon.", h:"הבקשה שלך תטופל בקרוב.", c:"work"},
      {e:"Mistakes have been made.", h:"נעשו טעויות.", c:"work", n:"ככה מודים בטעויות בלי לומר מי עשה אותן. נשמע מקצועי, אבל לפעמים גם כמו התחמקות."},
      {e:"The rooms are being cleaned now.", h:"מנקים את החדרים עכשיו.", c:"travel"},
      {e:"Phones must be turned off during the show.", h:"חייבים לכבות טלפונים במהלך ההופעה.", c:"fun"},
      {e:"The results will be published online.", h:"התוצאות יפורסמו באינטרנט.", c:"learn"},
      {e:"This dish should be eaten hot.", h:"כדאי לאכול את המנה הזאת חמה.", c:"food"},
      {e:"The new office will be opened in May.", h:"המשרד החדש ייפתח במאי.", c:"work"},
      {e:"I've been invited to speak at the conference.", h:"הזמינו אותי לדבר בכנס.", c:"learn"},
      {e:"It can be done in two hours.", h:"אפשר לעשות את זה בשעתיים.", c:"work"},
      {e:"The flight has been cancelled.", h:"הטיסה בוטלה.", c:"travel"},
      {e:"The data will be deleted after 30 days.", h:"המידע יימחק אחרי 30 יום.", c:"tech"},
      {e:"Nothing has been decided yet.", h:"עוד לא הוחלט כלום.", c:"work"},
      {e:"Children must be accompanied by an adult.", h:"ילדים חייבים להיות בליווי מבוגר.", c:"fun"},
      {e:"The documents have been signed.", h:"המסמכים נחתמו.", c:"work"}
    ]
  }
  ],
  traps: [
    {t:"pas", h:"הבית נבנה ב־1920.", w:"The house built in 1920.", o:["The house was built in 1920.","The house built in 1920.","The house was build in 1920."],
     y:"סביל צריך שני חלקים: be + צורה שלישית: was built. בעברית ״נבנה״ היא מילה אחת, ולכן שוכחים את was. build בבסיס אחרי was שגוי: צריך את הצורה השלישית, built."},
    {t:"pas", h:"נולדתי בירושלים.", w:"I born in Jerusalem.", o:["I was born in Jerusalem.","I born in Jerusalem.","I am born in Jerusalem."],
     y:"״נולדתי״ באנגלית בסביל: I was born. בלי was המשפט חסר. am born בהווה לא מתאים לאירוע שכבר קרה; הוא מתאים רק לעובדה כללית (Babies are born every minute). בעברית ״נולדתי״ היא מילה אחת, ולכן קל לשכוח את was."},
    {t:"pas", h:"האופניים שלי נגנבו.", w:"My bike stole.", o:["My bike was stolen.","My bike stole.","My bike was stole."],
     y:"האופניים לא גנבו, גנבו אותם: was stolen (be + צורה שלישית). My bike stole אומר שהאופניים גנבו משהו. stole היא הצורה השנייה, ואחרי was באה השלישית: stolen."},
    {t:"pas", h:"המייל לא נשלח.", w:"The email didn't sent.", o:["The email wasn't sent.","The email didn't sent.","The email not sent."],
     y:"שלילה בסביל: not אחרי be: wasn't sent. did לא בא עם הצורה השלישית, ולכן didn't sent שגוי. בלי be (The email not sent) המשפט חסר פועל."},
    {t:"pas", h:"איפה זה צולם?", w:"Where it was taken?", o:["Where was it taken?","Where it was taken?","Where did it taken?"],
     y:"בשאלה be קופץ לפני מה שקרה לו: Where was it taken? בעברית הסדר לא משתנה, ולכן יוצא Where it was taken. did לא בא עם סביל, ו־did + taken שגוי."},
    {t:"pas", h:"מדברים פה אנגלית.", w:"Speak English here.", o:["English is spoken here.","Speak English here.","Is spoken English here."],
     y:"באנגלית משפט חייב להתחיל במישהו או במשהו. ״מדברים פה אנגלית״: English is spoken here (סביל), או They speak English here. Speak English here הוא פקודה (תדבר!). Is spoken English שם את be במקום הלא נכון."},
    {t:"pasm", h:"זה יישלח מחר.", w:"It will send tomorrow.", o:["It will be sent tomorrow.","It will send tomorrow.","It will sent tomorrow."],
     y:"סביל בעתיד: will be + צורה שלישית: will be sent. It will send אומר שזה ישלח משהו. אחרי will בא בסיס, ולכן will sent שגוי, וצריך be באמצע."},
    {t:"pasm", h:"הבאג תוקן.", w:"The bug has fixed.", o:["The bug has been fixed.","The bug has fixed.","The bug has be fixed."],
     y:"סביל עם have: has been + צורה שלישית: has been fixed. The bug has fixed אומר שהבאג תיקן משהו. אחרי has באה הצורה השלישית של be, שהיא been, ולא be."},
    {t:"pasm", h:"אפשר לעשות את זה אונליין.", w:"Can do it online.", o:["It can be done online.","Can do it online.","It can done online."],
     y:"באנגלית משפט חייב להתחיל במישהו או במשהו, ו״אפשר לעשות את זה״ הוא סביל עם can: It can be done online. ב־Can do it online לא אומרים מי או מה. can done חסר את be: אחרי can בא בסיס, וכאן הבסיס הוא be."},
    {t:"pasm", h:"מתקנים את הכביש עכשיו.", w:"The road is repairing now.", o:["The road is being repaired now.","The road is repairing now.","The road is repaired being now."],
     y:"סביל בתהליך: is being + צורה שלישית: is being repaired. The road is repairing אומר שהכביש מתקן משהו. being בא לפני הצורה השלישית, לא אחריה."},
    {t:"pasm", h:"חייבים לחתום על הטופס.", w:"The form must sign.", o:["The form must be signed.","The form must sign.","The form must signed."],
     y:"חובה בסביל: must be + צורה שלישית: must be signed. The form must sign אומר שהטופס חייב לחתום. אחרי must בא בסיס, ולכן צריך be לפני signed."},
    {t:"pasm", h:"עוד לא הוחלט כלום.", w:"Nothing has decided yet.", o:["Nothing has been decided yet.","Nothing has decided yet.","Nothing was decided yet."],
     y:"סביל עם have: has been decided. Nothing has decided אומר שה״כלום״ החליט. yet מתחבר בדרך כלל ל־have, ולכן was decided yet פחות טבעי. דרך לבדוק: האם ה״כלום״ עשה משהו, או שמישהו לא החליט? מישהו לא החליט, ולכן סביל."}
  ],
  choose: [
    {t:"pas", s:"This phone was ___ in China.", o:["made","make","making"], y:"התשובה: made. סביל: was + צורה שלישית. make הוא הבסיס, ו־was making פירושו ״היה באמצע לייצר״, בפעיל."},
    {t:"pas", s:"I ___ born in 1990.", o:["was","am","did"], y:"התשובה: was. ״נולדתי״: I was born. am born לא מתאים לאירוע שכבר קרה, ו־did לא בא עם born. born תמיד בא אחרי was או were."},
    {t:"pas", s:"Breakfast ___ included in the price.", o:["is","does","has"], y:"התשובה: is. סביל בהווה: is + צורה שלישית. does ו־has לא בונים כאן סביל (has included פירושו ״כלל״, בפעיל)."},
    {t:"pas", s:"The book was written ___ a teacher.", o:["by","from","of"], y:"התשובה: by. מי שעשה, בסביל, בא אחרי by. from ו־of לא מתאימים, גם אם בעברית אומרים ״על ידי״ או ״מ…״."},
    {t:"pas", s:"Where ___ these photos taken?", o:["were","did","was"], y:"התשובה: were. photos ברבים, ובעבר: were. did לא בא עם סביל, ו־was מתאים ליחיד. גם בשאלה, be קופץ לפני מה שקרה לו."},
    {t:"pas", s:"The email ___ sent. Can you check?", o:["wasn't","didn't","not"], y:"התשובה: wasn't. שלילה בסביל: not אחרי be. didn't לא בא עם צורה שלישית, ו־not לבד צריך be לפניו."},
    {t:"pas", s:"What is this ___ in English?", o:["called","call","calling"], y:"התשובה: called. ״איך קוראים לזה?״: What is this called? (סביל). call ו־calling לא בונים את המשמעות הזאת."},
    {t:"pasm", s:"It will be ___ tomorrow.", o:["sent","send","sending"], y:"התשובה: sent. סביל בעתיד: will be + צורה שלישית. send הוא בסיס, ו־will be sending פירושו ״יהיה באמצע לשלוח״, בפעיל."},
    {t:"pasm", s:"The bug has ___ fixed.", o:["been","be","being"], y:"התשובה: been. סביל עם have: has been + צורה שלישית. אחרי has באה הצורה השלישית של be, been. being היה מתאים רק אחרי is: is being fixed, ״בתיקון עכשיו״."},
    {t:"pasm", s:"This form must be ___.", o:["signed","sign","signing"], y:"התשובה: signed. must be + צורה שלישית. sign ו־signing לא בונים סביל אחרי be. הצורה השלישית signed לא משתנה בשום זמן."},
    {t:"pasm", s:"The road is ___ repaired.", o:["being","been","be"], y:"התשובה: being. בתהליך עכשיו: is being + צורה שלישית. is been ו־is be שגויים. בלי being זה מצב: is repaired = כבר מתוקן."},
    {t:"pasm", s:"It ___ be done online.", o:["can","is","has"], y:"התשובה: can. אפשרות בסביל: can be + צורה שלישית. is be ו־has be שגויים: אחרי is ו־has לא בא be בבסיס."},
    {t:"pasm", s:"___ the problem been solved?", o:["Has","Did","Is"], y:"התשובה: Has. שאלה עם has been: has קופץ לפני מה שקרה לו. Did ו־Is לא באים עם been. בתשובה קצרה: Yes, it has."},
    {t:"pasm", s:"Dinner will ___ served at eight.", o:["be","been","being"], y:"התשובה: be. אחרי will בא בסיס, ובסביל זה be: will be served. been ו־being לא באים אחרי will כאן."}
  ],
  meaning: [
    {t:"pas", e:"My bike was stolen.", o:["גנבו לי את האופניים","האופניים שלי גנבו משהו","גנבתי אופניים"], y:"was + צורה שלישית: משהו קרה לאופניים, ולא ידוע מי. ״האופניים גנבו״ הוא My bike stole, וזה לא הגיוני."},
    {t:"pas", e:"English is spoken here.", o:["מדברים פה אנגלית","אנגלית מדברת פה","תדבר פה אנגלית"], y:"סביל בהווה: is spoken = מדברים, בלי להגיד מי. ״תדבר אנגלית״ הוא פקודה: Speak English. אפשר גם They speak English here. ״אנגלית מדברת פה״ לא הגיוני: שפה לא מדברת, מדברים אותה."},
    {t:"pas", e:"The book was written by a teacher.", o:["מורה כתב את הספר","הספר כתב על מורה","מורה כותב ספר"], y:"by בסביל מגלה מי עשה: מורה. ״כתב על מורה״ הוא about a teacher, ו״כותב״ הוא בהווה. בלי by, לא יודעים מי כתב."},
    {t:"pas", e:"We were invited to the wedding.", o:["הזמינו אותנו לחתונה","הזמנו אנשים לחתונה","הלכנו לחתונה"], y:"were + צורה שלישית: מישהו הזמין אותנו. ״הזמנו אנשים״ הוא We invited people, בפעיל. בעברית ״הוזמנו״, מילה אחת. ״הלכנו לחתונה״ הוא We went to the wedding."},
    {t:"pasm", e:"The bug has been fixed.", o:["הבאג תוקן (ועכשיו זה עובד)","הבאג תיקן משהו","יתקנו את הבאג"], y:"has been + צורה שלישית: נעשה, והתוצאה חשובה עכשיו. ״יתקנו״ הוא will be fixed, בעתיד. ככה מדווחים בעבודה על מה שכבר נעשה. ״הבאג תיקן משהו״ היה The bug fixed something, בלי been."},
    {t:"pasm", e:"You'll be told.", o:["יודיעו לך","תגיד להם","סיפרו לך"], y:"will be told: מישהו יגיד לך בעתיד. ״תגיד להם״ הוא You'll tell them, ו״סיפרו לך״ הוא You were told."},
    {t:"pasm", e:"It can be done in two hours.", o:["אפשר לעשות את זה בשעתיים","זה נעשה בשעתיים","הוא יכול לעשות את זה בשעתיים"], y:"can be + צורה שלישית: אפשרות, בלי להגיד מי. ״הוא יכול לעשות״ הוא He can do it, בפעיל. בעברית ״אפשר״ לא אומר מי או מה, ובאנגלית פותחים ב־It: It can be done. ״זה נעשה בשעתיים״, על משהו שכבר קרה, הוא It was done in two hours."},
    {t:"pasm", e:"The road is being repaired.", o:["מתקנים את הכביש עכשיו","הכביש מתוקן כבר","הכביש מתקן משהו"], y:"is being + צורה שלישית: בתהליך, ממש עכשיו. ״מתוקן כבר״ הוא has been repaired. בעברית ״מתקנים״ לא אומר מי מתקן. ״הכביש מתקן משהו״ היה The road is repairing something, וזה לא הגיוני."}
  ],
  scene: {
    who: "Mr. Grant · an angry client",
    intro: "מר גרנט, לקוח, מתקשר כי המערכת שלו לא עבדה בבוקר. הסבר מה קרה ומה כבר נעשה, בלי להאשים אף אחד. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: was / were + צורה שלישית למה שקרה, has been לחדשות, will be לעתיד, ו־can be לאפשרות. כך מדווחים בלי להאשים.",
    q: [
      {e:"Your system was down all morning! What happened?", h:"הסבר שהשרת ניזוק בלילה (was damaged).", m:"I'm sorry. The server was damaged during the night."},
      {e:"Was any of our data lost?", h:"הרגע אותו: שום מידע לא אבד.", m:"No, nothing was lost. All your data is safe."},
      {e:"Is it working now?", h:"אמור שהבעיה תוקנה.", m:"Yes, the problem has been fixed."},
      {e:"How can I be sure it won't happen again?", h:"אמור שמערכת גיבוי חדשה תותקן בשבוע הבא.", m:"A new backup system will be installed next week."},
      {e:"And what about the reports we needed today?", h:"אמור שאפשר לשלוח אותם תוך שעה.", m:"They can be sent within an hour."},
      {e:"Okay. Please keep me updated.", h:"הבטח שיעדכנו אותו בכל שלב (You'll be updated).", m:"Of course. You'll be updated at every step."}
    ]
  }
});
