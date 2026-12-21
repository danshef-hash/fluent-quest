/* World 4, a bridge: looking at a moment in the future, from inside an action or after it is done. The same two pictures as in the past, moved forward. */
window.UNITS.push({
  id: "u4g", world: 4, order: 3, bridge: 1,
  chapter: "עולם 4 · לדבר כמו מקצוען",
  title: "מה יהיה אז",
  story: "לקוחה מברלין רוצה לקבוע שיחה. ביום שלישי בעשר תהיה באמצע הדרכה, אבל עד הצהריים כבר תסיים. ״אהיה באמצע״ ו״כבר אסיים״ הם שתי תמונות של רגע אחד בעתיד. כבר ציירת אותן בעבר, עם was ועם had. עכשיו מזיזים אותן קדימה.",
  goals: [
    "לומר מה יהיה באמצע ברגע בעתיד: At ten I'll be teaching.",
    "לשאול בנימוס על תוכניות: Will you be using the car tonight?",
    "לומר מה כבר יושלם עד אז: By Friday I'll have finished.",
    "לבחור בין will do, will be doing ו־will have done"
  ],
  coach: "World 4 (B2) bridge unit: future continuous (will be + verb-ing) for an action in progress at a future moment, for things that will happen anyway, and for polite questions about plans; future perfect (will have + third form) for what will be completed before a future point with by / by the time / before, plus the idea of will have been doing for duration (recognition only); contrast with will, going to and with the past pair (was doing, had done). After by the time and when the verb stays in the present. Typical Hebrew-speaker errors: 'This time tomorrow I will fly', 'Until Friday I will finish', 'By the time you will come', 'I will have finish', 'I will be work', using until for by.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "fcn",
    name: "אהיה באמצע: will be working",
    tag: "I'll be working. / Will you be using it? / I won't be sleeping.",
    goal: "לומר מה יהיה באמצע ברגע מסוים בעתיד, ולשאול בעדינות על תוכניות.",
    train: [["I","subj","מי"],["will be","be","אהיה, אז"],["working","ing","הפועל, בתהליך"]],
    hint: ["רגע בעתיד, והפעולה באמצע? will be ואז ing","will be לא משתנה: I will be, she will be","שאלה עדינה על תוכניות: Will you be using…?"],
    dis: ["am","being","will","have"],
    altl: "באמצע, בעתיד",
    alt: k => { const M = {driving:"drive",using:"use",flying:"fly",having:"have",taking:"take",leaving:"leave",arriving:"arrive",sitting:"sit",running:"run",moving:"move",living:"live",writing:"write",practicing:"practice",introducing:"introduce",monitoring:"monitor",lying:"lie",celebrating:"celebrate",joining:"join",hosting:"host",coming:"come",making:"make",supervising:"supervise"};
      const p = k.split(" "), v = p[p.length - 1], b = M[v] || v.replace(/ing$/, ""), h = p.slice(0, -1).join(" "), g = h.replace(/ ?be$/, "");
      return [[(h + " " + b).trim(), `אחרי be הפועל מקבל ing: ${k}.`], h === "be" ? ["being " + v, `אחרי will באה תמיד be, כמו במילון: ${k}.`] : [g + " " + v, `בין will לבין ing חייבת לבוא be: ${k}.`]]; },
    altn: () => "באמצע הפעולה, ברגע בעתיד: will be, ואז הפועל עם ing.",
    chunks: FQ_ROWS("e h n", `
I'll be working.|אעבוד. (אהיה באמצע)|בעברית ״אעבוד״ לא אומר אם תהיה באמצע או רק תתחיל. ing אומרת: באמצע.
this time tomorrow|מחר בשעה הזאת|פותח משפט כזה כמעט תמיד: This time tomorrow I'll be flying.
Will you be using the car?|אתה צריך את הרכב? (בנימוס)|שואל על התוכניות שלך, ולכן לא נשמע כמו בקשה או לחץ.
I'll be seeing him later.|אני ממילא אראה אותו אחר כך.|דבר שיקרה בכל מקרה. כך מציעים עזרה בלי להכביד.
We'll be waiting for you.|נחכה לך.|חם יותר מ־We'll wait: כשתגיע, אנחנו כבר נהיה שם.
I won't be coming.|לא אגיע.|דרך רכה להודיע שלא באים. I won't come נשמע כמו סירוב.
I'll be thinking of you.|אחשוב עליך.|נאמר לפני ניתוח, מבחן או יום קשה של מישהו.`),
    sections: [
      {h:"מה זה אומר", p:[
        "דמיין שאתה קופץ לרגע בעתיד ומסתכל סביב. מה רואים באמצע? At ten tomorrow I'll be teaching (מחר בעשר אהיה באמצע שיעור). זו אותה תמונה כמו I was teaching, רק שהיא עוד לפנינו.",
        "בעברית ״אלמד מחר בעשר״ יכול להיות גם ״אתחיל בעשר״. באנגלית I'll teach at ten היא ההתחלה, ו־I'll be teaching at ten היא האמצע."]},
      {h:"איך בונים את זה", p:[
        "§מי + will be + verb-ing → She'll be working late.",
        "§מי + won't be + verb-ing → We won't be using this room.",
        "§Will + מי + be + verb-ing? → Will you be joining us?",
        "will ו־be לא משתנות לאף אדם. רק הפועל עם ing מתחלף."]},
      {h:"שימוש שני: זה יקרה ממילא", p:[
        "כשמשהו כבר חלק מהתוכנית, המבנה הזה אומר ״בכל מקרה״: I'll be passing the pharmacy, do you need anything? (אני ממילא עובר ליד בית המרקחת, צריך משהו?) מי ששומע לא מרגיש שהטריח אותך."]},
      {h:"שאלות עדינות", p:[
        "Will you be staying for dinner? (תישארו לארוחת ערב?) שואלת מה התוכנית, בלי לרמוז מה התשובה הרצויה. כך שואלים במלונות, במסעדות ובמיילים.",
        "Will you stay for dinner? נשמעת יותר כמו בקשה. Are you staying for dinner? ניטרלית ויומיומית."]},
      {h:"מתי לא", p:[
        "להחלטה ברגע או להבטחה אומרים will רגיל: I'll help you (אעזור לך). לתוכנית אומרים going to. ופעלים כמו know, want ו־need נשארים בלי ing גם כאן: You'll need a coat (תצטרך מעיל)."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "יש לנו רק ״אעשה״. כדי לומר ״אהיה באמצע״ צריך להוסיף מילים, ולכן הרבה לומדים מוותרים ואומרים I will fly at this time tomorrow. השומע מבין שההמראה היא בשעה הזאת.",
        "טעות שנייה היא לחבר רק חצי: I will working, או I will be work. שלושת החלקים הולכים ביחד: will, be, ing."]},
      {h:"מה דובר אנגלית שומע", p:[
        "Don't call at nine, I'll have dinner: נשמע כאילו הודעת על החלטה לאכול. I'll be having dinner: ברור, אתה תהיה באמצע הארוחה ולא תענה."]}
    ],
    bridges: FQ_ROWS("h e n", `
מחר בשעה הזאת אהיה במטוס|This time tomorrow I'll be flying.|״אהיה במטוס״ הוא תמונה של אמצע: will be flying.
אל תתקשר בשמונה, נאכל ארוחת ערב|Don't call at eight. We'll be having dinner.|בשמונה נהיה כבר באמצע הארוחה, ולכן ing.
אתה צריך את החדר הערב?|Will you be using the room tonight?|שאלה עדינה על תוכניות, ולא על צורך.
אני ממילא אראה אותה מחר|I'll be seeing her tomorrow anyway.|״ממילא״ יושבת במבנה עצמו. anyway רק מחזקת.
לא אגיע לישיבה|I won't be coming to the meeting.|זו הודעה מנומסת, ולא סירוב לבוא.
הוא עדיין יעבוד כשנגיע|He'll still be working when we arrive.|still נכנסת בין will לבין be. אחרי when הפועל בהווה.`),
    pairs: FQ_PAIRS(`
I'll teach at ten.|אלמד בעשר. (אתחיל)|I'll be teaching at ten.|בעשר אהיה באמצע שיעור.|בראשון השיעור מתחיל בעשר. בשני הוא התחיל קודם, ובעשר אתה בתוכו.
I was working at nine.|עבדתי בתשע. (הייתי באמצע)|I'll be working at nine.|אעבוד בתשע. (אהיה באמצע)|אותה תמונה בשני צדי הציר. was הופכת ל־will be, וה־ing נשארת.
Will you help us tomorrow?|תעזור לנו מחר?|Will you be helping us tomorrow?|זה בתוכנית שלך לעזור לנו מחר?|הראשונה מבקשת. השנייה רק בודקת מה התוכנית, ולכן היא עדינה יותר.
I won't come.|לא אבוא.|I won't be coming.|לא אגיע.|הראשון יכול להישמע כמו סירוב: אני לא מוכן. השני רק מודיע שכך יצא.`),
    examples: FQ_EX(`
I'll {be working} at nine tomorrow.|מחר בתשע אהיה באמצע העבודה.|work
This time next week we'll {be lying} on the beach.|בשבוע הבא בשעה הזאת נהיה שרועים על החוף.|travel
Don't call at eight. We'll {be having} dinner.|אל תתקשר בשמונה. נהיה באמצע ארוחת הערב.|food
She'll {be teaching} all morning.|היא תלמד כל הבוקר.|learn
Will you {be using} the car tonight?|אתה צריך את הרכב הערב?|home|שאלה על תוכניות, ולא בקשה ישירה. לכן היא מנומסת יותר מ־Can I have the car?
I'll {be thinking} of you tomorrow.|אחשוב עליך מחר.|feel
They'll {be waiting} for us at the station.|הם יחכו לנו בתחנה.|travel
He won't {be joining} us for lunch.|הוא לא יצטרף אלינו לארוחת צהריים.|food
The kids will {be sleeping} when you get home.|הילדים כבר יישנו כשתחזור הביתה.|home
I'll {be wearing} a red jacket.|אלבש מעיל אדום.|friends|כך אומרים למי שצריך לזהות אתכם: ברגע הפגישה, זה מה שתראה עליי.
We'll {be driving} all night.|ננהג כל הלילה.|travel
What will you {be doing} on Friday evening?|מה תעשה ביום שישי בערב?|fun
I won't {be using} my laptop, so take it.|אני לא אשתמש במחשב שלי, אז קח אותו.|tech
My team will {be playing} in the final.|הקבוצה שלי תשחק בגמר.|fun
She'll still {be studying} at midnight.|היא עדיין תלמד בחצות.|learn
I'll {be passing} the bakery. Do you want anything?|אני ממילא עובר ליד המאפייה. אתה רוצה משהו?|food
We'll {be staying} at the same hotel.|נתאכסן באותו מלון.|travel
He'll {be running} in the park at six.|בשש הוא ירוץ בפארק.|daily
Tomorrow at noon I'll {be sitting} in a meeting.|מחר בצהריים אשב בישיבה.|work
Will you {be coming} to the wedding?|תגיעו לחתונה?|friends
They'll {be moving} into the new house in May.|הם יעברו לבית החדש במאי.|home
I'll {be watching} the game at that hour.|בשעה הזאת אהיה באמצע המשחק.|fun
You'll {be speaking} like a native soon.|בקרוב תדבר כמו דובר שפת אם.|learn
The app won't {be working} during the update.|האפליקציה לא תעבוד בזמן העדכון.|tech
+We'll {be monitoring} the system throughout the weekend.|נעקוב אחרי המערכת לאורך כל סוף השבוע.|tech
+The minister will {be addressing} the conference at noon.|השר ינאם בכנס בצהריים.|work
+Will your colleagues {be attending} the workshop?|העמיתים שלך ישתתפו בסדנה?|work
+In five years, robots will {be doing} most of these jobs.|בעוד חמש שנים רובוטים יעשו את רוב העבודות האלה.|tech
+I'll {be presenting} the findings to the board on Monday.|אציג את הממצאים לדירקטוריון ביום שני.|work
+We won't {be renewing} our contract this year.|לא נחדש את החוזה שלנו השנה.|work
+By then, she'll {be running} the entire department.|עד אז היא כבר תנהל את כל המחלקה.|work
+Next semester I'll {be supervising} four new teachers.|בסמסטר הבא אדריך ארבעה מורים חדשים.|learn`)
  },
  {
    id: "fpf",
    name: "כבר אסיים עד אז: will have finished",
    tag: "I'll have finished by Friday. / Will you have left?",
    goal: "לומר מה כבר יושלם לפני רגע מסוים בעתיד.",
    train: [["I","subj","מי"],["will have","be","כבר, עד אז"],["finished","v3","הצורה השלישית"]],
    hint: ["עד רגע בעתיד זה כבר יהיה מאחור? will have והצורה השלישית","״עד יום שישי״: by Friday, ולא until Friday","אחרי by the time ו־when הפועל בהווה"],
    dis: ["had","has","be","been"],
    altl: "יושלם עד אז",
    alt: k => { const PP = {finished:"finish",left:"leave",arrived:"arrive",eaten:"eat",gone:"go",forgotten:"forget",read:"read",saved:"save",learned:"learn",fixed:"fix",done:"do",closed:"close",started:"start",landed:"land",paid:"pay",written:"write",completed:"complete",sold:"sell",spent:"spend",made:"make",slept:"sleep",moved:"move",met:"meet",recovered:"recover",grown:"grow",replaced:"replace",tested:"test",reached:"reach",doubled:"double",graduated:"graduate",seen:"see",become:"become",built:"build",changed:"change",cooked:"cook",taught:"teach",visited:"visit",felt:"feel",had:"have",died:"die",lost:"lose"};
      const p = k.split(" "), v = p[p.length - 1], b = PP[v] || v.replace(/ed$/, ""), h = p.slice(0, -1).join(" ");
      return [["had " + v, `אחרי will באה תמיד have, ולא had: ${k}.`], b === v ? [h + " reading", `אחרי have באה הצורה השלישית, ולא ing: ${k}.`] : [h + " " + b, `אחרי have באה הצורה השלישית: ${k}.`]]; },
    altn: () => "כבר יהיה מאחור עד הרגע ההוא: will have, ואז הצורה השלישית.",
    chunks: FQ_ROWS("e h n", `
I'll have finished by Friday.|עד יום שישי כבר אסיים.|by פותחת את המועד, ו־will have אומרת שזה כבר יהיה מאחור.
by the time you get home|עד שתגיע הביתה|אחריה הפועל בהווה, גם כשמדברים על העתיד.
by then|עד אז|מצביע על מועד שכבר הוזכר: I'll have eaten by then.
They'll have left already.|הם כבר יצאו. (בטח)|משתמשים בזה גם לניחוש על עכשיו: סביר מאוד שזה קרה.
in two years' time|בעוד שנתיים|פותח תחזית: In two years' time, we'll have paid the loan.
Will you have finished?|כבר תסיים?|will קופצת להתחלה, ו־have נשארת לפני הפועל.
I won't have had time.|לא יהיה לי זמן. (עד אז)|had כאן היא הצורה השלישית של have, ״יהיה לי״.`),
    sections: [
      {h:"מה זה אומר", p:[
        "עומדים ברגע בעתיד ומסתכלים אחורה. מה כבר נגמר? By six I'll have finished (עד שש כבר אסיים). בשש העבודה תהיה מאחור.",
        "כבר פגשת את המבט הזה בעבר, עם had: By six I had finished (עד שש כבר סיימתי). כאן רק מזיזים את נקודת העמידה קדימה."]},
      {h:"איך בונים את זה", p:[
        "§מי + will have + הצורה השלישית → She'll have left.",
        "§מי + won't have + הצורה השלישית → We won't have finished.",
        "§Will + מי + have + הצורה השלישית? → Will they have arrived?",
        "תמיד have, גם עם he ו־she, כי היא באה אחרי will. He will has לא קיים."]},
      {h:"by, ולא until", p:[
        "המועד בא כמעט תמיד עם by: by Friday, by noon, by the end of the year. בעברית זה ״עד״, ולכן קל לבחור until. אבל until מתאימה לפעולה שנמשכת: I'll work until six (אעבוד עד שש). I'll have finished by six (עד שש כבר אסיים).",
        "משפט שלם פותחים ב־by the time, והפועל שאחריה נשאר בהווה: By the time you arrive, we'll have eaten (עד שתגיע, כבר נאכל)."]},
      {h:"כמה זמן זה כבר יימשך", p:[
        "יש גם צורה ארוכה, לספירת זמן: In May, I'll have been working here for ten years (במאי ימלאו עשר שנים שאני עובד פה). משתמשים בה מעט, בעיקר בימי הולדת ובציוני דרך. מספיק להבין אותה."]},
      {h:"ניחוש על עכשיו", p:[
        "Don't call her, she'll have gone to bed (אל תתקשר אליה, היא בטח כבר הלכה לישון). כאן אין עתיד. will have אומרת ״סביר מאוד שזה כבר קרה״, קרוב ל־must have."]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״עד יום שישי אסיים״ הוא עתיד פשוט בעברית, ולכן יוצא Until Friday I will finish. שתי טעויות במשפט קצר: until במקום by, ו־will finish במקום will have finished.",
        "גם ״עד שתגיע״ מושך עתיד: By the time you will arrive. באנגלית אחרי by the time, when ו־before הפועל נשאר בהווה."]},
      {h:"מה דובר אנגלית שומע", p:[
        "I'll finish by Friday: אעשה את זה, לכל המאוחר ביום שישי. I'll have finished by Friday: ביום שישי זה כבר מאחוריי, ואפשר לתכנן עליי. בעבודה המשפט השני נשמע בטוח יותר."]}
    ],
    bridges: FQ_ROWS("h e n", `
עד מחר כבר אסיים|I'll have finished by tomorrow.|״כבר״ ו״עד״ ביחד הם הסימן ל־will have.
עד שתגיע, כבר נאכל|By the time you arrive, we'll have eaten.|״שתגיע״ עתיד בעברית, והווה באנגלית: arrive.
הם בטח כבר יצאו|They'll have left by now.|ניחוש בטוח על משהו שקרה. by now היא ״עד עכשיו״.
עוד לא אסיים עד אז|I won't have finished by then.|השלילה נמצאת על will, ו־have נשארת.
תוך שנה אחסוך מספיק|In a year, I'll have saved enough.|בסוף השנה הזאת החיסכון כבר יהיה מאחור.
כבר תאכל עד שבע?|Will you have eaten by seven?|will בהתחלה, ו־have eaten נשארים יחד.`),
    pairs: FQ_PAIRS(`
I'll be working at six.|בשש אהיה באמצע העבודה.|I'll have finished by six.|עד שש כבר אסיים.|אותה שעה, שתי תמונות. בראשונה אתה בתוך הפעולה, ובשנייה היא מאחוריך.
I'll work until six.|אעבוד עד שש.|I'll have finished by six.|עד שש כבר אסיים.|״עד״ אחת בעברית. until ממשיכה עד הרגע, ו־by קובעת מועד אחרון.
By noon, they had left.|עד הצהריים הם כבר יצאו. (היה)|By noon, they'll have left.|עד הצהריים הם כבר ייצאו. (יהיה)|אותו מבט אחורה. had עומדת ברגע בעבר, ו־will have ברגע בעתיד.
They'll have arrived by now.|הם בטח כבר הגיעו.|They've arrived.|הם הגיעו.|הראשון הוא ניחוש לפי השעה. השני הוא ידיעה: ראיתי אותם או שמעתי מהם.`),
    examples: FQ_EX(`
I'll {have finished} by Friday.|עד יום שישי כבר אסיים.|work
By the time you get home, I'll {have cooked} dinner.|עד שתגיע הביתה, כבר אבשל ארוחת ערב.|food
They'll {have left} by noon.|עד הצהריים הם כבר ייצאו.|travel
By next summer, we'll {have saved} enough.|עד הקיץ הבא כבר נחסוך מספיק.|home
Will you {have eaten} by seven?|כבר תאכל עד שבע?|food
She won't {have read} the email yet.|היא בטח עוד לא קראה את המייל.|tech|זה ניחוש על עכשיו. won't have עם yet: סביר שעוד לא.
By the end of the course, you'll {have learned} a lot.|עד סוף הקורס כבר תלמד הרבה.|learn
The movie will {have started} by the time we arrive.|הסרט כבר יתחיל עד שנגיע.|fun
Don't call now. He'll {have gone} to bed.|אל תתקשר עכשיו. הוא בטח כבר הלך לישון.|friends
In ten minutes, the cake will {have cooled}.|בעוד עשר דקות העוגה כבר תתקרר.|food
We'll {have paid} for the car by March.|עד מרץ כבר נסיים לשלם על הרכב.|home
By then, everyone will {have forgotten} about it.|עד אז כולם כבר ישכחו מזה.|feel
I won't {have finished} the book by Sunday.|עד יום ראשון עוד לא אסיים את הספר.|learn
The shops will {have closed} by nine.|עד תשע החנויות כבר ייסגרו.|daily
By midnight, the plane will {have landed}.|עד חצות המטוס כבר ינחת.|travel
How many pages will you {have written} by tonight?|כמה עמודים כבר תכתוב עד הערב?|learn
By Christmas, she'll {have moved} to London.|עד חג המולד היא כבר תעבור ללונדון.|friends
He'll {have fixed} the problem by tomorrow.|עד מחר הוא כבר יתקן את הבעיה.|tech
The kids will {have grown} so much by then.|הילדים כבר כל כך יגדלו עד אז.|home
By June, I'll {have taught} here for five years.|ביוני ימלאו חמש שנים שאני מלמד פה.|learn
You'll {have recovered} by the weekend, I'm sure.|עד סוף השבוע כבר תחלים, אני בטוח.|feel
We won't {have had} time to rest.|לא יהיה לנו זמן לנוח. (עד אז)|travel
In an hour, the battery will {have died}.|בעוד שעה הסוללה כבר תתרוקן.|tech
By the end of the trip, we'll {have visited} six countries.|עד סוף הטיול כבר נבקר בשש מדינות.|fun
+By the deadline, we'll {have tested} every feature.|עד המועד האחרון כבר נבדוק כל תכונה.|tech
+The company will {have doubled} its staff by 2030.|עד 2030 החברה כבר תכפיל את מספר העובדים.|work
+By the time they respond, we'll {have lost} the client.|עד שהם יגיבו, כבר נאבד את הלקוח.|work
+The negotiations will {have ended} before you return.|המשא ומתן כבר יסתיים לפני שתחזור.|work
+By graduation, they'll {have completed} three internships.|עד סיום הלימודים הם כבר ישלימו שלוש התמחויות.|learn
+I'm sure she'll {have considered} all the risks.|אני בטוח שהיא כבר שקלה את כל הסיכונים.|work
+By then, technology will {have changed} the way we teach.|עד אז הטכנולוגיה כבר תשנה את הדרך שבה אנחנו מלמדים.|learn
+We'll {have reached} a decision by the end of the quarter.|עד סוף הרבעון כבר נגיע להחלטה.|work`)
  }
  ],
  traps: FQ_ASK("trap", {fcn: `
מחר בשעה הזאת אהיה במטוס.|This time tomorrow I'll be flying.|This time tomorrow I'll be fly.|This time tomorrow I'll flying.|רגע בעתיד, ואתה באמצע הטיסה: will be ואז ing. be fly חסר ing אחרי be. I'll flying חסר את be, ובלעדיה ה־ing לא מחוברת לשום דבר.
אל תתקשר בשמונה. נהיה באמצע האוכל.|Don't call at eight. We'll be eating.|Don't call at eight. We'll being eat.|Don't call at eight. We will to eat.|״נהיה באמצע״ הוא will be, וה־ing באה על הפועל: eating. being eat מחליף ביניהם. אחרי will אף פעם לא באה to, וגם חסרה שם התמונה של האמצע.
אתה צריך את החדר הערב? (בנימוס)|Will you be using the room tonight?|Will you using the room tonight?|Do you will be using the room tonight?|בשאלה רק will קופצת להתחלה, ו־be נשארת לפני using. בלי be המשפט שבור. do ו־will הן שתיהן מילים קטנות, ואף פעם לא באות יחד.
היא עדיין תעבוד כשנגיע.|She'll still be working when we arrive.|She'll still be working when we will arrive.|She'll still working when we arrive.|אחרי when הפועל נשאר בהווה, גם כשמדברים על העתיד: when we arrive. will באה רק בצד השני של המשפט. ובלי be ה־ing לא מחוברת ל־will.
לא אגיע לישיבה. (הודעה)|I won't be coming to the meeting.|I won't coming to the meeting.|I don't be coming to the meeting.|השלילה היא won't, ואחריה be וה־ing. won't coming חסר את be. don't שייכת להווה, והיא לא עומדת לפני be. בעתיד השלילה תמיד won't.`, fpf: `
עד יום שישי כבר אסיים.|I'll have finished by Friday.|I'll have finished until Friday.|I'll have finish by Friday.|״עד״ של מועד אחרון הוא by. until מתאימה לפעולה שנמשכת, כמו I'll work until Friday. אחרי have באה הצורה השלישית, finished, ולא הפועל שבמילון.
עד שתגיע, כבר נאכל.|By the time you arrive, we'll have eaten.|By the time you will arrive, we'll have eaten.|By the time you arrive, we'll have ate.|אחרי by the time הפועל נשאר בהווה: arrive. בעברית ״שתגיע״ הוא עתיד, ולכן will מתגנבת. הצורה השלישית של eat היא eaten, ו־ate היא עבר פשוט.
היא כבר תצא עד הצהריים.|She'll have left by noon.|She'll has left by noon.|She'll be left by noon.|אחרי will באה תמיד have, גם עם she, כי will לא משאירה מקום ל־s. be left פירושו שמישהו ישאיר אותה מאחור, וזה כבר סיפור אחר.
הוא בטח כבר הלך לישון.|He'll have gone to bed.|He'll have went to bed.|He'll had gone to bed.|will have מתאימה גם לניחוש בטוח על מה שכבר קרה. הצורה השלישית של go היא gone, ו־went היא עבר פשוט. אחרי will לא באה had, אלא תמיד have.
כבר תסיים עד אז?|Will you have finished by then?|Will you finished by then?|Will have you finished by then?|בשאלה רק will קופצת להתחלה, ומי שעושה בא מיד אחריה. have נשארת לפני finished. בלי have אין מה שיסמן ״כבר״, ו־finished נשארת בלי חיבור.`}),
  choose: FQ_ASK("choose", {fcn: `
At this time tomorrow, we'll be ___ over Greece.|flying|fly|flew|התשובה: flying. רגע בעתיד ופעולה באמצע, ולכן be ואז ing. fly היא הצורה שבמילון, ו־flew היא עבר פשוט. שתיהן לא באות אחרי be.
She won't ___ working next week. She's on vacation.|be|is|being|התשובה: be. אחרי won't הפועל כמו במילון. is שייכת להווה, ו־being לא באה אחרי will או won't.
___ you be needing a taxi, sir?|Will|Do|Are|התשובה: Will. שאלה מנומסת על תוכניות, כמו במלון. Do ו־Are לא יכולות לבוא עם be needing, כי be כבר תלויה ב־Will.
I'll be working when you ___ back.|get|will get|got|התשובה: get. אחרי when הפועל בהווה, גם כשמדברים על העתיד. will get הוא תרגום של ״שתחזור״, ו־got שייכת לעבר.
Don't worry about the noise. I ___ need to sleep.|won't|won't be|am not|התשובה: won't. need הוא מצב, ולכן הוא לא מקבל ing, ואין צורך ב־be. am not לא באה לפני פועל נקי.
I'll be ___ your office anyway, so I can bring it.|passing|pass|passed|התשובה: passing. ״אני ממילא עובר״: will be ואז ing. pass ו־passed לא באות אחרי be במשמעות הזאת.
What will you be ___ this time next year?|doing|do|done|התשובה: doing. השאלה על פעולה באמצע, ברגע בעתיד. do היא הצורה שבמילון, ו־done היא הצורה השלישית.`, fpf: `
By the end of the month, I'll have ___ the report.|written|wrote|write|התשובה: written. אחרי have באה הצורה השלישית. wrote היא עבר פשוט, ו־write היא הצורה שבמילון.
We'll have finished ___ six, so come at seven.|by|until|to|התשובה: by. זה מועד אחרון. until מתאימה לפעולה שנמשכת עד הרגע, ו־to לא באה אחרי finished כשמדברים על שעה.
By the time the guests ___, I'll have cleaned the house.|arrive|will arrive|arrived|התשובה: arrive. אחרי by the time הפועל בהווה. will arrive הוא תרגום של ״שיגיעו״, ו־arrived שייכת לסיפור בעבר.
He'll ___ left by now. It's almost midnight.|have|has|had|התשובה: have. אחרי will באה תמיד have, עם כל אדם. has ו־had לא יכולות לבוא אחרי will, כי היא דורשת פועל נקי.
Will they ___ decided by Monday?|have|having|had|התשובה: have. ״כבר יחליטו״: will have ואז הצורה השלישית. אחרי will הפועל כמו במילון, ולכן לא having ולא had.
I ___ have finished by five. I need more time.|won't|don't|haven't|התשובה: won't. I need more time אומר שלא אסיים. don't ו־haven't שייכות להווה, ולא באות לפני have finished.
In May, I'll have been ___ here for ten years.|working|work|worked|התשובה: working. הצורה הארוכה סופרת זמן: will have been ואז ing. work ו־worked לא באות אחרי been במשמעות הזאת.`}),
  meaning: FQ_ASK("meaning", {fcn: `
Will you be paying by card?|התשלום יהיה בכרטיס?|שילמת בכרטיס?|אתה חייב לשלם בכרטיס?|שאלה מנומסת של מוכר או פקיד קבלה. היא בודקת את התוכנית שלך, ולא מכריחה. ״שילמת״ הוא Did you pay.
I'll be seeing you.|להתראות|אני רואה אותך|אני אבוא לראות אותך מחר|פרידה ידידותית: ממילא עוד ניפגש. ״אני רואה אותך״ הוא I see you או I can see you, בלי will ובלי ing.
You'll be hearing from our lawyer.|עורך הדין שלנו ייצור איתך קשר|תשמע את עורך הדין שלנו ברדיו|שמעת מעורך הדין שלנו|hear from הוא לקבל הודעה ממישהו. המשפט נשמע כמו איום מנומס: זה כבר בדרך, ואין מה לעשות נגד זה.`, fpf: `
You'll have heard the news.|בטח כבר שמעת את החדשות|תשמע את החדשות מחר|היית צריך לשמוע את החדשות|ניחוש בטוח על מה שכבר קרה, ופתיחה נפוצה לשיחה. ״היית צריך לשמוע״ הוא You should have heard.
By then it'll have been too late.|עד אז כבר יהיה מאוחר מדי|אז היה מאוחר מדי|עד אז עוד לא יהיה מאוחר|will have been: ברגע ההוא, זה כבר יהיה מאחורינו. ״אז היה מאוחר״ הוא Then it was too late, בעבר.
I'll have had enough by Friday.|עד יום שישי כבר יימאס לי|עד יום שישי יהיה לי מספיק כסף|ביום שישי אכלתי מספיק|have had enough הוא ״נמאס״. had כאן היא הצורה השלישית של have. לפעמים זה מילולי, אבל בלי הקשר שומעים את הביטוי.`}),
  scene: {
    who: "Ms. Weber · a client in Berlin",
    intro: "גברת ובר מנסה לקבוע איתך שיחת וידאו לשבוע הבא. ענה לה לפי הרמזים, כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: will be ו־ing כשתהיה באמצע, ו־will have כשזה כבר יושלם.",
    q: [
      {e:"Can we talk on Tuesday at ten?", h:"הסבר שבעשר תהיה באמצע הדרכה.", m:"I'm afraid I'll be teaching a workshop at ten."},
      {e:"I see. What about twelve?", h:"אמור שעד שתים־עשרה כבר תסיים.", m:"Twelve is fine. I'll have finished by then."},
      {e:"Great. Will your manager be joining us?", h:"ענה שלא, היא תהיה בטיסה.", m:"No, she'll be flying to London."},
      {e:"And will the report be ready?", h:"הבטח שעד יום שני כבר תשלח אותו.", m:"Yes, I'll have sent it by Monday."},
      {e:"Perfect. How will I recognize your link?", h:"אמור שתחכה לה בשיחה בשתים־עשרה בדיוק.", m:"I'll email it, and I'll be waiting for you at twelve."},
      {e:"Wonderful. Until Tuesday, then.", h:"היפרד, ואמור שאתה מצפה לשיחה.", m:"I look forward to talking to you. Goodbye!"}
    ]
  }
});
