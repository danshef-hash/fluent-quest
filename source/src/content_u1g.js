/* World 1, a bridge between the present simple and questions: me and him, my and mine, this and these. */
window.UNITS.push({
  id: "u1g", world: 1, order: 3, bridge: 1,
  chapter: "עולם 1 · נחיתה",
  title: "אותי, שלי, זה ואלה",
  story: "ליד מסוע המזוודות כולם מצביעים ושואלים: זו שלי? זה התיק שלו? אתה כבר יודע לומר מה אנשים עושים. עכשיו תוסיף את מי שהפעולה פוגשת (me, him), את מי שהדבר שייך לו (my, mine), ואת מה שמצביעים עליו (this, these).",
  goals: [
    "לומר ״אותי, לו, איתם״: She knows me. I work with them.",
    "לומר של מי: This is my phone. It's mine. It's Dana's phone.",
    "להצביע על אחד ועל כמה: this bag, these bags, that house, those people.",
    "להפסיק להתלבט בין he, his ו־him"
  ],
  coach: "World 1 (A1) bridge unit: object pronouns (me, him, her, it, us, them), possessives (my, his, her, our, their), mine/yours/hers/ours/theirs, the 's of possession (Dana's phone), and this/that/these/those with regular and irregular plurals (people, children). Typical Hebrew-speaker errors: 'I know he', 'She helps to me', 'I use him' (a phone), 'the phone of Dana', 'this people', 'It is my' for mine, 'his' for 'him', 'the my phone'.",
  ctx: window.FQ_CTX,
  mission: "w1",
  tools: [
  {
    id: "obj",
    name: "אותי, לו, איתם: me, him, them",
    tag: "She knows me. / I work with him. / I use it.",
    goal: "לומר את מי שהפעולה פוגשת: אותי, אותו, איתם.",
    train: [["She","subj","מי"],["knows","v","הפועל"],["me","adv","את מי"]],
    hint: ["האדם עושה את הפעולה? I, he, she. הפעולה פוגשת אותו? me, him, her","דבר אחד הוא it, וכמה דברים או אנשים הם them","אחרי with, for, about ו־to תמיד הצורה השנייה: with me, for him"],
    dis: ["I","he","his","they"],
    altl: "את מי",
    altn: {me:"״אותי״ או ״לי״. בא אחרי הפועל, או אחרי מילה כמו with ו־for.", him:"״אותו״ או ״לו״. בא אחרי הפועל, או אחרי מילה קטנה. he היה מי שעושה.", her:"״אותה״ או ״לה״. כאן אין אחריה דבר, ולכן היא לא ״שלה״.", us:"״אותנו״ או ״לנו״. we היה מי שעושה את הפעולה.", them:"״אותם״ או ״להם״, לאנשים וגם לדברים, כשיש כמה.", it:"דבר אחד, או רעיון. him ו־her הם רק אנשים."},
    alt: {
      me: [["I","I הוא מי שעושה את הפעולה. כאן הפעולה פוגשת אותי, ולכן me."],["my","my היא ״שלי״, ואחריה חייב לבוא דבר: my phone. ״אותי״ ו״לי״ הם me."]],
      him: [["he","he הוא מי שעושה את הפעולה. כאן הפעולה פוגשת אותו, ולכן him."],["his","his היא ״שלו״: his car. ״אותו״ ו״לו״ הם him."]],
      her: [["she","she היא מי שעושה את הפעולה. כאן הפעולה פוגשת אותה, ולכן her."],["hers","hers היא ״שלה״, כשהיא עומדת לבד. ״אותה״ ו״לה״ הם her."]],
      us: [["we","we הוא מי שעושה את הפעולה. כאן הפעולה פוגשת אותנו, ולכן us."],["our","our היא ״שלנו״: our house. ״אותנו״ ו״לנו״ הם us."]],
      them: [["they","they הם מי שעושים את הפעולה. כאן הפעולה פוגשת אותם, ולכן them."],["their","their היא ״שלהם״: their house. ״אותם״ ו״להם״ הם them."]],
      it: [["him","him הוא אדם, גבר או ילד. על דבר, גם אם הוא ״הוא״ בעברית, אומרים it."],["its","its היא ״שלו״, של דבר: its color. ״אותו״, על דבר, הוא it."]]
    },
    chunks: FQ_ROWS("e h n", `
I know him.|אני מכיר אותו.|אחרי הפועל בא him. he מתאים רק למי שעושה את הפעולה.
She helps me.|היא עוזרת לי.|בעברית יש ״ל״, ובאנגלית help בא ישר עם האדם.
with me / with them|איתי / איתם|with ואחריה האדם. אין באנגלית מילה אחת כמו ״איתי״.
Tell me.|תגיד לי. / ספר לי.|גם אחרי tell האדם בא מיד, בלי to.
Listen to me.|תקשיב לי.|listen הוא מהפעלים שכן צריכים to לפני האדם.
I like it.|אני אוהב את זה. / זה מוצא חן בעיניי.|it הוא דבר אחד, או רעיון. על אדם אומרים him או her.
It's for you.|זה בשבילך.|for היא ״בשביל״. you לא משתנה, גם כשהוא עושה וגם כשהפעולה פוגשת אותו.`),
    sections: [
      {h:"מה זה אומר", p:[
        "באנגלית לכל אדם יש שתי צורות. אחת למי שעושה את הפעולה: I, he, she. השנייה למי שהפעולה פוגשת: me, him, her. בעברית זה ההבדל בין ״אני״ ל״אותי״, ובין ״הוא״ ל״אותו״.",
        "המקום במשפט קובע. לפני הפועל עומד מי שעושה, ואחריו מי שהפעולה פוגשת: I know him (אני מכיר אותו). He knows me (הוא מכיר אותי)."]},
      {h:"איך בונים את זה", p:[
        "§לפני הפועל: I, you, he, she, it, we, they",
        "§אחרי הפועל: me, you, him, her, it, us, them",
        "you ו־it זהים בשני הטורים. חמישה משתנים, וכדאי לומר אותם בזוגות: I ← me · he ← him · she ← her · we ← us · they ← them."]},
      {h:"אותי, לי, איתי: מילה אחת", p:[
        "בעברית יש ״אותי״, ״לי״, ״איתי״ ו״עליי״. באנגלית המילה נשארת me, ורק מה שלפניה משתנה: She knows me (היא מכירה אותי). She works with me (היא עובדת איתי). She talks about me (היא מדברת עליי).",
        "יש פעלים שבעברית באים עם ״ל״, ובאנגלית האדם בא מיד אחריהם: help me (לעזור לי), call me (להתקשר אליי), answer me (לענות לי), tell me (לספר לי).",
        "ויש פעלים שכן צריכים to לפני האדם: listen to me (להקשיב לי), talk to me (לדבר איתי), belong to me (להיות שייך לי)."]},
      {h:"דבר אחד הוא it, כמה הם them", p:[
        "בעברית ״אותו״ יכול להיות אדם, טלפון או חוזה. באנגלית him הוא רק אדם. על דבר או על רעיון אומרים it: I need my phone. I use it every day (אני צריך את הטלפון שלי. אני משתמש בו כל יום).",
        "כשיש כמה, אין הבדל בין אנשים לדברים, ותמיד אומרים them: I love my kids. I think about them all day (אני אוהב את הילדים שלי. אני חושב עליהם כל היום). I need my keys. I use them every morning (אני צריך את המפתחות שלי. אני משתמש בהם כל בוקר)."]},
      {h:"שני אנשים ביחד", p:[
        "כשמוסיפים עוד אדם, הצורה לא משתנה. מבחן: מחק אותו, ותשמע מה נשאר. She knows Dan and me (היא מכירה את דן ואותי) נכון, כי אומרים She knows me.",
        "לפני הפועל אותו מבחן נותן I: Dan and I work together (דן ואני עובדים ביחד), כי אומרים I work."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אותו״, ״לו״, ״איתו״ ו״בגללו״ הן מילים שונות, ולכן הראש מחפש כמה מילים גם באנגלית. יש רק אחת, him, ולפניה מילה קטנה: with him, for him, because of him.",
        "עוד מקור לבלבול הוא her. היא גם ״אותה״ וגם ״שלה״: I know her (אני מכיר אותה). I know her brother (אני מכיר את האח שלה). אם יש אחריה דבר או אדם, היא ״שלה״."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I know he: השומע מחכה להמשך, כאילו התחלת לומר ״אני יודע שהוא…״. ״אני מכיר אותו״ הוא I know him.",
        "Me like it: נשמע כמו פעוט, או כמו טרזן בסרט. לפני הפועל אומרים I: I like it."]}
    ],
    bridges: FQ_ROWS("h e n", `
אני מכיר אותו|I know him.|״אותו״ באה אחרי הפועל, ולכן him. he היה מתאים רק אם הוא זה שמכיר.
היא עוזרת לי|She helps me.|ה״ל״ של ״לי״ לא מתורגמת. help בא ישר עם האדם.
אני עובד איתם|I work with them.|״איתם״ היא מילה אחת בעברית ושתיים באנגלית: with ואחריה them.
אני משתמש בו (בטלפון)|I use it.|טלפון הוא דבר, ולכן it. גם ה״ב״ נעלמת: use בא ישר עם הדבר.
הוא מקשיב לה|He listens to her.|כאן ה״ל״ דווקא מתורגמת, כי listen תמיד בא עם to.
דן ואני עובדים ביחד|Dan and I work together.|השניים עושים את הפעולה, ולכן I. מבחן: בלי דן היית אומר I work.`),
    pairs: FQ_PAIRS(`
He knows me.|הוא מכיר אותי.|I know him.|אני מכיר אותו.|שני האנשים החליפו מקום, ולכן גם הצורה התחלפה. מי שלפני הפועל עושה, ומי שאחריו מקבל.
I like her.|אני מחבב אותה.|I like her car.|אני אוהב את המכונית שלה.|her לבדה היא ״אותה״. כשיש אחריה דבר, היא ״שלה״. רק מה שבא אחריה מבדיל ביניהן.
I see it.|אני רואה אותו. (את הדבר)|I see him.|אני רואה אותו. (את האדם)|בעברית המשפט זהה, ורק ההקשר מספר אם מדובר באדם או בדבר. באנגלית חייבים לבחור: it לדבר, him לאדם.
She talks to me.|היא מדברת איתי.|She talks about me.|היא מדברת עליי.|המילה שלפני me משנה את כל המשפט. to היא השיחה איתי, ו־about היא השיחה עליי, אולי כשאני בכלל לא שם.`),
    examples: FQ_EX(`
I know {him}.|אני מכיר אותו.|friends
I like {it}.|אני אוהב את זה.|daily
She helps {me}.|היא עוזרת לי.|friends|בעברית ״עוזרת לי״, עם ״ל״. באנגלית help בא ישר עם האדם: helps me.
They love {her}.|הם אוהבים אותה.|home
My boss trusts {me}.|הבוס שלי סומך עליי.|work|בעברית ״סומך על״, ובאנגלית trust בא ישר עם האדם, בלי on.
We work with {them}.|אנחנו עובדים איתם.|work
I don't believe {him}.|אני לא מאמין לו.|feel
He never answers {us}.|הוא אף פעם לא עונה לנו.|work
I agree with {her}.|אני מסכים איתה.|work
This coffee is for {me}.|הקפה הזה בשבילי.|food
She calls {him} every evening.|היא מתקשרת אליו כל ערב.|home
The kids need {me}.|הילדים צריכים אותי.|home
The teacher asks {us} a lot of questions.|המורה שואלת אותנו הרבה שאלות.|learn
I visit {them} on Fridays.|אני מבקר אותם בימי שישי.|home
Our dog follows {her} everywhere.|הכלב שלנו הולך אחריה לכל מקום.|home
They pay {him} at the end of the month.|משלמים לו בסוף החודש.|work|בעברית אומרים ״משלמים״ בלי לומר מי. באנגלית חייבים לומר מי עושה, ולכן They.
She doesn't listen to {me}.|היא לא מקשיבה לי.|feel|listen תמיד בא עם to לפני האדם או הדבר: listen to me, listen to music.
I send {her} the report every Sunday.|אני שולח לה את הדוח כל יום ראשון.|work
He talks about {it} all the time.|הוא מדבר על זה כל הזמן.|friends
My sister knows Dan and {me}.|אחותי מכירה את דן ואותי.|friends
It's easy for {them}.|זה קל להם.|learn|״קל להם״ הוא easy for them. בעברית ״ל״, ובאנגלית for.
Nobody tells {us} anything.|אף אחד לא מספר לנו כלום.|work
I keep the receipt because I need {it}.|אני שומר את הקבלה כי אני צריך אותה.|daily
The new system helps {us} a lot.|המערכת החדשה עוזרת לנו הרבה.|tech
I don't know {them} very well.|אני לא מכיר אותם כל כך טוב.|travel
The app sends {me} a message every morning.|האפליקציה שולחת לי הודעה כל בוקר.|tech
+My manager supports {me}, even when I make mistakes.|המנהלת שלי תומכת בי, גם כשאני טועה.|work
+We invite {them} to every team meeting.|אנחנו מזמינים אותם לכל ישיבת צוות.|work
+The client doesn't trust {us} with sensitive data.|הלקוח לא סומך עלינו בכל מה שקשור למידע רגיש.|tech
+I explain the process to {him}, step by step.|אני מסביר לו את התהליך, שלב אחרי שלב.|learn|explain צריך to לפני האדם: explain it to him, ולא explain him.
+She reads every contract before she signs {it}.|היא קוראת כל חוזה לפני שהיא חותמת עליו.|work
+Most people like her, but some don't understand {her}.|רוב האנשים אוהבים אותה, אבל חלק לא מבינים אותה.|feel
+Our neighbors are great, and we travel with {them} every summer.|השכנים שלנו נהדרים, ואנחנו נוסעים איתם כל קיץ.|travel
+The teacher sends {us} a summary after every lesson.|המורה שולחת לנו סיכום אחרי כל שיעור.|learn
+I miss {him} when he travels for work.|אני מתגעגע אליו כשהוא נוסע לעבודה.|feel|בעברית ״מתגעגע אליו״, עם ״אל״. באנגלית miss בא ישר עם האדם, בלי to.
+My phone is old, so I charge {it} every night.|הטלפון שלי ישן, ולכן אני טוען אותו כל לילה.|tech|טלפון הוא דבר ולא אדם, ולכן it. him הוא רק אדם, גם כשבעברית ״אותו״.
+The new manager knows {them} from the old office.|המנהלת החדשה מכירה אותם מהמשרד הישן.|work
+I always tell {her} the truth.|אני תמיד אומר לה את האמת.|friends|בעברית ״אומר לה״, עם ״ל״. באנגלית tell בא ישר עם האדם: tell her, בלי to.
+The hotel offers {us} a small discount.|המלון מציע לנו הנחה קטנה.|travel
+I admire {him} because he works hard.|אני מעריך אותו כי הוא עובד קשה.|friends
+I finish the reports on Thursday and send {them} to my manager.|אני מסיים את הדוחות ביום חמישי ושולח אותם למנהל שלי.|work`)
  },
  {
    id: "own",
    name: "שלי, שלו, של דנה: my, mine, Dana's",
    tag: "my phone / It's mine. / Dana's phone",
    goal: "לומר למי שייך משהו, לפני הדבר ולבד.",
    train: [["This is","be","זה"],["my","adv","של מי"],["phone","rest","מה"]],
    hint: ["יש דבר אחרי ״שלי״? my phone, her car. אין דבר אחריה? mine, hers","לפי בעל הדבר, ולא לפי הדבר: his mother (אימא שלו), her father (אבא שלה)","שם של אדם: מוסיפים ’s, והאדם בא קודם: Dana's phone"],
    dis: ["me","the","he","them"],
    altl: "של מי",
    altn: {my:"״שלי״ לפני דבר, ובלי the.", his:"״שלו״, לפי בעל הדבר. לא משתנה גם כשהיא עומדת לבד.", her:"״שלה״ לפני דבר, כשהבעלים היא אישה.", our:"״שלנו״ לפני דבר, ובלי the.", their:"״שלהם״ לפני דבר, ובלי the.", your:"״שלך״ או ״שלכם״ לפני דבר, ובלי the.", its:"״שלו״ או ״שלה״, כשהבעלים הוא דבר או חברה. בלי גרש.", mine:"״שלי״ כשאין דבר אחריה.", yours:"״שלך״ כשאין דבר אחריה.", hers:"״שלה״ כשאין דבר אחריה.", ours:"״שלנו״ כשאין דבר אחריה.", theirs:"״שלהם״ כשאין דבר אחריה.", "Dana's":"״של דנה״. קודם האדם עם ’s, ואחריו הדבר.", "brother's":"״של אחי״. קודם האדם עם ’s, ואחריו הדבר."},
    alt: {
      my: [["me","me היא ״אותי״ או ״לי״. לפני דבר ששייך לי אומרים my."],["mine","mine עומדת לבד, בלי דבר אחריה: It's mine. כאן יש אחריה דבר, ולכן my."]],
      his: [["him","him היא ״אותו״. ״שלו״ היא his, לפני דבר וגם לבד."],["he","he הוא מי שעושה את הפעולה. ״שלו״ היא his."]],
      her: [["hers","hers עומדת לבד, בלי דבר אחריה. כאן יש אחריה דבר, ולכן her."],["his","בוחרים לפי בעל הדבר. כאן הדבר שייך לאישה, ולכן her."]],
      our: [["us","us היא ״אותנו״. לפני דבר ששייך לנו אומרים our."],["ours","ours עומדת לבד. כאן יש אחריה דבר, ולכן our."]],
      their: [["them","them היא ״אותם״. לפני דבר ששייך להם אומרים their."],["they","they הם מי שעושים את הפעולה. ״שלהם״ היא their."]],
      your: [["you","you היא ״אתה״ או ״אותך״. לפני דבר ששייך לך אומרים your."],["yours","yours עומדת לבד. כאן יש אחריה דבר, ולכן your."]],
      its: [["it's","it's הוא קיצור של it is. ״שלו״, של דבר, נכתבת בלי גרש: its."],["it","it הוא הדבר עצמו. מה ששייך לו בא אחרי its."]],
      mine: [["my","my צריכה דבר אחריה: my bag. כאן אין דבר אחריה, ולכן mine."],["me","me היא ״אותי״. ״שלי״, לבד, היא mine."]],
      yours: [["your","your צריכה דבר אחריה: your bag. כאן אין, ולכן yours."],["you","you היא ״אתה״. ״שלך״, לבד, היא yours."]],
      hers: [["her","her צריכה דבר אחריה: her bag. כאן אין, ולכן hers."],["she","she היא ״היא״. ״שלה״, לבד, היא hers."]],
      ours: [["our","our צריכה דבר אחריה: our house. כאן אין, ולכן ours."],["us","us היא ״אותנו״. ״שלנו״, לבד, היא ours."]],
      theirs: [["their","their צריכה דבר אחריה: their house. כאן אין, ולכן theirs."],["them","them היא ״אותם״. ״שלהם״, לבד, היא theirs."]],
      "Dana's": [["Dana","בלי ’s זה נשמע כאילו דנה היא חלק מהשם של הדבר. הסימן ’s הוא ה״של״."],["the Dana's","לפני שם של אדם אין the. אומרים ישר Dana's."]],
      "brother's": [["brother","בלי ’s חסר ה״של״: my brother's car."],["brothers","s בלי גרש אומרת ״כמה אחים״. ״של״ הוא ’s, עם גרש."]]
    },
    chunks: FQ_ROWS("e h n", `
my phone|הטלפון שלי|my באה לפני הדבר, ובלי the. ״ה״ של העברית נעלמת.
It's mine.|זה שלי.|mine עומדת לבד, כי הדבר כבר מובן. my לא יכולה לעמוד לבד.
Dana's phone|הטלפון של דנה|קודם האדם, אחר כך ’s, ורק אז הדבר. הסדר הפוך מהעברית.
his mother / her father|אימא שלו / אבא שלה|בוחרים לפי בעל הדבר. אימא של גבר היא his mother.
a friend of mine|חבר שלי (אחד מכמה)|כשרוצים גם a וגם ״שלי״, אומרים a friend of mine.
my own room|חדר משלי|own אחרי my מדגישה: רק שלי, ולא משותף.
What's your name?|איך קוראים לך?|מילולית ״מה השם שלך״. אחרי your תמיד בא דבר.`),
    sections: [
      {h:"מה זה אומר", p:[
        "״של״ בעברית באה אחרי הדבר: ״הטלפון שלי״. באנגלית מי שהדבר שייך לו בא לפניו: my phone. אין the, כי my כבר אומרת איזה טלפון.",
        "יש שתי קבוצות. לפני דבר אומרים my, his, her. כשהדבר כבר מובן והמילה עומדת לבד, אומרים mine, his, hers: This is my bag (זה התיק שלי). It's mine (הוא שלי)."]},
      {h:"איך בונים את זה", p:[
        "§לפני דבר: my, your, his, her, its, our, their",
        "§לבד: mine, yours, his, hers, ours, theirs",
        "כמעט כולן מקבלות s כשהן לבד: her ← hers · our ← ours · their ← theirs. רק my משתנה לגמרי, ל־mine, ורק his נשארת אותו דבר."]},
      {h:"של גבר או של אישה?", p:[
        "בעברית ״שלו״ ו״שלה״ נבחרות לפי בעל הדבר, וכך גם באנגלית. אבל מפתה לבחור לפי האדם שבא אחריהן. אימא של דן היא his mother, כי דן הוא הבעלים. אבא של דנה הוא her father.",
        "כשהבעלים הוא דבר או חברה, אומרים its, בלי גרש: The company loves its customers (החברה אוהבת את הלקוחות שלה). it's עם גרש הוא תמיד it is."]},
      {h:"של דנה: ’s", p:[
        "כשהבעלים הוא שם או אדם, מוסיפים לו ’s ושמים אותו קודם: Dana's phone (הטלפון של דנה), my brother's car (המכונית של אחי). the phone of Dana הוא תרגום מילה במילה, והוא נשמע מוזר.",
        "כשיש כמה בעלים והמילה כבר נגמרת ב־s, מוסיפים רק גרש: my parents' house (הבית של ההורים שלי). הגרש נשמע אותו דבר, ורק בכתב רואים אותו.",
        "של דברים שאינם אנשים אומרים לרוב of: the end of the day (סוף היום), the name of the street (שם הרחוב)."]},
      {h:"חבר שלי: a friend of mine", p:[
        "״חבר שלי״ יכול להיות החבר היחיד או אחד מכמה. my friend מצביע על חבר מסוים. ״אחד החברים שלי״ הוא a friend of mine, עם mine ולא עם me: A friend of mine lives in Berlin (חבר שלי גר בברלין)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אפשר לקצר: ״אימא״, ״האוטו״, ״הראש כואב״. באנגלית אומרים של מי גם כשזה מובן: I love my mom (אני אוהב את אימא), my head hurts (הראש כואב).",
        "ויש רק ״שלי״ אחת, גם לפני דבר וגם לבד: ״הטלפון שלי״, ״זה שלי״. לכן יוצא It's my, שנשמע כמו משפט שנקטע באמצע."]},
      {h:"מה דובר אנגלית שומע", p:[
        "the car of my brother: השומע יבין, אבל זה נשמע כמו תרגום. אומרים my brother's car.",
        "This is the house of him: נשמע כמו סיפור עתיק. אומרים This is his house."]}
    ],
    bridges: FQ_ROWS("h e n", `
הטלפון שלי|my phone|קודם my ואז הדבר. ה״ה״ של ״הטלפון״ נעלמת, כי my כבר אומרת איזה.
הטלפון הזה שלי|This phone is mine.|״שלי״ עומדת כאן לבד, בלי דבר אחריה, ולכן mine ולא my.
הבעל שלה|her husband|הבעלים הוא אישה, ולכן her, גם אם מדובר בגבר.
האוטו של אחי|my brother's car|הסדר מתהפך: קודם אחי, אחר כך ’s, ובסוף האוטו.
זה של דנה|It's Dana's.|אחרי ’s אפשר לעצור, כשכולם יודעים על מה מדובר.
סוף השבוע של ההורים שלי|my parents' weekend|parents כבר נגמרת ב־s, ולכן מוסיפים רק גרש.`),
    pairs: FQ_PAIRS(`
This is my bag.|זה התיק שלי.|This bag is mine.|התיק הזה שלי.|אותו מידע בשני סדרים. אם התיק בא אחרי ״שלי״, אומרים my. אם הוא כבר נאמר לפניה, אומרים mine.
his sister|האחות שלו|her brother|האח שלה|הבחירה היא לפי מי שיש לו אח או אחות, ולא לפי האח או האחות. his הוא תמיד של גבר.
its name|השם שלו (של דבר)|it's new|זה חדש|בלי גרש: של מי. עם גרש: קיצור של it is. אפשר לבדוק: אם it is מתאים במשפט, צריך גרש.
my friend|החבר שלי (אחד מסוים)|a friend of mine|חבר שלי (אחד מכמה)|my מצביעה על חבר אחד שהשומע כנראה מכיר. a friend of mine מציג חבר שהשומע עוד לא שמע עליו.`),
    examples: FQ_EX(`
This is {my} bag.|זה התיק שלי.|travel
It's {mine}.|זה שלי.|daily
{Her} name is Noa.|השם שלה נועה.|friends|בעברית אומרים בדרך כלל ״קוראים לה נועה״. באנגלית אומרים ״השם שלה הוא״: Her name is Noa.
{His} office is on the third floor.|המשרד שלו בקומה השלישית.|work
I love {my} job.|אני אוהב את העבודה שלי.|work
That car is {his}.|המכונית ההיא שלו.|daily
We like {our} new neighbors.|אנחנו אוהבים את השכנים החדשים שלנו.|home
{Their} house is very old.|הבית שלהם ישן מאוד.|home
This is {Dana's} phone.|זה הטלפון של דנה.|tech
My {brother's} car is blue.|המכונית של אחי כחולה.|daily|קודם האח ואחריו המכונית, הפוך מהעברית. הסימן ’s הוא ה״של״.
The blue suitcase is {yours}.|המזוודה הכחולה שלך.|travel
{Her} father works with my mother.|אבא שלה עובד עם אימא שלי.|friends|הבעלים הוא אישה, ולכן her, אף על פי שאבא הוא גבר.
I forget {your} name every time.|אני שוכח את השם שלך כל פעם.|friends
The company trains {its} workers.|החברה מכשירה את העובדים שלה.|work
My head hurts, and {my} eyes are tired.|כואב לי הראש, והעיניים שלי עייפות.|feel|״הראש כואב״ הוא My head hurts. באנגלית אומרים של מי הראש גם כשזה ברור.
This isn't my coffee. It's {hers}.|זה לא הקפה שלי. הוא שלה.|food
A friend of {mine} teaches yoga.|חבר שלי מלמד יוגה.|fun
{Our} flight is late.|הטיסה שלנו מאחרת.|travel
The kids do {their} homework in the kitchen.|הילדים עושים את שיעורי הבית שלהם במטבח.|learn
{His} mother is a nurse.|אימא שלו אחות.|work
Is this pen {yours}?|העט הזה שלך?|learn
The decision is {ours}.|ההחלטה היא שלנו.|work
I know {Dana's} sister.|אני מכיר את האחות של דנה.|friends
{Your} idea is great, but mine is simple.|הרעיון שלך נהדר, אבל שלי פשוט.|work
The dog is {theirs}, not ours.|הכלב שלהם, לא שלנו.|home
She keeps {her} documents on a cloud drive.|היא שומרת את המסמכים שלה בכונן בענן.|tech
+My partner runs {his} own business from home.|השותף שלי מנהל עסק משלו מהבית.|work
+Our team finishes {its} projects on time.|הצוות שלנו מסיים את הפרויקטים שלו בזמן.|work
+The final decision is {mine}, but I need their advice.|ההחלטה הסופית שלי, אבל אני צריך את העצה שלהם.|work
+{Their} approach is simple, and ours is expensive.|הגישה שלהם פשוטה, ושלנו יקרה.|work
+I respect {her} opinion, even when I disagree.|אני מכבד את הדעה שלה, גם כשאני לא מסכים.|feel
+My {brother's} company builds software for schools.|החברה של אחי בונה תוכנה לבתי ספר.|tech
+Every parent worries about {their} children's future.|כל הורה דואג לעתיד של הילדים שלו.|home|כשלא יודעים אם זה אבא או אימא, אומרים their גם על אדם אחד.
+I keep {my} passport in a drawer.|אני שומר את הדרכון שלי במגירה.|travel
+We update {our} software every month.|אנחנו מעדכנים את התוכנה שלנו כל חודש.|tech
+Most people never change {their} habits.|רוב האנשים אף פעם לא משנים את ההרגלים שלהם.|feel
+That black umbrella is {hers}.|המטרייה השחורה ההיא שלה.|daily
+The last two seats are {ours}.|שני המקומות האחרונים שלנו.|travel
+{Dana's} flight lands at noon.|הטיסה של דנה נוחתת בצהריים.|travel
+My {brother's} wife teaches music.|אשתו של אחי מלמדת מוזיקה.|friends
+The restaurant changes {its} menu every season.|המסעדה משנה את התפריט שלה בכל עונה.|food|המסעדה היא דבר אחד, ולכן its, בלי גרש. עם גרש, it's פירושו it is.`)
  },
  {
    id: "ths",
    name: "זה, ההוא, אלה: this, that, these, those",
    tag: "this bag / these bags / that house / those people",
    goal: "להצביע על דבר אחד או על כמה, קרוב או רחוק.",
    train: [["These","adv","האלה"],["shoes","rest","מה"],["are new","be","איך הם"]],
    hint: ["אחד או כמה? this ו־that לאחד, these ו־those לכמה","קרוב או רחוק? this ו־these לידי, that ו־those שם","people, children ו־men הם כמה, גם בלי s: these people"],
    dis: ["this","it","them","that"],
    altl: "על מה מצביעים",
    altn: {this:"״הזה״ או ״הזאת״: דבר אחד, לידי.", that:"״ההוא״ או ״ההיא״: דבר אחד, שם.", these:"״האלה״: כמה דברים, לידי.", those:"״ההם״ או ״ההן״: כמה דברים, שם.", "this is":"מציג אדם אחד או דבר אחד.", "these are":"מציג כמה אנשים או כמה דברים, ולכן are.", "that's":"מגיב למה שנאמר, או מצביע על דבר אחד רחוק.", people:"הרבים של person. תמיד עם are, ובלי s.", children:"הרבים של child, בלי s."},
    alt: {
      this: [["these","these היא ״האלה״, לכמה דברים. כאן יש אחד, ולכן this."],["it","it עומדת לבד, ואי אפשר לשים אחריה דבר. לפני דבר אחד אומרים this."]],
      that: [["those","those היא ״ההם״, לכמה דברים. כאן יש אחד, ולכן that."],["it","it עומדת לבד, ואי אפשר לשים אחריה דבר. לפני דבר אחד אומרים that."]],
      these: [["this","this היא ״הזה״, לדבר אחד. כאן יש כמה, ולכן these."],["them","them היא ״אותם״, והיא לא באה לפני דבר. ״האלה״ היא these."]],
      those: [["that","that היא ״ההוא״, לדבר אחד. כאן יש כמה, ולכן those."],["them","them היא ״אותם״, והיא לא באה לפני דבר. ״ההם״ היא those."]],
      "this is": [["these is","these לכמה, ו־is לאחד. כאן יש אחד, ולכן this is."],["this are","are מתאים לכמה אנשים או דברים. אחרי this בא is."]],
      "these are": [["this are","this לאחד, ו־are לכמה. כאן יש כמה, ולכן these are."],["these is","is מתאים לאדם אחד או לדבר אחד. אחרי these בא are."]],
      "that's": [["those","those לכמה, וחסר גם is. על דבר אחד, או על רעיון, אומרים that's."],["that","בלי ’s חסר is. בעברית אין כאן מילה, ובאנגלית היא חובה."]],
      people: [["peoples","people כבר אומרת ״הרבה״. לא מוסיפים לה s."],["person","person הוא אדם אחד. כאן יש כמה, ולכן people."]],
      children: [["childs","child משתנה ברבים ל־children, בלי s."],["childrens","children כבר אומרת ״כמה ילדים״. לא מוסיפים s."]]
    },
    chunks: FQ_ROWS("e h n", `
This is my wife.|זאת אשתי.|this גם מציגה אדם. לא אומרים She is כשמכירים מישהו בפעם הראשונה.
These are my kids.|אלה הילדים שלי.|כמה אנשים, ולכן these, ואחריה are.
That's right.|זה נכון.|that's מגיבה למה שנאמר הרגע: רעיון, תשובה, משפט.
this one / that one|הזה / ההוא|כשלא חוזרים על שם הדבר, שמים one במקומו.
these days|בימים אלה, בזמן האחרון|ביטוי קבוע שבא תמיד ברבים: these, ו־days עם s.
those people|האנשים ההם|people הם כמה, ולכן those, ואחריה are.
That's it.|זהו. / זה הכול.|משפט קצר שסוגר הסבר או הזמנה בבית קפה.`),
    sections: [
      {h:"מה זה אומר", p:[
        "שתי שאלות מחליטות. הראשונה: אחד או כמה? this ו־that לאחד, these ו־those לכמה. השנייה: קרוב או רחוק? this ו־these למה שלידך, that ו־those למה ששם.",
        "בעברית ההצבעה באה אחרי הדבר: ״התיק הזה״. באנגלית היא באה לפניו, ובלי the: this bag."]},
      {h:"איך בונים את זה", p:[
        "§קרוב: this + דבר אחד / these + כמה → this shoe / these shoes",
        "§רחוק: that + דבר אחד / those + כמה → that house / those houses",
        "כשיש כמה, שלושה דברים משתנים ביחד: these, ה־s של הדבר, ו־are. This shoe is new (הנעל הזאת חדשה). These shoes are new (הנעליים האלה חדשות)."]},
      {h:"רבים בלי s", p:[
        "כמה מילים נפוצות משתנות מבפנים במקום לקבל s: man ← men · woman ← women · child ← children · person ← people · foot ← feet. הן כבר ברבים, ולכן these ו־are: These people are nice (האנשים האלה נחמדים).",
        "ויש דברים שהם תמיד ברבים באנגלית, גם כשיש אחד: these jeans (הג׳ינס הזה), these glasses (המשקפיים האלה), these scissors (המספריים האלה)."]},
      {h:"this, that או it?", p:[
        "this ו־that מצביעות על דבר בפעם הראשונה. אחרי שכולם יודעים על מה מדובר, ממשיכים עם it: This is my office. It's small (זה המשרד שלי. הוא קטן).",
        "that מתאימה גם לתגובה על מה שמישהו אמר: That's a good idea (זה רעיון טוב). That's not true (זה לא נכון). בעברית זה ״זה״, ולכן מפתה לומר this."]},
      {h:"לבד, בלי דבר אחריהן", p:[
        "ארבעתן יכולות לעמוד גם לבד: This is my brother (זה אח שלי). Those are our seats (אלה המקומות שלנו). כשבוחרים מתוך כמה, מוסיפים one או ones: this one (הזה), the red ones (האדומים)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״זה״ מתחילה כמעט כל משפט: ״זה ההורים שלי״, ״זה האנשים״. באנגלית צריך לספור לפני שפותחים: הורים הם שניים, ולכן These are my parents.",
        "הצליל מוסיף קושי. this נגמרת ב־s קצרה, ו־these ב־z עם i ארוכה. אם שתיהן נשמעות אותו דבר אצלך, השומע ייעזר רק ב־is או ב־are."]},
      {h:"מה דובר אנגלית שומע", p:[
        "this people: השומע יבין, אבל הטעות בולטת, כי people הם הרבה. אומרים these people.",
        "This is my parents: השומע יחשוב לרגע שהתכוונת להורה אחד. אומרים These are my parents."]}
    ],
    bridges: FQ_ROWS("h e n", `
התיק הזה|this bag|ההצבעה עוברת לפני הדבר, וה״ה״ נעלמת: לא the this bag.
הנעליים האלה|these shoes|נעליים הן כמה, ולכן these, עם s על הדבר.
האנשים האלה|these people|people נראית כמו יחיד, אבל היא הרבים של person.
זה ההורים שלי|These are my parents.|בעברית מדוברת ״זה״ מתאים לכולם. באנגלית הורים הם שניים, ולכן These are.
זה נכון|That's right.|כשמגיבים למה שנאמר, מצביעים אחורה, ולכן that.
הבית ההוא|that house|״ההוא״ רחוק מאיתנו, ולכן that.`),
    pairs: FQ_PAIRS(`
This phone is new.|הטלפון הזה חדש.|That phone is new.|הטלפון ההוא חדש.|this הוא הטלפון שביד שלי או לידי. that הוא טלפון שנמצא שם, אצל מישהו אחר או על שולחן רחוק.
This is my son.|זה הבן שלי.|These are my sons.|אלה הבנים שלי.|שלושה סימנים משתנים ביחד: this ל־these, is ל־are, ו־son מקבלת s.
That's a good question.|זו שאלה טובה. (מה ששאלת עכשיו)|This is a good question.|זו שאלה טובה. (זו שאני מראה לך)|that מגיבה לדברים של השני. this מציגה משהו שאני מביא, למשל בשקף.
these days|בזמן האחרון|those days|הימים ההם|these קרובות אלינו בזמן, ולכן הן עכשיו. those רחוקות, ולכן הן פעם.`),
    examples: FQ_EX(`
{This} bag is heavy.|התיק הזה כבד.|travel
{These} shoes are new.|הנעליים האלה חדשות.|daily
{That} house is huge.|הבית ההוא ענק.|home
{Those} people are from France.|האנשים ההם מצרפת.|travel|people הם הרבה, ולכן those ו־are, גם בלי s בסוף.
{This is} my wife.|זאת אשתי.|friends
{These are} my parents.|אלה ההורים שלי.|home|בעברית מדוברת אומרים ״זה ההורים שלי״. באנגלית סופרים: הם שניים, ולכן These are.
{That's} a good idea.|זה רעיון טוב.|work
I like {this} song.|אני אוהב את השיר הזה.|fun
I don't need {those} boxes.|אני לא צריך את הקופסאות ההן.|home
{These} jeans are too small.|הג׳ינס הזה קטן מדי.|daily|jeans הם תמיד ברבים באנגלית, כי יש בהם שתי רגליים. לכן these ו־are.
{That} restaurant is very expensive.|המסעדה ההיא יקרה מאוד.|food
The {children} are tired.|הילדים עייפים.|home
Most {people} don't read the instructions.|רוב האנשים לא קוראים את ההוראות.|tech
{This} chair isn't comfortable.|הכיסא הזה לא נוח.|home
{These} cookies are delicious.|העוגיות האלה טעימות מאוד.|food
I know {that} man.|אני מכיר את האיש ההוא.|friends
{Those} are our seats.|אלה המקומות שלנו.|travel
{That's} not true.|זה לא נכון.|feel
We use {this} room for meetings.|אנחנו משתמשים בחדר הזה לישיבות.|work
{These} questions are difficult.|השאלות האלה קשות.|learn
My {children} speak three languages.|הילדים שלי מדברים שלוש שפות.|home
I'm very busy {these} days.|אני עסוק מאוד בזמן האחרון.|work
{This} app saves me a lot of time.|האפליקציה הזאת חוסכת לי הרבה זמן.|tech
{Those} flowers are beautiful.|הפרחים ההם יפים.|home
A lot of {people} work from home.|הרבה אנשים עובדים מהבית.|work
{That} movie is three hours long.|הסרט ההוא נמשך שלוש שעות.|fun
+{This} approach works well with large groups.|הגישה הזאת עובדת טוב עם קבוצות גדולות.|learn
+{These} results are surprising, but they're reliable.|התוצאות האלה מפתיעות, אבל הן אמינות.|work
+I don't trust {those} numbers.|אני לא סומך על המספרים ההם.|work
+{That} client always changes his mind.|הלקוח ההוא תמיד משנה את דעתו.|work
+{These} settings control the whole system.|ההגדרות האלה שולטות בכל המערכת.|tech
+{Those} children need more support at school.|הילדים ההם צריכים יותר תמיכה בבית הספר.|learn
+{This} feature is useful for busy teachers.|התכונה הזאת שימושית למורים עסוקים.|tech
+{Those} engineers work in our Berlin office.|המהנדסים ההם עובדים במשרד שלנו בברלין.|work
+{This} printer never works when I need it.|המדפסת הזאת אף פעם לא עובדת כשאני צריך אותה.|tech
+{That} hotel has a pool and a gym.|המלון ההוא כולל בריכה וחדר כושר.|travel
+{These} apples are fresh, and I buy them every week.|התפוחים האלה טריים, ואני קונה אותם כל שבוע.|food
+{This is} my old friend from university.|זה החבר הוותיק שלי מהאוניברסיטה.|friends
+{These are} the keys to our new apartment.|אלה המפתחות לדירה החדשה שלנו.|home
+{That's} a fair offer, so I accept it.|זו הצעה הוגנת, אז אני מקבל אותה.|work|מגיבים להצעה שנאמרה הרגע, ולכן that. אחריה חייב לבוא is, ובדיבור מקצרים אותו ל־’s.
+Many {people} are nervous before a job interview.|הרבה אנשים לחוצים לפני ראיון עבודה.|feel`)
  }
  ],
  traps: FQ_ASK("trap", {obj: `
אני מכיר אותו.|I know him.|I know he.|I know his.|״אותו״ באה אחרי הפועל, ולכן him. he הוא מי שעושה את הפעולה, והוא בא לפני הפועל: He knows me. his היא ״שלו״, והיא צריכה דבר אחריה: I know his brother.
היא עוזרת לי כל יום.|She helps me every day.|She helps to me every day.|She helps my every day.|help בא ישר עם האדם: helps me. ה״ל״ של ״לי״ לא מתורגמת כאן ל־to. my היא ״שלי״, ואחריה חייב לבוא דבר או אדם, למשל my mother.
אני משתמש בו כל יום. (בטלפון)|I use it every day.|I use him every day.|I use with it every day.|בעברית לטלפון יש מין, ולכן ״בו״. באנגלית him הוא רק אדם, ועל דבר אומרים it. ה״ב״ לא מתורגמת, כי use בא ישר עם הדבר שמשתמשים בו.
אנחנו עובדים איתם.|We work with them.|We work with they.|Us work with them.|אחרי with באה הצורה של ״אותם״: with them. they מתאים רק למי שעושה. ובתחילת המשפט ההפך: מי שעושה הוא We, ו־us בא רק אחרי פועל או אחרי מילה קטנה.
דן ואני עובדים ביחד.|Dan and I work together.|Dan and me works together.|Dan with me work together.|השניים עושים את הפעולה, ולכן I. מבחן: בלי דן היית אומר I work ולא me work. שני אנשים הם they, ולכן work בלי s. ״דן ואני״ הוא Dan and I, ולא Dan with me.`, own: `
הטלפון הזה שלי.|This phone is mine.|This phone is my.|This phone is me.|״שלי״ עומדת כאן לבד, בלי דבר אחריה, ולכן mine. my חייבת דבר אחריה: my phone. me היא ״אותי״, והמשפט היה אומר ״הטלפון הזה הוא אני״.
זה הטלפון של דנה.|This is Dana's phone.|This is the phone of Dana.|This is the Dana phone.|כשהבעלים הוא אדם, הוא בא קודם עם ’s: Dana's phone. the phone of Dana הוא תרגום מילה במילה, ודובר אנגלית לא אומר כך. בלי ’s חסר ה״של״.
אימא שלו אחות. (אימא של דן)|His mother is a nurse.|Her mother is a nurse.|He mother is a nurse.|בוחרים לפי בעל הדבר. הבעלים הוא דן, גבר, ולכן his, אף על פי שאימא היא אישה. her mother היא אימא של אישה. he הוא מי שעושה, והוא לא בא לפני דבר.
אני אוהב את העבודה שלי.|I love my job.|I love the my job.|I love the job of me.|my כבר אומרת איזו עבודה, ולכן the מיותרת. בעברית יש ״ה״ ב״העבודה״, ולכן קל להוסיף אותה. of me הוא תרגום של ״שלי״, ולא אומרים אותו על דבר ששייך לי.
הבית שלהם גדול.|Their house is big.|Them house is big.|They house is big.|״שלהם״ לפני דבר היא their. them היא ״אותם״, והיא באה אחרי הפועל: I know them. they הם מי שעושים את הפעולה: They live here.`, ths: `
האנשים האלה נחמדים.|These people are nice.|This people is nice.|This people are nice.|people הם הרבה, אף על פי שאין s בסוף, ולכן these ו־are. this מתאימה רק לאחד: this person is nice. שני הסימנים צריכים להסכים ביניהם.
אלה ההורים שלי.|These are my parents.|This is my parents.|These is my parents.|הורים הם שניים, ולכן These are. בעברית מדוברת אומרים ״זה ההורים שלי״, ולכן קל לומר This is. אחרי these תמיד בא are, אף פעם לא is.
התיק הזה כבד.|This bag is heavy.|The bag this is heavy.|The this bag is heavy.|באנגלית ההצבעה באה לפני הדבר: this bag. אין לפניה the, כי this כבר אומרת איזה תיק. The bag this הוא הסדר של העברית, מילה במילה.
זה רעיון טוב! (בתגובה למה שמישהו הציע)|That's a good idea!|That good idea!|Those is a good idea!|כשמגיבים למה שנאמר, מצביעים אחורה עם that. חייבים גם is, שמתקצר ל־That's, וגם a לפני התיאור והדבר. those מתאימה לכמה דברים, ואחריה are.
הילדים שלי עייפים.|My children are tired.|My childs are tired.|My childrens are tired.|child משתנה ברבים ל־children, בלי s. גם children עם s שגויה, כי המילה כבר אומרת ״כמה״. כך גם people, men ו־women: הן ברבים בלי s.`}),
  choose: FQ_ASK("choose", {obj: `
My sister lives far away. I miss ___.|her|she|hers|התשובה: her. מתגעגעים אל האחות, כלומר הפעולה פוגשת אותה. she היא מי שעושה, ו־hers היא ״שלה״ כשהיא עומדת לבד.
She works with ___ every day.|us|we|our|התשובה: us. אחרי with באה הצורה של ״אותנו״. we הוא מי שעושה את הפעולה, ו־our צריכה דבר אחריה, למשל our team.
I need my keys. I use ___ every day.|them|it|they|התשובה: them. מפתחות הם כמה, ולכן them. it מתאים לדבר אחד, ו־they מתאים רק למי שעושה את הפעולה.
My boss and ___ travel together.|I|me|my|התשובה: I. שניהם עושים את הפעולה, ולכן I. מבחן: בלי הבוס היית אומר I travel. me בא אחרי הפועל, ו־my צריכה דבר אחריה.
I like this phone. I use ___ for everything.|it|him|its|התשובה: it. טלפון הוא דבר, ולכן it. him הוא רק אדם, ו־its היא ״שלו״, למשל its screen. גם כאן בעברית אומרים ״בו״.
He doesn't listen to ___.|me|I|my|התשובה: me. אחרי to באה הצורה של ״לי״. I הוא מי שעושה, ו־my צריכה דבר אחריה: He doesn't listen to my advice.`, own: `
This isn't your seat. It's ___.|mine|my|me|התשובה: mine. אין דבר אחרי המילה, ולכן הצורה שעומדת לבד. my הייתה צריכה דבר אחריה: It's my seat. me היא ״אותי״.
Dan has a sister. ___ sister is a doctor.|His|Her|He|התשובה: His. הבעלים הוא דן, ולכן his, אף על פי שהאחות היא אישה. her מתאימה כשהבעלים היא אישה, ו־he הוא מי שעושה את הפעולה.
We love ___ new apartment.|our|us|ours|התשובה: our. אחרי המילה בא דבר, ולכן our. ours עומדת לבד, למשל It's ours, ו־us היא ״אותנו״.
This is my ___ room.|parents'|parents|parent|התשובה: parents' עם גרש. החדר שייך להורים, וצריך סימן של ״של״. אחרי מילה ברבים שנגמרת ב־s מוסיפים רק גרש.
The company changes ___ logo every year.|its|it's|it|התשובה: its. ״הלוגו שלה״, של דבר או של חברה. it's עם גרש הוא קיצור של it is, ו־it הוא הדבר עצמו, בלי שייכות.
A friend of ___ lives in Rome.|mine|me|my|התשובה: mine. אחרי a friend of אומרים mine, yours, hers. me נשמע נכון מעברית, אבל הצירוף הקבוע הוא a friend of mine.`, ths: `
___ shoes are too small.|These|This|Them|התשובה: These. הנעליים הן כמה, ויש אחריהן are. this מתאימה לאחד, ו־them היא ״אותם״ ולא באה לפני דבר.
___ is my brother.|This|These|Those|התשובה: This. אח אחד, ו־is אחרי המילה. these ו־those מתאימות לכמה אנשים או דברים, ואחריהן בא are.
Those ___ are my neighbors.|people|person|peoples|התשובה: people. אחרי those באים כמה, והרבים של person הוא people, בלי s. person הוא אדם אחד.
___ a great question! (after someone asks)|That's|That|Those|התשובה: That's. מגיבים למה שנאמר הרגע, ולכן that, ואחריה is בקיצור. בלי ’s חסר הפועל, ו־those מתאימה לכמה.
These glasses ___ expensive.|are|is|am|התשובה: are. glasses, משקפיים, הם תמיד ברבים באנגלית, ולכן these ו־are. is מתאים לאחד, ו־am רק ל־I.
Two ___ are on the bus.|children|child|childs|התשובה: children. שניים הם רבים, והרבים של child הוא children. child הוא ילד אחד, ו־childs לא קיימת.`}),
  meaning: FQ_ASK("meaning", {obj: `
She talks about him all the time.|היא מדברת עליו כל הזמן|היא מדברת איתו כל הזמן|הוא מדבר עליה כל הזמן|about him הוא ״עליו״. ״איתו״ היה to him או with him. מי שמדבר הוא She, כי היא לפני הפועל, והוא רק הנושא של השיחה.
I know her brother.|אני מכיר את האח שלה|אני מכיר אותה ואת אח שלה|אני מכיר אותו, את האח|כאן יש דבר אחרי her, ולכן היא ״שלה״: האח שלה. אילו המשפט היה נגמר ב־her, היא הייתה ״אותה״: I know her.
It's not for me.|זה לא בשבילי|זה לא שלי|זה לא אני|for me הוא ״בשבילי״, ולפעמים ״לא מתאים לי״. ״זה לא שלי״ הוא It's not mine, ו״זה לא אני״ הוא It's not me.`, own: `
It's hers.|זה שלה|זו היא|זה בשבילה|hers עומדת לבד ואומרת ״שלה״. ״זו היא״ הוא It's her, למשל כשמזהים מישהי בתמונה. ״בשבילה״ הוא for her.
my parents' car|המכונית של ההורים שלי|ההורים במכונית שלי|המכונית שלי ושל ההורים|הגרש אחרי parents אומר ״של״, ולכן המכונית שייכת להורים. my מתארת את ההורים, ולא את המכונית עצמה.
He has his own office.|יש לו משרד משלו|יש לו משרד של מישהו אחר|הוא נמצא במשרד שלו|own מדגישה שהמשרד רק שלו, ולא משותף. ״הוא נמצא במשרד שלו״ הוא He's in his office, עם be ועם in.`, ths: `
That's it.|זהו, זה הכול|זה לא זה|זה שם|משפט קבוע שסוגר הסבר, רשימה או הזמנה. הוא לא מצביע על מקום. אומרים אותו למשל אחרי שמזמינים בבית קפה.
I'm busy these days.|אני עסוק בזמן האחרון|הייתי עסוק בימים ההם|אני עסוק ביום הזה|these days הוא ביטוי קבוע ל״בזמן האחרון, בתקופה הזאת״. ״בימים ההם״, על העבר, הוא in those days. ״היום״ הוא today.
Those aren't mine.|ההם לא שלי|זה לא שלי|האלה לא שלו|those הם כמה דברים שרחוקים ממני, ולכן ״ההם״. mine היא ״שלי״ לבד. ״זה לא שלי״, על דבר אחד, הוא That isn't mine.`}),
  scene: {
    who: "Lost bags · airport",
    intro: "המזוודה שלך לא הגיעה. ענה לפקיד במשפטים מלאים, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: my לפני דבר, mine לבד, ו־me אחרי for ואחרי with.",
    q: [
      {e:"Is this your suitcase?", h:"ענה שלא, ושלך כחולה.", m:"No, it isn't mine. My suitcase is blue."},
      {e:"What about those bags over there?", h:"ענה שהם לא שלך, הם של המשפחה ההיא.", m:"Those aren't mine. They're that family's bags."},
      {e:"Whose name is on your suitcase?", h:"ענה שהשם של אשתך עליה.", m:"My wife's name is on it."},
      {e:"Is she with you?", h:"ענה שכן, היא איתך, והצג אותה.", m:"Yes, she's with me. This is my wife."},
      {e:"What's in the suitcase?", h:"ענה שהבגדים שלכם והצעצועים של הבת שלכם.", m:"They're our clothes and our daughter's toys."},
      {e:"We can call you when it arrives. Who do we call?", h:"בקש שיתקשרו אליך, ותן את המספר שלך.", m:"Please call me. This is my number."}
    ]
  }
});
