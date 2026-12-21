/* World 5, unit 3: switching register. Formal English for emails, letters and senior people (assist, obtain, regarding, require, inform, purchase; no contractions; I would be grateful if…, I am writing to inquire…, We regret to inform you…, Further to…); everyday phrasal verbs (figure out, come up with, put off, look into, run out of, bring up, set up, go over, sort out, find out, call off, turn down) and where the object goes. */
window.UNITS.push({
  id: "u5c", world: 5, order: 4,
  chapter: "עולם 5 · המקצוען",
  title: "להחליף רמה",
  story: "בבוקר אתה כותב מכתב רשמי לבנק ולקרן, ובצהריים אתה מדבר עם הצוות על פיצה. בן, איש הצוות הבריטי שלך, עוזר לך לעבור בין שתי הרמות. בסוף היחידה תדע להישמע רשמי כשצריך, וטבעי וקליל כשצריך, ולא להתבלבל ביניהם.",
  goals: [
    "לבחור מילה רשמית: assist (help), obtain (get), regarding (about), require (need).",
    "לכתוב בקשה רשמית: I would be grateful if you could… I am writing to inquire about…",
    "למסור חדשות ברשמיות: We regret to inform you that…",
    "לדבר טבעי עם פעלים קטנים: figure out, come up with, put off, look into.",
    "לשים את it במקום: put it off, ולא put off it."
  ],
  coach: "World 5 (C1), unit 'Switching register': formal vocabulary (assist/help, obtain/get, receive, regarding/concerning/about, require/need, inform/tell, inquire/ask, purchase/buy, sufficient/enough, however/but, therefore/so, in addition/also, prior to/before), no contractions in formal writing, formal frames (I am writing to inquire about…, I would be grateful if you could…, We would appreciate it if…, Please be advised that…, We regret to inform you that…, Further to our conversation…, Please do not hesitate to contact me); phrasal verbs as the everyday equivalents (figure out, come up with, put off/postpone, look into/investigate, run out of, bring up/raise, set up, go over/review, sort out/resolve, find out/discover, call off/cancel, turn down/reject, get back to, carry on/continue, put up with/tolerate), separable phrasal verbs and pronoun position (put it off, not put off it). Typical Hebrew-speaker errors: mixing registers ('Hey Mr. Cohen, I would be grateful…'), 'I am writing to ask you about' repeated everywhere, 'I would be grateful if you can', 'We regret to inform that', translating Hebrew formal words literally, 'put off it', 'look it into', 'come up an idea', 'run out from'.",
  ctx: window.FQ_CTX,
  mission: "w5",
  tools: [
  {
    id: "frm",
    name: "רשמי: I would be grateful if…",
    tag: "assist, obtain, regarding / I would be grateful if… / We regret to inform you…",
    goal: "לכתוב ולדבר ברמה רשמית, במכתב, במייל חשוב או מול בכירים, ולדעת מתי הרמה הזאת מתאימה.",
    train: [["I would be","rest","הייתי"],["grateful","rest","אסיר תודה"],["if you could","rest","אם תוכל"],["assist","v","לסייע"],["us.","rest","השאר"]],
    hint: ["מילה רשמית במקום יומיומית: assist (help), obtain (get), regarding (about), require (need), inform (tell), purchase (buy)","בכתיבה רשמית בלי קיצורים: I am, we would, do not","בקשה: I would be grateful if you could… / We would appreciate it if…","חדשות רעות: We regret to inform you that… / Unfortunately, …"],
    dis: ["gonna","help","can","stuff"],
    chunks: [
      {e:"I am writing to inquire about …", h:"אני פונה כדי לברר לגבי …"},
      {e:"I would be grateful if you could …", h:"אודה לך אם תוכל …"},
      {e:"We regret to inform you that …", h:"צר לנו להודיע לך ש…"},
      {e:"Please be advised that …", h:"לידיעתך, …"},
      {e:"Further to our conversation, …", h:"בהמשך לשיחתנו, …"},
      {e:"Please do not hesitate to contact me.", h:"אל תהסס לפנות אליי."},
      {e:"regarding …", h:"בנוגע ל…"},
      {e:"prior to …", h:"לפני …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "לכל שפה יש רמות. בעברית ״הנני״ רשמי ו״אני״ רגיל. באנגלית ההבדל הוא לרוב בין מילה ארוכה שבאה מלטינית (assist, obtain, require) לבין מילה קצרה ויומיומית (help, get, need), והמשמעות זהה.",
        "רמה רשמית מתאימה למכתב לבנק, לפנייה לרשות, להצעה לקרן, לתלונה רשמית, ולמייל הראשון לבכיר שאתה לא מכיר."
      ]},
      {h:"מילים רשמיות", p:[
        "help ← assist · get ← obtain, receive · about ← regarding, concerning · need ← require · tell ← inform · ask ← inquire, request · buy ← purchase · enough ← sufficient · before ← prior to · but ← however · so ← therefore · also ← in addition",
        "לא צריך להחליף את כולן. שתיים או שלוש במכתב, ועוד בלי קיצורים, מספיקות כדי להישמע רשמי."
      ]},
      {h:"מסגרות קבועות", p:[
        "לפתוח: I am writing to inquire about… (אני כותב כדי לברר לגבי…). Further to our conversation on Monday, … (בהמשך לשיחתנו ביום שני…).",
        "לבקש: I would be grateful if you could… (אהיה אסיר תודה אם תוכל…). We would appreciate it if you could… (נודה לך אם תוכל…).",
        "למסור חדשות רעות: We regret to inform you that… (אנו מצטערים להודיע לך ש…). Unfortunately, we are unable to… (לצערנו אין באפשרותנו…).",
        "לסיים: Please do not hesitate to contact me (אנא אל תהסס לפנות אליי). I look forward to hearing from you (אשמח לשמוע ממך)."
      ]},
      {h:"בלי קיצורים", p:[
        "בכתיבה רשמית כותבים את המילים במלואן: I am, we are, do not, cannot, would not. הקיצורים I'm, don't ו־can't מתאימים לשיחה ולמיילים רגילים.",
        "בדיבור, גם מול בכירים, קיצורים בסדר גמור. הרמה הרשמית מתבטאת שם בעיקר במילים ובנימוס."
      ]},
      {h:"לא לערבב רמות", p:[
        "Hey Mr. Cohen, I would be grateful if… נשמע מוזר, כי Hey היא פתיחה של חברים, וההמשך הוא של מכתב רשמי.",
        "בוחרים רמה אחת ונשארים בה עד הסוף. רשמי: פותחים ב־Dear Mr. Cohen, וסוגרים ב־Kind regards. רגיל: פותחים ב־Hi Dan, וסוגרים ב־Thanks!"
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "העברית המדוברת היא כמעט תמיד לא רשמית, וגם מול מנכ״ל אומרים ״היי, רציתי לשאול״. לכן קשה להרגיש מתי באנגלית צריך לעלות רמה.",
        "גם תרגום של עברית רשמית לא עובד. ״הנני לפנות אליך בבקשה״ מילה במילה נשמע באנגלית מיושן ומסורבל. עדיף לבחור את אחת הפתיחות הקבועות שלמעלה."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "מכתב לבנק שכתוב כמו הודעה לחבר נשמע לא רציני, ומקבל פחות תשומת לב.",
        "ולהפך: הודעת סלאק לחבר צוות שכתובה כמו מכתב רשמי נשמעת קרה ומרוחקת, אפילו קצת עוקצנית."
      ]}
    ],
    bridges: [
      {h:"אודה לך אם תוכל לעזור לנו", e:"I would be grateful if you could assist us.", n:"״אודה לך אם״ הוא I would be grateful if. אחריו could ולא can, ו־assist במקום help."},
      {h:"אני פונה כדי לברר לגבי המשרה", e:"I am writing to inquire about the position.", n:"inquire הוא ״לברר, לפנות בשאלה״. I am בלי קיצור, כי זה מכתב רשמי."},
      {h:"צר לנו להודיע לך שהבקשה נדחתה", e:"We regret to inform you that your application was not successful.", n:"regret כאן הוא ״צר לנו״, לא ״מתחרטים״. אחרי inform חייבים לומר את מי: you."},
      {h:"בהמשך לשיחתנו, מצורף החוזה", e:"Further to our conversation, please find attached the contract.", n:"Further to הוא ״בהמשך ל…״, בדרך כלל בפתיחת המכתב ועם פסיק אחרי החלק הראשון."},
      {h:"אנחנו צריכים עוד מידע לפני הפגישה", e:"We require further information prior to the meeting.", n:"require במקום need, ו־prior to במקום before. information תמיד בלי s."},
      {h:"לידיעתך, המשרד סגור ביום שישי", e:"Please be advised that the office is closed on Friday.", n:"be advised כאן הוא ״לידיעתך״, ולא עצה. נשמע כמו הודעה מהנהלה, ולכן לא מתאים לחבר."}
    ],
    pairs: [
      {a:["Can you help us?","אתה יכול לעזור לנו? (יומיומי)"], b:["I would be grateful if you could assist us.","אודה לך אם תוכל לסייע לנו. (רשמי)"], w:"אותה בקשה, לשני אנשים שונים. הראשון לעמית או לחבר. השני במכתב לגוף שאתה לא מכיר: I would be grateful if הוא ״אהיה אסיר תודה אם״, ו־assist היא המילה הרשמית ל־help. בשיחה עם עמית הנוסח השני יישמע קר."},
      {a:["We need more info.","אנחנו צריכים עוד מידע."], b:["We require further information.","אנו זקוקים למידע נוסף."], w:"אותה משמעות בשתי רמות. need ו־more הופכים ל־require ו־further, ו־info, קיצור יומיומי, הופכת למילה השלמה information. שים לב: information לא מקבלת s אף פעם, גם כשמדובר בהרבה מידע."},
      {a:["Sorry, but you didn't get the job.","סליחה, אבל לא קיבלת את העבודה."], b:["We regret to inform you that your application was not successful.","צר לנו להודיע לך שבקשתך לא התקבלה."], w:"הראשון אישי וישיר, ומתאים לשיחת טלפון עם מי שמכירים. השני הוא הניסוח המקובל במכתב: We regret to inform you הוא ״אנו מצטערים להודיע לך״. הוא מנומס ומרוחק בכוונה, כי הוא נכתב בשם חברה."},
      {a:["I'm asking about the apartment.","אני שואל על הדירה."], b:["I am writing to inquire about the apartment.","אני פונה כדי לברר לגבי הדירה."], w:"inquire about היא הצורה הרשמית של ask about, ״לברר לגבי״. במכתב רשמי גם לא מקצרים: I am, ולא I'm. בשיחה או בהודעה המשפט הראשון טבעי יותר, והשני יישמע נוקשה."}
    ],
    examples: [
      {e:"I would be grateful if you could assist us.", h:"אודה לך אם תוכל לסייע לנו.", c:"work"},
      {e:"I am writing to inquire about the position.", h:"אני פונה כדי לברר לגבי המשרה.", c:"work"},
      {e:"We regret to inform you that your application was not successful.", h:"צר לנו להודיע לך שבקשתך לא התקבלה.", c:"work"},
      {e:"Further to our conversation, please find attached the contract.", h:"בהמשך לשיחתנו, מצורף החוזה.", c:"work"},
      {e:"We require further information prior to the meeting.", h:"אנו זקוקים למידע נוסף לפני הפגישה.", c:"work"},
      {e:"Please be advised that the office is closed on Friday.", h:"לידיעתך, המשרד סגור ביום שישי.", c:"work"},
      {e:"I am writing regarding my recent order.", h:"אני פונה בנוגע להזמנה האחרונה שלי.", c:"daily"},
      {e:"Please do not hesitate to contact me.", h:"אל תהסס לפנות אליי.", c:"work"},
      {e:"We would appreciate it if you could reply by Monday.", h:"נודה לך אם תוכל להשיב עד יום שני.", c:"work"},
      {e:"Unfortunately, we are unable to offer a refund.", h:"לצערנו, איננו יכולים להציע החזר.", c:"daily"},
      {e:"Guests are required to check out by eleven.", h:"האורחים נדרשים לפנות את החדר עד אחת־עשרה.", c:"travel"},
      {e:"I would like to inform you that I am leaving the company.", h:"ברצוני להודיע לך שאני עוזב את החברה.", c:"work"},
      {e:"The school will inform parents by email.", h:"בית הספר יודיע להורים במייל.", c:"home"},
      {e:"Tickets can be purchased online.", h:"אפשר לרכוש כרטיסים באינטרנט.", c:"fun"},
      {e:"Could you please confirm receipt of this letter?", h:"תוכל בבקשה לאשר את קבלת המכתב?", c:"work"},
      {e:"We have not received sufficient information.", h:"לא קיבלנו מידע מספיק.", c:"work"},
      {e:"I am writing to complain about the service.", h:"אני פונה כדי להתלונן על השירות.", c:"food"},
      {e:"Applicants must obtain a visa prior to arrival.", h:"המועמדים חייבים להשיג ויזה לפני ההגעה.", c:"travel"},
      {e:"However, the price does not include breakfast.", h:"עם זאת, המחיר לא כולל ארוחת בוקר.", c:"travel"},
      {e:"In addition, we offer a free trial.", h:"בנוסף, אנו מציעים תקופת ניסיון חינם.", c:"tech"},
      {e:"Therefore, we recommend updating the app.", h:"לכן, אנו ממליצים לעדכן את האפליקציה.", c:"tech"},
      {e:"I would be happy to discuss this further.", h:"אשמח לדון בכך בהרחבה.", c:"work"},
      {e:"Your account has been temporarily suspended.", h:"החשבון שלך הושעה באופן זמני.", c:"tech"},
      {e:"Please ensure that all forms are signed.", h:"אנא ודא שכל הטפסים חתומים.", c:"learn"},
      {e:"Students who require assistance should contact the office.", h:"סטודנטים שזקוקים לעזרה צריכים לפנות למזכירות.", c:"learn"},
      {e:"We apologize for any inconvenience this may cause.", h:"אנו מתנצלים על אי־הנוחות שעלולה להיגרם.", c:"daily"},
      {e:"I look forward to meeting you in person.", h:"אני מצפה לפגוש אותך פנים אל פנים.", c:"work"},
      {e:"Dear Ms. Levi, thank you for your letter.", h:"גב׳ לוי היקרה, תודה על מכתבך.", c:"work"},
      {e:"The meeting has been postponed until further notice.", h:"הפגישה נדחתה עד להודעה חדשה.", c:"work"},
      {e:"Kindly reply at your earliest convenience.", h:"נא להשיב בהקדם האפשרי.", c:"work"},
      {e:"We are pleased to inform you that you have been accepted.", h:"אנו שמחים להודיע לך שהתקבלת.", c:"learn"},
      {e:"Feedback from parents would be greatly appreciated.", h:"משוב מההורים יתקבל בברכה.", c:"home"}
    ]
  },
  {
    id: "phr",
    name: "יומיומי: figure out, put off",
    tag: "figure out / come up with / put it off / look into / run out of",
    goal: "לדבר טבעי וקליל עם עמיתים וחברים, עם הפעלים הקטנים שדוברי אנגלית משתמשים בהם כל הזמן.",
    train: [["Let's","rest","בוא נ…"],["put","v","פועל"],["it","rest","את זה"],["off.","adv","החלק השני"]],
    hint: ["פועל + מילה קטנה (up, out, off, into) = משמעות חדשה: put off = לדחות, figure out = להבין","it, them, him באים באמצע: put it off, figure it out. לא put off it.","שם ארוך יכול לבוא בסוף: put off the meeting, או באמצע: put the meeting off.","חלק מהפעלים לא נפרדים: look into it, run out of milk, come up with an idea."],
    dis: ["it","to","from","on"],
    chunks: [
      {e:"figure it out", h:"להבין את זה, לפתור את זה"},
      {e:"come up with …", h:"להמציא, להעלות (רעיון)"},
      {e:"put it off", h:"לדחות את זה"},
      {e:"look into it", h:"לבדוק את זה"},
      {e:"run out of …", h:"להיגמר ל… (נגמר לנו ה…)"},
      {e:"bring it up", h:"להעלות את זה (נושא)"},
      {e:"sort it out", h:"לסדר את זה, לפתור"},
      {e:"call it off", h:"לבטל את זה"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "הרבה פעלים באנגלית בנויים מפועל קצר וממילה קטנה (up, out, off, into, on), וביחד יש להם משמעות חדשה. put הוא לשים, אבל put off הוא לדחות. look הוא להסתכל, אבל look into הוא לבדוק לעומק. באנגלית קוראים להם phrasal verbs.",
        "בדיבור יומיומי, בסלאק ובפגישת צוות דוברי אנגלית משתמשים בהם הרבה יותר מאשר במילים הרשמיות. בלעדיהם אנגלית נשמעת כמו מכתב רשמי."
      ]},
      {h:"זוגות: רשמי ויומיומי", p:[
        "postpone ← put off · investigate ← look into · discover ← find out · cancel ← call off · solve ← figure out, sort out · invent, suggest ← come up with · raise (a topic) ← bring up · review ← go over · reject ← turn down · continue ← carry on · tolerate ← put up with",
        "בפגישה רגילה: Let's put it off. במכתב רשמי: The meeting has been postponed.",
        "מה הם אומרים: put off (לדחות), look into (לבדוק לעומק), find out (לגלות), call off (לבטל), figure out (להבין, לפתור), come up with (להמציא, להציע), bring up (להעלות נושא), go over (לעבור על), turn down (לדחות הצעה), carry on (להמשיך), put up with (לסבול, להשלים עם)."
      ]},
      {h:"איפה שמים את it", p:[
        "§פועל + it + המילה הקטנה → put it off, figure it out, call it off, turn it down, bring it up",
        "it, them, him ו־her תמיד נכנסים באמצע, בין הפועל למילה הקטנה: put it off (לדחות את זה), figure it out (להבין את זה). לא put off it.",
        "שם רגיל, כמו the meeting, יכול לבוא בשני המקומות: put off the meeting, או put the meeting off. שניהם ״לדחות את הפגישה״."
      ]},
      {h:"פעלים שלא נפרדים", p:[
        "יש פעלים שלא נפרדים, וגם it בא אחריהם: look into it (לבדוק את זה), deal with it (לטפל בזה), get back to you (לחזור אליך).",
        "כך במיוחד כשיש שתי מילים קטנות: run out of milk (נגמר החלב), come up with an idea (להמציא רעיון), put up with it (להשלים עם זה). כל המילים נשארות צמודות, והדבר בא בסוף."
      ]},
      {h:"איך לומדים אותם", p:[
        "לא כדאי לשנן רשימה. כדאי ללמוד כל אחד בתוך משפט שלם: We ran out of coffee (נגמר לנו הקפה). Let me look into it (תן לי לבדוק את זה). I'll get back to you (אחזור אליך).",
        "כשאתה שומע אחד בסדרה או בפגישה, כתוב את כל המשפט ואמור אותו בקול. אחרי כמה פעמים הוא יוצא לבד."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית כמעט אין פעלים כאלה, ואי אפשר לנחש את המשמעות מהמילים עצמן. לכן נוח לנו לברוח למילה הרשמית (postpone), שנשמעת נוקשה בשיחה.",
        "לפעמים רק המילה הקטנה משתנה, והמשמעות מתחלפת לגמרי: look for (לחפש), look after (לטפל ב…), look up (לבדוק במילון או ברשת). בעברית אלה שלושה פעלים שונים."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "We need to postpone the meeting because we must investigate the problem נכון לגמרי, אבל בפגישת צוות זה נשמע כמו הודעה של עורך דין.",
        "Let's put off the meeting, we need to look into the problem first (בואו נדחה את הפגישה, צריך קודם לבדוק את הבעיה) אומר אותו דבר, ונשמע כמו עמית רגיל."
      ]}
    ],
    bridges: [
      {h:"בוא נדחה את זה", e:"Let's put it off.", n:"it נכנס לאמצע: put it off. אם אומרים את הדבר במלואו, שתי הדרכים נכונות: put off the meeting, put the meeting off."},
      {h:"נצטרך להבין את זה לבד", e:"We'll have to figure it out ourselves.", n:"figure out הוא ״להבין אחרי שחושבים״. גם כאן it באמצע. ourselves הוא ״לבד, בעצמנו״."},
      {h:"היא העלתה רעיון מעולה", e:"She came up with a great idea.", n:"come up with הוא ״להמציא, להעלות רעיון״. שלוש המילים תמיד ביחד, והרעיון בסוף."},
      {h:"נגמר לנו הקפה", e:"We've run out of coffee.", n:"באנגלית המשפט מתחיל ב־We: We've run out of. בעברית הקפה הוא זה ש״נגמר לנו״."},
      {h:"אני אבדוק את זה ואחזור אליך", e:"I'll look into it and get back to you.", n:"look into לא מתפרק: it בא בסוף. get back to you הוא ״אחזור אליך״ עם תשובה."},
      {h:"הם ביטלו את המסיבה", e:"They called off the party.", n:"call off הוא ״לבטל״, ואין לו קשר לטלפון. call up, למשל, כן קשור לטלפון."}
    ],
    pairs: [
      {a:["We need to postpone the meeting.","אנחנו צריכים לדחות את הפגישה. (רשמי)"], b:["Let's put off the meeting.","בוא נדחה את הפגישה. (יומיומי)"], w:"postpone ו־put off הם אותו דבר: לדחות למועד אחר. postpone היא מילה אחת ורשמית, ומתאימה למכתב. put off הוא פועל ועוד מילה קטנה, וכך מדברים בצוות. דוברי אנגלית בוחרים בשיחה כמעט תמיד בצורה השנייה."},
      {a:["I will investigate the problem.","אחקור את הבעיה."], b:["I'll look into it.","אבדוק את זה."], w:"look into it נשמע טבעי ורגוע בשיחה. investigate נשמע כמו חקירה משטרתית."},
      {a:["Put off it.","(שגוי)"], b:["Put it off.","תדחה את זה."], w:"כשאומרים it, היא תמיד נכנסת בין הפועל למילה הקטנה: put it off, figure it out, turn it on. כשאומרים את הדבר עצמו, שני המקומות נכונים: put off the meeting או put the meeting off."},
      {a:["We have no more milk.","אין לנו יותר חלב."], b:["We've run out of milk.","נגמר לנו החלב."], w:"run out of הוא הדרך הטבעית לומר שמשהו נגמר. of תמיד שם, לפני הדבר."}
    ],
    examples: [
      {e:"Let's put it off until next week.", h:"בוא נדחה את זה לשבוע הבא.", c:"work"},
      {e:"We'll have to figure it out ourselves.", h:"נצטרך להבין את זה לבד.", c:"work"},
      {e:"She came up with a great idea.", h:"היא העלתה רעיון מעולה.", c:"work"},
      {e:"We've run out of coffee.", h:"נגמר לנו הקפה.", c:"daily"},
      {e:"I'll look into it and get back to you.", h:"אבדוק את זה ואחזור אליך.", c:"work"},
      {e:"They called off the party because of the rain.", h:"הם ביטלו את המסיבה בגלל הגשם.", c:"friends"},
      {e:"Can you set up the meeting room?", h:"תוכל לסדר את חדר הישיבות?", c:"work"},
      {e:"Let's go over the plan one more time.", h:"בוא נעבור על התוכנית עוד פעם.", c:"work"},
      {e:"I didn't want to bring it up at dinner.", h:"לא רציתי להעלות את זה בארוחת הערב.", c:"home"},
      {e:"Don't worry, we'll sort it out.", h:"אל תדאג, נסדר את זה.", c:"friends"},
      {e:"I found out that the store was closed.", h:"גיליתי שהחנות סגורה.", c:"daily"},
      {e:"He turned down the job offer.", h:"הוא סירב להצעת העבודה.", c:"work"},
      {e:"We ran out of time, so we skipped the last slide.", h:"נגמר לנו הזמן, אז דילגנו על השקף האחרון.", c:"work"},
      {e:"Could you turn the music down a bit?", h:"תוכל להנמיך קצת את המוזיקה?", c:"home"},
      {e:"I can't figure out how this works.", h:"אני לא מצליח להבין איך זה עובד.", c:"tech"},
      {e:"Carry on, I'm listening.", h:"תמשיך, אני מקשיב.", c:"friends"},
      {e:"I don't know how she puts up with him.", h:"אני לא יודע איך היא סובלת אותו.", c:"feel"},
      {e:"We need to come up with a new name.", h:"אנחנו צריכים להמציא שם חדש.", c:"work"},
      {e:"The kids picked it up really fast.", h:"הילדים קלטו את זה ממש מהר.", c:"learn"},
      {e:"Let me think it over.", h:"תן לי לחשוב על זה.", c:"feel"},
      {e:"Can you fill in this form?", h:"תוכל למלא את הטופס הזה?", c:"daily"},
      {e:"Our flight was called off at the last minute.", h:"הטיסה שלנו בוטלה ברגע האחרון.", c:"travel"},
      {e:"I'll pick you up at eight.", h:"אאסוף אותך בשמונה.", c:"friends"},
      {e:"Hang on, I'll check.", h:"רגע, אני אבדוק.", c:"daily"},
      {e:"We ran into some problems with the server.", h:"נתקלנו בכמה בעיות עם השרת.", c:"tech"},
      {e:"I'm trying to cut down on sugar.", h:"אני מנסה להפחית סוכר.", c:"food"},
      {e:"Let's catch up next week.", h:"בוא נתעדכן בשבוע הבא.", c:"friends"},
      {e:"The car broke down on the way to Eilat.", h:"האוטו התקלקל בדרך לאילת.", c:"travel"},
      {e:"Please hand in your homework by Friday.", h:"נא להגיש את שיעורי הבית עד יום שישי.", c:"learn"},
      {e:"I'll deal with it tomorrow.", h:"אטפל בזה מחר.", c:"work"},
      {e:"Can you look after the kids tonight?", h:"תוכל לשמור על הילדים הערב?", c:"home"},
      {e:"We need to cut back on costs this year.", h:"אנחנו צריכים לקצץ בעלויות השנה.", c:"work"}
    ]
  }
  ],
  traps: [
    {t:"frm", h:"אודה לך אם תוכל לסייע לנו.", w:"I would be grateful if you can help us.", o:["I would be grateful if you could assist us.","I would be grateful if you can help us.","I will be grateful if you will assist us."],
     y:"אחרי I would be grateful if בא could, ולא can: would ו־could הולכים יחד, כמו בדמיון. assist רשמי יותר מ־help, ומתאים למכתב. will לא בא אחרי if, ו־I will be grateful נשמע כמו דרישה ולא כמו בקשה."},
    {t:"frm", h:"צר לנו להודיע לך ש…", w:"We regret to inform that your order is late.", o:["We regret to inform you that your order is late.","We regret to inform that your order is late.","We are regret to inform you that your order is late."],
     y:"inform צריך את מי מודיעים: inform you, ואז that. בלי you המבנה חסר. ו־regret הוא פועל, ולכן We regret, בלי are. בעברית ״צר לנו״ נשמע כמו תיאור, ולכן מתפתים להוסיף are. ב־inform that חסר האדם שמודיעים לו, וזו הטעות השנייה שכדאי לשים לב אליה."},
    {t:"frm", h:"אני פונה כדי לברר לגבי המשרה (במכתב).", w:"Hey, I'm writing to ask about the job.", o:["I am writing to inquire about the position.","Hey, I'm writing to ask about the job.","I am writing for inquire about the position."],
     y:"במכתב רשמי: בלי Hey, בלי קיצורים (I am), ומילים רשמיות (inquire about, position). Hey מתאים להודעה לחבר. ואחרי writing בא to + פועל (to inquire), כי זו מטרה, ולא for inquire."},
    {t:"frm", h:"אנו זקוקים למידע נוסף.", w:"We are require more informations.", o:["We require further information.","We are require more informations.","We require more informations."],
     y:"require הוא פועל, ולכן בלי are. information באנגלית היא מילה שלא סופרים, ולכן אין לה s: information, ולא informations. further information רשמי יותר מ־more information, ומתאים למכתב."},
    {t:"frm", h:"אל תהסס לפנות אליי.", w:"Don't hesitate to contact with me.", o:["Please do not hesitate to contact me.","Don't hesitate to contact with me.","Please don't hesitate for contact me."],
     y:"contact בא בלי with: contact me. בעברית ״ליצור קשר עם״ גורם להוסיף with. במכתב רשמי עדיף בלי קיצור (do not). ואחרי hesitate בא to + פועל: hesitate to contact, ולא for contact."},
    {t:"frm", h:"היי דן, אודה לך אם תוכל לשלוח לי את הקובץ (לחבר צוות).", w:"Dear Mr. Dan, I would be grateful if you could send the file.", o:["Hi Dan, could you send me the file? Thanks!","Dear Mr. Dan, I would be grateful if you could send the file.","Hey Mr. Dan, please be advised to send the file."],
     y:"לחבר צוות, בסלאק או במייל קצר, רמה רשמית נשמעת קרה ומרוחקת. Hi Dan, could you…? Thanks! מתאים. Mr. בא עם שם משפחה, לא עם שם פרטי. ו־Please be advised מודיע על עובדה, לא מבקש. לא מערבבים רמות."},
    {t:"phr", h:"בוא נדחה את זה.", w:"Let's put off it.", o:["Let's put it off.","Let's put off it.","Let's put it of."],
     y:"it תמיד נכנס בין הפועל למילה הקטנה: put it off. בעברית ״לדחות את זה״ שם את ״זה״ בסוף, ולכן יוצא put off it. off כותבים עם שתי f. of היא מילת יחס אחרת, שפירושה לרוב ״של״. וזכור: put off it שגוי, אבל put off the meeting נכון. הכלל חל רק על מילים קצרות כמו it, them, me."},
    {t:"phr", h:"היא העלתה רעיון מעולה.", w:"She came up a great idea.", o:["She came up with a great idea.","She came up a great idea.","She came with up a great idea."],
     y:"come up with + רעיון: שלוש מילים צמודות, בסדר הזה. בלי with (came up a great idea) המשפט שבור, ו־came with up הופך את הסדר. came up לבד פירושו ״עלה״ (הנושא עלה), משמעות אחרת."},
    {t:"phr", h:"נגמר לנו הקפה.", w:"The coffee is run out from us.", o:["We've run out of coffee.","The coffee is run out from us.","We've run out from coffee."],
     y:"באנגלית המשפט מתחיל באנשים: We've run out of coffee, כלומר ״אזל לנו״. בעברית ״נגמר לנו הקפה״, והמשפט מדבר על הקפה, ולכן מתפתים להתחיל ב־The coffee. אחרי run out בא of, ולא from."},
    {t:"phr", h:"אבדוק את זה.", w:"I'll look it into.", o:["I'll look into it.","I'll look it into.","I'll look on it."],
     y:"look into לא נפרד: look into it, ו־it בסוף. רוב הפעלים עם into, of ו־with לא נפרדים, בניגוד ל־put it off. look on it לא אומר ״לבדוק״: look at it פירושו להסתכל, ו־look into it פירושו לבדוק לעומק. ו־look it into שגוי, כי בפועל שלא נפרד לא מכניסים את it לאמצע."},
    {t:"phr", h:"בואו נדחה את הפגישה (בשיחה עם הצוות).", w:"We must postpone the meeting to a later date.", o:["Let's put off the meeting.","We must postpone the meeting to a later date.","Let's off put the meeting."],
     y:"בשיחה עם הצוות, postpone to a later date נשמע כמו מכתב רשמי. Let's put off the meeting טבעי ורגוע. off put הופך את הסדר: הפועל תמיד בא ראשון, והמילה הקטנה אחריו (או אחרי it)."},
    {t:"phr", h:"אני לא מצליח להבין איך זה עובד.", w:"I can't figure how this works out.", o:["I can't figure out how this works.","I can't figure how this works out.","I can't figure it how this works."],
     y:"figure out + שאלה (how, why, what): figure out how this works. המילה out נשארת צמודה ל־figure כשאחריה בא משפט ארוך. figure it how שגוי, כי it ו־how מתחרים על אותו מקום. figure it out בא לבד, בלי משפט אחריו."}
  ],
  choose: [
    {t:"frm", s:"I would be grateful if you ___ assist us.", o:["could","can","will"], y:"התשובה: could. I would be grateful if you could… = אודה לך אם תוכל. would ו־could הולכים יחד. can ו־will לא מתאימים אחרי would be grateful if."},
    {t:"frm", s:"I am writing to ___ about the position.", o:["inquire","inquiry","asking"], y:"התשובה: inquire. writing to + פועל בבסיס. inquire about = לברר לגבי, רשמי. inquiry הוא שם, ו־asking לא בא אחרי to."},
    {t:"frm", s:"We regret to ___ you that the event is cancelled.", o:["inform","tell to","say"], y:"התשובה: inform. inform you that… = להודיע לך ש…. say לא בא עם you ככה, ו־tell to לא מתאים כאן."},
    {t:"frm", s:"Please be ___ that the office is closed.", o:["advised","advice","advise"], y:"התשובה: advised. Please be advised that… = לידיעתך, ביטוי קבוע בסביל. advice הוא שם, ו־advise הוא פועל בבסיס, שלא בא אחרי be."},
    {t:"frm", s:"We require ___ information.", o:["further","furthers","much more of"], y:"התשובה: further. further information = מידע נוסף, רשמי. information לא סופרים, ולכן furthers ו־much more of לא מתאימים."},
    {t:"frm", s:"Applicants must obtain a visa ___ to arrival.", o:["prior","before","previous"], y:"התשובה: prior. prior to = לפני, רשמי, ותמיד עם to. before בא בלי to (before arrival), ו־previous to לא נפוץ במשמעות הזאת."},
    {t:"frm", s:"Please do not hesitate to ___ me.", o:["contact","contact with","contacting"], y:"התשובה: contact. contact me, בלי with. אחרי hesitate to בא פועל בבסיס, ולכן לא contacting. זה סיום רשמי וקבוע של מכתב."},
    {t:"phr", s:"Let's put ___ off until next week.", o:["it","off it","it to"], y:"התשובה: it. put it off: it באמצע, בין הפועל למילה הקטנה. off it הופך את הסדר, ו־it to לא מתאים לפני off."},
    {t:"phr", s:"She came up ___ a great idea.", o:["with","to","on"], y:"התשובה: with. come up with = להמציא, להעלות רעיון. to ו־on לא יוצרים את המשמעות הזאת. שלוש המילים תמיד יחד."},
    {t:"phr", s:"We've run out ___ coffee.", o:["of","from","with"], y:"התשובה: of. run out of = נגמר לנו. from ו־with לא מתאימים. שלוש המילים תמיד יחד, והדבר בא בסוף."},
    {t:"phr", s:"I'll look ___ it and get back to you.", o:["into","it","of"], y:"התשובה: into. look into it = לבדוק את זה. look of it לא קיים, ו־look it it שגוי. (יש גם look after it, ופירושו לטפל בזה או לשמור על זה.)"},
    {t:"phr", s:"They called ___ the party because of the rain.", o:["off","out","of"], y:"התשובה: off. call off = לבטל. call out פירושו לקרוא בקול, ו־of היא מילת יחס אחרת (״של״). עם it: call it off."},
    {t:"phr", s:"I can't figure ___ how this works.", o:["out","it","up"], y:"התשובה: out. figure out = להבין, לפתור. figure it how שגוי, ו־figure up לא קיים במשמעות הזאת."},
    {t:"phr", s:"Let's go ___ the plan one more time.", o:["over","on","in"], y:"התשובה: over. go over = לעבור על, לבדוק שוב. go on פירושו להמשיך, ו־go in פירושו להיכנס. go over לא נפרד: go over it."}
  ],
  meaning: [
    {t:"frm", e:"We regret to inform you that your application was not successful.", o:["צר לנו, אבל לא התקבלת","אנחנו מתחרטים שהודענו לך","הבקשה שלך הצליחה"], y:"We regret to inform you = צר לנו להודיע לך. זו הדרך הרשמית למסור חדשות רעות, ו־regret כאן לא אומר חרטה. ״אנחנו מתחרטים שהודענו לך״ הוא We regret informing you, עם ing. הבדל של סיומת אחת הופך הודעה לחרטה."},
    {t:"frm", e:"Please be advised that the office is closed on Friday.", o:["לידיעתך, המשרד סגור ביום שישי","אנחנו מייעצים לך לסגור את המשרד","קיבלת עצה לבוא ביום שישי"], y:"Please be advised = לידיעתך, הודעה רשמית על עובדה. זו לא עצה, למרות המילה advise, אלא הודעה שכדאי לדעת. ״אנחנו מייעצים לך לסגור״ הוא We advise you to close the office."},
    {t:"frm", e:"Further to our conversation, please find attached the contract.", o:["בהמשך לשיחתנו, מצורף החוזה","אחרי שיחה ארוכה, מצאנו את החוזה","שיחה נוספת תצורף לחוזה"], y:"Further to = בהמשך ל…, פתיחה רשמית. further כאן לא אומר ״רחוק יותר״. please find attached = מצורף."},
    {t:"frm", e:"Kindly reply at your earliest convenience.", o:["נא להשיב בהקדם האפשרי","תשיב רק כשנוח לך, אין לחץ","תענה בחביבות"], y:"at your earliest convenience = בהקדם האפשרי, ובפועל: מהר. זה לא ״מתי שנוח לך״, ו־kindly כאן פירושו ״נא״. kindly הוא גם ״בחביבות״, אבל לפני בקשה במכתב הוא פשוט ״נא״."},
    {t:"phr", e:"Let's put it off.", o:["בוא נדחה את זה","בוא נכבה את זה","בוא נוריד את זה"], y:"put off = לדחות. turn off פירושו לכבות, ו־take off פירושו להוריד (בגד). בפעלים כאלה (phrasal verbs) המילה הקטנה משנה הכול. לכן ״בוא נכבה את זה״ הוא Let's turn it off, ו״בוא נוריד את זה״ הוא Let's take it off."},
    {t:"phr", e:"I'll look into it.", o:["אבדוק את זה","אסתכל לתוך זה","אשמור על זה"], y:"look into = לבדוק, לחקור. זה לא ממש ״להסתכל לתוך״. ״לשמור על״ הוא look after, ו״להסתכל על״ הוא look at. כלומר ״אשמור על זה״ הוא I'll look after it."},
    {t:"phr", e:"We ran out of time.", o:["נגמר לנו הזמן","ברחנו מהזמן","רצנו מחוץ לזמן"], y:"run out of = נגמר לנו. אין כאן ריצה או בריחה: זה ביטוי שלם, שהמשמעות שלו לא נגזרת מהמילים. אחרי of בא הדבר שנגמר. ״ברחנו״ הוא We ran away, ו״רצנו מחוץ ל…״ (למשל לבניין) הוא We ran out of the building. אותן מילים, ורק הדבר שאחרי of מגלה את המשמעות."},
    {t:"phr", e:"He turned down the job offer.", o:["הוא סירב להצעת העבודה","הוא הנמיך את הצעת העבודה","הוא הפך את הצעת העבודה"], y:"turn down an offer = לסרב להצעה. turn down the music פירושו להנמיך, אבל עם offer זה סירוב מנומס להצעה. ״הוא הפך״ דבר פיזי היה He turned it over."}
  ],
  scene: {
    who: "Ben · your British teammate",
    intro: "בן, איש הצוות הבריטי שלך, עוזר לך לנסח הודעות לפני הפיץ׳: חלק רשמיות, לבנק ולקרן, וחלק יומיומיות, לצוות. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: במכתב רשמי I am writing to inquire, I would be grateful if you could ו־We regret to inform you, בלי קיצורים. בשיחה עם הצוות put it off, look into it ו־come up with: טבעי וקליל.",
    q: [
      {e:"How do we open the letter to the bank? We're asking about a loan.", h:"כתוב פתיחה רשמית: אני פונה כדי לברר לגבי הלוואה.", m:"I am writing to inquire about a loan."},
      {e:"And how do we ask them to send the forms?", h:"בקש ברשמיות: אודה לכם אם תוכלו לשלוח לנו את הטפסים.", m:"I would be grateful if you could send us the forms."},
      {e:"We have to tell a supplier we can't work with them. Formal, please.", h:"כתוב: צר לנו להודיע לכם שלא נוכל להמשיך.", m:"We regret to inform you that we are unable to continue."},
      {e:"Now the team chat. The meeting has to move to next week.", h:"אמור בקלילות: בוא נדחה את זה לשבוע הבא.", m:"Let's put it off until next week."},
      {e:"The server crashed again. What do you tell the team?", h:"אמור: אני אבדוק את זה ואחזור אליכם.", m:"I'll look into it and get back to you."},
      {e:"And we still don't have a name for the new feature.", h:"אמור שאתם צריכים להמציא שם חדש.", m:"We need to come up with a new name."}
    ]
  }
});
