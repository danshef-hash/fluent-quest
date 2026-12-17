/* World 3, a bridge to world 4 (must have / might have done): how sure you are about now and about the future, before the same words go back to the past. */
window.UNITS.push({
  id: "u3i", world: 3, order: 6, bridge: 1,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "אולי, בטח, לא יכול להיות",
  story: "הבוס לא ענה לך יומיים. אולי הוא בחופש. הוא בטח עסוק. לא יכול להיות שהוא כועס. בעברית מוסיפים ״אולי״ ו״בטח״ לפני המשפט. באנגלית מחליפים מילה אחת ליד הפועל, והיא אומרת כמה אתה בטוח.",
  goals: [
    "לומר שמשהו אפשרי: It might rain. She may be late.",
    "להשתמש ב־maybe במקום הנכון: Maybe he's sick.",
    "להסיק מסקנה: You must be tired. He must know her.",
    "לפסול אפשרות: It can't be true. That can't be Dana."
  ],
  coach: "World 3 (B1) bridge unit: degrees of certainty about the present and the future. might / may + base verb for possibility (might not), maybe / perhaps at the start of a full sentence, could as an alternative; must + be / verb for a logical conclusion about now, can't for 'impossible' (not mustn't), must be + -ing. Typical Hebrew-speaker errors: 'It might to rain', 'He maybe is sick', 'It can be that he is sick', 'might be rain', 'He mustn't be at home' for can't, 'He must to be tired', 'It must be that he is tired', using will surely / for sure where must be is natural. Do not go into must have done / might have done: that is world 4.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "mby",
    name: "אולי: might, may, maybe",
    tag: "It might rain. / She may be late. / Maybe he's sick.",
    goal: "לומר שמשהו אפשרי, בלי להתחייב.",
    train: [["It","subj","מי"],["might","be","אולי"],["rain","v","פועל בבסיס"]],
    hint: ["might צמודה לפועל, ואחריה פועל כמו במילון, בלי to","maybe באה לפני משפט שלם: Maybe he's sick","שלילה: might not. לא don't might"],
    dis: ["maybe","may","to","be"],
    altl: "כמה בטוח",
    alt: k => { if (/^Maybe$/.test(k)) return [["Might", "might צמודה לפועל ולא פותחת משפט רגיל. לפני משפט שלם אומרים Maybe."], ["It can be", "״יכול להיות ש…״ הוא מילה אחת: Maybe, ואחריה המשפט."]];
      const [h, ...r] = k.split(" "), n = r[0] === "not", b = (n ? r.slice(1) : r).join(" ");
      return n ? [[`don't ${h} ${b}`, `השלילה של ${h} היא not אחריה, בלי don't: ${k}.`], [`${h} not to ${b}`, `אחרי ${h} אין to, גם לא בשלילה: ${k}.`]]
        : [[`${h} to ${b}`, `אחרי ${h} הפועל בא מיד, בלי to: ${k}.`], [`maybe ${b}`, `maybe לא נצמדת לפועל. היא באה לפני משפט שלם. ליד הפועל אומרים ${h}: ${k}.`]]; },
    altn: k => k === "Maybe" ? "״אולי״ לפני משפט שלם ורגיל." : / not /.test(k + " ") ? "״אולי לא…״. not באה אחרי המילה הקטנה." : "״אולי״ שצמודה לפועל. הפועל שאחריה נקי, עם כל אדם.",
    chunks: FQ_ROWS("e h n", `
It might rain.|אולי ירד גשם.|אין מילה נפרדת לעתיד. might כבר פתוחה קדימה.
I might be late.|אולי אאחר.|הודעה שימושית מאוד. be מתחברת לתיאור late.
She may know.|אולי היא יודעת.|know בלי s, כי אחרי may הפועל תמיד נקי.
Maybe he's sick.|אולי הוא חולה.|maybe היא מילה אחת, לפני משפט שלם ורגיל.
I might not come.|אולי לא אבוא.|not אחרי might. בדיבור כמעט לא מקצרים אותה.
You may be right.|אולי אתה צודק.|דרך מנומסת לא להתווכח ולא להסכים לגמרי.
We could try again.|אפשר לנסות שוב.|could היא אפשרות, ונשמעת כמו הצעה עדינה.`),
    sections: [
      {h:"מה זה אומר", p:[
        "כשאתה לא בטוח, might ו־may אומרות ״אולי״: It might rain (אולי ירד גשם). She may be at home (אולי היא בבית). הן מתאימות גם לעכשיו וגם לעתיד.",
        "ההבדל ביניהן קטן. בדיבור might נפוצה יותר. may רשמית יותר, ומופיעה הרבה בכתיבה ובהוראות: Side effects may include headaches (תופעות לוואי עשויות לכלול כאבי ראש)."]},
      {h:"איך בונים את זה", p:[
        "§מי + might / may + פועל בבסיס → He might know the answer.",
        "§מי + might / may + be + תיאור או מקום → She may be at work.",
        "כמו אחרי can ו־will, שום דבר לא משתנה: בלי s, בלי to ובלי ing."]},
      {h:"maybe: אותה משמעות, מקום אחר", p:[
        "maybe היא לא מילה קטנה של הפועל. היא עומדת לפני משפט שלם, והמשפט נשאר רגיל: Maybe he's at work (אולי הוא בעבודה). Maybe it'll rain (אולי ירד גשם).",
        "שים לב לכתיב. maybe במילה אחת היא ״אולי״. may be בשתי מילים הן may ועוד be: He may be at work."]},
      {h:"שלילה ושאלה", p:[
        "השלילה היא might not או may not, ו־not באה תמיד אחרי המילה הקטנה: I might not finish today (אולי לא אסיים היום). המשפט לא אומר שלא תסיים, אלא שאולי לא.",
        "שאלה עם might נדירה בדיבור. במקומה שואלים Do you think…? למשל Do you think it'll rain? (אתה חושב שירד גשם?)"]},
      {h:"סולם הביטחון", p:[
        "It will rain: בטוח. It'll probably rain: כנראה. It might rain: אולי. It might not rain: אולי לא. It won't rain: בטוח שלא. בוחרים לפי כמה אתה בטוח, ולא לפי כמה אתה רוצה."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״אולי״ בעברית יכולה לשבת כמעט בכל מקום במשפט: ״אולי הוא חולה״, ״הוא אולי חולה״. לכן יוצא He maybe is sick. באנגלית בוחרים אחת משתי דרכים: Maybe he's sick, או He might be sick.",
        "ו״יכול להיות ש…״ מפתה לומר It can be that. באנגלית אומרים פשוט maybe או might."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I will come: התחייבות. I might come: אל תבנה עליי. אם אתה באמת מתכוון לבוא, אל תגיד might מתוך נימוס, כי ישמעו ״כנראה שלא״."]}
    ],
    bridges: FQ_ROWS("h e n", `
אולי ירד גשם|It might rain.|might מחליפה גם את ״אולי״ וגם את העתיד.
אולי הוא חולה|Maybe he's sick.|maybe לפני משפט רגיל. אפשר גם He might be sick.
אולי לא אגיע|I might not make it.|not אחרי might, בלי don't ובלי won't.
יכול להיות שהיא יודעת|She may know.|״יכול להיות ש״ הופך למילה אחת ליד הפועל.
אולי נלך לים|We might go to the beach.|תוכנית פתוחה. החלטה סגורה היא We're going to.
אולי כדאי לשאול|Maybe we should ask.|maybe מרככת עצה, ו־should נשארת במקומה.`),
    pairs: FQ_PAIRS(`
=He might be sick.|אולי הוא חולה.|Maybe he's sick.|אולי הוא חולה.|אותה משמעות בשני מקומות. might צמודה לפועל, ו־maybe באה לפני משפט שלם עם is.
It will rain.|ירד גשם.|It might rain.|אולי ירד גשם.|רק המילה הקטנה התחלפה, והביטחון ירד ממאה אחוז לחמישים.
I might go.|אולי אלך.|I can go.|אני יכול ללכת.|might אומרת שלא החלטתי. can אומרת שאין לי בעיה ללכת. בעברית ״יכול להיות״ ו״יכול״ דומים, ולכן מתבלבלים.
I might not come.|אולי לא אבוא.|I can't come.|אני לא יכול לבוא.|הראשון משאיר דלת פתוחה, ואולי עוד תבוא. השני סוגר אותה, כי אין אפשרות.`),
    examples: FQ_EX(`
It {might rain} tonight.|אולי ירד גשם הלילה.|daily
She {might be} at home.|אולי היא בבית.|home
I {might not come} tomorrow.|אולי לא אבוא מחר.|friends
{Maybe} he's sick.|אולי הוא חולה.|feel
We {might go} to the beach.|אולי נלך לים.|fun
He {may know} the answer.|אולי הוא יודע את התשובה.|learn
The train {might be} late.|אולי הרכבת תאחר.|travel
{Maybe} they forgot.|אולי הם שכחו.|friends
I {might need} your help.|אולי אצטרך את העזרה שלך.|work
You {may be} right.|אולי אתה צודק.|feel
It {might not work}.|אולי זה לא יעבוד.|tech
We {might buy} a new car.|אולי נקנה מכונית חדשה.|daily
{Maybe} it's in the other bag.|אולי זה בתיק השני.|home
She {might call} you later.|אולי היא תתקשר אליך אחר כך.|friends
The shop {may be} closed.|אולי החנות סגורה.|food
I {might have} time on Friday.|אולי יהיה לי זמן ביום שישי.|work|have כאן היא ״יש לי״, פועל רגיל אחרי might.
Take a jacket because it {might get} cold.|קח מעיל, כי אולי יהיה קר.|travel
{Maybe} we should ask someone.|אולי כדאי שנשאל מישהו.|travel
He {might not like} the food.|אולי הוא לא יאהב את האוכל.|food
There {might be} a problem with the phone.|אולי יש בעיה בטלפון.|tech|There is הופך ל־There might be: ״אולי יש״.
My parents {might visit} us this summer.|אולי ההורים שלי יבקרו אותנו בקיץ.|home
The test {may be} easier this time.|אולי המבחן יהיה קל יותר הפעם.|learn
{Maybe} I'm wrong.|אולי אני טועה.|feel
This game {might be} fun.|אולי המשחק הזה יהיה כיף.|fun
+The client {might reject} our proposal.|אולי הלקוח ידחה את ההצעה שלנו.|work
+Prices {may rise} again next quarter.|אולי המחירים יעלו שוב ברבעון הבא.|work
+We {might have to} postpone the launch.|אולי נצטרך לדחות את ההשקה.|work
+The update {may cause} unexpected errors.|העדכון עלול לגרום לשגיאות לא צפויות.|tech|may מתאימה לאזהרות. בעברית רשמית זה ״עלול״ או ״עשוי״.
+{Maybe} the instructions weren't clear enough.|אולי ההוראות לא היו מספיק ברורות.|learn
+She {might not agree} with your conclusion.|אולי היא לא תסכים עם המסקנה שלך.|learn
+The flight {might be} cancelled because of the storm.|אולי הטיסה תבוטל בגלל הסערה.|travel
+This solution {may not be} practical in the long run.|אולי הפתרון הזה לא מעשי לטווח הארוך.|tech`)
  },
  {
    id: "bet",
    name: "בטח, לא יכול להיות: must be, can't be",
    tag: "You must be tired. / It can't be true.",
    goal: "להסיק מסקנה ממה שרואים, ולפסול מה שלא הגיוני.",
    train: [["You","subj","מי"],["must be","be","בטח"],["tired","adv","המסקנה"]],
    hint: ["יש לך סימן? must be: ״הוא בטח…״","ההפך הוא can't be: ״לא יכול להיות ש…״. לא mustn't","אחרי must ו־can't הפועל נקי, בלי to"],
    dis: ["mustn't","to","is","should"],
    altl: "המסקנה",
    alt: k => { const [h, ...r] = k.split(" "), b = r.join(" ");
      return h === "can't" ? [["mustn't " + b, `mustn't היא איסור: ״אסור״. ״לא יכול להיות ש…״ הוא can't: ${k}.`], ["can't to " + b, `אחרי can't הפועל בא מיד, בלי to: ${k}.`]]
        : [["must to " + b, `אחרי must הפועל בא מיד, בלי to: ${k}.`], [b === "be" ? "must is" : "must " + (b === "have" ? "has" : b.replace(/^be /, "is ").replace(/^(know|live|love|like|feel|work|cost|need|think|mean|take|want)/, m => m + "s")), `אחרי must הפועל נשאר כמו במילון, עם כל אדם: ${k}.`]]; },
    altn: k => /^can't/.test(k) ? "״לא יכול להיות ש…״. הסימנים אומרים שזה לא אפשרי." : "״בטח״: מסקנה ממה שרואים או יודעים, לא חובה.",
    chunks: FQ_ROWS("e h n", `
You must be tired.|אתה בטח עייף.|רואים סימן ומסיקים. זה גם משפט של אכפתיות.
You must be Dana.|את בטח דנה.|כך פונים למי שמזהים לפי תיאור, בלי לשאול.
It can't be true.|לא יכול להיות שזה נכון.|can't פוסלת. mustn't היא איסור, ולא מתאימה כאן.
There must be a mistake.|בטח יש טעות.|דרך מנומסת לומר שמשהו לא מסתדר, למשל בחשבון.
You must be kidding!|אתה בטח צוחק!|ביטוי קבוע להפתעה, לטובה או לרעה.
He must know her.|הוא בטח מכיר אותה.|מתאים גם לפועל רגיל, ולא רק ל־be.
That can't be right.|לא יכול להיות שזה נכון.|ביטוי קבוע כשמספר, מחיר או תשובה נראים מוזרים.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בעולם 2 למדת ש־must היא ״חייב״. יש לה עבודה שנייה: מסקנה. אתה רואה חבר מפהק ואומר You must be tired (אתה בטח עייף). אף אחד לא מחייב אותו להיות עייף. אתה רק מסיק.",
        "ההפך הוא can't: משהו לא מסתדר עם מה שאתה יודע. He can't be at home, his car isn't here (לא יכול להיות שהוא בבית, המכונית שלו לא פה)."]},
      {h:"איך בונים את זה", p:[
        "§מי + must / can't + be + תיאור או מקום → She must be at work.",
        "§מי + must + פועל בבסיס → He must love his job."]},
      {h:"איך יודעים: חובה או מסקנה", p:[
        "לפי מה שבא אחריה. פעולה שאפשר לבחור, ולכן חובה: You must call him (אתה חייב להתקשר אליו). מצב שלא בוחרים, ולכן מסקנה: You must be hungry (אתה בטח רעב). You must know the answer (אתה בטח יודע את התשובה)."]},
      {h:"מה קורה עכשיו, ויש", p:[
        "למסקנה על פעולה באמצע מוסיפים be ו־ing: He isn't answering. He must be driving (הוא לא עונה. הוא בטח נוהג).",
        "ו״בטח יש״ הוא There must be: There must be another way (בטח יש דרך אחרת)."]},
      {h:"כל הסולם ביחד", p:[
        "הדלת נעולה והאור כבוי. He can't be at home: בטוח שלא. He might be at home: אולי. He must be at home: בטח כן. He's at home: ראיתי אותו."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״בטח״ ו״כנראה״ הן מילים נפרדות בעברית, והפועל לא משתנה. לכן אומרים He's for sure tired או Sure he is tired. שניהם מובנים, ולא טבעיים. המסקנה יושבת במילה הקטנה: He must be tired.",
        "ומכיוון שהשלילה של must היא mustn't, קל לומר It mustn't be true. אבל mustn't היא ״אסור״. ״לא יכול להיות״ הוא can't."]},
      {h:"מה דובר אנגלית שומע", p:[
        "You must be tired נשמע חם: שמתי לב אליך. You must be tired? בטון של שאלה נשמע פחות טבעי, כי המשפט הוא מסקנה ולא שאלה. רוצה לשאול? Are you tired?"]}
    ],
    bridges: FQ_ROWS("h e n", `
אתה בטח רעב|You must be hungry.|״בטח״ נכנסת למילה הקטנה, ליד be.
לא יכול להיות שהיא בת ארבעים|She can't be forty.|can't פוסלת את האפשרות. ה״ש…״ לא מתורגמת.
הוא בטח עובד עכשיו|He must be working now.|פעולה באמצע: must be ואחריו ing.
בטח יש דרך אחרת|There must be another way.|״יש״ הוא There is, ועם מסקנה There must be.
זה בטח עולה הרבה|It must cost a lot.|כאן cost בלי s, כי היא באה אחרי must.
אתה לא רציני!|You can't be serious!|בעברית זו קביעה. באנגלית: לא יכול להיות שאתה רציני.`),
    pairs: FQ_PAIRS(`
You must be at work at eight.|אתה חייב להיות בעבודה בשמונה.|It's eight. You must be at work.|שמונה. אתה בטח בעבודה.|אותן מילים ושתי משמעויות. הראשון כלל, והשני מסקנה מהשעון. ההקשר מכריע.
He can't be at home.|לא יכול להיות שהוא בבית.|He mustn't be at home.|אסור לו להיות בבית.|can't פוסלת אפשרות, ו־mustn't אוסרת. זה הבלבול הנפוץ ביותר כאן.
She must be tired.|היא בטח עייפה.|She might be tired.|אולי היא עייפה.|must כשיש סימן ברור, כמו פיהוק. might כשרק מנחשים.
He must be working.|הוא בטח עובד. (עכשיו)|He must work a lot.|הוא בטח עובד הרבה. (בדרך כלל)|ing מדברת על הרגע הזה, והפועל הנקי על הרגל. בדיוק כמו בהווה רגיל.`),
    examples: FQ_EX(`
You {must be} tired.|אתה בטח עייף.|feel
It {can't be} true.|לא יכול להיות שזה נכון.|friends
He {must be} at work.|הוא בטח בעבודה.|work
That {can't be} the right address.|לא יכול להיות שזו הכתובת הנכונה.|travel
She {must know} him.|היא בטח מכירה אותו.|friends
You {must be} hungry after the trip.|אתה בטח רעב אחרי הנסיעה.|food
This {must be} your brother.|זה בטח אח שלך.|friends
It {can't be} nine already!|לא יכול להיות שכבר תשע!|daily
There {must be} a mistake in the bill.|בטח יש טעות בחשבון.|food
He {must have} a lot of money.|בטח יש לו הרבה כסף.|work|have אחרי must נשארת have, גם עם he.
You {can't be} serious!|לא יכול להיות שאתה רציני!|feel
They {must live} near here.|הם בטח גרים קרוב לפה.|daily
The kids {must be} asleep.|הילדים בטח ישנים.|home
That {can't be} the correct answer.|לא יכול להיות שזו התשובה הנכונה.|learn
It {must be} cold outside.|בטח קר בחוץ.|travel
He isn't answering, so he {must be driving}.|הוא לא עונה, אז הוא בטח נוהג.|tech|מסקנה על פעולה באמצע: must, be, ואז ing.
Your keys {must be} somewhere.|המפתחות שלך בטח באיזה מקום.|home
That {can't be} easy.|זה בטח לא קל.|feel|״בטח לא״ הוא can't be. must not be קיים, ונשמע פחות חד.
This game {must be} very old.|המשחק הזה בטח ישן מאוד.|fun
She {must love} her job.|היא בטח אוהבת את העבודה שלה.|work
The battery {must be} dead.|הסוללה בטח ריקה.|tech
You {must be} Dana, the new teacher.|את בטח דנה, המורה החדשה.|work
This phone {can't be} new.|לא יכול להיות שהטלפון הזה חדש.|tech
The movie {must be} good because everyone loves it.|הסרט בטח טוב, כי כולם אוהבים אותו.|fun
+The negotiations {must be} extremely stressful.|המשא ומתן בטח מלחיץ מאוד.|work
+These figures {can't be} accurate.|לא יכול להיות שהמספרים האלה מדויקים.|work
+There {must be} a simpler explanation.|בטח יש הסבר פשוט יותר.|learn
+She {must feel} frustrated with the delays.|היא בטח מתוסכלת מהעיכובים.|feel
+The company {must be losing} money on this product.|החברה בטח מפסידה כסף על המוצר הזה.|work
+Teaching thirty kids at once {can't be} simple.|לא יכול להיות שפשוט ללמד שלושים ילדים בבת אחת.|learn
+The server {must be} overloaded again.|השרת בטח שוב עמוס מדי.|tech
+Raising three children alone {must take} enormous strength.|לגדל שלושה ילדים לבד בטח דורש כוח עצום.|home`)
  }
  ],
  traps: FQ_ASK("trap", {mby: `
אולי ירד גשם.|It might rain.|It might to rain.|It maybe rain.|אחרי might הפועל בא מיד ונקי, כמו אחרי can ו־will. maybe היא מילה אחרת: היא באה לפני משפט שלם, Maybe it'll rain, ולא נצמדת לפועל.
אולי הוא חולה.|Maybe he's sick.|He maybe sick.|Maybe he sick.|״חולה״ הוא תיאור, ולכן צריך is. maybe לא מחליפה אותו. אפשר גם בדרך השנייה: He might be sick, ושם be מחליפה את is. בשתי הדרכים יש פועל אחד, לא אפס.
אולי לא אבוא.|I might not come.|I don't might come.|I might don't come.|might היא מילה קטנה, והיא עושה את השלילה לבד: might not. don't לא עומדת לידה, לא לפניה ולא אחריה. כך גם עם can ו־will: can not, will not.
יכול להיות שהיא יודעת.|She might know.|It can be that she knows.|She can be know.|״יכול להיות ש…״ לא מתורגם מילה במילה. באנגלית זו מילה אחת ליד הפועל: might או may. can be know הוא שני פעלים בלי חיבור ביניהם.
אולי היא תאחר.|She may be late.|She maybe late.|She may late.|may be בשתי מילים: may ועוד הפועל be, כי late הוא תיאור. maybe במילה אחת באה לפני משפט: Maybe she'll be late. בלי be אין פועל במשפט.`, bet: `
אתה בטח עייף.|You must be tired.|You must tired.|You must to be tired.|״עייף״ הוא תיאור, ולכן צריך be אחרי must. בלי be אין פועל במשפט. to מיותרת, כי אחרי must הפועל בא מיד, כמו אחרי can ואחרי will.
לא יכול להיות שזה נכון.|It can't be true.|It mustn't be true.|It can't to be true.|״לא יכול להיות״ פוסל אפשרות, ולכן can't. mustn't פירושה ״אסור״, ומתאימה לכללים: You mustn't smoke here. אחרי can't אין to.
הוא בטח מכיר אותה.|He must know her.|He must knows her.|He must be know her.|אחרי must הפועל נקי, גם עם he, ולכן בלי s. be לא נחוץ, כי know הוא כבר פועל. must be מתאים לפני תיאור, לפני מקום או לפני ing.
הוא בטח נוהג עכשיו.|He must be driving.|He must driving.|He must is driving.|פעולה באמצע בנויה מ־be ומ־ing. אחרי must הצורה של be היא be, ולא is. בלי be ה־ing נשארת בלי חיבור: He must driving לא קיים.
בטח יש טעות.|There must be a mistake.|It must be a mistake here.|Must there is a mistake.|״יש״ הוא There is, ועם מסקנה is הופכת ל־must be. It must be a mistake פירושו ״זו בטח טעות״, משפט אחר. must באה אחרי There, ולא לפניו.`}),
  choose: FQ_ASK("choose", {mby: `
___ she's at the gym.|Maybe|Might|May|התשובה: Maybe. אחרי המקום הריק בא משפט שלם, עם is. might ו־may צמודות לפועל: She might be at the gym.
We might ___ a bigger apartment next year.|rent|to rent|renting|התשובה: rent. אחרי might הפועל נקי. to rent ו־renting באים אחרי פעלים אחרים, כמו want ו־enjoy.
I'm not sure. I ___ come, but don't wait for me.|might|will|must|התשובה: might. I'm not sure אומר שזו רק אפשרות. will היא התחייבות, והיא לא מתאימה למי שלא בטוח. must היא חובה.
He might ___ know about the party, so don't say anything.|not|don't|doesn't|התשובה: not. השלילה של might היא not. don't ו־doesn't לא עומדות ליד מילה קטנה כזאת, גם לא ליד can או will.
The keys may ___ in the car.|be|are|is|התשובה: be. אחרי may הפועל תמיד כמו במילון, ו־be היא הצורה הזאת של are ושל is. שתיהן לא באות אחרי מילה קטנה.
Bring some water. It might ___ hot.|get|gets|got|התשובה: get. אחרי might הפועל נקי, בלי s ובלי עבר. get hot הוא ״להתחמם״, ולכן לא צריך כאן be.
There ___ be traffic, so leave early.|might|maybe|can to|התשובה: might. ״אולי יהיו פקקים״: There might be. maybe באה לפני המשפט כולו, ו־can to לא קיים.`, bet: `
You've worked for twelve hours! You ___ be exhausted.|must|can't|mustn't|התשובה: must. שתים־עשרה שעות הן סימן ברור, ולכן ״אתה בטח״. can't היה פוסל, ו־mustn't היה אוסר.
He ___ be in Paris. I saw him here an hour ago.|can't|must|might|התשובה: can't. ראיתי אותו כאן, ולכן זה לא אפשרי. must ו־might היו משאירים את האפשרות פתוחה.
Her house is huge. She must ___ rich.|be|is|to be|התשובה: be. אחרי must הפועל כמו במילון, וזו be. is לא באה אחרי must, ו־to מיותרת, כי must מתחברת ישר לפועל.
The light is on. Someone must be ___ in there.|working|work|works|התשובה: working. פעולה באמצע, ולכן be ועוד ing. work ו־works לא באים אחרי be. הם היו מתאימים ישר אחרי must.
A coffee for fifty dollars? That ___ be right!|can't|mustn't|must|התשובה: can't. המחיר לא הגיוני, ולכן ״לא יכול להיות״. mustn't היא ״אסור״, ו־must הייתה מאשרת.
He speaks five languages. He must ___ learning them.|love|loves|to love|התשובה: love. אחרי must הפועל נקי, גם עם he. loves עם s מתאים רק כש־he צמוד לפועל, ו־to לא באה אחרי must.
The door is locked. There ___ be a key somewhere.|must|is|has|התשובה: must. ״בטח יש מפתח״: There must be. is לא באה לפני be, ו־has לא מתאימה אחרי There: ״יש״ כזה הוא תמיד be.`}),
  meaning: FQ_ASK("meaning", {mby: `
I might as well go.|כבר עדיף שאלך|אולי גם אני אלך|אני הולך בכל מחיר|might as well הוא ביטוי קבוע: אין סיבה לא לעשות את זה. ״אולי גם אני אלך״ הוא I might go too.
That may be, but I still disagree.|ייתכן, אבל אני עדיין לא מסכים|זה אפשרי, ולכן אני מסכים|אולי אני לא אסכים|That may be מקבל את הנקודה של השני בלי לוותר. אחר כך בא but. זה שימושי מאוד בוויכוח מנומס או בישיבה.
She might have a point.|אולי יש משהו במה שהיא אומרת|אולי יש לה נקודה על החולצה|אולי היא תצביע|have a point הוא ״לומר משהו נכון״. have כאן היא ״יש לה״, פועל רגיל אחרי might. point היא כאן נקודה בוויכוח.`, bet: `
You must be joking.|אתה בטח צוחק|אתה חייב לספר בדיחה|מותר לך לצחוק|מסקנה, ולא חובה: be joking היא פעולה באמצע. ״אתה חייב לספר״ הוא You have to tell a joke, עם פעולה שאפשר לבחור.
It can't hurt to ask.|לא יזיק לשאול|אסור לשאול|כואב לשאול|can't hurt: לא יכול להיות שזה יזיק, ולכן כדאי לנסות. ״אסור לשאול״ הוא You mustn't ask, עם mustn't.
This must be the place.|זה בטח המקום|המקום הזה חובה|אני חייב את המקום הזה|מסקנה לפי סימנים, למשל שלט או כתובת. ״חובה לבקר״ הוא You must visit this place, ושם must היא חובה.`}),
  scene: {
    who: "Mark · waiting at the airport",
    intro: "אתה ומרק מחכים לנינה בשדה התעופה, והיא לא מגיעה. נחשו יחד מה קרה. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: might כשמנחשים, must כשיש סימן, ו־can't כשזה לא הגיוני.",
    q: [
      {e:"Where is Nina? The flight landed an hour ago.", h:"אמור שאולי היא מחכה למזוודות.", m:"She might be waiting for her bags."},
      {e:"For an hour? Is her phone on?", h:"אמור שהיא לא עונה, והסוללה בטח ריקה.", m:"She isn't answering. Her battery must be dead."},
      {e:"Is that her, over there?", h:"אמור שלא יכול להיות, לנינה יש שיער קצר.", m:"That can't be her. Nina has short hair."},
      {e:"Maybe she's outside.", h:"אמור שאולי הוא צודק, והצע לבדוק.", m:"You may be right. Let's check."},
      {e:"You look terrible, by the way.", h:"ענה שאתה עייף, ואולי תקנה קפה.", m:"I'm tired. I might buy a coffee."},
      {e:"Look! There she is, with three huge bags!", h:"אמור שהיא בטח עייפה מאוד.", m:"Finally! She must be exhausted."}
    ]
  }
});
