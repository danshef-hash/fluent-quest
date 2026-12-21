/* The sentence generator's material (gen.js builds the sentences): who, the verbs with their Hebrew forms, what comes
   after each verb, and the time words. A sentence is kept by its key (gen:<structure>:<form>:<who>:<verb>:<object>:<time>),
   and a sentence that went wrong comes back in the review by that key. So:
   - never rename an id (of who, of a verb), and never delete a line;
   - add objects and time words only at the END of their list, and verbs and people only as new lines.

   GEN_SUBJ: id|English|i, you, he3 or pl|Hebrew|person|English after a verb (me, him)|w from work, h from home
     person: 0 אני, 1 אתה, 2 את, 3 הוא, 4 היא, 5 אנחנו, 6 אתם, 7 הם
   GEN_VERBS: id|base|past|third form|Hebrew infinitive|present: m f pl|past: אני אתה הוא היא אנחנו אתם הם|
     future: אני אתה(=היא) את הוא אנחנו אתם הם|flags|only these structures|objects
     flags: s a state (know, want: no -ing)   n not a habit (send, fix)   t a fact (live, speak: no "every day")
            w "what" can ask about its object   p "where" can ask about it   c can be in the middle of (was cooking)
            h goes on for hours   l goes on for years   u a habit that can be over (used to)
            F its Hebrew future looks like another verb's   I its Hebrew "I will" looks like the present   X no have + V3
     objects: English=Hebrew, with marks before the English:
            ! a task to finish (just, already, yet, should have)   - happens once, not a habit
            * only for "have you ever"   ^ also for "have you ever"   ~ has its own time (at five, early)
            & private life (not for my boss or the client)   % inside the office (not for my parents)   # not with "for two hours"
     and a flag P on a verb: private life (sleep, swim) */
window.GEN_SUBJ = `i|I|i|אני|0|me
you|you|you|אתה|1|you
youf|you|you|את|2|you
youp|you|you|אתם|6|you
he|he|he3|הוא|3|him
she|she|he3|היא|4|her
we|we|pl|אנחנו|5|us
they|they|pl|הם|7|them
dana|Dana|he3|דנה|4|Dana
tom|Tom|he3|תום|3|Tom
boss|my boss|he3|הבוס שלי|3|my boss|w
sis|my sister|he3|אחותי|4|my sister|h
par|my parents|pl|ההורים שלי|7|my parents|h
nb|our neighbors|pl|השכנים שלנו|7|our neighbors|h
mgr|the manager|he3|המנהלת|4|the manager|w
fr|my friends|pl|החברים שלי|7|my friends|h
cl|the client|he3|הלקוח|3|the client|w`;

window.GEN_VERBS = `work|work|worked|worked|לעבוד|עובד עובדת עובדים|עבדתי עבדת עבד עבדה עבדנו עבדתם עבדו|אעבוד תעבוד תעבדי יעבוד נעבוד תעבדו יעבדו|plhcu||from home=מהבית;at a bank=בבנק;in a hospital=בבית חולים;#late=עד מאוחר;^-abroad=בחו״ל;*in a restaurant=במסעדה;with customers=עם לקוחות;on a new project=על פרויקט חדש
drink|drink|drank|drunk|לשתות|שותה שותה שותים|שתיתי שתית שתה שתתה שתינו שתיתם שתו|אשתה תשתה תשתי ישתה נשתה תשתו ישתו|wu||coffee=קפה;tea=תה;a lot of water=הרבה מים;green tea=תה ירוק;orange juice=מיץ תפוזים
eat|eat|ate|eaten|לאכול|אוכל אוכלת אוכלים|אכלתי אכלת אכל אכלה אכלנו אכלתם אכלו|אוכל תאכל תאכלי יאכל נאכל תאכלו יאכלו|wcuI||breakfast=ארוחת בוקר;lunch at the office=ארוחת צהריים במשרד;meat=בשר;a salad=סלט;*sushi=סושי;*Indian food=אוכל הודי;&dinner with the family=ארוחת ערב עם המשפחה
cook|cook|cooked|cooked|לבשל|מבשל מבשלת מבשלים|בישלתי בישלת בישל בישלה בישלנו בישלתם בישלו|אבשל תבשל תבשלי יבשל נבשל תבשלו יבשלו|wchuP||dinner=ארוחת ערב;lunch=ארוחת צהריים;for the whole family=לכל המשפחה;pasta=פסטה;*for twenty people=לעשרים איש
study|study|studied|studied|ללמוד|לומד לומדת לומדים|למדתי למדת למד למדה למדנו למדתם למדו|אלמד תלמד תלמדי ילמד נלמד תלמדו ילמדו|plhc||for the exam=למבחן;at the library=בספרייה;at the university=באוניברסיטה;with a friend=עם חבר
learn|learn|learned|learned|ללמוד|לומד לומדת לומדים|למדתי למדת למד למדה למדנו למדתם למדו|אלמד תלמד תלמדי ילמד נלמד תלמדו ילמדו|wl||English=אנגלית;Spanish=ספרדית;Python=פייתון;new things=דברים חדשים
read|read|read|read|לקרוא|קורא קוראת קוראים|קראתי קראת קרא קראה קראנו קראתם קראו|אקרא תקרא תקראי יקרא נקרא תקראו יקראו|wchu||a book=ספר;the news=חדשות;!-the contract=את החוזה;!-the report=את הדוח;emails=מיילים;*a book in English=ספר באנגלית;!-the instructions=את ההוראות
write|write|wrote|written|לכתוב|כותב כותבת כותבים|כתבתי כתבת כתב כתבה כתבנו כתבתם כתבו|אכתוב תכתוב תכתבי יכתוב נכתוב תכתבו יכתבו|wch||emails=מיילים;!-the report=את הדוח;code=קוד;!-the summary=את הסיכום;a blog=בלוג;!-the email=את המייל
watch|watch|watched|watched|לצפות|צופה צופה צופים|צפיתי צפית צפה צפתה צפינו צפיתם צפו|אצפה תצפה תצפי יצפה נצפה תצפו יצפו|chuP||the news=בחדשות;a movie=בסרט;TV=בטלוויזיה;the game=במשחק;a new series=בסדרה חדשה
buy|buy|bought|bought|לקנות|קונה קונה קונים|קניתי קנית קנה קנתה קנינו קניתם קנו|אקנה תקנה תקני יקנה נקנה תקנו יקנו|w||&groceries=מצרכים;-a new car=רכב חדש;!-the tickets=את הכרטיסים;-a gift=מתנה;-a new phone=טלפון חדש;&bread=לחם
drive|drive|drove|driven|לנהוג|נוהג נוהגת נוהגים|נהגתי נהגת נהג נהגה נהגנו נהגתם נהגו|אנהג תנהג תנהגי ינהג ננהג תנהגו ינהגו|chu||to work=לעבודה;#carefully=בזהירות;an electric car=ברכב חשמלי;*a truck=במשאית
go|go|went|gone|ללכת|הולך הולכת הולכים|הלכתי הלכת הלך הלכה הלכנו הלכתם הלכו|אלך תלך תלכי ילך נלך תלכו ילכו|uX||&to the gym=לחדר הכושר;&to the beach=לים;~&to bed early=לישון מוקדם;to the office=למשרד;&to the supermarket=לסופר
visit|visit|visited|visited|לבקר|מבקר מבקרת מבקרים|ביקרתי ביקרת ביקר ביקרה ביקרנו ביקרתם ביקרו|אבקר תבקר תבקרי יבקר נבקר תבקרו יבקרו|n||^London=בלונדון;^Japan=ביפן;the new office=במשרד החדש;*Paris=בפריז
play|play|played|played|לשחק|משחק משחקת משחקים|שיחקתי שיחקת שיחק שיחקה שיחקנו שיחקתם שיחקו|אשחק תשחק תשחקי ישחק נשחק תשחקו ישחקו|chluP||basketball=כדורסל;tennis=טניס;^chess=שחמט;football=כדורגל;cards=קלפים;*golf=גולף
call|call|called|called|להתקשר|מתקשר מתקשרת מתקשרים|התקשרתי התקשרת התקשר התקשרה התקשרנו התקשרתם התקשרו|אתקשר תתקשר תתקשרי יתקשר נתקשר תתקשרו יתקשרו|||the office=למשרד;!the client=ללקוח;!the bank=לבנק;the doctor=לרופא;customer service=לשירות הלקוחות
take|take|took|taken|לקחת|לוקח לוקחת לוקחים|לקחתי לקחת לקח לקחה לקחנו לקחתם לקחו|אקח תיקח תיקחי ייקח ניקח תיקחו ייקחו|||a taxi=מונית;the train=את הרכבת;a break=הפסקה;&the kids to school=את הילדים לבית הספר;-a day off=יום חופש
make|make|made|made|להכין|מכין מכינה מכינים|הכנתי הכנת הכין הכינה הכנו הכנתם הכינו|אכין תכין תכיני יכין נכין תכינו יכינו|wc||lunch=ארוחת צהריים;coffee=קפה;dinner=ארוחת ערב;a salad=סלט;breakfast=ארוחת בוקר;!-the presentation=את המצגת
meet|meet|met|met|לפגוש|פוגש פוגשת פוגשים|פגשתי פגשת פגש פגשה פגשנו פגשתם פגשו|אפגוש תפגוש תפגשי יפגוש נפגוש תפגשו יפגשו|||friends=חברים;-the new manager=את המנהל החדש;clients=לקוחות;*someone famous=מישהו מפורסם;-an old friend=חבר ותיק
send|send|sent|sent|לשלוח|שולח שולחת שולחים|שלחתי שלחת שלח שלחה שלחנו שלחתם שלחו|אשלח תשלח תשלחי ישלח נשלח תשלחו ישלחו|n||!-the email=את המייל;!-the report=את הדוח;!-%the invoice=את החשבונית;!-the files=את הקבצים;-a message=הודעה
finish|finish|finished|finished|לסיים|מסיים מסיימת מסיימים|סיימתי סיימת סיים סיימה סיימנו סיימתם סיימו|אסיים תסיים תסיימי יסיים נסיים תסיימו יסיימו|||!-the project=את הפרויקט;!-the report=את הדוח;!-the book=את הספר;!-the course=את הקורס;work early=לעבוד מוקדם
start|start|started|started|להתחיל|מתחיל מתחילה מתחילים|התחלתי התחלת התחיל התחילה התחלנו התחלתם התחילו|אתחיל תתחיל תתחילי יתחיל נתחיל תתחילו יתחילו|||-a new job=עבודה חדשה;~work at eight=לעבוד בשמונה;!-the meeting=את הפגישה;-a new course=קורס חדש
pay|pay|paid|paid|לשלם|משלם משלמת משלמים|שילמתי שילמת שילם שילמה שילמנו שילמתם שילמו|אשלם תשלם תשלמי ישלם נשלם תשלמו ישלמו|||!-the bill=את החשבון;!-the rent=את שכר הדירה;in cash=במזומן;-for the tickets=על הכרטיסים
clean|clean|cleaned|cleaned|לנקות|מנקה מנקה מנקים|ניקיתי ניקית ניקה ניקתה ניקינו ניקיתם ניקו|אנקה תנקה תנקי ינקה ננקה תנקו ינקו|chP||!the kitchen=את המטבח;the house=את הבית;!the car=את הרכב;!the room=את החדר
fix|fix|fixed|fixed|לתקן|מתקן מתקנת מתקנים|תיקנתי תיקנת תיקן תיקנה תיקנו תיקנתם תיקנו|אתקן תתקן תתקני יתקן נתקן תתקנו יתקנו|n||!-%the bug=את הבאג;!-the car=את הרכב;!-the printer=את המדפסת;!-the problem=את הבעיה
check|check|checked|checked|לבדוק|בודק בודקת בודקים|בדקתי בדקת בדק בדקה בדקנו בדקתם בדקו|אבדוק תבדוק תבדקי יבדוק נבדוק תבדקו יבדקו|||!the numbers=את המספרים;!the email=את המייל;the schedule=את לוח הזמנים;!the data=את הנתונים;!-the contract=את החוזה
order|order|ordered|ordered|להזמין|מזמין מזמינה מזמינים|הזמנתי הזמנת הזמין הזמינה הזמנו הזמנתם הזמינו|אזמין תזמין תזמיני יזמין נזמין תזמינו יזמינו|w||pizza=פיצה;^food online=אוכל באינטרנט;!-the tickets=את הכרטיסים;-a taxi=מונית;coffee=קפה
use|use|used|used|להשתמש|משתמש משתמשת משתמשים|השתמשתי השתמשת השתמש השתמשה השתמשנו השתמשתם השתמשו|אשתמש תשתמש תשתמשי ישתמש נשתמש תשתמשו ישתמשו|l||this app=באפליקציה הזאת;^AI tools=בכלי AI;the new system=במערכת החדשה;a laptop=במחשב נייד;public transportation=בתחבורה ציבורית
teach|teach|taught|taught|ללמד|מלמד מלמדת מלמדים|לימדתי לימדת לימד לימדה לימדנו לימדתם לימדו|אלמד תלמד תלמדי ילמד נלמד תלמדו ילמדו|wluF||math=מתמטיקה;English=אנגלית;at a high school=בתיכון;*adults=מבוגרים;young children=ילדים קטנים
wait|wait|waited|waited|לחכות|מחכה מחכה מחכים|חיכיתי חיכית חיכה חיכתה חיכינו חיכיתם חיכו|אחכה תחכה תחכי יחכה נחכה תחכו יחכו|nch||for the bus=לאוטובוס;for an answer=לתשובה;for the doctor=לרופא;outside=בחוץ;for the delivery=למשלוח
live|live|lived|lived|לגור|גר גרה גרים|גרתי גרת גר גרה גרנו גרתם גרו|אגור תגור תגורי יגור נגור תגורו יגורו|tplu|ps,used,dur,ever|in Tel Aviv=בתל אביב;in Haifa=בחיפה;near the beach=ליד הים;in a small apartment=בדירה קטנה;^abroad=בחו״ל;with roommates=עם שותפים
talk|talk|talked|talked|לדבר|מדבר מדברת מדברים|דיברתי דיברת דיבר דיברה דיברנו דיברתם דיברו|אדבר תדבר תדברי ידבר נדבר תדברו ידברו|ch||to the manager=עם המנהל;to customers=עם לקוחות;on the phone=בטלפון;about work=על העבודה;to the neighbors=עם השכנים
speak|speak|spoke|spoken|לדבר|מדבר מדברת מדברים|דיברתי דיברת דיבר דיברה דיברנו דיברתם דיברו|אדבר תדבר תדברי ידבר נדבר תדברו ידברו|t|ps,can,ever|English=אנגלית;Hebrew at home=עברית בבית;three languages=שלוש שפות;Spanish=ספרדית;French=צרפתית;*in front of a big audience=מול קהל גדול
sleep|sleep|slept|slept|לישון|ישן ישנה ישנים|ישנתי ישנת ישן ישנה ישנו ישנתם ישנו|אישן תישן תישני יישן נישן תישנו יישנו|chuP||#well=טוב;#eight hours=שמונה שעות;#late=עד מאוחר;on the sofa=על הספה;*in a tent=באוהל
run|run|ran|run|לרוץ|רץ רצה רצים|רצתי רצת רץ רצה רצנו רצתם רצו|ארוץ תרוץ תרוצי ירוץ נרוץ תרוצו ירוצו|chuP||in the park=בפארק;#five kilometers=חמישה קילומטרים;on the beach=על החוף;*a marathon=מרתון
swim|swim|swam|swum|לשחות|שוחה שוחה שוחים|שחיתי שחית שחה שחתה שחינו שחיתם שחו|אשחה תשחה תשחי ישחה נשחה תשחו ישחו|cuP||in the sea=בים;in the pool=בבריכה;*in the Dead Sea=בים המלח
fly|fly|flew|flown|לטוס|טס טסה טסים|טסתי טסת טס טסה טסנו טסתם טסו|אטוס תטוס תטוסי יטוס נטוס תטוסו יטוסו|n||to London=ללונדון;to New York=לניו יורק;abroad=לחו״ל;to Greece=ליוון;to Eilat=לאילת;*in a helicopter=במסוק
see|see|saw|seen|לראות|רואה רואה רואים|ראיתי ראית ראה ראתה ראינו ראיתם ראו|אראה תראה תראי יראה נראה תראו יראו|s|past,ever,just,yet|-that movie=את הסרט הזה;!-the message=את ההודעה;-the new office=את המשרד החדש;*snow=שלג;!-the email=את המייל
know|know|knew|known|לדעת|יודע יודעת יודעים|ידעתי ידעת ידע ידעה ידענו ידעתם ידעו||s|ps|the answer=את התשובה;the way=את הדרך;the address=את הכתובת;the rules=את הכללים
like|like|liked|liked|לאהוב|אוהב אוהבת אוהבים|אהבתי אהבת אהב אהבה אהבנו אהבתם אהבו||stu|ps,used|spicy food=אוכל חריף;jazz=ג׳אז;this city=את העיר הזאת;the new office=את המשרד החדש;science fiction=מדע בדיוני
want|want|wanted|wanted|לרצות|רוצה רוצה רוצים|רציתי רצית רצה רצתה רצינו רציתם רצו||sw|ps,past|a new car=רכב חדש;more time=יותר זמן;a coffee=קפה;a quiet weekend=סוף שבוע שקט
need|need|needed|needed|להצטרך|צריך צריכה צריכים|||sw|ps|help=עזרה;a break=הפסקה;more time=עוד זמן;a new laptop=מחשב נייד חדש
understand|understand|understood|understood|להבין|מבין מבינה מבינים|הבנתי הבנת הבין הבינה הבנו הבנתם הבינו||s|ps,past|the question=את השאלה;the instructions=את ההוראות;the problem=את הבעיה
remember|remember|remembered|remembered|לזכור|זוכר זוכרת זוכרים|זכרתי זכרת זכר זכרה זכרנו זכרתם זכרו||s|ps,past|the password=את הסיסמה;his name=את השם שלו;the address=את הכתובת;the code=את הקוד
forget|forget|forgot|forgotten|לשכוח|שוכח שוכחת שוכחים|שכחתי שכחת שכח שכחה שכחנו שכחתם שכחו|אשכח תשכח תשכחי ישכח נשכח תשכחו ישכחו|n|past,will,might,if|the keys=את המפתחות;the password=את הסיסמה;the meeting=את הפגישה;the laptop at home=את המחשב הנייד בבית
lose|lose|lost|lost|לאבד|מאבד מאבדת מאבדים|איבדתי איבדת איבד איבדה איבדנו איבדתם איבדו|אאבד תאבד תאבדי יאבד נאבד תאבדו יאבדו|n|past,ever,might|-the keys=את המפתחות;-the phone=את הטלפון;-the wallet=את הארנק;*a passport=דרכון
find|find|found|found|למצוא|מוצא מוצאת מוצאים|מצאתי מצאת מצא מצאה מצאנו מצאתם מצאו|אמצא תמצא תמצאי ימצא נמצא תמצאו ימצאו|n|past,just,yet,will,can,might,going,if|-a parking spot=חניה;!-the keys=את המפתחות;!-a solution=פתרון;-a new job=עבודה חדשה;-an apartment=דירה;!-the mistake=את הטעות
open|open|opened|opened|לפתוח|פותח פותחת פותחים|פתחתי פתחת פתח פתחה פתחנו פתחתם פתחו|אפתח תפתח תפתחי יפתח נפתח תפתחו יפתחו|||the window=את החלון;the door=את הדלת;~the store at nine=את החנות בתשע;!-the file=את הקובץ
close|close|closed|closed|לסגור|סוגר סוגרת סוגרים|סגרתי סגרת סגר סגרה סגרנו סגרתם סגרו|אסגור תסגור תסגרי יסגור נסגור תסגרו יסגרו|||the window=את החלון;the door=את הדלת;~the office early=את המשרד מוקדם;!-the deal=את העסקה
help|help|helped|helped|לעזור|עוזר עוזרת עוזרים|עזרתי עזרת עזר עזרה עזרנו עזרתם עזרו|אעזור תעזור תעזרי יעזור נעזור תעזרו יעזרו|||%the new employee=לעובד החדש;customers=ללקוחות;at home=בבית;the neighbors=לשכנים
ask|ask|asked|asked|לשאול|שואל שואלת שואלים|שאלתי שאלת שאל שאלה שאלנו שאלתם שאלו|אשאל תשאל תשאלי ישאל נשאל תשאלו ישאלו|||a lot of questions=הרבה שאלות;-the manager=את המנהל;good questions=שאלות טובות
sell|sell|sold|sold|למכור|מוכר מוכרת מוכרים|מכרתי מכרת מכר מכרה מכרנו מכרתם מכרו|אמכור תמכור תמכרי ימכור נמכור תמכרו ימכרו|||!-the car=את הרכב;!-the apartment=את הדירה;computers=מחשבים;-the old sofa=את הספה הישנה;used books=ספרים משומשים
rent|rent|rented|rented|לשכור|שוכר שוכרת שוכרים|שכרתי שכרת שכר שכרה שכרנו שכרתם שכרו|אשכור תשכור תשכרי ישכור נשכור תשכרו ישכרו|n||-an apartment=דירה;-a car=רכב;-an office=משרד;-a house near the beach=בית ליד הים
bring|bring|brought|brought|להביא|מביא מביאה מביאים|הבאתי הבאת הביא הביאה הבאנו הבאתם הביאו|אביא תביא תביאי יביא נביא תביאו יביאו|w||food from home=אוכל מהבית;!-the laptop=את המחשב הנייד;-a cake=עוגה;!-the documents=את המסמכים
leave|leave|left|left|לצאת|יוצא יוצאת יוצאים|יצאתי יצאת יצא יצאה יצאנו יצאתם יצאו|אצא תצא תצאי ייצא נצא תצאו ייצאו|||~the office at five=מהמשרד בחמש;~home early=מהבית מוקדם;~work late=מהעבודה מאוחר
arrive|arrive|arrived|arrived|להגיע|מגיע מגיעה מגיעים|הגעתי הגעת הגיע הגיעה הגענו הגעתם הגיעו|אגיע תגיע תגיעי יגיע נגיע תגיעו יגיעו|||on time=בזמן;late=באיחור;~at the office early=למשרד מוקדם;-at the airport=לשדה התעופה
stay|stay|stayed|stayed|להישאר|נשאר נשארת נשארים|נשארתי נשארת נשאר נשארה נשארנו נשארתם נשארו|אשאר תישאר תישארי יישאר נישאר תישארו יישארו|c||&at home=בבית;-at a hotel=במלון;late at work=עד מאוחר בעבודה;-&with friends=אצל חברים
try|try|tried|tried|לנסות|מנסה מנסה מנסים|ניסיתי ניסית ניסה ניסתה ניסינו ניסיתם ניסו|אנסה תנסה תנסי ינסה ננסה תנסו ינסו|n||*Thai food=אוכל תאילנדי;-a new restaurant=מסעדה חדשה;^yoga=יוגה;!-the new app=את האפליקציה החדשה
change|change|changed|changed|לשנות|משנה משנה משנים|שיניתי שינית שינה שינתה שינינו שיניתם שינו|אשנה תשנה תשני ישנה נשנה תשנו ישנו|n||!-the password=את הסיסמה;!-the plan=את התוכנית;!-the settings=את ההגדרות
build|build|built|built|לבנות|בונה בונה בונים|בניתי בנית בנה בנתה בנינו בניתם בנו|אבנה תבנה תבני יבנה נבנה תבנו יבנו|wncl||^a website=אתר;-an automation=אוטומציה;-a new app=אפליקציה חדשה;-a house=בית
update|update|updated|updated|לעדכן|מעדכן מעדכנת מעדכנים|עדכנתי עדכנת עדכן עדכנה עדכנו עדכנתם עדכנו|אעדכן תעדכן תעדכני יעדכן נעדכן תעדכנו יעדכנו|n||!-the file=את הקובץ;!-%the system=את המערכת;!-the website=את האתר
listen|listen|listened|listened|להקשיב|מקשיב מקשיבה מקשיבים|הקשבתי הקשבת הקשיב הקשיבה הקשבנו הקשבתם הקשיבו|אקשיב תקשיב תקשיבי יקשיב נקשיב תקשיבו יקשיבו|chuP||to music=למוזיקה;to podcasts=לפודקאסטים;to the news=לחדשות;to the radio=לרדיו
getup|get up|got up|got up|לקום|קם קמה קמים|קמתי קמת קם קמה קמנו קמתם קמו|אקום תקום תקומי יקום נקום תקומו יקומו|uXP||early=מוקדם;~at six=בשש;late=מאוחר
come|come|came|come|לבוא|בא באה באים|באתי באת בא באה באנו באתם באו|אבוא תבוא תבואי יבוא נבוא תבואו יבואו|X||to the office=למשרד;&home late=הביתה מאוחר;-to the meeting=לפגישה;by train=ברכבת
miss|miss|missed|missed|לפספס|מפספס מפספסת מפספסים|פספסתי פספסת פספס פספסה פספסנו פספסתם פספסו|אפספס תפספס תפספסי יפספס נפספס תפספסו יפספסו|n|past,ever,will,might,if|-the bus=את האוטובוס;-the train=את הרכבת;-the meeting=את הפגישה;*a flight=טיסה
cancel|cancel|canceled|canceled|לבטל|מבטל מבטלת מבטלים|ביטלתי ביטלת ביטל ביטלה ביטלנו ביטלתם ביטלו|אבטל תבטל תבטלי יבטל נבטל תבטלו יבטלו|n||!-the meeting=את הפגישה;!-the order=את ההזמנה;!-the trip=את הטיול;!-the subscription=את המנוי
answer|answer|answered|answered|לענות|עונה עונה עונים|עניתי ענית ענה ענתה ענינו עניתם ענו|אענה תענה תעני יענה נענה תענו יענו|||emails=למיילים;the phone=לטלפון;!-the question=על השאלה;customers=ללקוחות
save|save|saved|saved|לחסוך|חוסך חוסכת חוסכים|חסכתי חסכת חסך חסכה חסכנו חסכתם חסכו|אחסוך תחסוך תחסכי יחסוך נחסוך תחסכו יחסכו|l||money=כסף;time=זמן;-for a trip=לטיול;-for a new car=לרכב חדש
join|join|joined|joined|להצטרף|מצטרף מצטרפת מצטרפים|הצטרפתי הצטרפת הצטרף הצטרפה הצטרפנו הצטרפתם הצטרפו|אצטרף תצטרף תצטרפי יצטרף נצטרף תצטרפו יצטרפו|n||!-the meeting=לפגישה;-the team=לצוות;-a gym=לחדר כושר;!-the call=לשיחה
pass|pass|passed|passed|לעבור|עובר עוברת עוברים|עברתי עברת עבר עברה עברנו עברתם עברו|אעבור תעבור תעברי יעבור נעבור תעברו יעברו|n|past,just,yet,will,might,going,if|!-the exam=את המבחן;!-the driving test=את הטסט;!-the interview=את הריאיון`;

/* "I have": Hebrew says it with יש ל…, so it has its own builder. + before the English: not in a negative */
window.GEN_HAVE = `a car=רכב;+two brothers=שני אחים;a dog=כלב;a meeting today=פגישה היום;a lot of work=הרבה עבודה;a question=שאלה;time=זמן;a new laptop=מחשב נייד חדש;an idea=רעיון;+a big family=משפחה גדולה`;

/* after be: English=Hebrew m f pl (one Hebrew form: a place, the same for everyone)|s goes on for hours, d for days, n not in the past */
window.GEN_BE = `tired=עייף עייפה עייפים|
busy=עסוק עסוקה עסוקים|
ready=מוכן מוכנה מוכנים|
hungry=רעב רעבה רעבים|
late=מאחר מאחרת מאחרים|n
happy=שמח שמחה שמחים|
sick=חולה חולה חולים|d
angry=כועס כועסת כועסים|
stressed=לחוץ לחוצה לחוצים|
at home=בבית|s
at work=בעבודה|s
in a meeting=בפגישה|s
at the airport=בשדה התעופה|s
in Tel Aviv=בתל אביב|d
on the way=בדרך|s
outside=בחוץ|s
on vacation=בחופשה|d
abroad=בחו״ל|d`;

/* the time words: English=Hebrew. Add only at the end of a list. */
window.GEN_TIME = {
 freq: `every day=כל יום;every morning=כל בוקר;every week=כל שבוע;on Sundays=בימי ראשון;twice a week=פעמיים בשבוע;every evening=כל ערב;on weekends=בסופי שבוע`,
 now: `right now=עכשיו;at the moment=כרגע;this week=השבוע`,
 past: `yesterday=אתמול;last night=אתמול בערב;last week=בשבוע שעבר;two days ago=לפני יומיים;this morning=הבוקר;on Sunday=ביום ראשון;last month=בחודש שעבר;a week ago=לפני שבוע`,
 fut: `tomorrow=מחר;next week=בשבוע הבא;tonight=הערב;next month=בחודש הבא;on Sunday=ביום ראשון`,
 day: `=;today=היום;tomorrow=מחר;tonight=הערב`,
 hours: `for two hours=כבר שעתיים;for an hour=כבר שעה;since this morning=מאז הבוקר;for twenty minutes=כבר עשרים דקות`,
 years: `for three years=כבר שלוש שנים;for six months=כבר חצי שנה;since 2020=מאז 2020;for two years=כבר שנתיים`,
 days: `for three days=כבר שלושה ימים;for a week=כבר שבוע;since Sunday=מאז יום ראשון;for two weeks=כבר שבועיים`};

/* what happened in the middle (was cooking when…): Hebrew|English|who does it (so it is not the same person) */
window.GEN_EVENTS = `כשהתקשרת|when you called|you
כשהגעתי|when I arrived|i
כשהפגישה התחילה|when the meeting started|
כשהטלפון צלצל|when the phone rang|
כשהתחיל לרדת גשם|when it started to rain|
כשהחשמל נפל|when the power went out|
כשדנה נכנסה|when Dana came in|dana`;

/* if this, then that: verb:object, verb:object (the English of the object, as it is written in GEN_VERBS) */
window.GEN_PAIRS = `miss:the bus>arrive:late
finish:the project>take:a day off
find:a new job>rent:an apartment
save:money>buy:a new car
getup:early>arrive:on time
study:for the exam>pass:the exam
leave:the office at five>make:dinner
call:the client>fix:the problem
check:the numbers>find:the mistake
take:a taxi>arrive:on time
stay:at home>clean:the house
learn:English>find:a new job
forget:the password>call:customer service
go:to bed early>getup:early`;
