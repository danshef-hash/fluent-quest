/* The sentence generator's material (gen.js builds the sentences): who, the verbs with their Hebrew forms, what comes
   after each verb, and the time words.

   NOTHING IS ALLOWED BY DEFAULT. A verb with what comes after it ("send the report") goes into a structure, with a
   time word, only where its line says so. Every such pair was read and approved, so that a sentence is natural and
   makes sense: nobody "eats breakfast every evening", "is arriving on time right now" or "learned Spanish yesterday".
   To add a sentence, add the frame to the object. To take one out, take the frame (or its letter) out.

   A sentence is kept by its key (gen:<structure>:<form>:<who>:<verb>:<object>:<time>:<extra>), and a sentence that went
   wrong comes back in the review by that key. So:
   - never rename an id (of who, of a verb), and never delete a line or an object (an object without frames is never used);
   - add objects and time words only at the END of their list, and verbs and people only as new lines.

   GEN_SUBJ: id|English|i, you, he3 or pl|Hebrew|person|English after a verb (me, him)|w from work, h from home, o parents, c the client
     person: 0 אני, 1 אתה, 2 את, 3 הוא, 4 היא, 5 אנחנו, 6 אתם, 7 הם
   GEN_VERBS: id|base|past|third form|Hebrew infinitive|present: m f pl|past: אני אתה הוא היא אנחנו אתם הם|
     future: אני אתה(=היא) את הוא אנחנו אתם הם|flags|the frames of "What…?" (the question without the object)|objects
     flags: p "Where…?" can ask about it   P private life (sleep, swim: not for my boss)   X no have + V3
            F its Hebrew future looks like another verb's   I its Hebrew "I will" looks like the present
     an object: [who]English=Hebrew@frames, the frames with a dot between them.
       who:  & home and private life (not my boss, the manager or the client)   % inside the office (not family, friends or neighbors)
             $ fits the client too (without it the client never does it)   < not for my parents or our neighbors
             1 what one person does (finds a new job, works at a bank): not for we, they, my parents, my friends
             ^ fits a group too: my parents, my friends, our neighbors (without it they never do it). They are not at the office
               with me, so they cook, travel, buy and play, and do not answer emails or update the file
       frames, and the letters of their time words:
         H:…  a habit, with: a every day, m every morning, k every week, s on Sundays, t twice a week, e every evening, w on weekends
         F    a fact, without a time word (works at a bank). F+ not in a negative (speaks three languages)
         Y    with usually or always (usually arrives late)
         U    used to. U+ not in a negative (used to work at a bank)
         N    in the middle of it now (right now, at the moment). N:m only "at the moment" (is learning English)
         W    this week (for now, not always)
         K:…  was in the middle of it when: c you called, a I arrived, m the meeting started, r the phone rang, g it started to rain,
              p the power went out, d Dana came in
         P:…  it happened: y yesterday, n last night, w last week, d two days ago, m this morning, s on Sunday, o last month, a a week ago,
              l last year, t two years ago
         x    it was expected to happen, so a negative is natural: didn't send the report, isn't going to come to the meeting
         G:…  a plan: t tomorrow, w next week, n tonight, m next month, s on Sunday, y next year
         V    something to predict (I think she'll pass the exam)   O    something to promise or offer (Don't worry, I'll…)
         A+ should   A- shouldn't   A both                           S+ should have   S- shouldn't have   S both
         M:…  have to: 0 no time word, d today, t tomorrow, n tonight. With +: not in a negative (has to arrive on time)
         C:…  can: 0 d t n as in M, and k knowing how (can play chess: יודע לשחק). With -: only can't and Can…? (can't find the keys)
         T    something you want another person to do              J    a task to finish (just, already, yet)
         E    have you ever                                         D1:… for hours: 2 two hours, 1 an hour, m since this morning, t twenty minutes
         D2:… for years: 3 three years, 6 six months, s since 2020, 2 two years (D1 or D2 alone: all four)
         Q    "When did…?" and "When are you going to…?" make sense (and a negative plan: isn't going to sell the car)
         Qp   "When does…?"      B    "Why does…?" and "Why did…?" */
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
par|my parents|pl|ההורים שלי|7|my parents|o
nb|our neighbors|pl|השכנים שלנו|7|our neighbors|h
mgr|the manager|he3|המנהלת|4|the manager|w
fr|my friends|pl|החברים שלי|7|my friends|h
cl|the client|he3|הלקוח|3|the client|c`;

window.GEN_VERBS = `work|work|worked|worked|לעבוד|עובד עובדת עובדים|עבדתי עבדת עבד עבדה עבדנו עבדתם עבדו|אעבוד תעבוד תעבדי יעבוד נעבוד תעבדו יעבדו|p||^from home=מהבית@H:astw.U.N.W.K:cr.P:ywds.G:tws.C:0dt.M:dt.D1:2m.D2.Qp.B.x;1at a bank=בבנק@F.U+.D2.P:lt;1in a hospital=בבית חולים@F.U+.D2.P:lt;^late=עד מאוחר@H:aste.U.W.P:ynwds.G:tns.M:0dtn.A-.B.x;^abroad=בחו״ל@F.E.U+.D2.G:y;1in a restaurant=במסעדה@E.U+;with customers=עם לקוחות@F.U+;on a new project=על פרויקט חדש@N.W.G:wm
drink|drink|drank|drunk|לשתות|שותה שותה שותים|שתיתי שתית שתה שתתה שתינו שתיתם שתו|אשתה תשתה תשתי ישתה נשתה תשתו ישתו||H:ame.N.P:ymn|^coffee=קפה@H:amew.F.U.N.K:cra.P:ym.x;^tea=תה@H:amew.F.U.N.P:ymn;^a lot of water=הרבה מים@H:a.F.A+.P:y;^green tea=תה ירוק@H:ame.F.U;^orange juice=מיץ תפוזים@H:amw.P:m
eat|eat|ate|eaten|לאכול|אוכל אוכלת אוכלים|אכלתי אכלת אכל אכלה אכלנו אכלתם אכלו|אוכל תאכל תאכלי יאכל נאכל תאכלו יאכלו|I|H:ame.N.P:ymn.G:tn|^breakfast=ארוחת בוקר@H:amw.F.U.N.K:cra.P:ym.A+.x;lunch at the office=ארוחת צהריים במשרד@H:as.U+.N.P:yds;^meat=בשר@F.H:atw.U;^a salad=סלט@H:ae.N.P:yn;^sushi=סושי@E;^Indian food=אוכל הודי@E;&^dinner with the family=ארוחת ערב עם המשפחה@H:aesw.N.K:c.P:yns.G:tns
cook|cook|cooked|cooked|לבשל|מבשל מבשלת מבשלים|בישלתי בישלת בישל בישלה בישלנו בישלתם בישלו|אבשל תבשל תבשלי יבשל נבשל תבשלו יבשלו|P|H:ew.N.P:yns.G:tns|^dinner=ארוחת ערב@H:aesw.U.N.K:crapd.P:ynds.G:tns.C:tn.M:tn.D1:21t.O.T.x;^lunch=ארוחת צהריים@H:asw.N.K:cra.P:yds.G:ts.D1:1t;^for the whole family=לכל המשפחה@H:asw.U+.P:ys.G:ts;^pasta=פסטה@H:kt.N.P:yn.G:tn;^for twenty people=לעשרים איש@E
study|study|studied|studied|ללמוד|לומד לומדת לומדים|למדתי למדת למד למדה למדנו למדתם למדו|אלמד תלמד תלמדי ילמד נלמד תלמדו ילמדו|p||&<^for the exam=למבחן@N.W.K:cra.P:ynwd.G:tns.M:0dtn.A+.D1:21m.x;&<^at the library=בספרייה@H:ast.N.K:c.P:yd.G:t.D1:21m;&<^at the university=באוניברסיטה@F.U+.D2;&<with a friend=עם חבר@H:kt.N.P:y.G:t;&<^every day=כל יום
learn|learn|learned|learned|ללמוד|לומד לומדת לומדים|למדתי למדת למד למדה למדנו למדתם למדו|אלמד תלמד תלמדי ילמד נלמד תלמדו ילמדו||N:m|^English=אנגלית@N:m.W.D2.G:y.A+;^Spanish=ספרדית@N:m.W.D2:62.G:y;Python=פייתון@N:m.W.D2:62.G:y.A+;^new things=דברים חדשים@H:a
read|read|read|read|לקרוא|קורא קוראת קוראים|קראתי קראת קרא קראה קראנו קראתם קראו|אקרא תקרא תקראי יקרא נקרא תקראו יקראו||H:e.N.P:ynw.G:n|^a book=ספר@H:ke.N.K:crapd.P:nw.G:n.D1:21;^the news=חדשות@H:ame.U.N.K:cr.P:ym;$the contract=את החוזה@J.N.K:cm.P:yd.G:tn.M:dt.A+.T.S+.Q.x;%the report=את הדוח@J.N.K:cmrd.P:ydm.G:tn.M:dt.T.S+.Q.D1:21.x;emails=מיילים@H:am.N.K:crm.D1:1;^a book in English=ספר באנגלית@E;^the instructions=את ההוראות@J.P:y.M:0.A+.S+.x
write|write|wrote|written|לכתוב|כותב כותבת כותבים|כתבתי כתבת כתב כתבה כתבנו כתבתם כתבו|אכתוב תכתוב תכתבי יכתוב נכתוב תכתבו יכתבו||N.P:y|emails=מיילים@H:am.N.K:crmd.D1:21m;%the report=את הדוח@J.N.K:crd.P:ydw.G:tn.M:dtn.T.S+.Q.D1:21m.x;code=קוד@H:a.F.U.N.K:c.D1:21m.D2;%the summary=את הסיכום@J.P:yd.G:t.M:dt.T.Q.x;1a blog=בלוג@F.U+.D2;the email=את המייל@J.N.P:ym.G:t.T.Q.O.x
watch|watch|watched|watched|לצפות|צופה צופה צופים|צפיתי צפית צפה צפתה צפינו צפיתם צפו|אצפה תצפה תצפי יצפה נצפה תצפו יצפו|P||^the news=בחדשות@H:ame.U.N.K:cra.P:yn;^a movie=בסרט@H:kw.N.K:crapd.P:yns.G:tn;^TV=בטלוויזיה@H:aew.U.N.K:crapd.P:yn.D1:21;^the game=במשחק@N.K:cra.P:yns.G:tns.x;^a new series=בסדרה חדשה@N:m.W
buy|buy|bought|bought|לקנות|קונה קונה קונים|קניתי קנית קנה קנתה קנינו קניתם קנו|אקנה תקנה תקני יקנה נקנה תקנו יקנו||P:yw.G:t|&^groceries=מצרכים@H:kstw.P:ymds.G:ts.M:dt.O.T.x;^a new car=רכב חדש@P:woal.G:wmy.A.V.Q.S-.B;^the tickets=את הכרטיסים@J.P:ywd.G:tn.M:dt.O.T.Q.S+.x;^a gift=מתנה@P:ywd.G:ts.M:dt;^a new phone=טלפון חדש@P:woa.G:wm.Q;&^bread=לחם@H:am.P:ym.O.M:d
drive|drive|drove|driven|לנהוג|נוהג נוהגת נוהגים|נהגתי נהגת נהג נהגה נהגנו נהגתם נהגו|אנהג תנהג תנהגי ינהג ננהג תנהגו ינהגו|||^to work=לעבודה@H:am.U.N.K:crg.P:ym.x;^carefully=בזהירות@F.Y.A+;^an electric car=ברכב חשמלי@F;^a truck=במשאית@E.C:k
go|go|went|gone|ללכת|הולך הולכת הולכים|הלכתי הלכת הלך הלכה הלכנו הלכתם הלכו|אלך תלך תלכי ילך נלך תלכו ילכו|X||^to the gym=לחדר הכושר@H:amktsew.U.P:ymns.A+.Qp.x;^to the beach=לים@H:kw.U.P:yws.Qp;&^to bed early=לישון מוקדם@Y.U.P:yn.M:n.A+.B.x;to the office=למשרד@H:asm.P:yds.M:dt.Qp.x;&^to the supermarket=לסופר@H:kst.P:ym.M:d
visit|visit|visited|visited|לבקר|מבקר מבקרת מבקרים|ביקרתי ביקרת ביקר ביקרה ביקרנו ביקרתם ביקרו|אבקר תבקר תבקרי יבקר נבקר תבקרו יבקרו|||^London=בלונדון@E.P:oal.G:wmy.Q;^Japan=ביפן@E.P:lt.G:y;%$the new office=במשרד החדש@P:ywd.G:tw;^Paris=בפריז@E
play|play|played|played|לשחק|משחק משחקת משחקים|שיחקתי שיחקת שיחק שיחקה שיחקנו שיחקתם שיחקו|אשחק תשחק תשחקי ישחק נשחק תשחקו ישחקו|P||^basketball=כדורסל@H:ktsw.U.N.K:cag.P:yns.G:tns.D1:21.D2.Qp;^tennis=טניס@H:kts.U.N.K:cag.P:ys.G:ts.D2;^chess=שחמט@H:ke.E.C:k.U.N.D2;^football=כדורגל@H:ksw.U.N.K:cag.P:ys.G:ts.D1:21;^cards=קלפים@H:ew.N.K:cad.P:yn;^golf=גולף@E
call|call|called|called|להתקשר|מתקשר מתקשרת מתקשרים|התקשרתי התקשרת התקשר התקשרה התקשרנו התקשרתם התקשרו|אתקשר תתקשר תתקשרי יתקשר נתקשר תתקשרו יתקשרו|||$the office=למשרד@H:am.P:ym.G:t.M:dt.O.T;%the client=ללקוח@J.P:ymd.G:t.M:dt.O.T.A+.S+.Q.x.B;^the bank=לבנק@J.P:ymd.G:t.M:dt.O.T.A+.S+.Q.x;^the doctor=לרופא@J.P:ym.G:t.M:dt.A+.S+.x.B;^customer service=לשירות הלקוחות@J.P:yd.G:t.M:d.A+.x
take|take|took|taken|לקחת|לוקח לוקחת לוקחים|לקחתי לקחת לקח לקחה לקחנו לקחתם לקחו|אקח תיקח תיקחי ייקח ניקח תיקחו ייקחו|||$^a taxi=מונית@P:ynm.G:tn.A+.C:0n.B;^the train=את הרכבת@H:am.U.P:ym.G:t.A+.C:0.B;^a break=הפסקה@N.A+.M:0.C:0;&^the kids to school=את הילדים לבית הספר@H:am.P:ym.G:t.M:t.O.T.x;^a day off=יום חופש@P:yw.G:tws.A+.C:t.S+.B
make|make|made|made|להכין|מכין מכינה מכינים|הכנתי הכנת הכין הכינה הכנו הכנתם הכינו|אכין תכין תכיני יכין נכין תכינו יכינו|||&^lunch=ארוחת צהריים@H:a.N.K:cra.P:y.G:t.O;^coffee=קפה@H:am.N.K:cra.P:m.O.T;&^dinner=ארוחת ערב@H:ae.N.K:crapd.P:yn.G:tn.M:n.O.T;&^a salad=סלט@N.P:yn.G:n.O;&^breakfast=ארוחת בוקר@H:amw.N.K:cra.P:ym.O;%the presentation=את המצגת
meet|meet|met|met|לפגוש|פוגש פוגשת פוגשים|פגשתי פגשת פגש פגשה פגשנו פגשתם פגשו|אפגוש תפגוש תפגשי יפגוש נפגוש תפגשו יפגשו|||&^friends=חברים@H:kw.P:yns.G:tns;%$the new manager=את המנהל החדש@J.P:yd.G:t.Q;%clients=לקוחות@H:ak.P:yd.G:t.M:dt;^a famous person=מישהו מפורסם@E;&^an old friend=חבר ותיק@P:ywn.G:t
send|send|sent|sent|לשלוח|שולח שולחת שולחים|שלחתי שלחת שלח שלחה שלחנו שלחתם שלחו|אשלח תשלח תשלחי ישלח נשלח תשלחו ישלחו|||$the email=את המייל@J.P:ymd.G:t.M:dt.O.T.S.Q.C:dt.x;%the report=את הדוח@J.P:ymd.G:t.M:dt.O.T.S+.Q.C:dt.x;%the invoice=את החשבונית@J.P:ymd.G:t.M:dt.O.T.S+.Q.C:dt.x;$the files=את הקבצים@J.P:ymd.G:t.M:dt.O.T.S+.Q.C:dt.x;$^a message=הודעה@P:ymn.O
finish|finish|finished|finished|לסיים|מסיים מסיימת מסיימים|סיימתי סיימת סיים סיימה סיימנו סיימתם סיימו|אסיים תסיים תסיימי יסיים נסיים תסיימו יסיימו|||%the project=את הפרויקט@J.P:ywa.G:twm.M:dt.V.T.Q.x;%the report=את הדוח@J.P:ymd.G:tn.M:dtn.V.T.Q.O.x;the book=את הספר@J.P:ywn.G:tw.Q.x;^the course=את הקורס@J.P:woal.G:wmy.V.Q;^work early=לעבוד מוקדם@H:as.P:yd.G:t.C:dt
start|start|started|started|להתחיל|מתחיל מתחילה מתחילים|התחלתי התחלת התחיל התחילה התחלנו התחלתם התחילו|אתחיל תתחיל תתחילי יתחיל נתחיל תתחילו יתחילו|||&<1a new job=עבודה חדשה@J.P:woal.G:wmy.Q;^work at eight=לעבוד בשמונה@Y.F.P:yd.M:t;%the meeting=את הפגישה@J.C:0;^a new course=קורס חדש@P:woa.G:wmy
pay|pay|paid|paid|לשלם|משלם משלמת משלמים|שילמתי שילמת שילם שילמה שילמנו שילמתם שילמו|אשלם תשלם תשלמי ישלם נשלם תשלמו ישלמו|||$^the bill=את החשבון@J.P:ynd.G:t.M:dt.O.T.S+.Q.x;^the rent=את שכר הדירה@J.P:ywd.M:dt.Q.x;$^in cash=במזומן@Y.F.P:y.C:0.B;^for the tickets=על הכרטיסים@J.P:yw.O.x
clean|clean|cleaned|cleaned|לנקות|מנקה מנקה מנקים|ניקיתי ניקית ניקה ניקתה ניקינו ניקיתם ניקו|אנקה תנקה תנקי ינקה ננקה תנקו ינקו|P||^the kitchen=את המטבח@J.H:ae.N.K:crad.P:ynd.G:tn.M:dtn.O.T.D1:21.S+.x;^the house=את הבית@H:ksw.N.K:cra.P:yws.G:ts.M:dt.D1:2m;^the car=את הרכב@J.P:yws.G:ts.T;^the room=את החדר@J.P:y.M:dt.T.A+.x
fix|fix|fixed|fixed|לתקן|מתקן מתקנת מתקנים|תיקנתי תיקנת תיקן תיקנה תיקנו תיקנתם תיקנו|אתקן תתקן תתקני יתקן נתקן תתקנו יתקנו|||%the bug=את הבאג@J.N.P:ymd.G:t.M:dt.O.T.V.C:dt.Q.S+.x;^the car=את הרכב@J.P:ywd.G:tw.C:0.Q.T.x;%the printer=את המדפסת@J.N.P:ym.G:t.C:0d.O.T.Q.x;^the problem=את הבעיה@J.P:yd.G:t.C:0.O.V.T.Q.x
check|check|checked|checked|לבדוק|בודק בודקת בודקים|בדקתי בדקת בדק בדקה בדקנו בדקתם בדקו|אבדוק תבדוק תבדקי יבדוק נבדוק תבדקו יבדקו|||%the numbers=את המספרים@J.N.P:ymd.G:t.M:dt.O.T.A+.S+.C:dt.x;the email=את המייל@J.P:ym.O.x;the schedule=את לוח הזמנים@H:am.P:ym.O.C:0.A+;%the data=את הנתונים@J.N.P:yd.G:t.M:dt.T.S+.x;$the contract=את החוזה@J.P:yd.G:t.M:dt.A+.S+.T.x
order|order|ordered|ordered|להזמין|מזמין מזמינה מזמינים|הזמנתי הזמנת הזמין הזמינה הזמנו הזמנתם הזמינו|אזמין תזמין תזמיני יזמין נזמין תזמינו יזמינו||P:yn.G:n|^pizza=פיצה@H:kw.P:yn.G:n.O;^food online=אוכל באינטרנט@H:kt.E;^the tickets=את הכרטיסים@J.P:ywd.G:t.O.T.S+.Q.x;^a taxi=מונית@P:ynm.O.C:0.A+;^coffee=קפה@P:ym
use|use|used|used|להשתמש|משתמש משתמשת משתמשים|השתמשתי השתמשת השתמש השתמשה השתמשנו השתמשתם השתמשו|אשתמש תשתמש תשתמשי ישתמש נשתמש תשתמשו ישתמשו|||^this app=באפליקציה הזאת@H:a.D2:62;^AI tools=בכלי AI@F.H:a.E.D2;%$the new system=במערכת החדשה@H:a.W.D2:6;a laptop=במחשב נייד@F;^public transportation=בתחבורה ציבורית@F.H:a.W.U
teach|teach|taught|taught|ללמד|מלמד מלמדת מלמדים|לימדתי לימדת לימד לימדה לימדנו לימדתם לימדו|אלמד תלמד תלמדי ילמד נלמד תלמדו ילמדו|F|F|1math=מתמטיקה@F.U+.D2;1English=אנגלית@F.U+.D2;1at a high school=בתיכון@F.U+.D2;1adults=מבוגרים@E.F;1young children=ילדים קטנים@F.U+.D2
wait|wait|waited|waited|לחכות|מחכה מחכה מחכים|חיכיתי חיכית חיכה חיכתה חיכינו חיכיתם חיכו|אחכה תחכה תחכי יחכה נחכה תחכו יחכו|||^for the bus=לאוטובוס@N.K:crg.D1:1t;$^for an answer=לתשובה@N.D1:2m1;^for the doctor=לרופא@N.K:cr.D1:21t;$^outside=בחוץ@N.K:cag.D1:1t.C:0;^for the delivery=למשלוח@N.D1:21m
live|live|lived|lived|לגור|גר גרה גרים|גרתי גרת גר גרה גרנו גרתם גרו|אגור תגור תגורי יגור נגור תגורו יגורו|p||$^in Tel Aviv=בתל אביב@F.U+.D2;$^in Haifa=בחיפה@F.U+.D2;^near the beach=ליד הים@F.U+.D2;^in a small apartment=בדירה קטנה@F.U+.D2;^abroad=בחו״ל@F.E.U+.D2.G:y;<^with roommates=עם שותפים@F.U+
talk|talk|talked|talked|לדבר|מדבר מדברת מדברים|דיברתי דיברת דיבר דיברה דיברנו דיברתם דיברו|אדבר תדבר תדברי ידבר נדבר תדברו ידברו|||%to the manager=עם המנהל@J.N.P:ymd.G:t.M:dt.A+.S+.x;%to customers=עם לקוחות@H:a.N.K:cr;^on the phone=בטלפון@N.K:capdm.D1:21t;^about work=על העבודה@H:ae;&^to the neighbors=עם השכנים@P:yd.G:t.A+.S+
speak|speak|spoke|spoken|לדבר|מדבר מדברת מדברים|דיברתי דיברת דיבר דיברה דיברנו דיברתם דיברו|אדבר תדבר תדברי ידבר נדבר תדברו ידברו|||^English=אנגלית@F.C:k;^Hebrew at home=עברית בבית@F;^three languages=שלוש שפות@F+.C:k+;^Spanish=ספרדית@F.C:k;^French=צרפתית@F.C:k;^in front of a big audience=מול קהל גדול@E
sleep|sleep|slept|slept|לישון|ישן ישנה ישנים|ישנתי ישנת ישן ישנה ישנו ישנתם ישנו|אישן תישן תישני יישן נישן תישנו יישנו|P||^well=טוב@Y.P:n.x;^eight hours=שמונה שעות@Y.P:n.A+.x;^late=עד מאוחר@H:sw.U.P:ym;^on the sofa=על הספה@N.K:crapd.P:n;^in a tent=באוהל@E
run|run|ran|run|לרוץ|רץ רצה רצים|רצתי רצת רץ רצה רצנו רצתם רצו|ארוץ תרוץ תרוצי ירוץ נרוץ תרוצו ירוצו|P||^in the park=בפארק@H:amtw.U.N.K:cg.P:ym.D1:1;^five kilometers=חמישה קילומטרים@H:amt.P:ym.C:0;^on the beach=על החוף@H:mw.N.K:cg.P:ym;^a marathon=מרתון@E.G:my
swim|swim|swam|swum|לשחות|שוחה שוחה שוחים|שחיתי שחית שחה שחתה שחינו שחיתם שחו|אשחה תשחה תשחי ישחה נשחה תשחו ישחו|P||^in the sea=בים@H:mkw.U.N.K:g.P:ys;^in the pool=בבריכה@H:mkt.U.N.P:ym;^in the Dead Sea=בים המלח@E
fly|fly|flew|flown|לטוס|טס טסה טסים|טסתי טסת טס טסה טסנו טסתם טסו|אטוס תטוס תטוסי יטוס נטוס תטוסו יטוסו|||$^to London=ללונדון@P:woa.G:twm.M:t.Q;^to New York=לניו יורק@P:woal.G:wmy.Q;^abroad=לחו״ל@P:wo.G:wm;^to Greece=ליוון@P:ol.G:my.Q;^to Eilat=לאילת@P:ws.G:tws;^in a helicopter=במסוק@E
see|see|saw|seen|לראות|רואה רואה רואים|ראיתי ראית ראה ראתה ראינו ראיתם ראו|אראה תראה תראי יראה נראה תראו יראו|||^that movie=את הסרט הזה@J.P:ynw;$the message=את ההודעה@J.P:ym.x;$the new office=את המשרד החדש@J.P:yd;^snow=שלג@E;$the email=את המייל@J.P:ym.x
know|know|knew|known|לדעת|יודע יודעת יודעים|ידעתי ידעת ידע ידעה ידענו ידעתם ידעו||||$^the answer=את התשובה@F;^the way=את הדרך@F;$^the address=את הכתובת@F;^the rules=את הכללים@F
like|like|liked|liked|לאהוב|אוהב אוהבת אוהבים|אהבתי אהבת אהב אהבה אהבנו אהבתם אהבו||||^spicy food=אוכל חריף@F.U;^jazz=ג׳אז@F.U;^this city=את העיר הזאת@F;$the new office=את המשרד החדש@F;^science fiction=מדע בדיוני@F.U
want|want|wanted|wanted|לרצות|רוצה רוצה רוצים|רציתי רצית רצה רצתה רצינו רציתם רצו|||F|^a new car=רכב חדש@F;$^more time=יותר זמן@F+;a coffee=קפה@F;^a quiet weekend=סוף שבוע שקט@F+
need|need|needed|needed|להצטרך|צריך צריכה צריכים||||F|$^help=עזרה@F;^a break=הפסקה@F;$^more time=עוד זמן@F;a new laptop=מחשב נייד חדש@F
understand|understand|understood|understood|להבין|מבין מבינה מבינים|הבנתי הבנת הבין הבינה הבנו הבנתם הבינו||||$^the question=את השאלה@F;$^the instructions=את ההוראות@F;$^the problem=את הבעיה@F
remember|remember|remembered|remembered|לזכור|זוכר זוכרת זוכרים|זכרתי זכרת זכר זכרה זכרנו זכרתם זכרו||||^the password=את הסיסמה@F;^his name=את השם שלו@F;$^the address=את הכתובת@F;^the code=את הקוד@F
forget|forget|forgot|forgotten|לשכוח|שוכח שוכחת שוכחים|שכחתי שכחת שכח שכחה שכחנו שכחתם שכחו|אשכח תשכח תשכחי ישכח נשכח תשכחו ישכחו|||^the keys=את המפתחות@P:ym.V;^the password=את הסיסמה@P:y.V;%$the meeting=את הפגישה@P:y.V;the laptop at home=את המחשב הנייד בבית@P:ym
lose|lose|lost|lost|לאבד|מאבד מאבדת מאבדים|איבדתי איבדת איבד איבדה איבדנו איבדתם איבדו|אאבד תאבד תאבדי יאבד נאבד תאבדו יאבדו|||^the keys=את המפתחות@P:ywn;the phone=את הטלפון@P:ywn;the wallet=את הארנק@P:ywn;^a passport=דרכון@E
find|find|found|found|למצוא|מוצא מוצאת מוצאים|מצאתי מצאת מצא מצאה מצאנו מצאתם מצאו|אמצא תמצא תמצאי ימצא נמצא תמצאו ימצאו|||^a parking spot=חניה@P:ymn.C:0-.V;^the keys=את המפתחות@J.P:ym.C:0-.x;^a solution=פתרון@J.P:yw.V.C:0.M:0d+.x;&<1a new job=עבודה חדשה@J.P:woal.V.M:0;^an apartment=דירה@J.P:woa.V.M:0;the mistake=את הטעות@J.P:yd.C:0-.V.x
open|open|opened|opened|לפתוח|פותח פותחת פותחים|פתחתי פתחת פתח פתחה פתחנו פתחתם פתחו|אפתח תפתח תפתחי יפתח נפתח תפתחו יפתחו|||^the window=את החלון@C:0.O;^the door=את הדלת@C:0.O;^the store at nine=את החנות בתשע@Y.F;$the file=את הקובץ@P:y.C:0-
close|close|closed|closed|לסגור|סוגר סוגרת סוגרים|סגרתי סגרת סגר סגרה סגרנו סגרתם סגרו|אסגור תסגור תסגרי יסגור נסגור תסגרו יסגרו|||^the window=את החלון@C:0.O;^the door=את הדלת@C:0.O.S+;%the office early=את המשרד מוקדם@P:yd.G:t.B;%$the deal=את העסקה@J.P:ywd.V.G:tw.Q.x
help|help|helped|helped|לעזור|עוזר עוזרת עוזרים|עזרתי עזרת עזר עזרה עזרנו עזרתם עזרו|אעזור תעזור תעזרי יעזור נעזור תעזרו יעזרו|||%the new employee=לעובד החדש@N.P:yd.G:t.M:dt.O.T.A+;%customers=ללקוחות@H:a.N;&^at home=בבית@H:aw.A+;&^the neighbors=לשכנים@P:yw.O
ask|ask|asked|asked|לשאול|שואל שואלת שואלים|שאלתי שאלת שאל שאלה שאלנו שאלתם שאלו|אשאל תשאל תשאלי ישאל נשאל תשאלו ישאלו|||$^a lot of questions=הרבה שאלות@F.Y.P:y.B;%the manager=את המנהל@P:yd.G:t.A+.S+.O.C:0;$^good questions=שאלות טובות@F+.Y
sell|sell|sold|sold|למכור|מוכר מוכרת מוכרים|מכרתי מכרת מכר מכרה מכרנו מכרתם מכרו|אמכור תמכור תמכרי ימכור נמכור תמכרו ימכרו|||^the car=את הרכב@J.P:woal.G:wm.A.S.Q.B;^the apartment=את הדירה@J.P:oal.G:my.A.S.Q.V.B;computers=מחשבים@F.U+;&^the old sofa=את הספה הישנה@P:wo.G:w.Q;used books=ספרים משומשים@F.U+
rent|rent|rented|rented|לשכור|שוכר שוכרת שוכרים|שכרתי שכרת שכר שכרה שכרנו שכרתם שכרו|אשכור תשכור תשכרי ישכור נשכור תשכרו ישכרו|||^an apartment=דירה@P:woal.G:wmy.Q;^a car=רכב@P:yw.G:tw.A+;%an office=משרד@P:oal.G:my.Q;&^a house near the beach=בית ליד הים@P:ol.G:my
bring|bring|brought|brought|להביא|מביא מביאה מביאים|הבאתי הבאת הביא הביאה הבאנו הבאתם הביאו|אביא תביא תביאי יביא נביא תביאו יביאו|||^food from home=אוכל מהבית@H:a.U.B;the laptop=את המחשב הנייד@P:y.G:t.M:t.O.T.S+.C:t.x;^a cake=עוגה@P:ys.G:ts.O;$the documents=את המסמכים@J.P:yd.G:t.M:dt.O.T.S+.C:t.x
leave|leave|left|left|לצאת|יוצא יוצאת יוצאים|יצאתי יצאת יצא יצאה יצאנו יצאתם יצאו|אצא תצא תצאי ייצא נצא תצאו ייצאו|||the office at five=מהמשרד בחמש@Y.F.P:yd.M:dt.C:dt.G:t;^home early=מהבית מוקדם@Y.P:ymd.M:t.G:t.A+.B;^work late=מהעבודה מאוחר@Y.P:yd.B
arrive|arrive|arrived|arrived|להגיע|מגיע מגיעה מגיעים|הגעתי הגעת הגיע הגיעה הגענו הגעתם הגיעו|אגיע תגיע תגיעי יגיע נגיע תגיעו יגיעו|||$^on time=בזמן@Y.P:ym.V.M:0t+.A+.x;$^late=באיחור@Y.H:a.P:ymd.V.B;at the office early=למשרד מוקדם@Y.P:ym.G:t.M:t;$^at the airport=לשדה התעופה@J.P:ynm
stay|stay|stayed|stayed|להישאר|נשאר נשארת נשארים|נשארתי נשארת נשאר נשארה נשארנו נשארתם נשארו|אשאר תישאר תישארי יישאר נישאר תישארו יישארו|||&^at home=בבית@H:esw.P:yns.G:tns.M:dt.A+.W.B;$^at a hotel=במלון@P:wo.G:wm.W;late at work=עד מאוחר בעבודה@H:at.P:ynd.G:tn.M:dtn.A-.B;&^with friends=אצל חברים@P:ws.G:wsm.W
try|try|tried|tried|לנסות|מנסה מנסה מנסים|ניסיתי ניסית ניסה ניסתה ניסינו ניסיתם ניסו|אנסה תנסה תנסי ינסה ננסה תנסו ינסו|||^Thai food=אוכל תאילנדי@E.A+;^a new restaurant=מסעדה חדשה@P:ynw.G:tn.A+;^yoga=יוגה@E.A+;^the new app=את האפליקציה החדשה@J.P:yd.A+
change|change|changed|changed|לשנות|משנה משנה משנים|שיניתי שינית שינה שינתה שינינו שיניתם שינו|אשנה תשנה תשני ישנה נשנה תשנו ישנו|||$^the password=את הסיסמה@J.P:yd.M:0d.A+.S+.T.C:0.x;$^the plan=את התוכנית@J.P:yw.V.S.B;the settings=את ההגדרות@J.P:y.C:0.T
build|build|built|built|לבנות|בונה בונה בונים|בניתי בנית בנה בנתה בנינו בניתם בנו|אבנה תבנה תבני יבנה נבנה תבנו יבנו||N|a website=אתר@E.N.W.D2:6.P:ol.G:wmy.C:k;an automation=אוטומציה@N.W.P:wo.G:wm.C:k;a new app=אפליקציה חדשה@N.W.D2:6.P:ol.G:my;&^a house=בית@N:m.D2:26.P:lt.G:y
update|update|updated|updated|לעדכן|מעדכן מעדכנת מעדכנים|עדכנתי עדכנת עדכן עדכנה עדכנו עדכנתם עדכנו|אעדכן תעדכן תעדכני יעדכן נעדכן תעדכנו יעדכנו|||$the file=את הקובץ@J.P:ymd.G:t.M:dt.O.T.C:dt.x;%the system=את המערכת@J.N.P:yd.G:tn.M:dt.T.Q.x;%the website=את האתר@J.N.P:ywd.G:tw.M:dt.T.Q.O.x
listen|listen|listened|listened|להקשיב|מקשיב מקשיבה מקשיבים|הקשבתי הקשבת הקשיב הקשיבה הקשבנו הקשבתם הקשיבו|אקשיב תקשיב תקשיבי יקשיב נקשיב תקשיבו יקשיבו|P||^to music=למוזיקה@H:ame.U.N.K:crad.D1:21;^to podcasts=לפודקאסטים@H:am.N;^to the news=לחדשות@H:ame.N;^to the radio=לרדיו@H:am.U.N
getup|get up|got up|got up|לקום|קם קמה קמים|קמתי קמת קם קמה קמנו קמתם קמו|אקום תקום תקומי יקום נקום תקומו יקומו|XP||^early=מוקדם@H:ams.Y.U.P:ym.M:t.G:t.A+.B.x;^at six=בשש@Y.H:am.U+.P:ym.M:t.G:t;^late=מאוחר@H:sw.U.P:ym
come|come|came|come|לבוא|בא באה באים|באתי באת בא באה באנו באתם באו|אבוא תבוא תבואי יבוא נבוא תבואו יבואו|X||$to the office=למשרד@H:ams.P:ydm.G:ts.M:dt.C:dt.x;&^home late=הביתה מאוחר@H:ae.Y.P:yn.B;%$to the meeting=לפגישה@P:ym.x.G:t.C:0dt.M:0t.V.T;$^by train=ברכבת@H:am.Y.P:ym
miss|miss|missed|missed|לפספס|מפספס מפספסת מפספסים|פספסתי פספסת פספס פספסה פספסנו פספסתם פספסו|אפספס תפספס תפספסי יפספס נפספס תפספסו יפספסו|||^the bus=את האוטובוס@P:ym.V;^the train=את הרכבת@P:ymn.V;%$the meeting=את הפגישה@P:yd.V.S-.B;^a flight=טיסה@E
cancel|cancel|canceled|canceled|לבטל|מבטל מבטלת מבטלים|ביטלתי ביטלת ביטל ביטלה ביטלנו ביטלתם ביטלו|אבטל תבטל תבטלי יבטל נבטל תבטלו יבטלו|||%$the meeting=את הפגישה@J.P:ymd.G:t.V.S.Q.T.x.B;$^the order=את ההזמנה@J.P:yd.G:t.C:0.S.Q.x.B;^the trip=את הטיול@J.P:yw.V.S.Q.B;^the subscription=את המנוי@J.P:ywo.G:tw.A+.S+.C:0.Q.B
answer|answer|answered|answered|לענות|עונה עונה עונים|עניתי ענית ענה ענתה ענינו עניתם ענו|אענה תענה תעני יענה נענה תענו יענו|||emails=למיילים@H:am.N.K:cr;^the phone=לטלפון@P:yn.x;$^the question=על השאלה@J.P:y.C:0.x;%customers=ללקוחות@H:a.N
save|save|saved|saved|לחסוך|חוסך חוסכת חוסכים|חסכתי חסכת חסך חסכה חסכנו חסכתם חסכו|אחסוך תחסוך תחסכי יחסוך נחסוך תחסכו יחסכו|||^money=כסף@F.N:m.A+.M:0+.D2:62;time=זמן;^for a trip=לטיול@N:m.D2:6;^for a new car=לרכב חדש@N:m.D2:62
join|join|joined|joined|להצטרף|מצטרף מצטרפת מצטרפים|הצטרפתי הצטרפת הצטרף הצטרפה הצטרפנו הצטרפתם הצטרפו|אצטרף תצטרף תצטרפי יצטרף נצטרף תצטרפו יצטרפו|||%$the meeting=לפגישה@J.P:ym.G:t.C:0dt.O.T.x;%the team=לצוות@J.P:woal.G:wm;&^a gym=לחדר כושר@P:woa.G:wm.A+;%$the call=לשיחה@J.P:ym.C:0d.O.T.x
pass|pass|passed|passed|לעבור|עובר עוברת עוברים|עברתי עברת עבר עברה עברנו עברתם עברו|אעבור תעבור תעברי יעבור נעבור תעברו יעברו|||&<^the exam=את המבחן@J.P:ywo.V.x;&<^the driving test=את הטסט@J.P:woa.V.x;&<1the interview=את הריאיון@P:yw.V`;

/* "I have": Hebrew says it with יש ל…, so it has its own builder. the marks before the English: + not in a negative, $ fits the client,
   1 of one person, ^ fits a group */
window.GEN_HAVE = `^a car=רכב;+1two brothers=שני אחים;^a dog=כלב;$a meeting today=פגישה היום;$+^a lot of work=הרבה עבודה;$+^a question=שאלה;$^time=זמן;+a new laptop=מחשב נייד חדש;$+^an idea=רעיון;+^a big family=משפחה גדולה`;

/* after be: English=Hebrew m f pl (one Hebrew form: a place, the same for everyone)|how long it goes on: s hours, d days|
   when it was (the letters of P above)|$ fits the client, + not in a negative, ^ fits a group (my parents, my friends, our neighbors) */
window.GEN_BE = `tired=עייף עייפה עייפים||ynm|^
busy=עסוק עסוקה עסוקים||ywms|$^
ready=מוכן מוכנה מוכנים|||$^
hungry=רעב רעבה רעבים||nm|^
late=מאחר מאחרת מאחרים|||$^
happy=שמח שמחה שמחים||y|$^
sick=חולה חולה חולים|d|ywsd|^
angry=כועס כועסת כועסים||yn|$^
stressed=לחוץ לחוצה לחוצים||yw|^
at home=בבית|s|ynms|^
at work=בעבודה|s|yns|^
in a meeting=בפגישה|s|ym|$
at the airport=בשדה התעופה|s|ynm|$^
in Tel Aviv=בתל אביב|d|ywsd|$^
on the way=בדרך|s||$+^
outside=בחוץ|s||^
on vacation=בחופשה|d|wo|^
abroad=בחו״ל|d|wo|$^`;

/* the time words: English=Hebrew. Add only at the end of a list. */
window.GEN_TIME = {
 freq: `every day=כל יום;every morning=כל בוקר;every week=כל שבוע;on Sundays=בימי ראשון;twice a week=פעמיים בשבוע;every evening=כל ערב;on weekends=בסופי שבוע`,
 now: `right now=עכשיו;at the moment=כרגע;this week=השבוע`,
 past: `yesterday=אתמול;last night=אתמול בערב;last week=בשבוע שעבר;two days ago=לפני יומיים;this morning=הבוקר;on Sunday=ביום ראשון;last month=בחודש שעבר;a week ago=לפני שבוע;last year=בשנה שעברה;two years ago=לפני שנתיים`,
 fut: `tomorrow=מחר;next week=בשבוע הבא;tonight=הערב;next month=בחודש הבא;on Sunday=ביום ראשון;next year=בשנה הבאה`,
 day: `=;today=היום;tomorrow=מחר;tonight=הערב`,
 hours: `for two hours=כבר שעתיים;for an hour=כבר שעה;since this morning=מאז הבוקר;for twenty minutes=כבר עשרים דקות`,
 years: `for three years=כבר שלוש שנים;for six months=כבר חצי שנה;since 2020=מאז 2020;for two years=כבר שנתיים`,
 days: `for three days=כבר שלושה ימים;for a week=כבר שבוע;since Sunday=מאז יום ראשון;for two weeks=כבר שבועיים`};

/* what happened in the middle (was cooking when…): Hebrew|English|who does it (so it is not the same person).
   Their letters in K, by this order: c a m r g p d */
window.GEN_EVENTS = `כשהתקשרת|when you called|you
כשהגעתי|when I arrived|i
כשהפגישה התחילה|when the meeting started|
כשהטלפון צלצל|when the phone rang|
כשהתחיל לרדת גשם|when it started to rain|
כשהייתה הפסקת חשמל|when the power went out|
כשדנה נכנסה|when Dana came in|dana`;

/* if this, then that: verb:object, verb:object (the English of the object, as it is written in GEN_VERBS) */
window.GEN_PAIRS = `miss:the bus>arrive:late
finish:the project>take:a day off
find:a new job>rent:an apartment
save:money>buy:a new car
getup:early>arrive:on time
study:every day>pass:the exam
leave:the office at five>make:dinner
talk:to the manager>find:a solution
check:the numbers>find:the mistake
take:a taxi>arrive:on time
stay:at home>clean:the house
learn:English>find:a new job
forget:the password>call:customer service
go:to bed early>getup:early
work:late>miss:the train
leave:home early>arrive:on time
pass:the interview>start:a new job
sell:the car>buy:a new car
finish:work early>go:to the beach
miss:the train>take:a taxi
cancel:the meeting>finish:the report
stay:late at work>finish:the project
go:to the gym>sleep:well`;
