/* World 3, unit 5: asking others. want / ask / tell / need + object + to; let / make / help + object + base verb. */
window.UNITS.push({
  id: "u3e", world: 3, order: 7,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "לבקש מאחרים",
  story: "ליאור, קולגה מהצוות, יוצא מחר לחופשה ומעביר אליך את הלקוח שלו. צריך להבין מה הוא רוצה שתעשה, מה הבוסית ביקשה, ומה מותר ואסור. בסוף היחידה תגיד מה אתה רוצה שאחרים יעשו, ותמסור בקשות, בלי that ובלי to מיותר.",
  goals: [
    "להגיד מה אתה רוצה שמישהו אחר יעשה: I want you to call him.",
    "להציע: Do you want me to drive? Would you like me to help?",
    "למסור בקשות והוראות: She asked me to wait. He told me not to worry.",
    "להגיד מי מרשה ומי מכריח: My boss lets me work from home. They made us wait.",
    "להציע לעשות בעצמך: Let me help you. Let me know."
  ],
  coach: "World 3 (B1), unit 'Asking others': verb + object + to-infinitive with want, would like, need, ask, tell, remind, invite, advise, allow, expect (I want you to call him; She asked me to wait; He told me not to worry), object pronouns (me, him, her, us, them), negative not before to, offers with Do you want me to…? / Would you like me to…?; let / make + object + bare infinitive (My boss lets me work from home; They made us wait), make + object + adjective (It makes me happy), help + object + (to) infinitive, Let me…, Let me know, allow + object + to vs let without to. Typical Hebrew-speaker errors: 'I want that you come', 'She wants that I will wait', 'He said me to wait', 'He told me don't worry', 'I asked from him to help', 'Let me to help you', 'It made me to cry', 'They allow us park here', 'They made us waiting'.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "wantto",
    name: "רוצה שתעשה: want you to",
    tag: "I want you to… / Can you ask him to…? / She told me to…",
    goal: "להגיד מה אתה רוצה שמישהו אחר יעשה, ולמסור בקשות והוראות.",
    train: [["I","subj","מי"],["want","v","רוצה"],["you","rest","מי יעשה"],["to call","v","to + פועל"],["him","rest","השאר"]],
    hint: ["רוצה שמישהו אחר יעשה? want + מי + to + פועל (I want you to come). אין that","בנימוס: I'd like you to… / Would you like me to…?","בקשה או הוראה שמישהו נתן: ask / tell + מי + to + פועל (She told me to wait)","שלילה: not לפני to (He told me not to worry)"],
    dis: ["that","will","from","said"],
    chunks: [
      {e:"I want you to …", h:"אני רוצה שתעשה …"},
      {e:"Do you want me to …?", h:"אתה רוצה ש…?"},
      {e:"I'd like you to …", h:"הייתי רוצה ש… (מנומס)"},
      {e:"Would you like me to …?", h:"תרצה ש…? (הצעה)"},
      {e:"Can you ask him to …?", h:"תוכל לבקש ממנו ל…?"},
      {e:"She told me to …", h:"היא אמרה לי ל…"},
      {e:"He told me not to …", h:"הוא אמר לי לא ל…"},
      {e:"I need you to …", h:"אני צריך שתעשה …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "כשאני רוצה לעשות משהו בעצמי, אומרים I want to call. כשאני רוצה שמישהו אחר יעשה, מכניסים אותו באמצע: I want you to call him (אני רוצה שתתקשר אליו). My boss wants me to finish by Friday (הבוס רוצה שאסיים עד יום שישי)."
      ]},
      {h:"איך בונים את זה", p:[
        "§want + מי + to + פועל בבסיס",
        "§ask / tell + מי + to + פועל בבסיס",
        "§need / would like / expect + מי + to + פועל בבסיס",
        "המילה שבאמצע היא מי שאמור לעשות: me (אני), you (אתה), him (הוא), her (היא), us (אנחנו), them (הם), או שם: I asked Dana to help. לא אומרים I want he to come, אלא I want him to come."
      ]},
      {h:"בלי that", p:[
        "בעברית יש ״ש״: ״אני רוצה שתבוא״. לכן הראש מחפש תרגום ל״ש״, ויוצא I want that you come. אחרי want לא בא that.",
        "במקום ״ש״ באים מי ו־to: I want you to come. הפועל שאחרי to נשאר כמו במילון, גם אם הדבר יקרה מחר."
      ]},
      {h:"ask או tell", p:[
        "ask הוא ״לבקש״. השני יכול לסרב: She asked me to wait (היא ביקשה שאחכה).",
        "tell הוא ״להגיד ל…״, במובן של הוראה: She told me to wait (היא אמרה לי לחכות). זה חזק יותר מבקשה.",
        "עוד פעלים שנבנים בדיוק כך: remind (להזכיר), invite (להזמין), advise (לייעץ), allow (להרשות), expect (לצפות). למשל: Remind me to call Dana (תזכיר לי להתקשר לדנה)."
      ]},
      {h:"שלילה", p:[
        "כשהבקשה היא לא לעשות משהו, not בא ממש לפני to: He told me not to worry (הוא אמר לי לא לדאוג). I asked them not to call after ten (ביקשתי שלא יתקשרו אחרי עשר).",
        "He told me don't worry שגוי, כי אחרי told me ממשיכים עם to ולא עם פקודה. don't מתאים רק כשמצטטים את המילים עצמן: He said, ״Don't worry״."
      ]},
      {h:"הצעה: שאני אעשה?", p:[
        "ככה גם מציעים עזרה: Do you want me to drive? (אתה רוצה שאני אנהג?)",
        "אותה הצעה, מנומסת יותר: Would you like me to send you the link? (תרצה שאשלח לך את הקישור?)"
      ]},
      {h:"say או tell", p:[
        "אחרי say לא בא מיד האדם שאליו דיברו. לכן He said me שגוי. אומרים He said he was busy (הוא אמר שהוא עסוק).",
        "אחרי tell האדם חייב לבוא, ובלי to לפניו: He told me he was busy. לא He told to me."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "לא כל ״ש״ נעלמת. אחרי think, know, hope ו־say אפשר לומר that, ואפשר גם לוותר עליה: I think that you're right, או I think you're right. רק אחרי want, ask ו־tell (במובן של לבקש ולהורות) בונים עם to.",
        "בעברית אומרים ״ביקשתי ממנו״, ולכן יוצא I asked from him. באנגלית האדם בא מיד אחרי ask, בלי מילה באמצע: I asked him to help."
      ]}
    ],
    bridges: [
      {h:"אני רוצה שתתקשר אליו", e:"I want you to call him.", n:"באנגלית אין ״אני רוצה ש…״. אומרים ״אני רוצה אותך להתקשר״: want + you + to call."},
      {h:"אתה רוצה שאני אנהג?", e:"Do you want me to drive?", n:"me ולא I, כי הוא בא אחרי הפועל want. כך מציעים לעשות משהו במקום מישהו."},
      {h:"היא ביקשה ממני לחכות", e:"She asked me to wait.", n:"״ביקשה ממני״ הוא asked me, בלי from. אחריו to ופועל: to wait."},
      {h:"הוא אמר לי לא לדאוג", e:"He told me not to worry.", n:"״לא לדאוג״ הוא not to worry. ה־not בא לפני to, כמו בעברית."},
      {h:"הייתי רוצה שתבדוק את זה", e:"I'd like you to check this.", n:"״הייתי רוצה״ הוא I'd like, מנומס יותר מ־I want, ומתאים לעבודה."},
      {h:"אני צריך שתעזור לי", e:"I need you to help me.", n:"אותו מבנה כמו want: need + you + to help. לא I need that you."}
    ],
    pairs: [
      {a:["I want to call him.","אני רוצה להתקשר אליו (אני)."], b:["I want you to call him.","אני רוצה שאתה תתקשר אליו."], w:"בדוק אם יש מילה בין want ל־to. I want to call him: אין, ולכן אני אתקשר. I want you to call him: יש you, ולכן אתה תתקשר. בעברית אומרים ״אני רוצה שתתקשר״, אבל want that you שגוי."},
      {a:["She asked me to wait.","היא ביקשה ממני לחכות."], b:["She told me to wait.","היא אמרה לי לחכות (הוראה)."], w:"ask היא בקשה, ואני יכול לסרב. tell היא הוראה: אמרו לי מה לעשות. המבנה זהה, מי ואחריו to ופועל, ורק הפועל הראשון משנה את היחסים. ״הבוס אמר לי לחכות״ הוא told, ולא said."},
      {a:["He told me to call.","הוא אמר לי להתקשר."], b:["He told me not to call.","הוא אמר לי לא להתקשר."], w:"מילה אחת, not, הופכת את המשמעות: בראשון ביקשו ממני להתקשר, ובשני ביקשו שלא אתקשר. המקום שלה קבוע, מיד לפני to. He told me to not call נשמע בדיבור, אבל בכתיבה ובמבחנים הסדר הוא not to call."},
      {a:["Do you want me to help?","אתה רוצה שאעזור?"], b:["Would you like me to help?","תרצה שאעזור? (מנומס יותר)"], w:"שתיהן הצעה לעזור. Would you like מתאים לאורח, ללקוח או למנהל. Do you want מתאים לחברים."}
    ],
    examples: [
      {e:"I want you to call him.", h:"אני רוצה שתתקשר אליו.", c:"work"},
      {e:"Do you want me to drive?", h:"אתה רוצה שאני אנהג?", c:"travel"},
      {e:"She asked me to wait.", h:"היא ביקשה ממני לחכות.", c:"daily"},
      {e:"He told me not to worry.", h:"הוא אמר לי לא לדאוג.", c:"feel"},
      {e:"I'd like you to check this report.", h:"הייתי רוצה שתבדוק את הדוח הזה.", c:"work"},
      {e:"I need you to help me with something.", h:"אני צריך שתעזור לי במשהו.", c:"home"},
      {e:"Would you like me to send you the link?", h:"תרצה שאשלח לך את הקישור?", c:"tech"},
      {e:"My boss wants me to finish by Friday.", h:"הבוס שלי רוצה שאסיים עד יום שישי.", c:"work"},
      {e:"Can you ask her to call me back?", h:"תוכל לבקש ממנה לחזור אליי?", c:"work"},
      {e:"The doctor told me to rest.", h:"הרופא אמר לי לנוח.", c:"feel"},
      {e:"My mom wants us to come for dinner.", h:"אימא שלי רוצה שנבוא לארוחת ערב.", c:"home"},
      {e:"I asked them not to make noise.", h:"ביקשתי מהם לא לעשות רעש.", c:"home"},
      {e:"Do you want me to pick you up?", h:"אתה רוצה שאאסוף אותך?", c:"friends"},
      {e:"The teacher told us to read chapter five.", h:"המורה אמרה לנו לקרוא את פרק חמש.", c:"learn"},
      {e:"They invited us to stay for the weekend.", h:"הם הזמינו אותנו להישאר לסוף השבוע.", c:"friends"},
      {e:"I don't want you to get hurt.", h:"אני לא רוצה שתיפגע.", c:"feel"},
      {e:"He reminded me to buy milk.", h:"הוא הזכיר לי לקנות חלב.", c:"food"},
      {e:"What do you want me to do?", h:"מה אתה רוצה שאעשה?", c:"work"},
      {e:"She wants me to learn Python.", h:"היא רוצה שאלמד פייתון.", c:"learn"},
      {e:"Tell him to wait outside.", h:"תגיד לו לחכות בחוץ.", c:"daily"},
      {e:"The app asked me to update my password.", h:"האפליקציה ביקשה ממני לעדכן סיסמה.", c:"tech"},
      {e:"I'd like you to meet my wife.", h:"הייתי רוצה שתכיר את אשתי.", c:"friends"},
      {e:"We need everyone to be on time.", h:"אנחנו צריכים שכולם יגיעו בזמן.", c:"work"},
      {e:"Can you remind me to call the bank?", h:"תוכל להזכיר לי להתקשר לבנק?", c:"daily"},
      {e:"My friend advised me to take the job.", h:"חבר שלי יעץ לי לקחת את העבודה.", c:"work"},
      {e:"They don't allow us to use phones here.", h:"לא מרשים לנו להשתמש בטלפונים פה.", c:"learn"},
      {e:"Would you like me to book a table?", h:"תרצה שאזמין שולחן?", c:"food"},
      {e:"The guide told us not to touch anything.", h:"המדריך אמר לנו לא לגעת בשום דבר.", c:"travel"},
      {e:"I expect you to be honest.", h:"אני מצפה שתהיה ישר איתי.", c:"feel"},
      {e:"She asked the waiter to bring the bill.", h:"היא ביקשה מהמלצר להביא את החשבון.", c:"food"},
      {e:"Do you want me to explain again?", h:"אתה רוצה שאסביר שוב?", c:"learn"},
      {e:"The hotel asked us to leave by eleven.", h:"המלון ביקש מאיתנו לצאת עד אחת־עשרה.", c:"travel"}
    ]
  },
  {
    id: "letmake",
    name: "מרשה, גורם, עוזר: let, make, help",
    tag: "Let me… / They made me wait. / Can you help me carry this?",
    goal: "להגיד מי מרשה, מי גורם או מכריח, ומי עוזר למישהו לעשות משהו.",
    train: [["Let","v","תן, הרשה"],["me","rest","מי יעשה"],["help","v","פועל בבסיס"],["you","rest","השאר"]],
    hint: ["מרשה? let + מי + פועל בבסיס, בלי to (My boss lets me work from home)","גורם, מכריח? make + מי + פועל בבסיס, בלי to (It makes me laugh)","עוזר? help + מי + פועל בבסיס (to אפשרי, לא חובה)","מציעים לעשות בעצמך? Let me + פועל (תן לי, אני אעשה)"],
    dis: ["to","for","that","will"],
    chunks: [
      {e:"Let me …", h:"תן לי …, אני אעשה …"},
      {e:"Let me know.", h:"תעדכן אותי."},
      {e:"Let me think.", h:"תן לי לחשוב."},
      {e:"It makes me …", h:"זה גורם לי … / זה עושה לי …"},
      {e:"They made me …", h:"הכריחו אותי …"},
      {e:"Can you help me …?", h:"תוכל לעזור לי …?"},
      {e:"My parents let me …", h:"ההורים שלי מרשים לי …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "שלושה פעלים קצרים ושימושיים מאוד. let הוא לתת או להרשות. make הוא לגרום או להכריח. help הוא לעזור.",
        "בשלושתם הסדר אותו דבר: הפועל, אחריו האדם, ואחריו מה שהוא עושה. Let me help (תן לי לעזור). It made me laugh (זה הצחיק אותי). Help me carry this (עזור לי לסחוב את זה)."
      ]},
      {h:"איך בונים את זה", p:[
        "§let + מי + פועל בבסיס",
        "§make + מי + פועל בבסיס",
        "§help + מי + (to) + פועל בבסיס",
        "אחרי let ו־make הפועל השני בא בלי to: Let me help, ולא Let me to help. אחרי help אפשר לומר עם to ובלי to, ובלי to נפוץ יותר."
      ]},
      {h:"let", p:[
        "שלושה שימושים ששומעים כל יום: My boss lets me work from home (הבוס מרשה לי לעבוד מהבית). Let me help you (תן לי לעזור לך). Let me know (תעדכן אותי).",
        "let הוא גם הווה וגם עבר, בלי שינוי: Yesterday he let me leave early (אתמול הוא הרשה לי לצאת מוקדם)."
      ]},
      {h:"make", p:[
        "make במובן ״לגרום״: This movie makes me cry (הסרט הזה גורם לי לבכות). אחריו יכול לבוא גם תיאור במקום פועל: This song makes me happy (השיר הזה משמח אותי).",
        "make במובן ״להכריח״: They made me wait an hour (הם הכריחו אותי לחכות שעה). made הוא העבר של make, והפועל שאחריו נשאר כמו במילון: wait."
      ]},
      {h:"help", p:[
        "Can you help me carry this? ו־Can you help me to carry this? נכונים שניהם, ואין ביניהם הבדל במשמעות.",
        "גם דבר יכול לעזור, לא רק אדם: This app helps me learn new words (האפליקציה הזאת עוזרת לי ללמוד מילים חדשות)."
      ]},
      {h:"allow: להרשות, עם to", p:[
        "allow הוא ״להרשות״, כמו let, אבל רשמי יותר, ואיתו חייבים to: They don't allow us to park here (לא מרשים לנו לחנות פה).",
        "את אותו דבר אפשר לומר בשתי דרכים: They don't let us park here, בלי to, או They don't allow us to park here, עם to."
      ]},
      {h:"Let me או Let's", p:[
        "Let me הוא ״תן לי״: אני אעשה את זה. Let me pay (תן לי לשלם, אני משלם).",
        "Let's הוא ״בוא נ…״: נעשה את זה ביחד. Let's go (בוא נלך). זה הקיצור של Let us, אבל בדיבור תמיד מקצרים."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית יש ל׳ לפני הפועל: ״תן לי לעזור״, ״זה גורם לי לצחוק״. ל׳ נראית כמו to, ולכן יוצא Let me to help ו־It makes me to laugh.",
        "״תן לי״ בעברית הוא גם ״תרשה לי״ וגם ״תמסור לי״. באנגלית אלה שני פעלים: Let me see (תן לי לראות), אבל Give me the phone (תן לי את הטלפון)."
      ]}
    ],
    bridges: [
      {h:"תן לי לעזור לך", e:"Let me help you.", n:"״תן לי״ הוא Let me. אחריו help בלי to, למרות ה־ל׳ של ״לעזור״."},
      {h:"תעדכן אותי", e:"Let me know.", n:"תרגום מילולי: ״תן לי לדעת״. כך מסיימים המון מיילים והודעות."},
      {h:"זה מצחיק אותי", e:"It makes me laugh.", n:"״מצחיק אותי״ הוא ״גורם לי לצחוק״: makes me laugh."},
      {h:"הכריחו אותנו לחכות שעה", e:"They made us wait an hour.", n:"״הכריחו״ הוא made. גם אחרי made הפועל נשאר כמו במילון, בלי to: wait."},
      {h:"תוכל לעזור לי לסחוב את זה?", e:"Can you help me carry this?", n:"אחרי help + me אפשר לשים carry, וגם to carry. שתיהן נכונות, והראשונה נפוצה יותר."},
      {h:"הבוס שלי מרשה לי לעבוד מהבית", e:"My boss lets me work from home.", n:"My boss הוא אחד, ולכן lets עם s. work נשאר בלי to."}
    ],
    pairs: [
      {a:["My parents let me go.","ההורים שלי הרשו לי ללכת."], b:["My parents made me go.","ההורים שלי הכריחו אותי ללכת."], w:"let: רציתי, והם הרשו. made: לא רציתי, והם הכריחו. המשפט נראה אותו דבר, והסיפור הפוך."},
      {a:["Let me help.","תן לי לעזור (אני)."], b:["Let's help.","בוא נעזור (ביחד)."], w:"Let me: אני עושה, ומציע את עצמי. Let's הוא קיצור של Let us: אנחנו עושים ביחד, כמו ״בוא נ…״. בשני המקרים הפועל שאחריו בא בלי to. Let's to help היא טעות נפוצה של ישראלים."},
      {same:1, a:["They let us park here.","הם מרשים לנו לחנות פה."], b:["They allow us to park here.","מותר לנו לחנות פה (רשמי)."], w:"אותה משמעות, אבל allow נשמע רשמי, ואחריו חייב לבוא to. אחרי let אף פעם לא."},
      {a:["It makes me happy.","זה משמח אותי."], b:["It makes me laugh.","זה מצחיק אותי."], w:"אחרי make me יכול לבוא תיאור (happy) או פועל כמו במילון (laugh). לא makes me to laugh."}
    ],
    examples: [
      {e:"Let me help you.", h:"תן לי לעזור לך.", c:"friends"},
      {e:"Let me know if you need anything.", h:"תעדכן אותי אם אתה צריך משהו.", c:"work"},
      {e:"My boss lets me work from home.", h:"הבוס שלי מרשה לי לעבוד מהבית.", c:"work"},
      {e:"This song makes me happy.", h:"השיר הזה משמח אותי.", c:"fun"},
      {e:"They made us wait an hour.", h:"הם הכריחו אותנו לחכות שעה.", c:"travel"},
      {e:"Can you help me carry this?", h:"תוכל לעזור לי לסחוב את זה?", c:"home"},
      {e:"Let me think about it.", h:"תן לי לחשוב על זה.", c:"work"},
      {e:"Don't make me laugh!", h:"אל תצחיק אותי!", c:"friends"},
      {e:"My parents didn't let me go to the party.", h:"ההורים שלי לא הרשו לי ללכת למסיבה.", c:"home"},
      {e:"The movie made me cry.", h:"הסרט גרם לי לבכות.", c:"fun"},
      {e:"Let me show you how it works.", h:"תן לי להראות לך איך זה עובד.", c:"tech"},
      {e:"She helped me write my CV.", h:"היא עזרה לי לכתוב קורות חיים.", c:"work"},
      {e:"The teacher made us rewrite the essay.", h:"המורה הכריחה אותנו לכתוב את החיבור מחדש.", c:"learn"},
      {e:"Let me pay for dinner.", h:"תן לי לשלם על ארוחת הערב.", c:"food"},
      {e:"Will they let you take photos?", h:"ירשו לך לצלם?", c:"travel"},
      {e:"Spicy food makes me sweat.", h:"אוכל חריף גורם לי להזיע.", c:"food"},
      {e:"Could you help me find the station?", h:"תוכל לעזור לי למצוא את התחנה?", c:"travel"},
      {e:"Let me check my calendar.", h:"תן לי לבדוק ביומן.", c:"work"},
      {e:"What made you choose this job?", h:"מה גרם לך לבחור בעבודה הזאת?", c:"work"},
      {e:"Our landlord doesn't let us have pets.", h:"בעל הדירה לא מרשה לנו חיות מחמד.", c:"home"},
      {e:"Coffee makes me feel awake.", h:"קפה גורם לי להרגיש ער.", c:"food"},
      {e:"Let me introduce myself.", h:"הרשו לי להציג את עצמי.", c:"work"},
      {e:"This app helps me learn new words.", h:"האפליקציה הזאת עוזרת לי ללמוד מילים חדשות.", c:"tech"},
      {e:"Don't let him drive tonight.", h:"אל תיתן לו לנהוג הלילה.", c:"daily"},
      {e:"The cold made my hands hurt.", h:"הקור גרם לידיים שלי לכאוב.", c:"daily"},
      {e:"Let me try again.", h:"תן לי לנסות שוב.", c:"tech"},
      {e:"My friend helped me move.", h:"חבר שלי עזר לי לעבור דירה.", c:"friends"},
      {e:"They let the kids play outside.", h:"הם נותנים לילדים לשחק בחוץ.", c:"home"},
      {e:"The noise makes it hard to sleep.", h:"בגלל הרעש קשה לישון.", c:"home"},
      {e:"Let me explain.", h:"תן לי להסביר.", c:"learn"},
      {e:"Exercise makes me feel better.", h:"ספורט גורם לי להרגיש טוב יותר.", c:"feel"},
      {e:"Please let me finish.", h:"בבקשה תן לי לסיים.", c:"feel"}
    ]
  }
  ],
  traps: [
    {t:"wantto", h:"אני רוצה שתבוא.", w:"I want that you come.", o:["I want you to come.","I want that you come.","I want you come."],
     y:"want לא מקבל that. כשרוצים שמישהו אחר יעשה: want + מי + to + פועל: I want you to come. בעברית ״אני רוצה ש…״ עם ש׳, ולכן מתפתים ל־that. בלי to (I want you come) המבנה חסר."},
    {t:"wantto", h:"היא רוצה שאני אחכה.", w:"She wants that I will wait.", o:["She wants me to wait.","She wants that I will wait.","She wants I wait."],
     y:"מי שיעשה בא בצורה של ״אותי, אותו״: me, him, her, us, them: She wants me to wait. that ו־will לא באים כאן. She wants I wait חסר to, ו־I צריך להפוך ל־me."},
    {t:"wantto", h:"הוא אמר לי לחכות.", w:"He said me to wait.", o:["He told me to wait.","He said me to wait.","He said to me wait."],
     y:"say לא בא עם מי ישירות אחריו, ולכן said me שגוי. להוראה אומרים tell: He told me to wait. אחרי told me בא to + פועל, ולכן He said to me wait חסר to."},
    {t:"wantto", h:"הוא אמר לי לא לדאוג.", w:"He told me don't worry.", o:["He told me not to worry.","He told me don't worry.","He told me to don't worry."],
     y:"בשלילה not בא לפני to: He told me not to worry. don't לא בא אחרי told me, וגם לא אחרי to. בציטוט ישיר אפשר: He said, ״Don't worry.״, אבל אז זה משפט אחר."},
    {t:"wantto", h:"אתה רוצה שאני אנהג?", w:"Do you want that I drive?", o:["Do you want me to drive?","Do you want that I drive?","Do you want I will drive?"],
     y:"הצעה: Do you want me to + פועל? me ולא I, ובלי that. Do you want I will drive מתרגם מילה במילה מעברית, ולכן נשמע זר לגמרי."},
    {t:"wantto", h:"ביקשתי ממנו לעזור.", w:"I asked from him to help.", o:["I asked him to help.","I asked from him to help.","I asked him help."],
     y:"ask בא ישר עם מי, בלי from: I asked him to help. בעברית ״ביקשתי ממנו״, ולכן מתפתים ל־from. ואחרי him צריך to + פועל: asked him help חסר to."},
    {t:"letmake", h:"תן לי לעזור לך.", w:"Let me to help you.", o:["Let me help you.","Let me to help you.","Let me helping you."],
     y:"אחרי let + מי בא פועל בבסיס, בלי to: Let me help you. בעברית ״לעזור״ עם ל׳, ולכן מתפתים להוסיף to. helping שגוי: אחרי let אין ing."},
    {t:"letmake", h:"הסרט הזה גרם לי לבכות.", w:"The movie made me to cry.", o:["The movie made me cry.","The movie made me to cry.","The movie made me crying."],
     y:"אחרי make + מי בא פועל בבסיס, בלי to: The movie made me cry. בעברית ״גרם לי לבכות״, ולכן נכנס to. crying שגוי כאן: אחרי make + מי לא בא ing."},
    {t:"letmake", h:"הבוס מרשה לי לעבוד מהבית.", w:"My boss lets me to work from home.", o:["My boss lets me work from home.","My boss lets me to work from home.","My boss lets that I work from home."],
     y:"let + מי + בסיס, בלי to: lets me work. let לא מקבל that. אם רוצים to, יש מילה אחרת: allow: My boss allows me to work from home."},
    {t:"letmake", h:"מותר לנו לחנות פה.", w:"They allow us park here.", o:["They allow us to park here.","They allow us park here.","They let us to park here."],
     y:"allow (להרשות, רשמי) חייב to אחריו: allow us to park. בלי to (allow us park) המשפט חסר. let הוא ההפך: אף פעם בלי to מיותר, let us park. לכל אחד הכלל שלו, ולכן גם let us to park שגוי."},
    {t:"letmake", h:"הכריחו אותנו לחכות.", w:"They made us waiting.", o:["They made us wait.","They made us waiting.","They made us to wait."],
     y:"make + מי + פועל בבסיס: They made us wait. בלי ing ובלי to. made הוא העבר של make, אבל הפועל שאחרי us נשאר בבסיס. גם בשאלה: Did they make you wait? לכן waiting שגוי: ה־ing לא בא אחרי make."},
    {t:"letmake", h:"זה משמח אותי.", w:"It makes me to happy.", o:["It makes me happy.","It makes me to happy.","It makes happy me."],
     y:"make + מי + תיאור: It makes me happy. to לא בא לפני תיאור. הסדר הוא make, אחריו מי, ואחריו התיאור, ולכן makes happy me שגוי."}
  ],
  choose: [
    {t:"wantto", s:"I want you ___ call him.", o:["to","that","will"], y:"התשובה: to. want + מי + to + פועל. that ו־will לא באים במבנה הזה, גם אם בעברית ״רוצה שתתקשר״."},
    {t:"wantto", s:"She wants ___ to wait.", o:["me","I","that I"], y:"התשובה: me. אחרי want בא מי שיעשה, בצורה של ״אותי, אותו״: me, him, her, us, them. I ו־that I לא מתאימים כאן."},
    {t:"wantto", s:"He ___ me to wait outside.", o:["told","said","say"], y:"התשובה: told. הוראה למישהו: tell + מי + to. said ו־say לא באים עם מי ישירות אחריהם (said me שגוי)."},
    {t:"wantto", s:"The doctor told me ___ to eat sugar.", o:["not","don't","no"], y:"התשובה: not. שלילה במבנה הזה: not לפני to. don't ו־no לא באים כאן. כך גם בבקשה: I asked them not to call."},
    {t:"wantto", s:"Do you want me ___ drive?", o:["to","that","for"], y:"התשובה: to. Do you want me to drive? (שאנהג?). that ו־for לא מתאימים, גם אם בעברית ״ש…״. me ולא I, כי זה מי שהפועל מכוון אליו."},
    {t:"wantto", s:"I asked ___ to help me.", o:["him","from him","he"], y:"התשובה: him. ask + מי, בלי from: I asked him. he צריך להפוך ל־him אחרי הפועל. בעברית ״ביקשתי ממנו״, ולכן מתפתים ל־from."},
    {t:"wantto", s:"I'd like you ___ meet my wife.", o:["to","that","will"], y:"התשובה: to. would like + מי + to + פועל, כמו want, רק מנומס יותר. that ו־will לא באים כאן. I'd like = I would like."},
    {t:"letmake", s:"Let me ___ you.", o:["help","to help","helping"], y:"התשובה: help. אחרי let + מי בא פועל בבסיס, בלי to ובלי ing. בעברית ״לעזור״ עם ל׳, ובאנגלית let me help. helping לא מתאים, כי אחרי let תמיד צורת המילון."},
    {t:"letmake", s:"This song makes me ___.", o:["happy","to happy","happily"], y:"התשובה: happy. make + מי + תיאור: makes me happy. to לא בא לפני תיאור, ו־happily (״בשמחה״) מתאר איך עושים משהו, לא איך מרגישים."},
    {t:"letmake", s:"They made us ___ an hour.", o:["wait","to wait","waiting"], y:"התשובה: wait. make + מי + בסיס, גם בעבר (made). בלי to ובלי ing. בעברית ״הכריחו אותנו לחכות״ עם ל׳, ובאנגלית בלי to. לכן waiting שגוי, וגם to wait."},
    {t:"letmake", s:"They don't allow us ___ park here.", o:["to","(בלי מילה)","for"], y:"התשובה: to. allow בא עם to: allow us to park. בלי to זה המבנה של let, ו־for לא מתאים. let us park ו־allow us to park אומרים אותו דבר."},
    {t:"letmake", s:"My parents didn't ___ me go to the party.", o:["let","allow","want"], y:"התשובה: let. didn't let me go: לא הרשו לי ללכת. allow צריך to (allow me to go), וגם want צריך to (want me to go). אחרי let הפועל בא מיד."},
    {t:"letmake", s:"Can you help me ___ this?", o:["carry","carrying","carried"], y:"התשובה: carry. help + מי + בסיס (או to + בסיס). carrying ו־carried לא מתאימים אחרי help me."},
    {t:"letmake", s:"___ me know if you need anything.", o:["Let","Make","Allow"], y:"התשובה: Let. Let me know = תעדכן אותי, ביטוי קבוע. Make me know ו־Allow me know לא קיימים. בסוף מיילים: Let me know if you have questions."}
  ],
  meaning: [
    {t:"wantto", e:"I want you to call him.", o:["אני רוצה שאתה תתקשר אליו","אני רוצה להתקשר אליו","אני רוצה שהוא יתקשר אליך"], y:"want + you + to: מי שצריך לעשות הוא you. ״אני רוצה להתקשר״ הוא I want to call him, בלי you."},
    {t:"wantto", e:"She told me not to worry.", o:["היא אמרה לי לא לדאוג","היא לא אמרה לי לדאוג","היא אמרה שהיא לא דואגת"], y:"told me not to: הוראה או עצה בשלילה. ״לא אמרה לי״ הוא She didn't tell me, ו״היא לא דואגת״ הוא She isn't worried."},
    {t:"wantto", e:"Would you like me to book a table?", o:["תרצה שאזמין שולחן?","תרצה להזמין שולחן?","הזמנת שולחן?"], y:"Would you like me to…: הצעה, ״שאני אעשה…״. ״תרצה להזמין?״ הוא Would you like to book a table?, בלי me. ״הזמנת שולחן?״ הוא Did you book a table?"},
    {t:"wantto", e:"He asked me to wait.", o:["הוא ביקש ממני לחכות","הוא שאל אותי אם אני מחכה","הוא חיכה לי"], y:"ask + מי + to: לבקש ממישהו לעשות. ״שאל אם אני מחכה״ הוא He asked me if I was waiting, ו״חיכה לי״ הוא He waited for me."},
    {t:"letmake", e:"My parents made me study.", o:["ההורים שלי הכריחו אותי ללמוד","ההורים שלי הרשו לי ללמוד","ההורים שלי למדו איתי"], y:"make + מי + בסיס: הכריחו, גרמו. ״הרשו לי״ הוא My parents let me study, ו״למדו איתי״ הוא studied with me."},
    {t:"letmake", e:"Let me know.", o:["תעדכן אותי","תן לי לדעת הכול עכשיו","אני יודע"], y:"Let me know: ביטוי קבוע, ״תעדכן אותי, תגיד לי״. ״אני יודע״ הוא I know. משתמשים בו המון בעבודה ובמיילים, בסוף בקשה. זה גם לא דחוף כמו ״עכשיו״: אפשר לענות מתי שנוח."},
    {t:"letmake", e:"It makes me laugh.", o:["זה מצחיק אותי","זה גורם לי לצחוק על מישהו","אני אצחק על זה מחר"], y:"make + me + פועל: זה גורם לי לעשות את זה, כלומר זה מצחיק אותי. אין כאן ״על מישהו״, ואין עתיד. ״אני אצחק על זה מחר״ הוא I'll laugh about it tomorrow."},
    {t:"letmake", e:"They let us stay late.", o:["הם הרשו לנו להישאר עד מאוחר","הם הכריחו אותנו להישאר עד מאוחר","הם נשארו איתנו עד מאוחר"], y:"let + מי + בסיס: הרשו. ״הכריחו״ הוא They made us stay late, ו״נשארו איתנו״ הוא They stayed with us."}
  ],
  scene: {
    who: "Lior · before his vacation",
    intro: "ליאור, קולגה, יוצא מחר לחופשה ומעביר אליך את הלקוח שלו. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: want + מי + to,\u200F ask או tell + מי + to,\u200F Let me + בסיס בלי to, ו־make + מי + בסיס.",
    q: [
      {e:"I'm leaving tomorrow. Can you take care of my client while I'm away?", h:"הסכם, ושאל מה הוא רוצה שתעשה.", m:"Sure. What do you want me to do?"},
      {e:"Just answer his emails. And the design team will send you a file.", h:"שאל אם לבקש מהם לשלוח אותו גם אליו.", m:"Should I ask them to send it to you too?"},
      {e:"No, I don't want them to send me anything. I'm on vacation!", h:"הצע להראות לו את התוכנית שלך לפני שהוא יוצא (Let me…).", m:"Of course. Let me show you my plan before you go."},
      {e:"Great. Oh, and the boss told me something about Friday.", h:"שאל מה הבוסית אמרה לו לעשות.", m:"What did she tell you to do?"},
      {e:"She wants us to finish the demo by Friday.", h:"אמור שזה קשה, כי הלקוח גרם לך לשנות הכול אתמול.", m:"That's hard. The client made me change everything yesterday."},
      {e:"I know. Anything else you need from me?", h:"בקש ממנו לעדכן אותך אם הוא שומע משהו.", m:"Just let me know if you hear anything."}
    ]
  }
});
