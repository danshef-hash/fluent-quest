/* World 2, a bridge between the past simple, the present continuous and real stories: what was going on when something happened. */
window.UNITS.push({
  id: "u2h", world: 2, order: 3, bridge: 1,
  chapter: "עולם 2 · התמקמות",
  title: "באמצע משהו",
  story: "השכנה שואלת למה לא פתחת את הדלת אתמול. התקלחת? ישנת? היית באמצע שיחה? אתה כבר יודע לספר מה עשית, ומה קורה עכשיו. החיבור של השניים הוא מה שהיה קורה ברגע מסוים בעבר, וזה הלב של כל סיפור.",
  goals: [
    "לומר מה היה באמצע: I was sleeping. They were waiting.",
    "לשאול ולשלול: What were you doing? I wasn't listening.",
    "לחבר רקע ואירוע: I was cooking when the phone rang.",
    "לבחור בין when, while ו־during"
  ],
  coach: "World 2 (A2) bridge unit: past continuous (was/were + verb-ing) for an action in progress at a past moment, its negative and questions, contrast with the past simple (I was reading a book / I read a book), and when / while / during, with the long background action and the short event that interrupts it. Typical Hebrew-speaker errors: 'I was sleep', 'I sleeping when', 'I was knowing', 'You was working', 'While dinner', 'during I was sleeping', 'What did you doing'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "psc",
    name: "היה באמצע: I was working",
    tag: "I was working. / Were you sleeping? / I wasn't listening.",
    goal: "לומר מה היה קורה ברגע מסוים בעבר.",
    train: [["I","subj","מי"],["was","be","be בעבר"],["working","ing","הפועל, בתהליך"]],
    hint: ["הפעולה הייתה באמצע ברגע מסוים? was או were, ואז ing","was עם I, he, she, it. were עם you, we, they","הפעולה התחילה ונגמרה? עבר פשוט: I worked"],
    dis: ["did","am","were","worked"],
    chunks: FQ_ROWS("e h n", `
I was working.|עבדתי. (הייתי באמצע)|בעברית המילה זהה ל״עבדתי וסיימתי״. באנגלית was ו־ing אומרים שזה היה באמצע.
What were you doing?|מה עשית? (באותו רגע)|השאלה הקבועה על רגע מסוים. What did you do? שואלת על כל מה שעשית.
I wasn't listening.|לא הקשבתי.|דרך רגילה לבקש שיחזרו על משהו: Sorry, I wasn't listening.
It was raining.|ירד גשם.|רקע לסיפור. הגשם נמשך בזמן שקרו דברים אחרים.
at that moment|באותו רגע|מצביע על הנקודה שבה הפעולה הייתה באמצע.
I was just thinking about you.|בדיוק חשבתי עליך.|just בין was לבין הפועל אומרת ״בדיוק ברגע זה״.
all day / all night|כל היום / כל הלילה|כשמדגישים שמשהו נמשך: It was raining all night.`),
    sections: [
      {h:"מה זה אומר", p:[
        "דמיין שעצרת סרט מאתמול בשעה שמונה. מה רואים על המסך? אנשים באמצע פעולה. זה בדיוק המבנה הזה: At eight I was cooking (בשמונה הייתי באמצע הבישול).",
        "המבנה לא אומר מתי הפעולה התחילה, וגם לא אם היא נגמרה. הוא אומר רק שברגע שבו מסתכלים, היא עוד נמשכה."]},
      {h:"איך בונים את זה", p:[
        "§מי + was / were + פועל עם ing + השאר → She was driving home.",
        "אלה שני חלקים שאתה כבר מכיר. was ו־were מהעבר של be, ו־ing מהמבנה של ״עכשיו״. אם תחליף am ב־was, תקבל אותו משפט, רק אתמול: I'm working ← I was working."]},
      {h:"was או were?", p:[
        "was באה עם I, he, she ו־it, ו־were עם you, we ו־they. גם כשמדברים אל אדם אחד אומרים you were: You were sleeping (ישנת).",
        "הצורה שאחרי was לא משתנה אף פעם. She was working (היא עבדה) ו־They were working (הם עבדו): אותו working."]},
      {h:"שאלה ושלילה", p:[
        "כמו תמיד עם be, אין צורך ב־did. בשאלה was או were קופצים קדימה: Were you sleeping? (ישנת?) What were you doing? (מה עשית באותו רגע?)",
        "בשלילה מוסיפים not: I wasn't listening (לא הקשבתי). They weren't waiting for us (הם לא חיכו לנו)."]},
      {h:"הייתי באמצע, או עשיתי וסיימתי?", p:[
        "עבר פשוט מציג פעולה שלמה, מההתחלה ועד הסוף. I read a book last night אומר שסיימתי את הספר. I was reading a book last night אומר רק שזה מה שעשיתי באותו ערב, ואולי אני עוד באמצע.",
        "לכן רשימה של דברים שעשית היא בעבר פשוט: I got up, had coffee and left (קמתי, שתיתי קפה ויצאתי). הצורה עם ing היא הרקע שמאחורי הרשימה.",
        "פעלים של מצב, כמו know, want ו־need, לא מקבלים ing גם כאן: I knew the answer (ידעתי את התשובה), ולא I was knowing."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״ישנתי״ הוא גם ״ישנתי שמונה שעות״ וגם ״ישנתי כשהתקשרת״. אין צורה נפרדת ל״באמצע״, ולכן הראש לא מרגיש שחסר משהו.",
        "כשרוצים להדגיש אומרים בעברית ״הייתי באמצע״ או ״בדיוק״. אם אפשר להוסיף אחת מהן למשפט, באנגלית צריך was ועוד ing."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I slept when you called: נשמע כאילו נרדמת ברגע שהטלפון צלצל. אם ישנת לפני זה, אומרים I was sleeping.",
        "I was sleep: השומע יבין, אבל חסר ing. was לבדה צריכה תיאור: I was tired."]}
    ],
    bridges: FQ_ROWS("h e n", `
ישנתי (כשהתקשרת)|I was sleeping.|השינה כבר נמשכה ברגע שהתקשרת, ולכן was ועוד ing.
מה עשית ב־8?|What were you doing at 8?|שואלים על רגע אחד. What did you do? היה שואל על כל הערב.
לא הקשבתי|I wasn't listening.|השלילה על was, כמו ב־I wasn't tired.
ירד גשם כל הלילה|It was raining all night.|הגשם הוא רקע שנמשך. it ממלאת את המקום של מי שעושה.
בדיוק דיברנו עליך|We were just talking about you.|just באה בין were לבין הפועל, ואומרת ״בדיוק אז״.
אתם חיכיתם הרבה זמן?|Were you waiting long?|you תמיד עם were, גם לאדם אחד.`),
    pairs: FQ_PAIRS(`
I was reading a book.|הייתי באמצע ספר.|I read a book.|קראתי ספר. (וסיימתי)|אותו פועל, ושתי תמונות. הראשונה היא סרט שרץ, והשנייה היא סיכום של משהו שנגמר.
What were you doing?|מה עשית? (ברגע ההוא)|What did you do?|מה עשית? (ומה אחר כך?)|הראשונה מחפשת את הפעולה שהייתה באמצע. השנייה מחפשת תגובה או רשימה, למשל אחרי תקלה: מה עשית כדי לפתור?
She was leaving.|היא בדיוק יצאה. (הייתה בדרך החוצה)|She left.|היא יצאה. (וכבר לא פה)|עם ing עוד אפשר היה לעצור אותה בדלת. בעבר פשוט היא כבר הלכה.
I'm working.|אני עובד. (עכשיו)|I was working.|עבדתי. (באותו רגע)|אותו מבנה בדיוק. רק am התחלפה ב־was, וכל הסצנה עברה לאתמול.`),
    examples: FQ_EX(`
I was sleeping.|ישנתי. (הייתי באמצע)|home
It was raining.|ירד גשם.|daily
They were waiting for us.|הם חיכו לנו.|travel
What were you doing at eight?|מה עשית בשמונה?|friends|שואלים על רגע אחד, שמונה בדיוק, ולכן were ועוד ing ולא did.
I wasn't listening, sorry.|לא הקשבתי, סליחה.|learn
She was driving home.|היא נהגה הביתה. (הייתה בדרך)|daily
We were watching a movie last night.|ראינו סרט אתמול בלילה. (היינו באמצע)|fun
Were you sleeping?|ישנת?|home
He wasn't feeling well yesterday.|הוא לא הרגיש טוב אתמול.|feel
The kids were playing in the yard.|הילדים שיחקו בחצר.|home
I was cooking dinner at seven.|בשבע הייתי באמצע הכנת ארוחת ערב.|food
Who were you talking to?|עם מי דיברת?|friends|אומרים talk to someone, ולכן to נשארת בסוף השאלה.
It was snowing in New York.|ירד שלג בניו יורק.|travel
My computer was making a strange noise.|המחשב שלי השמיע רעש מוזר.|tech
We were just talking about you.|בדיוק דיברנו עליך.|friends
I was looking for my glasses all morning.|חיפשתי את המשקפיים שלי כל הבוקר.|daily
They weren't working on Friday.|הם לא עבדו ביום שישי.|work
Was she crying?|היא בכתה?|feel
I was studying for a test last week.|למדתי למבחן בשבוע שעבר.|learn
He was wearing a blue shirt.|הוא לבש חולצה כחולה.|daily|״לבש״ כאן הוא מצב שנמשך כל אותו זמן, ולכן was wearing. wore מתאים להרגל או לאירוע שלם.
Were they arguing again?|הם שוב התווכחו?|home
The baby was sleeping, so we turned off the music.|התינוק ישן, אז כיבינו את המוזיקה.|home
I was waiting in line for an hour.|חיכיתי בתור שעה.|daily
At midnight we were still working.|בחצות עוד עבדנו.|work
+The team was testing a new version all week.|הצוות בדק גרסה חדשה כל השבוע.|tech
+I was explaining the rules, but nobody was paying attention.|הסברתי את הכללים, אבל אף אחד לא הקשיב.|learn
+She was negotiating with two suppliers at the same time.|היא ניהלה משא ומתן עם שני ספקים באותו זמן.|work
+We weren't expecting twenty visitors.|לא ציפינו לעשרים מבקרים.|travel
+She was preparing for the interview all week.|היא התכוננה לריאיון כל השבוע.|work
+The server wasn't responding the whole morning.|השרת לא הגיב כל הבוקר.|tech
+He was recovering from an injury last summer.|הוא החלים מפציעה בקיץ שעבר.|feel
+Customers were complaining about the delay.|לקוחות התלוננו על העיכוב.|work`)
  },
  {
    id: "whn",
    name: "כשזה קרה: when, while, during",
    tag: "I was cooking when the phone rang. / while I was… / during dinner",
    goal: "לחבר פעולה ארוכה ואירוע קצר במשפט אחד.",
    train: [["I was cooking","ing","הרקע"],["when","adv","המחבר"],["the phone rang","v2","האירוע"]],
    hint: ["אירוע קצר אחרי המחבר? when, ועבר פשוט","פעולה ארוכה אחרי המחבר? while, ו־was ועוד ing","אחרי המחבר בא שם של דבר, בלי פועל? during dinner"],
    dis: ["while","during","when","then"],
    altl: "המחבר",
    alt: {
      when: [["during","during באה לפני שם של דבר: during dinner. כאן בא משפט שלם, ולכן when."],["at when","when כבר כוללת את ה״ב״ של ״ברגע ש…״. לא מוסיפים לפניה at."]],
      while: [["during","during באה לפני שם של דבר: during dinner. כאן בא משפט עם מי ועם פועל, ולכן while."],["while that","ה״ש״ של ״בזמן ש…״ כבר נמצאת בתוך while. לא מוסיפים that."]],
      during: [["while","while צריכה אחריה משפט, עם מי ועם פועל. כאן יש רק שם של דבר, ולכן during."],["when","when צריכה אחריה משפט. לפני שם של דבר אומרים during."]],
      "was cooking": [["was cook","אחרי was הפועל מקבל ing: was cooking."],["am cooking","am אומרת שזה קורה עכשיו. הסיפור בעבר, ולכן was."]]
    },
    altn: {when:"״כש…״. אחריה בדרך כלל האירוע הקצר, בעבר פשוט.", while:"״בזמן ש…״. אחריה הפעולה הארוכה, עם was או were ועוד ing.", during:"״במהלך״, לפני שם של דבר ובלי פועל.", "was cooking":"הרקע: הפעולה הארוכה, שהייתה באמצע."},
    chunks: FQ_ROWS("e h n", `
when the phone rang|כשהטלפון צלצל|האירוע הקצר בעבר פשוט: rang, ולא was ringing.
while I was waiting|בזמן שחיכיתי|אחרי while באה הפעולה הארוכה, עם was ועוד ing.
during the meeting|במהלך הישיבה|during באה לפני שם של דבר, ולא לפני משפט.
when suddenly…|כשפתאום…|מחבר אהוב בסיפורים: I was walking home when suddenly it started to rain.
in the middle of|באמצע|בא לפני שם של דבר: in the middle of the night.
when I was a child|כשהייתי ילד|תקופה שלמה בחיים. אין כאן ing, כי was לבדה מספיקה.
at the same time|באותו זמן|מתאים כששתי פעולות נמשכות במקביל.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בכל סיפור קטן יש רקע ויש אירוע. הרקע הוא הפעולה הארוכה, והאירוע חותך אותה באמצע: I was cooking when the phone rang (הייתי באמצע הבישול כשהטלפון צלצל).",
        "הרקע מקבל was או were ועוד ing. האירוע מקבל עבר פשוט. שתי הצורות ביחד מציירות לשומע מה היה קודם ומה קטע אותו."]},
      {h:"איך בונים את זה", p:[
        "§רקע + when + אירוע → I was driving when it happened.",
        "§while + רקע + אירוע → While I was driving, it started to rain.",
        "אפשר להפוך את הסדר. אם המחבר פותח את המשפט, שמים פסיק באמצע: When the phone rang, I was cooking (כשהטלפון צלצל, הייתי באמצע הבישול)."]},
      {h:"when או while?", p:[
        "when מצביעה על נקודה, ולכן אחריה בא בדרך כלל האירוע הקצר: when the phone rang, when he arrived. while מצביעה על קטע זמן, ולכן אחריה באה הפעולה הארוכה: while I was sleeping.",
        "when גמישה יותר, ואפשר לשים אותה גם לפני הרקע: when I was driving. while לא גמישה. while the phone rang נשמע כאילו הצלצול נמשך שעה."]},
      {h:"during: לפני שם של דבר", p:[
        "אחרי while בא משפט, עם מי ועם פועל. אחרי during בא רק שם של דבר: while we were eating (בזמן שאכלנו), during dinner (במהלך ארוחת הערב). שתיהן אומרות אותו דבר בדרך אחרת.",
        "during גם לא מודדת כמה זמן. ״במשך שעתיים״ הוא for two hours, ו״במהלך הסרט״ הוא during the movie."]},
      {h:"שני אירועים, או שתי פעולות ארוכות", p:[
        "כשדבר אחד קרה אחרי השני, שניהם בעבר פשוט: When he arrived, we ate (כשהוא הגיע, אכלנו). כלומר קודם הוא הגיע. When he arrived, we were eating אומר שהתחלנו בלעדיו.",
        "כששתי פעולות נמשכו במקביל, שתיהן עם ing: While I was cooking, she was working (בזמן שבישלתי, היא עבדה)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״כש״ מתחברת לכל משפט, ושני הפעלים באותה צורה: ״כשבישלתי, הטלפון צלצל״. באנגלית צריך להחליט לכל פועל בנפרד: רקע או אירוע?",
        "״במהלך״, ״בזמן ש…״ ו״במשך״ קרובות בעברית. באנגלית הן שלוש מילים שלא מתחלפות: during, while ו־for."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I cooked when the phone rang: נשמע כאילו התחלת לבשל בגלל הצלצול. אם הבישול התחיל קודם, אומרים I was cooking.",
        "during I was sleeping: השומע מחכה לשם של דבר, ומקבל משפט. אומרים while I was sleeping, או during the night."]}
    ],
    bridges: FQ_ROWS("h e n", `
ישנתי כשהתקשרת|I was sleeping when you called.|השינה היא הרקע, ולכן ing. השיחה היא האירוע, ולכן עבר פשוט.
בזמן שחיכיתי, קראתי מיילים|While I was waiting, I read my emails.|while פותחת את הרקע, ואחריו פסיק.
במהלך הפגישה|during the meeting|אין כאן פועל, רק שם של דבר, ולכן during.
כשהיא נכנסה, כולם צחקו (הם כבר צחקו)|When she walked in, everybody was laughing.|הצחוק התחיל לפניה. everybody laughed היה אומר שצחקו בגללה.
כשהייתי ילד, גרנו בחיפה|When I was a child, we lived in Haifa.|תקופה בחיים. was היא הפועל היחיד, ואין צורך ב־ing.
נהגתי כשפתאום ירד גשם|I was driving when suddenly it started to rain.|suddenly מדגישה שהאירוע חתך את הרקע.`),
    pairs: FQ_PAIRS(`
When he arrived, we were eating.|כשהוא הגיע, היינו באמצע הארוחה.|When he arrived, we ate.|כשהוא הגיע, אכלנו.|בראשון התחלנו בלעדיו. בשני חיכינו לו, ורק אז אכלנו. ing היא כל ההבדל.
while I was sleeping|בזמן שישנתי|during the night|במהלך הלילה|while צריכה אחריה משפט עם פועל. during צריכה שם של דבר.
I was reading when he called.|קראתי כשהוא התקשר.|I was reading while he was cooking.|קראתי בזמן שהוא בישל.|אחרי when יש אירוע קצר שקטע אותי. אחרי while יש פעולה שנמשכה במקביל לשלי.
during the lesson|במהלך השיעור|for an hour|במשך שעה|during אומרת מתי זה קרה. for אומרת כמה זמן זה נמשך.`),
    examples: FQ_EX(`
I was sleeping {when} you called.|ישנתי כשהתקשרת.|home
She fell {while} she was running.|היא נפלה בזמן שהיא רצה.|fun
My phone rang {during} the meeting.|הטלפון שלי צלצל במהלך הישיבה.|work|אחרי during בא רק שם של דבר, the meeting. משפט עם פועל היה בא אחרי while.
I {was cooking} when the power went out.|בישלתי כשהייתה הפסקת חשמל.|home
We met {when} we were students.|הכרנו כשהיינו סטודנטים.|friends|כאן when פותחת תקופה בחיים, עם were לבדה. אין צורך ב־ing.
It started to rain {while} we were walking.|התחיל לרדת גשם בזמן שהלכנו.|travel
He fell asleep {during} the movie.|הוא נרדם במהלך הסרט.|fun
The kids were fighting {when} I came home.|הילדים רבו כשהגעתי הביתה.|home
I found this photo {while} I was cleaning.|מצאתי את התמונה הזאת בזמן שניקיתי.|home
{When} she walked in, everyone was laughing.|כשהיא נכנסה, כולם צחקו. (כבר לפני כן)|friends
I was living in London {when} I met my wife.|גרתי בלונדון כשהכרתי את אשתי.|friends
Please don't talk {during} the test.|בבקשה לא לדבר במהלך המבחן.|learn
{While} I was waiting, I answered some emails.|בזמן שחיכיתי, עניתי על כמה מיילים.|work
I was driving {when} I heard the news.|נהגתי כששמעתי את החדשות.|daily
She broke her leg {while} she was skiing.|היא שברה את הרגל בזמן שעשתה סקי.|travel
We slept {during} the flight.|ישנו במהלך הטיסה.|travel
I was having lunch {when} the doctor called.|אכלתי צהריים כשהרופא התקשר.|food
{While} he was talking, I was taking notes.|בזמן שהוא דיבר, רשמתי הערות.|learn|שתי הפעולות נמשכו במקביל, ולכן ing בשני החלקים.
The app crashed {while} I was saving the file.|האפליקציה קרסה בזמן ששמרתי את הקובץ.|tech
I was feeling sad {when} your message arrived.|הייתי עצוב כשההודעה שלך הגיעה.|feel
A lot of shops close {during} the holidays.|הרבה חנויות נסגרות במהלך החגים.|daily
Someone knocked {while} I was taking a shower.|מישהו דפק בדלת בזמן שהתקלחתי.|home
What were you doing {when} it happened?|מה עשית כשזה קרה?|daily
I learned Spanish {while} I was traveling.|למדתי ספרדית בזמן שטיילתי.|travel
+We were reviewing the budget {when} the client canceled.|עברנו על התקציב כשהלקוח ביטל.|work
+The connection failed {while} the system was sending the data.|החיבור נפל בזמן שהמערכת שלחה את הנתונים.|tech
+Several employees resigned {during} the merger.|כמה עובדים התפטרו במהלך המיזוג.|work
+I noticed the mistake {while} I was preparing the presentation.|שמתי לב לטעות בזמן שהכנתי את המצגת.|work
+She was raising three kids {when} she started her business.|היא גידלה שלושה ילדים כשפתחה את העסק שלה.|work
+Nobody was paying attention {when} the alarm went off.|אף אחד לא שם לב כשהאזעקה הופעלה.|work
+The teacher stopped {while} the students were arguing.|המורה עצרה בזמן שהתלמידים התווכחו.|learn
+Prices went up sharply {during} the crisis.|המחירים עלו בחדות במהלך המשבר.|work`)
  }
  ],
  traps: FQ_ASK("trap", {psc: `
ישנתי. (כשהתקשרת)|I was sleeping.|I was sleep.|I sleeping.|״הייתי באמצע״ צריך שני חלקים: was ועוד ing. I was sleep חסר ing, ו־I sleeping חסר was. כל אחד מהם הוא חצי מבנה, ורק ביחד הם אומרים שהפעולה נמשכה.
מה עשית בשמונה? (בדיוק באותו רגע)|What were you doing at eight?|What did you doing at eight?|What was you doing at eight?|שואלים על רגע אחד, ולכן were ועוד ing. did לא מתחבר ל־ing, אלא לפועל כמו במילון: What did you do? ועם you אומרים תמיד were, גם כשמדברים אל אדם אחד.
הם לא חיכו לנו. (כשהגענו)|They weren't waiting for us.|They didn't waiting for us.|They wasn't waiting for us.|השלילה של was ו־were נעשית עם not, בלי did. didn't היה דורש פועל נקי: They didn't wait. ו־they הם כמה, ולכן weren't ולא wasn't.
ידעתי את התשובה.|I knew the answer.|I was knowing the answer.|I was know the answer.|know הוא פועל של מצב, ולכן אין לו ing גם בעבר. ״ידעתי״ הוא תמיד I knew. כך גם I wanted, I needed ו־I liked. ing מתאים לפעולות שאפשר לראות באמצע, כמו read או cook.
קראתי אתמול ספר שלם.|I read a whole book yesterday.|I was reading a whole book yesterday.|I was read a whole book yesterday.|״ספר שלם״ אומר שהפעולה נגמרה, ולכן עבר פשוט. was reading אומר שהייתי באמצע, וזה לא מסתדר עם ״שלם״. read בעבר נכתבת כמו בהווה, אבל נשמעת red.`, whn: `
בישלתי כשהטלפון צלצל. (התחלתי קודם)|I was cooking when the phone rang.|I was cooking when the phone was ring.|I was cook when the phone rang.|הבישול הוא הרקע, ולכן was cooking. הצלצול הוא האירוע שקטע אותו, ולכן עבר פשוט: rang. was ring ו־was cook הם חצי מבנה: אחרי was חייב לבוא ing.
היא נרדמה במהלך הסרט.|She fell asleep during the movie.|She fell asleep while the movie.|She fell asleep in the during of the movie.|אחרי המחבר יש רק שם של דבר, the movie, ולכן during. while צריכה אחריה משפט: while she was watching the movie. ״במהלך״ היא מילה אחת, during, בלי in ובלי of.
נפלתי בזמן שרצתי.|I fell while I was running.|I fell during I was running.|I fell while running was.|אחרי ״בזמן ש…״ בא משפט עם מי ועם פועל, ולכן while. during באה רק לפני שם של דבר, למשל during the race. הסדר בתוך המשפט נשאר רגיל: I was running.
כשהוא הגיע, כבר אכלנו. (היינו באמצע)|When he arrived, we were eating.|When he arrived, we ate already.|When he was arrive, we were eating.|״היינו באמצע״ הוא were eating. When he arrived, we ate אומר שהתחלנו לאכול רק אחרי שהוא הגיע. ההגעה היא אירוע קצר, ולכן arrived בעבר פשוט, בלי was.
בזמן שהוא דיבר, רשמתי הערות.|While he was talking, I was taking notes.|While he was talking, I was take notes.|During he was talking, I was taking notes.|שתי פעולות נמשכו במקביל, ולכן ing בשתיהן. was take חסר ing. during לא יכולה לבוא לפני משפט, רק לפני שם של דבר: during his talk.`}),
  choose: FQ_ASK("choose", {psc: `
At ten last night I ___ TV.|was watching|watch|was watch|התשובה: was watching. ten last night הוא רגע אחד אתמול, והצפייה הייתה באמצע. watch הוא הווה, ו־was watch חסר ing אחרי was.
___ they playing outside?|Were|Was|Did|התשובה: Were. they הם כמה, ולכן Were. Was מתאימה לאחד, ו־Did דורשת פועל נקי: Did they play?
Sorry, I ___ listening. Can you repeat that?|wasn't|didn't|weren't|התשובה: wasn't. אחרי המקום הריק בא listening עם ing, ולכן צורה של be. didn't דורשת listen, ו־weren't לא מתאימה ל־I.
What was she ___?|wearing|wear|wore|התשובה: wearing. אחרי was ובתוך שאלה על רגע מסוים בא ing. wear מתאים אחרי did, ו־wore הוא עבר שבא בלי was.
It ___ when we left the house.|was raining|rained already|is raining|התשובה: was raining. הגשם נמשך ברגע שיצאנו. is raining הוא עכשיו, ו־rained already לא מצייר רקע אלא דבר שנגמר.
I ___ the truth all the time.|knew|was knowing|was know|התשובה: knew. know הוא פועל של מצב, ולכן הוא לא מקבל ing גם כשהמצב נמשך הרבה זמן. was know חסר ing, והוא לא קיים בכלל.
They ___ waiting at the wrong station.|were|was|did|התשובה: were. אחרי המקום הריק בא waiting, ולכן צריך צורה של be, ועם they היא were. was מתאימה לאחד, ו־did דורשת פועל נקי.`, whn: `
I hurt my back ___ I was moving the sofa.|while|during|while that|התשובה: while. אחריה משפט שלם עם פעולה ארוכה. during באה לפני שם של דבר, למשל during lunch. ה״ש״ של ״בזמן ש…״ כבר בתוך while, בלי that.
Nobody spoke ___ dinner.|during|while|when|התשובה: during. dinner הוא שם של דבר, בלי פועל. while ו־when היו צריכות משפט: while we were eating dinner.
We were leaving when the phone ___.|rang|was ring|rings|התשובה: rang. הצלצול הוא האירוע הקצר שקטע אותנו, ולכן עבר פשוט. rings הוא הווה, והסיפור בעבר. was ring חסר ing, והוא לא קיים.
I ___ a shower when the water stopped.|was taking|am taking|was take|התשובה: was taking. המקלחת היא הרקע, והיא הייתה באמצע כשהמים נפסקו. am taking הוא עכשיו, והסיפור בעבר. was take חסר ing.
When she ___ the door, the cat ran out.|opened|opens|open|התשובה: opened. שני אירועים קצרים בעבר, אחד אחרי השני, ולכן שניהם בעבר פשוט: opened, ran out. opens ו־open הם הווה, והם לא מתאימים ל־ran.
It happened ___ the night.|during|while|when|התשובה: during. the night הוא שם של דבר, ולכן during. while ו־when היו צריכות פועל אחריהן: while everybody was sleeping.
___ he was talking, I was writing everything down.|While|During|While that|התשובה: While. שתי הפעולות נמשכו במקביל, ואחרי המקום הריק בא משפט עם פועל. During באה לפני שם של דבר, ו־that לא באה אחרי while.`}),
  meaning: FQ_ASK("meaning", {psc: `
I was just leaving.|בדיוק יצאתי (הייתי בדרך החוצה)|כבר יצאתי מזמן|אני יוצא עכשיו|was ועוד ing: היציאה הייתה באמצע באותו רגע, ו־just מוסיפה ״בדיוק״. ״כבר יצאתי״ הוא I already left, ו״אני יוצא עכשיו״ הוא I'm leaving.
What were you thinking?|מה חשבת לעצמך?|מה אתה חושב?|מה תחשוב?|זו שאלה על רגע בעבר, ולעתים קרובות תלונה: איך עשית דבר כזה? ״מה אתה חושב?״ הוא What do you think?
I was hoping you could help.|קיוויתי שתוכל לעזור|אני מקווה שעזרת|קיוויתי שעזרת לי כבר|זו דרך מנומסת לבקש: was hoping מרכך, כאילו הבקשה כבר מאחורינו. you could help עוד לא קרה, ולכן זה לא ״שעזרת״.`, whn: `
When I got home, they were eating.|כשהגעתי הביתה, הם היו באמצע הארוחה|הגעתי הביתה ואז הם התחילו לאכול|הם אכלו ואז הגעתי הביתה|were eating מראה שהארוחה כבר נמשכה כשנכנסתי. ״ואז התחילו לאכול״ הוא When I got home, they ate. ״הם אכלו ואז״ הוא They ate, and then I got home.
He called while I was out.|הוא התקשר כשלא הייתי בבית|הוא התקשר ואז יצאתי|הוא התקשר אליי החוצה|be out פירושו לא להיות בבית. while פותחת את הזמן שבו לא הייתי שם. ״ואז יצאתי״ הוא He called, and then I went out.
during my childhood|בתקופת הילדות שלי|מאז הילדות שלי|למשך הילדות שלי בלבד|during ואחריה שם של תקופה: משהו קרה בתוכה. ״מאז״ הוא since my childhood, והוא מגיע עד היום.`}),
  scene: {
    who: "Maya · your neighbor",
    intro: "השכנה מאיה דפקה בדלת אתמול, ולא פתחת. ענה לה במשפטים, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: was ועוד ing למה שהיה באמצע, ועבר פשוט לאירוע הקצר.",
    q: [
      {e:"Hi! I knocked on your door last night. Were you home?", h:"ענה שכן, אבל התקלחת.", m:"Yes, but I was taking a shower."},
      {e:"I knocked again at nine.", h:"ענה שבתשע השכבת את הבת לישון.", m:"At nine I was putting my daughter to bed."},
      {e:"There was a lot of noise from your place.", h:"התנצל, והסבר שהכלב נבח כי ירד גשם.", m:"I'm sorry. The dog was barking because it was raining."},
      {e:"And what happened to your window?", h:"ספר שהוא נשבר בזמן שניקית אותו.", m:"It broke while I was cleaning it."},
      {e:"Oh no! Was anyone hurt?", h:"ענה שלא, כולם ישנו כשזה קרה.", m:"No, everyone was sleeping when it happened."},
      {e:"Good. I only wanted to invite you to dinner.", h:"הודה לה, ואמור שבדיוק דיברתם עליה במהלך ארוחת הערב.", m:"Thank you! We were just talking about you during dinner."}
    ]
  }
});
