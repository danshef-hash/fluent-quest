/* World 5, unit 1: emphasis. Cleft sentences (What I need is…, It was X that…, All I want is…, The thing is…) and emphatic do; inversion after negative and limiting openers (Not only… but also, Never have I…, Rarely do we…, Only then did…, Little did I know, Had I known…, Should you need…). */
window.UNITS.push({
  id: "u5a", world: 5, order: 1,
  chapter: "עולם 5 · המקצוען",
  title: "להדגיש",
  story: "מחר בבוקר אתה מציג את הסטארט־אפ שלך למשקיעים. נועה, השותפה שלך, מתרגלת איתך את הפיץ׳ בפעם האחרונה. בסוף היחידה תדע לשים זרקור על המילה הכי חשובה במשפט, כמו שבעברית עושים עם הטון, ולפתוח משפט בצורה דרמטית ומקצועית.",
  goals: [
    "להדגיש חלק אחד במשפט: What we need is time. It was Dana that found the bug.",
    "לפתוח הסבר חשוב: The thing is, … / The problem is that…",
    "להדגיש פועל עם do: I do understand. We did try.",
    "לפתוח בדרמה עם היפוך: Not only did we grow, but we also… / Never have I seen…",
    "להשתמש בהיפוך רשמי: Had I known… / Should you need anything…"
  ],
  coach: "World 5 (C1), unit 'Emphasis': cleft sentences (What I need is…, What I mean is…, What really matters is…, All I want is…, It was X that/who…, It's not X that…, it's Y), The thing is / The problem is that / The reason why… is that, emphatic do/does/did (I do understand, We did try); inversion after negative or limiting openers (Not only did we…, but we also…, Never have I…, Rarely do we…, Only then did I…, Only when… did…, Little did I know…, Under no circumstances should…, No sooner had… than…), conditional inversion (Had I known…, Should you need…, Were we to…). Typical Hebrew-speaker errors: 'What I need it is time', 'What I need is that more time', 'It was Dana who she found', 'Not only we grew', 'Never I have seen', 'Only then I understood', 'Little I knew', 'I do understood', 'Had I know', putting stress only with intonation and word order like Hebrew ('The file I sent').",
  ctx: window.FQ_CTX,
  mission: "w5",
  tools: [
  {
    id: "cleft",
    name: "זרקור: What I need is…",
    tag: "What I need is… / It was X that… / The thing is…",
    goal: "לשים זרקור על החלק הכי חשוב במשפט, כמו שבעברית עושים עם הטון וסדר המילים.",
    train: [["What","q","מה ש…"],["I need","rest","אני צריך"],["is","be","זה"],["more time.","rest","הדבר שבזרקור"]],
    hint: ["What + מי + פועל + is + הדבר החשוב: What I need is time.","It was + הדבר החשוב + that (או who) + שאר המשפט: It was Dana who found the bug.","פותחים הסבר חשוב: The thing is, … / The problem is that…","מדגישים פועל: do, does או did לפני הפועל בבסיס: I do understand."],
    dis: ["which","this","are","it"],
    chunks: [
      {e:"What I need is …", h:"מה שאני צריך זה …"},
      {e:"What I mean is …", h:"מה שאני מתכוון זה …"},
      {e:"What really matters is …", h:"מה שבאמת חשוב זה …"},
      {e:"All I want is …", h:"כל מה שאני רוצה זה …"},
      {e:"The thing is, …", h:"העניין הוא ש…"},
      {e:"The problem is that …", h:"הבעיה היא ש…"},
      {e:"It was … who …", h:"דווקא … הוא ש…"},
      {e:"The reason why … is that …", h:"הסיבה ש… היא ש…"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "בעברית מדגישים בעיקר בטון ובסדר המילים: ״את הקובץ שלחתי, לא את המצגת״. באנגלית סדר המילים כמעט קבוע, ולכן בונים מבנה שלם שמעביר את הזרקור.",
        "המבנה מחלק את המשפט לשניים. החלק הראשון מכין את השומע: What I need is… (מה שאני צריך זה…). החלק השני הוא הדבר החשוב: more time (עוד זמן). השומע מחכה לסוף, ולכן הוא שומע אותו טוב יותר."
      ]},
      {h:"איך בונים: What … is", p:[
        "§What + מי + פועל → What I need / What we learned",
        "§What + פועל → What surprised me",
        "§is (או was, אם מדברים על העבר)",
        "§הדבר החשוב: שם של דבר, פעולה או משפט שלם",
        "שם של דבר: What I need is time (מה שאני צריך זה זמן). פעולה: What we did was call the client (מה שעשינו היה להתקשר ללקוח). לפני is לא מוסיפים it: לא What I need it is time."
      ]},
      {h:"איך בונים: It was … that", p:[
        "§It is או It was + הדבר שבזרקור + that (או who לאדם) + שאר המשפט",
        "It was Dana who found the bug (דנה היא זו שמצאה את הבאג): דווקא דנה, ולא מישהו אחר. במשפט הרגיל, Dana found the bug, אין הדגשה כזאת.",
        "המבנה טוב גם לתיקון של מה שהשומע חושב: It's not the price that worries me, it's the quality (לא המחיר מדאיג אותי, אלא האיכות).",
        "who כבר תופס את המקום של she, ולכן לא חוזרים עליה: It was Dana who found the bug, ולא who she found."
      ]},
      {h:"פותחים הסבר: The thing is", p:[
        "ארבע פתיחות שאומרות ״עכשיו בא הדבר החשוב״: The thing is, … (העניין הוא ש…). The problem is that… (הבעיה היא ש…). The point is that… (הנקודה היא ש…). The reason why we're late is that… (הסיבה שאנחנו מאחרים היא ש…).",
        "בדיבור אומרים The thing is, עוצרים לרגע, ורק אז ממשיכים. העצירה היא שמושכת את תשומת הלב."
      ]},
      {h:"do שמדגיש פועל", p:[
        "do, does או did לפני הפועל אומרים ״כן, באמת״: I do understand (אני באמת מבין). She does care (דווקא אכפת לה). We did try (אנחנו כן ניסינו). בקול מדגישים את do, ולא את הפועל.",
        "כך עונים לספק של מישהו אחר: ״אתה לא מבין״ ← I do understand. ״לא ניסיתם״ ← We did try.",
        "כמו בשאלה, אחרי did הפועל חוזר לצורה שבמילון: We did try, ולא We did tried."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "אפשר גם להפוך את הסדר, כמו בעברית: ״זה מה שאני צריך״ הוא This is what I need, ו״זמן הוא מה שאני צריך״ הוא Time is what I need. בשני המקרים אין it אחרי need.",
        "בעברית מדגישים גם בהזזת מילים: ״את הקובץ שלחתי״. The file I sent לא נשמע מודגש, אלא כמו חצי משפט: ״הקובץ ששלחתי…״, והשומע מחכה להמשך. אומרים It was the file that I sent."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "We need more time (אנחנו צריכים עוד זמן) נשמע כמו מידע. What we really need is more time (מה שאנחנו באמת צריכים זה עוד זמן) נשמע כמו המסר המרכזי של המצגת.",
        "בפיץ׳ או בישיבה, משפט זרקור אחד או שניים ברגעים הנכונים נשמע בטוח ומקצועי. עשרה משפטים כאלה ברצף כבר נשמעים מתאמצים."
      ]}
    ],
    bridges: [
      {h:"מה שאנחנו צריכים זה עוד זמן", e:"What we need is more time.", n:"״מה שאנחנו צריכים״ הוא What we need, ואחריו ישר is. בעברית אומרים ״זה״ באמצע, ובאנגלית אין it."},
      {h:"דווקא דנה מצאה את הבאג", e:"It was Dana who found the bug.", n:"״דווקא דנה״: באנגלית אין מילה אחת ל״דווקא״. במקומה פותחים ב־It was, ואחרי השם בא who."},
      {h:"העניין הוא שאין לנו תקציב", e:"The thing is, we don't have the budget.", n:"The thing is מכין את השומע לבעיה או להסבר. אחריו עצירה קצרה, ואז משפט רגיל."},
      {h:"אני כן מבין את החשש שלך", e:"I do understand your concern.", n:"״אני כן מבין״: ה״כן״ המדגיש הוא do. בדיבור do נאמר בקול חזק יותר."},
      {h:"כל מה שאני רוצה זה הזדמנות", e:"All I want is a chance.", n:"״כל מה ש…״ הוא All I want, בלי that. אחריו is, גם אם רוצים כמה דברים."},
      {h:"לא המחיר מדאיג אותי, אלא האיכות", e:"It's not the price that worries me, it's the quality.", n:"קודם מבטלים את מה שהשומע חשב (It's not), ואז אומרים את הנכון (it's). לא צריך but."}
    ],
    pairs: [
      {a:["We need more time.","אנחנו צריכים עוד זמן. (מידע)"], b:["What we need is more time.","מה שאנחנו צריכים זה עוד זמן. (המסר)"], w:"אותו תוכן. השני שם את more time בסוף, בזרקור, ונשמע כמו המסר המרכזי."},
      {a:["Dana found the bug.","דנה מצאה את הבאג."], b:["It was Dana who found the bug.","דווקא דנה מצאה את הבאג."], w:"שני המשפטים מספרים אותה עובדה. השני מדליק זרקור על מי שעשה: דנה, ולא מישהו אחר, למשל לא אני. משתמשים בו כדי לתקן טעות או לתת קרדיט. בעברית עושים את זה עם ״זאת דנה שמצאה״."},
      {a:["I understand.","אני מבין."], b:["I do understand.","אני כן מבין. (באמת)"], w:"do לפני פועל רגיל עונה לספק של השומע: ״חשבת שאני לא מבין? אני כן מבין.״ בעברית זו המילה ״כן״ באמצע המשפט. אומרים את do בהדגשה, והפועל חוזר לבסיס: She does know, ולא She does knows."},
      {a:["The price worries me.","המחיר מדאיג אותי."], b:["It's not the price that worries me, it's the time.","לא המחיר מדאיג אותי, אלא הזמן."], w:"הראשון רק אומר מה מטריד אותי. השני מתקן ציפייה של השומע: הוא חשב שהבעיה היא המחיר, ואני אומר שלא, הבעיה היא הזמן. המבנה It's not X, it's Y שם את שני הדברים זה מול זה."}
    ],
    examples: [
      {e:"What we need is more time.", h:"מה שאנחנו צריכים זה עוד זמן.", c:"work"},
      {e:"It was Dana who found the bug.", h:"דווקא דנה מצאה את הבאג.", c:"tech"},
      {e:"The thing is, we don't have the budget.", h:"העניין הוא שאין לנו תקציב.", c:"work"},
      {e:"I do understand your concern.", h:"אני כן מבין את החשש שלך.", c:"work"},
      {e:"All I want is a chance.", h:"כל מה שאני רוצה זה הזדמנות.", c:"feel"},
      {e:"It's not the price that worries me, it's the quality.", h:"לא המחיר מדאיג אותי, אלא האיכות.", c:"fun"},
      {e:"What I mean is that we should wait.", h:"מה שאני מתכוון זה שכדאי לחכות.", c:"work"},
      {e:"What really matters is the user experience.", h:"מה שבאמת חשוב זה חוויית המשתמש.", c:"tech"},
      {e:"The problem is that nobody told us.", h:"הבעיה היא שאף אחד לא אמר לנו.", c:"work"},
      {e:"What I love about this city is the food.", h:"מה שאני אוהב בעיר הזאת זה האוכל.", c:"travel"},
      {e:"It was my grandmother who taught me to cook.", h:"דווקא סבתא שלי לימדה אותי לבשל.", c:"food"},
      {e:"What surprised me was how fast it grew.", h:"מה שהפתיע אותי זה כמה מהר זה גדל.", c:"work"},
      {e:"We did try to call you.", h:"באמת ניסינו להתקשר אליך.", c:"friends"},
      {e:"The reason why we're late is that the train broke down.", h:"הסיבה שאיחרנו היא שהרכבת התקלקלה.", c:"travel"},
      {e:"What I need right now is a cup of coffee.", h:"מה שאני צריך עכשיו זה כוס קפה.", c:"daily"},
      {e:"It was in Berlin that we got the idea.", h:"דווקא בברלין קיבלנו את הרעיון.", c:"travel"},
      {e:"She does care about you.", h:"אכפת לה ממך, באמת.", c:"feel"},
      {e:"What we did was call every client.", h:"מה שעשינו זה להתקשר לכל לקוח.", c:"work"},
      {e:"All we need is one more developer.", h:"כל מה שאנחנו צריכים זה עוד מפתח אחד.", c:"tech"},
      {e:"The point is that it works.", h:"העיקר הוא שזה עובד.", c:"tech"},
      {e:"It's the small details that make the difference.", h:"דווקא הפרטים הקטנים עושים את ההבדל.", c:"work"},
      {e:"What the kids enjoyed most was the beach.", h:"מה שהילדים הכי נהנו ממנו זה החוף.", c:"home"},
      {e:"I did send the email. Check your spam.", h:"שלחתי את המייל, באמת. תבדוק בספאם.", c:"work"},
      {e:"What I don't understand is why it's so expensive.", h:"מה שאני לא מבין זה למה זה כל כך יקר.", c:"fun"},
      {e:"It wasn't me who broke it.", h:"זה לא אני ששברתי את זה.", c:"home"},
      {e:"What helped me most was speaking every day.", h:"מה שהכי עזר לי זה לדבר כל יום.", c:"learn"},
      {e:"The thing is, I've never done this before.", h:"העניין הוא שמעולם לא עשיתי את זה.", c:"feel"},
      {e:"What makes this app different is the AI coach.", h:"מה שמייחד את האפליקציה הזאת זה מאמן ה־AI.", c:"tech"},
      {e:"It was only later that I understood.", h:"רק מאוחר יותר הבנתי.", c:"learn"},
      {e:"We do want to work with you.", h:"אנחנו באמת רוצים לעבוד איתכם.", c:"work"},
      {e:"What I'd suggest is a short pilot.", h:"מה שהייתי מציע זה פיילוט קצר.", c:"work"},
      {e:"All I said was that it looked expensive.", h:"כל מה שאמרתי זה שזה נראה יקר.", c:"friends"},
      {e:"What I miss most is my mom's soup.", h:"מה שאני הכי מתגעגע אליו זה המרק של אמא.", c:"food"}
    ]
  },
  {
    id: "inv",
    name: "היפוך לדרמה: Not only… / Never have I…",
    tag: "Not only did we…, but… / Never have I seen… / Only then did I…",
    goal: "לפתוח משפט במילה שלילית או מגבילה, ולהפוך את הסדר כמו בשאלה, כדי להישמע חזק, רשמי ודרמטי.",
    train: [["Never","adv","אף פעם"],["have","have","הקרון קפץ"],["I","subj","מי"],["seen","v3","צורה שלישית"],["anything like it.","rest","השאר"]],
    hint: ["מילה שלילית או מגבילה בהתחלה (Never, Rarely, Not only, Only then) ← הקרון קופץ לפני מי שעושה, כמו בשאלה.","אין קרון במשפט? מביאים do, does או did: Not only did we grow…","Not only + היפוך…, but (also)… = לא רק… אלא גם…","רשמי: Had I known (= If I had known), Should you need (= If you need)"],
    dis: ["do","was","has","then"],
    chunks: [
      {e:"Not only did we …, but we also …", h:"לא רק ש…, אלא גם …"},
      {e:"Never have I …", h:"מעולם לא …"},
      {e:"Rarely do we …", h:"רק לעיתים רחוקות אנחנו …"},
      {e:"Only then did I …", h:"רק אז …"},
      {e:"Little did I know …", h:"לא היה לי מושג ש…"},
      {e:"Had I known, …", h:"אילו ידעתי, …"},
      {e:"Should you need anything, …", h:"אם תצטרך משהו, …"},
      {e:"Under no circumstances should …", h:"בשום מקרה אסור ש…"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "יש מילים שליליות או מגבילות, כמו Never (אף פעם לא), Rarely (לעיתים רחוקות), Not only (לא רק) ו־Only then (רק אז). כשמשפט נפתח באחת מהן, הסדר מתהפך כמו בשאלה: הקרון קופץ לפני מי שעושה.",
        "למרות הסדר, זו לא שאלה, ובסוף באה נקודה. זו דרך להישמע חזק, רשמי ודרמטי: בפיץ׳, בנאום, במייל חשוב או בסיפור."
      ]},
      {h:"איך בונים", p:[
        "§מילה שלילית או מגבילה: Never / Rarely / Not only / Only then",
        "§הקרון קופץ: have, is, can, will, או do / does / did",
        "§מי שעושה: I, we, the company",
        "§הפועל והשאר: seen such a result",
        "ביחד: Never have I seen such a result (מעולם לא ראיתי תוצאה כזאת). Rarely do we get a second chance (לעיתים רחוקות אנחנו מקבלים הזדמנות שנייה)."
      ]},
      {h:"אין קרון? מביאים do", p:[
        "במשפט כמו We grew fast (צמחנו מהר) אין מה להקפיץ, ולכן מביאים do, does או did, בדיוק כמו בשאלה: Not only did we grow fast…",
        "did כבר אומר שזה עבר, ולכן הפועל חוזר לצורה שבמילון: did we grow, ולא did we grew."
      ]},
      {h:"Not only…, but also", p:[
        "Not only…, but also הוא ״לא רק… אלא גם״: Not only did we cut costs, but we also doubled our users (לא רק שחתכנו עלויות, אלא גם הכפלנו את מספר המשתמשים).",
        "רק החלק הראשון מתהפך. אחרי but הסדר חוזר להיות רגיל."
      ]},
      {h:"Only then, Little, Had, Should", p:[
        "Only then did I understand (רק אז הבנתי). אם אחרי Only בא משפט שלם עם when, הוא נשאר רגיל, וההיפוך בא רק אחריו: Only when we launched did we see the problem (רק כשהשקנו ראינו את הבעיה).",
        "Little did I know that… הוא ״לא היה לי מושג ש…״. אומרים אותו בסיפור, רגע לפני ההפתעה.",
        "אפשר גם להשמיט if ולהפוך את הסדר. Had I known, I would have called הוא אותו דבר כמו If I had known (לו ידעתי, הייתי מתקשר). Should you need anything, call me הוא אותו דבר כמו If you need anything (אם תצטרך משהו, תתקשר). שניהם רשמיים."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״אף פעם לא ראיתי״ שומר על הסדר הרגיל, ולכן יוצא Never I have seen. באנגלית, כש־Never פותח את המשפט, have קופץ לפני I: Never have I seen.",
        "בעברית גם אין שום דבר שדומה ל־do, ולכן יוצא Not only we grew. אם אין במשפט קרון, חייבים להביא אחד: Not only did we grow."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "היפוך נשמע רשמי וחגיגי. בפיץ׳, בנאום או במייל רשמי הוא מרשים. בשיחה עם חבר על קפה הוא נשמע כמו שחקן בתיאטרון.",
        "בשיחה רגילה אומרים I've never seen anything like it (לא ראיתי דבר כזה מעולם). על במה אפשר לומר Never have I seen anything like it. המשמעות זהה, והרושם אחר."
      ]}
    ],
    bridges: [
      {h:"מעולם לא ראיתי תוצאה כזאת", e:"Never have I seen such a result.", n:"Never בתחילת המשפט מקפיצה את have לפני I, כמו בשאלה. אבל זו לא שאלה, ואין סימן שאלה."},
      {h:"לא רק שגדלנו, אלא גם חסכנו", e:"Not only did we grow, but we also saved money.", n:"אחרי Not only בא did, ולכן grow כמו במילון. בחלק השני הסדר כבר רגיל: we also saved."},
      {h:"רק אז הבנתי את הבעיה", e:"Only then did I understand the problem.", n:"Only then מקפיצה את did, ולכן understand ולא understood."},
      {h:"לא היה לי מושג שהיא המנכ״לית", e:"Little did I know that she was the CEO.", n:"ביטוי קבוע: Little did I know. little כאן הוא ״כמעט לא, בכלל לא״, ולא ״קטן״."},
      {h:"אילו ידעתי, הייתי מתקשר", e:"Had I known, I would have called.", n:"כשמורידים את If, המילה had קופצת לתחילת המשפט במקומה. נשמע רשמי, ומתאים לכתיבה."},
      {h:"אם תצטרך משהו, תתקשר", e:"Should you need anything, please call me.", n:"Should כאן הוא ״אם במקרה״, ולא ״כדאי״. נפוץ מאוד בסוף מייל רשמי."}
    ],
    pairs: [
      {a:["I've never seen such a result.","מעולם לא ראיתי תוצאה כזאת. (רגיל)"], b:["Never have I seen such a result.","מעולם לא ראיתי תוצאה כזאת! (דרמטי)"], w:"אותה משמעות. כשמילה שלילית כמו Never עוברת להתחלה, הקרון have קופץ לפני I, כמו בשאלה. התוצאה רשמית ודרמטית, ומתאימה לבמה או לפיץ׳. בשיחה רגילה אומרים את המשפט הראשון."},
      {a:["We grew, and we also saved money.","גדלנו, וגם חסכנו."], b:["Not only did we grow, but we also saved money.","לא רק שגדלנו, אלא גם חסכנו."], w:"בשניהם שתי עובדות: גדלנו, וחסכנו. השני בונה מתח: Not only מבטיח שיבוא עוד משהו, ו־but we also נותן את ההפתעה. אחרי Not only הסדר מתהפך כמו בשאלה, did we grow, ובחלק השני הוא רגיל."},
      {a:["If I had known, I would have called.","אילו ידעתי, הייתי מתקשר. (רגיל)"], b:["Had I known, I would have called.","אילו ידעתי, הייתי מתקשר. (רשמי)"], w:"אותה משמעות, ״אילו ידעתי״. בשני מוותרים על If, ובמקומה had קופץ לפני I. זה נשמע רשמי ומשכיל, ומתאים לכתיבה ולנאום. החלק השני לא משתנה כלל: I would have called."},
      {a:["Never I have seen this.","(שגוי)"], b:["Never have I seen this.","מעולם לא ראיתי את זה."], w:"אחרי Never בהתחלה הקרון קופץ לפני מי שעושה. בלי ההיפוך המשפט נשמע שבור."}
    ],
    examples: [
      {e:"Never have I seen such a result.", h:"מעולם לא ראיתי תוצאה כזאת.", c:"work"},
      {e:"Not only did we grow, but we also saved money.", h:"לא רק שגדלנו, אלא גם חסכנו כסף.", c:"work"},
      {e:"Only then did I understand the problem.", h:"רק אז הבנתי את הבעיה.", c:"learn"},
      {e:"Little did I know that she was the CEO.", h:"לא היה לי מושג שהיא המנכ״לית.", c:"work"},
      {e:"Had I known, I would have called.", h:"אילו ידעתי, הייתי מתקשר.", c:"friends"},
      {e:"Should you need anything, please call me.", h:"אם תצטרך משהו, תתקשר אליי בבקשה.", c:"work"},
      {e:"Rarely do we get a second chance.", h:"רק לעיתים רחוקות מקבלים הזדמנות שנייה.", c:"feel"},
      {e:"Not only is it cheaper, but it's also faster.", h:"זה לא רק זול יותר, אלא גם מהיר יותר.", c:"tech"},
      {e:"Never have I eaten such good hummus.", h:"מעולם לא אכלתי חומוס כל כך טוב.", c:"food"},
      {e:"Only when we launched did we see the problem.", h:"רק כשהשקנו ראינו את הבעיה.", c:"tech"},
      {e:"Under no circumstances should you share your password.", h:"בשום מקרה אסור לך לשתף את הסיסמה שלך.", c:"tech"},
      {e:"Not only does she speak four languages, but she also teaches them.", h:"היא לא רק מדברת ארבע שפות, אלא גם מלמדת אותן.", c:"learn"},
      {e:"Little did we know how hard it would be.", h:"לא היה לנו מושג כמה זה יהיה קשה.", c:"work"},
      {e:"Had we left earlier, we would have caught the flight.", h:"אילו יצאנו מוקדם יותר, היינו מספיקים לטיסה.", c:"travel"},
      {e:"Seldom have I felt so proud.", h:"רק לעיתים רחוקות הרגשתי כל כך גאה.", c:"feel"},
      {e:"Not once did he say thank you.", h:"אף לא פעם אחת הוא אמר תודה.", c:"friends"},
      {e:"Only after the meeting did I realize my mistake.", h:"רק אחרי הפגישה הבנתי את הטעות שלי.", c:"work"},
      {e:"Never before have so many people used our app.", h:"אף פעם לא השתמשו באפליקציה שלנו כל כך הרבה אנשים.", c:"tech"},
      {e:"Should you have any questions, feel free to ask.", h:"אם יהיו לך שאלות, אתה מוזמן לשאול.", c:"work"},
      {e:"Not only did the kids love it, but they also asked to go back.", h:"לא רק שהילדים אהבו את זה, הם גם ביקשו לחזור.", c:"home"},
      {e:"Rarely does a startup grow this fast.", h:"רק לעיתים רחוקות סטארט־אפ גדל כל כך מהר.", c:"work"},
      {e:"Only by practicing every day can you improve.", h:"רק אם מתרגלים כל יום אפשר להשתפר.", c:"learn"},
      {e:"Had it not been for her help, we would have failed.", h:"אלמלא העזרה שלה, היינו נכשלים.", c:"work"},
      {e:"Never in my life have I been so tired.", h:"אף פעם בחיים לא הייתי כל כך עייף.", c:"daily"},
      {e:"Hardly had we arrived when it started to rain.", h:"בקושי הגענו, ומיד התחיל לרדת גשם.", c:"travel"},
      {e:"Not only was the food great, but the service was also excellent.", h:"לא רק שהאוכל היה מעולה, גם השירות היה מצוין.", c:"food"},
      {e:"Little did he know that we were planning a surprise.", h:"לא היה לו מושג שתכננו הפתעה.", c:"home"},
      {e:"Only then did we decide to start our own company.", h:"רק אז החלטנו להקים חברה משלנו.", c:"work"},
      {e:"Should the server go down, the backup will start.", h:"אם השרת ייפול, הגיבוי יתחיל לפעול.", c:"tech"},
      {e:"No sooner had I sat down than my phone rang.", h:"רק התיישבתי, ומיד הטלפון צלצל.", c:"daily"},
      {e:"Were we to raise the price, we would lose clients.", h:"אילו היינו מעלים את המחיר, היינו מאבדים לקוחות.", c:"work"},
      {e:"Not until I moved abroad did I really learn English.", h:"רק כשעברתי לחו״ל באמת למדתי אנגלית.", c:"learn"}
    ]
  }
  ],
  traps: [
    {t:"cleft", h:"מה שאני צריך זה עוד זמן.", w:"What I need it is more time.", o:["What I need is more time.","What I need it is more time.","What I need that is more time."],
     y:"What I need כבר עושה את התפקיד של ״מה שאני צריך״, ו־is עושה את התפקיד של ״זה״. לכן לא מוסיפים it. בעברית ״זה״ מפתה להוסיף it, אבל באנגלית is לבד מספיק. ו־that אחרי need מיותר."},
    {t:"cleft", h:"דווקא דנה מצאה את הבאג.", w:"It was Dana who she found the bug.", o:["It was Dana who found the bug.","It was Dana who she found the bug.","Was Dana who found the bug."],
     y:"אחרי who לא חוזרים על האדם: who found, ולא who she found, כי who כבר מחליף את Dana. בעברית ״היא״ חוזרת לפעמים (״דנה, היא מצאה״), ולכן מתפתים. ובלי It בהתחלה המשפט נשמע כמו שאלה חסרה."},
    {t:"cleft", h:"אני כן מבין את החשש שלך.", w:"I am understand your concern.", o:["I do understand your concern.","I am understand your concern.","I understanding your concern."],
     y:"מדגישים פועל עם do (או does, did) לפני הפועל בבסיס: I do understand. am לא מדגיש פועל, ו־I am understand שגוי לגמרי. בעברית ״אני כן מבין״, ו־״כן״ מתורגם כאן ל־do, לא ל־am. ב־I understanding חסר am, וגם איתו המשפט שגוי: understand הוא מצב, ולא בא עם ing."},
    {t:"cleft", h:"באמת ניסינו להתקשר אליך.", w:"We did tried to call you.", o:["We did try to call you.","We did tried to call you.","We were try to call you."],
     y:"אחרי did הפועל חוזר לבסיס: We did try. did כבר אומר ״עבר״, ולכן tried הוא עבר כפול. זה כמו בשאלה (Did you try?) ובשלילה (I didn't try): did לוקח את הזמן, והפועל נשאר בסיס. We were try מחבר be עם פועל כמו במילון, וזה לא אפשרי."},
    {t:"cleft", h:"העניין הוא שאין לנו תקציב.", w:"The thing that we don't have budget.", o:["The thing is, we don't have the budget.","The thing that we don't have budget.","The thing it is we don't have the budget."],
     y:"The thing is, … צריך is: ״העניין הוא״. בלי is (The thing that) המשפט נשאר בלי פועל. it מיותר, כי The thing כבר פותח את המשפט. ובאנגלית אומרים the budget, עם the, כשמדובר בתקציב המסוים שלנו."},
    {t:"cleft", h:"לא המחיר מדאיג אותי, אלא האיכות.", w:"Not the price worries me, the quality.", o:["It's not the price that worries me, it's the quality.","Not the price worries me, the quality.","The price not worries me, the quality yes."],
     y:"כשמתקנים את מה שהשומע חושב, אומרים It's not X that…, it's Y. בעברית אפשר לומר ״לא המחיר מדאיג״ בלי שום פתיחה, אבל Not the price worries me נשמע באנגלית כמו משפט שהתחיל באמצע: חסר It's לפני not, וחסר that לפני הפועל. גם the quality yes הוא תרגום מילולי של ״האיכות כן״, ובאנגלית yes לא משמש כך."},
    {t:"inv", h:"מעולם לא ראיתי תוצאה כזאת.", w:"Never I have seen such a result.", o:["Never have I seen such a result.","Never I have seen such a result.","Never I saw such a result."],
     y:"כשמשפט נפתח ב־Never, הקרון קופץ לפני מי שעושה, כמו בשאלה: Never have I seen. בעברית הסדר נשאר רגיל (״מעולם לא ראיתי״), ולכן יוצא Never I have. ובלי היפוך אפשר רק בסדר רגיל: I have never seen. ב־Never I saw אין בכלל קרון שיקפוץ, ולכן הוא שגוי גם כשהזמן הוא עבר פשוט."},
    {t:"inv", h:"לא רק שגדלנו, אלא גם חסכנו כסף.", w:"Not only we grew, but we also saved money.", o:["Not only did we grow, but we also saved money.","Not only we grew, but we also saved money.","Not only did we grew, but also we saved money."],
     y:"אחרי Not only בהתחלה צריך היפוך. אין קרון במשפט (we grew), ולכן מביאים did: Not only did we grow. אחרי did הפועל בבסיס (grow, לא grew). אחרי but הסדר רגיל: but we also saved."},
    {t:"inv", h:"רק אז הבנתי את הבעיה.", w:"Only then I understood the problem.", o:["Only then did I understand the problem.","Only then I understood the problem.","Only then I did understand the problem."],
     y:"Only then בהתחלה מפעיל היפוך: did קופץ לפני I, והפועל חוזר לבסיס: did I understand. בעברית ״רק אז הבנתי״ בסדר רגיל. I did understand הוא do שמדגיש, לא היפוך, ולא מתאים אחרי Only then. ב־Only then I understood הסדר נשאר רגיל, כמו בעברית, ולכן הוא נשמע לא גמור."},
    {t:"inv", h:"לא היה לי מושג שהיא המנכ״לית.", w:"Little I knew that she was the CEO.", o:["Little did I know that she was the CEO.","Little I knew that she was the CEO.","Little knew I that she was the CEO."],
     y:"Little did I know הוא ביטוי קבוע עם היפוך ו־did: לא היה לי מושג. Little I knew חסר את ההיפוך. Little knew I הופך את הפועל עצמו, וזה לא אפשרי באנגלית של היום: מביאים did, והפועל know חוזר לבסיס."},
    {t:"inv", h:"אילו ידעתי, הייתי מתקשר.", w:"Had I know, I would have called.", o:["Had I known, I would have called.","Had I know, I would have called.","If had I known, I would have called."],
     y:"Had I known = If I had known, בלי if. אחרי had באה צורה שלישית: known, ולא know. אם משתמשים בהיפוך, if נעלם לגמרי: If had I known שגוי. בחלק השני הכול רגיל: I would have called."},
    {t:"inv", h:"אם תצטרך משהו, תתקשר אליי.", w:"Should you will need anything, call me.", o:["Should you need anything, please call me.","Should you will need anything, call me.","If should you need anything, call me."],
     y:"Should you need = If you need, ברשמיות. אחרי should הפועל בבסיס, בלי will (should ו־will לא באים יחד). ואם פותחים ב־Should, אין if. זה נפוץ מאוד בסוף מיילים רשמיים, ולכן כדאי להכיר אותו."}
  ],
  choose: [
    {t:"cleft", s:"What we need ___ more time.", o:["is","it is","that"], y:"התשובה: is. What we need is + הדבר החשוב. it מיותר, כי What we need כבר פותח את המשפט. that לא נותן פועל למשפט."},
    {t:"cleft", s:"It was Dana ___ found the bug.", o:["who","she","what"], y:"התשובה: who. It was + אדם + who + שאר המשפט. she פותח משפט חדש במקום לחבר, ו־what לא מחבר אדם. לדבר משתמשים ב־that."},
    {t:"cleft", s:"The ___ is, we don't have the budget.", o:["thing","think","what"], y:"התשובה: thing. The thing is, … = העניין הוא. think הוא פועל, לא שם, ו־The what is לא קיים באנגלית."},
    {t:"cleft", s:"I ___ understand your concern.", o:["do","am","does"], y:"התשובה: do. do לפני פועל בבסיס מדגיש: אני באמת מבין. am לא בא לפני understand, ו־does הוא רק ל־he, she, it."},
    {t:"cleft", s:"We did ___ to call you.", o:["try","tried","trying"], y:"התשובה: try. אחרי did הפועל חוזר לבסיס, כמו בשאלה ובשלילה. tried הוא עבר כפול, ו־trying לא מתאים אחרי did."},
    {t:"cleft", s:"___ I want is a chance.", o:["All","Every","Everything that it"], y:"התשובה: All. All I want is… = כל מה שאני רוצה זה. Every לא בא כך לפני I, ו־Everything that it מוסיף it מיותר."},
    {t:"cleft", s:"It's not the price ___ worries me, it's the quality.", o:["that","what","it"], y:"התשובה: that. It's not X that…, it's Y: מתקנים את מה שהשומע חשב. what ו־it לא מחברים את החלק השני כאן."},
    {t:"inv", s:"Never ___ I seen such a result.", o:["have","I have","did"], y:"התשובה: have. Never בהתחלה ← הקרון have קופץ לפני I. I have כבר לא היפוך, ו־did לא מתאים לפני seen (צורה שלישית)."},
    {t:"inv", s:"Not only ___ we grow, but we also saved money.", o:["did","we","do"], y:"התשובה: did. אין קרון במשפט, ולכן מביאים did, בעבר, ואז מי שעושה והפועל בבסיס: did we grow. do הוא הווה, ו־we לבד אינו היפוך."},
    {t:"inv", s:"Only then ___ I understand the problem.", o:["did","I","have"], y:"התשובה: did. Only then ← היפוך עם did, ואחריו understand בבסיס. I לבד משאיר סדר רגיל, ו־have לא מתאים לפני understand בבסיס."},
    {t:"inv", s:"Little did I ___ that she was the CEO.", o:["know","knew","known"], y:"התשובה: know. אחרי did הפועל בבסיס: Little did I know. knew הוא עבר כפול עם did, ו־known היא צורה שלישית שבאה רק אחרי have."},
    {t:"inv", s:"___ I known, I would have called.", o:["Had","If","Have"], y:"התשובה: Had. Had I known = If I had known, עם היפוך ובלי if. If I known חסר had, ו־Have הוא הווה ולא מתאים לדמיון על העבר."},
    {t:"inv", s:"___ you need anything, please call me.", o:["Should","Would","Will"], y:"התשובה: Should. Should you need… = If you need…, רשמי ומנומס. Would you need ו־Will you need נשמעים כמו שאלות, ולא כמו תנאי."},
    {t:"inv", s:"Rarely ___ we get a second chance.", o:["do","we","are"], y:"התשובה: do. Rarely בהתחלה ← היפוך. בהווה עם we מביאים do, ואז get בבסיס. are לא מתאים לפני get, ו־we לבד אינו היפוך."}
  ],
  meaning: [
    {t:"cleft", e:"What we need is more time.", o:["המסר: אנחנו צריכים זמן, וזה העיקר","שאלה: מה אנחנו צריכים?","אנחנו צריכים את זה, ועוד זמן"], y:"What we need כאן הוא ״מה שאנחנו צריכים״, ולא שאלה. ״מה אנחנו צריכים?״ הוא What do we need?, עם do. הדבר החשוב, more time, מחכה לסוף המשפט, ושם הוא נשמע הכי חזק. ״אנחנו צריכים את זה, ועוד זמן״ היה We need it, and more time."},
    {t:"cleft", e:"It was Dana who found the bug.", o:["דווקא דנה מצאה את הבאג, ולא מישהו אחר","דנה הייתה באג","מי מצא את הבאג של דנה?"], y:"It was X who… מדגיש את מי שעשה: דנה, ולא אני או מישהו אחר. זה לא שאלה, ודנה כמובן היא לא הבאג עצמו. ״מי מצא את הבאג של דנה?״ הוא Who found Dana's bug?"},
    {t:"cleft", e:"I do understand your concern.", o:["אני באמת מבין את החשש שלך","אני עושה את החשש שלך","אני לא מבין את החשש שלך"], y:"do לפני פועל בבסיס במשפט חיובי מדגיש אותו: ״אני כן מבין״, כתשובה לספק. do כאן לא אומר ״לעשות״. ״אני עושה את…״ היה I do ואחריו דבר, למשל I do my homework. כאן אחרי do בא פועל."},
    {t:"cleft", e:"The thing is, I've never done this before.", o:["העניין הוא שמעולם לא עשיתי את זה","הדבר הזה נעשה כבר","הדבר הוא חדש"], y:"The thing is, … פותח הסבר חשוב או וידוי: ״העניין הוא ש…״. thing כאן לא מדבר על חפץ, אלא מכין את השומע."},
    {t:"inv", e:"Never have I seen such a result.", o:["מעולם לא ראיתי תוצאה כזאת","האם אי פעם ראיתי תוצאה כזאת?","אף פעם אל תראה תוצאה כזאת"], y:"המשפט מתחיל ב־Never, ולכן have קופץ לפני I. זה נראה כמו שאלה, אבל זו אמירה דרמטית. ״האם אי פעם ראיתי?״ הוא Have I ever seen such a result?, עם ever ועם סימן שאלה. ״אף פעם אל תראה״ היא פקודה, ובה אין I."},
    {t:"inv", e:"Not only did we grow, but we also saved money.", o:["לא רק שגדלנו, אלא גם חסכנו","האם גדלנו? וחסכנו","לא גדלנו, אבל חסכנו"], y:"Not only…, but also = לא רק…, אלא גם. זה לא שלילה (לא גדלנו), אלא שתי הצלחות. did כאן הוא חלק מההיפוך."},
    {t:"inv", e:"Had I known, I would have called.", o:["אילו ידעתי, הייתי מתקשר","היה לי ידע, והתקשרתי","ידעתי, ולכן התקשרתי"], y:"Had I known = If I had known: דמיון על העבר. בפועל הוא לא ידע ולא התקשר. had כאן הוא קרון בהיפוך, לא ״היה לי״."},
    {t:"inv", e:"Should you need anything, please call me.", o:["אם תצטרך משהו, תתקשר אליי","אתה צריך להתקשר אליי","כדאי שתצטרך משהו"], y:"Should you need = If you need, ברשמיות. should כאן לא אומר ״כדאי״, אלא פותח תנאי מנומס, כמו בסוף מייל. ״אתה צריך להתקשר אליי״ הוא You should call me, עם you לפני should."}
  ],
  scene: {
    who: "Noa · your co-founder",
    intro: "מחר בבוקר הפיץ׳ למשקיעים. נועה, השותפה שלך, משחקת משקיעה קשוחה ובודקת אותך בפעם האחרונה. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: What we need is… ו־It was… who… שמים את המסר בסוף, בזרקור. Not only did we…, but… ו־Never have I… נשמעים חזק על במה. ו־do לפני פועל עונה לספק.",
    q: [
      {e:"So, in one sentence: what do you need from investors?", h:"הדגש: מה שאתם צריכים זה שני מיליון דולר.", m:"What we need is two million dollars."},
      {e:"Why should they believe in you?", h:"אמור שלא רק שגדלתם פי שלושה, אלא גם הורדתם עלויות.", m:"Not only did we grow three times, but we also cut our costs."},
      {e:"Who came up with the idea?", h:"הדגש: דווקא המורים שלנו נתנו לנו את הרעיון.", m:"It was our teachers who gave us the idea."},
      {e:"Investors will say you don't understand the market.", h:"ענה לספק עם do: אתם כן מבינים את השוק.", m:"We do understand the market."},
      {e:"What's the biggest risk, honestly?", h:"פתח עם The thing is, ואמור שאתם צריכים עוד מפתחים.", m:"The thing is, we need more developers."},
      {e:"And how do you feel about tomorrow?", h:"אמור בדרמה: מעולם לא הייתם כל כך מוכנים.", m:"Never have we been so ready."}
    ]
  }
});
