/* World 1, unit 1: introducing yourself with be (am, is, are), questions and negatives with be. */
window.UNITS = window.UNITS || [];
window.UNITS.push({
  id: "u1a", world: 1, order: 1,
  chapter: "עולם 1 · נחיתה",
  title: "להציג את עצמי",
  story: "נחתת בניו יורק. בביקורת הגבולות, בתור למונית ובלובי של המלון כולם שואלים מי אתה, מאיפה אתה ומה אתה עושה. בסוף היחידה תענה בביטחון, ותשאל בחזרה.",
  goals: [
    "להגיד מי אתה, מאיפה ומה אתה עושה: I'm Daniel. I'm from Israel. I'm a teacher.",
    "לתאר אנשים, מקומות והרגשות: She's tired. They're at work. It's cold.",
    "לשאול עם be ולענות בקצרה: Are you…? Where are you from? Yes, I am.",
    "להגיד מה לא נכון: I'm not… / It isn't… / They aren't…"
  ],
  coach: "World 1 (A1), unit 'Introducing yourself': the verb be in the present (I'm, you're, he's, she's, it's, we're, they're), with jobs (I'm a teacher), age (I'm 34), feelings (I'm cold), places and weather (It's hot); questions with be (Are you…? Where are you from? How old are you?), short answers (Yes, I am. No, she isn't.) and negatives (I'm not, isn't, aren't). Typical Hebrew-speaker errors: dropping be (She very tired), 'I'm teacher' without a, 'It's cold to me', 'I have 34 years', 'Do you are…', 'Yes, I'm.'",
  ctx: {work:"עבודה",tech:"טכנולוגיה",travel:"טיולים",food:"אוכל",home:"בית ומשפחה",friends:"חברים",fun:"פנאי",feel:"רגשות",learn:"לימודים",daily:"יומיום"},
  mission: "w1",
  tools: [
  {
    id: "be1",
    name: "מי ומה: am, is, are",
    tag: "I'm… / She's… / They're…",
    dis: ["am","is","are","have"],
    goal: "לתאר מי אתה, מה אתה, איפה אתה ואיך אתה מרגיש.",
    train: [["I'm","be","אני + am"],["a","rest","אחד"],["teacher","rest","מה"]],
    hint: ["אין פעולה במשפט (אני מורה, היא עייפה, קר)? אז הפועל הוא be","I am · he / she / it is · you / we / they are","מקצוע: I'm a teacher (עם a). גיל: I'm 34. הרגשה: I'm cold"],
    chunks: [
      {e:"I'm … (name)", h:"אני …", n:"אפשר לומר גם My name is …. בהיכרות רגילה I'm … קצר וטבעי יותר."},
      {e:"I'm from …", h:"אני מ… (מאיפה)", n:"from ואחריו עיר או מדינה, בלי the: I'm from Haifa. I'm from Israel."},
      {e:"I'm a / an … (job)", h:"אני … (מקצוע)", n:"לפני מקצוע באה a, ולפני צליל של תנועה an."},
      {e:"I'm 34.", h:"אני בן 34.", n:"גיל אומרים עם be (״אני 34״), לא עם have. אין צורך להוסיף years old."},
      {e:"I'm cold / hungry / tired.", h:"קר לי / אני רעב / אני עייף.", n:"הרגשות באות ישר אחרי I'm, בלי ״לי״ ובלי have."},
      {e:"She's … / He's … / It's …", h:"היא … / הוא … / זה …", n:"he לגבר, she לאישה, ו־it לדבר, לחיה, למזג אוויר או לשעה."},
      {e:"We're … / They're …", h:"אנחנו … / הם …", n:"שתיהן מתחברות עם are: we are, they are."},
      {e:"It's cold. / It's late.", h:"קר. / מאוחר.", n:"בעברית מספיק ״קר״ או ״מאוחר״. באנגלית חייבים לפתוח ב־It, גם כשאין לו תרגום."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "be הוא הפועל ״להיות״. בעברית בהווה אין לו מילה: אומרים ״אני מורה״, ״היא עייפה״, ״קר״. באנגלית לכל משפט חייב להיות פועל, ולכן כשאין פעולה, כשרק אומרים מי, מה, איפה או איך משהו, הפועל הוא be: I'm a teacher. She's tired. It's cold.",
        "זה החלק הכי בסיסי ברכבת: אם אין פועל אחר במשפט, be הוא הקטר."
      ]},
      {h:"איך בונים את זה", p:[
        "§I am · you are · he / she / it is · we are · they are",
        "לכל מי שעושה יש צורה משלו. עם I תמיד am. עם he, she, it, או עם אדם אחד או דבר אחד, תמיד is. עם you, we, they, או עם כמה אנשים או דברים, תמיד are. שים לב: you תמיד עם are, גם כשמדברים לאדם אחד.",
        "בדיבור כמעט תמיד מקצרים: I'm, you're, he's, she's, it's, we're, they're. זה נשמע טבעי, וגם קל יותר להגות.",
        "שם של אדם או דבר בא עם אותה צורה כמו he, she, it: My brother is 25. The coffee is hot. וברבים כמו they: The kids are at school.",
        "הסימן 's אחרי שם יכול להיות שני דברים. Dana's tired הוא קיצור של Dana is tired (דנה עייפה). Dana's car הוא ״הרכב של דנה״. איך יודעים? אם אחריו בא תיאור או מקום, זה is. אם אחריו בא דבר ששייך לה, זה ״של״."
      ]},
      {h:"מתי משתמשים ב־be", p:[
        "מי אני ומה אני: I'm Daniel (אני דניאל). I'm a teacher (אני מורה). She's my manager (היא המנהלת שלי).",
        "מאיפה: I'm from Israel (אני מישראל). They're from London (הם מלונדון).",
        "גיל: I'm 34 (אני בן 34), או I'm 34 years old. לא I have 34, כי גיל לא ״יש לי״ אלא ״אני״. ולא I'm 34 years בלי old.",
        "הרגשה ומצב: I'm tired (אני עייף). I'm hungry (אני רעב). I'm sick (אני חולה). She's happy (היא שמחה).",
        "איפה מישהו נמצא: She's at work (היא בעבודה). We're at the airport (אנחנו בשדה התעופה). The kids are at school (הילדים בבית הספר).",
        "איך דבר נראה או מרגיש: It's big (זה גדול). The food is amazing (האוכל מדהים). My phone is old (הטלפון שלי ישן)."
      ]},
      {h:"קר לי, חם לי, רעב לי", p:[
        "בעברית אומרים ״קר לי״, עם ״לי״. באנגלית אומרים I'm cold: ״אני קר״, במובן ״אני מרגיש קור״. It's cold to me שגוי.",
        "שים לב: I have a cold פירושו ״אני מצונן״, ולא ״קר לי״. זו טעות שיכולה ליצור אי־הבנה מצחיקה.",
        "באותו אופן: I'm hot (חם לי), I'm hungry (אני רעב), I'm thirsty (אני צמא)."
      ]},
      {h:"It: המילה שאין בעברית", p:[
        "בעברית אפשר לומר ״קר״, ״מאוחר״ או ״רעיון טוב!״ בלי שום מילה לפני. באנגלית כל משפט חייב להתחיל במילה שעומדת במקום של ״מי״. כשאין מישהו אמיתי, שמים שם It: It's cold. It's late. It's five o'clock. It's a good idea.",
        "Is cold או Is a good idea בלי It נשמעים לדובר אנגלית כמו משפט שבור."
      ]},
      {h:"a לפני מקצוע", p:[
        "כשאומרים מה מישהו עושה בעבודה, באה a לפני המקצוע: I'm a teacher. She's a nurse. לפני מילה שמתחילה בצליל של תנועה באה an: She's an engineer (״אֶנג׳יניר״). He's an artist (״אַרטיסט״). קובע הצליל, לא האות.",
        "בעברית אין מילה כזו, ולכן ישראלים אומרים I'm teacher. דובר אנגלית יבין, אבל ישמע מיד שזו טעות.",
        "ברבים אין a, כי a פירושה ״אחד״: We're teachers. They're engineers."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אין be בהווה, ולכן הראש פשוט משמיט אותו: She very tired. I teacher. My brother 25. זו כנראה הטעות הנפוצה ביותר בתחילת הדרך.",
        "הפתרון הוא הרגל אחד: בכל משפט לשאול ״איפה הפועל?״. אם אין פעולה, הפועל הוא be."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "I have 34 years: השומע יחשוב על תקופה, למשל 34 שנות ניסיון, ולא על הגיל שלך. גיל הוא I'm 34.",
        "It's cold to me: השומע יבין בקושי, ואולי יחשוב שאתה מדבר על יחס קר. אומרים I'm cold.",
        "I'm boring: השומע ישמע ״אני משעמם״. ״משעמם לי״ הוא I'm bored."
      ]}
    ],
    bridges: [
      {h:"אני מורה", e:"I'm a teacher.", n:"שני דברים שאין בעברית: הפועל am (בתוך I'm), ו־a לפני מקצוע."},
      {h:"קר לי", e:"I'm cold.", n:"אתה הוא מי שמרגיש קור, ולכן המשפט מתחיל ב־I. התרגום המילולי It's cold to me לא קיים."},
      {h:"קר (היום)", e:"It's cold (today).", n:"כאן מדברים על מזג האוויר ולא עליך, ולכן It's. ״קר״ לבד לא יכול להיות משפט באנגלית."},
      {h:"אני בן 34", e:"I'm 34.", n:"גיל באנגלית הוא משהו שאתה, ולא משהו שיש לך. לכן am ולא have."},
      {h:"זה רעיון טוב", e:"It's a good idea.", n:"״זה״ ו״זו״ הם It's, ולפני תיאור של דבר אחד באה a."},
      {h:"אתה צודק", e:"You're right.", n:"״צודק״ בעברית הוא פועל, ובאנגלית הוא תיאור, right. לכן צריך לפניו are."},
      {h:"אני מתעניין ב…", e:"I'm interested in…", n:"interested הוא מה שאתה מרגיש. interesting הוא ״מעניין״, משהו שגורם לאחרים להתעניין. אחרי interested תמיד in."}
    ],
    pairs: [
      {a:["I'm cold.","קר לי."], b:["It's cold.","קר (בחוץ, בחדר)."], w:"I'm cold מדבר על מה שאתה מרגיש. It's cold מדבר על מזג האוויר או על המקום."},
      {a:["I'm cold.","קר לי."], b:["I have a cold.","אני מצונן."], w:"I'm cold אומר איך אתה מרגיש עכשיו: קר לך, ואולי כדאי לסגור חלון. I have a cold היא מחלה: יש לך הצטננות, עם נזלת ושיעול. המילה cold זהה, וכל ההבדל הוא בין am לבין have a."},
      {a:["I'm interested.","אני מתעניין, זה מעניין אותי."], b:["I'm interesting.","אני מעניין (אנשים מתעניינים בי)."], w:"interested מתאר מה שאתה מרגיש. interesting מתאר משהו שמעורר עניין אצל אחרים."},
      {a:["She's a teacher.","היא מורה."], b:["She's the teacher.","היא המורה (המסוימת)."], w:"a מציינת מקצוע או אחת מרבות. the מציינת מישהי מסוימת שכולם יודעים על מי מדובר."}
    ],
    examples: [
      {e:"I'm Daniel, and I'm from Israel.", h:"אני דניאל, ואני מישראל.", c:"friends"},
      {e:"I'm a teacher.", h:"אני מורה.", c:"work", n:"לפני מקצוע של אדם אחד תמיד בא a (או an). בעברית אומרים רק ״מורה״, ולכן קל לשכוח אותו."},
      {e:"She's an engineer.", h:"היא מהנדסת.", c:"work", n:"an ולא a, כי engineer מתחילה בצליל של תנועה (״אֶ״)."},
      {e:"We're from Tel Aviv.", h:"אנחנו מתל אביב.", c:"travel"},
      {e:"They're my parents.", h:"הם ההורים שלי.", c:"home"},
      {e:"It's cold today.", h:"קר היום.", c:"daily", n:"בעברית מספיק ״קר היום״. באנגלית חייב לבוא משהו לפני is, ועל מזג אוויר זה תמיד It."},
      {e:"I'm cold.", h:"קר לי.", c:"feel", n:"״קר לי״ הוא I'm cold, כלומר ״אני קר״ מילה במילה. It's cold אומר שקר בחוץ או בחדר, ו־to me לא מוסיפים."},
      {e:"I'm hungry.", h:"אני רעב.", c:"food"},
      {e:"He's tired.", h:"הוא עייף.", c:"feel"},
      {e:"The coffee is hot.", h:"הקפה חם.", c:"food"},
      {e:"My brother is 25.", h:"אחי בן 25.", c:"home", n:"גיל אומרים עם be: אחי ״הוא״ 25. לא has 25."},
      {e:"I'm 34 years old.", h:"אני בן 34.", c:"friends", a:["I'm 34."]},
      {e:"You're late!", h:"איחרת!", c:"daily", n:"בעברית ״איחרת״ הוא פועל. באנגלית אומרים ״אתה מאוחר״: late הוא תיאור, ולכן צריך לפניו are."},
      {e:"It's five o'clock.", h:"השעה חמש.", c:"daily"},
      {e:"The museum is closed on Mondays.", h:"המוזיאון סגור בימי שני.", c:"travel"},
      {e:"We're at the airport.", h:"אנחנו בשדה התעופה.", c:"travel"},
      {e:"She's at work.", h:"היא בעבודה.", c:"work"},
      {e:"The kids are at school.", h:"הילדים בבית הספר.", c:"home"},
      {e:"This app is really useful.", h:"האפליקציה הזאת ממש שימושית.", c:"tech"},
      {e:"My phone is old.", h:"הטלפון שלי ישן.", c:"tech"},
      {e:"It's my first time in New York.", h:"זו הפעם הראשונה שלי בניו יורק.", c:"travel"},
      {e:"I'm happy to be here.", h:"אני שמח להיות פה.", c:"feel"},
      {e:"They're very friendly.", h:"הם מאוד חביבים.", c:"friends"},
      {e:"The food here is amazing.", h:"האוכל כאן מדהים.", c:"food", n:"the food here הוא דבר אחד (it), ולכן is."},
      {e:"My English is okay, but I'm a bit nervous.", h:"האנגלית שלי בסדר, אבל אני קצת לחוץ.", c:"learn"},
      {e:"He's my manager.", h:"הוא המנהל שלי.", c:"work"},
      {e:"It's a small company.", h:"זו חברה קטנה.", c:"work", n:"על דבר או מקום, גם ״זו״ וגם ״זה״ הם It's. אין באנגלית זכר ונקבה לדברים."},
      {e:"The weather is perfect.", h:"מזג האוויר מושלם.", c:"fun"},
      {e:"We're ready.", h:"אנחנו מוכנים.", c:"daily"},
      {e:"My sister is a nurse.", h:"אחותי אחות.", c:"home"},
      {e:"It's expensive.", h:"זה יקר.", c:"food"},
      {e:"I'm in the lobby.", h:"אני בלובי.", c:"travel"},
      {e:"You're right.", h:"אתה צודק.", c:"friends", n:"בעברית ״צודק״ הוא פועל. באנגלית right הוא תיאור (״נכון״), ולכן צריך לפניו are."},
      {e:"That's a great idea.", h:"זה רעיון מעולה.", c:"work", n:"That's הוא הקיצור של That is. ככה מגיבים למשהו שמישהו אמר הרגע."},
      {e:"I'm interested in AI.", h:"אני מתעניין ב־AI.", c:"tech", n:"interested הוא מי שמרגיש עניין (מתעניין). interesting הוא מי או מה שמעורר עניין (מעניין)."},
      /* richer words, the same grammar */
      {e:"The project is behind schedule.", h:"הפרויקט בפיגור בלוח הזמנים.", c:"work", r:1},
      {e:"Our biggest challenge is time.", h:"האתגר הכי גדול שלנו הוא זמן.", c:"work", r:1},
      {e:"I'm responsible for the new system.", h:"אני אחראי על המערכת החדשה.", c:"work", r:1, n:"״אחראי״ הוא תיאור של אדם, ולכן צריך am לפניו."},
      {e:"The children are curious about everything.", h:"הילדים סקרנים לגבי הכול.", c:"learn", r:1},
      {e:"Her explanation is clear and simple.", h:"ההסבר שלה ברור ופשוט.", c:"learn", r:1},
      {e:"The flights are unusually expensive this week.", h:"הטיסות יקרות במיוחד השבוע.", c:"travel", r:1},
      {e:"We're ready for the presentation.", h:"אנחנו מוכנים למצגת.", c:"work", r:1},
      {e:"The password is too short.", h:"הסיסמה קצרה מדי.", c:"tech", r:1},
      {e:"He's a reliable colleague.", h:"הוא עמית שאפשר לסמוך עליו.", c:"work", r:1},
      {e:"The neighborhood is quiet at night.", h:"השכונה שקטה בלילה.", c:"home", r:1},
      {e:"I'm a bit nervous about the interview.", h:"אני קצת לחוץ לקראת הריאיון.", c:"feel", r:1},
      {e:"The instructions are in the attached file.", h:"ההוראות בקובץ המצורף.", c:"tech", r:1}
    ]
  },
  {
    id: "beq",
    name: "שאלות ושלילה עם be",
    tag: "Are you…? / I'm not…",
    goal: "לשאול שאלות עם be, לענות בקצרה, ולהגיד מה לא נכון.",
    train: [["Are","be","be קפץ קדימה"],["you","subj","מי"],["from","rest","השאר"],["Israel?","rest","השאר"]],
    hint: ["שאלה עם be: be קופץ לפני מי שעושה: Are you…? Is she…?","מילת שאלה באה ראשונה: Where are you from?","שלילה: not אחרי be: I'm not, isn't, aren't. בלי do"],
    dis: ["do","does","no","don't"],
    chunks: [
      {e:"Are you …?", h:"אתה …? (שאלה)", n:"אחריו תיאור, מקום או מקצוע: Are you tired? או Are you a student? אבל לפני פועל רגיל לא אומרים Are you אלא Do you."},
      {e:"Is it …?", h:"זה …? (שאלה)", n:"לשאלות על דבר, מחיר, מרחק או שעה: Is it far? Is it expensive?"},
      {e:"Where are you from?", h:"מאיפה אתה?", n:"בעברית ״מ…״ צמוד ל״איפה״ ובא בהתחלה. באנגלית from עובר לסוף השאלה."},
      {e:"What's your name?", h:"מה השם שלך?"},
      {e:"How old are you?", h:"בן כמה אתה?", n:"old כאן לא אומר ״זקן״. How old הוא פשוט ״בן כמה״."},
      {e:"How are you? I'm fine, thanks.", h:"מה שלומך? בסדר, תודה.", n:"זו שאלת נימוס, ולכן עונים בקצרה, גם ביום פחות טוב. אפשר להחזיר: And you?"},
      {e:"I'm not … / It isn't … / They aren't …", h:"אני לא … / זה לא … / הם לא …", n:"not בא תמיד אחרי am, is או are. בדיבור מקצרים: isn't, aren't. ל־am not אין קיצור כזה, ולכן אומרים I'm not."},
      {e:"Yes, I am. / No, I'm not.", h:"כן. / לא. (תשובה קצרה)"}
    ],
    sections: [
      {h:"שאלה: be קופץ קדימה", p:[
        "כדי לשאול עם be, מחליפים מקום: be עובר לפני מי שעושה. You are tired ← Are you tired? וכך גם She is at home ← Is she at home? לא מוסיפים שום מילה, רק משנים את הסדר.",
        "בעברית שאלה היא אותו משפט עם מנגינה של שאלה: ״אתה עייף?״. באנגלית סדר המילים משתנה. זה החוק הראשון של שאלות, והוא חוזר בכל רמה: הקרון הראשון קופץ קדימה.",
        "איך זה נשמע: בשאלה של כן או לא הקול עולה בסוף (Are you tired?). בשאלה שמתחילה במילת שאלה הקול דווקא יורד בסוף (Where are you from?).",
        "יש גם שאלה עם ״לא״. המילה המקוצרת קופצת כולה קדימה: Aren't you tired? (אתה לא עייף?) Isn't it late? (לא מאוחר?)"
      ]},
      {h:"שאלה עם מילת שאלה", p:[
        "מילת השאלה באה ראשונה, ואחריה be ואז מי שעושה: Where are you from? What's your name? How old is your son? Who is that man?",
        "§Where / What / How / Who + be + מי + השאר?",
        "בעברית ״מאיפה אתה?״ ו״אתה מאיפה?״ שתיהן טבעיות. באנגלית רק Where are you from?"
      ]},
      {h:"שלילה: not אחרי be", p:[
        "not (״לא״) בא מיד אחרי am, is או are: I'm not tired (אני לא עייף). She isn't at work (היא לא בעבודה). They aren't ready (הם לא מוכנים).",
        "בדיבור מקצרים: is not ← isn't, are not ← aren't. אפשר גם she's not ו־they're not, ושתי הדרכים טבעיות.",
        "עם I אין קיצור של am not: אומרים I'm not. I amn't לא קיים."
      ]},
      {h:"תשובות קצרות", p:[
        "על שאלה עם be עונים בקצרה עם be: Are you ready? Yes, I am. או No, I'm not. Is it far? Yes, it is. או No, it isn't.",
        "בתשובה חיובית לא מקצרים: Yes, I am, ולא Yes, I'm. Yes, it is, ולא Yes, it's. הקיצור נשמע חלש, והוא חייב שתבוא אחריו עוד מילה (I'm ready). בתשובה קצרה am היא המילה האחרונה, ולכן אומרים אותה במלואה."
      ]},
      {h:"בלי do עם be", p:[
        "עם be לא משתמשים ב־do, לא בשאלה ולא בשלילה: Are you tired? I'm not sure. Do you are tired? ו־I don't sure שגויים.",
        "do שייך לכל שאר הפעלים: Do you like coffee? I don't know. את זה נלמד ביחידה ״לשאול שאלות״. בינתיים מספיקה בדיקה אחת: חפש במשפט החיובי am, is או are. מצאת? המילה הזאת עוברת קדימה בשאלה, ומקבלת not בשלילה. לא מצאת? צריך את do."
      ]},
      {h:"כמה זה עולה? מה השעה?", p:[
        "שתי שאלות יומיומיות בנויות עם be: How much is it? (כמה זה עולה?) What time is it? (מה השעה?).",
        "אפשר גם How much does it cost? עם הפועל cost, אבל How much is it? קצרה ונפוצה יותר בחנות."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית שאלה לא משנה את סדר המילים, ולכן יוצא You are from Israel? עם מנגינה של שאלה. בדיבור אמריקאי לפעמים שומעים את זה, אבל רק כהפתעה (״רגע, אתה מישראל?״). השאלה הרגילה היא Are you from Israel?",
        "״לא״ בעברית הוא מילה אחת לכל דבר, ולכן יוצא I no ready. עם be השלילה היא תמיד not, והיא תמיד באה אחרי be."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "Where you are from?: השומע יבין, אבל ישמע שהסדר נשאר של עברית. אומרים Where are you from?",
        "How many years do you have?: השומע לא יבין ששאלת על גיל. אומרים How old are you?"
      ]}
    ],
    bridges: [
      {h:"אתה מישראל?", e:"Are you from Israel?", n:"אותן מילים כמו במשפט הרגיל You are from Israel, רק ש־are עבר לפני you."},
      {h:"מאיפה אתה?", e:"Where are you from?", n:"בעברית ״מ״ דבוקה ל״איפה״. באנגלית מפרידים: Where בהתחלה, ו־from מחכה לסוף."},
      {h:"אני לא בטוח", e:"I'm not sure.", n:"sure (בטוח) הוא תיאור ולא פועל, ולכן am עם not. don't בא רק לפני פועל."},
      {h:"כמה זה עולה?", e:"How much is it?", n:"much כי מדובר בכסף, ו־is עבר לפני it. זו השאלה הקצרה והרגילה בחנות."},
      {h:"מה השעה?", e:"What time is it?", n:"What time (איזו שעה) בא כיחידה אחת בהתחלה. אחריו is it, ולא the."},
      {h:"כן (תשובה קצרה)", e:"Yes, I am.", n:"חוזרים על ה־am מהשאלה Are you…?, במלואו. Yes, I'm נשמע כאילו נקטעת באמצע."}
    ],
    pairs: [
      {a:["Are you tired?","אתה עייף? (שאלה רגילה)"], b:["You're tired?","אתה עייף?! (הפתעה)"], w:"בשאלה רגילה are בא לפני you. כשמשאירים את הסדר הרגיל ורק מעלים את הקול, זה נשמע כמו ״רגע, באמת?״."},
      {a:["I'm not ready.","אני לא מוכן."], b:["I don't know.","אני לא יודע."], w:"ready הוא תיאור, ולכן am ואחריו not. know הוא פועל, ולכן השלילה שלו היא don't."},
      {a:["Yes, I am.","כן. (התשובה ל־Are you tired?)"], b:["Yes, I do.","כן. (התשובה ל־Do you work here?)"], w:"התשובה הקצרה חוזרת על המילה הראשונה מהשאלה: שאלו Are, עונים am. שאלו Do, עונים do."},
      {a:["How old are you?","בן כמה אתה?"], b:["How are you?","מה שלומך?"], w:"old אחרי How שואל על גיל, והתשובה היא מספר: I'm 34. בלי old זו שאלה על איך אתה מרגיש, והתשובה היא I'm good, thanks. מי ששוכח את old שואל אדם לשלומו במקום לשאול בן כמה הוא."}
    ],
    examples: [
      {e:"Are you from Israel?", h:"אתה מישראל?", c:"travel"},
      {e:"Where are you from?", h:"מאיפה אתה?", c:"travel"},
      {e:"What's your name?", h:"מה השם שלך?", c:"friends"},
      {e:"How old is your son?", h:"בן כמה הבן שלך?", c:"home"},
      {e:"Is it far from here?", h:"זה רחוק מכאן?", c:"travel"},
      {e:"Are you okay?", h:"אתה בסדר?", c:"feel"},
      {e:"Is she your manager?", h:"היא המנהלת שלך?", c:"work"},
      {e:"Are they at home?", h:"הם בבית?", c:"home"},
      {e:"Is this seat free?", h:"המקום הזה פנוי?", c:"travel"},
      {e:"Is the store open now?", h:"החנות פתוחה עכשיו?", c:"daily"},
      {e:"Who is that man?", h:"מי האיש הזה?", c:"friends"},
      {e:"How much is it?", h:"כמה זה עולה?", c:"food", n:"is קופץ לפני it, כמו בכל שאלה עם be. בלי הקפיצה, How much it is, זו לא שאלה."},
      {e:"What time is it?", h:"מה השעה?", c:"daily"},
      {e:"Are you ready?", h:"אתה מוכן?", c:"daily"},
      {e:"Is it your first time here?", h:"זו הפעם הראשונה שלך כאן?", c:"travel"},
      {e:"I'm not tired.", h:"אני לא עייף.", c:"feel"},
      {e:"She isn't at work today.", h:"היא לא בעבודה היום.", c:"work"},
      {e:"They aren't my kids.", h:"הם לא הילדים שלי.", c:"home"},
      {e:"It isn't expensive.", h:"זה לא יקר.", c:"food"},
      {e:"I'm not sure.", h:"אני לא בטוח.", c:"feel"},
      {e:"We aren't ready yet.", h:"אנחנו עוד לא מוכנים.", c:"daily"},
      {e:"The museum isn't open on Mondays.", h:"המוזיאון לא פתוח בימי שני.", c:"travel"},
      {e:"Yes, I am.", h:"כן. (תשובה קצרה לשאלה Are you ready?)", c:"daily", n:"בתשובה קצרה חיובית לא מקצרים: Yes, I am. ולא Yes, I'm, כי am היא המילה האחרונה והיא מודגשת."},
      {e:"No, she isn't.", h:"לא. (תשובה קצרה לשאלה Is she here?)", c:"friends"},
      {e:"How are you? I'm fine, thanks.", h:"מה שלומך? אני בסדר, תודה.", c:"friends"},
      {e:"Are you a student?", h:"אתה סטודנט?", c:"learn"},
      {e:"Is your English good?", h:"האנגלית שלך טובה?", c:"learn"},
      {e:"Why are you late?", h:"למה איחרת?", c:"work", n:"late הוא תיאור (״מאוחר״), ולכן השאלה נבנית עם are ולא עם did: ״למה אתה מאוחר?״"},
      {e:"Where is the bathroom?", h:"איפה השירותים?", c:"travel"},
      {e:"What's the problem?", h:"מה הבעיה?", c:"work"},
      {e:"Are you serious?", h:"אתה רציני?", c:"fun"},
      {e:"Who's your favorite singer?", h:"מי הזמר האהוב עליך?", c:"fun"},
      {e:"Is the app free?", h:"האפליקציה בחינם?", c:"tech"},
      {e:"My laptop isn't new.", h:"המחשב הנייד שלי לא חדש.", c:"tech"},
      {e:"I'm not from here.", h:"אני לא מפה.", c:"travel"},
      /* richer words, the same grammar */
      {e:"Is the deadline realistic?", h:"האם המועד האחרון ריאלי?", c:"work", r:1},
      {e:"The results aren't final yet.", h:"התוצאות עוד לא סופיות.", c:"work", r:1},
      {e:"Are the participants from different countries?", h:"המשתתפים מארצות שונות?", c:"learn", r:1},
      {e:"It isn't an urgent problem.", h:"זו לא בעיה דחופה.", c:"work", r:1},
      {e:"Is the connection secure?", h:"החיבור מאובטח?", c:"tech", r:1},
      {e:"We aren't satisfied with the service.", h:"אנחנו לא מרוצים מהשירות.", c:"travel", r:1},
      {e:"Is everyone comfortable with this decision?", h:"כולם שלמים עם ההחלטה הזאת?", c:"work", r:1, n:"everyone נחשבת לאחד באנגלית, ולכן Is ולא Are."},
      {e:"The contract isn't ready for signature.", h:"החוזה לא מוכן לחתימה.", c:"work", r:1},
      {e:"Are you aware of the new policy?", h:"אתה מודע למדיניות החדשה?", c:"work", r:1},
      {e:"I'm not familiar with this software.", h:"אני לא מכיר את התוכנה הזאת.", c:"tech", r:1, n:"״לא מכיר״ הוא כאן תיאור, familiar, ולכן am ולא don't."},
      {e:"Are these prices reasonable?", h:"המחירים האלה סבירים?", c:"daily", r:1},
      {e:"He isn't available on weekends.", h:"הוא לא זמין בסופי שבוע.", c:"friends", r:1}
    ]
  }
  ],
  traps: [
    {t:"be1", h:"היא מאוד עייפה.", w:"She very tired.", o:["She's very tired.","She very tired.","She are very tired."],
     y:"חסר כאן הפועל. בעברית אין be בהווה, ולכן ״היא מאוד עייפה״ מתורגם בלי פועל. באנגלית כל משפט צריך פועל, וכשאין פעולה הפועל הוא be: She is, או בקיצור She's. She are שגוי כי עם she משתמשים ב־is. דובר אנגלית יבין את She very tired, אבל ישמע אנגלית של מתחילים. הבדיקה הקבועה: חפש את הפועל במשפט. אין? חסר am, is או are."},
    {t:"be1", h:"אני מורה.", w:"I teacher.", o:["I'm a teacher.","I'm teacher.","I am teacher."],
     y:"שני דברים חסרים. ראשון: הפועל be (I am, או I'm). שני: a לפני המקצוע. באנגלית אומרים I'm a teacher, She's a nurse. בעברית אין מילה כזו, ולכן ישראלים אומרים I'm teacher. דובר אנגלית יבין, אבל יזהה מיד שזו טעות."},
    {t:"be1", h:"קר לי.", w:"It's cold to me.", o:["I'm cold.","It's cold to me.","I have cold."],
     y:"״קר לי״ באנגלית הוא I'm cold: be ואחריו ההרגשה. It's cold to me הוא תרגום מילה במילה, ודובר אנגלית יבין אותו בקושי. I have cold קרוב ל־I have a cold, שפירושו ״אני מצונן״, וזו משמעות אחרת לגמרי."},
    {t:"be1", h:"אני בן 34.", w:"I have 34 years.", o:["I'm 34.","I have 34 years.","I'm 34 years."],
     y:"גיל באנגלית אומרים עם be: I'm 34, או I'm 34 years old. I have 34 years הוא תרגום משפות אחרות ונשמע שבור. I'm 34 years בלי old הוא חצי ביטוי: או שאומרים רק את המספר, או שמוסיפים years old."},
    {t:"beq", h:"אתה מישראל?", w:"You are from Israel?", o:["Are you from Israel?","Do you from Israel?","You from Israel?"],
     y:"בשאלה עם be, הפועל be קופץ לפני מי שעושה: Are you from Israel? בעברית שאלה היא אותו משפט עם מנגינה, ולכן יוצא You are from Israel? בדיבור זה נשמע כמו הפתעה (״רגע, אתה מישראל?״) ולא כמו שאלה רגילה. Do you from שגוי כי עם be לא משתמשים ב־do."},
    {t:"beq", h:"אני לא בטוח.", w:"I don't sure.", o:["I'm not sure.","I don't sure.","I amn't sure."],
     y:"sure הוא מצב, ולכן הפועל הוא be: I am sure, ובשלילה not אחרי be: I'm not sure. don't שייך לפעלים אחרים (I don't know), ולא ל־be. I amn't לא קיים באנגלית: עם I אומרים I'm not."},
    {t:"beq", h:"כמה זה עולה?", w:"How much it costs?", o:["How much is it?","How much it is?","How much it costs?"],
     y:"השאלה הקצרה והנפוצה היא How much is it? עם be שקופץ לפני it. אפשר גם How much does it cost? עם do, אבל How much it costs? שגוי: בשאלה הקרון חייב לקפוץ לפני it. How much it is? שגוי מאותה סיבה."},
    {t:"beq", h:"מה השעה?", w:"What the time?", o:["What time is it?","What the time is?","What is the hour?"],
     y:"״מה השעה?״ באנגלית: What time is it? בלי the, ועם It, כי באנגלית משפט חייב להתחיל במישהו או במשהו. What is the hour? הוא תרגום מילה במילה, ודובר אנגלית יבין אותו בקושי."},
    {t:"beq", h:"הוא לא בבית.", w:"He not at home.", o:["He isn't at home.","He not at home.","He doesn't at home."],
     y:"חסר be. בשלילה עם be,\u200F not נכנס אחרי be: He is not, או בקיצור He isn't (או He's not). He not at home חסר פועל, ו־He doesn't at home שגוי כי do לא בא עם be."},
    {t:"be1", h:"זה רעיון טוב.", w:"Is a good idea.", o:["It's a good idea.","Is a good idea.","Good idea is."],
     y:"באנגלית משפט חייב להתחיל במישהו או במשהו. בעברית ״זה רעיון טוב״ או אפילו ״רעיון טוב!״, אבל באנגלית מלאה אומרים It's a good idea (או That's a good idea). ב־Is a good idea חסרה המילה שלפני is, ולכן הוא נשמע שבור. כקריאה קצרה אפשר לומר Good idea! לבד."},
    {t:"be1", h:"אני מתעניין ב־AI.", w:"I interesting in AI.", o:["I'm interested in AI.","I interesting in AI.","I'm interesting in AI."],
     y:"״מתעניין״ באנגלית הוא be interested in. interested מתאר מה אתה מרגיש. interesting פירושו ״מעניין״, משהו שמעורר עניין אצל אחרים: I'm interesting אומר ״אני אדם מעניין״. בנוסף חסר be: I'm."},
    {t:"beq", h:"כן (תשובה לשאלה Are you ready?)", w:"Yes, I'm.", o:["Yes, I am.","Yes, I'm.","Yes, I ready."],
     y:"בתשובה קצרה חיובית לא מקצרים: Yes, I am. הקיצור I'm חייב מילה אחריו (I'm ready), ולכן Yes, I'm נשמע קטוע. Yes, I ready חסר be. בשלילה דווקא כן מקצרים: No, I'm not."}
  ],
  choose: [
    {t:"be1", s:"My parents ___ from Haifa.", o:["are","is","am"], y:"התשובה: are. my parents הם שני אנשים, כמו they, ועם they אומרים are. is מתאים לאחד (he, she, it), ו־am בא רק עם I."},
    {t:"be1", s:"It ___ very hot today.", o:["is","are","be"], y:"התשובה: is. It מתנהג כמו he ו־she, ולכן is. are מתאים רק ל־you, we, they. be היא צורת המילון, ובמשפט רגיל היא תמיד מתחלפת ב־am, is או are. בעברית ״חם מאוד היום״ בלי שום מילה לפני, ובאנגלית צריך גם It וגם is."},
    {t:"be1", s:"They ___ my friends.", o:["are","is","be"], y:"התשובה: are. they תמיד עם are. is מתאים לאחד (he, she, it), ו־be היא צורת המילון, שלא באה ככה במשפט רגיל. בעברית ״הם החברים שלי״ בלי פועל, ולכן קל לשכוח אותו."},
    {t:"be1", s:"He's ___ engineer.", o:["an","a","(בלי מילה)"], y:"התשובה: an. לפני מקצוע באה a, ולפני מילה שמתחילה בצליל של תנועה (engineer מתחילה ב־e) a הופכת ל־an, כי קל יותר להגות. בלי a או an המשפט חסר: באנגלית אומרים ״הוא אחד מהמהנדסים״, גם אם בעברית אין כאן מילה."},
    {t:"be1", s:"We ___ late. Sorry!", o:["are","is","am"], y:"התשובה: are. we תמיד עם are. ״איחרנו״ באנגלית אומרים We're late: be ואחריו late. is לאחד, ו־am רק עם I."},
    {t:"be1", s:"The kids ___ at school.", o:["are","is","be"], y:"התשובה: are. the kids הם כמה ילדים. אפשר להחליף אותם ב־they, ולכן are. is היה מתאים לילד אחד (The kid is at school), ו־be היא צורת המילון ולא באה ככה במשפט רגיל."},
    {t:"be1", s:"I ___ 34 years old.", o:["am","have","is"], y:"התשובה: am. גיל באנגלית אומרים עם be: I am 34, או I'm 34 years old. have הוא תרגום משפות אחרות (I have 34 years) ושגוי באנגלית. is לא בא עם I."},
    {t:"beq", s:"___ your sister a doctor?", o:["Is","Are","Does"], y:"התשובה: Is. בשאלה עם be, הפועל עובר לפני מי שעושה. your sister היא אחת, כמו she, ולכן Is ולא Are. Does בא רק כשיש פועל רגיל (Does your sister work?), ו־a doctor הוא לא פועל."},
    {t:"beq", s:"Where ___ you from?", o:["are","is","do"], y:"התשובה: are. Where בהתחלה, אחריו be, ואז you: Where are you from? עם you תמיד are, ולכן is לא מתאים. do בא רק כשיש פועל רגיל (Where do you live?), וכאן אין פועל כזה."},
    {t:"beq", s:"___ old are you?", o:["How","What","Who"], y:"התשובה: How. בן כמה אתה? באנגלית: How old are you? How old שואל על גיל. What old ו־Who old לא קיימים."},
    {t:"beq", s:"What ___ your phone number?", o:["is","are","does"], y:"התשובה: is. מספר הטלפון הוא דבר אחד, כמו it, ולכן is ולא are. בדיבור מקצרים: What's your phone number? does בא רק כשיש פועל רגיל, וכאן אין."},
    {t:"beq", s:"Are you tired? No, I'm ___.", o:["not","no","don't"], y:"התשובה: not. בתשובה קצרה שלילית עם be אומרים No, I'm not: not אחרי be. no לבד לא בא אחרי I'm, ו־don't שייך לפעלים אחרים, לא ל־be."},
    {t:"beq", s:"She ___ at work today.", o:["isn't","doesn't","not"], y:"התשובה: isn't. בשלילה עם be,\u200F not נכנס אחרי be: She is not, או בקיצור She isn't. doesn't לא בא עם be, ו־not לבד חסר את be."}
  ],
  meaning: [
    {t:"be1", e:"I'm cold.", o:["קר לי","קר בחוץ","אני מצונן"], y:"I'm cold מדבר על מה שאתה מרגיש: קר לך. על מזג האוויר אומרים It's cold. ״אני מצונן״ הוא I have a cold, ביטוי אחר לגמרי. שים לב מי בתחילת המשפט: I מדבר עליך, ו־It מדבר על מה שמסביב."},
    {t:"be1", e:"It's cold.", o:["קר (מזג האוויר או המקום)","קר לי","אני מצונן"], y:"It's cold מדבר על מה שמסביב: מזג האוויר, החדר, או דבר מסוים כמו קפה שהתקרר. כשאתה זה שמרגיש קור, אומרים I'm cold. ״אני מצונן״ הוא I have a cold, עם have ועם a."},
    {t:"be1", e:"You're late.", o:["איחרת","אתה עייף","הקדמת"], y:"You're late = איחרת. בעברית ״איחרת״ הוא פועל בעבר, ובאנגלית אלה שתי מילים בהווה: are ו־late (מאוחר). ״הקדמת״ הוא You're early, ו״אתה עייף״ הוא You're tired."},
    {t:"be1", e:"That's right.", o:["זה נכון","זה בצד ימין","זו הזכות שלך"], y:"right כאן פירושו ״נכון״: That's right = זה נכון, צדקת. right יכול להיות גם ״ימין״, אבל אז אומרים on the right. ״זכות״ היא right כשם עצם: It's your right."},
    {t:"beq", e:"How old is he?", o:["בן כמה הוא?","כמה זמן הוא כאן?","מה שלומו?"], y:"How old שואל על גיל: בן כמה הוא. ״כמה זמן הוא כאן?״ הוא How long has he been here? ו״מה שלומו?״ הוא How is he?"},
    {t:"beq", e:"How are you?", o:["מה שלומך?","מי אתה?","איפה אתה?"], y:"How are you? היא שאלת הנימוס הרגילה: מה שלומך. עונים בדרך כלל בקצרה: I'm fine, thanks. And you? ״מי אתה?״ הוא Who are you?, ו״איפה אתה?״ הוא Where are you?"},
    {t:"beq", e:"I'm not sure.", o:["אני לא בטוח","אני לא מסכים","אני לא מכיר"], y:"sure פירושו בטוח, ולכן I'm not sure = אני לא בטוח. ״אני לא מסכים״ הוא I don't agree, ו״אני לא מכיר״ הוא I don't know him או I don't know it."}
  ],
  scene: {
    who: "Border officer · JFK",
    intro: "ענה לקצין בביקורת הגבולות כמו שאתה יכול עכשיו, גם אם לא בטוח. אין ציון. בסוף היחידה תשווה.",
    after: "שים לב לתשובות לדוגמה: be בכל משפט שאין בו פועל (I'm from, I'm a teacher, I'm here), a לפני מקצוע, ותשובה קצרה עם be: Yes, it is.",
    q: [
      {e:"Good morning. What's your name?", h:"ענה מה השם שלך.", m:"My name is Daniel. / I'm Daniel."},
      {e:"Where are you from?", h:"ענה מאיפה אתה.", m:"I'm from Israel."},
      {e:"What do you do?", h:"ענה מה אתה עושה (מקצוע).", m:"I'm a teacher."},
      {e:"Is this your first time in the United States?", h:"ענה אם זו הפעם הראשונה שלך כאן.", m:"Yes, it is. / No, it isn't."},
      {e:"Are you here for work or for a vacation?", h:"ענה בשביל מה אתה כאן.", m:"I'm here for a vacation."},
      {e:"How long are you here for?", h:"ענה כמה זמן אתה מתכנן להיות כאן.", m:"I'm here for two weeks."}
    ]
  }
});

/* Glossary terms of World 1. They are shown before the terms of unit 3. */
window.GLOSS_W1 = {
  be: ["be (am, is, are)","הפועל ״להיות״. בעברית בהווה אין לו מילה, ובאנגלית חייבים אותו כשאין פועל אחר במשפט: I'm tired. She's a teacher. am בא עם I,\u200F is עם he, she, it, ו־are עם you, we, they."],
  aux: ["קרון עזר (do, does, did, have, will…)","מילה שבאה לפני הפועל הראשי כדי לבנות זמן, שאלה ושלילה. בעולם 1 זה do ו־does, כשאין be במשפט: הקרון נושא את not בשלילה (I don't know) וקופץ קדימה בשאלה (Do you know?), ואין לו כאן משמעות של ״לעשות״. אחר כך מצטרפים did, have, will ו־be, ועובדים בדיוק אותו דבר: Did you go? I haven't seen it. She won't come."],
  ps: ["present simple (הווה פשוט)","הפועל לבד, בלי קרונות לפניו: I work, she works. בא להרגלים, לשגרה ולעובדות שנכונות באופן קבוע."],
  s3: ["ה־s של he, she, it","בהווה פשוט, עם he, she, it, או עם אדם אחד או דבר אחד, מוסיפים s לפועל: she works, he goes, it costs. בשאלה ובשלילה ה־s עוברת ל־does, והפועל חוזר לבסיס."],
  short: ["תשובה קצרה","תשובה לשאלת כן או לא, עם הקרון מהשאלה ובלי לחזור על הפועל: Yes, I do. No, she isn't. Yes, I am."],
  freq: ["מילות תדירות","always, usually, often, sometimes, never. באות לפני הפועל הרגיל, אבל אחרי be: I usually drink / I'm usually tired."],
  wh: ["מילת שאלה","where, what, when, why, how, who, which. באה ראשונה, ואחריה הקרון שקופץ (be או do): Where do you live? Where are you from?"],
  subjq: ["שאלה על מי שעושה","כשמילת השאלה עצמה היא מי שעושה את הפעולה, אין do, והפועל מקבל s: Who lives here? What happens next?"]
};
