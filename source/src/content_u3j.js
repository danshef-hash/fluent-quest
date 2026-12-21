/* World 3, a bridge to world 4: the past behind the past. "If I had known", "should have" and reported speech all stand on it. */
window.UNITS.push({
  id: "u3j", world: 3, order: 11, bridge: 1,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "לפני שזה קרה",
  story: "אתה מספר למנהלת למה איחרת: כשהגעת לתחנה, הרכבת כבר נסעה. שכחת את הארנק. חיכית שעה. הסיפור כולו בעבר, אבל חלק מהדברים קרו עוד קודם. באנגלית יש דרך לסמן את ה״עוד קודם״, והיא had.",
  goals: [
    "לומר מה כבר קרה לפני רגע בעבר: The train had left.",
    "להסביר סיבה מוקדמת: I was tired because I hadn't slept.",
    "לומר כמה זמן משהו כבר נמשך אז: We had been waiting for an hour.",
    "לדעת מתי לא צריך had בכלל"
  ],
  coach: "World 3 (B1+) bridge unit: past perfect (had + third form) for what was already finished before another past moment, with already / just / never before, by the time, when, because, and its negative and question; when the past simple is enough (before / after make the order clear, or events told in order); past perfect continuous (had been + verb-ing) for how long something had been going on before a past moment, or the visible result (his eyes were red, he had been crying); the contrast with have/has (connected to now). Typical Hebrew-speaker errors: 'When I arrived the train already left', 'I was tired because I didn't sleep' where the earlier time matters, 'I had went', using had for every past event, 'I was waiting for an hour when the bus came' for had been waiting, 'has been waiting' in a past story. This prepares if I had known and should have.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "hdd",
    name: "עוד קודם: had left",
    tag: "The train had left. / I hadn't slept. / Had you met before?",
    goal: "לסמן שדבר אחד בעבר קרה לפני דבר אחר בעבר.",
    train: [["The train","subj","מי"],["had","be","עוד קודם"],["left","v3","הצורה השלישית"]],
    hint: ["הסיפור כבר בעבר, והדבר הזה קרה עוד לפניו? had והצורה השלישית","had זהה לכולם: I had, she had, they had","מספרים לפי הסדר? עבר פשוט מספיק"],
    dis: ["has","have","did","was"],
    altl: "עוד קודם",
    alt: (k, s) => { const PP = {left:"leave",eaten:"eat",forgotten:"forget",seen:"see",gone:"go",met:"meet",lost:"lose",slept:"sleep",broken:"break",done:"do",been:"be",written:"write",taken:"take",heard:"hear",sold:"sell",spent:"spend",made:"make",driven:"drive",flown:"fly",bought:"buy",told:"tell",read:"read",given:"give",become:"become",drunk:"drink",built:"build",stopped:"stop",planned:"plan",studied:"study",moved:"move",saved:"save",closed:"close",changed:"change",invited:"invite",used:"use",promised:"promise",deleted:"delete",practiced:"practice",ignored:"ignore",prepared:"prepare",invested:"invest",doubled:"double",underestimated:"underestimate"};
      const p = k.split(" "), v = p[p.length - 1], mid = p.slice(1, -1).join(" "), neg = p[0] === "hadn't", b = PP[v] || v.replace(/ed$/, ""), m = mid ? mid + " " : "", before = s.slice(0, s.indexOf(k)).trim().split(" ").slice(-2).join(" "),
        three = /\b(he|she|it|everyone|nobody|somebody|someone|dana|the \w+[^s]|my \w+[^s]|his \w+[^s]|her \w+[^s])$/i.test(before);
      const ING = {leave:"leaving",lose:"losing",sleep:"sleeping",write:"writing",see:"seeing",forget:"forgetting",break:"breaking",study:"studying",change:"changing",use:"using",double:"doubling",prepare:"preparing",invite:"inviting",ignore:"ignoring",delete:"deleting",practice:"practicing",underestimate:"underestimating",plan:"planning",drive:"driving",make:"making"};
      const past = /^(When|By the time) |\bwhen\b|before (that|the movie|the interview)|the night before|hadn't slept/.test(s);
      return [past ? [(three ? "has" : "have") + (neg ? "n't " : " ") + m + v, `have ו־has קשורות לעכשיו. כאן כל הסיפור בעבר, ולכן אומרים ${k}.`] : [p[0] + " " + m + (ING[b] || b + "ing"), `ing באה אחרי had been. ישר אחרי had באה הצורה השלישית: ${k}.`],
        b === v ? ["did " + m + v, `did לא מסמנת ״עוד קודם״, ואחריה הפועל בא כמו במילון. המילה כאן היא had: ${k}.`] : [p[0] + " " + m + b, `אחרי had באה הצורה השלישית של הפועל: ${k}.`]]; },
    altn: k => /^hadn't/.test(k) ? "עוד לא קרה עד אותו רגע בעבר. hadn't ואחריה הצורה השלישית." : "קרה לפני הרגע שבו הסיפור נמצא. had ואחריה הצורה השלישית.",
    chunks: FQ_ROWS("e h n", `
The train had left.|הרכבת כבר נסעה.|had שמה את היציאה לפני הרגע שהגעת. גם בלי already שומעים ״כבר״.
I had already eaten.|כבר אכלתי. (אז)|already באה בין had לבין הפועל, כמו עם have.
I'd never seen snow before.|אף פעם לא ראיתי שלג לפני כן.|never באה לפני הפועל, ו־before בסוף. I'd הוא כאן I had.
by the time we arrived|עד שהגענו|בחלק השני של המשפט בא אחריו כמעט תמיד had: By the time we arrived, they had left.
because I hadn't slept|כי לא ישנתי|הסיבה קרתה לפני התוצאה, ולכן had.
Had you met before?|הכרתם לפני כן?|שאלה על עבר שלפני העבר. had קופצת להתחלה.
I realized I had forgotten it.|הבנתי ששכחתי את זה.|קודם שכחת ורק אחר כך הבנת, ולכן had.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בתוך סיפור בעבר יש לפעמים דבר שקרה עוד קודם. בעברית מוסיפים ״כבר״ או ״לפני כן״, והפועל לא משתנה: ״כשהגעתי, הרכבת כבר נסעה״. באנגלית הפועל עצמו מסמן את זה: When I arrived, the train had left.",
        "דמיין ציר זמן. עכשיו, אתה מספר. לפני כן, הגעת לתחנה: arrived. ועוד לפני כן, הרכבת נסעה: had left. had תמיד מצביעה על הנקודה המוקדמת מבין השתיים."]},
      {h:"איך בונים את זה", p:[
        "§מי + had + הצורה השלישית → She had forgotten her phone.",
        "§מי + hadn't + הצורה השלישית → We hadn't met before.",
        "§Had + מי + הצורה השלישית? → Had you eaten?",
        "אין כאן has ואין הבדל בין אנשים: had מתאימה לכולם. ובקיצור: I'd, she'd, they'd."]},
      {h:"מתי צריך את זה", p:[
        "כשמסבירים סיבה: I was tired because I hadn't slept (הייתי עייף כי לא ישנתי). כשמגלים משהו: I realized I had left my bag on the bus (הבנתי שהשארתי את התיק באוטובוס).",
        "ועם by the time, שכמעט תמיד מביאה אחריה had: By the time I called, the shop had closed (עד שהתקשרתי, החנות כבר נסגרה)."]},
      {h:"מתי לא צריך", p:[
        "כשמספרים דברים לפי הסדר שבו הם קרו, עבר פשוט מספיק: I got up, ate breakfast and left (קמתי, אכלתי ארוחת בוקר ויצאתי). had נחוצה רק כשקופצים אחורה.",
        "גם after ו־before כבר אומרות מה היה קודם, ולכן אחריהן אפשר לוותר: After he left, I called her (אחרי שהוא יצא, התקשרתי אליה)."]},
      {h:"had או have", p:[
        "שתיהן מסתכלות אחורה, וההבדל הוא מאיפה מסתכלים. מעכשיו: I've lost my keys (איבדתי את המפתחות, והם עדיין אבודים). מרגע בעבר: I couldn't get in because I had lost my keys (לא יכולתי להיכנס כי איבדתי את המפתחות)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש עבר אחד. ״הרכבת נסעה״ נשמע אותו דבר אם זה קרה כשהגעת או שעה קודם, ורק ״כבר״ מבדילה. לכן יוצא When I arrived, the train already left, ודובר אנגלית מחכה לשמוע had.",
        "ויש מי שמגלה את had ומתחיל לשים אותה בכל מקום. היא תבלין: משפט אחד או שניים בסיפור, ולא כולם."]},
      {h:"מה דובר אנגלית שומע", p:[
        "When we arrived, she left: הגענו, ואז היא יצאה, אולי בגללנו. When we arrived, she had left: היא כבר לא הייתה שם. מילה אחת משנה את כל הסיפור."]}
    ],
    bridges: FQ_ROWS("h e n", `
כשהגעתי, הם כבר אכלו|When I arrived, they had already eaten.|״כבר״ בתוך סיפור בעבר הוא had already.
הייתי עייף כי לא ישנתי|I was tired because I hadn't slept.|הסיבה מוקדמת מהתוצאה, ולכן hadn't.
עד שהתקשרתי, זה נסגר|By the time I called, it had closed.|״עד ש…״ כזה הוא by the time, ולא until.
אף פעם לא טסתי לפני כן|I had never flown before.|״לפני כן״ בתוך סיפור: never עם had.
גיליתי שמכרו את הבית|I found out they had sold the house.|המכירה קרתה לפני הגילוי, ולכן היא עם had.
הם כבר הכירו|They had already met.|בעברית ״הכירו״ לא אומר מתי. had אומרת: לפני כן.`),
    pairs: FQ_PAIRS(`
When we arrived, she left.|הגענו, והיא יצאה.|When we arrived, she had left.|כשהגענו, היא כבר לא הייתה.|עבר פשוט: דבר אחרי דבר. had: היציאה קרתה לפני שהגענו, ולא פגשנו אותה.
I've never seen snow.|אף פעם לא ראיתי שלג. (עד היום)|I'd never seen snow before that day.|אף פעם לא ראיתי שלג לפני אותו יום.|הראשון נכון גם עכשיו. בשני הסיפור נמצא ביום אחד בעבר, שבו דווקא ראיתי.
=After he had left, I called.|אחרי שהוא יצא, התקשרתי.|After he left, I called.|אחרי שהוא יצא, התקשרתי.|שתיהן נכונות. after כבר אומרת מה קרה קודם, ולכן had היא בחירה. בדיבור רוב האנשים מוותרים עליה.
I didn't eat breakfast.|לא אכלתי ארוחת בוקר.|I was hungry because I hadn't eaten breakfast.|הייתי רעב כי לא אכלתי ארוחת בוקר.|לבדו, המשפט הוא עבר פשוט. כשהוא הסיבה למשהו אחר בעבר, הוא קודם לו, ולכן hadn't.`),
    examples: FQ_EX(`
When I arrived, the train {had left}.|כשהגעתי, הרכבת כבר נסעה.|travel
I was tired because I {hadn't slept}.|הייתי עייף כי לא ישנתי.|feel
She {had forgotten} her keys, so she called me.|היא שכחה את המפתחות, אז היא התקשרה אליי.|home
They {had already eaten} when we got home.|הם כבר אכלו כשחזרנו הביתה.|food
I {had never seen} snow before that trip.|אף פעם לא ראיתי שלג לפני הטיול ההוא.|travel
By the time I called, the shop {had closed}.|עד שהתקשרתי, החנות כבר נסגרה.|daily
He was sad because his team {had lost}.|הוא היה עצוב כי הקבוצה שלו הפסידה.|fun
We {had met} once before the interview.|נפגשנו פעם אחת לפני הריאיון.|work
I realized I {had left} my bag on the bus.|הבנתי שהשארתי את התיק באוטובוס.|travel
The room was clean because someone {had cleaned} it.|החדר היה נקי כי מישהו ניקה אותו.|home
I knew the answer because I {had read} the book.|ידעתי את התשובה כי קראתי את הספר.|learn|read נכתבת אותו דבר בכל הצורות. כאן קוראים אותה red.
She was angry because he {hadn't called}.|היא כעסה כי הוא לא התקשר.|feel
The phone didn't work because I {had broken} it.|הטלפון לא עבד כי שברתי אותו.|tech
We couldn't get in because the guests {had locked} the door.|לא יכולנו להיכנס כי האורחים נעלו את הדלת.|home
He {had just finished} lunch when the boss called.|הוא בדיוק סיים ארוחת צהריים כשהבוס התקשר.|work|just בין had לפועל: ממש לפני רגע, אז.
I {had studied} a lot, so the test was easy.|למדתי הרבה, אז המבחן היה קל.|learn
The kids {had gone} to bed before the movie started.|הילדים הלכו לישון לפני שהסרט התחיל.|home
I didn't recognize her because she {had changed} so much.|לא זיהיתי אותה כי היא כל כך השתנתה.|friends
The soup was cold because we {had waited} too long.|המרק היה קר כי חיכינו יותר מדי.|food
He thanked me because I {had helped} him.|הוא הודה לי כי עזרתי לו.|friends
The file was gone because I {had deleted} it.|הקובץ נעלם כי מחקתי אותו.|tech
We {hadn't planned} to stay, but the party was fun.|לא תכננו להישאר, אבל המסיבה הייתה כיפית.|fun
I was nervous because I {had never flown} before.|הייתי לחוץ כי אף פעם לא טסתי לפני כן.|travel
When I woke up, my wife {had already left} for work.|כשהתעוררתי, אשתי כבר יצאה לעבודה.|daily
+The client was upset because we {had ignored} her emails.|הלקוחה הייתה נסערת כי התעלמנו מהמיילים שלה.|work
+By the end of the year, sales {had doubled}.|עד סוף השנה המכירות הוכפלו.|work
+The team {had prepared} three options before the meeting.|הצוות הכין שלוש אפשרויות לפני הישיבה.|work
+I discovered that someone {had used} my password.|גיליתי שמישהו השתמש בסיסמה שלי.|tech
+She regretted the email she {had written} the night before.|היא התחרטה על המייל שכתבה בלילה הקודם.|feel
+They cancelled the project although they {had invested} millions.|הם ביטלו את הפרויקט אף על פי שהשקיעו מיליונים.|work
+The students succeeded because they {had practiced} every day.|התלמידים הצליחו כי הם התאמנו כל יום.|learn
+I {had underestimated} how difficult the first year would be.|לא הערכתי נכון כמה קשה תהיה השנה הראשונה.|learn`)
  },
  {
    id: "hbn",
    name: "כמה זמן זה נמשך אז: had been waiting",
    tag: "We had been waiting for an hour. / He'd been crying.",
    goal: "לומר כמה זמן משהו כבר נמשך עד רגע בעבר, או מה השאיר סימן.",
    train: [["We","subj","מי"],["had been","be","נמשך עד אז"],["waiting","ing","הפועל, בתהליך"]],
    hint: ["כמה זמן זה נמשך עד הרגע ההוא? had been ואז ing","have been: עד עכשיו. had been: עד אז","עם know, have ו־be אין ing: had known"],
    dis: ["was","have","has","waited"],
    altl: "נמשך עד אז",
    alt: (k, s) => { const ms = {driving:"drive",living:"live",arguing:"argue",using:"use",taking:"take",losing:"lose",preparing:"prepare",running:"run",practicing:"practice",dancing:"dance",saving:"save",planning:"plan",swimming:"swim",exercising:"exercise",managing:"manage",coming:"come",making:"make",sitting:"sit",ignoring:"ignore"}, v = k.split(" ").pop(), b = ms[v] || v.replace(/ing$/, ""), neg = /^hadn't/.test(k), before = s.slice(0, s.indexOf(k)).trim().split(" ").slice(-2).join(" "),
        three = /\b(he|she|it|everyone|nobody|somebody|someone|dana|the \w+[^s]|my \w+[^s]|his \w+[^s]|her \w+[^s])$/i.test(before) && !/\bpeople$/.test(before);
      const past = /\bwhen\b|before (the war|she|it|I) /.test(s), one = three || /\bI$/.test(before);
      return [past ? [(three ? "has" : "have") + (neg ? "n't" : "") + " been " + v, `have ו־has מודדות עד עכשיו. הסיפור כאן בעבר, ולכן ${k}.`] : [(one ? "was" : "were") + (neg ? "n't" : "") + " been " + v, `was been לא קיים. לפני been באה had כשהסיפור בעבר: ${k}.`], [(neg ? "hadn't" : "had") + " been " + b, `אחרי been הפועל מקבל ing: ${k}.`]]; },
    altn: () => "נמשך עד הרגע ההוא בעבר: had been, ואז הפועל עם ing.",
    chunks: FQ_ROWS("e h n", `
We had been waiting for an hour.|חיכינו כבר שעה.|בעברית מספיקה ״כבר״. באנגלית had been סופרת את הזמן עד אותו רגע.
How long had you been waiting?|כמה זמן חיכית? (עד אז)|השאלה הקבועה בתוך סיפור. על עכשיו שואלים How long have you been waiting?
He had been crying.|הוא בכה. (ראו עליו)|הבכי נגמר, והסימן נשאר: עיניים אדומות.
I'd been thinking about it for weeks.|חשבתי על זה שבועות.|I'd הוא I had. פתיחה טובה לסיפור על החלטה.
It had been raining.|ירד גשם. (לפני כן)|הרצפה עדיין רטובה, אבל הגשם כבר פסק.
since morning / for years|מהבוקר / במשך שנים|אותן מילים של משך כמו בתחילת העולם הזה, since ו־for.
I hadn't been sleeping well.|לא ישנתי טוב. (באותה תקופה)|תקופה שהסתיימה או שהסבירה משהו אחר.`),
    sections: [
      {h:"מה זה אומר", p:[
        "האוטובוס הגיע, ועד אז חיכית שעה. בעברית: ״חיכיתי כבר שעה כשהאוטובוס הגיע״. באנגלית: I had been waiting for an hour when the bus came. had been ועוד ing סופרות את הזמן מההתחלה ועד הרגע ההוא.",
        "זו אותה צורה שלמדת בתחילת העולם הזה, I have been waiting (אני מחכה כבר), רק שהשעון נעצר ברגע בעבר ולא עכשיו."]},
      {h:"איך בונים את זה", p:[
        "§מי + had been + verb-ing + for / since → She had been working there for years.",
        "§מי + hadn't been + verb-ing → I hadn't been feeling well.",
        "had been לא משתנה לפי מי שלפניה: I had been, she had been, they had been. רק הפועל שאחריה מתחלף."]},
      {h:"שימוש שני: משהו שהשאיר סימן", p:[
        "אפשר להשתמש בה גם בלי לומר כמה זמן, כשרואים את התוצאה: His hands were dirty. He had been fixing the car (הידיים שלו היו מלוכלכות. הוא תיקן את המכונית). The streets were wet because it had been raining (הרחובות היו רטובים כי ירד גשם)."]},
      {h:"בהשוואה למבנים קרובים", p:[
        "I was waiting when the bus came: הייתי באמצע. I had been waiting for an hour when the bus came: באמצע, וגם כמה זמן. כשיש for או since, צריך את had been.",
        "had been waiting מדברת על התהליך, ו־had waited על דבר שהושלם: I had waited long enough (חיכיתי מספיק)."]},
      {h:"פעלים בלי ing", p:[
        "כמו בהווה, יש פעלים שלא מקבלים ing: know, have, be, like. אומרים We had known each other for years (הכרנו כבר שנים), ולא had been knowing."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״חיכינו שעה״ הוא עבר רגיל בעברית, ולכן יוצא We waited an hour when the bus came. השומע לא יודע אם חיכיתם לפני או אחרי.",
        "ומי שזוכר את have been משתמש בה גם בסיפור: We have been waiting when the bus came. אבל have קשורה לעכשיו, והאוטובוס כבר בא."]},
      {h:"מה דובר אנגלית שומע", p:[
        "He was red. He had been running: הסבר מלא, הוא רץ עד לפני רגע. He was red. He ran: השומע יבין שהוא הסמיק וברח. ing עם had been קושרת סיבה לתוצאה."]}
    ],
    bridges: FQ_ROWS("h e n", `
חיכינו כבר שעה כשהם הגיעו|We had been waiting for an hour when they came.|״כבר שעה״ בתוך סיפור: had been ו־for.
הוא עבד שם עשר שנים לפני שעזב|He had been working there for ten years before he left.|עשר השנים נספרות עד הרגע שבו הוא עזב.
העיניים שלה היו אדומות כי היא בכתה|Her eyes were red because she had been crying.|הבכי כבר נגמר, והסימן שלו נשאר.
לא ישנתי טוב באותה תקופה|I hadn't been sleeping well.|מדברים על תקופה שלמה, ולא על לילה אחד.
כמה זמן גרתם שם?|How long had you been living there?|השאלה על משך, עד רגע שכבר הוזכר.
הכרנו כבר שנים|We had known each other for years.|know לא מקבלת ing, ולכן had known.`),
    pairs: FQ_PAIRS(`
I've been waiting for an hour.|אני מחכה כבר שעה. (ועדיין)|I had been waiting for an hour.|חיכיתי כבר שעה. (עד אז)|השעון של have עוד רץ. השעון של had נעצר ברגע בסיפור.
I was cooking when you called.|בישלתי כשהתקשרת.|I had been cooking for hours when you called.|בישלתי כבר שעות כשהתקשרת.|הראשון אומר רק שהייתי באמצע. השני מוסיף כמה זמן, ולכן had been.
He had been painting the room.|הוא צבע את החדר. (ראו עליו)|He had painted the room.|הוא סיים לצבוע את החדר.|ing מדברת על הפעולה עצמה, ואולי היא לא הושלמה. בלי ing מדברים על התוצאה: החדר צבוע.
It was raining.|ירד גשם. (באותו רגע)|It had been raining.|ירד גשם. (לפני כן)|בראשון צריך מטרייה, כי הגשם עוד יורד. בשני הוא כבר פסק, ורק הכביש רטוב.`),
    examples: FQ_EX(`
We {had been waiting} for an hour when the bus came.|חיכינו כבר שעה כשהאוטובוס הגיע.|travel
He was tired because he {had been working} all day.|הוא היה עייף כי הוא עבד כל היום.|work
Her eyes were red because she {had been crying}.|העיניים שלה היו אדומות כי היא בכתה.|feel
The street was wet because it {had been raining}.|הרחוב היה רטוב כי ירד גשם.|daily
They {had been living} there for years before the war.|הם גרו שם שנים לפני המלחמה.|home
I {had been looking} for my glasses, and they were on my head.|חיפשתי את המשקפיים, והם היו לי על הראש.|home
She {had been studying} English for a year when we met.|היא למדה אנגלית כבר שנה כשנפגשנו.|learn
The kitchen was hot because I {had been cooking}.|במטבח היה חם כי בישלתי.|food
My back hurt because I {had been sitting} all day.|הגב כאב לי כי ישבתי כל היום.|feel
We {had been driving} for hours when we saw the sea.|נסענו כבר שעות כשראינו את הים.|travel
The kids were dirty because they {had been playing} outside.|הילדים היו מלוכלכים כי הם שיחקו בחוץ.|fun
He {hadn't been feeling} well, so he stayed home.|הוא לא הרגיש טוב, אז הוא נשאר בבית.|feel
I {had been thinking} about you when you called.|חשבתי עליך בדיוק לפני שהתקשרת.|friends
The phone was hot because my son {had been using} it.|הטלפון היה חם כי הבן שלי השתמש בו.|tech
They were quiet because they {had been arguing}.|הם היו שקטים כי הם התווכחו.|friends
She {had been teaching} for ten years before she moved.|היא לימדה עשר שנים לפני שעברה.|learn
I was worried because I {had been trying} to call you all morning.|דאגתי כי ניסיתי להתקשר אליך כל הבוקר.|tech|״כל הבוקר״ אומר משך, ולכן been trying ולא רק had tried.
We {had been talking} for five minutes before I remembered his name.|דיברנו כבר חמש דקות לפני שנזכרתי בשם שלו.|friends
He was out of breath because he {had been running}.|הוא התנשף כי הוא רץ.|fun
The baby {had been sleeping} for two hours when the phone rang.|התינוק ישן כבר שעתיים כשהטלפון צלצל.|home
I {had been eating} too much sugar, so I stopped.|אכלתי יותר מדי סוכר, אז הפסקתי.|food
Everyone was happy because we {had been dancing}.|כולם היו שמחים כי רקדנו.|fun
We paid in cash because my wife {had been saving} money.|שילמנו במזומן כי אשתי חסכה כסף.|travel
I {hadn't been listening}, so I didn't understand the question.|לא הקשבתי, ולכן לא הבנתי את השאלה.|learn
+The company {had been losing} money for years before it closed.|החברה הפסידה כסף במשך שנים לפני שנסגרה.|work
+She quit because she {had been working} without a contract.|היא התפטרה כי עבדה בלי חוזה.|work
+The bridge fell because engineers {had been ignoring} the warnings.|הגשר נפל כי המהנדסים התעלמו מהאזהרות.|tech
+The negotiations {had been going} well until the prices changed.|המשא ומתן התקדם יפה עד שהמחירים השתנו.|work
+I {had been teaching} for three years when I discovered programming.|לימדתי כבר שלוש שנים כשגיליתי את התכנות.|learn
+The system crashed because it {had been running} for weeks.|המערכת קרסה כי היא רצה במשך שבועות.|tech
+He finally told her the truth he {had been avoiding}.|סוף סוף הוא סיפר לה את האמת שהוא נמנע ממנה.|feel
+The launch went well because they {had been preparing} since January.|ההשקה עברה בהצלחה כי הם התכוננו מאז ינואר.|work`)
  }
  ],
  traps: FQ_ASK("trap", {hdd: `
כשהגעתי, הרכבת כבר נסעה.|When I arrived, the train had left.|When I arrived, the train has left.|When I arrived, the train was left.|הנסיעה קרתה לפני שהגעת, ולכן had left. has קשורה לעכשיו, והסיפור כולו בעבר. was left פירושו שמישהו השאיר את הרכבת מאחור, וזה סיפור אחר.
הייתי עייף כי לא ישנתי.|I was tired because I hadn't slept.|I was tired because I haven't slept.|I was tired because I hadn't sleep.|חוסר השינה קדם לעייפות, ולכן hadn't. haven't מדברת על עד היום. אחרי had באה הצורה השלישית, slept, ולא sleep, שהיא הצורה שבמילון.
אף פעם לא טסתי לפני הטיול ההוא.|I had never flown before that trip.|I had never flew before that trip.|I have never flown before that trip.|אחרי had באה הצורה השלישית: fly, flew, flown. flew היא עבר פשוט, והיא לא מתחברת ל־had. have never מדברת על כל החיים עד היום, וכאן יש גבול בעבר: before that trip.
קודם אכלתי, ואז יצאתי.|First I ate, and then I left.|First I ate, and then I had left.|First I have eaten, and then I left.|הפעולות מסופרות לפי הסדר, ולכן עבר פשוט מספיק. had left אחרי then סותר את עצמו: then מתקדמת, ו־had קופצת אחורה. have eaten מתחברת לעכשיו, ולא לסיפור.
הבנתי ששכחתי את הארנק.|I realized I had forgotten my wallet.|I realized I had forget my wallet.|I realized I was forgotten my wallet.|קודם שכחת, ואז הבנת, ולכן had. הצורה השלישית היא forgotten, ו־forget היא הצורה שבמילון. was forgotten פירושו ״נשכחתי״, וזה משפט על מישהו ששכחו אותו.`, hbn: `
חיכינו כבר שעה כשהאוטובוס הגיע.|We had been waiting for an hour when the bus came.|We have been waiting for an hour when the bus came.|We had been wait for an hour when the bus came.|השעון נעצר כשהאוטובוס הגיע, בעבר, ולכן had. have been היה אומר שאתם עדיין מחכים עכשיו. אחרי been הפועל מקבל ing, ולכן wait לבדה לא מספיקה.
הרחוב היה רטוב כי ירד גשם קודם.|The street was wet because it had been raining.|The street was wet because it was been raining.|The street was wet because it had raining.|הגשם נגמר והשאיר סימן, ולכן had been raining. was been לא קיים: לפני been באה had. had raining חסר את been, ובלעדיה ה־ing לא מחוברת.
הכרנו כבר שנים.|We had known each other for years.|We had been knowing each other for years.|We had knew each other for years.|know הוא מצב ולא פעולה, ולכן הוא לא מקבל ing. נשארת הצורה הקצרה, had ועוד הצורה השלישית: known. knew היא עבר פשוט, ולא באה אחרי had.
היא לימדה עשר שנים לפני שעברה.|She had been teaching for ten years before she moved.|She has been teaching for ten years before she moved.|She had been teach for ten years before she moved.|עשר שנים עד רגע בעבר: had been teaching. has been מודדת עד עכשיו, אבל היא כבר עברה, והסיפור נגמר. been teach חסר ing: אחרי been הפועל תמיד עם ing.
הוא היה מלוכלך כי הוא תיקן את המכונית.|He was dirty because he had been fixing the car.|He was dirty because he was been fixing the car.|He was dirty because he had been fix the car.|הפעולה קרתה לפני הרגע בסיפור והשאירה סימן. was been לא קיים, כי לפני been באה תמיד have או had. אחרי been חייבת לבוא צורה עם ing.`}),
  choose: FQ_ASK("choose", {hdd: `
By the time we got to the cinema, the movie ___.|had started|has started|had start|התשובה: had started. הסרט התחיל לפני שהגענו. has שייכת לעכשיו, ואחרי had באה הצורה השלישית ולא start.
I didn't buy the ticket because I ___ my wallet at home.|had left|had leave|was left|התשובה: had left. קודם השארת את הארנק, ורק אז עמדת בקופה. leave היא הצורה שבמילון, ו־was left פירושו ״הושארתי״.
She ___ never eaten sushi before that night.|had|has|was|התשובה: had. הגבול הוא ״אותו לילה״, בעבר. has הייתה מודדת עד היום, ו־was לא באה לפני eaten במשמעות הזאת.
___ you met him before the party?|Had|Did|Were|התשובה: Had, כי אחרי you באה הצורה השלישית, met, ויש רגע בעבר. Did דורשת פועל כמו במילון: Did you meet. Were לא מתחברת ל־met כאן.
First I called Dana, and then I ___ dinner.|made|had made|have made|התשובה: made. first ו־then מספרות לפי הסדר, ולכן עבר פשוט. had made הייתה אומרת שהארוחה קדמה לשיחה.
The house was empty. Everyone had ___.|gone|went|go|התשובה: gone. אחרי had באה הצורה השלישית: go, went, gone. went היא עבר פשוט, ו־go היא הצורה שבמילון.
He didn't come with us because he ___ the movie twice.|had seen|had saw|was seen|התשובה: had seen. הוא ראה את הסרט לפני אותו ערב. saw היא עבר פשוט ולא באה אחרי had, ו־was seen פירושו ״נראה״: ראו אותו.`, hbn: `
I had been ___ for a job for months when they called.|looking|look|looked|התשובה: looking. אחרי had been הפועל מקבל ing. look הוא הפועל שבמילון, ו־been looked שייכת למבנה אחר.
He was sweating because he ___ been running.|had|has|was|התשובה: had. was sweating שם את הסיפור בעבר, והריצה קדמה לו. has שייכת לעכשיו, ו־was been לא קיים.
How long ___ they been living there when the war started?|had|have|did|התשובה: had. השאלה מודדת זמן עד רגע בעבר. have מודדת עד עכשיו, והמלחמה כבר התחילה מזמן. did לא מתחברת ל־been.
We had ___ driving for two hours before we stopped.|been|be|being|התשובה: been. אחרי had באה תמיד הצורה השלישית, ושל be היא been. be היא הצורה שבמילון ו־being היא צורת ing, ושתיהן לא באות אחרי had.
She had ___ her car for ten years when it broke.|had|been having|have|התשובה: had. ״היה לה״ הוא מצב, ולכן אין ing: had had. זה נראה מוזר, ונכון לגמרי. have היא הצורה שבמילון.
My hands were cold because I had been ___ snowballs.|making|made|make|התשובה: making. פעולה שנמשכה והשאירה סימן: had been making. made הייתה באה ישר אחרי had, בלי been.
It's eight o'clock. I ___ waiting since six!|have been|had been|was|התשובה: have been. השעה שמונה עכשיו, ואני עדיין מחכה. had been מתאימה לסיפור שנגמר, ו־was לא מודדת מאז שש.`}),
  meaning: FQ_ASK("meaning", {hdd: `
I wish you had told me.|חבל שלא סיפרת לי|אני שמח שסיפרת לי|אני רוצה שתספר לי|I wish עם had מדבר על עבר שלא קרה: לא סיפרת, וחבל. על המבנה הזה תלמד בעולם 4. ״רוצה שתספר״ הוא I want you to tell me.
They'd had enough.|נמאס להם|היה להם מספיק אוכל|הם לקחו מספיק|had enough הוא ביטוי: נמאס. they'd הוא they had, ולכן זה קרה לפני רגע אחר בסיפור. לפעמים זה גם מילולי, אבל בלי הקשר שומעים את הביטוי.
I'd finished before he asked.|סיימתי לפני שהוא שאל|הייתי מסיים אם הוא היה שואל|סיימתי אחרי שהוא שאל|I'd כאן הוא I had, כי אחריו צורה שלישית. ״הייתי מסיים״ הוא I'd finish, I would, עם הפועל שבמילון.`, hbn: `
You could tell he'd been drinking.|ראו עליו שהוא שתה|הוא יכול היה לשתות|אמרו לו לשתות|could tell הוא ״אפשר היה לראות״, ו־he'd been drinking הוא הסימן שנשאר. drinking בלי דבר אחריה היא בדרך כלל אלכוהול.
I'd been meaning to call you.|כבר מזמן התכוונתי להתקשר אליך|הייתי צריך להתקשר אליך|הבנתי שהתקשרת|mean to הוא ״להתכוון״. משפט נימוס שימושי כשמתנצלים שלא התקשרתם. ״הייתי צריך״ הוא I should have called.
It had been a long day.|זה היה יום ארוך (עד אז)|עבר יום ארוך מאז|היום הולך להיות ארוך|כאן be הוא הפועל עצמו, ולכן אין ing. פתיחה נפוצה לסיפור: עד אותו רגע היום כבר היה ארוך ומתיש.`}),
  scene: {
    who: "Rachel · your manager, Monday morning",
    intro: "איחרת לעבודה, והמנהלת שואלת מה קרה. ספר לה לפי מה שמופיע ברמז, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: had כשמשהו קרה עוד קודם, ו־had been כשזה נמשך.",
    q: [
      {e:"Good morning. What happened?", h:"ספר שכשהגעת לתחנה, הרכבת כבר נסעה.", m:"When I got to the station, the train had left."},
      {e:"Why didn't you take the next one?", h:"אמור ששכחת את הארנק בבית.", m:"I had forgotten my wallet at home."},
      {e:"Oh no. Did you wait long?", h:"ספר שחיכית כבר שעה כשאשתך הגיעה.", m:"I had been waiting for an hour when my wife came."},
      {e:"Why didn't you call me?", h:"אמור שהסוללה התרוקנה.", m:"I couldn't. My battery had died."},
      {e:"You look exhausted.", h:"הסבר שלא ישנת טוב כל השבוע.", m:"I hadn't been sleeping well all week."},
      {e:"OK. Did you finish the report?", h:"ענה שכן, סיימת אותו לפני סוף השבוע.", m:"Yes, I finished it before the weekend."}
    ]
  }
});
