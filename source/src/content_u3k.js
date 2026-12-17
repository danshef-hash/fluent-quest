/* World 3, a bridge after the passive: who does the thing. I do it myself, we do it to each other, or I have it done. */
window.UNITS.push({
  id: "u3k", world: 3, order: 9, bridge: 1,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "בעצמי, או דרך מישהו",
  story: "קולגה שואל איך הספקת הכול בסוף השבוע. את הקיר צבעת בעצמך. את הרכב לקחת למוסך, ואת השיער סיפרו לך. בעברית אומרים ״תיקנתי את הרכב״ גם כשהמוסכניק תיקן. באנגלית מי שאומר I fixed my car מחזיק את המפתח השוודי ביד.",
  goals: [
    "לומר שעשית לבד: I painted it myself. She lives by herself.",
    "להחזיר פעולה לעצמך: He hurt himself. Introduce yourself.",
    "לומר ״אחד את השני״: They know each other.",
    "לומר שמישהו עשה בשבילך: I had my car fixed. I need to get my hair cut."
  ],
  coach: "World 3 (B1+) bridge unit: reflexive pronouns (myself … themselves) as object, for emphasis (I made it myself) and in by myself / on my own; each other versus ourselves; verbs that need no reflexive in English (feel, relax, meet, wash, get dressed, concentrate); causative have / get + thing + past participle for services (have my hair cut, get the car fixed, have it delivered), in all tenses, its question and negative, and the contrast with doing it yourself and with the passive. Typical Hebrew-speaker errors: 'I cut my hair' for the hairdresser, 'I feel myself good', 'we love us' for each other, 'hisself', 'I did it alone by me', 'I had fixed my car' word order, 'I made my hair cut'.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "slf",
    name: "עצמי, אחד את השני: myself, each other",
    tag: "I made it myself. / He hurt himself. / They help each other.",
    goal: "לומר שהפעולה חוזרת אל מי שעשה אותה, או שעשה אותה לבד.",
    train: [["I","subj","מי"],["painted it","v","הפעולה"],["myself","adv","בעצמי"]],
    hint: ["מי שעושה ומי שמקבל הם אותו אדם? myself, himself, themselves","שניים שעושים זה לזה? each other","by myself ו־on my own: לבד"],
    dis: ["me","himself","each","other"],
    altl: "אל מי",
    alt: k => { const w = k.replace(/^by /, ""), by = /^by /.test(k);
      if (/each other/.test(k)) return [["themselves", "themselves הוא כל אחד לעצמו. כאן אחד עושה לשני, ולכן each other."], ["one the other", "״אחד את השני״ לא מתורגם מילה במילה. הביטוי הוא each other."]];
      if (/own$/.test(k)) return [[k.replace(/^on /, "by "), `הביטוי פותח ב־on: ${k}. עם by אומרים by myself, by yourself.`], [k.replace(/ own$/, ""), `own היא חלק מהביטוי: ${k}. בלעדיה המשפט נקטע.`]];
      const P = {myself:["me","my self"], yourself:["you","your self"], himself:["him","hisself"], herself:["her","she self"], itself:["it","its self"], ourselves:["us","ourself"], themselves:["them","theirselves"], yourselves:["you","yourselfs"]}[w];
      return [[(by ? "by " : "") + P[0], by ? `by ${P[0]} פירושו ״על ידי״. ״לבד״ הוא by ${w}.` : `${P[0]} לא מחזירה את הפעולה אל מי שעשה אותה. כאן זה אותו אדם, ולכן ${w}.`], [(by ? "by " : "") + P[1], `הצורה הנכונה היא מילה אחת: ${w}.`]]; },
    altn: k => /each other/.test(k) ? "״אחד את השני״: כל אחד עושה לאחר." : /own$/.test(k) ? "״לבד״, בלי עזרה. ביטוי קבוע." : /^by /.test(k) ? "״לבד״: בלי אף אחד אחר." : "״עצמי״, ״עצמו״: הפעולה חוזרת אל מי שעשה אותה, או שהוא עשה אותה בלי עזרה.",
    chunks: FQ_ROWS("e h n", `
I did it myself.|עשיתי את זה בעצמי.|myself בסוף המשפט מדגישה: אני, ולא מישהו אחר.
Help yourself.|תתכבד.|הזמנה לקחת אוכל או שתייה. לשני אנשים ומעלה: Help yourselves.
I live by myself.|אני גר לבד.|by myself ו־on my own אומרות אותו דבר: לבד.
Take care of yourself.|תשמור על עצמך.|נאמר בפרידה, או למי שלא מרגיש טוב.
They know each other.|הם מכירים אחד את השני.|באנגלית צריך לומר את החלק השני. They know לבד נשמע קטוע.
Let me introduce myself.|הרשו לי להציג את עצמי.|פתיחה מנומסת לפגישה, לפני השם והתפקיד.
Enjoy yourself!|תיהנה!|enjoy צריכה אחריה משהו, ולכן אומרים yourself.`),
    sections: [
      {h:"מה זה אומר", p:[
        "כשאותו אדם עושה את הפעולה וגם מקבל אותה, באנגלית לא אומרים me אלא myself: I cut myself (חתכתי את עצמי). He taught himself to play (הוא לימד את עצמו לנגן).",
        "אותה מילה גם מדגישה ״אני, ולא מישהו אחר״, ואז היא באה בסוף: I fixed it myself (תיקנתי את זה בעצמי)."]},
      {h:"איך בונים את זה", p:[
        "הצורות: I ← myself. you ← yourself. he ← himself. she ← herself. it ← itself. we ← ourselves. they ← themselves.",
        "כשפונים לכמה אנשים, yourself הופכת ל־yourselves: Enjoy yourselves, kids! (תיהנו, ילדים!) ברבים הסיום הוא תמיד selves, ולא self."]},
      {h:"לבד: by myself, on my own", p:[
        "שני ביטויים עם אותה משמעות: She lives by herself. She lives on her own (היא גרה לבד). הם אומרים ״בלי חברה״ וגם ״בלי עזרה״.",
        "alone אומרת רק ״בלי חברה״: I was alone at home (הייתי לבד בבית)."]},
      {h:"אחד את השני: each other", p:[
        "כששניים עושים זה לזה, אומרים each other: We help each other (אנחנו עוזרים אחד לשני). אם אומרים We help ourselves, השומע מבין שכל אחד עוזר לעצמו, או שכולם לוקחים אוכל מהשולחן."]},
      {h:"איפה לא צריך", p:[
        "הרבה פעלים שבעברית הם ״התפעל״ באים באנגלית בלי myself: I got dressed (התלבשתי). We met at work (נפגשנו בעבודה). Relax! (תירגע!) I can't concentrate (אני לא מצליח להתרכז).",
        "וגם feel באה לבד: I feel good (אני מרגיש טוב). I feel myself good היא אחת הטעויות הכי מוכרות."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״לבד״ ו״בעצמי״ מתערבבות גם בעברית. באנגלית myself בסוף היא ״אני עשיתי״, ו־by myself היא ״בלי אף אחד״: I painted it myself, by myself (צבעתי את זה בעצמי, לבד).",
        "ו״אחד את השני״ משתנה לפי זכר ונקבה, ״אחת לשנייה״. each other לא משתנה אף פעם."]},
      {h:"מה דובר אנגלית שומע", p:[
        "We love us: נשמע מוזר, כאילו שכחת מי אוהב את מי. We love each other: אנחנו אוהבים אחד את השני.",
        "I did it alone נכון, ומדגיש שלא היה לידך אף אחד. I did it myself מדגיש גאווה: אף אחד לא עשה את זה במקומי."]}
    ],
    bridges: FQ_ROWS("h e n", `
הוא פגע בעצמו|He hurt himself.|״ב״ של ״בעצמו״ לא מתורגמת. hurt ואחריה ישר himself.
בניתי את זה בעצמי|I built it myself.|myself באה בסוף המשפט, ובלי by לפניה.
אני גר לבד|I live by myself.|״לבד״ הוא by myself או on my own.
הם לא מדברים אחד עם השני|They don't talk to each other.|״עם״ הופכת ל־to, ובאה לפני each other.
אני מרגיש טוב|I feel good.|בלי myself, כי feel באה תמיד לבד.
תציג את עצמך|Introduce yourself.|yourself לאדם אחד, ו־yourselves לכמה.`),
    pairs: FQ_PAIRS(`
He hurt himself.|הוא פגע בעצמו.|He hurt him.|הוא פגע בו. (במישהו אחר)|himself מחזירה אל אותו אדם. him תמיד מצביעה על אדם שני.
They love themselves.|כל אחד מהם אוהב את עצמו.|They love each other.|הם אוהבים אחד את השני.|selves היא כל אחד לעצמו. each other היא אחד לשני. ההבדל גדול, במיוחד בחתונה.
I painted it myself.|צבעתי את זה בעצמי.|I painted it by myself.|צבעתי את זה לבד.|הראשון אומר מי עשה: אני, ולא הצבעי. השני אומר שלא היה איתי אף אחד.
I was alone.|הייתי לבד.|I was lonely.|הרגשתי בודד.|alone היא עובדה, ואפשר ליהנות ממנה. lonely היא הרגשה.`),
    examples: FQ_EX(`
I made this cake {myself}.|הכנתי את העוגה הזאת בעצמי.|food
He hurt {himself} at the gym.|הוא פגע בעצמו בחדר הכושר.|fun
They know {each other} from school.|הם מכירים אחד את השני מבית הספר.|friends
She lives {by herself}.|היא גרה לבד.|home
Be careful, or you'll cut {yourself}.|תיזהר, אחרת תחתוך את עצמך.|food
We painted the room {ourselves}.|צבענו את החדר בעצמנו.|home
My parents still love {each other}.|ההורים שלי עדיין אוהבים אחד את השני.|home
He taught {himself} to play the guitar.|הוא לימד את עצמו לנגן בגיטרה.|learn
The kids dressed {themselves} this morning.|הילדים התלבשו בעצמם הבוקר.|home|״התלבשו״ הוא got dressed. כאן מדגישים שהם עשו את זה לבדם, ולכן dressed themselves.
I don't like traveling {by myself}.|אני לא אוהב לטייל לבד.|travel
Can you do it {on your own}?|אתה יכול לעשות את זה לבד?|work
We don't see {each other} very often.|אנחנו לא מתראים לעיתים קרובות.|friends|״מתראים״ היא מילה אחת בעברית. באנגלית see each other.
The computer turned {itself} off.|המחשב כיבה את עצמו.|tech
I looked at {myself} in the mirror.|הסתכלתי על עצמי במראה.|daily
She blames {herself} for the accident.|היא מאשימה את עצמה בתאונה.|feel
Please introduce {yourself} to the group.|בבקשה תציג את עצמך לקבוצה.|work
They send {each other} funny pictures.|הם שולחים אחד לשני תמונות מצחיקות.|tech
My son can read {by himself} now.|הבן שלי כבר קורא לבד.|learn
Help {yourselves} to some coffee, everyone.|תתכבדו בקפה, כולם.|food
I bought {myself} a new jacket.|קניתי לעצמי מעיל חדש.|daily
We enjoyed {ourselves} at the party.|נהנינו במסיבה.|fun
He talks to {himself} when he works.|הוא מדבר אל עצמו כשהוא עובד.|feel
They helped {each other} with the bags.|הם עזרו אחד לשני עם התיקים.|travel
She started the company {on her own}.|היא הקימה את החברה לבד.|work
+The two departments rarely consult {each other}.|שתי המחלקות כמעט לא מתייעצות זו עם זו.|work
+The system restarts {itself} after every update.|המערכת מפעילה את עצמה מחדש אחרי כל עדכון.|tech
+I had to remind {myself} to stay calm.|הייתי צריך להזכיר לעצמי להישאר רגוע.|feel
+They negotiated the whole contract {by themselves}.|הם ניהלו את המשא ומתן על כל החוזה לבד.|work
+Good students challenge {themselves}.|תלמידים טובים מאתגרים את עצמם.|learn
+We support {each other} through difficult times.|אנחנו תומכים אחד בשני בתקופות קשות.|feel
+He proved to {himself} that he could do it.|הוא הוכיח לעצמו שהוא מסוגל לעשות את זה.|feel
+The boss {herself} answered the complaint.|הבוסית בעצמה ענתה על התלונה.|work|אפשר לשים את המילה מיד אחרי מי שעושה, כדי להדגיש: היא, ולא מישהו מטעמה.`)
  },
  {
    id: "hsd",
    name: "מישהו עשה לי: have it done",
    tag: "I had my car fixed. / She's getting her hair cut.",
    goal: "לומר שדאגת שמשהו ייעשה, בלי לעשות אותו בעצמך.",
    train: [["I","subj","מי"],["had","be","דאגתי ש…"],["my car","rest","הדבר"],["fixed","v3","מה עשו לו"]],
    hint: ["הסדר: have או get, הדבר, ורק אז הצורה השלישית","עשית בעצמך? I fixed my car. עשו בשבילך? I had my car fixed","הזמן נמצא על have: had, am having, will have"],
    dis: ["did","made","fix","was"],
    altl: "דרך מישהו",
    alt: (k, s) => { if (/^(had|have|having|has|get|got|getting)$/.test(k)) { const past = /^(had|got)$/.test(k), ing = /ing$/.test(k);
        return [[past ? "made" : ing ? "making" : k === "has" ? "makes" : "make", `make לא מתאימה כאן, כי לא מכריחים אף אחד. הביטוי הוא ${/^g/.test(k) ? "get" : "have"}, הדבר, ואז הצורה השלישית.`], [past ? "did" : ing ? "doing" : k === "has" ? "does" : "do", `do הייתה אומרת שאתה עושה בעצמך. כשמישהו עושה בשבילך אומרים ${k}.`]]; }
      const B = {fixed:"fix",cleaned:"clean",painted:"paint",checked:"check",repaired:"repair",done:"do",taken:"take",delivered:"deliver",installed:"install",replaced:"replace",made:"make",washed:"wash",colored:"color",translated:"translate",printed:"print",tested:"test",removed:"remove",designed:"design",renovated:"renovate",approved:"approve",reviewed:"review",stolen:"steal",examined:"examine",signed:"sign"}, I = {fix:"fixing",take:"taking",do:"doing",replace:"replacing",make:"making",translate:"translating",remove:"removing",renovate:"renovating",approve:"approving",steal:"stealing",examine:"examining"};
      if (k === "cut") return [["cutting", "ing אומרת שמישהו באמצע פעולה. כאן צריך את הצורה השלישית, ושל cut היא cut."], ["be cut", "be מיותרת. אחרי הדבר באה ישר הצורה השלישית: cut."]];
      const b = B[k]; return [[b, `אחרי הדבר באה הצורה השלישית, כי זה מה שנעשה לו: ${k}.`], [I[b] || b + "ing", `ing אומרת שמישהו באמצע פעולה. כאן צריך את הצורה השלישית: ${k}.`]]; },
    altn: k => /^(had|have|having|has|get|got|getting)$/.test(k) ? "״דאגתי שיעשו״: מישהו אחר עושה, ואתה מקבל את התוצאה." : "הצורה השלישית: מה שעשו לדבר. בדיוק כמו ב־It was " + k + ".",
    chunks: FQ_ROWS("e h n", `
I had my hair cut.|הסתפרתי.|הספר סיפר, ולכן had. I cut my hair אומר שהחזקת את המספריים.
I need to get my phone fixed.|אני צריך לתקן את הטלפון.|במעבדה, ולא בעצמך. get נפוצה יותר בדיבור.
We're having the kitchen painted.|צובעים לנו את המטבח.|אנשי מקצוע צובעים עכשיו, או בימים האלה.
Where do you have your car serviced?|איפה אתה עושה טיפול לרכב?|שאלה רגילה עם do, כי have כאן הוא הפועל.
Have it delivered.|תזמין משלוח.|תדאג שזה יגיע אליך: have, it, ואז הצורה השלישית.
She had her bag stolen.|גנבו לה את התיק.|אותו מבנה גם לדבר רע שקרה לך, ולא ביקשת אותו.
get it done|לסגור את זה, להשלים|ביטוי נפוץ בעבודה. לא חשוב מי עושה, העיקר שזה נעשה.`),
    sections: [
      {h:"מה זה אומר", p:[
        "״תיקנתי את הרכב״, ״הסתפרתי״, ״צבעתי את הבית״: בעברית לא תמיד ברור מי עשה. באנגלית I fixed my car אומר שאתה תיקנת. אם המוסך תיקן, אומרים I had my car fixed: דאגתי שיתקנו לי את הרכב.",
        "המבנה מתאים לכל שירות שמזמינים: ספר, מוסך, משלוח, צילום, תרגום, שיפוץ."]},
      {h:"איך בונים את זה", p:[
        "§מי + have / get + הדבר + הצורה השלישית → I had my car fixed.",
        "הדבר תמיד באמצע. זה נשמע כמו שני חלקים: ״היה לי הרכב, מתוקן״. אם הצורה השלישית קופצת לפני הדבר, המשמעות משתנה לגמרי: I had fixed my car אומר שאני תיקנתי, עוד קודם."]},
      {h:"הזמן נמצא על have", p:[
        "החלק האחרון לא משתנה. רק have או get משתנות: I have my car checked every year (אני עושה בדיקה לרכב כל שנה). I'm having my car checked today (עושים לי בדיקה לרכב היום). I'll have it checked tomorrow (אעשה לו בדיקה מחר).",
        "השאלה והשלילה עם do, does או did, כי have כאן היא פועל רגיל: Did you have your hair cut? (הסתפרת?) I didn't have it checked (לא עשיתי לו בדיקה)."]},
      {h:"have או get", p:[
        "המשמעות זהה. have מעט רשמית יותר, ו־get נפוצה בדיבור: I need to get my eyes checked (אני צריך לעשות בדיקת עיניים). אחרי need to ו־have to כמעט תמיד שומעים get."]},
      {h:"כשקורה לך משהו רע", p:[
        "אותו מבנה מתאר גם מה שלא ביקשת: He had his phone stolen (גנבו לו את הטלפון). We had our flight cancelled (ביטלו לנו את הטיסה). העברית אומרת ״לו״ ו״לנו״, ובאנגלית האדם פותח את המשפט."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית המשפט עם הספר והמשפט עם המראה זהים: ״הסתפרתי״. לכן יוצא I cut my hair, והשומע מסתכל על השיער שלך ומחפש טעויות.",
        "ומי שמחפש ״גרמתי שיתקנו״ בוחר ב־make: I made my car fixed. make היא להכריח אדם, ואחריה בא פועל נקי. לשירות אומרים have או get."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I built a house: וואו, אתה בנאי. I had a house built: הזמנת קבלן. שני המשפטים נכונים, ורק אחד מהם מתאר את רוב האנשים."]}
    ],
    bridges: FQ_ROWS("h e n", `
הסתפרתי אתמול|I had my hair cut yesterday.|פועל אחד בעברית, ושלושה חלקים באנגלית: had, my hair, cut.
אני צריך לתקן את השעון|I need to get my watch fixed.|אתה לא שען, ולכן get ואז הצורה השלישית.
צובעים לנו את הבית|We're having the house painted.|״לנו״ הופך למי שפותח את המשפט: We.
גנבו לי את האופניים|I had my bike stolen.|גם דבר רע שקרה לך. אפשר גם My bike was stolen.
תרגמו לה את המכתב|She had the letter translated.|מי תרגם לא חשוב. היא דאגה לזה.
איפה עשית את הציפורניים?|Where did you get your nails done?|done היא ״נעשו״, וכך אומרים על שיער ועל ציפורניים.`),
    pairs: FQ_PAIRS(`
I fixed my car.|תיקנתי את הרכב. (בידיים שלי)|I had my car fixed.|תיקנו לי את הרכב.|בעברית אומרים על שניהם ״תיקנתי״. באנגלית המבנה מגלה מי עבד.
I had my car fixed.|תיקנו לי את הרכב.|I had fixed my car.|תיקנתי את הרכב. (עוד קודם)|אותן מילים בסדר אחר. הדבר באמצע: שירות. הצורה השלישית מיד אחרי had: עבר מוקדם, ואני עשיתי.
=My bag was stolen.|התיק שלי נגנב.|I had my bag stolen.|גנבו לי את התיק.|שתיהן נכונות. הראשונה מדברת על התיק, והשנייה עליי ועל מה שעבר עליי.
I had him fix it.|ביקשתי ממנו לתקן את זה.|I had it fixed.|דאגתי שיתקנו את זה.|אחרי אדם בא פועל נקי, fix, כי הוא עושה. אחרי הדבר באה הצורה השלישית, fixed, כי לו עושים.`),
    examples: FQ_EX(`
I had my car {fixed} yesterday.|תיקנו לי את הרכב אתמול.|travel
She {had} her hair cut this morning.|היא הסתפרה הבוקר.|daily
I need to get my phone {repaired}.|אני צריך לתת לתקן את הטלפון.|tech
We're having the kitchen {painted}.|צובעים לנו את המטבח.|home
He {had} his eyes checked last week.|הוא עשה בדיקת עיניים בשבוע שעבר.|daily
Where do you get your hair {cut}?|איפה אתה מסתפר?|friends
They had the pizza {delivered}.|הם הזמינו את הפיצה במשלוח.|food
I {got} my passport photo taken at the mall.|צילמו לי תמונת דרכון בקניון.|travel
We should have the air conditioner {cleaned}.|כדאי שננקה את המזגן. (דרך טכנאי)|home
She's getting her nails {done}.|עושים לה ציפורניים.|fun
My dad {has} his car washed every Friday.|אבא שלי לוקח את הרכב לשטיפה כל יום שישי.|daily
He had his bag {stolen} on the train.|גנבו לו את התיק ברכבת.|travel|גם דבר רע שקרה לך, בלי שביקשת. האדם פותח את המשפט, ולא הגנב.
I'm going to {have} my teeth checked.|אני הולך לעשות בדיקת שיניים.|feel
Did you have the cake {made} for the party?|הזמנת את העוגה למסיבה?|fun
We had the report {printed} in color.|הדפסנו את הדוח בצבע. (בבית דפוס)|work
You should {get} that tooth looked at.|כדאי שמישהו יסתכל על השן הזאת.|feel
The school had the roof {repaired} in August.|בית הספר תיקן את הגג באוגוסט. (דרך קבלן)|learn
I {had} a suit made for the wedding.|תפרו לי חליפה לחתונה.|friends
They're having a new kitchen {installed}.|מתקינים להם מטבח חדש.|home
Can we have the food {delivered} to the office?|אפשר להזמין את האוכל למשרד?|food
She {got} her ears pierced at sixteen.|היא עשתה חורים באוזניים בגיל שש־עשרה.|friends
I didn't have the car {checked} this year.|לא עשיתי בדיקה לרכב השנה.|travel
We had our photo {taken} by the sea.|צילמו אותנו ליד הים.|fun
The teacher had the books {translated}.|המורה דאגה שיתרגמו את הספרים.|learn
+We had the contract {reviewed} by a lawyer.|נתנו לעורכת דין לבדוק את החוזה.|work
+The company is having its website {designed} from scratch.|מעצבים לחברה אתר חדש מאפס.|tech
+You need to get your expenses {approved} in advance.|אתה צריך לקבל אישור מראש להוצאות שלך.|work
+They had all the old windows {replaced} last winter.|החליפו להם את כל החלונות הישנים בחורף שעבר.|home
+She {had} her proposal rejected twice.|דחו את ההצעה שלה פעמיים.|work
+We should have the software {tested} before the launch.|כדאי שנדאג שיבדקו את התוכנה לפני ההשקה.|tech
+He {had} his license suspended for six months.|שללו לו את הרישיון לחצי שנה.|travel
+I finally got the paperwork {done}.|סוף סוף סגרתי את כל הניירת.|work|get something done הוא גם ״להשלים משהו״. כאן לא חשוב אם עשית בעצמך או דרך מישהו.`)
  }
  ],
  traps: FQ_ASK("trap", {slf: `
הוא פגע בעצמו.|He hurt himself.|He hurt hisself.|He hurt in himself.|הצורה היא himself, בנויה מ־him. hisself נשמעת הגיונית, כי אומרים myself, אבל היא שגויה. ה״ב״ של ״בעצמו״ לא מתורגמת: hurt מתחברת ישר אל מי שנפגע.
אני מרגיש טוב.|I feel good.|I feel myself good.|I'm feel good.|feel באה לבד, בלי myself. בעברית אומרים גם ״אני מרגיש את עצמי טוב״, ומשם הטעות. I'm feel הוא שני פעלים: או I feel, או I'm feeling.
הם אוהבים אחד את השני.|They love each other.|They love one the other.|They love them.|״אחד את השני״ הוא ביטוי קבוע באנגלית, each other, ולא תרגום של כל מילה. They love them פירושו שהם אוהבים אנשים אחרים, ולא זה את זה.
אני גר לבד.|I live by myself.|I live with myself.|I live by me.|״לבד״ הוא by myself או on my own. with myself הוא תרגום של ״עם עצמי״. by me פירושו ״על ידי״ או ״לידי״, והוא לא מתאים למשפט הזה.
עשינו את זה בעצמנו.|We did it ourselves.|We did it ourself.|We did it by us.|ברבים הסיום הוא selves: ourselves, yourselves, themselves. ourself שייכת ליחיד, ולכן היא לא מתאימה ל־we. by us פירושו ״על ידינו״, במשפט כמו It was done by us.`, hsd: `
הסתפרתי אתמול. (אצל הספר)|I had my hair cut yesterday.|I cut my hair yesterday.|I had cut my hair yesterday.|הספר סיפר, ולכן had, הדבר, ואז cut. I cut my hair אומר שהחזקת את המספריים. had cut בסדר הזה פירושו שאתה סיפרת, עוד לפני משהו אחר.
תיקנו לי את הטלפון.|I had my phone fixed.|I had my phone fix.|I made my phone fixed.|אחרי הדבר באה הצורה השלישית, fixed, כי זה מה שנעשה לו. fix הוא הפועל שבמילון. make לא מתאימה לשירות: היא להכריח אדם, ואחריה פועל נקי.
צובעים לנו את הבית עכשיו.|We're having the house painted.|We're painting the house.|We're having painted the house.|מישהו אחר צובע, ולכן having, הדבר, ואז painted. We're painting אומר שאנחנו מחזיקים את המברשת. הדבר חייב לבוא לפני הצורה השלישית.
איפה אתה מסתפר?|Where do you get your hair cut?|Where do you cut your hair?|Where do you get cut your hair?|השאלה היא על הספר, ולכן get your hair cut. cut your hair שואלת איפה אתה עומד עם המספריים. הסדר קבוע: get, הדבר, ואז הצורה השלישית.
גנבו לו את הארנק.|He had his wallet stolen.|He had his wallet steal.|He was stolen his wallet.|״לו״ פותח את המשפט: He had. אחרי הדבר באה הצורה השלישית, stolen. was stolen מתאים רק כשהארנק פותח את המשפט: His wallet was stolen.`}),
  choose: FQ_ASK("choose", {slf: `
Don't help him. He can do it ___.|himself|him|hisself|התשובה: himself. ״בעצמו״, בלי עזרה. him לא מתאימה אחרי do it, ו־hisself לא קיימת באנגלית תקנית.
My wife and I text ___ all day.|each other|us|ourself|התשובה: each other. אחד שולח לשני. us לא מחזירה את הפעולה אלינו, ו־ourself חסרה את הסיום של הרבים.
Did you go to the concert ___ yourself?|by|with|on|התשובה: by. by yourself הוא ״לבד״. with yourself הוא תרגום מילולי, ו־on מתאימה לביטוי השני: on your own.
We really enjoyed ___ last night.|ourselves|us|each|התשובה: ourselves. enjoy צריכה אחריה משהו, וכשאין, אומרים ourselves. us לא מתאימה כשזה אותם אנשים, ו־each לבדה נקטעת באמצע.
I can't ___. It's too noisy here.|concentrate|concentrate myself|myself concentrate|התשובה: concentrate. ״להתרכז״ בא באנגלית בלי myself, כמו relax ו־meet. ההתפעל העברי הוא שמושך את המילה המיותרת.
The kids made dinner ___.|themselves|theirselves|themself's|התשובה: themselves, מ־them ועוד selves. theirselves ו־themself's נראות הגיוניות, אבל הן לא קיימות באנגלית תקנית.
She did the whole project on her ___.|own|self|alone|התשובה: own. הביטוי הוא on her own. self צריכה להיות חלק ממילה אחת, herself, ו־alone באה בלי on her.`, hsd: `
I'm having my suit ___ for the wedding.|cleaned|clean|cleaning|התשובה: cleaned. אחרי הדבר באה הצורה השלישית, כי מנקים אותו. clean הוא הפועל שבמילון, ו־cleaning היה אומר שהחליפה מנקה.
She ___ her car washed every week.|has|is|makes|התשובה: has. היא דואגת שישטפו אותו. is לא מתחברת ל־her car, ו־makes היא להכריח מישהו לעשות משהו.
You should get your blood pressure ___.|checked|check|to check|התשובה: checked. מישהו ימדוד לך. check ו־to check לא באות אחרי הדבר במבנה הזה, כי את הלחץ מודדים.
___ you have your photo taken for the website?|Did|Were|Have|התשובה: Did, כי have כאן היא פועל רגיל בשאלה. Were צריכה אחריה תיאור או ing, ו־Have you have הוא כפילות.
We had a pizza ___ to the hotel.|delivered|deliver|delivering|התשובה: delivered. הביאו לנו, ולכן הצורה השלישית. deliver הוא הפועל שבמילון, ו־delivering היה אומר שהפיצה מביאה.
He ___ his phone stolen in Barcelona.|had|was|did|התשובה: had. זה קרה לו, והוא פותח את המשפט. was מתאימה רק ל־His phone was stolen, ו־did לא מתחברת ל־stolen.
I'm not good with computers, so I'll have it ___.|fixed|fix|fixing|התשובה: fixed. מישהו אחר יתקן. אחרי it, הדבר, באה הצורה השלישית. fix ו־fixing לא מתאימות אחרי הדבר.`}),
  meaning: FQ_ASK("meaning", {slf: `
Make yourself at home.|תרגיש בבית|תכין לעצמך משהו בבית|תישאר בבית לבד|ביטוי של מארחים: תרגיש חופשי. make yourself כאן היא ״הפוך את עצמך ל…״. לכמה אורחים אומרים Make yourselves at home.
Keep it to yourself.|אל תספר לאף אחד|תשמור את זה אצלך בבית|תעשה את זה בעצמך|״תשאיר את זה אצלך״: סוד. נאמר אחרי שמספרים משהו אישי. ״תעשה בעצמך״ הוא Do it yourself, בלי to.
He's not himself today.|הוא לא כתמול שלשום היום|הוא לא פה היום|זה לא הוא, זה מישהו אחר|אומרים את זה כשמישהו מתנהג אחרת מהרגיל: עייף, עצוב או חולה. ״זה לא הוא״ הוא That's not him.`, hsd: `
I'm having a house built.|בונים לי בית|אני בונה בית במו ידיי|יש לי בית בנוי|קבלן בונה, ולי יהיה בית. ״אני בונה בעצמי״ הוא I'm building a house myself. ״יש לי״ לא מקבל ing.
Let's get this done today.|בוא נסגור את זה היום|בוא ניקח את זה היום|זה כבר נעשה היום|get it done: להביא את זה לסיום. לא חשוב מי עושה איזה חלק. ״כבר נעשה״ הוא It's already done.
She had her flight cancelled.|ביטלו לה את הטיסה|היא ביטלה את הטיסה|היא הייתה צריכה לבטל טיסה|האדם פותח את המשפט, והדבר קרה לו. ״היא ביטלה״ הוא She cancelled her flight, עם סדר רגיל של משפט.`}),
  scene: {
    who: "Omer · Sunday at the office",
    intro: "עומר שואל על סוף השבוע שלך. ספר לו מה עשית בעצמך ומה עשו בשבילך. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: myself כשעשית בעצמך, ו־had עם הצורה השלישית כשעשו בשבילך.",
    q: [
      {e:"Hey! You look different.", h:"ענה שהסתפרת.", m:"I had my hair cut."},
      {e:"It looks great. How was your weekend?", h:"ספר שצבעת את הסלון בעצמך.", m:"Busy. I painted the living room myself."},
      {e:"Wow, all alone?", h:"אמור שלא, אתה ואשתך עזרתם אחד לשני.", m:"No, my wife and I helped each other."},
      {e:"And what about your car?", h:"אמור שתיקנו לך אותה ביום שישי.", m:"I had it fixed on Friday."},
      {e:"I need a good garage too. Can you recommend one?", h:"אמור שכן, ושהוא צריך לבדוק גם את הבלמים.", m:"Sure. You should get your brakes checked too."},
      {e:"Good idea. Coffee?", h:"אמור שכן, ושהוא יתכבד בעוגה שהכנת בעצמך.", m:"Yes! And help yourself to some cake. I made it myself."}
    ]
  }
});
