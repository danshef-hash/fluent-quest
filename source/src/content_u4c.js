/* World 4, unit 3: reporting what people said. Reported statements (said / told + clause, backshift, say vs tell, reporting verbs) and reported questions and requests (asked if / where + normal order, asked me to, indirect questions). */
window.UNITS.push({
  id: "u4c", world: 4, order: 4,
  chapter: "עולם 4 · מוביל פרויקטים",
  title: "לספר מה אמרו",
  story: "דיברת עם הלקוח בטלפון. ריטה, ראש הצוות, לא הייתה בשיחה ורוצה לדעת בדיוק מה הוא אמר, מה הוא שאל, ומה הוא ביקש. בסוף היחידה תמסור דברים של אחרים בלי לצטט, בלי לערבב בין say ל־tell, ובלי סדר של שאלה בתוך סיפור.",
  goals: [
    "למסור מה מישהו אמר: She said she was busy. He told me he would call.",
    "להזיז את הזמן אחורה כשצריך: will ← would, can ← could, paid ← had paid",
    "למסור שאלה: She asked if I was free. He asked where I lived.",
    "למסור בקשה: She asked me to wait. He told me not to touch it.",
    "לשאול בעקיפין ובנימוס: Do you know where the station is?"
  ],
  coach: "World 4 (B2), unit 'Reporting': reported statements with said (that) + clause and told + object + (that) + clause, say vs tell (no 'said me', no 'told that' without an object), backshift after a past reporting verb (am/is → was, will → would, can → could, present → past, past / present perfect → had + V3), keeping the tense when it is still true or after says, pronoun and time changes, other reporting verbs (mention, explain, promise to, agree to, admit, complain, warn); reported questions with asked if / whether + statement order and asked + wh-word + statement order (no do, no inversion), reported requests and orders (asked / told + object + (not) to + verb), indirect questions in the present (Do you know where…? Could you tell me how…? I wonder if…). Typical Hebrew-speaker errors (Hebrew uses one verb for say/tell and no word-order change): 'She said me', 'He said that he will call', 'She said she can't to come', 'They told to us', 'He says he was busy' for now, 'He asked where do I live', 'She asked am I free', 'Do you know where is the station?', 'She asked me that I wait', 'He told me don't touch it'.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "rep",
    name: "הוא אמר ש…: reported speech",
    tag: "She said (that) she was busy. / He told me he would call.",
    goal: "למסור מה מישהו אמר, בלי לצטט מילה במילה.",
    train: [["She","subj","מי"],["said","v2","אמרה"],["she was","rest","ש… (זמן אחורה)"],["busy","rest","השאר"]],
    hint: ["מוסרים מה מישהו אמר? said (that) + משפט. אפשר לוותר על that","אמר למישהו? told + מי + (that). say בלי מי, tell עם מי","אחרי said הזמן זז אחורה: is ← was · will ← would · can ← could · paid ← had paid","עדיין נכון עכשיו, או says בהווה? אפשר להשאיר את הזמן"],
    dis: ["me","to","says","will"],
    chunks: [
      {e:"He said (that) …", h:"הוא אמר ש…"},
      {e:"She told me (that) …", h:"היא אמרה לי ש…"},
      {e:"They said they would …", h:"הם אמרו שהם …"},
      {e:"He mentioned that …", h:"הוא הזכיר ש…"},
      {e:"She explained that …", h:"היא הסבירה ש…"},
      {e:"He promised to …", h:"הוא הבטיח ל…"},
      {e:"According to …", h:"לפי …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "כשמספרים לאדם שלישי מה מישהו אמר, לא חוזרים על המילים שלו בדיוק, אלא מוסרים את התוכן: ״היא אמרה שהיא עסוקה״.",
        "״I'm busy.״ ← She said she was busy. ״I'll call you.״ ← He told me he would call."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + said (that) + משפט",
        "§מי + told + מי + (that) + משפט",
        "that הוא ה״ש״ של ״אמרה ש…״. בדיבור משמיטים אותו הרבה, וזה נכון בשתי הדרכים: She said that she was busy, או She said she was busy."
      ]},
      {h:"say או tell", p:[
        "אחרי say בא מה שנאמר: She said she was tired (היא אמרה שהיא עייפה). לא אומרים למי.",
        "אחרי tell בא קודם למי, ורק אז מה נאמר: She told me she was tired (היא אמרה לי שהיא עייפה).",
        "בעברית ״אמר״ ו״אמר לי״ הם אותו פועל, ולכן מתבלבלים. He said me שגוי, כי אחרי say לא בא אדם. He told that he was busy שגוי, כי אחרי tell חסר למי."
      ]},
      {h:"הזמן זז אחורה", p:[
        "אם פותחים ב־said או ב־told, שהם עבר, גם הזמן בהמשך זז צעד אחד אחורה. אלה ההחלפות:",
        "am / is ← was · are ← were · will ← would · can ← could · works ← worked · worked / has worked ← had worked",
        "״We can't come.״ ← They said they couldn't come. ״I've already paid.״ ← He said he had already paid."
      ]},
      {h:"מתי לא חייבים להזיז", p:[
        "כשמה שנאמר עדיין נכון, אפשר להשאיר את ההווה: She said she lives in Haifa (היא עדיין גרה שם).",
        "כשפותחים ב־says, בהווה, לא מזיזים כלום: He says he's busy (הוא אומר שהוא עסוק).",
        "בדיבור מהיר לא כולם מזיזים את הזמן. אם אתה לא בטוח, הזז: אחרי said זה כמעט תמיד מתאים."
      ]},
      {h:"גם המילים מסביב זזות", p:[
        "I ← he / she · my ← his / her · here ← there · today ← that day · tomorrow ← the next day.",
        "מזיזים רק את מה שהשתנה מאז. אם הוא אמר ״מחר״ ומחר עוד לא הגיע, משאירים tomorrow: He said he'd call me tomorrow."
      ]},
      {h:"פעלים נוספים", p:[
        "יש פעלים מדויקים יותר מ־say, והם נבנים אותו דבר, עם that ומשפט: mention (להזכיר), explain (להסביר), admit (להודות), complain (להתלונן). למשל: He admitted that he was wrong (הוא הודה שהוא טעה).",
        "אחרי promise (להבטיח) ו־agree (להסכים) אפשר להמשיך ישר עם to: He promised to send it (הוא הבטיח לשלוח את זה). They agreed to help (הם הסכימו לעזור)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אומרים ״הוא אמר שהוא עסוק״ גם אם זה היה לפני שנה. לכן יוצא He said he is busy. זה מתאים רק אם הוא עדיין עסוק. כשמספרים על אתמול, טבעי יותר לומר He said he was busy.",
        "״לספר״ הוא גם tell: He told me a story (הוא סיפר לי סיפור). talk ו־speak לא מתאימים כאן, כי הם מתארים את השיחה ולא את מה שנאמר בה: We talked about work (דיברנו על העבודה)."
      ]}
    ],
    bridges: [
      {h:"היא אמרה שהיא עסוקה", e:"She said she was busy.", n:"היא אמרה: I'm busy. כשמספרים על זה אחר כך, I הופך ל־she, והזמן זז צעד אחורה: is הופך ל־was."},
      {h:"הוא אמר לי שהוא יתקשר", e:"He told me he would call.", n:"אחרי told חייבים לומר למי: told me. will זז אחורה ל־would."},
      {h:"הם אמרו שהם לא יכולים לבוא", e:"They said they couldn't come.", n:"can זז אחורה ל־couldn't. בעברית נשאר ״לא יכולים״, ולכן קל לשכוח להזיז."},
      {h:"הלקוח אמר שהוא כבר שילם", e:"The client said he had already paid.", n:"התשלום קרה לפני שהוא דיבר, ולכן צריך עוד צעד אחורה: had paid."},
      {h:"היא הסבירה שהשרת נפל", e:"She explained that the server was down.", n:"אחרי explained באה that. רוצים לומר למי? explained to me, עם to."},
      {h:"הוא הבטיח לשלוח את זה היום", e:"He promised to send it today.", n:"אחרי promised אפשר לומר ישר to ופועל, כשאותו אדם גם מבטיח וגם עושה."}
    ],
    pairs: [
      {a:["She said she was busy.","היא אמרה שהיא עסוקה."], b:["She told me she was busy.","היא אמרה לי שהיא עסוקה."], w:"say בלי לומר למי: She said. tell תמיד עם למי: She told me. לא said me, ולא told בלי אדם."},
      {a:["\"I'll call you.\"","״אני אתקשר אליך.״"], b:["He said he would call me.","הוא אמר שהוא יתקשר אליי."], w:"שלושה דברים זזים: הזמן (will ל־would), מי שמדבר (I ל־he), ומי שמקשיב (you ל־me)."},
      {a:["He says he's busy.","הוא אומר שהוא עסוק (עכשיו)."], b:["He said he was busy.","הוא אמר שהוא עסוק (אז)."], w:"says בהווה: מעבירים הודעה חיה, והזמן לא זז. said בעבר: מספרים מה נאמר אז, והזמן זז."},
      {a:["She said she lives in Haifa.","היא אמרה שהיא גרה בחיפה (ועדיין גרה)."], b:["She said she lived in Haifa.","היא אמרה שהיא גרה בחיפה (אז, אולי כבר לא)."], w:"אם זה עדיין נכון, מותר להשאיר lives. lived תמיד נכון דקדוקית, ומשאיר פתוח אם היא עדיין שם."}
    ],
    examples: [
      {e:"She said she was busy.", h:"היא אמרה שהיא עסוקה.", c:"work"},
      {e:"He told me he would call.", h:"הוא אמר לי שהוא יתקשר.", c:"friends"},
      {e:"They said they couldn't come.", h:"הם אמרו שהם לא יכולים לבוא.", c:"friends"},
      {e:"The client said he had already paid.", h:"הלקוח אמר שהוא כבר שילם.", c:"work"},
      {e:"She explained that the server was down.", h:"היא הסבירה שהשרת נפל.", c:"tech"},
      {e:"He promised to send it today.", h:"הוא הבטיח לשלוח את זה היום.", c:"work"},
      {e:"My boss said the meeting was cancelled.", h:"הבוס שלי אמר שהישיבה בוטלה.", c:"work"},
      {e:"She told us she was moving to Berlin.", h:"היא סיפרה לנו שהיא עוברת לברלין.", c:"friends"},
      {e:"He said he didn't like the food.", h:"הוא אמר שהוא לא אוהב את האוכל.", c:"food"},
      {e:"The doctor said I needed more rest.", h:"הרופא אמר שאני צריך יותר מנוחה.", c:"feel"},
      {e:"They told me the flight was delayed.", h:"הם אמרו לי שהטיסה מתעכבת.", c:"travel"},
      {e:"She said she'd be late.", h:"היא אמרה שהיא תאחר.", c:"daily"},
      {e:"He mentioned that he was looking for a new job.", h:"הוא הזכיר שהוא מחפש עבודה חדשה.", c:"work"},
      {e:"The teacher said we had to finish by Friday.", h:"המורה אמרה שאנחנו חייבים לסיים עד יום שישי.", c:"learn"},
      {e:"My son told me he had lost his phone.", h:"הבן שלי סיפר לי שהוא איבד את הטלפון.", c:"home"},
      {e:"She said she loved the gift.", h:"היא אמרה שהיא אוהבת את המתנה.", c:"friends"},
      {e:"He admitted that he had made a mistake.", h:"הוא הודה שהוא טעה.", c:"work"},
      {e:"They said the hotel was full.", h:"הם אמרו שהמלון מלא.", c:"travel"},
      {e:"She told me everything was fine.", h:"היא אמרה לי שהכול בסדר.", c:"feel"},
      {e:"The app said my password was wrong.", h:"האפליקציה אמרה שהסיסמה שלי שגויה.", c:"tech"},
      {e:"He said he'd been to Japan twice.", h:"הוא אמר שהוא היה ביפן פעמיים.", c:"travel"},
      {e:"My friend said the restaurant was amazing.", h:"חבר שלי אמר שהמסעדה מדהימה.", c:"food"},
      {e:"The weather forecast said it would rain.", h:"תחזית מזג האוויר אמרה שירד גשם.", c:"daily"},
      {e:"She says she can't come tomorrow.", h:"היא אומרת שהיא לא יכולה לבוא מחר.", c:"daily", n:"says בהווה, ולכן לא מחזירים את הזמן אחורה: can't נשאר can't. השינוי מגיע רק אחרי said."},
      {e:"He complained that the room was too cold.", h:"הוא התלונן שהחדר קר מדי.", c:"travel"},
      {e:"They agreed to help us.", h:"הם הסכימו לעזור לנו.", c:"work"},
      {e:"She said she lives near the office.", h:"היא אמרה שהיא גרה ליד המשרד.", c:"work", n:"היא עדיין גרה שם, ולכן אפשר להשאיר lives בהווה. גם lived נכון, והוא הבחירה הבטוחה."},
      {e:"Dana told me that you were looking for me.", h:"דנה אמרה לי שחיפשת אותי.", c:"work"},
      {e:"He said he was learning Spanish.", h:"הוא אמר שהוא לומד ספרדית.", c:"learn"},
      {e:"The manager said that prices would go up.", h:"המנהל אמר שהמחירים יעלו.", c:"work"},
      {e:"She warned me that the road was closed.", h:"היא הזהירה אותי שהכביש סגור.", c:"travel"},
      {e:"Our neighbor said the kids were too loud.", h:"השכן שלנו אמר שהילדים רועשים מדי.", c:"home"}
    ]
  },
  {
    id: "repq",
    name: "הוא שאל אם…: reported questions",
    tag: "She asked if I was free. / He asked where I lived. / She asked me to wait.",
    goal: "למסור שאלות ובקשות שמישהו שאל או ביקש, ולשאול בעקיפין ובנימוס.",
    train: [["He","subj","מי"],["asked","v2","שאל"],["where","q","מילת שאלה"],["I lived","rest","סדר רגיל"]],
    hint: ["שאלה של כן או לא? asked if (או whether) + משפט בסדר רגיל","שאלה עם מילת שאלה? asked + where / what / when + משפט בסדר רגיל, בלי do ובלי היפוך","בקשה או הוראה? asked / told + מי + to + פועל (בשלילה not to)","גם כאן הזמן זז אחורה: Are you…? ← if I was…"],
    dis: ["did","do","that","does"],
    chunks: [
      {e:"He asked if …", h:"הוא שאל אם …"},
      {e:"She asked me where …", h:"היא שאלה אותי איפה …"},
      {e:"They wanted to know …", h:"הם רצו לדעת …"},
      {e:"He asked me to …", h:"הוא ביקש ממני ל…"},
      {e:"She told me not to …", h:"היא אמרה לי לא ל…"},
      {e:"Do you know where …?", h:"אתה יודע איפה …?"},
      {e:"I wonder if …", h:"מעניין אם …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "מוסרים שאלה ששאלו: ״Are you free?״ ← She asked if I was free. ״Where do you live?״ ← He asked where I lived.","בעברית עושים את זה בלי לחשוב: ״היא שאלה אם אני פנוי״. באנגלית משתנים שני דברים: שאלה של כן או לא מקבלת if, והזמן זז צעד אחד אחורה (are הופך ל־was). סימן השאלה נעלם, כי עכשיו זה סיפור ולא שאלה."
      ]},
      {h:"איך בונים את זה", p:[
        "§asked + if / whether + משפט (שאלת כן או לא)",
        "§asked + where / what / when… + משפט",
        "§asked / told + מי + to + פועל (בקשה)",
        "אחרי if, או אחרי מילת השאלה, הסדר הוא כמו במשפט רגיל: קודם מי, ואחריו מה הוא עושה. למשל: where + I + lived."
      ]},
      {h:"בלי do ובלי היפוך", p:[
        "״הוא שאל איפה אני גר״ הוא He asked where I lived. לא He asked where did I live.",
        "גם עם be שום דבר לא קופץ: She asked what time it was (היא שאלה מה השעה). לא what time was it.",
        "זו הטעות הנפוצה ביותר ביחידה. הסיבה: אתה כבר לא שואל, אלא מספר על שאלה. המשפט שלך הוא סיפור, ולכן הסדר שלו רגיל, ובסופו נקודה ולא סימן שאלה."
      ]},
      {h:"if ו־whether", p:[
        "בשאלה של כן או לא אין מילת שאלה, ולכן שמים if, ״אם״: She asked if I was free (היא שאלה אם אני פנוי).",
        "whether הוא ״האם״, קצת יותר רשמי. הוא מתאים במיוחד עם or not: She asked whether or not we had finished (היא שאלה האם סיימנו או לא)."
      ]},
      {h:"בקשות והוראות", p:[
        "״Please wait.״ ← She asked me to wait.",
        "״Don't touch it.״ ← He told me not to touch it.","בעברית אומרים ״היא ביקשה שאחכה״, עם ״ש״. באנגלית אין כאן that: אומרים ממי ביקשו (me), ואחריו to ופועל בבסיס. בשלילה not בא לפני to. ask היא בקשה, ו־tell היא הוראה."
      ]},
      {h:"שאלות עקיפות: מנומס בהווה", p:[
        "אותו סדר מתאים לשאלה מנומסת, שעוטפים במשפט אחר: Do you know where the station is? (אתה יודע איפה התחנה?) Could you tell me what time it starts? (תוכל לומר לי באיזו שעה זה מתחיל?) I wonder if she's coming (מעניין אם היא באה).",
        "רק החלק הראשון הוא שאלה (Do you know). החלק השני בסדר רגיל: where the station is, ולא where is the station."
      ]},
      {h:"הזמן זז אחורה", p:[
        "״Can you help?״ ← He asked if I could help.",
        "״Did you finish?״ ← She asked if I had finished.","הצעד אחורה תמיד אותו דבר: can הופך ל־could, will ל־would, do ל־did, ו־did ל־had ואחריו הצורה השלישית. אם הדבר עדיין נכון היום, מותר גם להשאיר את ההווה: He asked where I live."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית הסדר לא משתנה: ״איפה אתה גר?״ ו״הוא שאל איפה אני גר״. לכן אנחנו לא רגילים לשים לב שמשהו צריך להשתנות.",
        "עם who או what שהן מי שעושה, הסדר לא משתנה בכלל, כי גם בשאלה המקורית לא היה do: ״Who called?״ ← She asked who had called. רק הזמן זז."
      ]}
    ],
    bridges: [
      {h:"היא שאלה אם אני פנוי", e:"She asked if I was free.", n:"השאלה המקורית: Are you free? כשמספרים עליה, הסדר חוזר להיות רגיל: if I was free."},
      {h:"הוא שאל איפה אני גר", e:"He asked where I lived.", n:"בתוך משפט זו כבר לא שאלה, ולכן אין did: where I lived, ולא where did I live."},
      {h:"הם רצו לדעת כמה זה עולה", e:"They wanted to know how much it cost.", n:"״רצו לדעת״ מציג שאלה, ואחריו סדר רגיל: how much it cost."},
      {h:"היא ביקשה ממני לחכות", e:"She asked me to wait.", n:"כאן היא לא שאלה, אלא ביקשה. לכן asked me to, ולא asked if."},
      {h:"אתה יודע איפה התחנה?", e:"Do you know where the station is?", n:"Do you know כבר שואל, ולכן החלק השני בסדר רגיל: the station is, ולא is the station."},
      {h:"תוכל להגיד לי מתי זה מתחיל?", e:"Could you tell me when it starts?", n:"ה־does נעלם, וה־s חוזרת לפועל: when it starts."}
    ],
    pairs: [
      {a:["Where does he live?","איפה הוא גר? (שאלה ישירה)"], b:["Do you know where he lives?","אתה יודע איפה הוא גר? (עקיפה)"], w:"הישירה מהירה ומתאימה לחברים. העקיפה מנומסת, ומתאימה לזרים ברחוב. בעקיפה does נעלם ו־lives מקבל בחזרה את ה־s."},
      {a:["She asked if I was free.","היא שאלה אם אני פנוי."], b:["She asked me to be free.","היא ביקשה שאהיה פנוי."], w:"asked if: היא רצתה תשובה. asked me to: היא רצתה שאעשה משהו. בעברית ״שאלה״ ו״ביקשה״ הן שתי מילים, ובאנגלית אחת."},
      {a:["\"What time is it?\"","״מה השעה?״"], b:["He asked what time it was.","הוא שאל מה השעה."], w:"כשמוסרים שאלה קורים שני דברים. הסדר חוזר לרגיל: is it הופך ל־it was, בלי קפיצה. והזמן זז צעד אחד אחורה: is הופך ל־was. בסוף באה נקודה ולא סימן שאלה, כי אתה כבר מספר, ולא שואל."},
      {a:["He told me to wait.","הוא אמר לי לחכות."], b:["He told me not to wait.","הוא אמר לי לא לחכות."], w:"פקודה שמספרים עליה היא to ופועל. כדי לשלול מוסיפים not לפני to, ולא don't."}
    ],
    examples: [
      {e:"She asked if I was free.", h:"היא שאלה אם אני פנוי.", c:"work"},
      {e:"He asked where I lived.", h:"הוא שאל איפה אני גר.", c:"friends"},
      {e:"They wanted to know how much it cost.", h:"הם רצו לדעת כמה זה עולה.", c:"fun"},
      {e:"She asked me to wait.", h:"היא ביקשה ממני לחכות.", c:"daily"},
      {e:"Do you know where the station is?", h:"אתה יודע איפה התחנה?", c:"travel"},
      {e:"Could you tell me when it starts?", h:"תוכל להגיד לי מתי זה מתחיל?", c:"fun"},
      {e:"He asked me what I did for a living.", h:"הוא שאל אותי במה אני עובד.", c:"work"},
      {e:"The officer asked where I was going.", h:"השוטר שאל לאן אני נוסע.", c:"travel"},
      {e:"She asked whether we had any questions.", h:"היא שאלה אם יש לנו שאלות.", c:"learn"},
      {e:"I wonder if she's coming.", h:"מעניין אם היא באה.", c:"friends"},
      {e:"He told me not to touch it.", h:"הוא אמר לי לא לגעת בזה.", c:"home"},
      {e:"My mom asked if I had eaten.", h:"אימא שלי שאלה אם אכלתי.", c:"food"},
      {e:"The client asked when the project would be ready.", h:"הלקוח שאל מתי הפרויקט יהיה מוכן.", c:"work"},
      {e:"Do you know what time it is?", h:"אתה יודע מה השעה?", c:"daily"},
      {e:"She asked me how long I had lived here.", h:"היא שאלה אותי כמה זמן אני גר פה.", c:"home"},
      {e:"Can you tell me where the bathroom is?", h:"תוכל להגיד לי איפה השירותים?", c:"travel"},
      {e:"He asked if he could join us.", h:"הוא שאל אם הוא יכול להצטרף אלינו.", c:"friends"},
      {e:"I asked her why she was upset.", h:"שאלתי אותה למה היא כועסת.", c:"feel"},
      {e:"They asked us to turn off our phones.", h:"הם ביקשו מאיתנו לכבות את הטלפונים.", c:"fun"},
      {e:"She wanted to know who had sent the email.", h:"היא רצתה לדעת מי שלח את המייל.", c:"tech"},
      {e:"Do you remember what he said?", h:"אתה זוכר מה הוא אמר?", c:"friends"},
      {e:"The waiter asked what we wanted to drink.", h:"המלצר שאל מה אנחנו רוצים לשתות.", c:"food"},
      {e:"I'm not sure what you mean.", h:"אני לא בטוח למה אתה מתכוון.", c:"learn"},
      {e:"He asked me to call him back.", h:"הוא ביקש ממני לחזור אליו.", c:"work"},
      {e:"She asked if the app was free.", h:"היא שאלה אם האפליקציה בחינם.", c:"tech"},
      {e:"I don't know where I left my keys.", h:"אני לא יודע איפה השארתי את המפתחות.", c:"home"},
      {e:"The teacher asked who knew the answer.", h:"המורה שאלה מי יודע את התשובה.", c:"learn"},
      {e:"My boss asked me to send the report.", h:"הבוס שלי ביקש ממני לשלוח את הדוח.", c:"work"},
      {e:"He asked whether I wanted to come.", h:"הוא שאל אם אני רוצה לבוא.", c:"friends"},
      {e:"Could you tell me how this works?", h:"תוכל להגיד לי איך זה עובד?", c:"tech"},
      {e:"She asked what time the store opened.", h:"היא שאלה מתי החנות נפתחת.", c:"fun"},
      {e:"They told us to wait in the lobby.", h:"הם אמרו לנו לחכות בלובי.", c:"travel"}
    ]
  }
  ],
  traps: [
    {t:"rep", h:"היא אמרה לי שהיא עסוקה.", w:"She said me she was busy.", o:["She told me she was busy.","She said me she was busy.","She told she was busy."],
     y:"say לא בא עם מי ישירות אחריו, ולכן said me שגוי. כשמזכירים למי אמרו, אומרים tell: She told me. ו־tell צריך את ה״מי״: She told she was busy חסר. בעברית ״אמרה לי״ ו״אמרה״ הם אותו פועל, ולכן מתבלבלים."},
    {t:"rep", h:"הוא אמר שהוא יתקשר.", w:"He said he will to call.", o:["He said he would call.","He said he will to call.","He said he calls."],
     y:"כשמוסרים בעבר (said), will זז אחורה ל־would: He said he would call. will to call שגוי בכל זמן: אחרי will הפועל בא מיד. (אם השיחה עוד לא התקיימה, אומרים גם He said he will call.) he calls הופך את זה להרגל."},
    {t:"rep", h:"הלקוח אמר שהוא כבר שילם.", w:"The client said he had already pay.", o:["The client said he had already paid.","The client said he had already pay.","The client said he already pays."],
     y:"משהו שקרה לפני שהוא דיבר: had + צורה שלישית: he had already paid. אחרי had באה הצורה השלישית, paid, ולא pay. (אם זה עדיין נכון, שומעים גם has already paid.) already pays הופך את זה להרגל בהווה."},
    {t:"rep", h:"היא אמרה שהיא לא יכולה לבוא.", w:"She said she can't to come.", o:["She said she couldn't come.","She said she can't to come.","She said she doesn't can come."],
     y:"can זז אחורה ל־could, ולכן couldn't come. ב־can't to come יש שתי בעיות: הזמן לא זז, ויש to מיותר אחרי can. doesn't can לא קיים, כי can לא צריך את do כדי לשלול."},
    {t:"rep", h:"הם אמרו לנו שהטיסה מתעכבת.", w:"They told to us the flight was delayed.", o:["They told us the flight was delayed.","They told to us the flight was delayed.","They said us the flight was delayed."],
     y:"tell בא ישר עם האדם, בלי to: told us. בעברית ״אמרו לנו״ עם ל׳, ולכן נכנס to. say הוא ההפך: הוא לא יכול לקבל אדם ישר אחריו, ולכן said us שגוי. אפשר said to us, אבל told us טבעי יותר."},
    {t:"rep", h:"הוא אומר שהוא עסוק (עכשיו).", w:"He says he was busy.", o:["He says he's busy.","He says he was busy.","He said he is busy now."],
     y:"כשפותחים ב־says, בהווה, הזמן לא זז: He says he's busy. was אחרי says מדבר על העבר. האפשרות השלישית מערבבת said עם now, וזה לא טבעי."},
    {t:"repq", h:"הוא שאל איפה אני גר.", w:"He asked where do I live.", o:["He asked where I lived.","He asked where do I live.","He asked where did I live."],
     y:"כשהשאלה נמצאת בתוך משפט אחר, היא כבר לא שאלה, ולכן הסדר רגיל: where I lived. ב־where do I live וב־where did I live נשאר הסדר של שאלה, עם do או did. בעברית שני המצבים נשמעים אותו דבר, ולכן קל להעתיק. גם הזמן זז: live הופך ל־lived."},
    {t:"repq", h:"היא שאלה אם אני פנוי.", w:"She asked am I free.", o:["She asked if I was free.","She asked am I free.","She asked that I was free."],
     y:"כשמספרים על שאלה של כן או לא: asked if (או whether) + סדר רגיל: if I was free. בלי if זה נשמע כמו ציטוט בלי מרכאות. that לא בא אחרי asked במשמעות של שאלה. ב־She asked that הבעיה אחרת: that פירושו ״ש…״, וכאן צריך ״אם״, כלומר if."},
    {t:"repq", h:"אתה יודע איפה התחנה?", w:"Do you know where is the station?", o:["Do you know where the station is?","Do you know where is the station?","Do you know where does the station?"],
     y:"בשאלה עקיפה (Do you know…?) החלק השני בסדר רגיל: where the station is. is לא קופץ לפני the station. does לא בא בכלל, כי יש is."},
    {t:"repq", h:"היא ביקשה ממני לחכות.", w:"She asked me that I wait.", o:["She asked me to wait.","She asked me that I wait.","She asked me wait."],
     y:"כשמבקשים ממישהו לעשות משהו: asked, אחריו האדם, ואז to ופועל: asked me to wait. ״ביקשה ממני שאחכה״ מושך ל־that I wait, אבל באנגלית זה לא נאמר כך. ב־asked me wait חסר to."},
    {t:"repq", h:"הוא שאל מה השעה.", w:"He asked what time is it.", o:["He asked what time it was.","He asked what time is it.","He asked what time was it."],
     y:"כשמספרים על שאלה: סדר רגיל (it was) וזמן אחורה (is ← was): He asked what time it was. is it ו־was it שומרים על סדר של שאלה ישירה."},
    {t:"repq", h:"הוא אמר לי לא לגעת בזה.", w:"He told me don't touch it.", o:["He told me not to touch it.","He told me don't touch it.","He told me to don't touch it."],
     y:"הפקודה המקורית הייתה Don't touch it. כשמספרים עליה, don't הופך ל־not to: told me not to touch it. don't לא יכול להישאר, כי זו כבר לא פקודה ישירה. גם to don't שגוי: אחרי to לא בא don't."}
  ],
  choose: [
    {t:"rep", s:"She ___ me she was busy.", o:["told","said","say"], y:"התשובה: told. עם מי (me) אחרי הפועל: tell. said me שגוי, ו־say בהווה לא מתאים לסיפור בעבר. בעברית ״אמר״ ו״אמר לי״ הם אותו פועל."},
    {t:"rep", s:"He said he ___ call me later.", o:["would","will to","is"], y:"התשובה: would. הוא אמר: I'll call you later. כשמספרים על זה, will זז ל־would. will to שגוי בכל מקרה, כי אחרי will אין to. is call שגוי, כי is לא בא לפני פועל כמו במילון."},
    {t:"rep", s:"They said they ___ come.", o:["couldn't","can't to","don't can"], y:"התשובה: couldn't. הם אמרו: We can't come. can זז אחורה ל־could. can't to שגוי, כי אחרי can אין to. don't can שגוי, כי can לא צריך את do."},
    {t:"rep", s:"The client said he had already ___.", o:["paid","pay","pays"], y:"התשובה: paid. התשלום קרה לפני שהלקוח דיבר, ולכן had, ואחריו הצורה השלישית: paid. pay היא צורת המילון, ו־pays היא הווה עם s. שתיהן לא באות אחרי had."},
    {t:"rep", s:"She ___ that the server was down.", o:["explained","explained me","told"], y:"התשובה: explained. explain + that. explained to me that אפשר, אבל explained me שגוי. told צריך מי אחריו."},
    {t:"rep", s:"He promised ___ it today.", o:["to send","sending","that send"], y:"התשובה: to send. promise + to + פועל: He promised to send it. sending ו־that send לא מתאימים."},
    {t:"rep", s:"He ___ he's busy, so let's start without him.", o:["says","said me","tells"], y:"התשובה: says. עכשיו, בהווה: He says he's busy, בלי שינוי זמן. said me שגוי, ו־tells צריך מי אחריו."},
    {t:"repq", s:"He asked where I ___.", o:["lived","did live","do live"], y:"התשובה: lived. כשמספרים על שאלה: סדר רגיל, בלי do, והזמן אחורה. did live ו־do live שומרים על מבנה של שאלה."},
    {t:"repq", s:"She asked ___ I was free.", o:["if","that","do"], y:"התשובה: if. השאלה המקורית הייתה Are you free?, שאלה של כן או לא. כשמספרים עליה אומרים ״אם״: asked if. that פירושו ״ש…״, ומתאים ל־said. do לא מתאים, כי הסדר כאן רגיל: I was free."},
    {t:"repq", s:"Do you know where the station ___?", o:["is","is it","does"], y:"התשובה: is. Do you know כבר שואל, ולכן החלק השני בסדר רגיל: the station is. is it לא מתאים, כי the station כבר כתוב שם, ולא צריך גם it. does לא מתאים, כי הפועל כאן הוא is."},
    {t:"repq", s:"She asked me ___ wait outside.", o:["to","that","for"], y:"התשובה: to. היא ביקשה ממני לעשות משהו: asked me to wait. בעברית אפשר ״ביקשה שאחכה״, אבל that לא בא כאן. for בא לפני דבר (asked for help), ולא לפני פועל."},
    {t:"repq", s:"He asked what time ___.", o:["it was","was it","is it"], y:"התשובה: it was. בתוך משפט הסדר רגיל, קודם it ואחריו הפועל, והזמן זז אחורה ל־was. was it ו־is it שומרים על הסדר של שאלה ישירה, שמתאים רק כשבאמת שואלים: What time is it?"},
    {t:"repq", s:"He told me ___ touch it.", o:["not to","don't","to don't"], y:"התשובה: not to. ההוראה המקורית הייתה Don't touch it. כשמספרים עליה, don't הופך ל־not to. don't נשאר רק בפקודה ישירה, ו־to don't לא קיים."},
    {t:"repq", s:"Could you tell me how this ___?", o:["works","does work","work"], y:"התשובה: works. שאלה עקיפה: סדר רגיל, this works (עם s, כמו במשפט רגיל). does work ו־work שגויים כאן."}
  ],
  meaning: [
    {t:"rep", e:"She said she was busy.", o:["היא אמרה שהיא עסוקה","היא שאלה אם אני עסוק","היא אמרה לי להיות עסוק"], y:"said + משפט: מוסרים מה היא אמרה. was כאן לא אומר שהיא כבר לא עסוקה, זו רק הזזת הזמן אחרי said."},
    {t:"rep", e:"He told me he would call.", o:["הוא אמר לי שהוא יתקשר","הוא התקשר אליי","הוא אמר לי להתקשר"], y:"would אחרי told: will שזז אחורה, כלומר ״הוא יתקשר״. ״אמר לי להתקשר״ הוא He told me to call."},
    {t:"rep", e:"The client said he had already paid.", o:["הלקוח אמר שהוא כבר שילם","הלקוח אמר שהוא ישלם","הלקוח שילם ואחר כך דיבר"], y:"had paid אומר שהתשלום קרה לפני שהוא דיבר: הלקוח כבר שילם, ואז אמר את זה. ״שהוא ישלם״ הוא he would pay. ״שילם ואחר כך דיבר״ מספר על סדר האירועים, אבל לא על מה שהוא אמר."},
    {t:"rep", e:"He says he's busy.", o:["הוא אומר שהוא עסוק (עכשיו)","הוא אמר שהוא היה עסוק","הוא תמיד עסוק"], y:"says בהווה: מוסרים משהו שנכון עכשיו, בלי שינוי זמן. ״אמר שהיה עסוק״ הוא He said he had been busy. ״הוא תמיד עסוק״ הוא He's always busy, בלי says."},
    {t:"repq", e:"She asked if I was free.", o:["היא שאלה אם אני פנוי","היא אמרה שאני פנוי","היא ביקשה שאהיה פנוי"], y:"asked if מספר על שאלה של כן או לא: היא רצתה לדעת אם אני פנוי. ״אמרה שאני פנוי״ הוא She said I was free. ״ביקשה שאהיה פנוי״ הוא She asked me to be free."},
    {t:"repq", e:"Do you know where he lives?", o:["אתה יודע איפה הוא גר?","איפה הוא גר?","אתה גר איתו?"], y:"Do you know where…? היא דרך מנומסת לשאול: קודם שואלים אם אתה יודע, ורק אז מה. ״איפה הוא גר?״ בצורה ישירה הוא Where does he live? ״אתה גר איתו?״ הוא Do you live with him?"},
    {t:"repq", e:"He asked me to wait.", o:["הוא ביקש ממני לחכות","הוא שאל אם אני מחכה","הוא חיכה לי"], y:"asked + מי + to: בקשה. ״שאל אם אני מחכה״ הוא He asked if I was waiting, ו״חיכה לי״ הוא He waited for me."},
    {t:"repq", e:"I wonder if she's coming.", o:["מעניין אם היא באה","אני בטוח שהיא באה","היא שאלה אם אני בא"], y:"I wonder if: ״מעניין אם…״, שאלה לעצמך, בסדר רגיל. ״בטוח שהיא באה״ הוא I'm sure she's coming."}
  ],
  scene: {
    who: "Rita · after the client call",
    intro: "דיברת בטלפון עם הלקוח. ריטה, ראש הצוות, לא הייתה בשיחה ורוצה לדעת מה הוא אמר ומה הוא שאל. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: said או told me + משפט, הזמן זז אחורה (is ← was, will ← would), asked if או asked when + סדר רגיל, ו־asked us to לבקשה.",
    q: [
      {e:"So, how was the call with the client?", h:"אמור שהוא אמר שהוא מרוצה מהדמו.", m:"He said he was happy with the demo."},
      {e:"Great! Did he say anything about the price?", h:"אמור שהוא אמר לך שזה יקר מדי בשבילם.", m:"He told me it was too expensive for them."},
      {e:"Hmm. Did he ask any questions?", h:"אמור שהוא שאל מתי הגרסה החדשה תהיה מוכנה.", m:"He asked when the new version would be ready."},
      {e:"What did you tell him?", h:"אמור שאמרת לו שהיא תהיה מוכנה במרץ.", m:"I told him it would be ready in March."},
      {e:"Did he ask for anything else?", h:"אמור שהוא ביקש מכם לשלוח הצעה חדשה.", m:"He asked us to send a new offer."},
      {e:"Okay. Anything else?", h:"אמור שהוא שאל אם היא יכולה להצטרף לפגישה הבאה.", m:"He asked if you could join the next meeting."}
    ]
  }
});
