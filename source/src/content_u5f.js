/* World 5, a bridge above World 4: a past that changes the present (and the other way round), and preferences about myself and about others. */
window.UNITS.push({
  id: "u5f", world: 5, order: 2, bridge: 1,
  chapter: "עולם 5 · המקצוען",
  title: "אילו אז, היום אחרת",
  story: "משקיעה שואלת: ״ואם הייתם מתחילים לפני שנה, איפה הייתם היום?״. זו שאלה עם שני זמנים: תנאי בעבר, תוצאה עכשיו. ואחריה: ״אתם מעדיפים שאגיד את זה בעדינות?״. למשפטים כאלה אין תבנית אחת מוכנה. מרכיבים אותם משני חלקים שכבר הכרת.",
  goals: [
    "לומר איך עבר אחר היה משנה את ההווה: If I had studied law, I would be a lawyer now.",
    "לומר איך אופי או מצב קבוע שינה את העבר: If I were braver, I would have said yes.",
    "לומר מה אתה מעדיף: I'd rather stay. I'd rather not say.",
    "לומר מה אתה מעדיף שאחרים יעשו, ומה כבר הגיע הזמן לעשות: I'd rather you waited. It's time we left."
  ],
  coach: "World 5 (C1) bridge unit: mixed conditionals: past condition with present result (If I had taken that job, I would be in Berlin now) and general or present condition with past result (If I weren't so shy, I would have asked her), choosing each half by its own time; would rather + base verb, would rather not, would rather … than …, would rather + person + past form for a wish about someone else now or in the future, it's (high / about) time + person + past form. Typical Hebrew-speaker errors: 'If I would have studied', 'I would been', mixing will into the result, 'I'd rather to stay', 'I prefer that you will wait', 'It's time that we will go', 'then' for than. American speech also allows 'I'd rather you wait'; do not mark it as a serious mistake.",
  ctx: window.FQ_CTX,
  mission: "w5",
  tools: [
  {
    id: "mix",
    name: "עבר אחר, היום אחר: If I had…, I would be…",
    tag: "If I had studied law, I'd be a lawyer now.",
    goal: "לחבר תנאי מזמן אחד לתוצאה מזמן אחר.",
    train: [["If I had saved,","adv","תנאי בעבר"],["I","subj","מי"],["would be","be","התוצאה, היום"],["rich","rest","now"]],
    hint: ["שואלים על כל חצי לבד: מתי הוא?","תנאי בעבר: If I had studied. תוצאה עכשיו: I would be","תנאי קבוע: If I were braver. תוצאה בעבר: I would have said yes"],
    dis: ["will","would have","was","have"],
    altl: "החצי הזה",
    alt: (k, s) => { const p = k.split(" "), h3 = new RegExp("\\b(he|she|it) " + k.split(" ")[0], "i").test(s) ? "has" : "have", PAST = {knew:"know",lived:"live",spoke:"speak",had:"have",trusted:"trust",cared:"care",understood:"understand",liked:"like"};
      if (/^would/.test(k)) { const n = /n't/.test(p[0]), r = p.slice(1).join(" "); return [[(n ? "won't " : "will ") + r, `זו תוצאה מדומיינת, ולא משהו שיקרה, ולכן ${p[0]} ולא ${n ? "won't" : "will"}.`], [p[0] + " to " + r, `אחרי ${p[0]} הפועל בא מיד, בלי to: ${k}.`]]; }
      if (/^had(n't)? \w/.test(k)) { const n = /n't/.test(p[0]), r = p.slice(1).join(" "); return [[(n ? "wouldn't have " : "would have ") + r, `בתוך החצי של if לא באה would. תנאי שלא קרה בעבר הוא ${k}.`], [h3 + (n ? "n't " : " ") + r, `${h3} מדברת על משהו שאולי קרה. כאן זה לא קרה, ולכן ${k}.`]]; }
      if (/^were(n't)?$/.test(k)) { const n = /n't/.test(k); return [[n ? "won't be" : "will be", `אחרי if לא באה will. כשמדמיינים מצב אחר אומרים ${k}.`], [n ? "wouldn't be" : "would be", `would שייכת לחצי של התוצאה. בחצי של if אומרים ${k}.`]]; }
      if (/^didn't/.test(k)) { const r = p.slice(1).join(" "); return [["wouldn't " + r, `would שייכת לחצי של התוצאה. בחצי של if אומרים ${k}.`], ["won't " + r, `אחרי if לא באה will. כשמדמיינים מצב אחר אומרים ${k}.`]]; }
      const b = PAST[k]; return [["would " + b, `would שייכת לחצי של התוצאה. בחצי של if אומרים ${k}.`], ["will " + b, `אחרי if לא באה will. כשמדמיינים מצב אחר אומרים ${k}.`]]; },
    altn: k => /^would/.test(k) ? (/ have \w/.test(k) ? "התוצאה בעבר: מה היה קורה אז." : "התוצאה עכשיו: איך זה היה היום.") : /^had(n't)? \w/.test(k) ? "התנאי בעבר: משהו שלא קרה, או שקרה ואתה מדמיין שלא." : "התנאי הקבוע: איך הדברים היו, אילו היו אחרת בכלל.",
    chunks: FQ_ROWS("e h n", `
If I had known, I wouldn't be here.|אילו ידעתי, לא הייתי פה.|הידיעה שייכת לעבר, וה״פה״ שייך לעכשיו. כל חצי מקבל את הזמן שלו.
I'd be rich by now.|כבר הייתי עשיר.|by now מסמנת שהתוצאה היא היום, ולכן would be ולא would have been.
If it weren't for you...|אלמלא אתה…|מצב שנכון עד עכשיו. אפשר להמשיך גם להיום וגם לעבר.
If I hadn't met her...|אילו לא פגשתי אותה…|פתיחה טבעית לסיפור חיים: I wouldn't be living here.
knowing what I know now|עם מה שאני יודע היום|מחליף את כל החצי של if, ונשמע מאוד טבעי: Knowing what I know now, I would have waited.
If I were you, I would have left.|במקומך הייתי עוזב. (אז)|״במקומך״ הוא תנאי קבוע, והעזיבה הייתה צריכה לקרות בעבר.
we wouldn't be having this conversation|לא היינו מנהלים את השיחה הזאת|תוצאה שקורה ממש עכשיו, ולכן be ואז ing.`),
    sections: [
      {h:"מה זה אומר", p:[
        "עד עכשיו שני החצאים היו באותו זמן. דמיון על עכשיו: If I had time, I would help (אילו היה לי זמן, הייתי עוזר). דמיון על העבר: If I had known, I would have helped (אילו ידעתי, הייתי עוזר אז).",
        "בחיים הזמנים מתערבבים. החלטה מלפני עשר שנים קובעת איפה אתה היום: If I had stayed in Haifa, I would be a nurse now (אילו נשארתי בחיפה, הייתי היום אח)."]},
      {h:"עבר ששינה את ההווה", p:[
        "§If + מי + had + הצורה השלישית, + מי + would + פועל בבסיס → If we had left earlier, we would be there now.",
        "הסימן הוא מילה של עכשיו בחצי השני: now, today, by now, still. בלעדיה השומע יחכה לתוצאה בעבר."]},
      {h:"מצב קבוע ששינה את העבר", p:[
        "§If + מי + past form, + מי + would have + הצורה השלישית → If I were taller, I would have made the team.",
        "כאן התנאי לא קרה ביום אחד. הוא נכון תמיד: אופי, גובה, שפה, מקום מגורים. If she spoke Spanish, they would have hired her (אילו דיברה ספרדית, היו מקבלים אותה לעבודה)."]},
      {h:"איך בוחרים", p:[
        "לא צריך לזכור תבנית שלישית ורביעית. שואלים על כל חצי לבד: מתי הוא? עבר, או עכשיו ותמיד. אחר כך כל חצי מקבל את הצורה שלו, בלי קשר לחצי השני.",
        "אפשר גם להפוך את הסדר, ואז אין פסיק: I would be a lawyer now if I had finished my degree (הייתי היום עורך דין אילו סיימתי את התואר)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״הייתי״ עושה את כל העבודה: ״אם הייתי לומד, הייתי רופא״. אין שום סימן אם מדובר באז או בהיום. באנגלית שתי ה״הייתי״ האלה נראות אחרת: had studied, would be.",
        "ומי שלמד היטב את would have ממשיך איתה אוטומטית: I would have been a doctor today. השומע יבין, אבל ה־today מבקש would be."]},
      {h:"מה דובר אנגלית שומע", p:[
        "If I had slept, I wouldn't have been tired: אתה מספר על אתמול. If I had slept, I wouldn't be tired: אתה עייף עכשיו, ואולי כדאי להציע לך קפה. מילה אחת מזיזה את כל הסיפור להווה."]}
    ],
    bridges: FQ_ROWS("h e n", `
אילו למדתי משפטים, הייתי היום עורך דין|If I had studied law, I would be a lawyer now.|״הייתי״ השנייה היא היום, ולכן would be.
אילו יצאנו בזמן, כבר היינו שם|If we had left on time, we would be there by now.|״כבר״ כאן הוא by now, והוא מסמן הווה.
אילו הייתי אמיץ יותר, הייתי אומר משהו|If I were braver, I would have said something.|האומץ הוא תכונה קבועה, והאמירה הייתה אז.
אלמלא פגשתי אותה, לא הייתי פה|If I hadn't met her, I wouldn't be here.|הפגישה בעבר, וה״פה״ הוא עכשיו.
אילו ידעת עברית, היית צוחק|If you knew Hebrew, you would have laughed.|ידיעת שפה היא מצב קבוע, והבדיחה כבר סופרה.
אילו לא אכלתי כל כך הרבה, לא הייתי מרגיש רע|If I hadn't eaten so much, I wouldn't feel sick.|האכילה נגמרה, וההרגשה נמשכת עכשיו.`),
    pairs: FQ_PAIRS(`
If I had slept, I wouldn't be tired.|אילו ישנתי, לא הייתי עייף. (עכשיו)|If I had slept, I wouldn't have been tired.|אילו ישנתי, לא הייתי עייף. (אתמול)|התנאי זהה. רק החצי השני אומר אם העייפות היא עכשיו או חלק מהסיפור על אתמול.
If I were rich, I would travel.|אילו הייתי עשיר, הייתי מטייל. (בכלל)|If I were rich, I would have bought it.|אילו הייתי עשיר, הייתי קונה את זה. (אז)|העושר הוא תנאי קבוע בשני המשפטים. הקנייה, לעומת הטיולים, הייתה אמורה לקרות ברגע אחד בעבר.
=If I hadn't moved, I'd still live there.|אילו לא עברתי, עדיין הייתי גר שם.|I'd still live there if I hadn't moved.|עדיין הייתי גר שם, אילו לא עברתי.|אותו משפט בסדר הפוך, ואותה משמעות. כש־if באמצע, אין פסיק.
If I know her, she'll help.|כמו שאני מכיר אותה, היא תעזור.|If I knew her, I would have asked.|אילו הכרתי אותה, הייתי מבקש.|הראשון הוא ביטוי, ואני באמת מכיר אותה. השני הוא דמיון: אני לא מכיר אותה, ולכן לא ביקשתי.`),
    examples: FQ_EX(`
If I had studied law, I {would be} a lawyer now.|אילו למדתי משפטים, הייתי היום עורך דין.|work
If we {had left} earlier, we would be there by now.|אילו יצאנו מוקדם יותר, כבר היינו שם.|travel
If I {were} braver, I would have said yes.|אילו הייתי אמיץ יותר, הייתי אומר כן.|feel
If I hadn't eaten so much, I {wouldn't feel} sick.|אילו לא אכלתי כל כך הרבה, לא הייתי מרגיש רע.|food
If she {spoke} English, they would have hired her.|אילו דיברה אנגלית, היו מקבלים אותה לעבודה.|work
If you {had saved} the file, we would have it now.|אילו שמרת את הקובץ, הוא היה אצלנו עכשיו.|tech
If I {hadn't met} my wife, I wouldn't live here.|אילו לא פגשתי את אשתי, לא הייתי גר פה.|home
If he {weren't} so lazy, he would have finished by now.|אילו לא היה כל כך עצלן, הוא כבר היה מסיים.|friends
If I had slept last night, I {wouldn't be} so tired.|אילו ישנתי הלילה, לא הייתי כל כך עייף.|feel
If we {had bought} that house, we would be rich today.|אילו קנינו את הבית ההוא, היינו היום עשירים.|home
If you {knew} my brother, you would have laughed.|אילו הכרת את אח שלי, היית צוחק.|friends
If they {had won}, they would be in the final now.|אילו ניצחו, הם היו עכשיו בגמר.|fun
If I {liked} crowds, I would have gone to the concert.|אילו אהבתי המונים, הייתי הולך להופעה.|fun
If you {had charged} your phone, it would still work.|אילו טענת את הטלפון, הוא עדיין היה עובד.|tech
If I {had listened} to you, I wouldn't be in trouble.|אילו הקשבתי לך, לא הייתי בצרות.|friends
If it {hadn't rained}, the grass would be brown now.|אילו לא ירד גשם, הדשא היה עכשיו חום.|daily
If I {had learned} to swim, I would join you.|אילו למדתי לשחות, הייתי מצטרף אליכם.|fun
If we {didn't live} so far, we would have come.|אילו לא גרנו כל כך רחוק, היינו באים.|travel
If he hadn't quit, he {would be} the manager today.|אילו לא התפטר, הוא היה היום המנהל.|work
If I {had} more patience, I would have waited.|אילו הייתה לי יותר סבלנות, הייתי מחכה.|feel
If you had followed the recipe, it {would taste} better.|אילו פעלת לפי המתכון, זה היה טעים יותר.|food
If I {hadn't failed} that test, I would be a pilot.|אילו לא נכשלתי במבחן ההוא, הייתי טייס.|learn
If she {trusted} us, she would have told us.|אילו סמכה עלינו, היא הייתה מספרת לנו.|feel
If I had grown up in London, my accent {would be} perfect.|אילו גדלתי בלונדון, המבטא שלי היה מושלם.|learn
+If we {had invested} earlier, we would own half the market.|אילו השקענו מוקדם יותר, חצי מהשוק היה שלנו.|work
+If the system {were} secure, the attack would have failed.|אילו המערכת הייתה מאובטחת, ההתקפה הייתה נכשלת.|tech
+If they had hired a lawyer, they {wouldn't be} in court now.|אילו שכרו עורכת דין, הם לא היו עכשיו בבית משפט.|work
+If schools {had adapted} sooner, fewer students would struggle today.|אילו בתי הספר הסתגלו מוקדם יותר, פחות תלמידים היו מתקשים היום.|learn
+If our margins {were} higher, we would have expanded last year.|אילו שולי הרווח שלנו היו גבוהים יותר, היינו מתרחבים בשנה שעברה.|work
+If I had accepted the offer, I {would be living} in Berlin.|אילו קיבלתי את ההצעה, הייתי גר היום בברלין.|travel
+If he {understood} the risks, he wouldn't have signed.|אילו הבין את הסיכונים, הוא לא היה חותם.|work
+If the data {had been} accurate, we would have a different strategy.|אילו הנתונים היו מדויקים, הייתה לנו אסטרטגיה אחרת.|tech`)
  },
  {
    id: "rth",
    name: "מעדיף, והגיע הזמן: I'd rather, it's time",
    tag: "I'd rather stay. / I'd rather you waited. / It's time we left.",
    goal: "לומר מה אתה מעדיף לעשות, מה אתה מעדיף שאחרים יעשו, ומה כבר הגיע הזמן לעשות.",
    train: [["I'd","subj","I would"],["rather","be","מעדיף"],["stay home","v","פועל בבסיס"]],
    hint: ["אתה בעצמך? I'd rather stay, בלי to","מישהו אחר? I'd rather you stayed, כמו בדמיון","הגיע הזמן שאנחנו: It's time we left"],
    dis: ["to","prefer","then","will"],
    altl: "מה אחרי rather או time",
    alt: (k, s) => { const PAST = {waited:"wait",left:"leave",told:"tell",asked:"ask",went:"go",started:"start",came:"come",called:"call",paid:"pay",learned:"learn",fixed:"fix",had:"have",stopped:"stop",talked:"talk",made:"make",replaced:"replace",reviewed:"review",admitted:"admit",spoke:"speak",focused:"focus",knew:"know"}, I = {make:"making",replace:"replacing",come:"coming",leave:"leaving",have:"having",stop:"stopping",admit:"admitting",take:"taking",drive:"driving",use:"using",lose:"losing",write:"writing",be:"being"}, g = b => I[b] || b + "ing";
      if (/^than /.test(k)) { const r = k.slice(5); return [["then " + r, `then היא ״אחר כך״. ״מאשר״ הוא than, באות a: ${k}.`], ["from " + r, `בהשוואה לא אומרים from. ״מאשר״ הוא than: ${k}.`]]; }
      if (/^not /.test(k)) { const r = k.slice(4); return [["don't " + r, `השלילה של העדפה היא not, ישר לפני הפועל: ${k}.`], ["not to " + r, `אחרי rather אין to, גם לא בשלילה: ${k}.`]]; }
      if (/^didn't /.test(k)) { const r = k.slice(7); return [["not " + g(r), `כשמעדיפים שמישהו אחר לא יעשה משהו, אומרים ${k}, כמו בדמיון.`], ["won't " + r, `will לא באה אחרי would rather. אומרים ${k}.`]]; }
      const b = PAST[k]; if (b) return [["to " + b, `אחרי האדם לא באה to. כמו בדמיון, אומרים ${k}.`], ["will " + b, `בעברית זה עתיד, ״ש…״, ובאנגלית צורת עבר: ${k}. היא לא מדברת על העבר.`]];
      const w = k.split(" ")[0], r = k.slice(w.length); return [["to " + k, `אחרי I'd rather הפועל בא מיד, בלי to: ${k}.`], [g(w) + r, `אחרי I'd rather הפועל נשאר כמו במילון, בלי ing: ${k}.`]]; },
    altn: k => /^than/.test(k) ? "״מאשר״: מה שמעדיפים פחות." : /^not /.test(k) ? "״מעדיף שלא״: not ישר לפני הפועל." : /^(didn't .*|waited|left|told|asked|went|started|came|called|paid|learned|fixed|had|stopped|talked|made|replaced|reviewed|admitted|spoke|focused|knew)$/.test(k) ? "צורת עבר, אבל לא זמן עבר. כך אומרים מה מעדיפים שיקרה, או מה כבר צריך לקרות." : "מה שמעדיפים לעשות: פועל כמו במילון, בלי to.",
    chunks: FQ_ROWS("e h n", `
I'd rather stay home.|אני מעדיף להישאר בבית.|I'd הוא I would. אחרי rather הפועל בא מיד, בלי to.
I'd rather not.|מעדיף שלא.|סירוב מנומס וקצר. לא חייבים להסביר.
I'd rather walk than drive.|אני מעדיף ללכת מאשר לנהוג.|than, ולא then. שני הפעלים נשארים כמו במילון.
I'd rather you didn't.|הייתי מעדיף שלא.|תשובה מנומסת ל־Do you mind if I smoke? כאן מדובר במישהו אחר, ולכן didn't.
It's time to go.|הגיע הזמן ללכת.|כשאין אדם אומרים to ופועל, כמו בעברית.
It's time we left.|הגיע הזמן שנלך.|עם אדם: צורת עבר. נשמע גם קצת ״כבר היינו צריכים״.
It's about time!|סוף סוף! הגיע הזמן!|קריאה כשמשהו קורה באיחור. הטון קובע אם היא שמחה או כועסת.`),
    sections: [
      {h:"מה זה אומר", p:[
        "would rather הוא ״מעדיף״, לבחירה של רגע: I'd rather take the train (אני מעדיף לקחת רכבת). I prefer trains מדבר על הטעם שלך בכלל. בדיבור I'd rather טבעי וקצר יותר.",
        "It's time הוא ״הגיע הזמן״. כשמוסיפים אדם, It's time we talked, נשמע גם ״זה כבר מאוחר״ (הגיע הזמן שנדבר)."]},
      {h:"איך בונים את זה: אני בעצמי", p:[
        "§מי + 'd rather + (not) + פועל בבסיס → I'd rather not say.",
        "§מי + 'd rather + פועל + than + פועל → She'd rather read than watch TV.",
        "כאן אין to ואין ing. would rather עובדת כמו can: הפועל בא מיד, וגם בשלילה not עומדת בין rather לבין הפועל: I'd rather not go (אני מעדיף לא ללכת)."]},
      {h:"כשמדובר במישהו אחר", p:[
        "§מי + 'd rather + מישהו אחר + past form → I'd rather you waited outside.",
        "צורת העבר כאן היא לא עבר. היא מסמנת שזה רק רצון, בדיוק כמו ב־I wish you were here: I'd rather you called me tomorrow (הייתי מעדיף שתתקשר אליי מחר). בשלילה: I'd rather you didn't tell them (הייתי מעדיף שלא תספר להם).",
        "באמריקאית מדוברת שומעים גם I'd rather you wait. אם תשמע את זה, זו לא טעות של הדובר. בכתיבה ובמבחנים waited בטוחה יותר."]},
      {h:"הגיע הזמן", p:[
        "§It's time + מי + past form → It's time we started.",
        "גם כאן צורת עבר על משהו שעוד לא קרה. אפשר לחזק: It's about time you apologized (הגיע הזמן שתתנצל). It's high time they fixed the road (מזמן היו צריכים לתקן את הכביש)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״מעדיף להישאר״ מושך to, ולכן יוצא I'd rather to stay. אפשר לבחור: I'd rather stay, או I'd prefer to stay.",
        "ו״מעדיף שתחכה״ ו״הגיע הזמן שנלך״ הם עתיד בעברית. לכן יוצא I prefer that you will wait. באנגלית רצון כזה משתמש בצורת עבר, כמו כל דבר שעוד לא קיים במציאות."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I don't want to tell you: נשמע קשה. I'd rather not say: אותו סירוב, ברוך. בעבודה זה המשפט שמאפשר לא לענות בלי להעליב."]}
    ],
    bridges: FQ_ROWS("h e n", `
אני מעדיף להישאר|I'd rather stay.|ה״ל״ לא מתורגמת, כי אחרי rather אין to.
מעדיף שלא לדבר על זה|I'd rather not talk about it.|not באה ישר לפני הפועל, בלי don't.
אני מעדיף לקרוא מאשר לצפות|I'd rather read than watch.|״מאשר״ הוא than, עם האות a ולא e.
הייתי מעדיף שתחכה|I'd rather you waited.|״שתחכה״ עתיד בעברית, וצורת עבר באנגלית.
הגיע הזמן שנלך|It's time we left.|״שנלך״ הופך ל־we left, בלי that ובלי will.
הגיע הזמן ללכת|It's time to go.|בלי אדם חוזרים ל־to, כמו בעברית.`),
    pairs: FQ_PAIRS(`
I'd rather drive.|אני מעדיף לנהוג. (בעצמי)|I'd rather you drove.|אני מעדיף שאתה תנהג.|בלי אדם נוסף, הפועל נקי ואני הנהג. עם you באה צורת עבר, ואתה הנהג.
I'd rather stay.|אני מעדיף להישאר. (הפעם)|I prefer staying home.|אני מעדיף להישאר בבית. (בדרך כלל)|rather היא בחירה של עכשיו. prefer מדברת גם על הטעם הקבוע, והיא באה עם ing או עם to.
It's time to go.|הגיע הזמן ללכת.|It's time we went.|הגיע הזמן שנלך.|הראשון הוא לוח זמנים. השני מוסיף תחושה שכבר התעכבנו.
I'd better go.|כדאי שאלך.|I'd rather go.|אני מעדיף ללכת.|המשפטים נראים דומים, אבל ה־'d שונה: ב־I'd better הוא had, וזו עצה או אזהרה. ב־I'd rather הוא would, וזו העדפה.`),
    examples: FQ_EX(`
I'd rather {stay} home tonight.|אני מעדיף להישאר בבית הערב.|home
I'd rather {not talk} about it.|אני מעדיף לא לדבר על זה.|feel
She'd rather walk {than take} the bus.|היא מעדיפה ללכת מאשר לקחת את האוטובוס.|travel
I'd rather you {waited} outside.|הייתי מעדיף שתחכה בחוץ.|daily
It's time we {left}.|הגיע הזמן שנלך.|travel
Would you rather {eat} in or go out?|אתה מעדיף לאכול בבית או לצאת?|food
I'd rather you {didn't tell} anyone.|הייתי מעדיף שלא תספר לאף אחד.|friends
It's time you {learned} to cook.|הגיע הזמן שתלמד לבשל.|food
We'd rather {pay} in cash.|אנחנו מעדיפים לשלם במזומן.|daily
He'd rather watch a movie {than read} the book.|הוא מעדיף לראות סרט מאשר לקרוא את הספר.|fun
I'd rather you {called} me tomorrow.|הייתי מעדיף שתתקשר אליי מחר.|friends
It's about time they {fixed} the Wi-Fi.|הגיע הזמן שיתקנו את האינטרנט.|tech|about time מוסיפה תלונה קטנה: זה היה צריך לקרות מזמן.
I'd rather {be} early than late.|אני מעדיף להקדים מאשר לאחר.|work
I'd rather {not lend} him money.|אני מעדיף לא להלוות לו כסף.|friends
It's time the kids {went} to bed.|הגיע הזמן שהילדים ילכו לישון.|home
Would you rather {drive} or take the train?|אתה מעדיף לנהוג או לקחת רכבת?|travel
I'd rather you {asked} me first.|הייתי מעדיף שתשאל אותי קודם.|feel
She'd rather {learn} from a person than from an app.|היא מעדיפה ללמוד מאדם מאשר מאפליקציה.|learn
It's time I {started} exercising.|הגיע הזמן שאתחיל להתעמל.|daily
I'd rather {lose} a game than cheat.|אני מעדיף להפסיד במשחק מאשר לרמות.|fun
I'd rather {use} my own laptop.|אני מעדיף להשתמש במחשב שלי.|tech
It's time we {had} a real conversation.|הגיע הזמן שתהיה לנו שיחה אמיתית.|feel
The kids would rather {play} outside.|הילדים מעדיפים לשחק בחוץ.|fun
I'd rather you {came} on Sunday.|הייתי מעדיף שתבוא ביום ראשון.|home
+I'd rather {address} the problem than ignore it.|אני מעדיף לטפל בבעיה מאשר להתעלם ממנה.|work
+It's time the industry {admitted} its mistakes.|הגיע הזמן שהתעשייה תודה בטעויות שלה.|work
+We'd rather you {reviewed} the contract before Friday.|היינו מעדיפים שתעבור על החוזה לפני יום שישי.|work
+It's high time we {replaced} this outdated system.|מזמן היינו צריכים להחליף את המערכת המיושנת הזאת.|tech
+I'd rather {not comment} on rumors.|אני מעדיף לא להגיב לשמועות.|work
+Most teachers would rather {focus} on students than on paperwork.|רוב המורים מעדיפים להתמקד בתלמידים מאשר בניירת.|learn
+I'd rather you {spoke} to me directly.|הייתי מעדיף שתדבר איתי ישירות.|feel
+It's time we {talked} about your salary expectations.|הגיע הזמן שנדבר על ציפיות השכר שלך.|work`)
  }
  ],
  traps: FQ_ASK("trap", {mix: `
אילו למדתי משפטים, הייתי היום עורך דין.|If I had studied law, I would be a lawyer now.|If I would have studied law, I would be a lawyer now.|If I had studied law, I will be a lawyer now.|הלימודים בעבר, ולכן had studied. would לא נכנסת לחצי של if, גם כשבעברית יש ״הייתי״ בשני הצדדים. התוצאה מדומיינת, ולכן would be ולא will be.
אילו ישנתי בלילה, לא הייתי עייף עכשיו.|If I had slept last night, I wouldn't be tired now.|If I have slept last night, I wouldn't be tired now.|If I had slept last night, I wouldn't being tired now.|השינה לא קרתה, והיא שייכת לעבר: had slept. have מדברת על משהו שאולי קרה. אחרי wouldn't הפועל בא כמו במילון, be, ולא being.
אילו הייתי אמיץ יותר, הייתי אומר משהו אתמול.|If I were braver, I would have said something yesterday.|If I would be braver, I would have said something yesterday.|If I were braver, I would said something yesterday.|האומץ הוא תכונה קבועה, ולכן were, כמו בכל דמיון על ההווה. האמירה הייתה אתמול, ולכן would have said. would be שייכת לחצי של התוצאה, ו־would said חסר את have.
אילו דיברה אנגלית, היו מקבלים אותה לעבודה.|If she spoke English, they would have hired her.|If she would speak English, they would have hired her.|If she spoke English, they would had hired her.|ידיעת שפה היא מצב קבוע: spoke. would לא באה אחרי if. אחרי would באה תמיד have, כמו במילון, ואף פעם לא had, גם כשהסיפור כולו בעבר.
אילו שמרת את הקובץ, הוא היה אצלנו עכשיו.|If you had saved the file, we would have it now.|If you had saved the file, we would has it now.|If you had save the file, we would have it now.|השמירה בעבר: had והצורה השלישית saved. התוצאה עכשיו: would ואחריה have, שכאן היא פשוט ״יש לנו״. אחרי would אין s, ואחרי had לא בא פועל נקי.`, rth: `
אני מעדיף להישאר בבית.|I'd rather stay home.|I'd rather to stay home.|I rather staying home.|אחרי would rather הפועל בא מיד, כמו אחרי can. to מתאימה אחרי prefer: I'd prefer to stay. בלי 'd המשפט חסר את would, ו־ing לא באה אחרי rather.
הייתי מעדיף שתחכה.|I'd rather you waited.|I'd rather you will wait.|I'd rather that you to wait.|כשמדובר במישהו אחר, באה צורת עבר, כמו ב־I wish you were here. will היא תרגום של העתיד העברי. that ו־to לא שייכות למבנה הזה.
הגיע הזמן שנלך.|It's time we left.|It's time that we will leave.|It's time we to leave.|עם אדם אחרי time באה צורת עבר, על משהו שעוד לא קרה. will היא תרגום של ״שנלך״. to מתאימה רק כשאין אדם: It's time to leave.
אני מעדיף ללכת מאשר לנהוג.|I'd rather walk than drive.|I'd rather walk then drive.|I'd rather walk from drive.|״מאשר״ הוא than, באות a. then, שנשמעת כמעט אותו דבר, פירושה ״אחר כך״, ולכן המשפט היה אומר שקודם תלך ואז תנהג. from לא מתאימה להשוואה.
מעדיף שלא לענות.|I'd rather not answer.|I'd rather don't answer.|I'd not rather answer.|not באה ישר לפני הפועל. don't דורשת מי לפניה, והיא לא מתחברת ל־rather. not לפני rather מפרידה בין would לבין החלק שלה, ולא אומרים כך.`}),
  choose: FQ_ASK("choose", {mix: `
If you had told me, I ___ angry now.|wouldn't be|won't be|wouldn't being|התשובה: wouldn't be. הכעס הוא עכשיו, והוא מדומיין. won't היא עתיד אמיתי, ואחרי wouldn't בא פועל כמו במילון.
If I ___ taller, I would have played basketball.|were|would be|will be|התשובה: were. הגובה הוא מצב קבוע, ולכן צורת עבר. would ו־will לא באות בתוך החצי של if, גם כשבעברית אומרים ״הייתי״.
If we ___ the earlier train, we would be home by now.|had caught|would have caught|have caught|התשובה: had caught. לא תפסנו, וזה היה בעבר. would לא באה אחרי if, ו־have מדברת על משהו שכן קרה.
If he weren't so stubborn, he would ___ our help last week.|have accepted|accepted|had accepted|התשובה: have accepted. last week הוא עבר, ולכן would have והצורה השלישית. accepted ו־had לא באות מיד אחרי would.
I would speak perfect French today if my parents ___ there.|had stayed|would stay|have stayed|התשובה: had stayed. הם לא נשארו, וזה היה בעבר. would לא נכנסת לחצי של if, גם כשהוא בא שני, ו־have היא על מה שכן קרה.
If she ___ so busy, she would have called you yesterday.|weren't|won't be|wouldn't be|התשובה: weren't. היא תמיד עסוקה, ולכן זה תנאי קבוע עם צורת עבר. won't ו־wouldn't לא באות אחרי if.
If I hadn't changed jobs, I'd still ___ at the bank.|be working|working|been working|התשובה: be working. I'd הוא I would, ואחריו be כמו במילון. working לבדה חסרה את be, ו־been באה רק אחרי have.`, rth: `
Would you rather ___ now or later?|eat|to eat|eating|התשובה: eat. אחרי rather הפועל כמו במילון, גם בשאלה. to ו־ing מתאימות אחרי prefer, ולא אחרי rather.
I'd rather you ___ smoke in the car.|didn't|won't|not to|התשובה: didn't. מדובר במישהו אחר, ולכן צורת עבר בשלילה. won't היא עתיד, ו־not to לא באה אחרי אדם כאן.
It's time ___ bed, kids.|to go to|going to|you go to the|התשובה: to go to. בלי אדם אחרי time באה to ופועל. going to bed לא מתחברת ל־time, ו־the מיותרת בביטוי go to bed.
He'd rather sleep ___ go out with us.|than|then|that|התשובה: than, ״מאשר״. then היא ״אחר כך״, ו־that היא ״ש…״. ההבדל בשמיעה קטן, ובכתיבה הוא חשוב.
It's high time you ___ the truth.|knew|to know|will know|התשובה: knew. אחרי time ואדם באה צורת עבר. to מתאימה רק בלי אדם, ו־will היא תרגום של העתיד העברי.
“Do you mind if I open the window?” “I'd rather you ___.”|didn't|don't to|won't|התשובה: didn't. תשובה מנומסת שמשמעותה ״עדיף שלא״. won't היא עתיד, ו־don't to לא קיים באנגלית בשום מצב.
I'd rather ___ a small team than a big one.|lead|leading|to lead|התשובה: lead. ההעדפה שלי על עצמי, ולכן פועל נקי. leading ו־to lead מתאימות אחרי prefer, למשל I prefer to lead.`}),
  meaning: FQ_ASK("meaning", {mix: `
If it weren't for him, we would have lost.|הפסדנו? לא. ניצחנו בזכותו|הפסדנו בגללו|הפסדנו למרות העזרה שלו|If it weren't for him: אלמלא הוא. התוצאה מדומיינת, כלומר במציאות לא הפסדנו. ״בגללו״ הוא because of him.
If you'd asked me, you'd know.|לא שאלת אותי, ולכן אתה לא יודע|שאלת אותי, ועכשיו אתה יודע|תשאל אותי ותדע|שתי ה־'d שונות: you had asked, ואז you would know. במציאות לא שאלת. ״תשאל ותדע״ הוא If you ask me, you'll know.
He wouldn't have said that if he knew you.|הוא לא מכיר אותך, ולכן הוא אמר את זה|הוא לא אמר את זה, כי הוא מכיר אותך|הוא לא אמר את זה, כי הוא לא מכיר אותך|הופכים כל חצי: הוא אמר, והוא לא מכיר. ההיכרות היא מצב קבוע, ולכן knew, והאמירה הייתה פעם אחת בעבר.`, rth: `
I'd rather you didn't.|עדיף שלא. (בנימוס)|הייתי מעדיף שכן|לא היית צריך לעשות את זה|סירוב עדין לבקשת רשות. ״לא היית צריך״ הוא You shouldn't have, והוא מדבר על משהו שכבר קרה ולא על בקשה.
I'd sooner quit than apologize.|אני מעדיף להתפטר מאשר להתנצל|אתפטר מוקדם יותר, ואז אתנצל|התפטרתי לפני שהתנצלתי|would sooner הוא אח של would rather, והוא חזק יותר. sooner כאן לא מדברת על זמן, אלא על העדפה.
It's about time you showed up!|סוף סוף הגעת!|זה עניין של זמן עד שתגיע|הגעת בדיוק בזמן|ביטוי של חוסר סבלנות, לפעמים בחיוך. ״בדיוק בזמן״ הוא right on time, ו״עניין של זמן״ הוא a matter of time.`}),
  scene: {
    who: "Rachel · an investor, over coffee",
    intro: "רייצ׳ל שואלת על הדרך שלך ועל מה שאתה מעדיף. ענה לה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: תנאי בעבר עם תוצאה עכשיו, ו־I'd rather עם פועל נקי או עם צורת עבר.",
    q: [
      {e:"So, how did you end up in this field?", h:"אמור שאילו לא לימדת שלוש שנים, לא היית פה היום.", m:"If I hadn't taught for three years, I wouldn't be here today."},
      {e:"Any regrets?", h:"אמור שאילו התחלת מוקדם יותר, היה לך צוות גדול יותר עכשיו.", m:"If I had started earlier, I would have a bigger team now."},
      {e:"Would you rather grow fast or grow slowly?", h:"אמור שאתה מעדיף לגדול לאט מאשר לאבד את האיכות.", m:"I'd rather grow slowly than lose quality."},
      {e:"Fair enough. How much money do you have left?", h:"סרב בנימוס: מעדיף לא לומר עדיין.", m:"I'd rather not say yet, if that's all right."},
      {e:"Shall I ask your partner, then?", h:"אמור שהיית מעדיף שהיא תשאל אותך ישירות.", m:"I'd rather you asked me directly."},
      {e:"I like that. So, what now?", h:"אמור שהגיע הזמן שתדברו על מספרים.", m:"It's time we talked about numbers."}
    ]
  }
});
