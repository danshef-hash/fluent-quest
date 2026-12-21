/* World 4, a bridge before professional writing: extra information between commas, and two actions in one sentence without repeating who. */
window.UNITS.push({
  id: "u4h", world: 4, order: 6, bridge: 1,
  chapter: "עולם 4 · לדבר כמו מקצוען",
  title: "להוסיף בלי לעצור",
  story: "אתה מציג את הצוות ללקוח חדש. כל משפט לבדו נכון: דנה מנהלת את העיצוב. היא עבדה בלונדון. היא עונה מהר. ביחד זה נשמע כמו רשימת קניות. עכשיו תלמד לתלות פרט על משפט בלי לעצור אותו: Dana, who worked in London, runs the design team.",
  goals: [
    "להוסיף פרט בין פסיקים: My boss, who lives nearby, walks to work.",
    "להגיב על משפט שלם: He was late, which was strange.",
    "לחבר שתי פעולות של אותו אדם: Walking home, I met Dan.",
    "לפתוח בסיבה או במה שקדם: Not knowing the answer, I asked."
  ],
  coach: "World 4 (B2) bridge unit: non-defining relative clauses between commas with who, which, whose, where (never that, never dropped), which referring to the whole sentence (…, which surprised me), contrast with the defining clauses of World 3 (The man who called / Dan, who called); participle clauses with the same subject: -ing for two actions at once or for a reason (Feeling tired, I left), having + third form for something finished before (Having read the report, she called), third form for a passive meaning (Built in 1900, the house…), not + -ing for a negative. Typical Hebrew-speaker errors: 'Dana, that works with me', 'which it was strange', 'what was strange' for which, dangling participles ('Walking home, the rain started'), 'After I finish, I went' mixed forms, 'Being that'.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "nrl",
    name: "פרט בין פסיקים: , which… , who…",
    tag: "Dana, who works with me, … / He was late, which was strange.",
    goal: "להוסיף מידע על מי או מה שכבר ברור, ולהגיב על משפט שלם.",
    train: [["Dana,","subj","כבר ברור מי"],["who lives nearby,","adv","הפרט הנוסף"],["walks to work","v","המשפט עצמו"]],
    hint: ["אפשר למחוק את הפרט והמשפט עדיין ברור? אז בין פסיקים","בין פסיקים אף פעם לא that: who לאנשים, which לדברים","תגובה על כל המשפט: פסיק ואז which"],
    dis: ["that","what","it","who"],
    altl: "הפרט הנוסף",
    alt: { which: [["that","אחרי פסיק לא בא that. לדברים, ולתגובה על משפט שלם, אומרים which."],["what","what היא ״מה ש…״, והיא לא מחברת פרט אל מה שנאמר. כאן which."]],
      who: [["that","אחרי פסיק לא בא that. לאנשים אומרים who."],["which","which מתאימה לדברים ולמשפט שלם. כאן מדובר באדם, ולכן who."]],
      whose: [["who's","who's הוא who is. ״שה… שלו״ הוא whose, במילה אחת."],["that his","״ש… שלו״ הופך למילה אחת באנגלית: whose."]],
      where: [["which","אחרי המקום בא משפט שלם, עם מי ופועל, ולכן where: ״ששם״."],["that there","״ששם״ הוא מילה אחת באנגלית: where."]] },
    altn: {which:"״ש…״ או ״מה ש…״ אחרי פסיק: פרט על דבר, או תגובה על כל המשפט.", who:"״ש…״ אחרי פסיק: פרט נוסף על אדם שכבר ברור מי הוא.", whose:"״שה… שלו״ או ״שלה״ אחרי פסיק.", where:"״ששם״ אחרי פסיק: מה קורה במקום הזה."},
    chunks: FQ_ROWS("e h n", `
..., which was great.|…, וזה היה נהדר.|תגובה על כל מה שנאמר לפני הפסיק. אין צורך במשפט חדש.
..., which is why I called.|…, ולכן התקשרתי.|מחבר סיבה לתוצאה. שימושי במיוחד במיילים ובשיחות עבודה.
..., which means (that)...|…, כלומר…|מסביר את המשמעות: The server is down, which means we can't work.
my wife, who teaches math|אשתי, שמלמדת מתמטיקה|יש לי אישה אחת, ולכן הפרט נוסף ולא מזהה. זה בא בין פסיקים.
Haifa, where I grew up|חיפה, ששם גדלתי|״ששם״ הוא מילה אחת: where, בלי there אחריה.
two of whom / most of which|ששניים מהם / שרובם|אחרי כמות: whom לאנשים ו־which לדברים. רשמי, ומופיע בעיקר בכתיבה.
..., which reminds me...|…, וזה מזכיר לי…|זה מעבר טבעי לנושא חדש באמצע שיחה.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בעולם 3 למדת את who ו־which שמזהות: The man who called is my uncle (האיש שהתקשר הוא דוד שלי). בלעדיהן לא יודעים איזה איש. כאן הפרט רק נוסף על מישהו שכבר ברור: My uncle, who lives in Rome, called (דוד שלי, שגר ברומא, התקשר).",
        "הפסיקים הם כמו סוגריים. מוחקים את מה שביניהם, והמשפט עדיין עומד: My uncle called."]},
      {h:"איך בונים את זה", p:[
        "§אדם או דבר + , who / which + פרט + , + המשך המשפט → Dana, who runs the team, is here.",
        "§משפט שלם + , which + תגובה → It rained, which was a pity."]},
      {h:"בלי that, ובלי לוותר על המילה", p:[
        "בעולם 3 אפשר היה להחליף ב־that ולפעמים להשמיט: the book (that) I bought. בין פסיקים אי אפשר, לא זה ולא זה. אומרים The book, which I bought yesterday, is great (הספר, שקניתי אתמול, נהדר).",
        "גם it לא מצטרפת: which was strange, ולא which it was strange. which כבר עושה את העבודה של it."]},
      {h:"which על כל המשפט", p:[
        "זה השימוש הכי שימושי בדיבור. אומרים דבר, ואז מגיבים עליו בלי להתחיל מחדש: He didn't call, which worried me (הוא לא התקשר, וזה הדאיג אותי). We got a discount, which was nice (קיבלנו הנחה, וזה היה נחמד).",
        "בעברית אומרים ״מה ש…״ או ״וזה״. באנגלית what לא מתאימה כאן, כי היא פותחת רעיון חדש ולא מצביעה אחורה."]},
      {h:"whose ו־where בין פסיקים", p:[
        "whose היא ״שה… שלו״: Tom, whose son is in my class, is a doctor (תום, שהבן שלו בכיתה שלי, הוא רופא). where היא ״ששם״: We went to Eilat, where it's always hot (נסענו לאילת, ששם תמיד חם)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש ״ש…״ אחת לכל המקרים, עם פסיק ובלעדיו. לכן קל להמשיך עם that גם אחרי פסיק: Dana, that works with me. דובר אנגלית שומע את זה מיד.",
        "ובעברית מוסיפים ״זה״ או ״הוא״ בתוך הפרט: ״הוא איחר, מה שזה היה מוזר״. באנגלית המקום הזה כבר תפוס."]},
      {h:"מה דובר אנגלית שומע", p:[
        "My brother who lives in Haifa is a chef: יש לך כמה אחים, ואתה מדבר על זה מחיפה. My brother, who lives in Haifa, is a chef: יש לך אח אחד. בדיבור שומעים את הפסיקים כהפסקה קטנה."]}
    ],
    bridges: FQ_ROWS("h e n", `
הוא איחר, מה שהיה מוזר|He was late, which was strange.|״מה ש…״ על משפט שלם הוא which, ולא what.
אימא שלי, שגרה לבד, בת שמונים|My mother, who lives alone, is eighty.|אימא אחת, ולכן הפרט בין פסיקים.
הדוח, ששלחתי אתמול, היה ארוך|The report, which I sent yesterday, was long.|which נשארת גם כשאפשר היה להשמיט בלי הפסיקים.
ירד גשם, ולכן נשארנו בבית|It rained, which is why we stayed home.|which is why מחברת סיבה לתוצאה במשפט אחד.
נועה, שאחותה עובדת פה, באה לבקר|Noa, whose sister works here, came to visit.|״שאחותה״ הוא whose sister, בשתי מילים.
נסענו לחיפה, ששם הוא נולד|We drove to Haifa, where he was born.|״ששם״ הוא where, ולא מוסיפים there בסוף.`),
    pairs: FQ_PAIRS(`
My sister who lives in Rome called.|אחותי שגרה ברומא התקשרה. (יש לי כמה)|My mother, who lives in Rome, called.|אימא שלי, שגרה ברומא, התקשרה.|בלי פסיקים הפרט אומר איזו אחות, כי יש כמה. אימא יש אחת, ולכן הפרט הוא רק תוספת, והוא בא בין פסיקים.
He passed, which surprised me.|הוא עבר, וזה הפתיע אותי.|What surprised me was the score.|מה שהפתיע אותי היה הציון.|which מצביעה אחורה, על מה שנאמר. what פותחת רעיון חדש: ״הדבר ש…״.
=He was late, which was strange.|הוא איחר, וזה היה מוזר.|He was late. That was strange.|הוא איחר. זה היה מוזר.|אותה משמעות. משפט אחד זורם יותר, ושני משפטים נשמעים חדים יותר.
the phone that I bought|הטלפון שקניתי|my phone, which I bought in May|הטלפון שלי, שקניתי במאי|בראשון ״שקניתי״ אומר איזה טלפון, ולכן that. בשני ברור שזה שלי, ולכן פסיק ו־which.`),
    examples: FQ_EX(`
He was late, {which} was strange.|הוא איחר, וזה היה מוזר.|daily
My boss, {who} lives nearby, walks to work.|הבוס שלי, שגר קרוב, הולך לעבודה ברגל.|work
We went to Eilat, {where} it's always hot.|נסענו לאילת, ששם תמיד חם.|travel
My car, {which} is ten years old, still runs well.|הרכב שלי, שהוא בן עשר, עדיין נוסע טוב.|travel
Dana, {whose} father is a chef, can't cook at all.|דנה, שאבא שלה שף, לא יודעת לבשל בכלל.|food
She said yes, {which} made me happy.|היא אמרה כן, וזה שימח אותי.|feel
My wife, {who} hates flying, stayed home.|אשתי, ששונאת לטוס, נשארה בבית.|travel
The soup, {which} my son made, was delicious.|המרק, שהבן שלי הכין, היה טעים מאוד.|food
I forgot my phone, {which} is why I didn't call.|שכחתי את הטלפון, ולכן לא התקשרתי.|tech
Tom, {who} you met yesterday, is my cousin.|תום, שפגשת אתמול, הוא בן דוד שלי.|friends
They cancelled the party, {which} was a shame.|הם ביטלו את המסיבה, וזה היה חבל.|fun
Our teacher, {who} is from Ireland, talks very fast.|המורה שלנו, שהיא מאירלנד, מדברת מהר מאוד.|learn
The Wi-Fi is down, {which} means we can't work.|אין אינטרנט, כלומר אנחנו לא יכולים לעבוד.|tech
I grew up in Gedera, {where} my parents still live.|גדלתי בגדרה, ששם ההורים שלי עדיין גרים.|home
He never says thank you, {which} annoys me.|הוא אף פעם לא אומר תודה, וזה מעצבן אותי.|feel
My neighbor, {whose} dog barks all night, says sorry every morning.|השכן שלי, שהכלב שלו נובח כל הלילה, מתנצל כל בוקר.|home
This book, {which} I read in one day, changed my life.|הספר הזה, שקראתי ביום אחד, שינה לי את החיים.|learn
The kids slept well, {which} was a miracle.|הילדים ישנו טוב, וזה היה נס.|home
Our team, {which} started with two people, now has twenty.|הצוות שלנו, שהתחיל עם שני אנשים, מונה עכשיו עשרים.|work
Maya, {who} never complains, was really upset.|מאיה, שאף פעם לא מתלוננת, הייתה ממש נסערת.|friends
We won the game, {which} nobody expected.|ניצחנו במשחק, ואף אחד לא ציפה לזה.|fun
My old laptop, {which} weighs a ton, still works.|המחשב הישן שלי, ששוקל טונה, עדיין עובד.|tech
She teaches in Haifa, {where} everyone knows her name.|היא מלמדת בחיפה, ששם כולם יודעים את השם שלה.|learn
I got up at five, {which} I never do.|קמתי בחמש, מה שאני אף פעם לא עושה.|daily
+The proposal, {which} took us three weeks, was rejected.|ההצעה, שעבדנו עליה שלושה שבועות, נדחתה.|work
+Our main supplier, {whose} prices doubled, lost the contract.|הספק הראשי שלנו, שהמחירים שלו הוכפלו, הפסיד את החוזה.|work
+Costs fell by a third, {which} surprised the investors.|העלויות ירדו בשליש, וזה הפתיע את המשקיעים.|work
+Dr. Levi, {who} led the research, will answer your questions.|ד״ר לוי, שהובילה את המחקר, תענה על השאלות שלכם.|learn
+The system crashed twice, {which} raises serious concerns.|המערכת קרסה פעמיים, וזה מעורר חששות כבדים.|tech
+We moved to Berlin, {where} the company has its headquarters.|עברנו לברלין, ששם נמצא המטה של החברה.|work
+Students get instant feedback, {which} keeps them motivated.|התלמידים מקבלים משוב מיידי, וזה שומר על המוטיבציה שלהם.|learn
+My colleague, {who} speaks four languages, handled the negotiation.|העמית שלי, שמדבר ארבע שפות, ניהל את המשא ומתן.|work`)
  },
  {
    id: "ptc",
    name: "פעולה פותחת: Walking home, I…",
    tag: "Walking home, I met Dan. / Having finished, she left.",
    goal: "לחבר שתי פעולות של אותו אדם, בלי לחזור על מי ועל המחבר.",
    train: [["Walking home,","ing","הפעולה הפותחת"],["I","subj","מי"],["met Dan","v","הפעולה המרכזית"]],
    hint: ["אותו אדם בשני הצדדים? אפשר לפתוח ב־ing","הפתיחה קרתה קודם והסתיימה? Having והצורה השלישית","משהו נעשה לו? הצורה השלישית: Built in 1900"],
    dis: ["walk","to","having","because"],
    altl: "הפעולה הפותחת",
    alt: k => { const B = {Walking:"walk",Feeling:"feel",Looking:"look",Having:"have",Being:"be",Living:"live",Working:"work",Knowing:"know",Hearing:"hear",Opening:"open",Driving:"drive",Running:"run",Waiting:"wait",Studying:"study",Using:"use",Coming:"come",Wanting:"want",Hoping:"hope",Realizing:"realize",Seeing:"see",Reading:"read",Compared:"compare",Built:"build",Written:"write",Made:"make",Surprised:"surprise",Worried:"worry",Asked:"ask",Located:"locate",Designed:"design",Founded:"found",Considering:"consider",leaving:"leave",making:"make",laughing:"laugh",listening:"listen",saying:"say",causing:"cause",knowing:"know",wanting:"want",feeling:"feel",having:"have",being:"be"};
      const p = k.split(" "), cap = x => /^[A-Z]/.test(k) ? x[0].toUpperCase() + x.slice(1) : x;
      if (p[0] === "Not") { const b = B[p[1]]; return [["Don't " + b, `Don't הייתה פותחת פקודה. את הפתיחה שוללים עם Not ואז ing: ${k}.`], ["Not " + b, `אחרי Not הפועל מקבל ing: ${k}.`]]; }
      if (p[0] === "Having" && p.length > 1) { const pp = p[p.length - 1], pb = {finished:"finish",read:"read",lived:"live",eaten:"eat",lost:"lose",seen:"see",worked:"work",studied:"study",spent:"spend",failed:"fail",reviewed:"review",taught:"teach",made:"make"}[pp]; return [["Have " + pp, `בפתיחה have מקבלת ing: ${k}.`], pb === pp ? ["Had to " + pp, `Had to היא ״הייתי חייב״. ״אחרי ש…״ כאן הוא ${k}.`] : ["Having " + pb, `אחרי Having באה הצורה השלישית: ${k}.`]]; }
      const b = B[k]; if (!/ing$/.test(k)) return [[cap(b), `הדבר לא עשה, אלא נעשה לו, ולכן הצורה השלישית: ${k}.`], ["Was " + k.toLowerCase(), `בפתיחה כזאת אין was. הצורה השלישית באה לבד: ${k}.`]];
      return [[cap(b), `פועל נקי לא יכול לחבר שתי פעולות. החיבור הוא ה־ing: ${k}.`], [(/^[A-Z]/.test(k) ? "I was " : "was ") + k.toLowerCase(), `עם was זה כבר משפט נפרד, וחסר לו מחבר. ing לבדה מחברת: ${k}.`]]; },
    altn: k => /^Having \w/.test(k) ? "״אחרי ש…״ או ״מכיוון שכבר…״: הסתיים לפני הפעולה המרכזית." : /^Not /.test(k) ? "״מכיוון שלא…״: פתיחה בשלילה, Not ואז ing." : /ing$/.test(k) ? "״תוך כדי״ או ״מכיוון ש…״: פעולה של אותו אדם, בלי לחזור על מי." : "הצורה השלישית פותחת: משהו שנעשה למי שהמשפט מדבר עליו.",
    chunks: FQ_ROWS("e h n", `
Walking home, I met Dan.|בדרך הביתה ברגל פגשתי את דן.|שתי פעולות של אותו אדם. ה־ing מחליפה את while I was.
Feeling tired, I left early.|הרגשתי עייף, ולכן יצאתי מוקדם.|הפתיחה היא הסיבה. because לא נחוצה.
Having finished, she went home.|אחרי שסיימה, היא הלכה הביתה.|Having אומרת: קודם זה הסתיים, ורק אחר כך השאר.
Not knowing what to say, I smiled.|לא ידעתי מה לומר, אז חייכתי.|השלילה היא Not, והיא באה לפני ה־ing.
Compared to last year...|בהשוואה לשנה שעברה…|הצורה השלישית כפתיחה קבועה. שימושית מאוד בדוחות ובמצגות.
Generally speaking...|באופן כללי…|פתיחה קבועה של הכללה, שלא קשורה למי שעושה את הפעולה.
Looking back, I was lucky.|במבט לאחור, היה לי מזל.|ביטוי קבוע לסיכום של תקופה או של החלטה.`),
    sections: [
      {h:"מה זה אומר", p:[
        "כשאותו אדם עושה שתי פעולות, אפשר לפתוח באחת מהן בלי לומר מי: Walking home, I met Dan (בדרך הביתה פגשתי את דן). זה קיצור של While I was walking home. המשפט קצר ונשמע כתוב היטב.",
        "הפתיחה יכולה להיות גם סיבה: Being a teacher, I notice mistakes (בתור מורה, אני שם לב לטעויות). השומע מבין לבד אם זה ״תוך כדי״ או ״מכיוון ש״."]},
      {h:"איך בונים את זה", p:[
        "§verb-ing + השאר, + מי + פועל → Feeling tired, I went to bed.",
        "§Having + הצורה השלישית, + מי + פועל → Having eaten, we left.",
        "§הצורה השלישית + השאר, + מי + פועל → Built in 1900, the house needs work."]},
      {h:"הכלל שאסור לשבור: אותו אדם", p:[
        "מי שבא מיד אחרי הפסיק הוא מי שעשה את הפתיחה. Walking home, I saw a fox (כשהלכתי הביתה ראיתי שועל): אני הלכתי. אבל Walking home, the rain started אומר שהגשם הלך הביתה.",
        "אם אלה שני אנשים או דברים שונים, חוזרים למשפט רגיל: While I was walking home, the rain started (כשהלכתי הביתה התחיל לרדת גשם)."]},
      {h:"Having: כשאחת הסתיימה קודם", p:[
        "ing לבדה היא ״תוך כדי״ או ״מיד אז״. כשחשוב שהפעולה הראשונה כבר הסתיימה, אומרים Having והצורה השלישית: Having read the contract, she refused to sign (אחרי שקראה את החוזה, היא סירבה לחתום)."]},
      {h:"כשמשהו נעשה לו", p:[
        "כשמי שבמשפט לא עשה, אלא עשו לו, פותחים בצורה השלישית: Made in Italy, these shoes last forever (הנעליים האלה תוצרת איטליה, והן מחזיקות לנצח). Surprised by the question, he said nothing (השאלה הפתיעה אותו, והוא לא אמר כלום)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש דבר דומה, ״בלכתי הביתה״, אבל הוא נשמע ספרותי. באנגלית זה רגיל לגמרי בסיפור, במייל ובדוח, וגם בדיבור של אנשים משכילים.",
        "הטעות הנפוצה היא להשאיר את המחבר ואת מי וגם להוסיף ing: Because being tired, I left. בוחרים: Because I was tired, או Being tired."]},
      {h:"מה דובר אנגלית שומע", p:[
        "שני משפטים קצרים, I was tired. I left, נשמעים כמו ילד שמספר. Feeling tired, I left נשמע רהוט. אבל לא בכל משפט: אחד או שניים בפסקה מספיקים."]}
    ],
    bridges: FQ_ROWS("h e n", `
כשהלכתי הביתה פגשתי חבר|Walking home, I met a friend.|״כשהלכתי״ הופך ל־Walking, כי אני עשיתי את שתי הפעולות.
מכיוון שלא ידעתי את הדרך, שאלתי|Not knowing the way, I asked.|השלילה לפני ה־ing, בלי because ובלי I.
אחרי שסיימנו לאכול, יצאנו|Having finished eating, we went out.|Having finished: קודם זה הסתיים.
הבית, שנבנה ב־1900, יפה|Built in 1900, the house is beautiful.|הבית לא בנה. בנו אותו, ולכן הצורה השלישית.
הוא ישב שם והקשיב למוזיקה|He sat there listening to music.|הפעולה השנייה יכולה לבוא גם בסוף, בלי and.
בתור הורה, אני מבין אותך|Being a parent, I understand you.|״בתור״ הוא Being, כשזו הסיבה למה שבא אחר כך.`),
    pairs: FQ_PAIRS(`
=While I was walking home, I met Dan.|כשהלכתי הביתה, פגשתי את דן.|Walking home, I met Dan.|כשהלכתי הביתה, פגשתי את דן.|אותו סיפור. המשפט השני קצר יותר, ומתאים במיוחד לכתיבה.
Reading the email, she smiled.|היא חייכה תוך כדי קריאת המייל.|Having read the email, she called me.|אחרי שקראה את המייל, היא התקשרה אליי.|ing: שתי הפעולות ביחד. Having: הראשונה הסתיימה, ורק אז באה השנייה.
Asking the question, he smiled.|הוא חייך כששאל את השאלה.|Asked the question, he smiled.|כששאלו אותו את השאלה, הוא חייך.|ing: הוא השואל. הצורה השלישית: הוא הנשאל. שתי אותיות מחליפות את הצדדים.
Walking home, I felt the rain.|כשהלכתי הביתה, הרגשתי את הגשם.|While I was walking home, the rain started.|כשהלכתי הביתה, התחיל לרדת גשם.|במשפט הראשון אני עשיתי את שתי הפעולות. בשני הגשם התחיל, ולכן צריך משפט מלא עם I.`),
    examples: FQ_EX(`
{Walking} home, I met an old friend.|כשהלכתי הביתה, פגשתי חבר ותיק.|friends
{Feeling} tired, she went to bed early.|היא הרגישה עייפה, ולכן הלכה לישון מוקדם.|feel
{Having finished} dinner, we watched a movie.|אחרי שסיימנו לאכול ארוחת ערב, ראינו סרט.|fun
{Not knowing} the answer, I said nothing.|לא ידעתי את התשובה, ולכן לא אמרתי כלום.|learn
{Looking} out the window, he saw the taxi.|כשהסתכל מהחלון, הוא ראה את המונית.|travel
{Built} in 1900, the hotel still looks great.|המלון נבנה ב־1900, והוא עדיין נראה נהדר.|travel
{Being} a parent, I worry about everything.|בתור הורה, אני מודאג מהכול.|home
{Opening} the door, I smelled fresh coffee.|כשפתחתי את הדלת, הרחתי קפה טרי.|home
{Having lived} in Paris, she speaks good French.|היא גרה בפריז, ולכן היא מדברת צרפתית טובה.|learn
{Not wanting} to be late, we took a taxi.|לא רצינו לאחר, ולכן לקחנו מונית.|travel
{Made} with real butter, these cookies are amazing.|העוגיות האלה עשויות מחמאה אמיתית, והן מדהימות.|food
{Hearing} the news, everyone went quiet.|כששמעו את החדשות, כולם השתתקו.|feel
{Waiting} for the bus, I finished my book.|בזמן שחיכיתי לאוטובוס, סיימתי את הספר.|daily
{Surprised} by the price, we left the store.|המחיר הפתיע אותנו, ויצאנו מהחנות.|daily
He walked out of the room {laughing}.|הוא יצא מהחדר וצחק.|fun|הפעולה השנייה יכולה לבוא גם בסוף. היא עדיין של אותו אדם, ולכן לא צריך and.
{Having lost} his keys, he slept at my place.|הוא איבד את המפתחות, ולכן ישן אצלי.|home
{Working} from home, I save two hours a day.|אני עובד מהבית, וכך חוסך שעתיים ביום.|work
{Written} in simple English, the book is easy to follow.|הספר כתוב באנגלית פשוטה, וקל לעקוב אחריו.|learn
She left the meeting early, {saying} she was sick.|היא יצאה מהישיבה מוקדם, ואמרה שהיא חולה.|work
{Having eaten} too much, we couldn't move.|אכלנו יותר מדי, ולכן לא יכולנו לזוז.|food
{Using} this app, you can learn anywhere.|בעזרת האפליקציה הזאת אפשר ללמוד בכל מקום.|tech
{Not having} a car, I walk everywhere.|אין לי רכב, ולכן אני הולך לכל מקום ברגל.|daily
{Worried} about the battery, I turned off the screen.|דאגתי לסוללה, ולכן כיביתי את המסך.|tech
{Running} for the train, he dropped his phone.|כשרץ לרכבת, נפל לו הטלפון.|travel
+{Having reviewed} the data, the team changed its strategy.|אחרי שבדק את הנתונים, הצוות שינה את האסטרטגיה.|work
+{Compared} to last year, sales are up twelve percent.|בהשוואה לשנה שעברה, המכירות עלו בשנים־עשר אחוזים.|work
+{Realizing} the risk, the investors withdrew their offer.|כשהבינו את הסיכון, המשקיעים משכו את ההצעה שלהם.|work
+{Designed} for beginners, the course assumes no experience.|הקורס תוכנן למתחילים, והוא לא מניח ניסיון קודם.|learn
+The server failed overnight, {causing} serious delays.|השרת קרס במהלך הלילה, וזה גרם לעיכובים רציניים.|tech|כאן הפעולה השנייה היא תוצאה: קרס, ובכך גרם לעיכובים. נפוץ מאוד בחדשות ובדוחות.
+{Having taught} for years, I know when a class is lost.|לימדתי שנים, ולכן אני יודע מתי כיתה הלכה לאיבוד.|learn
+{Not being} an expert, I asked someone else.|אני לא מומחה, ולכן שאלתי מישהו אחר.|work
+{Founded} in 2015, the company now employs two hundred people.|החברה נוסדה ב־2015, וכיום היא מעסיקה מאתיים אנשים.|work`)
  }
  ],
  traps: FQ_ASK("trap", {nrl: `
הוא איחר, מה שהיה מוזר.|He was late, which was strange.|He was late, what was strange.|He was late, which it was strange.|תגובה על משפט שלם היא which אחרי פסיק. what היא תרגום של ״מה״, והיא פותחת רעיון חדש במקום להצביע אחורה. it מיותרת, כי which כבר ממלאת את המקום שלה.
דנה, שעובדת איתי, גרה פה.|Dana, who works with me, lives here.|Dana, that works with me, lives here.|Dana, who she works with me, lives here.|אחרי פסיק לא בא that. לאנשים אומרים who. she מיותרת: who היא כבר מי שעובד, ושתיהן ביחד הן כמו לומר ״שהיא היא עובדת איתי״.
נסענו לחיפה, ששם הוא נולד.|We drove to Haifa, where he was born.|We drove to Haifa, which he was born.|We drove to Haifa, where he was born there.|״ששם״ הוא where. which מתאימה כשהמקום עצמו הוא מי שעושה, כמו Haifa, which is in the north. there מיותרת, כי where כבר אומרת ״שם״.
תום, שהבן שלו בכיתה שלי, הוא רופא.|Tom, whose son is in my class, is a doctor.|Tom, who his son is in my class, is a doctor.|Tom, who's son is in my class, is a doctor.|״שהבן שלו״ הוא whose son, שתי מילים. who his הוא תרגום של כל חלק בנפרד. who's נשמעת בדיוק אותו דבר, אבל היא קיצור של who is.
פספסתי את הרכבת, ולכן איחרתי.|I missed the train, which is why I was late.|I missed the train, that is why I was late.|I missed the train, which why I was late.|which is why מחברת סיבה לתוצאה במשפט אחד. that אחרי פסיק לא מחברת: צריך נקודה, That's why. בלי is חסר פועל בחיבור עצמו, והמשפט נקטע.`, ptc: `
כשהלכתי הביתה, התחיל לרדת גשם.|While I was walking home, it started to rain.|Walking home, it started to rain.|While walking home, the rain started.|הגשם לא הלך הביתה. פתיחה עם ing מתאימה רק כשאותו אדם עושה את שתי הפעולות. כאן אני הלכתי, והגשם התחיל, ולכן צריך משפט מלא עם I.
לא ידעתי את הדרך, ולכן שאלתי.|Not knowing the way, I asked.|Don't knowing the way, I asked.|Because not knowing the way, I asked.|שוללים את הפתיחה עם Not לפני ה־ing. don't דורשת פועל נקי ומי לפניו. because מחכה למשפט שלם: Because I didn't know the way.
אחרי שקראה את החוזה, היא סירבה.|Having read the contract, she refused.|Having reading the contract, she refused.|Have read the contract, she refused.|קודם קראה עד הסוף, ורק אז סירבה: Having והצורה השלישית. אחרי having לא באה ing נוספת. Have בלי ing לא יכולה לפתוח חיבור כזה.
המלון נבנה ב־1900, והוא יפה.|Built in 1900, the hotel is beautiful.|Building in 1900, the hotel is beautiful.|Was built in 1900, the hotel is beautiful.|המלון לא בנה, אלא בנו אותו, ולכן הצורה השלישית. Building היה אומר שהמלון בונה. was הופכת את הפתיחה למשפט בלי מי, וזה לא אפשרי.
היא יצאה מהחדר וצחקה.|She left the room laughing.|She left the room laugh.|She left the room was laughing.|הפעולה השנייה באה אחרי הראשונה עם ing, בלי and. laugh לבדה לא מתחברת לפועל שכבר קיים במשפט. was laughing היא פועל שני שחסר לו מי או מחבר.`}),
  choose: FQ_ASK("choose", {nrl: `
She didn't say hello, ___ was rude.|which|what|that|התשובה: which. זו תגובה על כל המשפט. what לא מצביעה אחורה, אל מה שכבר נאמר, ו־that לא באה אחרי פסיק.
My grandfather, ___ is ninety, still drives.|who|which|that|התשובה: who, כי מדובר באדם. which מתאימה לדברים ולא לאנשים, ו־that לא יכולה לבוא בין פסיקים.
Our office, ___ has no windows, is very cheap.|which|where|who|התשובה: which. המשרד הוא מי ש״יש לו״, ולכן לא where. where מתאימה כשאחריה בא משפט עם מי אחר: where I work.
They gave us a discount, which ___ nice.|was|it was|is being|התשובה: was. which היא כבר מי שהיה נחמד, ולכן it מיותרת. is being מתאימה להתנהגות שנמשכת עכשיו.
Nina, ___ brother is a pilot, is afraid of flying.|whose|who's|which|התשובה: whose, ״שאח שלה״. who's היא קיצור של who is, ו־which לא מביעה שייכות לפני מילה כמו brother.
I work in Tel Aviv, ___ parking is impossible.|where|which|that|התשובה: where, ״ששם״. אחריה בא משפט שלם, parking is impossible. which הייתה צריכה להיות מי שעושה, ו־that לא באה אחרי פסיק.
The printer is broken, which ___ we can't finish today.|means|it means|mean|התשובה: means. which מצביעה על משפט אחד, ולכן s. it מיותרת, כי which כבר ממלאת את מקומה, ו־mean מתאימה לרבים.`, ptc: `
___ to the radio, I heard your song.|Listening|Listen|Listened|התשובה: Listening. אני האזנתי וגם שמעתי, ולכן ing מחברת. Listen פותחת פקודה, ו־Listened לבדה לא מחברת.
___ in Japan, this car never breaks down.|Made|Making|Make|התשובה: Made. הרכב לא ייצר, אלא יוצר. Making היה אומר שהרכב עצמו מייצר משהו, ו־Make פותחת פקודה.
Having ___ the house, they moved to the coast.|sold|sell|selling|התשובה: sold. אחרי Having באה הצורה השלישית. sell היא הצורה שבמילון, ו־ing נוספת לא באה אחרי having.
Not ___ to wake the baby, I whispered.|wanting|want|wanted to|התשובה: wanting. אחרי Not בפתיחה כזאת הפועל מקבל ing. want לבדה לא מחברת, ו־wanted to כבר כוללת to נוספת.
He spent the evening ___ old photos.|looking at|look at|looked at|התשובה: looking at. הפעולה השנייה מצטרפת עם ing. look ו־looked לא מתחברות לפועל שכבר קיים, spent.
While I was cooking, ___ rang.|the phone|and the phone|was the phone|התשובה: the phone. יש כאן משפט מלא עם I, ולכן מותר לעבור לדבר אחר בצד השני. while כבר מחברת, ולכן and מיותרת, ו־was שייכת לשאלה.
___ back, I think we made the right choice.|Looking|Look|Looked|התשובה: Looking. Looking back הוא הביטוי הקבוע ל״במבט לאחור״. Look back הוא פקודה, ו־Looked back היא סתם עבר בלי מי.`}),
  meaning: FQ_ASK("meaning", {nrl: `
He forgot again, which didn't surprise me.|הוא שכח שוב, וזה לא הפתיע אותי|הוא שכח שוב דבר שלא הפתיע אותי|הוא שכח שוב להפתיע אותי|which מצביעה על כל המשפט: על זה שהוא שכח. אם היא הייתה מדברת על דבר מסוים, הוא היה מופיע מיד לפניה.
The students, who were tired, went home.|התלמידים, כולם, היו עייפים והלכו הביתה|רק התלמידים העייפים הלכו הביתה|התלמידים התעייפו ונשארו|הפסיקים אומרים שהפרט מתאים לכולם. בלי פסיקים, The students who were tired went home, הלכו רק העייפים, והשאר נשארו.
He's quitting, which reminds me, did you call HR?|הוא מתפטר, וזה מזכיר לי: התקשרת למשאבי אנוש?|הוא מתפטר כי הזכרתי לו להתקשר|הוא יזכיר לי כשהוא יתפטר|which reminds me הוא ביטוי שקופץ לנושא קרוב. אחריו אפשר להמשיך אפילו בשאלה, וזה נשמע טבעי בשיחה.`, ptc: `
Strictly speaking, it's not my job.|אם לדייק, זה לא התפקיד שלי|הוא מדבר בקשיחות על העבודה שלי|אסור לי לדבר על העבודה|ביטוי קבוע לפתיחה של דיוק או הסתייגות, כמו Generally speaking. לא מדובר באדם שמדבר, ולא בקשיחות.
Having said that, I still like the idea.|ובכל זאת, אני עדיין אוהב את הרעיון|אמרתי שאני אוהב את הרעיון|אחרי שהוא אמר את זה, אהבתי את הרעיון|ביטוי שמרכך את מה שנאמר לפניו: ״אחרי שאמרתי את זה״, כלומר ״עם זאת״. בא תמיד אחרי ביקורת או הסתייגות.
Given the choice, I'd stay home.|אם היו נותנים לי לבחור, הייתי נשאר בבית|נתתי להם לבחור, ונשארתי בבית|בחרתי להישאר בבית|הצורה השלישית Given: נותנים לי, ולא אני נותן. יחד עם would זה מצב מדומיין. ״בחרתי״ הוא I chose to stay.`}),
  scene: {
    who: "Mr. Hall · a new client",
    intro: "אתה מציג את הצוות ואת הפרויקט למר הול. נסה לחבר פרטים למשפט אחד, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: פרט בין פסיקים עם who ו־which, ופתיחה עם ing או Having.",
    q: [
      {e:"Nice to meet you. Who will I be working with?", h:"הצג את דנה, שמנהלת את העיצוב. היא תהיה איש הקשר שלו.", m:"Dana, who runs the design team, will be your contact."},
      {e:"Good. And when did you start this project?", h:"אמור שהתחלתם במרץ, וזה היה מוקדם מהמתוכנן.", m:"We started in March, which was earlier than planned."},
      {e:"What did you do first?", h:"ספר שאחרי שדיברתם עם חמישים משתמשים, שיניתם את התוכנית.", m:"Having talked to fifty users, we changed the plan."},
      {e:"Interesting. Where is your team based?", h:"אמור שבחיפה, ששם נמצא המשרד הראשי.", m:"In Haifa, where our main office is."},
      {e:"And what worries you most?", h:"ענה בכנות שהתקציב קטן, ולכן אתם עובדים בשלבים.", m:"The budget is small, which is why we work in stages."},
      {e:"I like your honesty. Shall we continue?", h:"הסכם, ואמור שבתור מורה לשעבר אתה אוהב שאלות.", m:"Of course. Being a former teacher, I love questions."}
    ]
  }
});
