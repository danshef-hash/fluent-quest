/* World 3, a bridge to real conversation: checking with a small question at the end, and agreeing in two words. Both reuse every helper word taught so far. */
window.UNITS.push({
  id: "u3h", world: 3, order: 3, bridge: 1,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "נכון? גם אני",
  story: "ארוחת צהריים עם הצוות. כולם מדברים מהר, ואתה רוצה להשתתף: לבדוק שהבנת (״זה סגור, נכון?״) ולהסכים (״גם אני״). בעברית אלה שתי מילים שלא משתנות. באנגלית הן בנויות מהמילים הקטנות שכבר למדת: is, do, did, have, can.",
  goals: [
    "לבדוק שהבנת נכון: It's closed, isn't it? You don't smoke, do you?",
    "להסכים עם משפט חיובי: So do I. So am I. So did I.",
    "להסכים עם משפט שלילי: Neither do I. Me neither.",
    "לענות על שאלת ״נכון?״ בלי להתבלבל בין Yes ל־No"
  ],
  coach: "World 3 (B1) bridge unit: question tags (positive sentence + negative tag, negative sentence + positive tag, the helper of the sentence: be, do/does/did, have/has, can, will, should; let's … shall we, I'm … aren't I) and how to answer them; short agreement with So + helper + person and Neither + helper + person, Me too / Me neither, too / either at the end, and disagreement (I do. / I don't.). Typical Hebrew-speaker errors: using one fixed tag for everything (isn't it? / no? / right? after every sentence), 'You live here, isn't it?', 'So I do', 'Also me', 'Me too' after a negative sentence, 'Neither I do', 'I don't too', answering Yes to a negative tag when the meaning is No.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "tag",
    name: "נכון? isn't it? don't you?",
    tag: "It's cold, isn't it? / You live here, don't you?",
    goal: "לבדוק או לחפש הסכמה, עם שאלה קטנה בסוף המשפט.",
    train: [["It's cold,","subj","המשפט"],["isn't","be","אותה מילה קטנה, הפוכה"],["it?","rest","אותו מי"]],
    hint: ["חפש את המילה הקטנה של המשפט: is, have, can, will. אין? אז do, does או did","משפט חיובי, זנב שלילי. משפט שלילי, זנב חיובי","בסוף תמיד he, she, it, they, ולא השם"],
    dis: ["no","right","isn't","it"],
    altl: "השאלה הקטנה",
    alt: (k) => { const [h, s] = k.split(" "), neg = /n't$/.test(h), b = h.replace(/n't$/, ""), be = /^(is|are|was|were)$/.test(b), past = /^(was|were|did)$/.test(b), three = /^(he|she|it)$/.test(s);
      const o = be ? (past ? "did" : three ? "does" : "do") : (past ? (three || s === "I" ? "was" : "were") : three ? "is" : s === "I" ? "am" : "are");
      const w = neg ? (o === "am" ? "aren't" : o + "n't") : o;
      const why = be ? `במשפט יש צורה של be, ולכן גם השאלה הקטנה בנויה ממנה: ${k}?` : /^(do|does|did)$/.test(b) ? `במשפט יש פועל רגיל ואין be, ולכן השאלה הקטנה היא עם ${b}: ${k}?` : b === "shall" ? "אחרי let's הזנב תמיד אותו דבר: shall we?" : `המילה הקטנה של המשפט חוזרת גם בסוף: ${k}?`;
      return [[w + " " + s, why], [s + " " + h, `הזנב הוא שאלה, ולכן המילה הקטנה באה לפני מי: ${k}?`]]; },
    altn: k => /n't/.test(k) ? "״נכון?״ אחרי משפט חיובי: אותה מילה קטנה, בשלילה." : /^shall/.test(k) ? "״טוב?״ אחרי let's. ביטוי קבוע." : "״נכון?״ אחרי משפט שלילי: אותה מילה קטנה, בלי not.",
    chunks: FQ_ROWS("e h n", `
It's cold, isn't it?|קר, נכון?|פתיחה קלאסית לשיחה. לא באמת שואלים, מחפשים הסכמה.
You live here, don't you?|אתה גר פה, נכון?|live הוא פועל רגיל, ולכן הזנב עם do.
You don't smoke, do you?|אתה לא מעשן, נכון?|המשפט כבר שלילי, ולכן הזנב חיובי.
You've met Dana, haven't you?|פגשת את דנה, נכון?|have חוזרת בזנב, כי היא המילה הקטנה של המשפט.
Let's go, shall we?|בוא נזוז, טוב?|הזנב הקבוע של let's, ולא משתנה אף פעם.
I'm late, aren't I?|אני מאחר, נכון?|יוצא מן הכלל: amn't לא קיים, ולכן aren't I.
..., right?|…, נכון?|מילה אחת שמתאימה לכל משפט. טובה בדיבור, ולא במכתב רשמי.`),
    sections: [
      {h:"מה זה אומר", p:[
        "בעברית מוסיפים ״נכון?״ או ״לא?״ לכל משפט. באנגלית הזנב בנוי מחדש כל פעם, מהמילה הקטנה של המשפט: It's closed, isn't it? (זה סגור, נכון?) You can swim, can't you? (אתה יודע לשחות, נכון?)",
        "הוא לא שאלה רגילה. כשאתה כמעט בטוח ורוצה אישור, הקול יורד. כשאתה באמת לא יודע, הקול עולה."]},
      {h:"איך בונים את זה", p:[
        "§משפט חיובי + מילה קטנה בשלילה + מי → He's nice, isn't he?",
        "§משפט שלילי + מילה קטנה חיובית + מי → He isn't here, is he?",
        "שני הצדדים תמיד הפוכים. אם אחד מהם עם not, השני בלי: You aren't angry, are you? (אתה לא כועס, נכון?)"]},
      {h:"איזו מילה קטנה", p:[
        "מסתכלים על המשפט. יש בו is, are, was, have, can, will או should? היא חוזרת בזנב: She has left, hasn't she? (היא יצאה, נכון?) They'll come, won't they? (הם יבואו, נכון?)",
        "אין בו מילה כזאת? משתמשים ב־do, does או did, לפי הזמן: You work here, don't you? She works here, doesn't she? They left early, didn't they? (הם יצאו מוקדם, נכון?)"]},
      {h:"מי בסוף", p:[
        "בסוף באה תמיד מילה קצרה, ולא השם: Dana is sick, isn't she? (דנה חולה, נכון?) The shop is closed, isn't it? (החנות סגורה, נכון?) Your parents live nearby, don't they? (ההורים שלך גרים קרוב, נכון?)",
        "this ו־that הופכות ל־it, ו־there נשארת: That's yours, isn't it? (זה שלך, נכון?) There's a problem, isn't there? (יש בעיה, נכון?)"]},
      {h:"איך עונים", p:[
        "עונים על העובדה, ולא על הניסוח. You don't smoke, do you? אם אתה לא מעשן, התשובה היא No, I don't. בעברית היית עונה ״כן, נכון״, ובאנגלית Yes היה אומר שאתה מעשן."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״נכון?״ היא מילה אחת לכל המצבים, ולכן מפתה לבחור זנב אחד ולהדביק אותו לכל משפט: You live here, isn't it? זו טעות שחוזרת אצל לומדים בכל העולם.",
        "אין לך זמן לבנות זנב? right? מתאימה תמיד: You live here, right? עדיף right אחת נכונה מאשר isn't it במקום הלא מתאים."]},
      {h:"מה דובר אנגלית שומע", p:[
        "זנב מתאים נשמע ידידותי, כי הוא מזמין את השני לדבר. בלי זנב, You're new here נשמע כמו קביעה. עם זנב, You're new here, aren't you? (אתה חדש פה, נכון?) זו פתיחה של שיחה."]}
    ],
    bridges: FQ_ROWS("h e n", `
אתה חדש פה, נכון?|You're new here, aren't you?|״נכון?״ נבנה מ־are, שמסתתרת ב־You're.
היא עובדת פה, לא?|She works here, doesn't she?|אין מילה קטנה במשפט, ולכן does.
לא שכחת, נכון?|You didn't forget, did you?|המשפט שלילי, ולכן הזנב חיובי: did.
הסרט היה טוב, נכון?|The movie was good, wasn't it?|בזנב לא חוזרים על the movie, אלא אומרים it.
אתה יודע לנהוג, נכון?|You can drive, can't you?|can חוזרת בזנב, בצורה השלילית.
יש פה חניה, נכון?|There's parking here, isn't there?|המילה there לא מתחלפת, והיא חוזרת גם בזנב.`),
    pairs: FQ_PAIRS(`
You live here, don't you?|אתה גר פה, נכון?|Do you live here?|אתה גר פה?|עם הזנב אתה כבר חושב שכן ורק מוודא. השאלה הרגילה לא מניחה כלום.
You're tired, aren't you?|אתה עייף, נכון?|You're not tired, are you?|אתה לא עייף, נכון?|הזנב תמיד הפוך מהמשפט. בראשון אתה חושב שהוא עייף, ובשני שלא.
=It's good, isn't it?|זה טוב, נכון?|It's good, right?|זה טוב, נכון?|שתי הדרכים נכונות. right מתאימה לכל משפט ונשמעת אמריקאית ויומיומית. isn't it נבנית לפי המשפט.
He's left, hasn't he?|הוא יצא, נכון?|He's late, isn't he?|הוא מאחר, נכון?|האות s אחרי he היא פעם has ופעם is. אחריה צורה שלישית, left? זו has. אחריה תיאור, late? זו is.`),
    examples: FQ_EX(`
It's cold today, {isn't it}?|קר היום, נכון?|daily
You live near here, {don't you}?|אתה גר קרוב לפה, נכון?|friends
She's your sister, {isn't she}?|היא אחותך, נכון?|friends
You don't eat meat, {do you}?|אתה לא אוכל בשר, נכון?|food|המשפט שלילי, ולכן הזנב חיובי. מי שלא אוכל בשר עונה No, I don't.
He works with you, {doesn't he}?|הוא עובד איתך, נכון?|work
They left early, {didn't they}?|הם יצאו מוקדם, נכון?|work
You can drive, {can't you}?|אתה יודע לנהוג, נכון?|travel
The soup is good, {isn't it}?|המרק טוב, נכון?|food
You haven't seen my keys, {have you}?|לא ראית את המפתחות שלי, נכון?|home|דרך מנומסת לשאול: הדובר כבר מניח שלא, ולא מאשים.
We'll be on time, {won't we}?|נגיע בזמן, נכון?|travel|will not מתקצרת ל־won't, וזה גם הזנב.
Dana isn't angry, {is she}?|דנה לא כועסת, נכון?|feel
The kids were tired, {weren't they}?|הילדים היו עייפים, נכון?|home
You've met my wife, {haven't you}?|פגשת את אשתי, נכון?|friends
It didn't work, {did it}?|זה לא עבד, נכון?|tech
This is your bag, {isn't it}?|זה התיק שלך, נכון?|travel|בזנב לא חוזרים על this, אלא אומרים it.
We should leave now, {shouldn't we}?|כדאי שנצא עכשיו, נכון?|daily
Let's take a break, {shall we}?|בוא נעשה הפסקה, טוב?|work
There's a bathroom here, {isn't there}?|יש פה שירותים, נכון?|travel
You won't tell anyone, {will you}?|לא תספר לאף אחד, נכון?|friends
The game was great, {wasn't it}?|המשחק היה נהדר, נכון?|fun
You like spicy food, {don't you}?|אתה אוהב אוכל חריף, נכון?|food
That exam was hard, {wasn't it}?|הבחינה הייתה קשה, נכון?|learn
Your parents don't live here, {do they}?|ההורים שלך לא גרים פה, נכון?|home
He can't hear us, {can he}?|הוא לא שומע אותנו, נכון?|tech
+The client has approved the budget, {hasn't she}?|הלקוחה אישרה את התקציב, נכון?|work
+We don't need a new server, {do we}?|אנחנו לא צריכים שרת חדש, נכון?|tech
+You backed up the files, {didn't you}?|גיבית את הקבצים, נכון?|tech
+The deadline hasn't changed, {has it}?|המועד האחרון לא השתנה, נכון?|work
+This approach makes more sense, {doesn't it}?|הגישה הזאת הגיונית יותר, נכון?|work
+Schools weren't prepared for this, {were they}?|בתי הספר לא היו מוכנים לזה, נכון?|learn
+It wasn't an easy decision, {was it}?|זו לא הייתה החלטה קלה, נכון?|feel
+You've worked with children before, {haven't you}?|כבר עבדת עם ילדים, נכון?|learn`)
  },
  {
    id: "sod",
    name: "גם אני: So do I, Neither do I",
    tag: "So do I. / Neither am I. / Me too. / Me neither.",
    goal: "להסכים בשתיים או שלוש מילים, אחרי משפט חיובי ואחרי משפט שלילי.",
    train: [["So","neg","גם"],["do","be","המילה הקטנה"],["I","rest","מי"]],
    hint: ["המשפט חיובי? So. המשפט שלילי? Neither","אותה מילה קטנה כמו במשפט: I'm tired, so am I","הסדר הפוך מהעברית: So do I, ולא So I do"],
    dis: ["too","also","am","neither"],
    altl: "ההסכמה",
    alt: k => { const [s, h, ...r] = k.split(" "), who = r.join(" "), three = /^(he|she|it|my brother|my wife|dana|mine|theirs|the second|the second one|the service|the new one)$/i.test(who), pl = !three && who !== "I";
      const be = /^(am|is|are|was|were)$/.test(h), past = /^(was|were|did)$/.test(h), o = be ? (past ? "did" : three ? "does" : "do") : (past ? (pl ? "were" : "was") : three ? "is" : pl ? "are" : "am");
      return [[`${s} ${o} ${who}`, be ? `במשפט הראשון יש be, ולכן גם ההסכמה עם be: ${k}.` : /^(do|does|did)$/.test(h) ? `במשפט הראשון יש פועל רגיל, ולכן ההסכמה עם ${h}: ${k}.` : `המילה הקטנה של המשפט הראשון, ${h}, חוזרת בהסכמה: ${k}.`],
        [`${s} ${who} ${h}`, `אחרי ${s} הסדר הוא כמו בשאלה: המילה הקטנה, ואז מי.`]]; },
    altn: k => /^so /i.test(k) ? "״גם…״ אחרי משפט חיובי. הסדר כמו בשאלה: מילה קטנה, ואז מי." : "״גם… לא״ אחרי משפט שלילי. Neither כבר כוללת את ה״לא״.",
    chunks: FQ_ROWS("e h n", `
So do I.|גם אני.|אחרי משפט עם פועל רגיל: “I love this song.” “So do I.”
So am I.|גם אני.|אחרי משפט עם be: “I'm hungry.” “So am I.”
Neither do I.|גם אני לא.|״לא״ כבר בתוך Neither, ולכן לא אומרים אותו שוב.
Me too. / Me neither.|גם אני. / גם אני לא.|הקיצור היומיומי, והוא מתאים לכל זמן ולכל פועל.
I do too. / I don't either.|גם אני. / גם אני לא.|אותה הסכמה בסדר רגיל. too לחיוב, ו־either לשלילה.
Really? I don't.|באמת? אני לא.|כשלא מסכימים, חוזרים רק על המילה הקטנה.
So does my brother.|גם אח שלי.|אחרי So אפשר לשים כל אדם, ולא רק I.`),
    sections: [
      {h:"מה זה אומר", p:[
        "מישהו אומר משהו, ואתה רוצה לומר ״גם אני״. באנגלית יש לזה דרך קצרה ומדויקת, והיא משתנה לפי המשפט ששמעת: I love coffee. So do I. ואם הוא אמר I'm tired, התשובה היא So am I.",
        "אחרי משפט שלילי לא אומרים So אלא Neither: I don't like mornings (אני לא אוהב בקרים). Neither do I (גם אני לא)."]},
      {h:"איך בונים את זה", p:[
        "§So + מילה קטנה + מי → So do I. / So is she. / So did we.",
        "§Neither + מילה קטנה + מי → Neither do I. / Neither can he.",
        "המילה הקטנה היא זו של המשפט ששמעת, אבל היא מתאימה לאדם החדש: I'm ready. So is Dana (אני מוכן. גם דנה)."]},
      {h:"אותו רעיון, עם כל הזמנים", p:[
        "I went home early. So did I (הלכתי הביתה מוקדם. גם אני). I've finished. So have I (סיימתי. גם אני). I can't sleep. Neither can I (אני לא מצליח לישון. גם אני לא). I'll wait. So will we (אני אחכה. גם אנחנו)."]},
      {h:"הדרכים הקלות יותר", p:[
        "Me too ו־Me neither מתאימות תמיד, ולא צריך לחשוב על מילה קטנה. הן יומיומיות מאוד, ומתאימות לשיחה ולהודעה.",
        "ואפשר גם בסדר רגיל, עם too או either בסוף: I do too (גם אני). I'm not either (גם אני לא)."]},
      {h:"גם כשמדברים על אנשים אחרים", p:[
        "המבנה שימושי במיוחד באמצע משפט: My wife speaks Russian, and so does her mother (אשתי מדברת רוסית, וגם אימא שלה). I don't eat meat, and neither do my kids (אני לא אוכל בשר, וגם הילדים שלי לא)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״גם אני״ מתורגם מילה במילה ל־Also me או Also I, ואף אחד מהם לא נשמע טבעי. also חיה באמצע משפט: I also like it.",
        "ו״גם אני לא״ כולל ״לא״, ולכן יוצא Me too not או Neither I don't. Neither היא כבר ״גם לא״. שלילה אחת מספיקה."]},
      {h:"מה דובר אנגלית שומע", p:[
        "“I don't like this.” “Me too.” השומע יבין, ובכל זאת יעצור לרגע, כי Me too מסכימה עם משפט חיובי. אחרי שלילה אומרים Me neither.",
        "So I do הוא סדר אחר עם משמעות אחרת: ״אכן כך״, כשמישהו מעיר את תשומת ליבך למשהו. להסכמה אומרים So do I."]}
    ],
    bridges: FQ_ROWS("h e n", `
גם אני (אחרי I like it)|So do I.|like הוא פועל רגיל, ולכן do חוזרת.
גם אני (אחרי I'm tired)|So am I.|אותה עברית, ומילה קטנה אחרת, כי המשפט עם be.
גם אני לא (אחרי I don't know)|Neither do I.|Neither כוללת את ה״לא״, ולכן do חיובית.
גם אשתי|So does my wife.|אדם שלישי, ולכן do הופכת ל־does.
אני עייף, וגם הוא|I'm tired, and so is he.|am שייכת ל־I. כשעוברים ל־he היא הופכת ל־is.
אני דווקא כן|I do, actually.|אי־הסכמה אחרי משפט שלילי. רק המילה הקטנה.`),
    pairs: FQ_PAIRS(`
=So do I.|גם אני.|Me too.|גם אני.|שתיהן נכונות אחרי I love it. Me too קלה ויומיומית. So do I נשמעת מלאה ומדויקת יותר.
I'm tired. – So am I.|אני עייף. – גם אני.|I need sleep. – So do I.|אני צריך לישון. – גם אני.|העברית זהה. באנגלית מקשיבים למשפט: am מחזירה am, ופועל רגיל כמו need מחזיר do.
I like it. – So do I.|אני אוהב את זה. – גם אני.|I don't like it. – Neither do I.|אני לא אוהב את זה. – גם אני לא.|So מסכימה עם ״כן״ ו־Neither עם ״לא״. בשתיהן המילה הקטנה חיובית.
=Neither do I.|גם אני לא.|I don't either.|גם אני לא.|אותה הסכמה. עם either המשפט נשאר בסדר רגיל ועם don't. עם Neither ה״לא״ עוברת להתחלה.`),
    examples: FQ_EX(`
She loves pizza, and {so do I}.|היא אוהבת פיצה, וגם אני.|food
I'm tired, and {so is he}.|אני עייף, וגם הוא.|feel
He doesn't smoke, and {neither do I}.|הוא לא מעשן, וגם אני לא.|daily|אחרי neither המילה הקטנה חיובית, כי ה״לא״ כבר בפנים.
We went home, and {so did they}.|הלכנו הביתה, וגם הם.|home
My sister can cook, and {so can I}.|אחותי יודעת לבשל, וגם אני.|food
I'm not ready, and {neither is she}.|אני לא מוכן, וגם היא לא.|travel
Dan works from home, and {so does Dana}.|דן עובד מהבית, וגם דנה.|work
I've seen it, and {so has my brother}.|ראיתי את זה, וגם אח שלי.|fun
They were late, and {so were we}.|הם איחרו, וגם אנחנו.|travel
I didn't sleep, and {neither did my wife}.|לא ישנתי, וגם אשתי לא.|home
You're right, and {so is he}.|אתה צודק, וגם הוא.|friends|שני אנשים יכולים להיות צודקים. be מתאימה את עצמה לכל אחד: are, is.
I can't swim, and {neither can they}.|אני לא יודע לשחות, וגם הם לא.|fun
The first test was easy, and {so was the second one}.|המבחן הראשון היה קל, וגם השני.|learn
He'll help, and {so will I}.|הוא יעזור, וגם אני.|friends
My phone is old, and {so is mine}.|הטלפון שלי ישן, וגם שלי.|tech
She hasn't eaten, and {neither have we}.|היא לא אכלה, וגם אנחנו לא.|food
I need a break, and {so do you}.|אני צריך הפסקה, וגם אתה.|work
The kids were happy, and {so was I}.|הילדים היו שמחים, וגם אני.|feel
We don't have a car, and {neither do they}.|אין לנו רכב, וגם להם אין.|travel
He studied all night, and {so did she}.|הוא למד כל הלילה, וגם היא.|learn
I won't go, and {neither will he}.|אני לא אלך, וגם הוא לא.|friends
The old app was slow, and {so is the new one}.|האפליקציה הישנה הייתה איטית, וגם החדשה.|tech|לכל צד הזמן שלו: הישנה was, והחדשה is.
My parents speak French, and {so do the kids}.|ההורים שלי מדברים צרפתית, וגם הילדים.|home
I don't understand it, and {neither does he}.|אני לא מבין את זה, וגם הוא לא.|learn
+Costs have gone up, and {so have the risks}.|העלויות עלו, וגם הסיכונים.|work
+Our team missed the deadline, and {so did theirs}.|הצוות שלנו פספס את המועד, וגם שלהם.|work
+Parents are worried, and {so are most teachers}.|ההורים מודאגים, וגם רוב המורים.|learn
+The first version didn't work, and {neither did the second}.|הגרסה הראשונה לא עבדה, וגם השנייה לא.|tech
+I'm not convinced, and {neither are the others}.|אני לא משוכנע, וגם האחרים לא.|work
+The hotel was disappointing, and {so was the service}.|המלון היה מאכזב, וגם השירות.|travel
+She's learned to delegate, and {so have I}.|היא למדה להאציל סמכויות, וגם אני.|work
+I don't regret the decision, and {neither does my wife}.|אני לא מתחרט על ההחלטה, וגם אשתי לא.|feel`)
  }
  ],
  traps: FQ_ASK("trap", {tag: `
אתה גר פה, נכון?|You live here, don't you?|You live here, isn't it?|You live here, aren't you?|הזנב חוזר על המילה הקטנה של המשפט. live הוא פועל רגיל, ולכן do. isn't it מתאים רק למשפט עם is, ו־aren't you רק למשפט עם are. זו הטעות הנפוצה ביותר כאן.
אתה לא מעשן, נכון?|You don't smoke, do you?|You don't smoke, don't you?|You don't smoke, yes?|המשפט כבר שלילי, ולכן הזנב חיובי: do you. שתי שליליות נשמעות כמו ויכוח. yes? בסוף הוא תרגום של ״כן?״, ובאנגלית אומרים right?
דנה חולה, נכון?|Dana is sick, isn't she?|Dana is sick, isn't Dana?|Dana is sick, doesn't she?|בסוף לא חוזרים על השם, אלא אומרים she. המשפט עם is, ולכן הזנב isn't. doesn't מתאים לפועל רגיל: Dana works here, doesn't she?
הם יצאו מוקדם, נכון?|They left early, didn't they?|They left early, don't they?|They left early, weren't they?|left הוא עבר, ולכן הזנב בעבר: did. don't מתאים להרגל בהווה: They leave early, don't they? weren't מתאים רק כשיש were במשפט.
בוא נתחיל, טוב?|Let's start, shall we?|Let's start, don't we?|Let's start, let we?|אחרי let's הזנב תמיד אותו דבר: shall we? זה אחד המקומות הבודדים שבהם shall עדיין נפוצה. don't we לא מתאים, כי זו הצעה ולא עובדה. let we לא קיים.`, sod: `
“I love this song.” – גם אני.|So do I.|So am I.|So I do.|love הוא פועל רגיל, ולכן חוזרים עם do. So am I מתאים אחרי משפט עם am: I'm hungry. So I do הוא סדר של משפט רגיל, ופירושו ״אכן כך״, לא ״גם אני״.
“I don't know.” – גם אני לא.|Neither do I.|So don't I.|Neither I do.|אחרי שלילה באה Neither, והיא כבר אומרת ״לא״. So מתאימה רק למשפט חיובי. אחרי Neither הסדר הוא כמו בשאלה: קודם do ואז I, ולא להפך.
“I'm tired.” – גם אני.|So am I.|So do I.|Also me.|המשפט עם am, ולכן גם התשובה. So do I מתאים אחרי פועל רגיל, כמו I need coffee. Also me הוא תרגום של ״גם אני״, ודובר אנגלית לא אומר את זה. Me too היא הדרך הקצרה.
“I didn't see it.” – גם אני לא.|Me neither.|Me too.|Me not too.|Me too מסכימה רק עם משפט חיובי. אחרי שלילה אומרים Me neither, או Neither did I. Me not too הוא תרגום של ״גם אני לא״, והוא לא קיים.
אשתי מדברת רוסית, וגם אימא שלה.|My wife speaks Russian, and so does her mother.|My wife speaks Russian, and so do her mother.|My wife speaks Russian, and so her mother does.|המילה הקטנה מתאימה לאדם שבא אחריה: her mother היא אחת, ולכן does. וגם הסדר הפוך מהעברית: קודם does ורק אחר כך her mother, כמו בשאלה.`}),
  choose: FQ_ASK("choose", {tag: `
You speak Hebrew, ___ you?|don't|aren't|isn't|התשובה: don't. speak הוא פועל רגיל, ולכן do בשלילה. aren't מתאים למשפט עם are, ו־isn't לא מתחבר ל־you.
He isn't coming, ___ he?|is|isn't|does|התשובה: is. המשפט שלילי, ולכן הזנב חיובי. isn't היה שלילה שנייה, ו־does מתאים לפועל בלי be.
We've met before, ___ we?|haven't|don't|aren't|התשובה: haven't. We've הוא We have, ולכן have חוזרת. don't היה מתאים ל־We meet, ו־aren't ל־We're.
She'll call us, ___ she?|won't|isn't|doesn't|התשובה: won't, כי She'll הוא She will. isn't ו־doesn't שייכים להווה, והמשפט כולו מדבר על העתיד.
That was fun, wasn't ___?|it|that|she|התשובה: it. this ו־that הופכות בזנב ל־it. that לא חוזרת בסוף, ו־she מתאימה רק כשמדברים על אישה.
There are more chairs, aren't ___?|there|they|it|התשובה: there. כשהמשפט פותח ב־There are, גם הזנב עם there. they היה מתאים ל־The chairs are here.
I'm early, ___ I?|aren't|amn't|don't|התשובה: aren't. זה יוצא מן הכלל: אין מילה amn't, ולכן שואלים aren't I? don't מתאים לפועל רגיל.`, sod: `
“I'm hungry.” “So ___ I.”|am|do|did|התשובה: am. המשפט עם am, והוא חוזר. do היה מתאים אחרי פועל רגיל בהווה, ו־did אחרי פועל בעבר.
“I can't find it.” “___ can I.”|Neither|So|Too|התשובה: Neither. המשפט שלילי, ולכן ״גם אני לא״. So מסכימה עם משפט חיובי, ו־Too לא פותחת משפט כזה.
“We went by train.” “So ___ we.”|did|do|went|התשובה: did. went הוא עבר, ולכן did. do מתאים להרגל בהווה, והפועל עצמו, went, לא חוזר אף פעם.
My brother lives abroad, and so ___ my sister.|does|do|is|התשובה: does, כי אחריו בא אדם אחד, my sister. do מתאים ל־I או ל־they, ו־is מתאים כשבמשפט הראשון יש be.
“I haven't paid yet.” “Neither ___ I.”|have|haven't|did|התשובה: have. Neither כבר שלילית, ולכן have חיובית. haven't היה שלילה כפולה, ו־did מתאים אחרי didn't.
“I don't like it.” “I don't ___.”|either|too|also|התשובה: either. בסוף משפט שלילי ״גם״ הוא either. too באה בסוף משפט חיובי: I do too. also באה באמצע, ולא בסוף.
I was nervous, and so ___ everyone else.|was|were|did|התשובה: was. everyone נחשב באנגלית לאחד, ולכן was. were מתאים לרבים, ו־did לפועל רגיל בעבר, כמו I worked.`}),
  meaning: FQ_ASK("meaning", {tag: `
“You're not busy, are you?” “No.”|הוא לא עסוק|הוא עסוק|הוא לא רוצה לענות|No עונה על העובדה: No, I'm not busy. בעברית היינו אומרים ״כן, אני פנוי״. אם הוא היה עסוק, הוא היה עונה Yes, I am.
Nice day, isn't it?|יום יפה, נכון? (פתיחת שיחה)|האם היום יפה?|היום לא יפה|זו לא שאלה אמיתית. שניכם רואים את מזג האוויר, והדובר רק פותח שיחה. תשובה טבעית: Yes, beautiful!
You didn't tell him, did you?|לא סיפרת לו, נכון?|למה לא סיפרת לו?|סיפרת לו, נכון?|הדובר מקווה שלא סיפרת. ״סיפרת לו, נכון?״ הוא You told him, didn't you? ושם שני הצדדים הפוכים.`, sod: `
“I'm not going.” “I am.”|אני דווקא כן הולך|גם אני לא הולך|אני הולך לשם קודם|כשלא מסכימים, אומרים רק את המילה הקטנה, בדגש: I am. ״גם אני לא״ הוא Neither am I או Me neither.
“I failed the test.” “So did half the class.”|גם חצי מהכיתה נכשלה|אז חצי כיתה עברה|ככה עשתה חצי מהכיתה|So did היא ״גם״, ולא ״אז״ או ״כך״. אחריה בא מי שזה קרה גם לו, וכאן אלה half the class, חצי מהכיתה.
“I'd love a coffee.” “So would I.”|גם אני הייתי שמח לקפה|אז אני אכין קפה|אני מעדיף משהו אחר|I'd הוא I would, ולכן would חוזרת. ״אז אני אכין״ הוא So I'll make some, עם סדר רגיל של משפט.`}),
  scene: {
    who: "Maya · lunch with the team",
    intro: "מאיה מהצוות יושבת לידך בארוחת הצהריים. ענה לה קצר וטבעי, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: So do I ו־Neither do I, ושאלות קטנות בסוף המשפט.",
    q: [
      {e:"You're new here, aren't you?", h:"ענה שכן, התחלת אתמול.", m:"Yes, I am. I started yesterday."},
      {e:"Welcome! I love this place.", h:"אמור שגם אתה, והאנשים נחמדים.", m:"So do I. The people are nice."},
      {e:"You don't eat meat, do you?", h:"ענה שלא, אתה צמחוני.", m:"No, I don't. I'm a vegetarian."},
      {e:"Really? I can't cook at all.", h:"אמור שגם אתה לא, ובדוק: האוכל פה טוב, נכון?", m:"Neither can I. The food here is good, isn't it?"},
      {e:"It is! I'm a bit nervous about the meeting.", h:"אמור שגם אתה.", m:"So am I."},
      {e:"We should go back, shouldn't we?", h:"הסכם, והצע ללכת יחד.", m:"Yes, we should. Let's go together, shall we?"}
    ]
  }
});
