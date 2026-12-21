/* World 2, a bridge between describing things and describing actions: -ly, the words that do not take it, and so / such. */
window.UNITS.push({
  id: "u2i", world: 2, order: 8, bridge: 1,
  chapter: "עולם 2 · התמקמות",
  title: "איך, ועד כמה",
  story: "חברה מספרת על הדירה החדשה, ואתה רוצה להגיב יותר מ־good: היא נוסעת לאט, השכן מנגן נהדר, והנוף כל כך יפה. עד עכשיו תיארת דברים. עכשיו תתאר איך עושים אותם, ועד כמה.",
  goals: [
    "לומר איך עושים משהו: She drives carefully. He sings well.",
    "לזכור את היוצאים מן הכלל: fast, hard, late, well.",
    "להתפעל ולהגזים: It's so good! It's such a good idea!",
    "להבדיל בין too, very, so ו־enough"
  ],
  coach: "World 2 (A2) bridge unit: adverbs of manner (-ly, spelling easily / comfortably, irregular well, fast, hard, late), their place after the verb and the object, adjective after be / look / feel / sound versus adverb after action verbs; so + adjective, such (a) + adjective + noun, so much / so many, so … that, too versus very versus enough. Typical Hebrew-speaker errors: 'She drives careful', 'He speaks English good', 'I work hardly' for hard, 'with careful', 'She speaks well English', 'such good idea', 'so good idea', 'too good' for very good, 'enough big'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "adv",
    name: "איך עושים: quickly, well, hard",
    tag: "She drives carefully. / He sings well. / They work hard.",
    goal: "לתאר איך עושים פעולה, ולא רק איך דבר נראה.",
    train: [["She","subj","מי"],["drives","v","הפועל"],["carefully","adv","איך"]],
    hint: ["מתארים דבר או אדם? careful. מתארים פעולה? carefully","good הופכת ל־well. fast, hard ו־late לא משתנות","המקום: אחרי הפועל והדבר. She speaks English well"],
    dis: ["careful","good","more","with"],
    altl: "איך",
    alt: k => { const I = {well: [["good", "good מתארת דבר או אדם: a good singer. כשמתארים איך עושים, אומרים well."], ["goodly", "well היא צורה מיוחדת של good. goodly לא קיימת."]],
      fast: [["fastly", "fast לא משתנה. היא מתאימה גם לדבר (a fast car) וגם לפעולה (drive fast)."], ["with fast", "״במהירות״ היא מילה אחת באנגלית, בלי with."]],
      hard: [["hardly", "hardly קיימת, אבל פירושה ״כמעט לא״. ״קשה״ הוא hard, בלי ly."], ["strong", "״חזק״ בעבודה הוא hard: work hard. strong מתארת אדם או כוח."]],
      late: [["lately", "lately קיימת, אבל פירושה ״לאחרונה״. ״באיחור״ או ״מאוחר״ הוא late."], ["in late", "late באה לבד אחרי הפועל, בלי in."]]};
      if (I[k]) return I[k];
      if (!/ly$/.test(k)) return [[/le$/.test(k) ? k.replace(/e$/, "y") : k + "ly", `כאן מתארים אדם או דבר, ולא פעולה. אחרי be, look, feel ו־sound באה המילה בלי ly: ${k}.`], ["with " + k, `with לא באה לפני תיאור. אומרים פשוט ${k}.`]];
      if (/^(slowly|quickly)$/.test(k)) { const a = k.replace(/ly$/, ""); return [["more " + a, `כאן לא משווים, אלא מתארים איך עושים את הפעולה: ${k}.`], ["with " + a, `אין צורך ב־with. כל הרעיון נמצא במילה אחת: ${k}.`]]; }
      const a = /ily$/.test(k) ? k.replace(/ily$/, "y") : /ably$|ibly$/.test(k) ? k.replace(/y$/, "e") : /ically$/.test(k) ? k.replace(/ally$/, "") : k.replace(/ly$/, "");
      return [[a, `${a} מתארת דבר או אדם. כאן מתארים איך עושים את הפעולה, ולכן ${k}.`], ["with " + a, `״ב…״ של ״בזהירות״ או ״בשקט״ לא מתורגמת ל־with. כל הרעיון נמצא במילה אחת: ${k}.`]]; },
    altn: k => ({well: "״טוב״ או ״היטב״, על פעולה. הצורה המיוחדת של good.", fast: "״מהר״. אותה מילה לדבר ולפעולה, בלי ly.", hard: "״קשה״ או ״חזק״, על מאמץ. בלי ly.", late: "״מאוחר״ או ״באיחור״. בלי ly."})[k] || (/ly$/.test(k) ? "מתארת איך עושים את הפעולה. בנויה מתיאור ועוד ly." : "מתארת אדם או דבר, ולכן בלי ly, גם אחרי look, feel ו־sound."),
    chunks: FQ_ROWS("e h n", `
He speaks English well.|הוא מדבר אנגלית טוב.|well באה בסוף, אחרי English. בין הפועל לדבר לא נכנס כלום.
Drive carefully.|סע בזהירות.|מילה אחת באנגלית, במקום ״ב…״ ועוד מילה.
They work hard.|הם עובדים קשה.|hard לא מקבלת ly. hardly היא ״כמעט לא״.
Speak slowly, please.|דבר לאט, בבקשה.|הבקשה הכי שימושית בשיחה עם דובר אנגלית.
It looks good.|זה נראה טוב.|look כאן מתאר את הדבר, לא פעולה, ולכן good.
I feel bad about it.|אני מרגיש רע עם זה.|אחרי feel בא תיאור של האדם, ולכן bad ולא badly.
He did well in the test.|הוא הצליח במבחן.|do well הוא ״להצליח״, ו־do badly הוא ״להיכשל״.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בעולם 0 למדת לתאר דברים: a careful driver (נהג זהיר). כאן מתארים פעולה: He drives carefully (הוא נוהג בזהירות). השאלה היא ״איך?״, והתשובה בדרך כלל מסתיימת ב־ly.",
        "בעברית עושים את זה בכמה דרכים: ״בזהירות״, ״לאט״, ״באופן קבוע״, ״יפה״. באנגלית רובן הופכות לאותה תבנית: carefully, slowly, regularly, beautifully."]},
      {h:"איך בונים את זה", p:[
        "§תיאור + ly → slow ← slowly · careful ← carefully · quiet ← quietly",
        "יש שלושה שינויים קטנים בכתיב. y הופכת ל־i: easy ← easily. במילים כמו comfortable ה־e האחרונה הופכת ל־y: comfortable ← comfortably. ומילים כמו automatic מתארכות עוד קצת: automatic ← automatically.",
        "בדיבור תשמע גם Drive slow או Come quick, בלי ly. זה קיים ברמה יומיומית, עם כמה מילים קצרות. slowly ו־quickly נכונות תמיד, גם במייל וגם במבחן."]},
      {h:"אלה שלא מקבלות ly", p:[
        "good הופכת ל־well: She's a good singer. She sings well (היא זמרת טובה. היא שרה טוב). fast, hard, late ו־early לא משתנות בכלל: a fast car, drive fast (מכונית מהירה, לנסוע מהר).",
        "שים לב לזוגות מטעים. hardly היא ״כמעט לא״: He hardly works (הוא כמעט לא עובד). lately היא ״לאחרונה״: I've been busy lately (אני עסוק לאחרונה)."]},
      {h:"איפה שמים אותה", p:[
        "אחרי הפועל, ואם יש דבר, אחרי הדבר: She speaks English well (היא מדברת אנגלית טוב). בעברית אפשר ״מדברת טוב אנגלית״. באנגלית שום דבר לא מפריד בין הפועל לדבר.",
        "כשמתארים גם איך וגם מתי, קודם איך: She worked hard yesterday (היא עבדה קשה אתמול)."]},
      {h:"אחרי look, feel ו־sound: בלי ly", p:[
        "יש פעלים שלא מתארים פעולה אלא מצב: be, look, feel, sound, taste, seem. אחריהם מתארים את האדם או את הדבר, ולכן בלי ly: You look tired (אתה נראה עייף). The soup tastes good (המרק טעים).",
        "מבחן: אם אפשר להחליף את הפועל ב־is, אין ly. The soup is good נשמע הגיוני, ולכן tastes good."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״טוב״ היא גם תיאור וגם ״איך״: ״ספר טוב״, ״מדבר טוב״. לכן יוצא He speaks English good, שהיא אחת הטעויות הנפוצות ביותר.",
        "וה״ב״ של ״בזהירות״ ו״בשקט״ מפתה לתרגם ל־with או ל־in. באנגלית כמעט תמיד יש מילה אחת: carefully, quietly."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I work hardly: השומע ישמע ״אני כמעט לא עובד״, בדיוק ההפך ממה שרצית. אומרים I work hard.",
        "She drives careful: מובן, ונשמע כמו דיבור מרושל. עם ly זה נשמע מדויק: She drives carefully."]}
    ],
    bridges: FQ_ROWS("h e n", `
הוא מדבר לאט|He speaks slowly.|מתארים את הדיבור ולא את האדם, ולכן ly.
היא שרה יפה|She sings beautifully.|״יפה״ כאן מתארת את השירה, ולא את הזמרת.
הם עובדים קשה|They work hard.|hard יוצאת מן הכלל, ונשארת בלי ly.
הוא מדבר טוב אנגלית|He speaks English well.|good הופכת ל־well, והיא עוברת לסוף.
אתה נראה עייף|You look tired.|look מתאר את האדם, ולא פעולה, ולכן בלי ly.
הגענו באיחור|We arrived late.|״באיחור״ היא מילה אחת, late, בלי in ובלי ly.`),
    pairs: FQ_PAIRS(`
She's a careful driver.|היא נהגת זהירה.|She drives carefully.|היא נוהגת בזהירות.|אותו רעיון בשתי דרכים. careful מתארת את האדם, ו־carefully את הנהיגה.
He works hard.|הוא עובד קשה.|He hardly works.|הוא כמעט לא עובד.|אותן שתי מילים כמעט, ומשמעות הפוכה. hard אחרי הפועל היא מאמץ. hardly לפניו היא ״כמעט לא״.
You look good.|אתה נראה טוב.|You look well.|אתה נראה בריא.|אחרי look, good מדברת על המראה ו־well על הבריאות. את השנייה אומרים למי שהיה חולה.
The train was late.|הרכבת איחרה.|I've been tired lately.|אני עייף לאחרונה.|late היא ״מאוחר״, ו־lately היא ״לאחרונה״. ly שינתה כאן את כל המשמעות, ולא רק את הצורה.`),
    examples: FQ_EX(`
She drives {carefully}.|היא נוהגת בזהירות.|daily
He sings {well}.|הוא שר טוב.|fun
Please speak {slowly}.|בבקשה דבר לאט.|travel
They work {hard}.|הם עובדים קשה.|work
He speaks English {well}.|הוא מדבר אנגלית טוב.|learn|well באה אחרי English. ״מדבר טוב אנגלית״ לא עובר לאנגלית באותו סדר.
My brother runs {fast}.|אח שלי רץ מהר.|fun
We arrived {late} again.|שוב הגענו באיחור.|travel
The kids are playing {quietly}.|הילדים משחקים בשקט.|home
You look {tired}.|אתה נראה עייף.|feel|look כאן הוא ״להיראות״. מתארים את האדם ולא פעולה, ולכן בלי ly.
She answered the question {correctly}.|היא ענתה על השאלה נכון.|learn
He opened the box {slowly}.|הוא פתח את הקופסה לאט.|home
The soup smells {good}.|למרק יש ריח טוב.|food
I slept {badly} last night.|ישנתי רע בלילה.|feel
She learns {quickly}.|היא לומדת מהר.|learn
He was driving {dangerously}.|הוא נהג בצורה מסוכנת.|daily|״בצורה מסוכנת״ היא מילה אחת באנגלית. in a dangerous way אפשרי, אבל ארוך.
We found the place {easily}.|מצאנו את המקום בקלות.|travel
The baby is sleeping {peacefully}.|התינוק ישן בשלווה.|home
They lived {happily} for many years.|הם חיו באושר שנים רבות.|friends
That sounds {interesting}.|זה נשמע מעניין.|friends
He always dresses {well}.|הוא תמיד מתלבש יפה.|daily
I closed the door {quietly}.|סגרתי את הדלת בשקט.|home
The team played {badly} yesterday.|הקבוצה שיחקה גרוע אתמול.|fun
Read the instructions {carefully}.|קרא את ההוראות בעיון.|tech
She studied {hard} for the exam.|היא למדה קשה לבחינה.|learn
+The new process works {smoothly}.|התהליך החדש עובד בצורה חלקה.|work
+The file uploads {automatically} every night.|הקובץ עולה אוטומטית כל לילה.|tech
+She handled the complaint {professionally}.|היא טיפלה בתלונה במקצועיות.|work
+He explained the rules {clearly} and patiently.|הוא הסביר את הכללים בבהירות ובסבלנות.|learn
+The two departments communicate {poorly}.|התקשורת בין שתי המחלקות גרועה.|work
+The manager responded {immediately} to the crisis.|המנהלת הגיבה מיד למשבר.|work
+Prices are rising {steadily} this year.|המחירים עולים בהתמדה השנה.|work
+Your explanation sounds {reasonable}.|ההסבר שלך נשמע הגיוני.|feel
+The students worked {independently} for an hour.|התלמידים עבדו באופן עצמאי במשך שעה.|learn`)
  },
  {
    id: "sos",
    name: "כל כך: so, such, too, enough",
    tag: "It's so good! / such a good idea / too small / big enough",
    goal: "לומר עד כמה: כל כך, מדי, מספיק.",
    train: [["It's","be","זה"],["such a","adv","עד כמה"],["good idea","rest","תיאור ודבר"]],
    hint: ["רק תיאור? so good. תיאור ודבר? such a good idea","too אומרת שיש בעיה. very רק מחזקת","enough אחרי תיאור (big enough) ולפני דבר (enough time)"],
    dis: ["so","such","very","too"],
    altl: "עד כמה",
    alt: {
      so: [["such","such צריכה אחריה דבר: such a nice day. כאן יש רק תיאור, ולכן so."],["so much","so much באה לפני דבר שלא סופרים, או אחרי פועל. לפני תיאור אומרים רק so."]],
      "such a": [["so","אחרי התיאור יש כאן דבר, ולכן such a. so באה כשהתיאור עומד לבד: It's so good."],["such","הדבר הוא אחד וסופרים אותו, ולכן צריך גם a: such a."]],
      such: [["so","אחרי התיאור יש כאן דבר, ולכן such. so באה כשהתיאור עומד לבד."],["such a","a מתאימה רק לדבר אחד שסופרים. כאן הדבר ברבים, או שלא סופרים אותו, ולכן בלי a."]],
      "so much": [["so many","so many באה לפני דברים שסופרים אחד־אחד. כאן לא סופרים, ולכן so much."],["so","so לבדה באה לפני תיאור. לפני דבר, או אחרי פועל, אומרים so much."]],
      "so many": [["so much","so much באה לפני דבר שלא סופרים. כאן סופרים אחד־אחד, ולכן so many."],["such many","such לא באה לפני many. ״כל כך הרבה״ הוא so many."]],
      too: [["too much","too much באה לפני דבר: too much sugar. לפני תיאור אומרים רק too."],["so much","so much באה לפני דבר. ״יותר מדי״, לפני תיאור, הוא too."]],
      enough: [["enough of","enough באה ישר אחרי התיאור או לפני הדבר, בלי of."],["too","too אומרת ״יותר מדי״. ״מספיק״ הוא enough."]],
      "old enough": [["enough old","אחרי תיאור enough באה שנייה: old enough. רק לפני דבר היא ראשונה: enough money."],["old too","״מספיק״ הוא enough. too היא ״מדי״, והיא באה לפני התיאור."]],
      "strong enough": [["enough strong","אחרי תיאור enough באה שנייה: strong enough. רק לפני דבר היא ראשונה: enough money."],["strong too","״מספיק״ הוא enough. too היא ״מדי״, והיא באה לפני התיאור."]],
      "fast enough": [["enough fast","אחרי תיאור, ואחרי מילה של ״איך״, enough באה שנייה: fast enough."],["fast too","״מספיק״ הוא enough. too היא ״מדי״, והיא באה לפני התיאור."]]
    },
    altn: {so:"״כל כך״ לפני תיאור שעומד לבד.", "such a":"״כל כך״ או ״איזה״, כשאחרי התיאור יש דבר אחד.", such:"״כל כך״, כשאחרי התיאור יש כמה דברים, או דבר שלא סופרים.", "so much":"״כל כך הרבה״, לדבר שלא סופרים או אחרי פועל.", "so many":"״כל כך הרבה״, לדברים שסופרים.", too:"״מדי״: יותר ממה שצריך, וזו בעיה.", enough:"״מספיק״. באה לפני הדבר.", "old enough":"״מספיק גדול״. enough באה אחרי התיאור.", "strong enough":"״מספיק חזק״. enough באה אחרי התיאור.", "fast enough":"״מספיק מהר״. enough באה אחרי התיאור."},
    chunks: FQ_ROWS("e h n", `
It's so good!|זה כל כך טוב!|אומרים so לפני תיאור שאין אחריו דבר.
It's such a good idea!|זה רעיון כל כך טוב!|יש דבר אחרי התיאור, ולכן such a.
Thank you so much.|תודה רבה מאוד.|אחרי פועל או אחרי תודה אומרים so much.
so many people / so much work|כל כך הרבה אנשים / עבודה|many לדברים שסופרים, much למה שלא סופרים.
too expensive|יקר מדי|too היא בעיה: לא קונים. very expensive הוא רק יקר מאוד.
good enough|מספיק טוב|אחרי תיאור enough באה שנייה, הפוך מהעברית.
so … that|כל כך… ש…|מחבר את המצב לתוצאה: I was so tired that I fell asleep.`),
    sections: [
      {h:"מה זה אומר", p:[
        "״כל כך״ בעברית מתאימה לכל מקום. באנגלית מסתכלים על מה שבא אחריה. רק תיאור? so: The view is so beautiful (הנוף כל כך יפה). תיאור ואחריו דבר? such: It's such a beautiful view (זה נוף כל כך יפה)."]},
      {h:"איך בונים את זה", p:[
        "§so + תיאור → so tired / so expensive",
        "§such a + תיאור + דבר אחד → such a nice day",
        "§such + תיאור + כמה דברים → such nice people / such good weather",
        "שים לב ל־a. היא באה אחרי such, ולא לפניה: such a nice day. a such nice day לא קיים."]},
      {h:"כל כך הרבה", p:[
        "כשמדובר בכמות, so מתחברת ל־many ול־much: so many emails (כל כך הרבה מיילים), so much noise (כל כך הרבה רעש). הבחירה ביניהן היא לפי הספירה, בדיוק כמו ביחידה הקודמת, בשאלה How many? ו־How much?",
        "so much באה גם אחרי פועל: I miss you so much (אני כל כך מתגעגע אליך). She helped me so much (היא כל כך עזרה לי)."]},
      {h:"too, very ו־enough", p:[
        "very רק מחזקת: It's very big (זה מאוד גדול). too אומרת שזה יותר ממה שמתאים: It's too big (זה גדול מדי, לא נכנס). בעברית ״יותר מדי טוב״ הוא מחמאה, ובאנגלית too good נשמע כמו חשד.",
        "enough היא ״מספיק״, והמקום שלה משתנה. אחרי תיאור: big enough (מספיק גדול). לפני דבר: enough money (מספיק כסף).",
        "אחרי too ואחרי enough אפשר להמשיך עם to: It's too heavy to carry (זה כבד מכדי לסחוב). He's old enough to drive (הוא מספיק גדול כדי לנהוג)."]},
      {h:"כל כך… ש…", p:[
        "so ו־such יכולות לפתוח תוצאה, עם that: I was so tired that I fell asleep (הייתי כל כך עייף שנרדמתי). It was such a good book that I read it twice (זה היה ספר כל כך טוב שקראתי אותו פעמיים). בדיבור that נעלמת הרבה פעמים."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״כל כך״ לא משתנה בעברית, ולכן הראש שולף so גם כשיש דבר אחרי התיאור: It's a so good idea. הפתרון הוא לשמוע אם המשפט מסתיים בתיאור או בדבר.",
        "ו״מספיק״ בעברית באה תמיד ראשונה: ״מספיק גדול״, ״מספיק זמן״. באנגלית רק השנייה באותו סדר."]},
      {h:"מה דובר אנגלית שומע", p:[
        "The food was too good! בתור מחמאה: השומע יבין מהחיוך, אבל too מחפשת בעיה. אומרים The food was so good!",
        "enough big: השומע יחשוב שהתכוונת ״די, גדול״. ״מספיק גדול״ הוא big enough."]}
    ],
    bridges: FQ_ROWS("h e n", `
זה כל כך טעים|It's so tasty.|המשפט מסתיים בתיאור tasty, ולכן אומרים so.
איזה יום יפה!|It's such a beautiful day!|״איזה״ של התפעלות הוא such a, כשיש אחריה תיאור ודבר.
יש פה כל כך הרבה אנשים|There are so many people here.|אנשים סופרים אחד־אחד, ולכן אומרים many.
זה יקר מדי|It's too expensive.|too לפני התיאור, הפוך מהסדר של ״יקר מדי״.
הוא לא מספיק גדול|He isn't old enough.|כאן enough עוברת לצד השני, אחרי התיאור.
אין מספיק זמן|There isn't enough time.|time הוא דבר, ולכן enough נשארת לפניו.`),
    pairs: FQ_PAIRS(`
It's very cold.|קר מאוד.|It's too cold.|קר מדי.|very מתארת. too מתלוננת, או מסבירה למה לא יוצאים: It's too cold to swim.
The movie was so good.|הסרט היה כל כך טוב.|It was such a good movie.|זה היה סרט כל כך טוב.|אותה התפעלות. בראשון המשפט מסתיים ב־good, ובשני יש אחריו דבר, movie, ולכן such a.
so much work|כל כך הרבה עבודה|so many tasks|כל כך הרבה משימות|work לא סופרים, ו־tasks סופרים אחת־אחת. ה־s בסוף tasks היא הסימן.
old enough|מספיק גדול|too old|מבוגר מדי|enough אומרת שהגיל מתאים. too אומרת שהוא עבר את הגבול. הן גם עומדות בצדדים הפוכים של התיאור.`),
    examples: FQ_EX(`
I'm {so} tired.|אני כל כך עייף.|feel
It's {such a} nice day.|זה יום כל כך יפה.|daily
There are {so many} people here.|יש פה כל כך הרבה אנשים.|travel
This bag is {too} small.|התיק הזה קטן מדי.|travel
We don't have {enough} time.|אין לנו מספיק זמן.|work
Your kids are {so} sweet.|הילדים שלך כל כך מתוקים.|friends
They're {such} kind people.|הם אנשים כל כך טובי לב.|friends
I have {so much} work this week.|יש לי כל כך הרבה עבודה השבוע.|work
It's {too} late to call.|מאוחר מדי להתקשר.|daily|אחרי too ותיאור אפשר להמשיך עם to ופועל: מאוחר מכדי להתקשר.
He isn't {old enough} to drive.|הוא לא מספיק גדול כדי לנהוג.|home
The music is {too} loud.|המוזיקה חזקה מדי.|fun
That was {such a} good meal.|זו הייתה ארוחה כל כך טובה.|food
Why are you {so} angry?|למה אתה כל כך כועס?|feel
Do we have {enough} chairs?|יש לנו מספיק כיסאות?|home
I got {so many} messages today.|קיבלתי כל כך הרבה הודעות היום.|tech
The coffee is {too} hot to drink.|הקפה חם מכדי לשתות.|food
She's {such a} good listener.|היא מקשיבה כל כך טובה.|friends
I'm not {strong enough} to carry it.|אני לא מספיק חזק כדי לסחוב את זה.|daily
The kids make {so much} noise.|הילדים עושים כל כך הרבה רעש.|home
You're driving {too} fast.|אתה נוסע מהר מדי.|travel|too מתאימה גם לפני מילה של ״איך״: too fast, too slowly.
The test was {so} easy that I finished in ten minutes.|המבחן היה כל כך קל שסיימתי בעשר דקות.|learn
It was {such} bad weather that we stayed home.|מזג האוויר היה כל כך גרוע שנשארנו בבית.|travel|weather הוא דבר שלא סופרים, ולכן such בלי a.
This phone isn't {fast enough} for games.|הטלפון הזה לא מספיק מהיר למשחקים.|tech
I missed you {so much}.|כל כך התגעגעתי אליך.|feel
+The instructions are {too} complicated for beginners.|ההוראות מסובכות מדי למתחילים.|tech
+We've got {so many} applications that we need help.|יש לנו כל כך הרבה בקשות שאנחנו צריכים עזרה.|work
+It was {such a} convincing argument that everyone agreed.|זה היה טיעון כל כך משכנע שכולם הסכימו.|work
+There isn't {enough} evidence to support that claim.|אין מספיק ראיות כדי לתמוך בטענה הזאת.|learn
+The deadline is {too} tight for such a big project.|לוח הזמנים צפוף מדי לפרויקט כל כך גדול.|work
+The results were {so} impressive that we expanded the program.|התוצאות היו כל כך מרשימות שהרחבנו את התוכנית.|work
+Our budget isn't {strong enough} for another mistake.|התקציב שלנו לא מספיק חזק בשביל עוד טעות.|work
+Teachers have {so much} responsibility and so little time.|למורים יש כל כך הרבה אחריות וכל כך מעט זמן.|learn`)
  }
  ],
  traps: FQ_ASK("trap", {adv: `
הוא מדבר אנגלית טוב.|He speaks English well.|He speaks English good.|He speaks well English.|מתארים איך הוא מדבר, ולכן well ולא good. good מתארת דבר: His English is good. וגם הסדר חשוב: English צמודה לפועל, ו־well מחכה לסוף.
אני עובד קשה.|I work hard.|I work hardly.|I work strong.|hard לא מקבלת ly. hardly קיימת, ופירושה ״כמעט לא״, כך שהמשפט אומר את ההפך. strong מתארת אדם או כוח פיזי, ולא מאמץ בעבודה: He's strong.
היא נוהגת בזהירות.|She drives carefully.|She drives careful.|She drives with careful.|״בזהירות״ היא מילה אחת: careful ועוד ly. careful לבדה מתארת אדם: She's careful. with careful הוא תרגום של ה״ב״, ו־with לא באה לפני תיאור.
אתה נראה עייף.|You look tired.|You look tiredly.|You are look tired.|look כאן הוא ״להיראות״, ואחריו מתארים את האדם, בלי ly. מבחן: You are tired נשמע הגיוני. You are look הוא שני פעלים במקום אחד: look הוא כבר הפועל.
הגענו באיחור.|We arrived late.|We arrived lately.|We arrived in late.|late לא משתנה. lately היא מילה אחרת, ״לאחרונה״, והיא לא מדברת על השעון. ה״ב״ של ״באיחור״ לא מתורגמת, ולכן אין in: late היא כבר כל הביטוי.`, sos: `
זה רעיון כל כך טוב!|It's such a good idea!|It's so good idea!|It's a so good idea!|אחרי התיאור יש דבר, idea, ולכן such a. so מתאימה כשהתיאור הוא סוף המשפט: The idea is so good. ה־a באה אחרי such, ולא לפניה.
הוא מספיק גדול כדי לנהוג.|He's old enough to drive.|He's enough old to drive.|He's old enough for drive.|אחרי תיאור enough באה שנייה, הפוך מהעברית. לפני דבר היא ראשונה: enough money. ההמשך ״כדי ל…״ הוא to ופועל, ולא for, כי for מחכה לשם של דבר.
האוכל היה כל כך טוב! (מחמאה)|The food was so good!|The food was too good!|The food was such good!|מחמאה היא so או really. too אומרת שיש בעיה, כמו too salty, ולכן היא לא מחמאה. such חייבת דבר אחרי התיאור: It was such good food.
יש פה כל כך הרבה אנשים.|There are so many people here.|There are so much people here.|There are such people here.|אנשים סופרים אחד־אחד, ולכן many. much מתאימה למה שלא סופרים: so much noise. such people היא ״אנשים כאלה״, וזה כבר משפט עם משמעות אחרת.
התיק קטן מדי.|The bag is too small.|The bag is too much small.|The bag is small too.|לפני תיאור אומרים רק too. too much באה לפני דבר: too much luggage. small too, עם too בסוף, פירושו ״גם התיק קטן״, כלומר משפט אחר.`}),
  choose: FQ_ASK("choose", {adv: `
My grandmother speaks very ___.|quietly|quiet|with quiet|התשובה: quietly. מתארים איך היא מדברת, ולכן ly. quiet מתארת דבר או אדם: a quiet woman. ״בשקט״ לא מתחיל ב־with.
He plays the guitar ___.|well|good|goodly|התשובה: well. מתארים את הנגינה, והצורה של good היא well. good מתארת את הנגן: He's a good player. goodly לא קיימת.
This soup tastes ___.|delicious|deliciously|deliciousing|התשובה: delicious. taste כאן מתאר את המרק, ולא פעולה, ולכן בלי ly. אפשר להחליף ב־is: The soup is delicious.
You need to study ___ for this test.|hard|hardly|strong|התשובה: hard. מאמץ הוא hard, בלי ly. hardly היא ״כמעט לא״, ולכן המשפט היה מתהפך. strong מתארת כוח של אדם.
She ___ her work carefully.|checks|is check|careful|התשובה: checks. חסר הפועל, והוא מתואר ב־carefully. is check הוא שני פעלים, ו־careful היא תיאור ולא פועל.
The meeting ended ___. Nobody knew why.|suddenly|sudden|in sudden|התשובה: suddenly. מתארים איך הישיבה הסתיימה. sudden מתארת דבר: a sudden noise. ה״ב״ של ״בפתאומיות״ לא מתורגמת, ולכן אין in.
He ___ eats breakfast. He's never hungry in the morning.|hardly|hard|harder|התשובה: hardly, ״כמעט לא״. המשפט השני מסביר למה. hard היא מאמץ, והיא באה אחרי הפועל, לא לפניו.`, sos: `
It was ___ a long flight.|such|so|too|התשובה: such. אחרי המקום הריק באים a, תיאור ודבר, ולכן such. so ו־too באות ישר לפני התיאור: The flight was so long.
The room is ___ cold. Can you close the window?|so|such|so much|התשובה: so. אחרי המקום הריק יש רק תיאור. such צריכה דבר אחרי התיאור, ו־so much באה לפני דבר או אחרי פועל.
I can't buy it. It's ___ expensive.|too|enough|such|התשובה: too. המחיר הוא בעיה, ולכן ״יקר מדי״. enough באה אחרי התיאור, ו־such צריכה דבר אחריו.
Is the water hot ___ for tea?|enough|too|so|התשובה: enough. אחרי תיאור ״מספיק״ באה שנייה: hot enough. too ו־so באות לפני התיאור, ולא אחריו.
She has ___ many friends in New York.|so|such|too much|התשובה: so. ״כל כך הרבה״, על אנשים, הוא so many. such many לא קיים, ו־too much many הוא חיבור של שתי כמויות.
They are ___ good neighbors.|such|such a|so|התשובה: such, בלי a, כי neighbors הם כמה. such a מתאימה לשכן אחד, ו־so צריכה תיאור שעומד לבד.
We were so hungry ___ we ate everything.|that|than|because|התשובה: that. so ועוד that מחברות מצב לתוצאה: ״כל כך רעבים שאכלנו הכול״. than באה בהשוואה, ו־because פותחת סיבה, לא תוצאה.`}),
  meaning: FQ_ASK("meaning", {adv: `
I can hardly hear you.|אני בקושי שומע אותך|אני שומע אותך חזק|קשה לי איתך|hardly היא ״כמעט לא, בקושי״. בשיחת טלפון זה משפט שימושי מאוד. ״חזק״ היה loudly, ו״קשה״ הוא hard, בלי ly.
She hasn't been well lately.|היא לא מרגישה טוב לאחרונה|היא מאחרת הרבה|היא לא הגיעה מאוחר|lately היא ״לאחרונה״, ו־well כאן היא ״בריאה״. ״מאחרת״ הוא is late, בלי ly, וזו מילה אחרת עם צליל דומה.
Take it easy.|תירגע, קח את זה בקלות|קח את זה, זה קל|זה קל מדי|ביטוי קבוע, והוא יוצא מן הכלל: easy בלי ly. אומרים אותו למי שלחוץ, וגם כפרידה ידידותית בסוף שיחה.`, sos: `
It's too good to be true.|טוב מכדי להיות אמיתי|זה טוב וגם אמיתי|זה באמת טוב מאוד|too ואחריה to: יותר מדי, ולכן לא. אומרים את זה כשמציעים מחיר חשוד. ״באמת טוב מאוד״ הוא really good.
That's enough!|די, מספיק!|זה מספיק גדול|יש עוד מספיק|משפט שעוצר: בטון תקיף זה ״די!״, למשל לילדים שרבים. ״מספיק גדול״ הוא big enough, ו״יש מספיק״ הוא There's enough.
He's not so bad.|הוא לא כל כך גרוע|הוא רע מאוד|הוא לא רע בכלל לאנשים|not so היא ״לא כל כך״, ולכן זה דווקא משפט מרכך. ״רע מאוד״ הוא very bad. אומרים את זה גם על אוכל, סרט או יום עבודה.`}),
  scene: {
    who: "Lisa · showing you her new apartment",
    intro: "ליסה מראה לך את הדירה החדשה, ורוצה לשמוע מה אתה חושב. ענה במשפטים, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: so לפני תיאור, such a לפני תיאור ודבר, ו־ly כשמתארים פעולה.",
    q: [
      {e:"Welcome! So, what do you think?", h:"התפעל: איזו דירה יפה.", m:"It's such a beautiful apartment!"},
      {e:"Thank you! Look at the view.", h:"אמור שהנוף כל כך יפה.", m:"Wow, the view is so beautiful."},
      {e:"Is the living room big enough?", h:"ענה שכן, הוא מספיק גדול לעשרה אנשים.", m:"Yes, it's big enough for ten people."},
      {e:"The neighbor plays the piano. Can you hear it?", h:"ענה שכן, והוא מנגן טוב מאוד.", m:"Yes, he plays very well."},
      {e:"How did you get here so fast?", h:"ספר שנסעת בזהירות, אבל לא היו הרבה פקקים.", m:"I drove carefully, but there wasn't much traffic."},
      {e:"Do you want some soup? It's hot!", h:"אמור שהוא מריח נהדר, אבל חם מדי עכשיו.", m:"It smells great, but it's too hot right now."}
    ]
  }
});
