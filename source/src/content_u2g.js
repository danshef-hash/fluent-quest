/* World 2, a bridge to all the tools that join two verbs: the second verb takes to, or takes -ing, and the first one decides. */
window.UNITS.push({
  id: "u2g", world: 2, order: 5, bridge: 1,
  chapter: "עולם 2 · התמקמות",
  title: "רוצה לעשות, אוהב לעשות",
  story: "חבר חדש מזמין אותך לסוף שבוע, ושואל מה אתה רוצה לעשות, מה אתה אוהב לעשות ומה ממש לא. כל תשובה מחברת שני פעלים. בעברית תמיד יש ״ל״. באנגלית הפועל הראשון מחליט: to go, או going.",
  goals: [
    "לומר מה אתה רוצה, צריך ומחליט לעשות: I want to go. We decided to wait.",
    "לומר ממה אתה נהנה וממה נמנע: I enjoy cooking. She avoids driving at night.",
    "לומר במה אתה טוב ומה עשית לפני ואחרי: good at explaining, before leaving.",
    "לדעת מתי ההבדל בין to ל־ing משנה את המשמעות: stop to eat, stop eating"
  ],
  coach: "World 2 (A2) bridge unit: verb patterns. Verb + to-infinitive (want, need, would like, hope, plan, decide, agree, promise, offer, refuse, learn, forget to), negative not to, and for + person for purpose; verb + -ing (enjoy, finish, mind, avoid, keep, suggest, give up) and -ing after every preposition (good at, interested in, before, after, without, instead of); verbs with both (like, love, start) and verbs where the meaning changes (stop, remember, try). Typical Hebrew-speaker errors: 'I want go', 'I want that I go', 'I enjoy to cook', 'I finished to eat', 'before to leave', 'good in cook', 'I'm interested to learn' with in, 'I decided to don't go'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "vto",
    name: "רוצה ללכת: want to go",
    tag: "I want to go. / We decided to wait. / I'd like to ask…",
    goal: "לחבר שני פעלים עם to, אחרי רצון, תוכנית והחלטה.",
    train: [["I","subj","מי"],["want","v","הפועל הראשון"],["to leave","adv","ל… + הפועל השני"]],
    hint: ["הפועל הראשון מסתכל קדימה (want, plan, decide, hope)? אחריו to ואז פועל כמו במילון","רק הפועל הראשון משתנה: she wants to go, he decided to go","שלילה של הפועל השני: not to go"],
    dis: ["going","to","that","goes"],
    altl: "הפועל השני",
    alt: k => { const b = k.replace(/^(not )?to /, ""), n = /^not /.test(k) ? "not " : "", g = ing(b.split(" ")[0]) + b.slice(b.split(" ")[0].length);
      return n ? [["to don't " + b, `don't לא באה אחרי to. את השלילה שמים לפני to: ${k}.`], ["to not to " + b, `to מופיעה פעם אחת, אחרי not: ${k}.`]]
        : [[b, `חסרה to. בעברית ה״ל״ מחוברת לפועל, ובאנגלית היא מילה נפרדת: ${k}.`], ["to " + g, `אחרי to הפועל נשאר כמו במילון, בלי ing: ${k}.`]]; },
    altn: k => /^not /.test(k) ? "השלילה של הפועל השני: not לפני to." : "הפועל השני, עם to ובצורה שבמילון. רק הפועל הראשון משתנה לפי מי ומתי.",
    chunks: FQ_ROWS("e h n", `
I want to go.|אני רוצה ללכת.|want ואחריו to. ה״ל״ של ״ללכת״ היא המילה to.
I'd like to order.|אני רוצה להזמין. (בנימוס)|would like הוא want מנומס, ומתאים למסעדה, לטלפון ולפגישה.
I need to think.|אני צריך לחשוב.|need לפני פעולה צריך to. לפני דבר לא: I need time.
I forgot to call.|שכחתי להתקשר.|רק forgot בעבר. אחרי to הפועל חוזר לצורה שבמילון.
I'm trying to help.|אני מנסה לעזור.|גם כש־try מקבל ing, אחריו עדיין to help.
I decided not to go.|החלטתי לא ללכת.|not לפני to. הסדר זהה לעברית: ״לא ללכת״.
Nice to meet you.|נעים להכיר.|גם אחרי תיאור הפועל בא עם to: nice to, easy to, happy to.`),
    sections: [
      {h:"מה זה אומר", p:[
        "הרבה משפטים מחברים שני פעלים: ״רוצה ללכת״, ״החלטנו לחכות״, ״שכחתי להתקשר״. בעברית הפועל השני תמיד מקבל ״ל״. באנגלית, אחרי פעלים של רצון, תוכנית והחלטה, ה״ל״ הזאת היא המילה to.",
        "יש היגיון שעוזר לזכור. to מצביעה קדימה, על משהו שעוד לא קרה. לכן היא באה אחרי want, plan, hope ו־decide: I hope to see you soon (אני מקווה לראות אותך בקרוב)."]},
      {h:"איך בונים את זה", p:[
        "§מי + פועל ראשון + to + פועל בבסיס + השאר → She wants to buy a car.",
        "רק הפועל הראשון משתנה לפי מי ומתי. השני נשאר תמיד כמו במילון: He wants to go (הוא רוצה ללכת). We wanted to go (רצינו ללכת). They're planning to go (הם מתכננים ללכת)."]},
      {h:"אילו פעלים באים עם to", p:[
        "רצון וצורך: want, need, would like, hope. החלטה ותוכנית: decide, plan, choose, agree, refuse. הבטחה ורושם: promise, offer, seem. ועוד כמה נפוצים: learn, try, forget, manage.",
        "כמה דוגמאות: He refused to pay (הוא סירב לשלם). She offered to help (היא הציעה לעזור). We managed to finish (הצלחנו לסיים)."]},
      {h:"שאלה, שלילה ותשובה קצרה", p:[
        "השאלה והשלילה נבנות על הפועל הראשון: Do you want to eat? (אתה רוצה לאכול?) I don't want to wait (אני לא רוצה לחכות). כדי לשלול את השני, שמים not לפני to: I decided not to wait (החלטתי לא לחכות).",
        "בתשובה אפשר לעצור אחרי to, כי כולם יודעים מה ההמשך: Do you want to come? I'd love to (רוצה לבוא? אשמח)."]},
      {h:"to אחרי תיאור, ו״כדי ל״", p:[
        "גם אחרי תיאורים רבים בא to: It's easy to learn (קל ללמוד). I'm happy to help (אני שמח לעזור). It's important to ask (חשוב לשאול).",
        "to היא גם ״כדי ל״: I called to ask a question (התקשרתי כדי לשאול שאלה). לא צריך לומר for, ו־for to ask לא קיים."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "ה״ל״ של ״ללכת״ דבוקה לפועל ונשמעת כמו חלק ממנו. לכן קל לתרגם ״ללכת״ ל־go ולשכוח שחסרה מילה: I want go.",
        "ויש גם המבנה ״אני רוצה ש…״. באנגלית לא באה that אחרי want. כשאותו אדם רוצה ועושה: I want to go. כשמישהו אחר עושה, הוא נכנס לפני to: I want you to go (אני רוצה שתלך), ולא I want that you go."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I want buy a phone: השומע יבין, אבל זו אחת הטעויות שהכי מסגירות דובר זר.",
        "I forgot to called: שני פעלים בעבר נשמעים כפולים. העבר כבר נמצא ב־forgot, ואחרי to הפועל נקי: I forgot to call."]}
    ],
    bridges: FQ_ROWS("h e n", `
אני רוצה לישון|I want to sleep.|״לישון״ מתפרקת לשתי מילים: to ו־sleep.
היא צריכה לנוח|She needs to rest.|ה־s על needs, הפועל הראשון. rest נשאר נקי.
החלטנו להישאר|We decided to stay.|העבר מסומן רק על הפועל הראשון, decided.
אני מעדיף לא לדבר על זה|I prefer not to talk about it.|״לא לדבר״ הוא not to talk, באותו סדר.
קשה להסביר|It's hard to explain.|בעברית אין מי שעושה. באנגלית פותחים ב־It's.
באתי לעזור|I came to help.|כאן to היא ״כדי ל״, ולא מוסיפים לפניה for.`),
    pairs: FQ_PAIRS(`
I want to go.|אני רוצה ללכת.|I want you to go.|אני רוצה שתלך.|במשפט הראשון אותו אדם רוצה והולך. בשני אחד רוצה והשני הולך, ולכן האדם נכנס לפני to.
I like to cook.|אני אוהב לבשל.|I'd like to cook.|הייתי רוצה לבשל.|like מדבר על מה שאתה אוהב בדרך כלל. I'd like הוא רצון לעכשיו, ובנימוס.
I decided not to go.|החלטתי לא ללכת.|I didn't decide to go.|לא החלטתי ללכת.|בראשון יש החלטה ברורה: לא. בשני אין החלטה בכלל. המקום של ״לא״ משנה הכול, כמו בעברית.
I need help.|אני צריך עזרה.|I need to help.|אני צריך לעזור.|לפני דבר אין to. לפני פעולה יש. המילה help היא גם ״עזרה״ וגם ״לעזור״, ורק to מבדילה ביניהן.`),
    examples: FQ_EX(`
I want {to go} home.|אני רוצה ללכת הביתה.|home
She needs {to eat} something.|היא צריכה לאכול משהו.|feel
We decided {to stay} another day.|החלטנו להישאר עוד יום.|travel
I'd like {to order}, please.|אני רוצה להזמין, בבקשה.|food
He wants {to learn} Spanish.|הוא רוצה ללמוד ספרדית.|learn
I forgot {to call} my mom.|שכחתי להתקשר לאימא.|home
They're planning {to move} to Berlin.|הם מתכננים לעבור לברלין.|travel
Do you want {to see} the photos?|אתה רוצה לראות את התמונות?|friends
I hope {to finish} by Friday.|אני מקווה לסיים עד יום שישי.|work
She promised {to help} us.|היא הבטיחה לעזור לנו.|friends
I decided {not to buy} it.|החלטתי לא לקנות את זה.|daily|השלילה היא על הקנייה, ולכן not עומדת לפני to. I didn't decide to buy it אומר שעוד אין החלטה.
He refused {to apologize}.|הוא סירב להתנצל.|feel
My son is learning {to swim}.|הבן שלי לומד לשחות.|fun
We agreed {to meet} at noon.|הסכמנו להיפגש בצהריים.|work
It's important {to ask} questions.|חשוב לשאול שאלות.|learn
I'm trying {to eat} less sugar.|אני מנסה לאכול פחות סוכר.|food
Nice {to meet} you!|נעים להכיר!|friends
It was hard {to say} goodbye.|היה קשה להיפרד.|feel
I opened the app {to check} my balance.|פתחתי את האפליקציה כדי לבדוק את היתרה.|tech|to היא כאן ״כדי ל״. לא מוסיפים לפניה for.
She offered {to drive} us to the airport.|היא הציעה להסיע אותנו לשדה התעופה.|travel
I don't want {to talk} about it.|אני לא רוצה לדבר על זה.|feel
We managed {to fix} the printer.|הצלחנו לתקן את המדפסת.|tech
What do you want {to do} tonight?|מה אתה רוצה לעשות הערב?|fun
I'm happy {to help}.|אני שמח לעזור.|work
+The board agreed {to increase} the budget.|הדירקטוריון הסכים להגדיל את התקציב.|work
+We can't afford {to lose} this client.|אנחנו לא יכולים להרשות לעצמנו לאבד את הלקוח הזה.|work
+The app failed {to load} after the update.|האפליקציה לא הצליחה להיטען אחרי העדכון.|tech
+She hopes {to publish} her research next year.|היא מקווה לפרסם את המחקר שלה בשנה הבאה.|learn
+He chose {not to respond} to the criticism.|הוא בחר לא להגיב לביקורת.|feel
+They promised {to deliver} the product by March.|הם הבטיחו לספק את המוצר עד מרץ.|work
+It's difficult {to measure} real progress.|קשה למדוד התקדמות אמיתית.|learn
+I'd like {to suggest} a different approach.|אני רוצה להציע גישה אחרת.|work`)
  },
  {
    id: "ving",
    name: "נהנה לבשל: enjoy cooking",
    tag: "I enjoy cooking. / She's good at drawing. / before leaving",
    goal: "לחבר פועל שני עם ing, אחרי פעלים מסוימים ואחרי כל מילה קטנה.",
    train: [["I","subj","מי"],["enjoy","v","הפועל הראשון"],["cooking","adv","הפועל השני, עם ing"]],
    hint: ["אחרי enjoy, finish, mind, avoid, keep ו־suggest בא ing","אחרי כל מילה קטנה (at, in, about, before, without) הפועל מקבל ing","stop smoking: להפסיק. stop to smoke: לעצור כדי"],
    dis: ["to","cook","cooks","for"],
    altl: "הפועל השני",
    alt: (k, s) => { const w = k.split(" ")[0], b = [...WBASE].find(v => ing(v) === w) || ({smoking: "smoke", analyzing: "analyze"})[w] || w.replace(/ing$/, ""), r = k.slice(w.length), both = /\b(stop|stopped|like|likes|love|loves|hate|hates|started|remember|try|prefer)\b/i.test(s), prep = /\b(at|in|on|about|of|for|after|before|without|by|to|from) \w+ing\b/i.test(s);
      return [both ? ["to " + k, `אחרי to הפועל בא בלי ing. כאן צריך רק ing: ${k}.`] : ["to " + b + r, prep ? `אחרי מילה קטנה כזאת לא באה to. הפועל מקבל ing: ${k}.` : `הפועל הראשון כאן הוא מאלה שאחריהם בא ing, ולא to: ${k}.`], [b + r, `שני פעלים לא עומדים זה אחר זה כך. השני צריך ing: ${k}.`]]; },
    altn: () => "הפועל השני עם ing. הוא מתנהג כאן כמו שם של דבר: ״הבישול״, ״השחייה״.",
    chunks: FQ_ROWS("e h n", `
I enjoy cooking.|אני נהנה לבשל.|enjoy תמיד עם ing. enjoy to cook לא קיים.
I'm good at explaining.|אני טוב בהסברים.|at היא מילה קטנה, ולכן אחריה ing.
Stop talking.|תפסיקו לדבר.|stop ואחריו ing: להפסיק את הפעולה.
Keep going.|תמשיך.|keep ואחריו ing הוא להמשיך בלי להפסיק.
before leaving / after eating|לפני שיוצאים / אחרי שאוכלים|במקום משפט שלם עם מי. נוח כשאותו אדם עושה את שתי הפעולות.
without asking|בלי לשאול|״בלי ל…״ הוא without, ואחריה הפועל עם ing.
How about going out?|מה דעתך לצאת?|about היא מילה קטנה, ולכן going.`),
    sections: [
      {h:"מה זה אומר", p:[
        "יש פעלים שאחריהם הפועל השני לא מקבל to אלא ing: I enjoy cooking (אני נהנה לבשל). כאן cooking הוא לא ״עכשיו״. הוא שם של פעילות, כמו ״הבישול״.",
        "אם to מצביעה קדימה, ing מצביעה על פעילות שמכירים או שכבר התחילה: enjoy, finish, stop, avoid. אפשר ליהנות, לסיים ולהפסיק רק משהו שקיים."]},
      {h:"איך בונים את זה", p:[
        "§מי + enjoy / finish / mind / avoid / keep + verb-ing → She keeps calling.",
        "§מילה קטנה + verb-ing → good at cooking / before leaving / without asking"]},
      {h:"אילו פעלים באים עם ing", p:[
        "הרשימה קצרה, וכדאי להכיר אותה: enjoy (ליהנות), finish (לסיים), stop (להפסיק), keep (להמשיך), mind (להיות אכפת), avoid (להימנע), suggest (להציע), miss (להתגעגע), practice (להתאמן).",
        "כמה דוגמאות: I finished reading the report (סיימתי לקרוא את הדוח). He avoids driving at night (הוא נמנע מלנהוג בלילה). Do you mind waiting? (אכפת לך לחכות?)"]},
      {h:"אחרי כל מילה קטנה", p:[
        "זה הכלל הבטוח ביותר באנגלית: אחרי at, in, about, of, for, before, after ו־without הפועל מקבל ing, בלי יוצאים מן הכלל. I'm tired of waiting (נמאס לי לחכות). She left without saying goodbye (היא יצאה בלי להיפרד).",
        "גם to יכולה להיות מילה קטנה כזאת, ואז אחריה ing: I look forward to meeting you (אני מצפה לפגוש אותך). אם אפשר לשים אחריה שם של דבר, למשל to the party, זו to הקטנה."]},
      {h:"כששתי הדרכים נכונות, וכשהן שונות", p:[
        "אחרי like, love, hate ו־start אפשר לבחור, והמשמעות כמעט זהה: I like cooking, I like to cook.",
        "אחרי stop ו־remember ההבדל גדול. He stopped smoking (הוא הפסיק לעשן). He stopped to smoke (הוא עצר כדי לעשן). I remember locking the door (אני זוכר שנעלתי). Remember to lock the door (תזכור לנעול)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״נהנה לבשל״, ״סיים לאכול״ ו״הפסיק לדבר״ באים בעברית עם ״ל״, בדיוק כמו ״רוצה לבשל״. שום דבר בעברית לא מסמן שכאן צריך ing, ולכן לומדים את הפעלים האלה כרשימה.",
        "גם ״לפני שאני יוצא״ הוא משפט שלם בעברית. באנגלית אפשר לקצר: before leaving, בלי לומר מי."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I enjoy to read: השומע יבין, אבל הטעות בולטת. אומרים I enjoy reading.",
        "I stopped to eat sugar: השומע יחשוב שעצרת באמצע הדרך כדי לאכול סוכר. ״הפסקתי לאכול סוכר״ הוא I stopped eating sugar."]}
    ],
    bridges: FQ_ROWS("h e n", `
אני נהנה ללמד|I enjoy teaching.|ה״ל״ של ״ללמד״ נעלמת, והפועל מקבל ing.
סיימנו לאכול|We finished eating.|finish תמיד עם ing. finished to eat לא קיים.
היא טובה בציור|She's good at drawing.|אומרים good at, ואחרי at בא תמיד ing.
בלי לחשוב|without thinking|״בלי ל״ הוא without, והפועל עם ing.
תפסיק לצעוק|Stop shouting.|מפסיקים פעולה שכבר קורה, ולכן ing.
אכפת לך לחכות?|Do you mind waiting?|mind בא עם ing. תשובה של No פירושה ״לא אכפת לי״, כלומר כן.`),
    pairs: FQ_PAIRS(`
He stopped smoking.|הוא הפסיק לעשן.|He stopped to smoke.|הוא עצר כדי לעשן.|ing היא הפעולה שנגמרה. to היא המטרה של העצירה. המשפטים כמעט הפוכים.
I remember calling her.|אני זוכר שהתקשרתי אליה.|Remember to call her.|תזכור להתקשר אליה.|ing מסתכלת אחורה, על משהו שכבר קרה. to מסתכלת קדימה, על משהו שצריך לעשות.
=I like cooking.|אני אוהב לבשל.|I like to cook.|אני אוהב לבשל.|אחרי like שתי הצורות נכונות. cooking מדגישה את ההנאה מהפעילות, והיא נפוצה יותר בדיבור.
I'm interested in learning.|אני מתעניין בלימוד.|I'm ready to learn.|אני מוכן ללמוד.|interested בא עם in, ואחרי מילה קטנה בא ing. ready בא ישר עם to.`),
    examples: FQ_EX(`
I enjoy {cooking}.|אני נהנה לבשל.|food
Stop {talking}, please.|תפסיקו לדבר, בבקשה.|learn
We finished {eating} at nine.|סיימנו לאכול בתשע.|food
She's good at {drawing}.|היא טובה בציור.|fun
He keeps {calling} me at work.|הוא כל הזמן מתקשר אליי לעבודה.|work|keep ואחריו ing הוא ״להמשיך שוב ושוב״, ולפעמים גם תלונה.
Do you mind {waiting} a minute?|אכפת לך לחכות דקה?|daily
I avoid {driving} at night.|אני נמנע מלנהוג בלילה.|travel
Thank you for {helping} me.|תודה שעזרת לי.|friends|״תודה ש…״ הוא Thank you for, ואחרי for הפועל עם ing.
She left without {saying} goodbye.|היא יצאה בלי להיפרד.|feel
I'm tired of {waiting}.|נמאס לי לחכות.|feel
Wash your hands before {eating}.|שטוף ידיים לפני האוכל.|home
He's afraid of {flying}.|הוא מפחד לטוס.|travel
I miss {living} near the sea.|אני מתגעגע לגור ליד הים.|home
After {working} all day, I need a break.|אחרי שעבדתי כל היום, אני צריך הפסקה.|work
My kids love {swimming}.|הילדים שלי אוהבים לשחות.|fun
How about {ordering} a pizza?|מה דעתך להזמין פיצה?|food
I'm thinking about {changing} jobs.|אני חושב להחליף עבודה.|work
She suggested {taking} the train.|היא הציעה לנסוע ברכבת.|travel
He stopped {smoking} two years ago.|הוא הפסיק לעשן לפני שנתיים.|feel
I practice {speaking} English every day.|אני מתאמן בדיבור באנגלית כל יום.|learn
Instead of {complaining}, let's find a solution.|במקום להתלונן, בוא נמצא פתרון.|work
The phone started {ringing}.|הטלפון התחיל לצלצל.|tech
We talked about {moving} to a bigger place.|דיברנו על מעבר למקום גדול יותר.|home
I don't feel like {cooking} tonight.|לא בא לי לבשל הערב.|home|feel like הוא ״בא לי״, ואחריו תמיד ing.
+She's responsible for {training} new employees.|היא אחראית על הכשרת עובדים חדשים.|work
+We avoid {sharing} passwords by email.|אנחנו נמנעים מלשתף סיסמאות במייל.|tech
+The company considered {closing} two branches.|החברה שקלה לסגור שני סניפים.|work
+He insists on {checking} every detail.|הוא מתעקש לבדוק כל פרט.|work
+Before {signing} the contract, we asked a lawyer.|לפני שחתמנו על החוזה, שאלנו עורכת דין.|work
+Teachers spend hours {preparing} lessons.|מורים משקיעים שעות בהכנת שיעורים.|learn|spend time בא עם ing ובלי מילה קטנה באמצע: spend hours preparing.
+This tool is useful for {analyzing} large files.|הכלי הזה שימושי לניתוח קבצים גדולים.|tech
+I'm used to {working} under pressure.|אני רגיל לעבוד תחת לחץ.|feel|to כאן היא מילה קטנה, ״רגיל ל…״, ולכן אחריה ing. על המבנה הזה תלמד בעולם 3.`)
  }
  ],
  traps: FQ_ASK("trap", {vto: `
אני רוצה לקנות טלפון.|I want to buy a phone.|I want buy a phone.|I want to buying a phone.|״לקנות״ היא שתי מילים באנגלית: to ו־buy. בלי to חסר החיבור בין שני הפעלים. ing לא בא אחרי to של want: אחריה הפועל כמו במילון.
החלטתי לא ללכת.|I decided not to go.|I decided to don't go.|I decided that not go.|השלילה של הפועל השני היא not לפני to. don't צריך מי לפניו, ולכן הוא לא יכול לבוא אחרי to. אין כאן that, כי אותו אדם מחליט והולך.
היא רוצה ללמוד אנגלית.|She wants to learn English.|She want to learns English.|She wants learn English.|ה־s באה על הפועל הראשון: wants. אחרי to הפועל תמיד נקי: learn. ובלי to שני הפעלים מתנגשים, כי באנגלית הם לא עומדים צמודים.
שכחתי להתקשר.|I forgot to call.|I forgot to called.|I forgot call.|העבר נמצא רק בפועל הראשון, forgot. אחרי to הפועל חוזר לצורה שבמילון. to called הוא עבר כפול, ו־forgot call חסר את החיבור.
התקשרתי כדי לשאול שאלה.|I called to ask a question.|I called for ask a question.|I called for to ask a question.|״כדי ל״ הוא פשוט to. for בא לפני שם של דבר: I called for information. שתי המילים ביחד, for to, לא קיימות באנגלית של היום.`, ving: `
אני נהנה לבשל.|I enjoy cooking.|I enjoy to cook.|I enjoy cook.|enjoy הוא מהפעלים שאחריהם בא תמיד ing. בעברית ״נהנה לבשל״ נראה כמו ״רוצה לבשל״, ולכן to מתגנבת. בלי ing ובלי to שני הפעלים צמודים, וזה לא אפשרי.
סיימנו לאכול.|We finished eating.|We finished to eat.|We finished eat.|finish מדבר על פעילות שכבר התחילה, ולכן אחריו ing. to מתאימה למה שעוד לפנינו, כמו plan to eat. finished eat הוא שני פעלים בלי חיבור.
היא יצאה בלי לשאול.|She left without asking.|She left without to ask.|She left without ask.|without היא מילה קטנה, ואחרי מילה קטנה הפועל מקבל ing. without to ask הוא תרגום של ״בלי ל״, והוא לא קיים. אותו כלל חל על before, after ו־for.
הוא הפסיק לעשן.|He stopped smoking.|He stopped to smoke.|He stopped smoke.|להפסיק פעולה הוא stop ועוד ing. He stopped to smoke הוא אנגלית נכונה, אבל פירושו הפוך כמעט: הוא עצר, כדי לעשן. He stopped smoke חסר את החיבור.
אני טוב בהסברים.|I'm good at explaining.|I'm good in explain.|I'm good to explain.|״טוב ב…״ הוא good at, ולא good in. אחרי at, כמו אחרי כל מילה קטנה, הפועל מקבל ing. good to מתאים למשפט אחר: It's good to explain (טוב להסביר).`}),
  choose: FQ_ASK("choose", {vto: `
I need ___ to the bank today.|to go|go|going|התשובה: to go. אחרי need, כשבאה פעולה, צריך to והפועל כמו במילון. go לבד חסר את החיבור, ו־going בא אחרי פעלים אחרים.
She promised ___ late.|not to be|to don't be|not be|התשובה: not to be. השלילה עומדת לפני to. don't לא בא אחרי to, ובצירוף not be חסרה המילה to.
Would you like ___ something?|to drink|drinking|drink|התשובה: to drink. אחרי would like בא to, כמו אחרי want. drinking מתאים אחרי enjoy, ו־drink לבד חסר to.
He wants ___ the world.|to see|sees|seeing|התשובה: to see. ה־s כבר על wants, ואחרי want בא to ופועל נקי. sees הוא פועל ראשון, לא שני, ו־seeing לא בא אחרי want.
We ___ to leave early yesterday.|decided|decide|deciding|התשובה: decided. yesterday אומר עבר, והעבר תמיד על הפועל הראשון. leave נשאר נקי, כי הוא אחרי to. deciding חסר be לפניו.
It's easy ___ this app.|to use|use|using to|התשובה: to use. אחרי תיאור כמו easy, hard או important בא to. use לבד חסר to, ו־using to לא קיים בסדר הזה.
I went to the store ___ milk.|to buy|for buy|buying to|התשובה: to buy. ״כדי לקנות״ הוא to ופועל. for בא לפני שם של דבר, למשל for milk, ולא לפני פועל.`, ving: `
My dad enjoys ___ old cars.|fixing|to fix|fix|התשובה: fixing. enjoy תמיד עם ing. to fix היה מתאים אחרי want או plan, ו־fix לבד לא מתחבר לפועל שלפניו.
Are you interested in ___ our team?|joining|to join|join|התשובה: joining. אחרי in, כמו אחרי כל מילה קטנה, הפועל מקבל ing. to join ו־join לא יכולים לבוא אחרי in.
Please stop ___ noise. The baby is sleeping.|making|to make|make|התשובה: making. מבקשים להפסיק פעולה שכבר קורה, ולכן ing. stop to make היה אומר ״עצרו כדי לעשות רעש״.
She called me before ___ the house.|leaving|to leave|leave|התשובה: leaving. אחרי before בא ing כשלא אומרים מי. אפשר גם משפט שלם: before she left. to leave לא בא אחרי before.
We finished ___ the kitchen yesterday.|painting|to paint|painted|התשובה: painting. finish בא עם ing. העבר כבר על finished, ולכן painted הוא עבר כפול, ו־to paint לא בא אחרי finish.
I don't mind ___ early.|getting up|to get up|get up|התשובה: getting up. mind, ״להיות אכפת״, בא עם ing. to get up מתאים אחרי want, ו־get up לבד לא מתחבר לפועל שלפניו.
Thanks for ___ so quickly.|answering|to answer|answer|התשובה: answering. for היא מילה קטנה, ולכן ing. בעברית זה ״תודה שענית״, משפט שלם, ובאנגלית מספיקה מילה אחת.`}),
  meaning: FQ_ASK("meaning", {vto: `
I'd love to.|אשמח|אני אוהב את זה|אהבתי אותו|תשובה קצרה להזמנה: Do you want to come? I'd love to. ה־to בסוף מחליפה את כל ההמשך. ״אני אוהב את זה״ הוא I love it.
He seems to know everyone.|נראה שהוא מכיר את כולם|הוא רוצה להכיר את כולם|הוא ראה את כולם|seem to הוא ״נראה ש…״. ״רוצה להכיר״ הוא wants to know, ו״ראה״ הוא saw, שדומה ל־seem רק באות הראשונה.
We can't afford to wait.|אין לנו פריבילגיה לחכות|אנחנו לא יכולים לחכות מהתרגשות|לא נעים לנו לחכות|can't afford to: אין לנו מספיק כסף, זמן או מקום לטעות. ״לא יכולים לחכות״ מהתרגשות הוא We can't wait.`, ving: `
I stopped to call you.|עצרתי כדי להתקשר אליך|הפסקתי להתקשר אליך|עצרתי את השיחה איתך|stop ועוד to הוא עצירה עם מטרה. ״הפסקתי להתקשר״ הוא I stopped calling you, עם ing. רק הצורה של הפועל השני מבדילה.
I'm looking forward to seeing you.|אני מצפה לראות אותך|אני מסתכל קדימה ורואה אותך|אני מחפש אותך|look forward to הוא ״לצפות בשמחה״. to כאן היא מילה קטנה, ולכן seeing. ״מחפש אותך״ הוא I'm looking for you.
He keeps losing his keys.|הוא כל הזמן מאבד את המפתחות|הוא שומר על המפתחות שלו|הוא הפסיק לאבד מפתחות|keep ועוד ing: משהו שקורה שוב ושוב. ״שומר על המפתחות״ הוא He keeps his keys safe, ושם keep הוא ״לשמור״.`}),
  scene: {
    who: "Tom · a new friend",
    intro: "תום מזמין אותך לסוף שבוע. ענה לו במשפטים, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: to אחרי want, need ו־decide, ו־ing אחרי enjoy ואחרי מילים קטנות.",
    q: [
      {e:"Hey! What do you want to do this weekend?", h:"ענה שאתה רוצה לצאת מהעיר.", m:"I want to get out of the city."},
      {e:"Great. Do you enjoy hiking?", h:"ענה שכן, אתה נהנה ללכת ברגל, אבל לא בחום.", m:"Yes, I enjoy walking, but not in the heat."},
      {e:"How about camping by the lake?", h:"אמור שזה נשמע כיף, אבל אתה לא טוב בהקמת אוהלים.", m:"That sounds fun, but I'm not good at building a tent."},
      {e:"No problem. Do you mind cooking?", h:"ענה שלא אכפת לך, אתה אוהב לבשל.", m:"I don't mind cooking. I love it."},
      {e:"Perfect. When do you want to leave?", h:"ענה שאתה צריך לסיים לעבוד קודם, ושאתה מקווה לצאת בארבע.", m:"I need to finish working first. I hope to leave at four."},
      {e:"Is there anything else?", h:"בקש ממנו לא לשכוח להביא קפה.", m:"Yes. Please don't forget to bring coffee."}
    ]
  }
});
