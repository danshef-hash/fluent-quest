/* World 1, a bridge before "there is": the small words of place and of time. One Hebrew ב is three words in English. */
window.UNITS.push({
  id: "u1h", world: 1, order: 5, bridge: 1,
  chapter: "עולם 1 · נחיתה",
  title: "איפה ומתי",
  story: "נהג המונית שואל לאן, באיזה רחוב ובאיזו שעה. בעברית אות אחת, ב׳, עונה על הכול: בתל אביב, ברחוב, בבית, ביום שני, בחמש. באנגלית יש שלוש מילים, in, on ו־at, ויש היגיון פשוט שמחלק ביניהן.",
  goals: [
    "לומר איפה: in the kitchen, on the table, at the door.",
    "לומר מתי: in May, on Monday, at five.",
    "להבדיל בין להיות במקום לבין ללכת אליו: at work, to work, home.",
    "להבדיל בין שני סוגי ״עד״: until Friday ו־by Friday"
  ],
  coach: "World 1 (A1-A2) bridge unit: prepositions of place (in for inside, cities, countries; on for surfaces, floors, streets, public transport; at for points and fixed expressions: at home, at work, at the door), direction (to, home without to), prepositions of time (in for months, years, parts of the day; on for days and dates; at for clock times and at night; no preposition before next, last, every, this), until vs by, from…to. Typical Hebrew-speaker errors: 'in Monday', 'in five o'clock', 'in home', 'in the wall', 'go to home', 'in next week', 'finish until Friday' for by.",
  ctx: window.FQ_CTX,
  mission: "w1",
  tools: [
  {
    id: "plc",
    name: "איפה: in, on, at",
    tag: "in the box / on the table / at the door",
    goal: "לומר איפה משהו נמצא, ולאן הולכים.",
    train: [["The keys are","be","מה, ו־be"],["on","adv","איפה"],["the table","rest","המקום"]],
    hint: ["בתוך משהו, עיר או מדינה? in","על משטח או על קו (שולחן, קיר, קומה, רחוב)? on","נקודה, או מקום שבאים אליו למטרה (door, work, home)? at","הולכים לשם? to, חוץ מ־go home"],
    dis: ["in","at","to","of"],
    altl: "איפה",
    alt: {
      in: [["at","at היא נקודה, כמו דלת או תחנה. כאן נמצאים בתוך משהו, ולכן in."],["on","on היא על משטח. כאן נמצאים בתוך משהו, ולכן in."]],
      on: [["in","in היא בתוך. כאן הדבר על משטח או על קו, ולכן on."],["at","at היא נקודה. כאן הדבר נוגע במשטח או בקו, ולכן on."]],
      at: [["in","in היא בתוך משהו. כאן מדובר בנקודה, ולכן at."],["on","on היא על משטח. כאן מדובר בנקודה, ולכן at."]],
      to: [["at","at מתאימה כשכבר נמצאים במקום. כאן זזים אליו, ולכן to."],["in","in מתאימה כשכבר נמצאים בפנים. כאן זזים לשם, ולכן to."]],
      "at home": [["in home","״בבית״, במובן של הבית שלי, הוא הצירוף הקבוע at home."],["at the home","at home הוא צירוף קבוע, והוא בא בלי the."]],
      "at work": [["in the work","״בעבודה״ הוא הצירוף הקבוע at work, בלי the."],["on work","on היא על משטח. ״בעבודה״ הוא at work."]],
      "go home": [["go to home","לפני home אין to, כי home כבר אומרת ״הביתה״."],["go at home","at מתאימה כשכבר נמצאים בבית. כשהולכים אליו אומרים go home."]],
      "on the bus": [["at the bus","at היא נקודה, למשל התחנה. בתוך אוטובוס אומרים on the bus."],["on bus","לפני אוטובוס מסוים צריך the: on the bus."]],
      "at the airport": [["on the airport","on היא על משטח. שדה תעופה הוא מקום שבאים אליו, ולכן at."],["at airport","לפני המקום צריך the: at the airport."]]
    },
    altn: {in:"בתוך משהו: חדר, קופסה, עיר או מדינה.", on:"על משטח או על קו: שולחן, קיר, קומה, רחוב.", at:"בנקודה: ליד דלת, בתחנה, בכתובת.", to:"לאן הולכים או שולחים. ״ל…״ של תנועה.", "at home":"״בבית״, צירוף קבוע בלי the.", "at work":"״בעבודה״, צירוף קבוע בלי the.", "go home":"״ללכת הביתה״, בלי to.", "on the bus":"בתחבורה ציבורית אומרים on, כי עולים עליה.", "at the airport":"מקום שבאים אליו למטרה מסוימת, ולכן at."},
    chunks: FQ_ROWS("e h n", `
at home / at work / at school|בבית / בעבודה / בבית הספר|שלושה צירופים קבועים שבהם the לא מופיעה.
on the left / on the right|משמאל / מימין|באנגלית חושבים על צד כמו על קו, ולכן אומרים on.
in the middle|באמצע|האמצע הוא בתוך המרחב, ולכן אומרים in.
on the second floor|בקומה השנייה|עומדים על הקומה, ולכן on ולא in.
on my phone / on the internet|בטלפון שלי / באינטרנט|כל מה שרואים על מסך הוא on, גם תמונה וגם אתר.
next to / near|ליד / קרוב ל…|next to הוא ממש צמוד. near הוא באזור, ואין אחריו to.
go home / go to work|ללכת הביתה / ללכת לעבודה|לפני home אין to, ולפני work יש.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בעברית האות ב׳ עונה על כל ״איפה״. באנגלית שואלים איך הדבר נמצא שם. in: בתוך משהו שיש לו פנים. on: על משטח או על קו, ונוגעים בו. at: בנקודה על המפה.",
        "אותו מקום יכול לקבל מילים שונות, לפי התמונה בראש: in the box (בתוך הקופסה), on the box (על הקופסה), at the door (ליד הדלת, עומדים שם)."]},
      {h:"in: בתוך", p:[
        "§in + מקום שיש לו פנים → in the kitchen / in my bag / in Israel",
        "ערים ומדינות הן תמיד in, כי נמצאים בתוכן: I live in Haifa (אני גר בחיפה). He works in Germany (הוא עובד בגרמניה). גם מכונית היא in, כי נכנסים לתוכה: in the car."]},
      {h:"on: על משטח, על קו, על מסך", p:[
        "§on + משטח או קו → on the table / on the wall / on this street",
        "הקיר והתקרה הם משטחים, ולכן תמונה תלויה on the wall, אף על פי שבעברית היא ״בקיר״ או ״על הקיר״. קומה היא משטח שעומדים עליו: on the third floor (בקומה השלישית).",
        "באוטובוס, ברכבת ובמטוס אומרים on, כי עולים עליהם ואפשר לעמוד בהם: on the bus (באוטובוס), on the train (ברכבת). ומה שמופיע על מסך הוא on: on TV (בטלוויזיה), on my phone (בטלפון שלי)."]},
      {h:"at: נקודה, או מקום עם מטרה", p:[
        "§at + נקודה → at the door / at the bus stop / at 12 Herzl Street",
        "at לא מספרת אם אתה בפנים או בחוץ, אלא רק שאתה שם. לכן היא מתאימה למקום שבאים אליו למטרה: at the airport (בשדה התעופה), at the doctor's (אצל הרופא).",
        "ארבעה צירופים כדאי לזכור כמו שהם, בלי the: at home (בבית), at work (בעבודה), at school (בבית הספר), at university (באוניברסיטה)."]},
      {h:"להיות שם, או ללכת לשם", p:[
        "in, on ו־at עונות על ״איפה״. על ״לאן״ עונה to: I'm at work (אני בעבודה). I go to work by train (אני נוסע לעבודה ברכבת).",
        "היוצאת מן הכלל היא home. היא כבר אומרת ״הביתה״, ולכן אין לפניה to: I go home at six (אני הולך הביתה בשש). כך גם here ו־there: Come here (בוא לכאן)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אות אחת מספיקה, ולכן הראש שולף תמיד את in. כדאי לשאול לפני שמדברים: בתוך, על, או נקודה?",
        "יש גם מקומות שבעברית יש בהם ״ב״ ובאנגלית אין כלום, כי הפועל בא ישר עם הדבר: use the phone (להשתמש בטלפון), touch the wall (לגעת בקיר), visit London (לבקר בלונדון)."]},
      {h:"מה דובר אנגלית שומע", p:[
        "The picture is in the wall: השומע ידמיין תמונה שקבורה בתוך הקיר. תמונה תלויה היא on the wall.",
        "I'm in home: השומע יבין, אבל ישמע מיד תרגום. אומרים I'm at home."]}
    ],
    bridges: FQ_ROWS("h e n", `
אני גר בתל אביב|I live in Tel Aviv.|עיר מקיפה אותך מכל הצדדים, ולכן in.
המפתחות על השולחן|The keys are on the table.|השולחן הוא משטח, והמפתחות נוגעים בו.
אני בבית|I'm at home.|צירוף קבוע. אין בו the, ואין in.
המשרד בקומה השנייה|The office is on the second floor.|קומה היא משטח שעומדים עליו, ולכן on, אף על פי שבעברית ״ב״.
אני הולך הביתה|I go home.|״ה״ בסוף ״הביתה״ היא הכיוון, והיא כבר בתוך home. לכן אין to.
הוא מחכה בתחנה|He waits at the bus stop.|תחנה היא נקודה על המפה, ולכן at.`),
    pairs: FQ_PAIRS(`
I'm at school.|אני בבית הספר. (לומד או מלמד)|I'm in the school.|אני בתוך הבניין של בית הספר.|at מספרת למה אתה שם. in מספרת רק שאתה בתוך הקירות, למשל כשמחפשים אותך בבניין.
in the car|במכונית|on the bus|באוטובוס|לתוך מכונית נכנסים ויושבים. על אוטובוס עולים, ואפשר גם לעמוד. לכן in לכלי קטן, ו־on לתחבורה ציבורית.
She's at work.|היא בעבודה.|She goes to work.|היא הולכת לעבודה.|at היא מקום שכבר נמצאים בו, ו־to היא הדרך לשם. הפועל עוזר: is מול goes.
in front of the house|לפני הבית, מולו|in the front of the car|בחלק הקדמי של המכונית|in front of הוא מחוץ לדבר, מולו. in the front of, עם the, הוא בתוך הדבר, בחלק הקדמי.`),
    examples: FQ_EX(`
I live {in} Haifa.|אני גר בחיפה.|home
The keys are {on} the table.|המפתחות על השולחן.|home
She's {at home}.|היא בבית.|home
My phone is {in} my bag.|הטלפון שלי בתיק שלי.|daily
The bathroom is {on} the left.|השירותים משמאל.|travel|צד הוא כמו קו, ולכן on: on the left, on the right.
Dan is {at} the door.|דן ליד הדלת.|home|at the door הוא מי שעומד בנקודה הזאת ומחכה, למשל כשמצלצלים בפעמון.
We work {in} the same building.|אנחנו עובדים באותו בניין.|work
The office is {on} the fifth floor.|המשרד בקומה החמישית.|work
He's {at work} until six.|הוא בעבודה עד שש.|work
There's a nice picture {on} the wall.|יש תמונה יפה על הקיר.|home
My parents live {in} a small town.|ההורים שלי גרים בעיירה קטנה.|home
I read the news {on} my phone.|אני קורא חדשות בטלפון.|tech
The kids play {in} the garden.|הילדים משחקים בגינה.|home
Meet me {at} the bus stop.|ניפגש בתחנת האוטובוס.|travel
I listen to podcasts {on the bus}.|אני מקשיב לפודקאסטים באוטובוס.|travel
I usually {go home} at five.|אני בדרך כלל הולך הביתה בחמש.|work
She walks {to} school every day.|היא הולכת ברגל לבית הספר כל יום.|learn
The milk is {in} the fridge.|החלב במקרר.|food
We wait for Dana {at the airport}.|אנחנו מחכים לדנה בשדה התעופה.|travel
Put the plates {on} the table, please.|שים את הצלחות על השולחן, בבקשה.|food
My shoes are {in} the box.|הנעליים שלי בקופסה.|daily
How do you get {to} work?|איך אתה מגיע לעבודה?|work
There are a lot of people {in} the picture.|יש הרבה אנשים בתמונה.|fun|מי שמופיע בתמונה נמצא בתוכה, ולכן in. התמונה עצמה תלויה on the wall.
She sits {at} her desk all day.|היא יושבת ליד השולחן שלה כל היום.|work|at the desk הוא לשבת לידו ולעבוד. on the desk היה לשבת עליו.
The cat sleeps {on} the roof.|החתול ישן על הגג.|home
I'm {in} the car.|אני במכונית.|daily
+The files are {on} a shared drive, not in the email.|הקבצים בכונן משותף, לא במייל.|tech
+Most of our clients are {in} Europe.|רוב הלקוחות שלנו באירופה.|work
+The error message appears {on} the main screen.|הודעת השגיאה מופיעה במסך הראשי.|tech
+He keeps the original contract {in} a safe.|הוא שומר את החוזה המקורי בכספת.|work
+Someone is always {at} the front desk to help visitors.|תמיד יש מישהו בדלפק הקבלה כדי לעזור למבקרים.|work
+I bring my own lunch {to} the office.|אני מביא לעצמי ארוחת צהריים למשרד.|food
+She's {at home} with a sick child today.|היא בבית עם ילד חולה היום.|feel
+Her sister lives {in} Canada.|אחותה גרה בקנדה.|friends
+The suitcases are {on} the bedroom floor.|המזוודות על רצפת חדר השינה.|home
+We wait {at} the gate for our flight.|אנחנו מחכים בשער לטיסה שלנו.|travel
+My mother is sick today, so she's {at home}.|אימא שלי חולה היום, אז היא בבית.|feel
+I drive my kids {to} school every morning.|אני מסיע את הילדים שלי לבית הספר כל בוקר.|home
+My colleagues {go home} early every Friday.|העמיתים שלי חוזרים הביתה מוקדם כל יום שישי.|work
+My daughter talks to her friends {on the bus}.|הבת שלי מדברת עם החברות שלה באוטובוס.|friends
+I always arrive {at the airport} two hours early.|אני תמיד מגיע לשדה התעופה שעתיים מוקדם.|travel`)
  },
  {
    id: "tim",
    name: "מתי: in, on, at",
    tag: "in May / on Monday / at five / by Friday",
    goal: "לומר מתי משהו קורה, ועד מתי.",
    train: [["The meeting is","be","מה, ו־be"],["on","adv","מתי"],["Monday","rest","היום"]],
    hint: ["שעה? at five. יום או תאריך? on Monday. חודש, שנה או חלק של יום? in May","next, last, every ו־this באות לבד, בלי in ובלי on","״עד״: ממשיך עד אז? until. מועד אחרון? by"],
    dis: ["in","on","at","to"],
    altl: "מתי",
    alt: {
      in: [["on","on באה לפני יום או תאריך. לפני חודש, שנה או חלק של היום אומרים in."],["at","at באה לפני שעה. לפני חודש, שנה או חלק של היום אומרים in."]],
      on: [["in","in באה לפני חודש או שנה. לפני יום או תאריך אומרים on."],["at","at באה לפני שעה. לפני יום או תאריך אומרים on."]],
      at: [["in","in באה לפני חודש או שנה. לפני שעה אומרים at."],["on","on באה לפני יום או תאריך. לפני שעה אומרים at."]],
      "at night": [["in night","״בלילה״ הוא הצירוף הקבוע at night. רק morning, afternoon ו־evening באים עם in the."],["on night","on באה לפני יום או תאריך. ״בלילה״ הוא at night."]],
      until: [["by","by היא מועד אחרון, לפעולה אחת שמסיימים. כאן המצב נמשך עד אז, ולכן until."],["to","״עד״ לבד היא until. to מתאימה רק ביחד עם from: from nine to five."]],
      by: [["until","until אומרת שהפעולה נמשכת עד אז. כאן יש מועד אחרון לסיים, ולכן by."],["to","to היא ״ל…״ או ״אל״. מועד אחרון הוא by."]],
      "next week": [["in next week","לפני next אין שום מילה קטנה, אף על פי שבעברית אומרים ״בשבוע הבא״."],["the next week","״השבוע הבא״, מהיום, הוא next week בלי the."]],
      "every Friday": [["on every Friday","לפני every אין on. every כבר אומרת מתי."],["every Fridays","אחרי every בא יום אחד, ולכן בלי s: every Friday."]],
      "this year": [["in this year","לפני this אין in, אף על פי שבעברית אומרים ״בשנה הזאת״."],["the this year","this כבר מצביעה על השנה, ולכן the מיותרת."]]
    },
    altn: {in:"לפני חודש, שנה, עונה או חלק של היום.", on:"לפני יום או תאריך.", at:"לפני שעה, או רגע מדויק.", "at night":"״בלילה״, צירוף קבוע.", until:"״עד״, והמצב נמשך לאורך כל הזמן עד אז.", by:"״עד״ של מועד אחרון: אז, או לפני כן.", "next week":"״בשבוע הבא״, בלי in ובלי the.", "every Friday":"״בכל יום שישי״, בלי on ובלי s.", "this year":"״השנה״ או ״בשנה הזאת״, בלי in."},
    chunks: FQ_ROWS("e h n", `
at five / at noon / at night|בחמש / בצהריים / בלילה|רגע על השעון, ועוד הצירוף הקבוע at night.
on Monday / on May 5|ביום שני / בחמישה במאי|יום או תאריך. אפשר לחשוב על דף בלוח שנה.
in the morning / in the evening|בבוקר / בערב|חלק של היום הוא תקופה, והוא תמיד בא עם the.
in May / in 2026 / in the summer|במאי / בשנת 2026 / בקיץ|תקופה ארוכה, שהדבר קורה איפשהו בתוכה.
from nine to five|מתשע עד חמש|from פותחת את הזמן, ו־to סוגרת אותו.
by Friday|עד יום שישי (לכל המאוחר)|זה מועד אחרון, ואפשר גם לסיים לפניו.
on time / in time|בזמן / מספיק מוקדם|on time הוא בדיוק לפי הלוח. in time הוא לפני שמאוחר מדי.`),
    sections: [
      {h:"מה זה אומר", p:[
        "גם כאן אות אחת בעברית מתחלקת לשלוש מילים, והפעם לפי גודל הזמן. at היא הנקודה הקטנה: שעה. on היא היום. in היא התקופה הגדולה: חודש, שנה, עונה.",
        "כדי לזכור, דמיין משפך שנעשה צר: in 2026, in May, on Monday, at five. ככל שהזמן מדויק יותר, המילה קרובה יותר ל־at."]},
      {h:"איך בונים את זה", p:[
        "§at + שעה → at five / at 7:30 / at noon",
        "§on + יום או תאריך → on Sunday / on May 5 / on my birthday",
        "§in + חודש, שנה, עונה → in May / in 2026 / in the winter",
        "כשיש גם שעה וגם יום, הולכים מהקטן לגדול: at five on Monday (ביום שני בחמש). בעברית הסדר בדרך כלל הפוך."]},
      {h:"חלקי היום", p:[
        "הבוקר והערב הם תקופות, ולכן in, ותמיד עם the: in the morning (בבוקר), in the afternoon (אחר הצהריים), in the evening (בערב). הלילה יוצא מן הכלל: at night (בלילה), בלי the.",
        "כשמוסיפים יום, היום מנצח: on Monday morning (ביום שני בבוקר), ולא in Monday morning."]},
      {h:"כשאין שום מילה קטנה", p:[
        "לפני next, last, every ו־this לא באה שום מילה קטנה, אף על פי שבעברית יש ״ב״: next week (בשבוע הבא), last year (בשנה שעברה), every Friday (בכל יום שישי), this month (החודש).",
        "גם המילים today, tomorrow ו־yesterday באות לבד, בלי שום מילה לפניהן. on tomorrow לא קיים."]},
      {h:"שני סוגים של ״עד״", p:[
        "בעברית ״עד״ אחד. until מתארת מצב שנמשך: I work until six (אני עובד עד שש, כל הזמן הזה). by היא מועד אחרון: I need it by six (אני צריך את זה עד שש, ואפשר גם קודם).",
        "מבחן: אפשר להחליף ל״לכל המאוחר״? אז by. אפשר להוסיף ״כל הזמן״? אז until."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״ביום שני״, ״בחמש״ ו״במאי״ נשמעים אותו דבר, ולכן in יוצאת לכולם. הטעות הנפוצה ביותר היא in Sunday, כי בעברית זה ״ביום ראשון״.",
        "בנוסף, ״בעוד שבוע״ ו״בשבוע הבא״ קרובים במשמעות בעברית. באנגלית הראשונה היא in a week, עם in, והשנייה next week, בלי כלום."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I finish it until Friday: השומע יחשוב שאתה ממשיך לסיים כל הזמן, עד יום שישי. מועד אחרון הוא by Friday.",
        "See you in Monday: השומע יבין, אבל הטעות בולטת. אומרים See you on Monday."]}
    ],
    bridges: FQ_ROWS("h e n", `
ביום ראשון|on Sunday|״ביום״ לא מתורגמת למילה נפרדת. on ואחריה שם היום.
בחמש|at five|שעה היא נקודה על השעון, ולכן אומרים at.
בבוקר|in the morning|הבוקר הוא תקופה, ולכן in, ותמיד עם the.
בשבוע הבא|next week|גם ה״ב״ וגם ה״ה״ נעלמות, כי next כבר אומרת מתי.
אני עובד עד שש|I work until six.|הפעולה נמשכת כל הזמן עד שש, ולכן until.
אני צריך את זה עד יום שישי|I need it by Friday.|מועד אחרון, ולכן by. אפשר לקבל את זה גם ביום רביעי.`),
    pairs: FQ_PAIRS(`
I'm here until Friday.|אני פה עד יום שישי. (כל הזמן)|Send it by Friday.|שלח את זה עד יום שישי. (לכל המאוחר)|until היא קו שנמשך, ו־by היא סוף של ספירה לאחור.
in a week|בעוד שבוע|next week|בשבוע הבא|in a week סופרת שבעה ימים מהיום. next week היא השבוע שמתחיל אחרי סוף השבוע, כל יום בו.
on time|בזמן, לפי הלוח|in time|מספיק מוקדם|The train is on time (הרכבת לא מאחרת). We're in time for the movie (הספקנו לפני שהסרט מתחיל).
at the weekend|בסוף השבוע (בבריטניה)|on the weekend|בסוף השבוע (בארצות הברית)|שתיהן נכונות, והן רק שונות בין המדינות. in the weekend לא אומרים בשום מקום.`),
    examples: FQ_EX(`
The meeting is {on} Monday.|הישיבה ביום שני.|work
I start work {at} nine.|אני מתחיל לעבוד בתשע.|work
My birthday is {in} May.|יום ההולדת שלי במאי.|friends
I drink coffee {in} the morning.|אני שותה קפה בבוקר.|food
She works {at night}.|היא עובדת בלילה.|work
We have a test {next week}.|יש לנו מבחן בשבוע הבא.|learn
They visit us {every Friday}.|הם מבקרים אותנו בכל יום שישי.|home
The shop is open {until} ten.|החנות פתוחה עד עשר.|daily
I need the report {by} Thursday.|אני צריך את הדוח עד יום חמישי.|work|זה מועד אחרון, ואפשר לקבל את הדוח גם קודם. לכן by ולא until.
What do you do {on} Saturdays?|מה אתה עושה בשבתות?|fun
It's very hot {in} August.|חם מאוד באוגוסט.|travel
The train leaves {at} 7:40.|הרכבת יוצאת ב־7:40.|travel
We have dinner {at} eight.|אנחנו אוכלים ארוחת ערב בשמונה.|food
Her flight is {on} June 12.|הטיסה שלה ב־12 ביוני.|travel|תאריך מלא מתנהג כמו יום, ולכן on. חודש לבד הוא in June.
I'm tired {in} the evening.|אני עייף בערב.|feel
Are you free {on} Tuesday morning?|אתה פנוי ביום שלישי בבוקר?|friends|הבוקר לבד הוא in the morning. כשיש יום, היום קובע: on Tuesday morning.
We go to Eilat {in} the winter.|אנחנו נוסעים לאילת בחורף.|travel
I'm very busy {this year}.|אני עסוק מאוד השנה.|work
The kids are at school {until} one.|הילדים בבית הספר עד אחת.|home
Is the bank open {on} Sundays?|הבנק פתוח בימי ראשון?|daily
My lunch break is {at} noon.|הפסקת הצהריים שלי בשתים־עשרה.|work
Students get their grades {in} July.|תלמידים מקבלים את הציונים ביולי.|learn
I check my messages {at} midnight.|אני בודק את ההודעות שלי בחצות.|tech
The sale ends {on} Sunday.|המבצע נגמר ביום ראשון.|daily
The kids wake up {at} six.|הילדים מתעוררים בשש.|home
+The system restarts {at} midnight.|המערכת מופעלת מחדש בחצות.|tech
+Payments arrive {on} the tenth of every month.|התשלומים מגיעים בעשרה בכל חודש.|work
+We need your answer {by} the end of the day.|אנחנו צריכים את התשובה שלך עד סוף היום.|work
+Our busiest season is {in} the fall.|העונה הכי עמוסה שלנו היא בסתיו.|work
+The offer is valid {until} the end of March.|ההצעה תקפה עד סוף מרץ.|work|ההצעה תקפה לאורך כל התקופה, ולכן until. מועד אחרון להגיש היה by.
+He reviews every application {by} Wednesday.|הוא בודק את כל הבקשות עד יום רביעי.|work
+Teachers prepare the exams {in} December.|המורים מכינים את המבחנים בדצמבר.|learn
+I have a medical appointment {next week}.|יש לי תור לרופא בשבוע הבא.|feel
+The new software launches {in} March.|התוכנה החדשה יוצאת במרץ.|tech
+Our flight leaves {at} six in the morning.|הטיסה שלנו יוצאת בשש בבוקר.|travel
+My friends come to our house {on} Friday evening.|החברים שלי באים אלינו הביתה ביום שישי בערב.|friends
+Our neighbors play loud music {at night}.|השכנים שלנו מנגנים מוזיקה רועשת בלילה.|home
+The manager presents the results {next week}.|המנהלת מציגה את התוצאות בשבוע הבא.|work
+We stay at the hotel {until} Sunday.|אנחנו נשארים במלון עד יום ראשון.|travel
+The package arrives {by} Monday.|החבילה מגיעה עד יום שני.|daily
+My brother finishes his degree {this year}.|אחי מסיים את התואר שלו השנה.|learn`)
  }
  ],
  traps: FQ_ASK("trap", {plc: `
התמונה תלויה על הקיר. (איפה היא?)|It's on the wall.|It's in the wall.|It's at the wall.|קיר הוא משטח, והתמונה נוגעת בו מבחוץ, ולכן on. in the wall היה אומר שהתמונה בתוך הקיר, כמו צינור. at the wall היה מתאים לאדם שעומד ליד הקיר ומחכה.
אני בבית.|I'm at home.|I'm in home.|I'm at the home.|at home הוא צירוף קבוע, בלי in ובלי the. the home נשמע כמו מוסד, למשל בית אבות. אם רוצים להדגיש שנמצאים בתוך המבנה, אומרים I'm in the house.
אני הולך הביתה בשש.|I go home at six.|I go to home at six.|I go at home at six.|home כבר אומרת ״הביתה״, ולכן to מיותרת. לפני מקומות אחרים היא חובה: go to work, go to school. at home מתאימה רק כשכבר נמצאים בבית.
המשרד בקומה השלישית.|The office is on the third floor.|The office is in the third floor.|The office is at third floor.|קומה היא משטח שעומדים עליו, ולכן on. in the third floor היה אומר ״בתוך הרצפה״. וגם the חובה כאן, כי third אומר בדיוק איזו קומה.
היא גרה בגרמניה.|She lives in Germany.|She lives at Germany.|She lives on Germany.|מדינות וערים מקיפות אותנו מכל צד, ולכן in. at מתאימה לנקודה, כמו דלת או תחנה, ומדינה גדולה מדי בשביל זה. on היא על משטח, כמו שולחן.`, tim: `
הישיבה ביום שני.|The meeting is on Monday.|The meeting is in Monday.|The meeting is at Monday.|לפני שם של יום אומרים on. in מתאימה לתקופה ארוכה יותר, כמו חודש או שנה, ו־at לשעה. ״ביום שני״ מפתה לומר in, כי גם ״במאי״ וגם ״ביום שני״ פותחים ב״ב״.
נתראה בשבוע הבא.|See you next week.|See you in next week.|See you on the next week.|לפני next לא באה שום מילה קטנה. גם the מיותרת, כשהכוונה לשבוע שאחרי השבוע הזה. אותו כלל חל על last, every ו־this: last year, every day, this month.
אני צריך את זה עד יום חמישי. (לכל המאוחר)|I need it by Thursday.|I need it until Thursday.|I need it to Thursday.|זה מועד אחרון, ולכן by. until Thursday היה אומר שאתה צריך את זה כל הזמן, ומיום חמישי כבר לא. to באה במשמעות ״עד״ רק אחרי from: from Monday to Thursday.
אני מתחיל לעבוד בתשע.|I start work at nine.|I start work in nine.|I start work on nine.|שעה היא נקודה על השעון, ולכן at. in מתאימה לחודש, לשנה ולחלק של היום, ו־on ליום או לתאריך. גם במשפט עם כמה זמנים השעה שומרת על at: at nine on Monday.
היא עובדת בלילה.|She works at night.|She works in night.|She works on the night.|at night הוא צירוף קבוע. שאר חלקי היום באים עם in the: in the morning, in the evening. הלילה הוא היחיד עם at ובלי the, ולכן כדאי לזכור אותו לחוד.`}),
  choose: FQ_ASK("choose", {plc: `
My wallet is ___ my pocket.|in|on|at|התשובה: in. הארנק נמצא בתוך הכיס, והבד מקיף אותו. on מתאימה למשטח, כמו on the table, ו־at מתאימה לנקודה, כמו at the door.
There's a map ___ the wall.|on|in|to|התשובה: on. הקיר הוא משטח, והמפה תלויה עליו. in היה אומר בתוך הקיר, ו־to היא ״אל״, עם תנועה.
She's ___ the door. Can you open it?|at|on|in|התשובה: at. היא עומדת בנקודה הזאת ומחכה. on the door היה מתאים לשלט שתלוי על הדלת, ו־in היא בתוך.
We go ___ work by train.|to|at|in|התשובה: to. זו תנועה אל העבודה. at work מתאימה כשכבר נמצאים שם, ו־in לא באה לפני work במובן הזה.
My brother lives ___ New York.|in|at|on|התשובה: in. עיר היא מקום שנמצאים בתוכו. at מתאימה לכתובת מדויקת או לתחנה, ו־on לרחוב או לקומה.
I'm tired. I want to go ___.|home|to home|at home|התשובה: home. המילה כבר אומרת ״הביתה״, ולכן אין לפניה to. at home מתאימה כשכבר נמצאים בבית: I'm at home.
The kids are ___ the bus.|on|at|to|התשובה: on. על אוטובוס עולים ואפשר גם לעמוד בו, ולכן on. at מתאימה לתחנה, at the bus stop, ו־to היא תנועה אל האוטובוס.`, tim: `
My son's birthday is ___ March.|in|on|at|התשובה: in. חודש הוא תקופה, ולכן in. on היה מתאים לתאריך מלא, למשל on March 3, ו־at מתאימה רק לשעה.
The class starts ___ 8:30.|at|in|on|התשובה: at. שעה היא נקודה על השעון. in מתאימה לתקופה, כמו חודש או בוקר, ו־on ליום מסוים או לתאריך.
I don't work ___ Saturdays.|on|in|at|התשובה: on. לפני שם של יום, גם ברבים, אומרים on. in מתאימה לתקופה ארוכה, כמו חודש, ו־at לשעה.
The museum is open ___ six, so we have two hours.|until|by|to|התשובה: until. המוזיאון נשאר פתוח כל הזמן עד שש. by היא מועד אחרון לפעולה אחת, ו־to צריכה from לפניה.
Please pay ___ the end of the month.|by|until|in|התשובה: by. זה מועד אחרון לתשלום אחד. until היה אומר שמשלמים בלי הפסקה עד אז. in the end of לא קיים. אם הכוונה ליום האחרון ממש, אומרים at the end.
I see my dentist ___ year.|every|in every|on every|התשובה: every. לפני every לא באה שום מילה קטנה, אף על פי שבעברית אומרים ״בכל שנה״. גם in וגם on מיותרות כאן.
We always eat together ___ the evening.|in|on|at|התשובה: in. הערב הוא תקופה, ולכן in the evening. on היה בא עם שם של יום, למשל on Friday evening, ו־at עם שעה או עם night.`}),
  meaning: FQ_ASK("meaning", {plc: `
He's at the office.|הוא במשרד|הוא הולך למשרד|הוא על המשרד|at אומרת שהוא כבר שם. ״הולך למשרד״ הוא He's going to the office, עם to. ״על המשרד״ הוא on the office, והוא לא הגיוני כאן.
The bank is next to the hotel.|הבנק צמוד למלון|הבנק הוא הבא אחרי המלון|הבנק בתוך המלון|next to הוא ״ממש ליד״. ״בתוך המלון״ הוא in the hotel. next לבד היא ״הבא״, אבל הצירוף next to מדבר על מקום.
It's on my phone.|זה נמצא בטלפון שלי (קובץ או תמונה)|זה ליד הטלפון שלי|זה הטלפון שלי|מה שמופיע על מסך הוא on: on my phone, on TV. ״ליד הטלפון״ הוא next to my phone, ו״זה הטלפון שלי״ הוא It's my phone.`, tim: `
I'm here until Sunday.|אני פה כל הזמן, עד יום ראשון|אני מגיע ביום ראשון|אני פה מיום ראשון|until היא הסוף של תקופה שנמשכת. ״מגיע ביום ראשון״ הוא I arrive on Sunday, ו״מיום ראשון״ הוא from Sunday או since Sunday.
Call me in an hour.|תתקשר אליי בעוד שעה|תתקשר אליי במשך שעה|תתקשר אליי בשעה אחת|in ואחריה אורך של זמן היא ״בעוד״. ״במשך שעה״ הוא for an hour, ו״בשעה אחת״, על השעון, הוא at one.
The bus is always on time.|האוטובוס תמיד מגיע לפי הלוח|האוטובוס נוסע כל הזמן|האוטובוס מגיע ברגע האחרון|on time הוא בדיוק בשעה שנקבעה. ״כל הזמן״ הוא all the time, ו״ברגע האחרון״ הוא at the last minute.`}),
  scene: {
    who: "Taxi driver · on the way to the hotel",
    intro: "נהג המונית רוצה לדעת לאן ומתי. ענה במשפטים, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: on לפני רחוב ויום, at לפני שעה, ו־in לפני עיר ותקופה.",
    q: [
      {e:"Hi! Where is your hotel?", h:"ענה שהוא ברחוב 45, ליד הפארק.", m:"It's on 45th Street, next to the park."},
      {e:"Where do you live?", h:"ענה שאתה גר בעיר קטנה בישראל.", m:"I live in a small city in Israel."},
      {e:"What time is your check-in?", h:"ענה שבשלוש.", m:"It's at three o'clock."},
      {e:"And how many days are you here?", h:"ענה שאתה פה עד יום שישי.", m:"I'm here until Friday."},
      {e:"Do you have any meetings in the city?", h:"ענה שכן, ביום שלישי בבוקר, במשרד בקומה העשירית.", m:"Yes, on Tuesday morning, in an office on the tenth floor."},
      {e:"When do you need a taxi to the airport?", h:"ענה שאתה צריך להיות בשדה התעופה עד שש בבוקר.", m:"On Friday. I need to be at the airport by six in the morning."}
    ]
  }
});
