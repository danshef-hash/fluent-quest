window.UNIT = {
  id: "u3",
  chapter: "פרק 3 · ראיון העבודה",
  title: "לספר על ניסיון שלי",
  story: "קיבלת הזמנה לראיון בחברת AI בינלאומית בשם Nova Labs (חברה בדיונית). אמה, המגייסת, רוצה לשמוע על הניסיון שלך. בסוף היחידה תנהל איתה את הראיון באנגלית.",
  goals: [
    "לשאול ולענות על ניסיון בחיים: Have you ever…? / I've never…",
    "לעבור מניסיון כללי לסיפור עם פרטים: I've been to London. I went there in 2019.",
    "להגיד כמה זמן משהו נמשך עד היום: I've been working here for three years.",
    "להשתמש בצורה השלישית של כ־55 פעלים נפוצים בלי לחשוב",
    "לנהל שיחת ראיון קצרה על הניסיון שלך"
  ],
  ctx: {work:"עבודה",tech:"טכנולוגיה",travel:"טיולים",food:"אוכל",home:"בית ומשפחה",friends:"חברים",fun:"פנאי",feel:"רגשות",learn:"לימודים",daily:"יומיום"}
};

window.TOOLS = [
{
  id: "ever",
  name: "ניסיון בחיים",
  tag: "Have you ever…? / I've never…",
  goal: "לשאול ולספר על דברים שקרו (או לא קרו) מתישהו בחיים שלך עד היום.",
  train: [["I've","have","אני + have"],["never","adv","אף פעם"],["been","v3","צורה שלישית"],["to Japan","rest","השאר"]],
  chunks: [
    {e:"Have you ever …?", h:"יצא לך פעם…? / היית פעם…?", n:"אחרי ever בא הפועל בצורה השלישית: Have you ever tried…?"},
    {e:"I've … before.", h:"כבר עשיתי את זה בעבר."},
    {e:"I've never …", h:"אף פעם לא…", n:"never כבר אומר ״אף פעם לא״, ולכן לא מוסיפים not: I've never seen it."},
    {e:"Yes, I have. / No, I haven't.", h:"כן. / לא. (תשובה קצרה, בלי לחזור על הפועל)"},
    {e:"I've been to … twice.", h:"הייתי ב… פעמיים."},
    {e:"Has she ever …?", h:"האם היא אי פעם…?", n:"עם he, she, it הקרון הוא has ולא have, והוא קופץ לתחילת השאלה: Has she ever been here?"},
    {e:"This is the first time I've …", h:"זו הפעם הראשונה ש…"},
    {e:"I've always wanted to …", h:"תמיד רציתי…"}
  ],
  sections: [
    {h:"מה זה אומר", p:[
      "כשמדברים על ניסיון בחיים, כלומר משהו שקרה או לא קרה מתישהו בחיים שלך עד היום, באנגלית משתמשים ב־have ואחריו הצורה השלישית של הפועל. למשל I've been to London פירושו ״הייתי בלונדון״, מתישהו בחיים, בלי להגיד מתי.",
      "המילה have היא הקרון שמחבר את העבר להווה. היא אומרת לשומע: ״אני מסתכל על כל החיים שלי עד הרגע הזה, ולא על רגע מסוים״. לכן לא אומרים כאן מתי זה קרה. ברגע שאומרים מתי, זה כבר סיפור על רגע מסוים, ועוברים לעבר פשוט (went, saw). על המעבר הזה לומדים בכלי הבא, ״מניסיון לסיפור״.",
      "מבחן פשוט: אם אפשר להוסיף בעברית את המילים ״מתישהו בחיים״ או ״אי פעם״ בלי לשנות את המשמעות, זה הכלי הזה."
    ]},
    {h:"איך בונים את זה", p:[
      "§מי + have / has + V3 + השאר",
      "בעברית: מי שעושה, אחריו have או has, אחריו הצורה השלישית של הפועל, ואחריה שאר המשפט. למשל: I + have + seen + that movie.",
      "עם I, you, we, they משתמשים ב־have. בדיבור מקצרים: I've, you've, we've, they've.",
      "עם he, she, it משתמשים ב־has. בדיבור מקצרים: he's, she's, it's. שים לב: she's יכול להיות גם she is וגם she has. מבינים לפי המילה שאחריו. אם אחריו בא פועל בצורה שלישית, כמו been או seen, זה has.",
      "הצורה השלישית: בפעלים רגילים מוסיפים ed, למשל worked, visited, tried, וזו אותה מילה כמו בעבר. לפעלים חריגים יש צורה משלהם, למשל been, seen, eaten, done, written. לא צריך לשנן רשימה. יש משפחות של צורות שחוזרות על עצמן, ותרגול ״הצורה השלישית״ מלמד אותן דרך שימוש."
    ]},
    {h:"שאלות ותשובות קצרות", p:[
      "בשאלה, הקרון הראשון (have או has) קופץ לפני מי שעושה, ו־ever נכנס לפני הפועל: Have you ever tried sushi? Has she ever been to Eilat?",
      "תשובה קצרה: Yes, I have. או No, I haven't. או No, never. עוצרים אחרי have, ולא חוזרים על הפועל. Yes, I've אי אפשר לומר, כי במילה האחרונה במשפט לא מקצרים. אם רוצים להוסיף משהו, פותחים משפט חדש: Yes, I have. It was great.",
      "כמה פעמים: once (פעם אחת), twice (פעמיים), three times (שלוש פעמים), a few times (כמה פעמים), many times (הרבה פעמים). המילים האלה באות בסוף המשפט: I've been there twice."
    ]},
    {h:"never: אף פעם", p:[
      "never כבר מכילה את השלילה בתוכה, ולכן לא מוסיפים not: I've never been to Japan.",
      "בעברית ״אף פעם לא״ הן שתי מילים של שלילה, ולכן הראש רוצה לתרגם ל־I haven't never. זו טעות. באנגלית תקנית שלילה אחת מספיקה.",
      "המיקום: never נכנסת בין have לבין הצורה השלישית: I've never seen, She's never tried."
    ]},
    {h:"been ולא gone", p:[
      "been to פירושו ״ביקרת שם וחזרת״. זו הדרך הרגילה לשאול ולספר על מקומות שהיית בהם: Have you ever been to Paris? I've been to Rome twice.",
      "gone to פירושו ״נסע לשם ועדיין שם״. She's gone to Paris אומר שהיא עכשיו בפריז ולא כאן.",
      "abroad פירושו ״בחו״ל״ או ״לחו״ל״, וה״ב״ או ה״ל״ כבר בתוך המילה. לכן אין to לפניו: I've never been abroad (אף פעם לא הייתי בחו״ל)."
    ]},
    {h:"״זו הפעם הראשונה ש…״", p:[
      "אחרי This is the first time (או the second time) משתמשים ב־have, כי סופרים כמה פעמים זה קרה עד עכשיו: This is the first time I've been here.",
      "בעברית אומרים ״זו הפעם הראשונה שאני פה״ בהווה, ולכן ישראלים נוטים להגיד This is the first time I'm here. זו טעות שדוברי אנגלית שומעים מיד."
    ]},
    {h:"למה זה קשה לדוברי עברית", p:[
      "בעברית יש זמן עבר אחד. ״היית פעם ביפן?״ ו״היית ביפן בשנה שעברה?״ בנויים אותו דבר. באנגלית אלה שתי שאלות שונות: הראשונה על ניסיון בחיים (Have you ever been to Japan?), והשנייה על זמן מסוים (Were you in Japan last year?).",
      "לכן הראש העברי מתרגם אוטומטית לעבר פשוט: Were you ever in Japan? זה מובן, אבל זו לא הדרך שבה דוברי אנגלית שואלים על ניסיון. התרגול כאן נועד לכך שתזהה את המשמעות ״מתישהו עד היום״, והקרון have יידלק לבד."
    ]},
    {h:"מה דובר אנגלית שומע", p:[
      "Were you ever in Japan? השומע יבין, אבל ירגיש שהמשפט תורגם משפה אחרת. Have you ever been to Japan? נשמע טבעי.",
      "I was in Japan בלי לציין מתי נשמע כמו פתיחה של סיפור על נסיעה מסוימת, והשומע יחכה לשמוע מתי ומה קרה.",
      "I haven't never been there נשמע כמו טעות ברורה, כי יש בו שתי שלילות. בוחרים אחת: I've never been there."
    ]},
    {h:"שים לב: אנגלית אמריקאית בדיבור", p:[
      "בדיבור אמריקאי יומיומי תשמע לפעמים גם Did you ever…? ו־I never… בעבר פשוט, למשל Did you ever try sushi? זו לא טעות שלהם, זה סגנון דיבורי. Have you ever…? נכון ומקובל בכל מקום ובכל רמה, ולכן אותו מתרגלים כברירת מחדל."
    ]}
  ],
  bridges: [
    {h:"היית פעם ב…?", e:"Have you ever been to…?", n:"כששואלים על כל החיים, הפועל הוא have been. Were you ever שואל רק על תקופה מסוימת שנגמרה, למשל בטיול."},
    {h:"אף פעם לא…", e:"I've never…", n:"never כבר אומר ״אף פעם לא״, ולכן לא מוסיפים not. אחריו באה הצורה השלישית: I've never seen."},
    {h:"כבר הייתי שם", e:"I've been there before.", n:"״כבר״ כאן הוא ״בעבר״, ולכן before בסוף המשפט. already היה אומר ״כבר עכשיו, מוקדם מהצפוי״."},
    {h:"זו הפעם הראשונה שאני…", e:"This is the first time I've…", n:"סופרים כמה פעמים זה קרה עד עכשיו, ולכן have. בעברית אומרים ״אני״ בהווה, ומשם הטעות I'm."},
    {h:"יצא לי ל…", e:"I've had the chance to…", n:"״יצא לי״ לא מתורגם מילה במילה. אומרים ״הייתה לי ההזדמנות״, ואחריה to ופועל: to travel."},
    {h:"פעם אחת / פעמיים", e:"once / twice", n:"לשתי הפעמים הראשונות יש מילה מיוחדת. משלוש והלאה אומרים מספר ו־times: three times, ten times."},
    {h:"חו״ל", e:"abroad", n:"abroad כבר כוללת את ה״ל…״ ואת ה״ב…״. לכן I've been abroad, בלי to ובלי in."}
  ],
  pairs: [
    {a:["I've been to London.","הייתי בלונדון, מתישהו בחיים."], b:["I went to London last year.","נסעתי ללונדון בשנה שעברה, בזמן מסוים."], w:"הבדיקה: נאמר מתי? לא נאמר, ולכן I've been. נאמר (last year), ולכן I went."},
    {a:["Have you ever met him?","פגשת אותו אי פעם?"], b:["Did you meet him at the party?","פגשת אותו במסיבה?"], w:"ever שואל על כל החיים עד היום. at the party מצביע על ערב אחד שכבר נגמר, ולכן did."},
    {a:["She's been to Paris.","היא ביקרה בפריז וחזרה."], b:["She's gone to Paris.","היא נסעה לפריז ועדיין שם."], w:"been to: היא נסעה וחזרה, והיום היא כאן ויש לה מה לספר. gone to: היא נסעה ועוד לא חזרה, ולכן אין טעם לחפש אותה במשרד. על עצמך אומרים כמעט תמיד I've been to, כי אתה כאן ומדבר."},
    {a:["I've never tried it.","אף פעם בחיים לא ניסיתי."], b:["I didn't try it.","באותה פעם לא ניסיתי."], w:"I've never tried: אף פעם, בכל החיים. I didn't try: באותו ערב מסוים לא ניסיתי."},
    {a:["This is the first time I've been here.","זו הפעם הראשונה שאני פה. (נכון)"], b:["This is the first time I'm here.","תרגום ישיר מעברית. (טעות)"], w:"אחרי the first time סופרים את הפעמים עד עכשיו, ולכן I've been. I'm here הוא תרגום ישיר מעברית."}
  ],
  examples: [
    {e:"Have you ever been to Japan?", h:"היית פעם ביפן?", c:"travel"},
    {e:"I've never traveled abroad alone.", h:"אף פעם לא טסתי לחו״ל לבד.", c:"travel", n:"״לחו״ל״ הוא abroad, בלי to לפניו: travel abroad, go abroad."},
    {e:"I've been to London twice.", h:"הייתי בלונדון פעמיים.", c:"travel"},
    {e:"Have you ever eaten sushi?", h:"אכלת פעם סושי?", c:"food", a:["Have you ever tried sushi?"]},
    {e:"I've never tried Indian food.", h:"אף פעם לא ניסיתי אוכל הודי.", c:"food"},
    {e:"She's cooked for fifty people before.", h:"היא כבר בישלה בעבר לחמישים איש.", c:"food", n:"She's הוא כאן She has ולא She is. סימן לכך: אחריו בא cooked, הצורה השלישית."},
    {e:"Have you ever used n8n?", h:"השתמשת פעם ב־n8n?", c:"tech", a:["Have you ever worked with n8n?"]},
    {e:"I've built a few automations with Make.", h:"בניתי כמה אוטומציות עם Make.", c:"tech", n:"לא נאמר מתי, כי חשוב הניסיון ולא הזמן. לכן I've built ולא I built."},
    {e:"I've never written code in Java.", h:"אף פעם לא כתבתי קוד ב־Java.", c:"tech"},
    {e:"Have you ever worked with children?", h:"עבדת פעם עם ילדים?", c:"work", a:["Have you ever worked with kids?"]},
    {e:"I've taught math and special education.", h:"לימדתי מתמטיקה וחינוך מיוחד.", c:"work"},
    {e:"I've never had a job interview in English.", h:"אף פעם לא היה לי ראיון עבודה באנגלית.", c:"work", n:"ה־had כאן הוא הצורה השלישית של have. ה־have הראשון (ב־I've) הוא הקרון, השני הוא ״היה לי״."},
    {e:"Has your boss ever said thank you?", h:"הבוס שלך אמר לך פעם תודה?", c:"work"},
    {e:"We've never missed a deadline.", h:"אף פעם לא פספסנו דדליין.", c:"work"},
    {e:"Have you ever met someone famous?", h:"פגשת פעם מישהו מפורסם?", c:"friends"},
    {e:"I've met him a few times.", h:"פגשתי אותו כמה פעמים.", c:"friends"},
    {e:"They've never seen snow.", h:"הם אף פעם לא ראו שלג.", c:"fun"},
    {e:"Have you ever ridden a horse?", h:"רכבת פעם על סוס?", c:"fun"},
    {e:"I've fallen off a bike many times.", h:"נפלתי מאופניים הרבה פעמים.", c:"fun"},
    {e:"Have you ever lost your phone?", h:"איבדת פעם את הטלפון?", c:"daily"},
    {e:"I've forgotten my keys three times this week.", h:"שכחתי את המפתחות שלוש פעמים השבוע.", c:"daily", n:"this week עוד לא נגמר, ולכן הספירה פתוחה ואומרים have. עם last week היינו אומרים I forgot."},
    {e:"The kids have never seen the sea.", h:"הילדים אף פעם לא ראו את הים.", c:"home"},
    {e:"Have you ever felt really stuck at work?", h:"הרגשת פעם ממש תקוע בעבודה?", c:"feel"},
    {e:"I've never felt so tired in my life.", h:"אף פעם בחיים לא הרגשתי כל כך עייף.", c:"feel"},
    {e:"I've always wanted to learn the guitar.", h:"תמיד רציתי ללמוד גיטרה.", c:"feel", a:["I've always wanted to learn guitar."], n:"always עם have מתאר משהו שהיה נכון כל החיים, ונכון גם עכשיו: ״תמיד רציתי, ועדיין״."},
    {e:"Has she ever told you about her trip?", h:"היא סיפרה לך פעם על הטיול שלה?", c:"friends"},
    {e:"We've watched this movie at least five times.", h:"ראינו את הסרט הזה לפחות חמש פעמים.", c:"fun", a:["We've seen this movie at least five times."]},
    {e:"Have you ever played chess online?", h:"שיחקת פעם שחמט אונליין?", c:"fun"},
    {e:"I've read that book before.", h:"כבר קראתי את הספר הזה בעבר.", c:"learn", n:"read נכתב אותו דבר בכל הצורות, אבל בעבר ובצורה השלישית הוא נשמע ״רֶד״, כמו הצבע red."},
    {e:"This is the first time I've driven in the rain.", h:"זו הפעם הראשונה שאני נוהג בגשם.", c:"daily"},
    {e:"Is this the first time you've been here?", h:"זו הפעם הראשונה שאתה פה?", c:"travel"},
    {e:"I've never heard that song before.", h:"אף פעם לא שמעתי את השיר הזה.", c:"fun"},
    {e:"Have you ever broken a bone?", h:"שברת פעם עצם?", c:"daily"},
    {e:"He's never asked for help.", h:"הוא אף פעם לא ביקש עזרה.", c:"work"},
    {e:"Have you ever given a presentation in English?", h:"הצגת פעם מצגת באנגלית?", c:"work"},
    {e:"I've flown with that airline before.", h:"כבר טסתי עם חברת התעופה הזאת בעבר.", c:"travel"}
  ]
},
{
  id: "past",
  name: "מניסיון לסיפור",
  tag: "I've been… → I went there in…",
  goal: "לפתוח בניסיון כללי, ולעבור לעבר פשוט כשמספרים פרטים: מתי, איך היה, עם מי.",
  train: [["I","subj","מי"],["went","v2","צורה שנייה"],["there","rest","השאר"],["in 2019","time","זמן מוגדר"]],
  chunks: [
    {e:"I've been to … I went there in …", h:"הייתי ב… נסעתי לשם ב…", n:"פותחים בניסיון (I've been to Rome), ועוברים לעבר פשוט כשאומרים מתי (I went there in 2019)."},
    {e:"When did you …?", h:"מתי…?", n:"When שואל על זמן מסוים שכבר נגמר, ולכן הוא בא עם did ולא עם have."},
    {e:"What was it like?", h:"איך היה? (תאר לי)"},
    {e:"How did it go?", h:"איך זה הלך?"},
    {e:"Who did you go with?", h:"עם מי נסעת / הלכת?"},
    {e:"It was amazing. / It wasn't easy.", h:"היה מדהים. / לא היה קל."},
    {e:"… ago", h:"לפני … (משך זמן מעכשיו)", n:"two years ago, ולא before two years."},
    {e:"Has anyone called? — Yes, … an hour ago.", h:"מישהו התקשר? כן, לפני שעה."}
  ],
  sections: [
    {h:"מה זה אומר", p:[
      "שיחה אמיתית על ניסיון כמעט תמיד הולכת בשני צעדים. בצעד הראשון פותחים בניסיון הכללי, בלי זמן: Have you ever been to London? Yes, I have.",
      "בצעד השני, ברגע שעוברים לפרטים (מתי, איך היה, עם מי, מה קרה), עוברים לעבר פשוט. עכשיו מדברים על אירוע מסוים שקרה ונגמר: I went there in 2019. It was amazing. We stayed near the river.",
      "זה הכלי שהופך תשובה של מילה אחת לסיפור קטן. ככה מדבר מי שמרגיש נוח באנגלית: משפט פתיחה אחד עם have, ואחריו שניים או שלושה משפטים בעבר פשוט."
    ]},
    {h:"הסימן הבטוח: יש זמן מוגדר?", p:[
      "אם יש במשפט זמן מוגדר בעבר, חייבים עבר פשוט. למשל: yesterday, last week, last year, in 2019, two years ago, when I was a kid, on Friday.",
      "have וזמן מוגדר בעבר לא יכולים להופיע יחד. have אומר ״לא משנה מתי, העיקר שזה קרה עד עכשיו״, והזמן אומר ״זה קרה בדיוק אז״. שני הדברים סותרים זה את זה, ולכן דוברי אנגלית שומעים מיד שמשהו לא מסתדר.",
      "גם שאלה שמתחילה ב־When (מתי) היא תמיד בעבר פשוט: When did you go there? ולא When have you been there?",
      "אם אין זמן, ומדובר על ״מתישהו עד היום״, משתמשים ב־have + הצורה השלישית: I've been to London."
    ]},
    {h:"איך בונים עבר פשוט", p:[
      "§מי + V2 + השאר → I went, she saw, we stayed",
      "בעברית: מי שעושה, ואחריו הפועל בעבר, שנקרא גם ״הצורה השנייה״. בפעלים רגילים היא נגמרת ב־ed (stayed), ובחריגים היא מילה אחרת (go ← went).",
      "בשאלה ובשלילה נכנס did, והפועל חוזר לצורת הבסיס: Did you go? I didn't go. לא אומרים Did you went, כי did כבר מסמן שזה עבר ואין צורך לסמן את זה פעמיים.",
      "ל־be יש שתי צורות בעבר. was עם I, he, she, it, ו־were עם you, we, they. כאן אין did: בשאלה was או were קופצים קדימה (Was it good?), ובשלילה not בא אחריהם (It wasn't easy)."
    ]},
    {h:"זמן שעוד לא נגמר", p:[
      "today, this week, this month, this year הן תקופות שעוד לא נגמרו, ולכן אפשר להשתמש בהן עם have: I've had three coffees today. This year I've read four books.",
      "yesterday, last week, last year הן תקופות שנגמרו, ולכן משתמשים רק בעבר פשוט: I had three coffees yesterday."
    ]},
    {h:"have כשהתוצאה חשובה עכשיו", p:[
      "I've lost my keys אומר: איבדתי, ועכשיו אין לי מפתחות. זה מסביר למה אני לא מצליח להיכנס הביתה. I lost my keys last week מספר על אירוע שנגמר, ואולי כבר מצאתי אותם.",
      "באותו אופן: Has anyone called? שואל אם מישהו התקשר מאז ועד עכשיו. Yes, your mom called an hour ago נותן את הפרטים, עם זמן, ולכן בעבר פשוט."
    ]},
    {h:"ago: ״לפני״", p:[
      "״לפני שנתיים״ באנגלית זה two years ago. קודם בא משך הזמן ואחריו ago. לא אומרים before two years: before משמש לפני אירוע (before the meeting), לא לפני משך זמן מעכשיו.",
      "ago תמיד בא עם עבר פשוט, כי הוא אומר בדיוק מתי: I started two years ago (התחלתי לפני שנתיים). לא I've started two years ago."
    ]},
    {h:"למה זה קשה לדוברי עברית", p:[
      "בעברית יש עבר אחד לכל המצבים, ולכן אין רגע שבו ״מחליפים הילוך״. ישראלים טועים כאן בשני כיוונים. יש מי שנשאר כל הזמן בעבר פשוט, גם כשהוא שואל על ניסיון כללי. ויש מי שלמד את have, וממשיך איתו גם אחרי שהוסיף זמן: I've been to London in 2019.",
      "את הטעות השנייה דוברי אנגלית מזהים מיד, כי המשפט סותר את עצמו. התרגול ביחידה הזאת בונה הרגל אחד פשוט: ברגע שמופיע זמן מוגדר, עוברים לעבר פשוט."
    ]},
    {h:"מה דובר אנגלית שומע", p:[
      "I've been there in 2019 נשמע כמו טעות ברורה, כי have והשנה סותרים זה את זה. אומרים I went there in 2019, או I was there in 2019.",
      "When have you been there? נשמע מוזר מאותה סיבה: When מבקש זמן מדויק, ו־have אומר שהזמן לא חשוב. אומרים When did you go there?, או When were you there?",
      "שיחה שכולה בעבר פשוט מובנת, אבל חסר בה משפט הפתיחה הטבעי, ולפעמים לא ברור אם אתה מדבר על ניסיון כללי או על פעם מסוימת."
    ]}
  ],
  bridges: [
    {h:"לפני שנתיים", e:"two years ago", n:"קודם כמה זמן (two years), ואחריו ago. ״לפני״ בעברית בא קודם, ולכן הסדר מתבלבל."},
    {h:"איך היה ב…?", e:"How was the…?", n:"המשפט מדבר על הטיול עצמו: How was the trip? ה־ב׳ של ״בטיול״ לא מתורגמת."},
    {h:"מתי נסעת?", e:"When did you go?", n:"did מסמן את העבר, ולכן go נשאר כמו במילון: When did you go?"},
    {h:"בשבוע שעבר / בשנה שעברה", e:"last week / last year", n:"last לבד כבר אומר ״שעבר״, ולכן בלי the ובלי in."},
    {h:"כשהייתי ילד", e:"when I was a kid", n:"הילדות היא תקופה שנגמרה, ולכן הפועל בעבר: was. לפני kid באה a."},
    {h:"עוד לא", e:"not yet", n:"תשובה קצרה ושימושית: Have you finished? Not yet. לא אומרים Yet no."}
  ],
  pairs: [
    {a:["I've been to Rome.","הייתי ברומא, מתישהו."], b:["I went to Rome last summer.","נסעתי לרומא בקיץ שעבר."], w:"אותה נסיעה, שתי דרכים לספר. לא אומרים מתי: I've been. אומרים מתי (last summer): I went."},
    {a:["Have you finished?","סיימת? (עד עכשיו)"], b:["Did you finish yesterday?","סיימת אתמול?"], w:"Have you finished שואל אם זה גמור עכשיו. Did you finish yesterday שואל מה קרה ביום שכבר נגמר."},
    {a:["I've lost my keys.","איבדתי, ועדיין אין לי אותם."], b:["I lost my keys last week.","איבדתי בשבוע שעבר. אולי כבר מצאתי."], w:"I've lost: המפתחות עדיין אבודים, וזו החדשה. I lost … last week: סיפור מהעבר, ולא יודעים מה קורה עכשיו."},
    {a:["I've had three coffees today.","שתיתי שלוש כוסות קפה היום."], b:["I had three coffees yesterday.","שתיתי שלוש כוסות קפה אתמול."], w:"היום עוד לא נגמר, ואולי תשתה עוד אחד, ולכן I've had. אתמול כבר סגור, ולכן I had."},
    {a:["She's worked in Berlin.","היא עבדה בברלין (ניסיון בקורות החיים)."], b:["She worked in Berlin from 2018 to 2020.","היא עבדה בברלין בין 2018 ל־2020."], w:"בלי תאריך זה ניסיון, כמו שורה בקורות חיים. עם תאריכים (from 2018 to 2020) זו תקופה סגורה, ולכן worked."}
  ],
  examples: [
    {e:"I've been to London. I went there in 2019.", h:"הייתי בלונדון. נסעתי לשם ב־2019.", c:"travel"},
    {e:"Have you ever been to Eilat? Yes, I went there last summer.", h:"היית פעם באילת? כן, נסעתי לשם בקיץ שעבר.", c:"travel", x:1},
    {e:"When did you go to Rome?", h:"מתי נסעת לרומא?", c:"travel"},
    {e:"What was it like? It was amazing.", h:"איך היה? היה מדהים.", c:"travel", x:1},
    {e:"I've tried sushi. I had it for the first time in Tel Aviv.", h:"ניסיתי סושי. אכלתי אותו בפעם הראשונה בתל אביב.", c:"food", x:1},
    {e:"Have you seen the new movie? Yes, I saw it on Friday.", h:"ראית את הסרט החדש? כן, ראיתי אותו ביום שישי.", c:"fun", x:1},
    {e:"I've worked with Make before. I used it at my last job.", h:"עבדתי עם Make בעבר. השתמשתי בו בעבודה הקודמת שלי.", c:"tech", x:1},
    {e:"I started teaching three years ago.", h:"התחלתי ללמד לפני שלוש שנים.", c:"work"},
    {e:"When did you start working here?", h:"מתי התחלת לעבוד פה?", c:"work"},
    {e:"I've met her before. We met at a conference last year.", h:"פגשתי אותה כבר. נפגשנו בכנס בשנה שעברה.", c:"work", x:1},
    {e:"Did you finish the report yesterday?", h:"סיימת את הדוח אתמול?", c:"work"},
    {e:"Have you finished the report? Not yet.", h:"סיימת את הדוח? עוד לא.", c:"work", x:1},
    {e:"I've lost my wallet!", h:"איבדתי את הארנק! (ועכשיו אין לי אותו)", c:"daily"},
    {e:"I lost my wallet last week, but I found it.", h:"איבדתי את הארנק בשבוע שעבר, אבל מצאתי אותו.", c:"daily"},
    {e:"I've had three coffees today.", h:"שתיתי היום שלוש כוסות קפה.", c:"food"},
    {e:"I had a terrible day yesterday.", h:"היה לי יום נוראי אתמול.", c:"feel"},
    {e:"How did the interview go?", h:"איך הלך הראיון?", c:"work"},
    {e:"Who did you go with?", h:"עם מי נסעת?", c:"travel"},
    {e:"We stayed in a small hotel near the beach.", h:"ישנו במלון קטן ליד החוף.", c:"travel"},
    {e:"She lived in Berlin for two years.", h:"היא גרה בברלין שנתיים (וזה נגמר).", c:"travel", n:"היא כבר לא גרה שם. כשהתקופה נגמרה, גם עם for אומרים עבר פשוט: lived."},
    {e:"I've broken my phone screen twice. The last time was in March.", h:"שברתי את מסך הטלפון פעמיים. הפעם האחרונה הייתה במרץ.", c:"daily", x:1},
    {e:"Have you ever cooked shakshuka for guests? Yes, I made it last Saturday.", h:"בישלת פעם שקשוקה לאורחים? כן, הכנתי בשבת שעברה.", c:"food", x:1},
    {e:"A friend told me about that course a month ago.", h:"חבר סיפר לי על הקורס הזה לפני חודש.", c:"learn"},
    {e:"We've already met. We met at Dan's party.", h:"כבר נפגשנו. נפגשנו במסיבה של דן.", c:"friends", x:1},
    {e:"Did you sleep well?", h:"ישנת טוב?", c:"home"},
    {e:"I didn't sleep much last night.", h:"לא ישנתי הרבה בלילה.", c:"home"},
    {e:"I've never seen him so happy. He smiled all evening.", h:"אף פעם לא ראיתי אותו כל כך שמח. הוא חייך כל הערב.", c:"feel", x:1},
    {e:"I learned English at school, but I didn't speak much.", h:"למדתי אנגלית בבית ספר, אבל לא דיברתי הרבה.", c:"learn"},
    {e:"I went to a concert in Berlin two years ago.", h:"הלכתי להופעה בברלין לפני שנתיים.", c:"fun"},
    {e:"We visited my grandparents' village when I was ten.", h:"ביקרנו בכפר של סבא וסבתא שלי כשהייתי בן עשר.", c:"home"},
    {e:"What did you do last weekend?", h:"מה עשית בסוף השבוע שעבר?", c:"fun"},
    {e:"We went hiking in the north.", h:"יצאנו לטיול בצפון.", c:"fun"},
    {e:"Your mom called an hour ago.", h:"אמא שלך התקשרה לפני שעה.", c:"home"},
    {e:"This year I've read four books. Last year I read only one.", h:"השנה קראתי ארבעה ספרים. בשנה שעברה קראתי רק אחד.", c:"learn", x:1}
  ]
},
{
  id: "dur",
  name: "כמה זמן זה נמשך",
  tag: "for / since / How long have you…?",
  goal: "להגיד כמה זמן משהו נמשך מהעבר ועד היום, ולשאול על זה.",
  train: [["I've","have","אני + have"],["been","v3","צורה שלישית של be"],["working","ing","עדיין בתהליך"],["here","rest","השאר"],["for three years","dur","משך"]],
  chunks: [
    {e:"I've been …ing for …", h:"אני … כבר (משך זמן)"},
    {e:"I've been …ing since …", h:"אני … מאז / מ־…"},
    {e:"How long have you been …ing?", h:"כמה זמן אתה כבר…?"},
    {e:"I've known … for …", h:"אני מכיר את … כבר…", n:"know הוא פועל מצב, ולכן בלי ing."},
    {e:"I've had … since …", h:"יש לי … מאז…"},
    {e:"I haven't … for ages.", h:"לא … המון זמן."},
    {e:"… ago", h:"לפני … (נקודה בעבר, עבר פשוט)"},
    {e:"for a while / for ages / for a long time", h:"כבר זמן מה / המון זמן / הרבה זמן"}
  ],
  sections: [
    {h:"מה זה אומר", p:[
      "כשמשהו התחיל בעבר ועדיין נמשך עכשיו, ואתה אומר כמה זמן, באנגלית יש שני קרונות. הראשון, have, אומר ״זה מגיע עד עכשיו״. השני, been + ing, אומר ״וזה עדיין קורה״. למשל: I've been working here for three years.",
      "בעברית אומרים את זה בהווה: ״אני עובד פה כבר שלוש שנים״. באנגלית ההווה (I work) מתאר רק את הרגע או את ההרגל, ולא את הדרך מהעבר עד עכשיו. ברגע שיש משך שמגיע עד היום, חייבים have."
    ]},
    {h:"איך בונים את זה", p:[
      "§מי + have / has + been + verb-ing + for / since + זמן",
      "בעברית: מי שעושה, אחריו have או has, אחריו been, אחריו הפועל עם ing, ובסוף for או since עם הזמן.",
      "בדיבור מקצרים את have ואת has ומחברים אותם למי שעושה: I've been working, she's been living, we've been waiting. ה־s ב־she's היא כאן has, כי אחריה בא been.",
      "שאלה: How long have you been working here? קודם How long (כמה זמן), ואחריו הקרון הראשון (have) קופץ לפני מי שעושה."
    ]},
    {h:"for, since, ago: שלוש מילים, שלושה תפקידים", p:[
      "for אומר כמה זמן: for three years (שלוש שנים), for two hours (שעתיים), for a long time (הרבה זמן), for ages (המון זמן).",
      "since היא נקודת ההתחלה, ״מאז״: since 2020, since Monday, since 8 o'clock, since I was a kid.",
      "ago אומר כמה זמן לפני עכשיו משהו התחיל או קרה. ago הולך עם עבר פשוט ולא עם have: I started two years ago.",
      "אותה מציאות אפשר לומר בשלוש דרכים: ״התחלתי לפני שלוש שנים״ הוא I started working here three years ago. ״אני עובד פה שלוש שנים״ הוא I've been working here for three years. ״אני עובד פה מאז 2023״ הוא I've been working here since 2023."
    ]},
    {h:"פעלי מצב: בלי ing", p:[
      "יש פעלים שמתארים מצב ולא פעולה שאפשר לראות: know (להכיר, לדעת), have (במובן ״יש לי״), like, love, want, believe, understand, be. אותם לא שמים ב־ing. לכן משתמשים רק ב־have + הצורה השלישית: I've known him for years. I've had this phone since 2022. I've been here for an hour.",
      "בעברית אין הבדל כזה, ולכן הטעות I've been knowing him נפוצה מאוד אצל ישראלים.",
        "למה פעמיים have ב־I've had this phone? הראשון (ב־I've) הוא הקרון שאומר ״עד עכשיו״. השני, had, הוא ״יש לי״ בצורה השלישית. שניהם נחוצים."
    ]},
    {h:"live, work, teach, study: שתי הדרכים נכונות", p:[
      "יש ארבעה פעלים שבהם שתי הדרכים נכונות: live, work, teach, study. אפשר לומר I've lived here for ten years, וגם I've been living here for ten years. ההבדל קטן: עם ing זה נשמע קצת יותר כמו משהו שעוד בתנועה, ואולי זמני."
    ]},
    {h:"שלילה: מתי הפעם האחרונה", p:[
      "כשמשהו לא קרה כבר זמן מה, אומרים haven't + הצורה השלישית: I haven't seen her for ages (לא ראיתי אותה המון זמן). I haven't eaten since breakfast (לא אכלתי מאז ארוחת הבוקר). כאן בדרך כלל אין ing, כי לא הייתה פעולה שנמשכה."
    ]},
    {h:"נגמר או נמשך?", p:[
      "for בא גם עם עבר פשוט, כשהתקופה נגמרה: I lived in Haifa for six years (וזה נגמר, עברתי). לעומת זה I've lived here for six years אומר שאני עדיין גר פה. ההבדל הוא לא ב־for, אלא בקרון have."
    ]},
    {h:"״כמה זמן אתה פה?״: שתי שאלות שונות", p:[
      "How long have you been here? פירושו כמה זמן אתה כבר פה, מאז שהגעת ועד עכשיו.",
      "How long are you here for? או How long are you staying? פירושו כמה זמן אתה מתכנן להיות פה מעכשיו והלאה.",
      "בעברית ״כמה זמן אתה פה?״ יכול להיות כל אחת מהן, ולכן ישראלים אומרים How long are you here? לדובר אנגלית זה נשמע כמו שאלה על התוכנית שלך, ולא על כמה זמן עבר."
    ]},
    {h:"למה זה קשה לדוברי עברית", p:[
      "שלושה דברים מצטברים כאן. הראשון: בעברית זה בהווה (״אני עובד״), ולכן שוכחים את have.",
        "השני: ״כבר״ מתורגם אוטומטית ל־already. אבל ב״כבר שלוש שנים״ המילה ״כבר״ לא מתורגמת בכלל, ואומרים פשוט for three years.",
        "השלישי: ״מ־2020״ מתורגם ל־from 2020. כשהזמן מגיע עד עכשיו אומרים since 2020. from בא בזוג עם to, כשיש התחלה וסוף: from 2018 to 2020."
    ]},
    {h:"מה דובר אנגלית שומע", p:[
      "I work here three years: השומע יבין את הכוונה, אבל חסרים כאן שני דברים: הקרון have והמילה for.",
      "I'm working here for three years: השומע עלול להבין שזו תוכנית לעתיד, למשל חוזה לשלוש שנים קדימה, ולא שלוש שנים שכבר עברו.",
      "I started before two years: השומע יצטרך לנחש. before בא לפני אירוע (before the war), ולמשך זמן מעכשיו אחורה אומרים two years ago."
    ]}
  ],
  bridges: [
    {h:"אני … כבר שלוש שנים", e:"I've been …ing for three years", n:"אין כאן מילה ל״כבר״. את הרעיון נותנים יחד have been, ה־ing ו־for."},
    {h:"מ־2020 (ועד היום)", e:"since 2020", n:"since מסמנת את נקודת ההתחלה, והסוף הוא עכשיו. from צריכה גם סוף: from 2020 to 2023."},
    {h:"לפני שלוש שנים", e:"three years ago", n:"כאן מדובר ברגע אחד בעבר ולא במשך, ולכן הפועל בעבר פשוט: I started three years ago."},
    {h:"כמה זמן אתה כבר…?", e:"How long have you been…?", n:"״כמה זמן״ הוא How long. How much time שואל כמה זמן פנוי יש."},
    {h:"אני מכיר אותו מהצבא", e:"I've known him since the army.", n:"ההיכרות התחילה אז ונמשכת, ולכן I've known. להכיר הוא מצב, ולכן בלי ing."},
    {h:"מגיל 12", e:"since I was 12", n:"since יכולה לקבל גם משפט קצר. המשפט הזה בעבר, כי הוא מסמן מתי זה התחיל: since I was 12."},
    {h:"כבר המון זמן לא…", e:"I haven't … for ages.", n:"for ages פירושו ״המון זמן״. אחרי haven't באה הצורה השלישית: I haven't seen him for ages."}
  ],
  pairs: [
    {a:["I've lived here for five years.","אני גר פה כבר חמש שנים, ועדיין."], b:["I lived there for five years.","גרתי שם חמש שנים, וזה נגמר."], w:"I've lived here: אני עדיין גר פה. I lived there: עזבתי. המספר, חמש שנים, זהה בשניהם."},
    {a:["I've been working here since 2023.","אני עובד פה מאז 2023."], b:["I started working here in 2023.","התחלתי לעבוד פה ב־2023."], w:"I've been working מתאר את כל הדרך מ־2023 ועד היום. I started מתאר רק את היום הראשון."},
    {a:["How long have you been here?","כמה זמן אתה כבר פה?"], b:["How long are you here for?","כמה זמן אתה מתכנן להיות פה?"], w:"have you been מסתכל אחורה: מתי הגעת ועד עכשיו. are you here for מסתכל קדימה: מתי תיסע."},
    {a:["I've known him for years.","אני מכיר אותו כבר שנים."], b:["I've been learning English for years.","אני לומד אנגלית כבר שנים."], w:"״להכיר״ הוא מצב, ולכן known בלי ing. ״ללמוד״ הוא תהליך שאפשר להיות באמצעו, ולכן been learning."},
    {a:["I've been waiting for 20 minutes.","אני מחכה כבר 20 דקות."], b:["I arrived 20 minutes ago.","הגעתי לפני 20 דקות."], w:"for אומר כמה זמן הדבר נמשך, והוא עוד נמשך: אני עומד פה כבר עשרים דקות. ago מצביע על רגע אחד בעבר, הרגע שבו הגעתי, ולכן הפועל בעבר פשוט. לא אומרים I've arrived 20 minutes ago."}
  ],
  examples: [
    {e:"I've been working here for three years.", h:"אני עובד פה כבר שלוש שנים.", c:"work", a:["I've worked here for three years."]},
    {e:"I've been teaching since 2023.", h:"אני מלמד מאז 2023.", c:"work", a:["I've taught since 2023."]},
    {e:"How long have you been working in tech?", h:"כמה זמן אתה כבר עובד בהייטק?", c:"work", a:["How long have you worked in tech?"]},
    {e:"I've been learning English for years.", h:"אני לומד אנגלית כבר שנים.", c:"learn"},
    {e:"We've lived in this apartment since 2021.", h:"אנחנו גרים בדירה הזאת מאז 2021.", c:"home", a:["We've been living in this apartment since 2021."]},
    {e:"How long have you lived here?", h:"כמה זמן אתה גר פה?", c:"home", a:["How long have you been living here?"]},
    {e:"I've known him since first grade.", h:"אני מכיר אותו מכיתה א׳.", c:"friends", n:"להכיר הוא מצב, ולכן אין been knowing אלא have known. התרגום לעברית הוא בהווה: ״אני מכיר״."},
    {e:"They've been married for ten years.", h:"הם נשואים כבר עשר שנים.", c:"home", n:"married הוא תיאור, ולכן המשפט נבנה עם be, שהצורה השלישית שלו היא been. אין כאן ing."},
    {e:"I've had this phone for four years.", h:"יש לי את הטלפון הזה כבר ארבע שנים.", c:"daily", n:"have במובן ״יש לי״ הוא מצב, ולכן אין having. יוצא have had: הראשון הוא הקרון, והשני הוא ״יש לי״."},
    {e:"She's been sick since Sunday.", h:"היא חולה מאז יום ראשון.", c:"daily"},
    {e:"I've been waiting for you for half an hour!", h:"אני מחכה לך כבר חצי שעה!", c:"daily"},
    {e:"It's been raining all day.", h:"יורד גשם כל היום.", c:"daily"},
    {e:"How long have you been waiting?", h:"כמה זמן אתה כבר מחכה?", c:"daily"},
    {e:"I've been trying to call you since this morning.", h:"אני מנסה להתקשר אליך מהבוקר.", c:"daily"},
    {e:"We've been building this app for two months.", h:"אנחנו בונים את האפליקציה הזאת כבר חודשיים.", c:"tech"},
    {e:"I've been using AI tools every day for a year.", h:"אני משתמש בכלי AI כל יום כבר שנה.", c:"tech"},
    {e:"He's been playing the guitar since he was twelve.", h:"הוא מנגן בגיטרה מגיל שתים־עשרה.", c:"fun", a:["He's been playing guitar since he was twelve."]},
    {e:"I've wanted to visit Japan for a long time.", h:"אני רוצה לבקר ביפן כבר הרבה זמן.", c:"travel", n:"לרצות הוא מצב, ולכן אין been wanting אלא have wanted."},
    {e:"I started this job two years ago.", h:"התחלתי את העבודה הזאת לפני שנתיים.", c:"work"},
    {e:"We moved here five years ago.", h:"עברנו לכאן לפני חמש שנים.", c:"home"},
    {e:"I haven't seen her for ages.", h:"לא ראיתי אותה המון זמן.", c:"friends", a:["I haven't seen her in ages."]},
    {e:"I haven't eaten since breakfast.", h:"לא אכלתי מאז ארוחת הבוקר.", c:"food"},
    {e:"She hasn't called since last week.", h:"היא לא התקשרה מאז השבוע שעבר.", c:"friends"},
    {e:"How long have you known each other?", h:"כמה זמן אתם מכירים?", c:"friends"},
    {e:"I've been feeling much better since I started running.", h:"אני מרגיש הרבה יותר טוב מאז שהתחלתי לרוץ.", c:"feel", n:"אחרי since יכולה לבוא נקודת התחלה, וגם משפט שלם. המשפט שאחריה בעבר פשוט: I started."},
    {e:"The kids have been playing outside for hours.", h:"הילדים משחקים בחוץ כבר שעות.", c:"home"},
    {e:"I've been here since eight o'clock.", h:"אני פה מאז שמונה.", c:"work"},
    {e:"How long are you staying in Israel?", h:"כמה זמן אתה נשאר בישראל? (תוכנית קדימה)", c:"travel", n:"השאלה היא על התוכנית (״לכמה זמן תישאר״), לא על הזמן שעבר. לכן are staying, בלי have."},
    {e:"I've been thinking about it for a while.", h:"אני חושב על זה כבר זמן מה.", c:"feel"},
    {e:"We've been friends since the army.", h:"אנחנו חברים מהצבא.", c:"friends"},
    {e:"I lived in Haifa for six years, and then I moved south.", h:"גרתי בחיפה שש שנים, ואז עברתי דרומה.", c:"home", n:"and then I moved מבהיר שהתקופה נגמרה. לכן I lived בעבר פשוט, גם עם for."},
    {e:"He's been the team leader since March.", h:"הוא ראש הצוות מאז מרץ.", c:"work"},
    {e:"I've been on this call for an hour.", h:"אני בשיחה הזאת כבר שעה.", c:"work"}
  ]
}
];

window.V3 = {
  families: [
    {id:"en", t:"משפחת ‎-en", d:"הצורה השלישית נגמרת ב־n או en. זו המשפחה הגדולה ביותר, וכשמזהים אותה הרבה פעלים מסתדרים לבד."},
    {id:"iau", t:"משפחת i ← a ← u", d:"התנועה מתחלפת בסדר קבוע: i בהווה, a בעבר, u בצורה השלישית. begin, began, begun."},
    {id:"ought", t:"משפחת ‎-ought / ‎-aught", d:"העבר והצורה השלישית זהים, ונשמעים ״אוֹט״: bought, thought, taught."},
    {id:"same23", t:"עבר = צורה שלישית", d:"הצורה השנייה והשלישית זהות. מספיק להכיר את העבר, והצורה השלישית כבר אצלך."},
    {id:"back", t:"חוזר לבסיס", d:"הצורה השלישית חוזרת להיות כמו הבסיס: come, came, come."},
    {id:"reg", t:"פעלים רגילים", d:"מוסיפים ed, והצורה השנייה והשלישית זהות. שים לב לאיות: try ← tried · stop ← stopped."}
  ],
  verbs: [
    {b:"be",h:"להיות",p:"was / were",pp:"been",f:"en"},
    {b:"see",h:"לראות",p:"saw",pp:"seen",f:"en"},
    {b:"eat",h:"לאכול",p:"ate",pp:"eaten",f:"en"},
    {b:"take",h:"לקחת",p:"took",pp:"taken",f:"en"},
    {b:"give",h:"לתת",p:"gave",pp:"given",f:"en"},
    {b:"write",h:"לכתוב",p:"wrote",pp:"written",f:"en"},
    {b:"speak",h:"לדבר",p:"spoke",pp:"spoken",f:"en"},
    {b:"break",h:"לשבור",p:"broke",pp:"broken",f:"en"},
    {b:"forget",h:"לשכוח",p:"forgot",pp:"forgotten",f:"en"},
    {b:"choose",h:"לבחור",p:"chose",pp:"chosen",f:"en"},
    {b:"drive",h:"לנהוג",p:"drove",pp:"driven",f:"en"},
    {b:"ride",h:"לרכוב",p:"rode",pp:"ridden",f:"en"},
    {b:"know",h:"לדעת / להכיר",p:"knew",pp:"known",f:"en"},
    {b:"fly",h:"לטוס",p:"flew",pp:"flown",f:"en"},
    {b:"go",h:"ללכת / לנסוע",p:"went",pp:"gone",f:"en"},
    {b:"do",h:"לעשות",p:"did",pp:"done",f:"en"},
    {b:"fall",h:"ליפול",p:"fell",pp:"fallen",f:"en"},
    {b:"wear",h:"ללבוש",p:"wore",pp:"worn",f:"en"},
    {b:"begin",h:"להתחיל",p:"began",pp:"begun",f:"iau"},
    {b:"sing",h:"לשיר",p:"sang",pp:"sung",f:"iau"},
    {b:"swim",h:"לשחות",p:"swam",pp:"swum",f:"iau"},
    {b:"drink",h:"לשתות",p:"drank",pp:"drunk",f:"iau"},
    {b:"ring",h:"לצלצל",p:"rang",pp:"rung",f:"iau"},
    {b:"buy",h:"לקנות",p:"bought",pp:"bought",f:"ought"},
    {b:"bring",h:"להביא",p:"brought",pp:"brought",f:"ought"},
    {b:"think",h:"לחשוב",p:"thought",pp:"thought",f:"ought"},
    {b:"teach",h:"ללמד",p:"taught",pp:"taught",f:"ought"},
    {b:"catch",h:"לתפוס",p:"caught",pp:"caught",f:"ought"},
    {b:"meet",h:"לפגוש",p:"met",pp:"met",f:"same23"},
    {b:"find",h:"למצוא",p:"found",pp:"found",f:"same23"},
    {b:"lose",h:"לאבד / להפסיד",p:"lost",pp:"lost",f:"same23"},
    {b:"leave",h:"לעזוב",p:"left",pp:"left",f:"same23"},
    {b:"feel",h:"להרגיש",p:"felt",pp:"felt",f:"same23"},
    {b:"hear",h:"לשמוע",p:"heard",pp:"heard",f:"same23"},
    {b:"say",h:"להגיד",p:"said",pp:"said",f:"same23"},
    {b:"tell",h:"לספר",p:"told",pp:"told",f:"same23"},
    {b:"sleep",h:"לישון",p:"slept",pp:"slept",f:"same23"},
    {b:"build",h:"לבנות",p:"built",pp:"built",f:"same23"},
    {b:"send",h:"לשלוח",p:"sent",pp:"sent",f:"same23"},
    {b:"spend",h:"להוציא / לבלות זמן",p:"spent",pp:"spent",f:"same23"},
    {b:"win",h:"לנצח / לזכות",p:"won",pp:"won",f:"same23"},
    {b:"make",h:"להכין / לעשות",p:"made",pp:"made",f:"same23"},
    {b:"have",h:"שיהיה לי / לאכול ארוחה",p:"had",pp:"had",f:"same23"},
    {b:"read",h:"לקרוא",p:"read",pp:"read",f:"same23",n:"נכתב אותו דבר, אבל בעבר ובצורה השלישית נשמע ״רֶד״."},
    {b:"come",h:"לבוא",p:"came",pp:"come",f:"back"},
    {b:"run",h:"לרוץ",p:"ran",pp:"run",f:"back"},
    {b:"become",h:"להפוך ל־",p:"became",pp:"become",f:"back"},
    {b:"work",h:"לעבוד",p:"worked",pp:"worked",f:"reg"},
    {b:"try",h:"לנסות",p:"tried",pp:"tried",f:"reg"},
    {b:"visit",h:"לבקר",p:"visited",pp:"visited",f:"reg"},
    {b:"study",h:"ללמוד",p:"studied",pp:"studied",f:"reg"},
    {b:"travel",h:"לטייל / לנסוע",p:"traveled",pp:"traveled",f:"reg",n:"בבריטית: travelled."},
    {b:"use",h:"להשתמש",p:"used",pp:"used",f:"reg"},
    {b:"live",h:"לגור / לחיות",p:"lived",pp:"lived",f:"reg"},
    {b:"stop",h:"לעצור / להפסיק",p:"stopped",pp:"stopped",f:"reg"}
  ]
};

window.TRAPS = [
  {t:"ever", h:"היית פעם ביפן?", w:"Were you ever in Japan?", o:["Have you ever been to Japan?","Have you ever went to Japan?","Did you ever been to Japan?"],
   y:"השאלה היא על ניסיון בחיים, מתישהו ובלי זמן מוגדר, ולכן באנגלית משתמשים ב־have + הצורה השלישית: Have you ever been to Japan? המילים been to פירושן ״ביקרת שם וחזרת״. בעברית שואלים בעבר רגיל (״היית״), ולכן הראש מתרגם ל־Were you ever in. זה מובן, אבל דובר אנגלית יזהה שזה תרגום. שתי האפשרויות האחרות שבורות: went היא הצורה השנייה, ואחרי have חייבת לבוא השלישית. ו־did כבר מסמן עבר, ולכן אחריו הפועל חוזר לבסיס (be), לא been."},
  {t:"ever", h:"אף פעם לא אכלתי סושי.", w:"I haven't never eaten sushi.", o:["I've never eaten sushi.","I never have eat sushi.","I haven't never ate sushi."],
   y:"never כבר כוללת את השלילה, ולכן לא מוסיפים not (haven't). בעברית ״אף פעם לא״ הן שתי מילים של שלילה, וזה מה שמושך לתרגם ל־haven't never. באנגלית תקנית שלילה אחת מספיקה. המבנה הנכון: I've + never + הצורה השלישית (eaten). ב־I never have eat הפועל לא בצורה השלישית."},
  {t:"past", h:"הייתי בלונדון ב־2019.", w:"I've been to London in 2019.", o:["I was in London in 2019.","I've been in London in 2019.","I've went to London in 2019."],
   y:"יש כאן זמן מוגדר בעבר (in 2019), ולכן חייבים עבר פשוט: I was in London in 2019. אפשר גם I went to London in 2019. have אומר ״לא משנה מתי, עד עכשיו״ ו־in 2019 אומר ״ספציפית אז״, ולכן שניהם ביחד יוצרים סתירה שדוברי אנגלית שומעים מיד. זו אחת הטעויות הכי מזוהות עם ישראלים: לומדים את have וממשיכים איתו גם כשמוסיפים זמן. ההבדל בין שתי האפשרויות האחרונות קטן, אבל שתיהן שומרות את have יחד עם in 2019, ולכן שתיהן שגויות."},
  {t:"past", h:"מתי נסעת לאילת?", w:"When have you gone to Eilat?", o:["When did you go to Eilat?","When have you gone to Eilat?","When did you went to Eilat?"],
   y:"When שואלת על נקודה מסוימת בזמן, ולכן תמיד עבר פשוט: When did you go? אחרי did הפועל חוזר לצורת הבסיס, go. did you went שגוי כי העבר מסומן פעמיים. When have you gone שגוי כי have אומר ״לא חשוב מתי״, ו־When שואלת בדיוק מתי."},
  {t:"dur", h:"אני עובד פה כבר שלוש שנים.", w:"I work here three years.", o:["I've been working here for three years.","I'm working here for three years.","I work here since three years."],
   y:"זה משהו שהתחיל בעבר ועדיין נמשך, ולכן מדליקים have (״מהעבר ועד עכשיו״) ו־been working (״עדיין בתהליך״). משך זמן דורש for, ולכן for three years. בעברית ההווה מכסה גם את ״מאז ועד עכשיו״, ולכן הראש לא מדליק have. I'm working here for three years עלול להישמע כמו תוכנית לעתיד, ו־since three years שגוי כי since מקבל נקודת התחלה ולא משך. נכון גם: I've worked here for three years."},
  {t:"dur", h:"אני גר בדירה הזאת מ־2021.", w:"I live in this apartment from 2021.", o:["I've lived in this apartment since 2021.","I live in this apartment since 2021.","I've lived in this apartment for 2021."],
   y:"״מ־2021 ועד היום״ היא נקודת התחלה שנמשכת עד עכשיו. לכן since 2021, ו־have כי זה עוד לא נגמר: I've lived. I live בהווה לא מתאים, כי הוא מספר רק על היום ולא על כל הדרך מאז. from בא בזוג עם to (from 2018 to 2020), ו־for מקבל משך (for five years), לא שנה."},
  {t:"dur", h:"אני מכיר אותו כבר עשר שנים.", w:"I've been knowing him for ten years.", o:["I've known him for ten years.","I've been knowing him for ten years.","I know him since ten years."],
   y:"know הוא פועל מצב, כלומר הוא מתאר מצב ולא פעולה. לכן לא שמים אותו ב־ing, ומשתמשים רק ב־have + הצורה השלישית: I've known. בעברית אין הבדל בין פועל מצב לפועל פעולה, ולכן הטעות been knowing נפוצה. ו־since ten years שגוי: since מקבל נקודת התחלה, ומשך מקבל for."},
  {t:"ever", h:"זו הפעם הראשונה שאני פה.", w:"This is the first time I'm here.", o:["This is the first time I've been here.","This is the first time I'm here.","This is the first time I was here."],
   y:"אחרי This is the first time סופרים כמה פעמים זה קרה עד עכשיו, ולכן have: I've been here. I'm here הוא תרגום של ״אני פה״, ודובר אנגלית מזהה את זה מיד. I was here מדבר על פעם שכבר נגמרה, ואז כל המשפט היה בעבר: That was the first time I was there."},
  {t:"past", h:"התחלתי לעבוד פה לפני שנתיים.", w:"I started working here before two years.", o:["I started working here two years ago.","I started working here before two years.","I've started working here two years ago."],
   y:"״לפני שנתיים״ באנגלית זה two years ago: קודם משך הזמן, ואחריו ago. before משמש לפני אירוע (before the meeting), לא לפני משך זמן מעכשיו. ago תמיד בא עם עבר פשוט, ולכן I've started לא מתאים כאן."},
  {t:"dur", h:"כמה זמן אתה כבר מחכה?", w:"How much time you wait?", o:["How long have you been waiting?","How much time are you waiting?","How long you are waiting?"],
   y:"כששואלים על משך באנגלית אומרים How long, לא How much time. ההמתנה התחילה בעבר ועדיין נמשכת, ולכן have been waiting. בשאלה הקרון הראשון (have) קופץ לפני מי שעושה (you). How long you are waiting שגוי כי הסדר לא התהפך."},
  {t:"ever", h:"היא נסעה לפריז (והיא עדיין שם).", w:"She's been to Paris.", o:["She's gone to Paris.","She's been to Paris.","She's went to Paris."],
   y:"רצית להגיד שהיא נסעה ועדיין שם, ולכן gone to: She's gone to Paris. המשפט שיצא, She's been to Paris, נכון בפני עצמו אבל אומר משהו אחר: שהיא ביקרה בפריז מתישהו בחיים וחזרה. בעברית ״נסעה לפריז״ יכול להיות כל אחד מהשניים, ולכן קל להתבלבל. דובר אנגלית ששומע been to יבין שהיא כבר חזרה. She's went שגוי, כי went היא הצורה השנייה, ואחרי has חייבת לבוא הצורה השלישית (gone)."},
  {t:"ever", h:"כבר סיימתי את הדוח.", w:"I've finish the report already.", o:["I've already finished the report.","I've already finish the report.","I already have finish the report."],
   y:"אחרי have בא הפועל בצורה השלישית: finished, לא finish. already (כבר) נכנסת בדרך כלל בין have לבין הצורה השלישית: I've already finished. אפשר גם בסוף המשפט: I've finished the report already."},
  {t:"dur", h:"לא ראיתי אותה הרבה זמן.", w:"I didn't see her long time.", o:["I haven't seen her for a long time.","I didn't see her long time.","I haven't saw her for a long time."],
   y:"התקופה שבה לא ראית אותה מתחילה בעבר ומגיעה עד עכשיו, ולכן משתמשים ב־haven't + הצורה השלישית: I haven't seen her. ״הרבה זמן״ כמשך הוא for a long time, עם for ועם a. בעברית אין מילה לפני ״הרבה זמן״, ולכן ישראלים משמיטים את for. דובר אנגלית ששומע I didn't see her long time יבין, אבל המשפט נשמע שבור. I haven't saw שגוי כי saw היא הצורה השנייה, ואחרי have באה השלישית (seen)."},
  {t:"past", h:"איך היה בטיול?", w:"How was in the trip?", o:["How was the trip?","How was in the trip?","How it was the trip?"],
   y:"באנגלית המשפט מדבר על הטיול עצמו: How was the trip? (איך היה הטיול?). בעברית אומרים ״איך היה בטיול״, ולכן נכנסת in מיותרת. בשאלה was קופץ לפני the trip, ולכן How it was the trip שגוי."},
  {t:"dur", h:"הוא גר בברלין שנתיים (ועכשיו כבר לא).", w:"He has lived in Berlin for two years.", o:["He lived in Berlin for two years.","He has lived in Berlin for two years.","He has live in Berlin two years."],
   y:"התקופה נגמרה, ולכן עבר פשוט: He lived... for two years. for יכול לבוא גם עם עבר פשוט, כשמדובר בתקופה סגורה. He has lived אומר שהוא עדיין גר שם, וזה לא מה שרצית להגיד."},
  {t:"dur", h:"אני רוצה ללמוד גיטרה כבר הרבה זמן.", w:"I want to learn guitar already a lot of time.", o:["I've wanted to learn the guitar for a long time.","I'm wanting to learn guitar for a long time.","I want to learn guitar since a lot of time."],
   y:"הרצון התחיל בעבר ועדיין קיים, ולכן have. want הוא פועל של מצב, ולכן הוא לא מקבל ing: wanted, ולא wanting. ״הרבה זמן״ כמשך הוא for a long time. ״כבר״ כאן לא מתורגם ל־already: היא נבלעת בתוך have ו־for."},
  {t:"past", h:"מה עשית בסוף השבוע שעבר?", w:"What have you done last weekend?", o:["What did you do last weekend?","What have you done last weekend?","What did you did last weekend?"],
   y:"last weekend הוא זמן מוגדר שכבר נגמר, ולכן עבר פשוט: What did you do last weekend? בשאלה בעבר פשוט נכנס did, והפועל חוזר לצורת הבסיס (do). What have you done last weekend סותר את עצמו: have אומר ״עד עכשיו״ ו־last weekend אומר ״אז״, ודובר אנגלית שומע את זה מיד כטעות. What did you did מסמן את העבר פעמיים, פעם ב־did ופעם בפועל."},
  {t:"ever", h:"הוא אף פעם לא היה בחו״ל.", w:"He hasn't never been to abroad.", o:["He's never been abroad.","He hasn't never been abroad.","He's never been to abroad."],
   y:"שתי בעיות. ראשונה: never כבר שלילית, ולכן בלי not. שנייה: abroad (חו״ל) באה בלי to. אומרים been abroad, אבל been to London, כי London הוא שם מקום ו־abroad היא מילה שכבר כוללת את הכיוון. hasn't never היא שלילה כפולה: או He's never been, או He hasn't been."},
  {t:"dur", h:"אנחנו חברים מהצבא.", w:"We're friends since the army.", o:["We've been friends since the army.","We're friends since the army.","We've been friends for the army."],
   y:"since מסמנת נקודת התחלה שהמשך שלה מגיע עד עכשיו, ולכן חייבים have: We've been friends. בעברית זה בהווה (״אנחנו חברים״), ולכן הראש משאיר we're. for מקבל משך ולא נקודה."},
  {t:"dur", h:"היא חולה כבר שלושה ימים.", w:"She is sick three days.", o:["She's been sick for three days.","She is sick for three days.","She's been sick since three days."],
   y:"המחלה התחילה לפני שלושה ימים ועדיין נמשכת, ולכן have been: She's been sick. be הוא פועל מצב, ולכן אין כאן ing. שלושה ימים הם משך, ולכן for three days. בעברית אומרים ״היא חולה שלושה ימים״ בהווה ובלי מילת יחס, ולכן יוצא She is sick three days, שנשמע שבור. since three days שגוי כי since מקבל נקודת התחלה (since Sunday), לא משך."},
  {t:"dur", h:"יש לי את הרכב הזה כבר חמש שנים.", w:"I have this car five years already.", o:["I've had this car for five years.","I have this car for five years.","I've been having this car for five years."],
   y:"״יש לי״ שנמשך מהעבר עד עכשיו הוא have had. זה נראה מוזר, have ואחריו had, אבל had היא פשוט הצורה השלישית של have. have במובן ״יש לי״ הוא פועל מצב, ולכן בלי ing. משך: for five years. לכן been having שגוי כאן: הוא היה אומר משהו כמו ״אני באמצע לחוות את הרכב״."},
  {t:"dur", h:"כמה זמן אתה פה? (עד עכשיו)", w:"How long are you here?", o:["How long have you been here?","How long are you here?","How much time you are here?"],
   y:"כששואלים כמה זמן עבר מאז שהגעת ועד עכשיו, צריך have: How long have you been here? How long are you here נשמע לדובר אנגלית כמו שאלה על כמה זמן אתה מתכנן להישאר (How long are you here for?), או פשוט כמו טעות."},
  {t:"dur", h:"לא אכלתי מאז הבוקר.", w:"I didn't eat since the morning.", o:["I haven't eaten since this morning.","I didn't eat since the morning.","I haven't ate since this morning."],
   y:"since מסמנת שהתקופה מתחילה בנקודה מסוימת ומגיעה עד עכשיו, ולכן haven't + הצורה השלישית: I haven't eaten since this morning. עבר פשוט (didn't eat) לא בא עם since. ״הבוקר״, של היום, הוא this morning, ולא the morning. בעברית אומרים ״לא אכלתי מאז הבוקר״ בעבר רגיל, ולכן הראש בוחר didn't. I haven't ate שגוי כי ate היא הצורה השנייה, ואחרי have באה השלישית (eaten)."},
  {t:"past", h:"חזרתי מחו״ל לפני שבוע.", w:"I came back from abroad before a week.", o:["I came back from abroad a week ago.","I came back from abroad before a week.","I've come back from abroad a week ago."],
   y:"״לפני שבוע״ באנגלית הוא a week ago: קודם משך הזמן, ואחריו ago. before a week הוא תרגום מילה במילה מעברית, ודובר אנגלית לא יבין אותו מיד, כי before משמש לפני אירוע (before the trip) ולא לפני משך זמן מעכשיו. ago מחייב עבר פשוט (came back), ולכן I've come back a week ago שגוי: have וזמן מוגדר בעבר סותרים זה את זה."},
  {t:"ever", h:"עבדת פעם עם ילדים?", w:"Have you ever work with kids?", o:["Have you ever worked with kids?","Have you ever work with kids?","Have you ever working with kids?"],
   y:"אחרי have חייבת לבוא הצורה השלישית של הפועל. בפועל רגיל כמו work, הצורה השלישית היא worked: Have you ever worked with kids? בעברית ״עבדת פעם״ הוא פשוט עבר, ולכן קל לשכוח שאחרי have הפועל משתנה. work היא צורת הבסיס, ו־working היא צורת ing, ואף אחת מהן לא באה אחרי have ever. דובר אנגלית ששומע Have you ever work יבין, אבל יזהה טעות."}
];

window.CHOOSE = [
  {t:"past", s:"I ___ to Rome last summer.", o:["went","have been","have gone"], y:"התשובה: went. בסוף המשפט יש last summer, זמן מוגדר בעבר שכבר נגמר, וכשיש זמן כזה משתמשים בעבר פשוט (go, went). have been ו־have gone לא יכולים לבוא עם זמן מוגדר בעבר, כי have אומר ״לא משנה מתי, עד עכשיו״, וזה סותר את last summer."},
  {t:"ever", s:"___ Indian food?", o:["Have you ever tried","Did you ever tried","Have you ever try"], y:"התשובה: Have you ever tried. כששואלים על ניסיון בחיים אומרים Have you ever, ואחריו הצורה השלישית: tried. ב־Have you ever try הפועל נשאר כמו במילון, וזה לא מתאים אחרי have. ב־Did you ever tried העבר מסומן פעמיים, כי אחרי did הפועל צריך לחזור לצורת המילון."},
  {t:"past", s:"When ___ you start learning English?", o:["did","have","were"], y:"התשובה: did. שאלה שמתחילה ב־When שואלת על נקודה מסוימת בזמן, ולכן היא תמיד בעבר פשוט. בשאלה בעבר פשוט נכנס did לפני מי שעושה, והפועל חוזר לצורת הבסיס: When did you start…? have לא מתאים, כי have לא הולך עם שאלה על ״מתי בדיוק״. were לא מתאים, כי start הוא פועל של פעולה ולא be."},
  {t:"past", s:"___ my keys, so I can't open the door.", o:["I've lost","I lose","I have lose"], y:"התשובה: I've lost. המשפט מדבר על תוצאה שחשובה עכשיו: איבדתי את המפתחות, ובגלל זה אני לא יכול לפתוח את הדלת עכשיו. כשהתוצאה בהווה היא העיקר, משתמשים ב־have + הצורה השלישית (lose, lost, lost). I lose הוא הווה פשוט, כמו הרגל, ו־I have lose שגוי כי אחרי have חייבת לבוא הצורה השלישית."},
  {t:"past", s:"She ___ in Berlin from 2018 to 2020.", o:["lived","has lived","has been living"], y:"התשובה: lived. from 2018 to 2020 היא תקופה סגורה: היא התחילה והסתיימה בעבר. לתקופה שנגמרה משתמשים בעבר פשוט. has lived ו־has been living היו אומרים שהיא עדיין גרה שם, וזה סותר את to 2020."},
  {t:"past", s:"We ___ at a conference two years ago.", o:["met","have met","have been meeting"], y:"התשובה: met. two years ago הוא זמן מוגדר בעבר, שנמדד מעכשיו, ו־ago תמיד בא עם עבר פשוט (meet, met). have met לא מתאים, כי have לא בא עם זמן מוגדר. have been meeting מתאר תהליך שנמשך עד עכשיו, וזה לא מה שקרה כאן: נפגשנו פעם אחת, לפני שנתיים."},
  {t:"past", s:"My mom ___ an hour ago.", o:["called","has called","has been calling"], y:"התשובה: called. an hour ago היא נקודה מסוימת בעבר (לפני שעה), ולכן עבר פשוט. has called לא יכול לבוא עם ago. has been calling היה אומר שהיא מתקשרת שוב ושוב עד עכשיו, וזה לא מה שקרה."},
  {t:"ever", s:"This is the first time I ___ sushi.", o:["have eaten","eat","ate"], y:"התשובה: have eaten. אחרי This is the first time משתמשים ב־have, כי סופרים כמה פעמים זה קרה עד עכשיו בחיים, וזו הפעם הראשונה. בעברית אומרים ״זו הפעם הראשונה שאני אוכל״ בהווה, ולכן מפתה לבחור eat, אבל באנגלית זו טעות. ate (עבר פשוט) לא מתאים, כי אין כאן אירוע שנגמר בזמן מסוים."},
  {t:"ever", s:"I ___ that book before, so I know the ending.", o:["have read","am reading","was read"], y:"התשובה: have read. זה ניסיון בחיים בלי זמן מוגדר (before = בעבר), והתוצאה חשובה עכשיו: בגלל שקראתי, אני יודע את הסוף. לכן have + הצורה השלישית (read, read, read, ובצורה השלישית נשמע ״רֶד״). am reading אומר שאני קורא עכשיו, ו־was read הוא סביל (״הספר נקרא״), ושניהם לא מתאימים."},
  {t:"past", s:"What ___ last weekend?", o:["did you do","have you done","did you did"], y:"התשובה: did you do. last weekend הוא סוף שבוע שכבר נגמר, ולכן עבר פשוט. בשאלה בעבר פשוט נכנס did, והפועל חוזר לצורת הבסיס (do). have you done לא מתאים לזמן מוגדר שנגמר, ו־did you did מסמן את העבר פעמיים."},
  {t:"dur", s:"I've been working here ___ three years.", o:["for","since","ago"], y:"התשובה: for. three years הוא משך, כלומר כמה זמן זה נמשך, ומשך באנגלית בא אחרי for. since מקבל נקודת התחלה (since 2023), ו־ago מסמן נקודה בעבר (three years ago) ובא עם עבר פשוט, לא עם have."},
  {t:"dur", s:"I've been working here ___ 2023.", o:["since","for","from"], y:"התשובה: since. 2023 היא נקודת ההתחלה, והעבודה נמשכת ממנה ועד עכשיו, ולכן since (״מאז״). for מקבל משך (for three years), לא שנה. from מתורגם מ״מ־״ בעברית, אבל באנגלית from בא בזוג עם to (from 2018 to 2020), ולא לבד כשהמשך מגיע עד היום."},
  {t:"dur", s:"I started working here three years ___.", o:["ago","before","since"], y:"התשובה: ago. ״לפני שלוש שנים״, כשמודדים מעכשיו, זה three years ago: קודם משך הזמן ואחריו ago, עם עבר פשוט (started). before משמש לפני אירוע (before the meeting) ולא לפני משך זמן מעכשיו, ולכן before three years הוא תרגום מעברית שדובר אנגלית לא יבין מיד. since לא מסיים משפט ככה."},
  {t:"dur", s:"She's been sick ___ Sunday.", o:["since","for","from"], y:"התשובה: since. Sunday (יום ראשון) היא נקודת ההתחלה של המחלה, והמחלה עדיין נמשכת, ולכן since. for היה מתאים למשך (for three days), ו־from בא בזוג עם to."},
  {t:"dur", s:"They've been married ___ ten years.", o:["for","since","during"], y:"התשובה: for. ten years הוא משך: כמה זמן הם כבר נשואים. משך בא אחרי for. since מקבל נקודה (since 2016), ו־during פירושו ״במהלך״ (during the wedding), לא ״כבר״."},
  {t:"dur", s:"I haven't seen him ___ ages.", o:["for","since","from"], y:"התשובה: for. ages פירושו ״המון זמן״, וזה משך, ולכן for ages. כשמשהו לא קרה כבר הרבה זמן משתמשים ב־haven't + הצורה השלישית, ואחריו for. since מקבל נקודה (since March), ו־from לא מתאים כאן."},
  {t:"dur", s:"We moved here five years ___.", o:["ago","before","for"], y:"התשובה: ago. ״לפני חמש שנים״ מעכשיו זה five years ago, עם עבר פשוט (moved). before לא בא אחרי משך זמן שנמדד מעכשיו, ו־for היה אומר ״במשך חמש שנים״, וזה לא מתאים לפועל move, שקורה ברגע אחד."},
  {t:"dur", s:"I've known her ___ we were kids.", o:["since","for","from"], y:"התשובה: since. since יכול לבוא גם לפני משפט שלם שמסמן נקודת התחלה: since we were kids (מאז שהיינו ילדים). המשפט הזה בעבר פשוט, והחלק הראשי (I've known her) עם have, כי ההיכרות נמשכת עד עכשיו. for צריך משך, ו־from בא בזוג עם to."},
  {t:"dur", s:"___ have you lived here?", o:["How long","How much time","When"], y:"התשובה: How long. כששואלים על משך, כמה זמן משהו נמשך, אומרים How long. How much time הוא תרגום מעברית שלא נשמע טבעי בשאלה כזו. When שואלת על נקודה בזמן (מתי), ולכן היא באה עם עבר פשוט (When did you move here?), לא עם have."},
  {t:"dur", s:"I ___ him since high school.", o:["have known","know","have been knowing"], y:"התשובה: have known. since high school מסמן נקודת התחלה שהמשך שלה מגיע עד עכשיו, ולכן חייבים have. know הוא פועל מצב (להכיר), ופעלי מצב לא באים עם ing, ולכן have known ולא have been knowing. know לבד, בהווה, לא מתאים ל־since."},
  {t:"dur", s:"I ___ for you for twenty minutes!", o:["have been waiting","am waiting","wait"], y:"התשובה: have been waiting. התחלת לחכות בעבר, אתה עדיין מחכה, ויש משך (for twenty minutes), ולכן have (״עד עכשיו״) + been waiting (״עדיין בתהליך״). am waiting מתאר רק את הרגע ולא את המשך, ו־wait (הווה פשוט) מתאר הרגל."},
  {t:"dur", s:"He ___ in Haifa for six years, and then he moved south.", o:["lived","has lived","has been living"], y:"התשובה: lived. המשך המשפט (and then he moved south) אומר שהתקופה בחיפה נגמרה, ולכן עבר פשוט, גם עם for. has lived ו־has been living היו אומרים שהוא עדיין גר בחיפה, וזה סותר את המשך המשפט."},
  {t:"dur", s:"I've had this laptop ___ I started the course.", o:["since","for","ago"], y:"התשובה: since. since יכול לבוא לפני משפט שמסמן נקודת התחלה: since I started the course (מאז שהתחלתי את הקורס). המחשב אצלי מאז ועד עכשיו, ולכן I've had. for צריך משך, ו־ago בא אחרי משך זמן ועם עבר פשוט."},
  {t:"dur", s:"It ___ all day.", o:["has been raining","rains","is raining since"], y:"התשובה: has been raining. הגשם התחיל בבוקר והוא עדיין יורד, ו־all day (כל היום) הוא משך, ולכן has (״עד עכשיו״) + been raining (״עדיין בתהליך״). rains הוא הרגל (בדרך כלל יורד גשם), ו־is raining since שגוי, כי since מחייב have."},
  {t:"ever", s:"Have you ever ___ to Japan?", o:["been","went","go"], y:"התשובה: been. אחרי Have you ever בא הפועל בצורה השלישית, ו־been to פירושו ״ביקרת שם וחזרת״, הדרך הרגילה לשאול על מקומות. went היא הצורה השנייה (עבר פשוט) ולא באה אחרי have, ו־go היא צורת הבסיס."},
  {t:"ever", s:"I've never ___ a horse.", o:["ridden","rode","ride"], y:"התשובה: ridden. אחרי have never בא הפועל בצורה השלישית. לפועל ride יש שלוש צורות: ride (בסיס), rode (עבר פשוט) ו־ridden (צורה שלישית). זו משפחת ‎-en, כמו drive, drove, driven ו־write, wrote, written."},
  {t:"ever", s:"She ___ abroad.", o:["has never been","has never went","never has be"], y:"התשובה: has never been. עם she משתמשים ב־has, אחריו never (אף פעם, בלי not), ואחריו הצורה השלישית been. abroad (חו״ל) בא בלי to. has never went שגוי כי went היא הצורה השנייה, ו־never has be שגוי גם בסדר וגם בצורה."},
  {t:"ever", s:"___ you about it?", o:["Has he ever told","Has he ever tell","Did he ever told"], y:"התשובה: Has he ever told. בשאלה על ניסיון: Has + he + ever + הצורה השלישית (tell, told, told). Has he ever tell שגוי כי אחרי has צריכה לבוא הצורה השלישית, ו־Did he ever told שגוי כי אחרי did הפועל חוזר לבסיס (tell)."},
  {t:"ever", s:"I've ___ that song before.", o:["heard","hear","heared"], y:"התשובה: heard. אחרי have בא הפועל בצורה השלישית, ולפועל hear היא heard (hear, heard, heard: הצורה השנייה והשלישית זהות). hear היא צורת הבסיס, ו־heared לא קיימת בכלל: זה ניסיון להוסיף ed לפועל חריג."},
  {t:"ever", s:"We've ___ this movie five times.", o:["seen","saw","see"], y:"התשובה: seen. אחרי have בא הפועל בצורה השלישית: see, saw, seen. saw היא הצורה השנייה, לעבר פשוט עם זמן מוגדר (I saw it yesterday), ו־see היא צורת הבסיס. five times בסוף המשפט סופר פעמים עד עכשיו, ולכן have."}
];

window.MEANING = [
  {t:"ever", e:"She's gone to Paris.", o:["היא נסעה לפריז ועדיין שם","היא ביקרה בפריז פעם וחזרה","היא תיסע לפריז בקרוב"], y:"gone to אומר שהיא נסעה לפריז ועדיין שם, ולכן היא לא כאן עכשיו. אם היא הייתה מבקרת שם וחוזרת, היינו אומרים She's been to Paris. ״היא תיסע״ היה בעתיד: She's going to Paris."},
  {t:"ever", e:"She's been to Paris.", o:["היא ביקרה בפריז מתישהו וחזרה","היא נמצאת עכשיו בפריז","היא גרה בפריז"], y:"been to מתאר ביקור שהסתיים: היא הייתה בפריז מתישהו בחיים, וחזרה. זה ניסיון בחיים, בלי זמן מוגדר. אם היא עכשיו בפריז, אומרים She's gone to Paris או She's in Paris. ״היא גרה בפריז״ הוא She lives in Paris."},
  {t:"dur", e:"I've lived here for five years.", o:["אני גר פה כבר חמש שנים, ועדיין","גרתי פה בעבר ועברתי","אני אגור פה חמש שנים"], y:"have + for אומר שהמגורים התחילו לפני חמש שנים ונמשכים עד עכשיו: אני עדיין גר פה. אם המגורים היו נגמרים, היינו אומרים בעבר פשוט: I lived there for five years. ״אני אגור פה חמש שנים״, על העתיד, הוא I'll live here for five years."},
  {t:"dur", e:"I lived there for five years.", o:["גרתי שם חמש שנים, וזה נגמר","אני עדיין גר שם","אני מתכנן לגור שם"], y:"עבר פשוט + for מתאר תקופה סגורה: גרתי שם חמש שנים, והתקופה הזאת נגמרה. אם הייתי עדיין גר שם, היינו אומרים I've lived there for five years."},
  {t:"dur", e:"How long are you here for?", o:["כמה זמן אתה מתכנן להישאר?","כמה זמן אתה כבר פה?","למה אתה פה?"], y:"are you here for שואלת קדימה, על התוכנית. כדי לשאול אחורה אומרים How long have you been here? ההבדל הוא במילה אחת: are מסתכל קדימה, ו־have been מסתכל אחורה."},
  {t:"dur", e:"How long have you been here?", o:["כמה זמן אתה כבר פה?","כמה זמן תישאר פה?","באיזו שעה הגעת?"], y:"have been שואל על כל הזמן מהרגע שהגעת ועד עכשיו: כמה זמן אתה כבר פה. כדי לשאול על התוכנית קדימה אומרים How long are you here for? וכדי לשאול על שעת ההגעה עצמה אומרים When did you arrive?"},
  {t:"past", e:"I've lost my keys.", o:["איבדתי, ועדיין אין לי אותם","איבדתי פעם בעבר ומצאתי","אני מאבד מפתחות הרבה"], y:"have + lost מדגיש את התוצאה עכשיו: המפתחות אבודים, ואין לי אותם כרגע. אם הייתי מספר על אירוע שנגמר, ואולי כבר מצאתי אותם, הייתי אומר I lost my keys last week."},
  {t:"ever", e:"I've never tried it.", o:["אף פעם בחיים לא ניסיתי","באותה פעם לא ניסיתי","אני לא רוצה לנסות"], y:"never עם have מדבר על כל החיים עד עכשיו: אף פעם בחיים לא ניסיתי. אם מדובר בהזדמנות מסוימת אחת שבה לא ניסיתי, אומרים בעבר פשוט: I didn't try it. ״אני לא רוצה לנסות״ הוא I don't want to try it."},
  {t:"ever", e:"I didn't try it.", o:["באותה פעם מסוימת לא ניסיתי","אף פעם בחיים לא ניסיתי","אני עדיין מנסה"], y:"עבר פשוט (didn't try) מדבר על הזדמנות מסוימת אחת שנגמרה, למשל במסיבה אתמול: לא ניסיתי. כדי להגיד ״אף פעם בחיים״ אומרים I've never tried it. ״אני עדיין מנסה״ הוא I'm still trying."},
  {t:"dur", e:"We've been friends since the army.", o:["אנחנו חברים מהצבא ועד היום","היינו חברים בצבא ונפרדנו","נהיה חברים אחרי הצבא"], y:"have + since אומר שהחברות התחילה בצבא ונמשכת עד היום. אם החברות הייתה נגמרת, היינו אומרים בעבר פשוט: We were friends in the army."},
  {t:"dur", e:"He was the team leader for two years.", o:["הוא היה ראש צוות, וכבר לא","הוא עדיין ראש הצוות","הוא יהיה ראש צוות"], y:"עבר פשוט + for מתאר תקופה סגורה: הוא היה ראש צוות שנתיים, והתפקיד הזה נגמר. אם הוא עדיין ראש הצוות, אומרים He's been the team leader for two years. ״הוא יהיה ראש צוות״ הוא He'll be the team leader."},
  {t:"dur", e:"He's been the team leader for two years.", o:["הוא ראש הצוות כבר שנתיים, ועדיין","הוא היה ראש צוות בעבר","הוא יהיה ראש צוות שנתיים"], y:"have + for אומר שהתפקיד התחיל לפני שנתיים ונמשך עד עכשיו: הוא עדיין ראש הצוות. אם התפקיד היה נגמר, היינו אומרים He was the team leader for two years."},
  {t:"past", e:"I started two years ago.", o:["התחלתי בנקודה לפני שנתיים","אני מתחיל כבר שנתיים","אתחיל בעוד שנתיים"], y:"ago עם עבר פשוט מסמן נקודה אחת בעבר, שנמדדת מעכשיו: ההתחלה הייתה לפני שנתיים. כדי לתאר את כל הזמן מאז ועד עכשיו אומרים I've been doing it for two years. ״אתחיל בעוד שנתיים״ הוא I'll start in two years."},
  {t:"ever", e:"This is the first time I've been here.", o:["אני פה לראשונה בחיים","הייתי פה פעם אחת בעבר","זו הפעם האחרונה שאני פה"], y:"אחרי the first time באה הצורה עם have, כי סופרים כמה פעמים זה קרה עד עכשיו: זו הפעם הראשונה שאני כאן בחיים. ״הפעם האחרונה״ היה the last time."},
  {t:"past", e:"Have you finished?", o:["סיימת? (המצב עכשיו)","תסיים בקרוב?","סיימת אתמול?"], y:"have שואל על המצב עכשיו: סיימת? כלומר האם זה כבר גמור. על יום מסוים שנגמר שואלים בעבר פשוט: Did you finish yesterday? ועל העתיד: Will you finish soon?"},
  {t:"ever", e:"I've been to London twice.", o:["ביקרתי בלונדון פעמיים בחיים","גרתי בלונדון שנתיים","אני נוסע ללונדון פעמיים בשנה"], y:"been to + twice מתאר שני ביקורים בלונדון, מתישהו בחיים: ניסיון. ״גרתי שם שנתיים״ היה I lived there for two years, ו״אני נוסע פעמיים בשנה״ היה I go to London twice a year."}
];

window.SCENE = {
  who: "Emma · Nova Labs",
  q: [
    {e:"So, tell me a little about yourself. How long have you been working in education?", h:"ספר כמה זמן אתה עובד בחינוך.", m:"I've been working in education for three years. I've taught math and special education."},
    {e:"Have you ever worked with AI tools before?", h:"ספר אם עבדת עם כלי AI, ובאילו.", m:"Yes, I have. I've used n8n and Make for a few projects."},
    {e:"When did you start building automations?", h:"ספר מתי התחלת לבנות אוטומציות.", m:"I started about a year ago, when I joined a course."},
    {e:"Have you ever given a presentation in English?", h:"ספר אם הצגת פעם מצגת באנגלית.", m:"Not yet, but I've presented in Hebrew many times."},
    {e:"What's the most interesting project you've worked on?", h:"ספר על פרויקט מעניין שעבדת עליו, ומה קרה בו.", m:"I built an automation for teachers. It took two weeks, and it saved them a lot of time."},
    {e:"How long have you been learning English?", h:"ספר כמה זמן אתה לומד אנגלית.", m:"I've been learning English since school, but I've only started practicing speaking recently."}
  ]
};

window.GLOSS = {
  v3: ["הצורה השלישית (V3)","הצורה של הפועל שבאה אחרי have. בפעלים רגילים היא מסתיימת ב־ed (worked), ולפעלים חריגים יש צורה משלהם (been, seen, written). בספרי דקדוק קוראים לה past participle."],
  v2: ["הצורה השנייה (V2)","צורת העבר הפשוט: went, saw, worked. היא באה לבד, בלי have ובלי did: I saw her yesterday. בשאלה ובשלילה did לוקח את העבר, והפועל חוזר לבסיס: Did you see her? I didn't see her."],
  base: ["צורת בסיס","הפועל כמו שהוא מופיע במילון, בלי תוספות: go, eat, work. היא באה אחרי do, does, did, will, can ו־to."],
  pp: ["present perfect","השם בספרים למבנה have + V3, כמו I've been. אצלנו זה ״קרון have״: מתישהו, או מאז, ועד עכשיו."],
  ppc: ["present perfect continuous","have + been + ing, כמו I've been working here for three years. משהו שהתחיל בעבר, נמשך עד עכשיו ועדיין בתהליך. מתאים במיוחד עם for ו־since, ולשאלה How long have you been…?"],
  pst: ["past simple (עבר פשוט)","I went, I worked, I was. לאירוע שקרה ונגמר בזמן מסוים בעבר (yesterday, last week, in 2019, two days ago). שאלה ושלילה בעזרת did: Did you go? I didn't go."],
  chunk: ["גוש","צירוף מילים שדוברי אנגלית אומרים כיחידה אחת, כמו Have you ever…? לומדים אותו שלם, משתמשים בו מיד, ורק אחר כך מבינים איך הוא בנוי."],
  contr: ["קיצור","חיבור של שתי מילים למילה אחת בדיבור: I have ← I've, has not ← hasn't. נשמע טבעי ושוטף יותר, וקל יותר להגות."],
  state: ["פועל מצב","פועל שמתאר מצב ולא פעולה: know, have (במובן יש לי), like, want, be. לא בא עם ing."],
  shadow: ["Shadowing","שומעים משפט וחוזרים עליו בקול מיד, באותו קצב ובאותה מנגינה, כמו צל. לא מתרגמים בראש, רק מחקים. כך בונים הגייה, מנגינה של משפט ושטף, והפה מתרגל לצורות לפני שצריך אותן בשיחה."],
  srs: ["חזרה מרווחת","מה שטעית בו חוזר אליך אחרי יום, ואז אחרי 3 ימים, שבוע ויותר. כל פעם שאתה צודק המרווח גדל. כך הזיכרון נבנה בלי שינון."]
};

/* Unit 3 was the first unit built, before there was a list of units. Its parts keep their own globals (V3 and GLOSS are
   used by the forms page and the glossary), its gap-fill, meaning and trap cards keep their original keys (type:index,
   with no unit id), and it joins the unit list here. */
window.UNITS = window.UNITS || [];
window.UNITS.push(Object.assign({}, window.UNIT, {
  world: 3, order: 1, legacy: true, forms: true, mission: "u3",
  coach: "World 3 (B1), unit 'Talking about my experience': present perfect for life experience (Have you ever…? I've never…), switching to past simple for details with a specific time (I went there in 2019), and duration with for / since / ago (I've been working here for three years).",
  tools: window.TOOLS, traps: window.TRAPS, choose: window.CHOOSE, meaning: window.MEANING,
  scene: Object.assign({}, window.SCENE, {
    intro: "ענה לאמה כמו שאתה יכול עכשיו, גם אם לא בטוח. אין ציון. בסוף היחידה נשווה בין התשובות של עכשיו לתשובות של אחר כך.",
    after: "שים לב לקרונות בתשובות לדוגמה: have בפתיחה, עבר פשוט כשיש זמן, ו־for או since כשמדברים על משך."
  })
}));
(function(){
  const H = {ever:["ניסיון בחיים, בלי זמן מוגדר? have + הצורה השלישית","שאלה: Have you ever + הצורה השלישית?","אף פעם: I've never + הצורה השלישית, בלי not"],
    past:["יש זמן מוגדר בעבר (yesterday, last week, in 2019, ago) או שאלה עם When? עבר פשוט, כלומר הצורה השנייה","שאלה או שלילה בעבר פשוט: did + צורת בסיס","אין זמן, ומדובר על מתישהו עד היום? have + הצורה השלישית"],
    dur:["התחיל בעבר ועדיין נמשך? have been + ing","פועל מצב (know, have, be, want)? have + הצורה השלישית, בלי ing","משך זמן: for. נקודת התחלה: since","״לפני״ מעכשיו: ago, עם עבר פשוט"]};
  window.TOOLS.forEach(t => { if (!t.hint) t.hint = H[t.id]; });
})();
