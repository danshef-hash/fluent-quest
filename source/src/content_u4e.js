/* World 4, unit 5: professional email. Structure and fixed phrases (greetings, I'm writing to…, Please find attached, closings, register), and follow-ups, apologies and requests by email. */
window.UNITS.push({
  id: "u4e", world: 4, order: 7,
  chapter: "עולם 4 · מוביל פרויקטים",
  title: "מייל מקצועי",
  story: "לקוח לא שילם חשבונית כבר שלושה שבועות, ועוד שני מיילים מחכים לתשובה ממך. טלי, מהכספים, כותבת איתך משפט אחרי משפט. בסוף היחידה תכתוב מייל מסודר, תזכיר בנימוס, ותתנצל ותבקש בלי להישמע לחוץ או כועס.",
  goals: [
    "לפתוח ולסגור נכון: Hi Dana, / Dear Ms. Cohen, / Best regards,",
    "להגיד את המטרה מוקדם: I'm writing to ask about…",
    "לצרף ולבקש: Please find attached… / Please let me know if…",
    "להזכיר בלי לחץ: I'm just following up on… / Any update on…?",
    "להתנצל ולבקש עד תאריך: Sorry for the late reply. / I'd appreciate it if you could send it by Friday."
  ],
  coach: "World 4 (B2), unit 'Professional email': structure (greeting, optional opener, purpose line, short body, request / next step, closing), register (Hi + first name / Hello / Dear Ms. + surname; Thanks, / Best, / Best regards, / Kind regards, / Yours sincerely,), purpose phrases (I'm writing to…, I'm writing regarding…, Just a quick note to…), attachments (Please find attached…, I've attached…), closings (Please let me know if you have any questions, I look forward to hearing from you, Thanks in advance, Please don't hesitate to contact me), subject lines; follow-ups (I'm just following up on…, Just checking in about…, Any update on…?), apologies (Sorry for the late reply, Apologies for the delay, I apologize for any inconvenience, sorry for + -ing), referring back (As mentioned in my last email, As we discussed), requests and deadlines (Could you please…, Would it be possible to…, I'd appreciate it if you could…, by Friday vs until), and what to avoid (I remind you that…, As I already told you…, ASAP!!!). Typical Hebrew-speaker errors: 'I look forward to hear from you', 'I attach you the file', 'I write for ask', 'Thanks for your mail', 'Dear Dana Cohen,', 'Update me', 'I remind you that…', 'Sorry about the late', 'Sorry for miss your call', 'I will appreciate if… until Friday'.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "eml",
    name: "מבנה המייל: I'm writing to…",
    tag: "Hi Dana, / I'm writing to… / Please find attached… / Best regards,",
    goal: "לכתוב מייל מקצועי מסודר: פתיחה, מטרה, גוף, בקשה וסגירה.",
    train: [["Hi Dana,","rest","פתיחה"],["I'm writing","ing","אני כותב"],["to ask about","v","מטרה"],["the invoice","rest","הנושא"]],
    hint: ["פתיחה: Hi Dana, (רגיל בעבודה) / Dear Ms. Cohen, (רשמי) / Hello team,","משפט מטרה, מוקדם: I'm writing to… / Just a quick note to…","קובץ מצורף: Please find attached… / I've attached…","סגירה: Please let me know if… / I look forward to hearing from you. / Best regards,"],
    dis: ["for","at","by","from"],
    chunks: [
      {e:"I'm writing to …", h:"אני כותב כדי ל…"},
      {e:"I hope you're well.", h:"מקווה שאתה בטוב."},
      {e:"Please find attached …", h:"מצורף …"},
      {e:"Thank you for your email.", h:"תודה על המייל."},
      {e:"Please let me know if …", h:"תעדכן אותי אם …"},
      {e:"I look forward to hearing from you.", h:"מחכה לתשובתך."},
      {e:"Best regards,", h:"בברכה,"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "מייל מקצועי באנגלית בנוי תמיד מאותם חלקים, ובכל חלק יש כמה משפטים קבועים שכולם משתמשים בהם.",
        "מי שמכיר אותם לא צריך להמציא כל מייל מחדש. בוחרים משפט לכל חלק, וממלאים את הפרטים."
      ]},
      {h:"המבנה", p:[
        "§פתיחה: Hi Dana, / Dear Mr. Lee,",
        "§שורת פתיחה (לא חובה): I hope you're well. / Thanks for your email.",
        "§מטרה: I'm writing to…",
        "§גוף: הפרטים, קצר וברור",
        "§בקשה או צעד הבא: Could you…? / Please let me know…",
        "§סגירה: Best regards, + שם"
      ]},
      {h:"רמת רשמיות", p:[
        "לחבר או לעמית קרוב: פותחים ב־Hi Tom, וסוגרים ב־Thanks, או Cheers, (נפוץ בבריטניה).",
        "רגיל בעבודה: פותחים ב־Hi Tom, או Hello Tom, וסוגרים ב־Best, או Best regards,",
        "רשמי מאוד, למשל לבנק או למישהו שאתה לא מכיר: פותחים ב־Dear Mr. Smith, וסוגרים ב־Kind regards, או Yours sincerely,",
        "אם אתה מתלבט, בחר באמצע: Hi ושם פרטי בהתחלה, ו־Best regards בסוף. זה מתאים כמעט לכל חברה היום."
      ]},
      {h:"משפט המטרה", p:[
        "משפט המטרה אומר למה כתבת: I'm writing to ask about… (כדי לשאול על…). I'm writing to let you know that… (כדי לעדכן ש…). I'm writing regarding… (בנוגע ל…). Just a quick note to… (רק הודעה קצרה כדי…).",
        "שמים אותו בשורה הראשונה או השנייה. מי שקורא עשרות מיילים ביום רוצה להבין מיד מה מבקשים ממנו."
      ]},
      {h:"קבצים מצורפים", p:[
        "שלוש דרכים לומר שצירפת קובץ: Please find attached the report (רשמי, ״מצורף הדוח״). I've attached the slides (רגיל, ״צירפתי את המצגת״). Attached is the invoice (״מצורפת החשבונית״).",
        "בעברית ״אני מצרף לך את הקובץ״, ולכן יוצא I attach you the file. אחרי attach בא רק הקובץ, בלי ״לך״: I've attached the file."
      ]},
      {h:"סגירה", p:[
        "משפטים לפני החתימה: Please let me know if you have any questions (אם יש שאלות, תגיד לי). I look forward to hearing from you (מחכה לשמוע ממך). Thanks in advance (תודה מראש). Please don't hesitate to contact me (אל תהסס לפנות אליי).",
        "אחרי look forward to הפועל בא עם ing: hearing, ולא hear. ה־to כאן הוא ״ל…״ שאחריו בא שם, כמו ב־I look forward to the meeting (מצפה לפגישה)."
      ]},
      {h:"שורת נושא", p:[
        "שורת הנושא קצרה וברורה, כמו כותרת: Invoice for March (חשבונית למרץ). Question about the demo (שאלה על ההדגמה). Meeting on Thursday (פגישה ביום חמישי).",
        "Hi לבדו לא אומר כלום, ו־Important!!! נראה כמו ספאם. הקורא צריך להבין מהשורה הזאת על מה המייל."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "מיילים בעברית קצרים וישירים. כשמתרגמים אותם כמו שהם, יוצא מייל בלי פתיחה, בלי please ובלי סגירה, והקורא עלול לחשוב שאתה כועס.",
        "״בנוגע ל…״ יוצא regarding to. המילה regarding כבר כוללת את ה״ל״: I'm writing regarding the order, בלי to. פשוט יותר: about the order."
      ]}
    ],
    bridges: [
      {h:"אני כותב כדי לשאול על החשבונית", e:"I'm writing to ask about the invoice.", n:"המשפט הראשון אומר מיד למה אתה כותב. אחרי to בא פועל: ask. לפני דבר אומרים about."},
      {h:"מצורף הדוח", e:"Please find attached the report.", n:"תרגום מילולי: ״אנא מצא את הדוח מצורף״. אף אחד לא מחפש כלום, זה פשוט נוסח קבוע."},
      {h:"תודה על המייל", e:"Thank you for your email.", n:"for אחרי Thank you, ולא on. ו־email ולא mail, כי mail הוא דואר של מכתבים."},
      {h:"תעדכן אותי אם יש שאלות", e:"Please let me know if you have any questions.", n:"משפט סיום שמתאים כמעט לכל מייל. בעברית ״אם יש שאלות״, ובאנגלית אומרים למי: if you have."},
      {h:"מחכה לתשובתך", e:"I look forward to hearing from you.", n:"to כאן הוא ״ל…״ כמו לפני שם, ולכן אחריו hearing עם ing, ולא hear."},
      {h:"מקווה שאת בטוב", e:"I hope you're well.", n:"באה אחרי השם ולפני העניין עצמו. מתאימה לגבר, לאישה ולכמה אנשים."}
    ],
    pairs: [
      {a:["Hi Dana,","היי דנה, (רגיל בעבודה)"], b:["Dear Ms. Cohen,","גברת כהן היקרה, (רשמי)"], w:"Hi Dana מתאים לרוב המיילים בעבודה, גם למי שלא פגשת. Dear Ms. Cohen שמור למייל רשמי, למשל לגוף גדול או בקשת עבודה."},
      {a:["Best regards,","בברכה, (רגיל)"], b:["Yours sincerely,","בכבוד רב, (רשמי מאוד)"], w:"Best regards תמיד בטוח. Yours sincerely מתאים למכתב רשמי, ובמייל רגיל הוא נשמע כבד."},
      {a:["I look forward to hearing from you.","מחכה לתשובתך. (רשמי)"], b:["Talk soon!","נדבר! (חברי)"], w:"הבחירה תלויה בקשר. ללקוח חדש: I look forward to. לעמית שמדברים איתו כל יום: Talk soon!"},
      {a:["Please find attached the report.","מצורף הדוח. (רשמי)"], b:["I've attached the report.","צירפתי את הדוח. (רגיל)"], w:"שתי הדרכים נכונות. Please find attached נשמע כמו מכתב. I've attached נשמע כמו אדם שמדבר, והיום מעדיפים אותו."}
    ],
    examples: [
      {e:"I'm writing to ask about the invoice.", h:"אני כותב כדי לשאול על החשבונית.", c:"work"},
      {e:"Please find attached the report.", h:"מצורף הדוח.", c:"work"},
      {e:"Thank you for your email.", h:"תודה על המייל.", c:"work"},
      {e:"Please let me know if you have any questions.", h:"תעדכן אותי אם יש לך שאלות.", c:"work"},
      {e:"I look forward to hearing from you.", h:"מחכה לתשובתך.", c:"work"},
      {e:"I hope you're well.", h:"מקווה שאתה בטוב.", c:"friends"},
      {e:"I'm writing to confirm our meeting on Thursday.", h:"אני כותב כדי לאשר את הפגישה שלנו ביום חמישי.", c:"work"},
      {e:"I've attached the slides from today.", h:"צירפתי את השקפים מהיום.", c:"work"},
      {e:"Dear Ms. Cohen, thank you for your quick reply.", h:"גברת כהן היקרה, תודה על התשובה המהירה.", c:"work"},
      {e:"I'm writing to book a table for four on Friday.", h:"אני כותב כדי להזמין שולחן לארבעה ביום שישי.", c:"food"},
      {e:"I'm writing regarding my order from last week.", h:"אני כותב בנוגע להזמנה שלי מהשבוע שעבר.", c:"tech"},
      {e:"Could you please send me the updated version?", h:"תוכל בבקשה לשלוח לי את הגרסה המעודכנת?", c:"work"},
      {e:"Just a quick note to say thank you.", h:"רק כמה מילים כדי להגיד תודה.", c:"friends"},
      {e:"I'm writing to let you know that I'll be away next week.", h:"אני כותב כדי לעדכן שלא אהיה כאן בשבוע הבא.", c:"work"},
      {e:"Thanks in advance for your help.", h:"תודה מראש על העזרה.", c:"work"},
      {e:"I'm writing to ask about the apartment on Herzl Street.", h:"אני כותב כדי לשאול על הדירה ברחוב הרצל.", c:"home"},
      {e:"Please see the details below.", h:"הפרטים מופיעים למטה.", c:"work"},
      {e:"Thank you for getting back to me so quickly.", h:"תודה שחזרת אליי כל כך מהר.", c:"work"},
      {e:"I'm writing to request a refund.", h:"אני כותב כדי לבקש החזר כספי.", c:"tech"},
      {e:"I'd like to book a double room for two nights.", h:"הייתי רוצה להזמין חדר זוגי לשני לילות.", c:"travel"},
      {e:"Could you confirm that you received the payment?", h:"תוכל לאשר שקיבלת את התשלום?", c:"work"},
      {e:"Best regards and have a great weekend.", h:"בברכה, וסוף שבוע נעים.", c:"work"},
      {e:"I'm writing to apply for the position of project manager.", h:"אני כותב כדי להגיש מועמדות לתפקיד מנהל פרויקטים.", c:"work"},
      {e:"Please don't hesitate to contact me.", h:"אל תהסס לפנות אליי.", c:"work"},
      {e:"I'm writing to ask if my son can join the class.", h:"אני כותב כדי לשאול אם הבן שלי יכול להצטרף לכיתה.", c:"learn"},
      {e:"It was great to meet you yesterday.", h:"היה נהדר לפגוש אותך אתמול.", c:"friends"},
      {e:"Following our conversation, I've attached the offer.", h:"בהמשך לשיחתנו, צירפתי את ההצעה.", c:"work"},
      {e:"I'm writing about the problem with my internet connection.", h:"אני כותב בנוגע לבעיה בחיבור האינטרנט שלי.", c:"tech"},
      {e:"Hope you had a great weekend!", h:"מקווה שהיה לך סוף שבוע נהדר!", c:"friends"},
      {e:"As discussed, the meeting will start at ten.", h:"כפי שסיכמנו, הפגישה תתחיל בעשר.", c:"work"},
      {e:"Please reply by Friday if possible.", h:"אנא השב עד יום שישי, אם אפשר.", c:"work"},
      {e:"Thank you for your patience.", h:"תודה על הסבלנות.", c:"work"}
    ]
  },
  {
    id: "emf",
    name: "מעקב, התנצלות ובקשה במייל",
    tag: "I'm just following up on… / Sorry for the late reply. / I'd appreciate it if…",
    goal: "להזכיר בנימוס, להתנצל על עיכוב, ולבקש במייל בלי להישמע לחוץ או כועס.",
    train: [["I'm just","be","אני רק"],["following up","ing","עושה מעקב"],["on","rest","לגבי"],["my last email","rest","השאר"]],
    hint: ["להזכיר בלי לחץ: I'm just following up on… / Just checking in about… / Any update on…?","להתנצל: Sorry for the late reply / Apologies for the delay. אחרי sorry for: שם או ing","להפנות למה שנכתב: As mentioned in my last email… / As we discussed…","לבקש עם תאריך: Could you send it by Friday? / I'd appreciate it if you could…"],
    dis: ["remind","until","to","told"],
    chunks: [
      {e:"I'm just following up on …", h:"רק בודק מה לגבי …"},
      {e:"Sorry for the late reply.", h:"סליחה על התשובה המאוחרת."},
      {e:"Apologies for the delay.", h:"מתנצל על העיכוב."},
      {e:"As mentioned in my last email, …", h:"כפי שכתבתי במייל הקודם, …"},
      {e:"I'd appreciate it if …", h:"אודה לך אם …"},
      {e:"Just a reminder that …", h:"רק תזכורת ש…"},
      {e:"Any update on …?", h:"יש עדכון לגבי …?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "חלק גדול מהמיילים בעבודה הם המשך של משהו: מזכירים, מתנצלים על עיכוב, או מבקשים שוב.",
        "אלה מיילים עדינים. אותה תזכורת יכולה להישמע כמו עזרה או כמו האשמה, וההבדל הוא במשפט הפתיחה."
      ]},
      {h:"מעקב: follow up", p:[
        "שלוש פתיחות לתזכורת: I'm just following up on my email from Monday (בהמשך למייל שלי מיום שני). Just checking in about the contract (רק בודק מה עם החוזה). Any update on the invoice? (יש חדש לגבי החשבונית?)",
        "המילה just (״רק״) היא שמרככת. היא אומרת: אני לא לוחץ, רק מזכיר."
      ]},
      {h:"התנצלות", p:[
        "שלוש רמות של התנצלות: Sorry for the late reply (רגיל, ״סליחה שאני עונה באיחור״). Apologies for the delay (מקצועי, ״מתנצל על העיכוב״). I apologize for any inconvenience (רשמי, ״מתנצלים על אי־הנוחות״).",
        "אחרי sorry for בא שם של דבר (the delay), או פועל עם ing: Sorry for missing your call (סליחה שפספסתי את השיחה שלך). אפשר גם בלי for, עם משפט רגיל: Sorry I missed your call."
      ]},
      {h:"להפנות למה שכבר נכתב", p:[
        "כשכבר כתבת או אמרת משהו, אפשר להזכיר את זה בעדינות: As mentioned in my last email… (כפי שכתבתי במייל הקודם…). As we discussed on the phone… (כפי שדיברנו בטלפון…). As you know… (כידוע לך…).",
        "As I already told you אומר בערך אותו דבר, אבל נשמע כמו ״כבר אמרתי לך!״. המילים already ו־told you הן שעושות את זה."
      ]},
      {h:"בקשות", p:[
        "בקשות, מהרגילה למנומסת מאוד: Could you please send it? (תוכל לשלוח בבקשה?) Would it be possible to send it today? (יהיה אפשר לשלוח היום?) I'd appreciate it if you could send it (אודה לך אם תוכל לשלוח).",
        "במשפט האחרון it הוא חובה: I'd appreciate it if…. בעברית אין לו תרגום, ולכן קל לשכוח אותו."
      ]},
      {h:"דדליין בנימוס", p:[
        "נותנים תאריך בצורה של בקשה: Could you send it by Friday? (תוכל לשלוח עד יום שישי?) It would be great to have it by Thursday (יהיה נהדר לקבל את זה עד יום חמישי).",
        "ל״עד״ יש שתי מילים באנגלית. by הוא ״לא יאוחר מ…״: Send it by Friday. until הוא ״כל הזמן עד…״: I'll be away until Friday (לא אהיה פה עד יום שישי)."
      ]},
      {h:"מה לא לכתוב", p:[
        "משפטים שסוגרים את הדלת: As I told you three times… (כמו שאמרתי לך שלוש פעמים). Why didn't you answer? (למה לא ענית?) גם ASAP!!! עם סימני קריאה נשמע כמו צעקה.",
        "כשזה באמת דחוף, אומרים את זה בלי להאשים: Just following up, as this is time-sensitive (רק מזכיר, כי זה עניין דחוף)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אני מזכיר לך ש…״ יוצא I remind you that…, ובאנגלית זה נשמע כמו מורה שנוזפת בתלמיד. אומרים Just a quick reminder that… (רק תזכורת קצרה ש…).",
        "״סליחה על האיחור״ יוצא Sorry about the late. late הוא תיאור (״מאוחר״), ולא שם של דבר. אומרים Sorry for the delay, או Sorry for the late reply."
      ]}
    ],
    bridges: [
      {h:"רק בודק מה לגבי המייל הקודם שלי", e:"I'm just following up on my last email.", n:"follow up on הוא ״לחזור לנושא״. just מראה שאתה לא לוחץ."},
      {h:"סליחה על התשובה המאוחרת", e:"Sorry for the late reply.", n:"late הוא תיאור, ולכן חייב אחריו דבר: reply. לא Sorry for the late."},
      {h:"כפי שכתבתי במייל הקודם", e:"As mentioned in my last email.", n:"מזכיר בנימוס שכבר כתבת, בלי לומר ״כבר אמרתי לך״."},
      {h:"אודה לך אם תשלח את זה עד שישי", e:"I'd appreciate it if you could send it by Friday.", n:"by הוא ״עד, ולא מאוחר יותר״. ה־it אחרי appreciate נראה מיותר, אבל הוא חובה."},
      {h:"יש עדכון לגבי החשבונית?", e:"Any update on the invoice?", n:"קצר וידידותי, מתאים לשורת נושא או להודעה. מתאים למי שכבר מכירים."},
      {h:"רק תזכורת שהפגישה מחר", e:"Just a reminder that the meeting is tomorrow.", n:"reminder הוא ״תזכורת״. remind הוא ״להזכיר״, ולכן הוא לא יכול לבוא אחרי a."}
    ],
    pairs: [
      {a:["I remind you that the meeting is tomorrow.","אני מזכיר לך ש… (נשמע כמו נזיפה)"], b:["Just a reminder that the meeting is tomorrow.","רק תזכורת ש… (ידידותי)"], w:"I remind you נשמע כמו מורה שנוזפת. Just a reminder מדבר על התזכורת ולא עליך, ולכן הוא רך."},
      {a:["As I already told you…","כמו שכבר אמרתי לך… (כועס)"], b:["As mentioned in my last email…","כפי שכתבתי במייל הקודם… (מקצועי)"], w:"already ו־told you מאשימים: לא הקשבת. As mentioned רק מצביע על המייל הקודם."},
      {a:["Sorry for the late reply.","סליחה על התשובה המאוחרת."], b:["Apologies for the delay.","מתנצל על העיכוב."], w:"late reply: כשענית מאוחר. delay: כל עיכוב, גם של משלוח או פרויקט. Apologies רשמי יותר מ־Sorry."},
      {a:["Send it ASAP.","שלח בהקדם האפשרי. (לחוץ)"], b:["Could you send it by Friday?","תוכל לשלוח את זה עד שישי? (ברור ומנומס)"], w:"ASAP לוחץ, וגם לא אומר מתי. תאריך עם could ברור יותר, ודווקא הוא מקבל תשובה מהר."}
    ],
    examples: [
      {e:"I'm just following up on my last email.", h:"רק בודק מה לגבי המייל הקודם שלי.", c:"work"},
      {e:"Sorry for the late reply.", h:"סליחה על התשובה המאוחרת.", c:"work"},
      {e:"As mentioned in my last email, the price has changed.", h:"כפי שכתבתי במייל הקודם, המחיר השתנה.", c:"work"},
      {e:"I'd appreciate it if you could send it by Friday.", h:"אודה לך אם תשלח את זה עד יום שישי.", c:"work"},
      {e:"Any update on the invoice?", h:"יש עדכון לגבי החשבונית?", c:"work"},
      {e:"Just a reminder that the meeting is tomorrow.", h:"רק תזכורת שהפגישה מחר.", c:"work"},
      {e:"Apologies for the delay.", h:"מתנצל על העיכוב.", c:"work"},
      {e:"Just checking in about the contract.", h:"רק בודק מה קורה עם החוזה.", c:"work"},
      {e:"As we discussed on the phone, I've attached the offer.", h:"כפי שדיברנו בטלפון, צירפתי את ההצעה.", c:"work"},
      {e:"Sorry for missing your call.", h:"סליחה שפספסתי את השיחה שלך.", c:"friends"},
      {e:"I apologize for any inconvenience.", h:"אני מתנצל על אי־הנוחות.", c:"tech"},
      {e:"Would it be possible to move our call to Monday?", h:"יהיה אפשר להעביר את השיחה שלנו ליום שני?", c:"work"},
      {e:"Could you please confirm by the end of the day?", h:"תוכל בבקשה לאשר עד סוף היום?", c:"work"},
      {e:"I wanted to check if you received my message.", h:"רציתי לבדוק אם קיבלת את ההודעה שלי.", c:"tech"},
      {e:"Sorry for the confusion.", h:"סליחה על הבלבול.", c:"work"},
      {e:"It would be great to have your feedback by Thursday.", h:"יהיה נהדר לקבל את המשוב שלך עד יום חמישי.", c:"work"},
      {e:"Thanks for your patience while we fix the problem.", h:"תודה על הסבלנות בזמן שאנחנו מתקנים את הבעיה.", c:"tech"},
      {e:"Just following up on our conversation about the apartment.", h:"רק חוזר אליך בהמשך לשיחה שלנו על הדירה.", c:"home"},
      {e:"I'm sorry for the short notice.", h:"מצטער על ההתראה הקצרה.", c:"work"},
      {e:"Could you please resend the file? It didn't open.", h:"תוכל בבקשה לשלוח שוב את הקובץ? הוא לא נפתח.", c:"tech"},
      {e:"As you know, the deadline is next week.", h:"כפי שאתה יודע, הדדליין בשבוע הבא.", c:"learn"},
      {e:"I'd be grateful if you could reply soon.", h:"אודה לך אם תענה בקרוב.", c:"learn"},
      {e:"Sorry for the late payment. It's been sent now.", h:"סליחה על התשלום המאוחר. הוא נשלח עכשיו.", c:"home"},
      {e:"Just a quick follow-up on the delivery date.", h:"רק מעקב קצר לגבי תאריך המשלוח.", c:"food"},
      {e:"We're still waiting for the documents.", h:"אנחנו עדיין מחכים למסמכים.", c:"work"},
      {e:"Could you let me know when you're free?", h:"תוכל לעדכן אותי מתי אתה פנוי?", c:"friends"},
      {e:"Apologies, I sent the wrong file. Here is the correct one.", h:"סליחה, שלחתי את הקובץ הלא נכון. הנה הנכון.", c:"work"},
      {e:"Just checking that you're still okay with Friday.", h:"רק בודק שיום שישי עדיין מתאים לך.", c:"friends"},
      {e:"I haven't heard back from you, so I wanted to check in.", h:"לא קיבלתי ממך תשובה, אז רציתי לבדוק.", c:"work"},
      {e:"Please accept our apologies for the delay.", h:"אנא קבלו את התנצלותנו על העיכוב.", c:"travel"},
      {e:"Any news about our booking?", h:"יש חדש לגבי ההזמנה שלנו?", c:"travel"},
      {e:"Sorry to bother you again, but this is quite urgent.", h:"סליחה שאני מטריד שוב, אבל זה די דחוף.", c:"work"}
    ]
  }
  ],
  traps: [
    {t:"eml", h:"מחכה לתשובתך.", w:"I look forward to hear from you.", o:["I look forward to hearing from you.","I look forward to hear from you.","I'm looking forward hearing from you."],
     y:"look forward to: כאן to היא מילת יחס, ולכן אחריה ing: to hearing. בעברית ״מחכה לשמוע״ עם פועל רגיל, ולכן יוצא to hear. בלי to (forward hearing) המבנה חסר. זכור כך: look forward to a holiday, דבר. לכן גם פועל שבא שם צריך להיראות כמו דבר, עם ing."},
    {t:"eml", h:"מצורף הדוח.", w:"I attach you the report.", o:["Please find attached the report.","I attach you the report.","I attached for you the report."],
     y:"הביטוי הקבוע: Please find attached the report, או I've attached the report. attach לא מקבל ״לך״ ישירות, ולכן attach you שגוי. attached for you נשמע זר."},
    {t:"eml", h:"אני כותב כדי לשאול על החשבונית.", w:"I write for ask about the invoice.", o:["I'm writing to ask about the invoice.","I write for ask about the invoice.","I'm writing for asking about the invoice."],
     y:"משפט המטרה הקבוע: I'm writing to + פועל. ״כדי ל…״ הוא to, לא for. I'm writing (ולא I write), כי זה מה שקורה עכשיו, במייל הזה."},
    {t:"eml", h:"תודה על המייל.", w:"Thank you about your email.", o:["Thank you for your email.","Thank you about your email.","Thank you on your email."],
     y:"״תודה על״ הוא Thank you for, ולא on, שהוא תרגום של ״על״. גם about שגוי כאן: הוא ״על״ של נושא (a book about dogs), ולא של תודה. אפשר גם קצר: Thanks for your email."},
    {t:"eml", h:"גברת כהן היקרה, (פתיחה רשמית)", w:"Dear Dana Cohen,", o:["Dear Ms. Cohen,","Dear Dana Cohen,","Dear Cohen,"],
     y:"בפתיחה רשמית: Dear, אחריו Mr. או Ms.,\u200F ואחריו שם המשפחה: Dear Ms. Cohen. שם מלא (Dana Cohen) לא מקובל בפתיחה, ושם משפחה לבדו, בלי Ms. או Mr.,\u200F נשמע גס. בפתיחה רגילה בעבודה: Hi Dana. Ms. מתאים לכל אישה, נשואה או לא. לגבר אומרים Mr."},
    {t:"eml", h:"תעדכן אותי אם יש לך שאלות.", w:"Update me if you have questions.", o:["Please let me know if you have any questions.","Update me if you have questions.","Let me to know if you have questions."],
     y:"הביטוי הקבוע במייל: Please let me know if you have any questions. Update me נשמע כמו פקודה. ואחרי let me בא פועל בבסיס, בלי to."},
    {t:"emf", h:"רק תזכורת שהפגישה מחר.", w:"I remind you that the meeting is tomorrow.", o:["Just a reminder that the meeting is tomorrow.","I remind you that the meeting is tomorrow.","I'm reminding you the meeting tomorrow."],
     y:"I remind you that… נשמע באנגלית כמו נזיפה של מורה. Just a reminder that… ידידותי ומקצועי. האפשרות השלישית חסרה is, והיא עדיין נשמעת כמו נזיפה."},
    {t:"emf", h:"סליחה על התשובה המאוחרת.", w:"Sorry about the late.", o:["Sorry for the late reply.","Sorry about the late.","Sorry on the late reply."],
     y:"late הוא תיאור (״מאוחר״), ואחרי the חייב לבוא דבר: the late reply. the late לבד הוא גם ביטוי אחר לגמרי, ״המנוח״, ולכן כדאי להיזהר. on הוא תרגום של ״על״, ובהתנצלות אומרים for או about."},
    {t:"emf", h:"סליחה שפספסתי את השיחה שלך.", w:"Sorry for miss your call.", o:["Sorry for missing your call.","Sorry for miss your call.","Sorry to missed your call."],
     y:"אחרי sorry for בא שם או פועל עם ing: Sorry for missing your call. miss בבסיס אחרי for שגוי. אפשר גם Sorry I missed your call."},
    {t:"emf", h:"כפי שכתבתי במייל הקודם…", w:"Like I already told you…", o:["As mentioned in my last email…","Like I already told you…","As I said you before…"],
     y:"As mentioned in my last email מקצועי ולא מאשים. Like I already told you נשמע כועס. As I said you שגוי: say לא בא עם ״לך״ ישירות."},
    {t:"emf", h:"אודה לך אם תשלח את זה עד שישי.", w:"I will appreciate if you send it until Friday.", o:["I'd appreciate it if you could send it by Friday.","I will appreciate if you send it until Friday.","I appreciate you send it by Friday."],
     y:"הביטוי: I'd appreciate it if you could…, עם it. ״עד״ כדדליין הוא by, לא until (until = לאורך כל הזמן עד). I appreciate you send חסר if ו־could."},
    {t:"emf", h:"יש עדכון לגבי החשבונית?", w:"There is update about the invoice?", o:["Any update on the invoice?","There is update about the invoice?","Is any update the invoice?"],
     y:"שאלה קצרה ומקצועית: Any update on the invoice? There is update חסר a, והוא בסדר של משפט רגיל עם סימן שאלה. האפשרות השלישית חסרה מילת יחס."}
  ],
  choose: [
    {t:"eml", s:"I look forward to ___ from you.", o:["hearing","hear","heard"], y:"התשובה: hearing. to בביטוי look forward to הוא ״ל…״ כמו לפני שם, ולכן הפועל אחריו מקבל ing. hear מתאים אחרי to רגיל (I want to hear). heard היא צורת עבר, ולא באה אחרי to אף פעם."},
    {t:"eml", s:"I'm writing ___ ask about the invoice.", o:["to","for","for to"], y:"התשובה: to. ״אני כותב כדי לשאול״: לפני פועל (ask) בא to. for בא לפני דבר (I'm writing for information). for to הוא תרגום של ״כדי ל…״, ולא קיים באנגלית."},
    {t:"eml", s:"Please find ___ the report.", o:["attached","attach","attaching"], y:"התשובה: attached. הקובץ ״מצורף״, כלומר מישהו צירף אותו, ולכן צריך את הצורה השלישית. attach הוא ״לצרף״, ו־attaching הוא ״מצרף״. שתיהן מתארות את מי שעושה, ולא את הקובץ."},
    {t:"eml", s:"Thank you ___ your email.", o:["for","on","about"], y:"התשובה: for. Thank you תמיד בא עם for. בעברית ״תודה על״, ולכן מתבקשים on או about, אבל שניהם לא באים אחרי Thank you."},
    {t:"eml", s:"Please let me ___ if you have any questions.", o:["know","to know","knowing"], y:"התשובה: know. אחרי let me הפועל כמו במילון: let me know. to know ו־knowing לא אפשריים אחרי let. הביטוי פירושו ״תעדכן אותי״."},
    {t:"eml", s:"Best ___,", o:["regards","regard","regarding"], y:"התשובה: regards. Best regards היא סגירה קבועה, תמיד עם s. regard בלי s לא מתאים כאן. regarding היא מילה אחרת: ״בנוגע ל…״, ומתאימה לאמצע המייל."},
    {t:"eml", s:"I hope you're ___.", o:["well","good to","fine to"], y:"התשובה: well. I hope you're well = מקווה שאתה בטוב. well כאן הוא ״בריא, בסדר״. אחרי good to או fine to חייב לבוא פועל (good to go), ולכן הם משאירים את המשפט פתוח."},
    {t:"emf", s:"I'm just following ___ on my last email.", o:["up","down","after"], y:"התשובה: up. follow up on הוא ״לחזור לנושא כדי לבדוק מה קורה״. המילה הקטנה היא חלק מהפועל: follow after לא קיים במשמעות הזאת, ו־follow down פירושו לרדת אחרי מישהו."},
    {t:"emf", s:"Sorry for the late ___.", o:["reply","late","answering"], y:"התשובה: reply. אחרי התיאור late צריך דבר: reply (תשובה). late late חוזר על אותה מילה. answering הוא פועל עם ing, ולא בא אחרי the late. אפשר גם Sorry for answering late."},
    {t:"emf", s:"Sorry for ___ your call.", o:["missing","miss","missed"], y:"התשובה: missing. אחרי for הפועל מקבל ing: Sorry for missing your call. miss ו־missed לא באים אחרי for. אפשר גם משפט שלם: Sorry I missed your call."},
    {t:"emf", s:"I'd appreciate ___ if you could send it.", o:["it","that","this"], y:"התשובה: it. זה ביטוי שצריך לקבל כמו שהוא: I'd appreciate it if. ה־it עומד במקום מה שיבוא אחרי if. that ו־this מצביעים על משהו מסוים שכבר הוזכר, ולכן לא מתאימים."},
    {t:"emf", s:"Could you send it ___ Friday?", o:["by","until","in"], y:"התשובה: by. by Friday: לכל המאוחר ביום שישי. until Friday מתאר משהו שנמשך לאורך כל הזמן (I'm here until Friday), ושליחה קורה ברגע אחד. in לא בא לפני ימים."},
    {t:"emf", s:"As ___ in my last email, the price has changed.", o:["mentioned","I mentioned you","mentioning"], y:"התשובה: mentioned. As mentioned = ״כפי שצוין״, נוסח קבוע בלי I. אחרי As צריך כאן את הצורה השלישית, ולכן לא mentioning. I mentioned you פירושו ״הזכרתי אותך״, ולא ״הזכרתי לך״."},
    {t:"emf", s:"Just a ___ that the meeting is tomorrow.", o:["reminder","remind","remember"], y:"התשובה: reminder. אחרי a צריך שם של דבר: a reminder = תזכורת. remind הוא פועל, ״להזכיר למישהו״. remember הוא ״לזכור״ בעצמך. בעברית כולן מאותו שורש, ולכן קל להתבלבל."}
  ],
  meaning: [
    {t:"eml", e:"Please find attached the report.", o:["מצורף הדוח","בבקשה תמצא את הדוח","הדוח אבד"], y:"Please find attached הוא נוסח קבוע: ״מצורף״. אף אחד לא מבקש ממך לחפש, למרות המילה find. ״הדוח אבד״ הוא The report is lost, ושם באמת צריך למצוא."},
    {t:"eml", e:"I look forward to hearing from you.", o:["מחכה לתשובתך","אני מסתכל קדימה","שמעתי ממך"], y:"look forward to הוא ״לצפות ל…, לחכות בשמחה״, ו־hear from you הוא ״לקבל ממך תשובה״. לכן זה לא ״מסתכל קדימה״ במובן הפשוט. ״שמעתי ממך״ הוא I heard from you."},
    {t:"eml", e:"I'm writing regarding my order.", o:["אני כותב בנוגע להזמנה שלי","אני כותב את ההזמנה שלי","אני מזמין שוב"], y:"regarding הוא ״בנוגע ל…״, מילה רשמית במקום about. ״אני כותב את ההזמנה״ הוא I'm writing my order, בלי regarding. ״אני מזמין שוב״ הוא I'm ordering again."},
    {t:"eml", e:"Please don't hesitate to contact me.", o:["אל תהסס לפנות אליי","אל תפנה אליי","תפנה אליי מהר"], y:"hesitate הוא ״להסס״, ויש כאן שתי מילים שליליות: don't ו־hesitate. ביחד הן חיוביות: פנה בחופשיות. ״אל תפנה אליי״ הוא Please don't contact me. ״מהר״ לא נאמר כאן בכלל."},
    {t:"emf", e:"I'm just following up on my last email.", o:["אני רק בודק מה לגבי המייל הקודם שלי","אני שולח את המייל שוב","אני עוקב אחריך"], y:"follow up on הוא לבדוק מה קורה עם משהו ששלחת, ו־just מוריד את הלחץ. ״אני שולח שוב״ הוא I'm resending. ״אני עוקב אחריך״ הוא I'm following you, בלי up ובלי on."},
    {t:"emf", e:"Apologies for the delay.", o:["מתנצל על העיכוב","העיכוב לא בגללי","תודה על הסבלנות"], y:"Apologies for the delay הוא ״מתנצל על העיכוב״, רשמי יותר מ־Sorry. ״העיכוב לא בגללי״ הוא The delay isn't my fault. ״תודה על הסבלנות״ הוא Thanks for your patience, ובא הרבה פעמים מיד אחרי ההתנצלות."},
    {t:"emf", e:"Any update on the contract?", o:["יש עדכון לגבי החוזה?","תעדכן את החוזה","החוזה עודכן"], y:"Any update on הוא קיצור של Is there any update on: ״יש חדש?״. ״תעדכן את החוזה״ הוא Update the contract, פקודה. ״החוזה עודכן״ הוא The contract was updated."},
    {t:"emf", e:"I'd appreciate it if you could reply soon.", o:["אודה לך אם תענה בקרוב","אני מעריך את התשובה שלך","ענית מהר, תודה"], y:"I'd appreciate it if you could…: בקשה מנומסת מאוד, ״אודה לך אם…״. היא לא תודה על משהו שכבר קרה."}
  ],
  scene: {
    who: "Tali · writing to the client",
    intro: "הלקוח לא שילם חשבונית כבר שלושה שבועות. טלי, מהכספים, כותבת איתך את המייל משפט אחרי משפט. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: Hi + שם, I'm just following up on…, As mentioned…, Please find attached…, I'd appreciate it if you could…, ו־Best regards.",
    q: [
      {e:"Okay, how do we start the email? His name is Tom Fisher.", h:"כתוב פתיחה רגילה לעבודה.", m:"Hi Tom, I hope you're well."},
      {e:"Good. Now, why are we writing?", h:"כתוב משפט מעקב על החשבונית.", m:"I'm just following up on the invoice from March."},
      {e:"We already sent it, right?", h:"כתוב: כפי שצוין במייל הקודם, התשלום היה עד הראשון בחודש.", m:"As mentioned in my last email, the payment was due on the first."},
      {e:"Should we send the invoice again?", h:"כתוב שהיא מצורפת שוב.", m:"Please find attached the invoice again."},
      {e:"And what do we ask him?", h:"בקש בנימוס שישלם עד יום שישי.", m:"I'd appreciate it if you could pay it by Friday."},
      {e:"Perfect. How do we end it?", h:"כתוב סגירה מקצועית.", m:"Please let me know if you have any questions. Best regards."}
    ]
  }
});
