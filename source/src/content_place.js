/* Placement test: 8 items per level, A1 to C1. p = the part of the sentence engine the item checks.
   o[0] is the right answer; the options are shuffled on screen. y = the full explanation shown in the results. */
window.PLACE_PARTS = {
  be: "הפועל be (am, is, are)",
  train: "רכבת הפועל: זמנים",
  q: "שאלות ושלילה",
  frame: "סדר המילים",
  starter: "פותחנים: It / There",
  noun: "a, the וכמויות",
  modal: "קרונות של משמעות: can, should, must",
  pattern: "תבניות פועל",
  connect: "חיבור משפטים",
  prag: "נימוס ורמת שפה"
};
window.PLACE_LEVELS = ["A1", "A2", "B1", "B2", "C1"];
window.PLACE = [
  /* ---------- A1 ---------- */
  {lv:"A1", p:"be", s:"She ___ a teacher.", o:["is","are","am","be"], y:"התשובה: is. לפועל be יש שלוש צורות בהווה: I am, you/we/they are, he/she/it is. כאן הנושא הוא she, ולכן is. בעברית אומרים ״היא מורה״ בלי פועל בכלל, ולכן ישראלים לפעמים משמיטים אותו: She a teacher. באנגלית חייבים פועל בכל משפט."},
  {lv:"A1", p:"q", s:"___ you like coffee?", o:["Do","Are","Does","Is"], y:"התשובה: Do. like הוא פועל רגיל, ולכן השאלה צריכה את הקרון העוזר do, שקופץ לתחילת המשפט. עם you משתמשים ב־do, ועם he, she, it ב־does. Are you like שגוי, כי are שייך ל־be ולא לפועל like."},
  {lv:"A1", p:"q", s:"He ___ like fish.", o:["doesn't","don't","isn't","not"], y:"התשובה: doesn't. בשלילה של פועל רגיל בהווה נכנס do not, ועם he, she, it הוא הופך ל־does not (doesn't). אחריו הפועל בצורת בסיס, בלי s: He doesn't like. בעברית מספיקה המילה ״לא״, ולכן קל לכתוב He not like, שנשמע שבור."},
  {lv:"A1", p:"train", s:"My brother ___ in Haifa.", o:["lives","live","living","is live"], y:"התשובה: lives. זו עובדה קבועה, ולכן הווה פשוט. עם he, she, it (כאן: my brother) מוסיפים s לפועל: lives. is live שגוי כי לא מחברים is לפועל רגיל, ו־living לבד לא יוצר משפט."},
  {lv:"A1", p:"starter", s:"___ a bank near my house.", o:["There is","It is","Have","Is"], y:"התשובה: There is. כשאומרים ״יש״ במובן ״קיים במקום מסוים״, באנגלית פותחים ב־There is (ברבים There are). Have הוא ״יש לי״, בעלות, ולא ״יש במקום״. בעברית ״יש בנק ליד הבית״ מתחיל בלי נושא, ולכן ישראלים אומרים Have a bank או Is a bank, וזה שגוי."},
  {lv:"A1", p:"noun", s:"She is ___ engineer.", o:["an","a","(בלי מילה)"], y:"התשובה: an. כשמזכירים מקצוע או דבר אחד בפעם הראשונה משתמשים ב־a, ולפני מילה שמתחילה בצליל של תנועה (a, e, i, o, u) a הופך ל־an, כי קל יותר להגות: an engineer, an apple. בעברית אין מילה כזו, ולכן ישראלים משמיטים אותה: She is engineer, וזה נשמע שבור."},
  {lv:"A1", p:"modal", s:"I ___ swim.", o:["can","can to","cans"], y:"התשובה: can. can (יכול) הוא קרון של משמעות, ואחריו הפועל בא בצורת בסיס, בלי to: I can swim. ל־can אין s גם עם he: He can swim. can to הוא תרגום של ״יכול ל־״ מעברית, והוא שגוי."},
  {lv:"A1", p:"frame", s:"This is ___. (הרכב של אחי)", o:["my brother's car","the car of my brother","car my brother"], y:"התשובה: my brother's car. באנגלית בעלות של אדם מסמנים בדרך כלל ב־'s: my brother's car (הרכב של אחי). the car of my brother מובן, אבל נשמע מתורגם מעברית. car my brother הוא סדר המילים העברי, והוא שגוי."},
  /* ---------- A2 ---------- */
  {lv:"A2", p:"train", s:"I ___ to the beach yesterday.", o:["went","go","have gone","was go"], y:"התשובה: went. yesterday הוא זמן מוגדר בעבר, ולכן עבר פשוט, כלומר הצורה השנייה של go: went. have gone לא בא עם זמן מוגדר, ו־was go שגוי כי לא מחברים was לפועל רגיל."},
  {lv:"A2", p:"q", s:"___ you see the game last night?", o:["Did","Do","Have","Were"], y:"התשובה: Did. last night נגמר, ולכן עבר פשוט. בשאלה בעבר פשוט נכנס did, והפועל חוזר לבסיס (see). Have you see שגוי בצורה, ו־Were you see שגוי כי were שייך ל־be."},
  {lv:"A2", p:"train", s:"Look! It ___.", o:["is raining","rains","rain","raining"], y:"התשובה: is raining. Look! מצביע על משהו שקורה ממש עכשיו, ולכן הווה מתמשך: be + ing. rains הוא הרגל (״בחורף יורד גשם״), ו־raining לבד חסר את הקרון is."},
  {lv:"A2", p:"train", s:"We ___ visit my parents this weekend. (כבר תכננו)", o:["are going to","go to","will to"], y:"התשובה: are going to. כשמדובר בתוכנית שכבר החלטנו עליה, משתמשים ב־be going to + צורת בסיס. go to visit אומר ״הולכים לבקר״ כהרגל או בתנועה, לא כתוכנית. will to שגוי, כי אחרי will לא בא to."},
  {lv:"A2", p:"noun", s:"This phone is ___ than my old one.", o:["better","more good","gooder","best"], y:"התשובה: better. good הוא חריג: good, better, best. בהשוואה בין שניים משתמשים ב־better than. more good ו־gooder לא קיימים, ו־best הוא ״הכי טוב״ ולא בא עם than."},
  {lv:"A2", p:"noun", s:"There isn't ___ milk in the fridge.", o:["much","many","a"], y:"התשובה: much. milk הוא דבר שלא סופרים (אין ״שני חלבים״), ועם דברים כאלה בשלילה ובשאלה אומרים much. many הוא לדברים שסופרים (many eggs), ו־a לא בא לפני דבר שלא סופרים. אפשר גם There isn't any milk."},
  {lv:"A2", p:"modal", s:"I ___ wake up early tomorrow. (חובה, אין ברירה)", o:["have to","must to","has to"], y:"התשובה: have to. חובה שנובעת מהנסיבות (עבודה, טיסה) היא בדרך כלל have to, ועם I אומרים have ולא has. must to שגוי, כי אחרי must לא בא to: I must wake up."},
  {lv:"A2", p:"frame", s:"בחר את המשפט הנכון:", o:["I go to work every day.","I go every day to work.","Every day I go work."], y:"התשובה: I go to work every day. סדר המילים באנגלית קשיח: מי, הפועל, מה או לאן, ובסוף מתי. בעברית אפשר ״אני הולך כל יום לעבודה״, ולכן ישראלים מכניסים את every day באמצע. ב־Every day I go work חסר to לפני work."},
  /* ---------- B1 ---------- */
  {lv:"B1", p:"train", s:"Have you ever ___ to Japan?", o:["been","went","go"], y:"התשובה: been. שאלה על ניסיון בחיים: Have you ever + הצורה השלישית. been to פירושו ״ביקרת שם וחזרת״. went היא הצורה השנייה, ו־go היא צורת הבסיס, ואף אחת מהן לא באה אחרי have."},
  {lv:"B1", p:"train", s:"I ___ him last year.", o:["met","have met","have been meeting"], y:"התשובה: met. last year הוא זמן מוגדר שנגמר, ולכן עבר פשוט. have met לא יכול לבוא עם זמן מוגדר בעבר, כי have אומר ״עד עכשיו, לא משנה מתי״."},
  {lv:"B1", p:"train", s:"I've lived here ___ 2020.", o:["since","for","from"], y:"התשובה: since. 2020 היא נקודת ההתחלה, והמגורים נמשכים עד עכשיו, ולכן since. for מקבל משך (for six years), ו־from בא בזוג עם to."},
  {lv:"B1", p:"modal", s:"If I ___ more time, I would learn the guitar.", o:["had","have","would have"], y:"התשובה: had. כשמדמיינים מצב שלא קיים עכשיו (אין לי זמן), החלק של if בא בעבר (had), והתוצאה עם would. אחרי if לא שמים would. If I have more time הוא אפשרות אמיתית לעתיד, ולא דמיון."},
  {lv:"B1", p:"train", s:"I ___ play football every day when I was a kid.", o:["used to","use to","was used to"], y:"התשובה: used to. used to + צורת בסיס מתאר הרגל בעבר שכבר לא קיים: ״הייתי משחק״. use to בלי d שגוי במשפט חיובי, ו־was used to פירושו ״הייתי רגיל ל־״, משמעות אחרת."},
  {lv:"B1", p:"pattern", s:"My boss wants ___ the report today.", o:["me to finish","that I finish","me finish"], y:"התשובה: me to finish. אחרי want, כשמישהו רוצה שמישהו אחר יעשה משהו, באים: האדם, ואחריו to + הפועל: wants me to finish. בעברית אומרים ״רוצה שאסיים״, ולכן ישראלים אומרים wants that I finish, וזה שגוי באנגלית."},
  {lv:"B1", p:"train", s:"This app ___ by a small team.", o:["was built","built","is build"], y:"התשובה: was built. האפליקציה לא בנתה, אלא נבנתה, ולכן סביל: be + הצורה השלישית (built). built לבד אומר שהאפליקציה בנתה משהו, ו־is build שגוי כי אחרי be בסביל באה הצורה השלישית."},
  {lv:"B1", p:"connect", s:"The woman ___ helped me was very kind.", o:["who","which","what"], y:"התשובה: who. כשמחברים משפט שמתאר אדם משתמשים ב־who (או that). which הוא לדברים ולא לאנשים, ו־what לא משמש לחיבור כזה. בעברית אומרים ״ש־״ לכל דבר, ולכן קל להתבלבל."},
  /* ---------- B2 ---------- */
  {lv:"B2", p:"modal", s:"If I had known, I ___ you.", o:["would have called","would call","had called"], y:"התשובה: would have called. כשמדמיינים עבר אחר (לא ידעתי, ולכן לא התקשרתי), החלק של if בא ב־had + צורה שלישית, והתוצאה ב־would have + צורה שלישית. would call מתאים לדמיון על ההווה, לא על העבר."},
  {lv:"B2", p:"modal", s:"The ground is wet. It ___ rained last night.", o:["must have","should have","must"], y:"התשובה: must have. כשמסיקים בביטחון משהו על העבר מתוך ראיה (האדמה רטובה), אומרים must have + צורה שלישית. should have מבטא ציפייה או ביקורת (״היה צריך״), ו־must rained שגוי בצורה."},
  {lv:"B2", p:"train", s:"He told me he ___ the job the week before.", o:["had started","has started","starts"], y:"התשובה: had started. כשמספרים מה מישהו אמר, ומשהו קרה לפני רגע הדיבור בעבר, משתמשים ב־had + צורה שלישית: עבר של העבר. has started מחובר להווה, וזה לא מתאים ל־the week before."},
  {lv:"B2", p:"modal", s:"I wish I ___ more free time. (עכשיו אין לי)", o:["had","have","will have"], y:"התשובה: had. אחרי I wish על המצב עכשיו, הפועל בא בעבר: I wish I had (הלוואי שהיה לי). זה כמו דמיון: הצורה הולכת צעד אחד אחורה. I wish I have שגוי, ו־will have לא מתאים ל־wish."},
  {lv:"B2", p:"connect", s:"___ the rain, we went out.", o:["Despite","Although","However"], y:"התשובה: Despite. despite (למרות) בא לפני שם עצם או ביטוי (the rain). although בא לפני משפט שלם (Although it was raining), ו־however מחבר בין שני משפטים נפרדים ובא בדרך כלל אחרי נקודה."},
  {lv:"B2", p:"train", s:"When we arrived, the movie ___.", o:["had already started","has already started","is already starting"], y:"התשובה: had already started. הסרט התחיל לפני שהגענו, ושני הדברים בעבר, ולכן הדבר המוקדם יותר בא ב־had + צורה שלישית. has already started מחובר להווה ולא מתאים לסיפור בעבר."},
  {lv:"B2", p:"train", s:"This time tomorrow, I ___ on the beach.", o:["will be lying","will lie","am lying"], y:"התשובה: will be lying. כשמתארים מה יהיה באמצע בנקודה מסוימת בעתיד (מחר בשעה הזאת), משתמשים ב־will be + ing. will lie מתאר פעולה שלמה, ו־am lying מתאר עכשיו או תוכנית, לא את האמצע של רגע בעתיד."},
  {lv:"B2", p:"modal", s:"You ___ told me earlier! (ביקורת על העבר)", o:["should have","must","had better"], y:"התשובה: should have. כשמבקרים משהו שלא נעשה בעבר (״היית צריך להגיד לי״), אומרים should have + צורה שלישית. must told שגוי בצורה, ו־had better הוא אזהרה לגבי עכשיו או העתיד."},
  /* ---------- C1 ---------- */
  {lv:"C1", p:"frame", s:"Not only ___ late, but he also forgot the documents.", o:["was he","he was","did he be"], y:"התשובה: was he. אחרי Not only בתחילת משפט, סדר המילים מתהפך כמו בשאלה: הקרון הראשון קופץ לפני הנושא (was he). זה מבנה להדגשה, בעיקר בדיבור רשמי ובכתיבה. he was הוא הסדר הרגיל, ולא מתאים אחרי Not only."},
  {lv:"C1", p:"frame", s:"___ I need is a short break.", o:["What","That","Which"], y:"התשובה: What. What I need is… (מה שאני צריך זה…) הוא מבנה שמדגיש את החלק שבסוף. That ו־Which לא פותחים משפט כזה. בעברית ״מה שאני צריך״ מתורגם ישירות ל־What, וזה אחד המקרים שבהם התרגום עובד."},
  {lv:"C1", p:"prag", s:"מה הדרך המנומסת ביותר לחלוק על מישהו בישיבה?", o:["I'm not sure that's the best approach.","That's wrong.","You are mistaken."], y:"התשובה: I'm not sure that's the best approach. באנגלית מקצועית מרככים אי־הסכמה: אומרים שלא בטוחים, במקום להגיד שהשני טועה. That's wrong ו־You are mistaken נכונים דקדוקית, אבל נשמעים חריפים וישירים מדי, במיוחד לאוזן אמריקאית או בריטית."},
  {lv:"C1", p:"modal", s:"If I had taken that job, I ___ in London now.", o:["would be living","would have lived","will live"], y:"התשובה: would be living. זה תנאי מעורב: הבחירה הייתה בעבר (had taken), והתוצאה שמדמיינים היא בהווה (now), ולכן would be + ing. would have lived מתאים לתוצאה בעבר, לא עכשיו."},
  {lv:"C1", p:"frame", s:"Hardly ___ the door when the phone rang.", o:["had I opened","I had opened","did I open"], y:"התשובה: had I opened. Hardly בתחילת משפט (״אך פתחתי… וכבר…״) הופך את הסדר: הקרון קופץ לפני הנושא. משתמשים ב־had + צורה שלישית, כי הפתיחה קרתה רגע לפני הצלצול. זה מבנה ספרותי ורשמי."},
  {lv:"C1", p:"pattern", s:"I'd rather you ___ tell anyone.", o:["didn't","don't","won't"], y:"התשובה: didn't. אחרי I'd rather, כשמדובר במה שמישהו אחר יעשה, הפועל בא בעבר, גם כשהכוונה להווה או לעתיד: I'd rather you didn't (הייתי מעדיף שלא). זה דומה ל־I wish: הצורה זזה צעד אחורה כדי לרכך."},
  {lv:"C1", p:"pattern", s:"The new policy will ___ effect next month.", o:["take","make","have"], y:"התשובה: take. take effect (נכנס לתוקף) הוא צירוף קבוע. באנגלית יש הרבה צירופים כאלה שלא מתורגמים מילה במילה, ולכן לומדים אותם כגוש שלם. make effect ו־have effect לא אומרים את זה."},
  {lv:"C1", p:"train", s:"By the time you read this, I ___ the country.", o:["will have left","will leave","have left"], y:"התשובה: will have left. by the time + נקודה בעתיד, ומשהו שיסתיים לפניה: will have + צורה שלישית (future perfect). will leave אומר שאעזוב בעתיד, אבל לא שזה כבר יקרה עד אז, ו־have left מחובר להווה."}
];
window.CANDO = [
  {lv:"A1", h:"אני יכול להציג את עצמי ולשאול שאלות פשוטות: מה השם, מאיפה, מה אתה עושה."},
  {lv:"A2", h:"אני יכול לספר בכמה משפטים מה עשיתי בסוף השבוע, ולשאול מישהו מה הוא עשה."},
  {lv:"B1", h:"אני יכול לספר על ניסיון שלי ולתאר תוכניות, גם אם אני עוצר לפעמים לחפש מילה."},
  {lv:"B2", h:"אני יכול להסביר את הדעה שלי ולחלוק בנימוס בשיחה של כמה דקות, בלי לתרגם בראש כל משפט."},
  {lv:"C1", h:"אני יכול להציג נושא מקצועי, לענות על שאלות שלא ציפיתי להן, ולשנות טון לפי מי שמולי."}
];
