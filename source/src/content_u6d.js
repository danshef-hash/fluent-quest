/* World 6, unit 4: debate. Building an argument (There are three reasons why…, First of all, … Secondly, … Finally, …, My main point is that…, This means that…, As a result, …, Given that…, Admittedly, …, but…, On balance, …, What this shows is that…); rebuttal (That may be true, but…, I take the point, but…, I'd challenge that, Let me push back on that, That argument doesn't hold up, That's a false choice, Even if that were true, …, The evidence suggests otherwise, You're assuming that…, Correct me if I'm wrong, but…). */
window.UNITS.push({
  id: "u6d", world: 6, order: 4,
  chapter: "עולם 6 · הבמה",
  title: "דיבייט",
  story: "בכנס יש דיבייט חי: ״בינה מלאכותית בכיתה: עזרה או נזק?״. אתה בצד של ״עזרה״. מולך פרופסור גרנט, חוקר ותיק ונואם חד. בסוף היחידה תדע לבנות טיעון ברור בשלבים, להודות בנקודה טובה של הצד השני, ולהפריך טיעון בלי להתקיף את האדם.",
  goals: [
    "לפתוח טיעון במבנה: There are three reasons why… First of all, …",
    "לחבר סיבה לתוצאה: This means that… As a result, … Given that…",
    "להודות ולהמשיך: Admittedly, it's expensive, but…",
    "להפריך בנימוס: That may be true, but… I'd challenge that.",
    "לחשוף הנחה חלשה: You're assuming that… Even if that were true, …"
  ],
  coach: "World 6 (C2+), unit 'Debate': building an argument — signposting (There are three reasons why…, First of all / Firstly, …, Secondly, …, Finally, …, My main point is that…), cause and effect (This means that…, As a result, …, Therefore, …, Given that…, It follows that…), concession (Admittedly, …, but…, Granted, …, It's true that…, but…), summing up (On balance, …, What this shows is that…, All in all, …); rebuttal — That may be true, but…, I take the point, but…, I'd challenge that, Let me push back on that, That argument doesn't hold up, That's a false choice, Even if that were true, …, The evidence suggests otherwise, You're assuming that…, Correct me if I'm wrong, but…, That's not the whole picture. Typical Hebrew-speaker errors: 'First of all… second of all', 'In the first place' repeated, 'This is meaning that', 'Even if that was true' (acceptable in speech, but 'were' is the debating form), 'I disagree with you totally', attacking the person ('You don't understand'), 'Correct me if I wrong', 'Given to the fact', 'At the bottom line'.",
  ctx: window.FQ_CTX,
  mission: "w6",
  tools: [
  {
    id: "arg",
    name: "לבנות טיעון: There are three reasons why…",
    tag: "There are three reasons why… / First of all… / Admittedly…, but… / On balance…",
    goal: "לבנות טיעון שהקהל יכול לעקוב אחריו: להכריז על המבנה, לחבר סיבה לתוצאה, להודות בנקודה של הצד השני, ולסכם.",
    train: [["There are","be","יש"],["three reasons","rest","שלוש סיבות"],["why","q","למה"],["this","subj","זה"],["matters.","v","חשוב"]],
    hint: ["מכריזים על המבנה: There are three reasons why… / My main point is that…","מסמנים שלבים: First of all, … Secondly, … Finally, …","סיבה ותוצאה: This means that… / As a result, … / Given that…","מודים ומסכמים: Admittedly, …, but… / On balance, …"],
    dis: ["is","meaning","second","of"],
    chunks: [
      {e:"There are three reasons why …", h:"יש שלוש סיבות ש…"},
      {e:"First of all, …", h:"קודם כול, …"},
      {e:"My main point is that …", h:"הנקודה העיקרית שלי היא ש…"},
      {e:"This means that …", h:"פירוש הדבר ש…"},
      {e:"As a result, …", h:"כתוצאה מכך, …"},
      {e:"Admittedly, …, but …", h:"אני מודה ש…, אבל …"},
      {e:"On balance, …", h:"בשקלול הכול, …"},
      {e:"Given that …, …", h:"בהתחשב בכך ש…, …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "בדיבייט הקהל שומע אותך פעם אחת, בלי שקפים ובלי אפשרות לחזור אחורה. לכן טיעון טוב מכריז על המבנה שלו מראש, ומסמן כל שלב.",
        "מי שאומר There are three reasons why… נותן לקהל מפה. הקהל יודע כמה נקודות יש, ויודע מתי הגענו לסוף."
      ]},
      {h:"להכריז ולסמן", p:[
        "There are three reasons why this matters (יש שלוש סיבות שבגללן זה חשוב). My main point is that teachers need time (הנקודה העיקרית שלי היא שמורים צריכים זמן).",
        "מסמנים כל שלב: First of all, … (קודם כול). Secondly, … (שנית). Finally, … (ולבסוף).",
        "אחרי First of all לא ממשיכים ל־second of all, שנשמע ילדותי. אומרים Secondly, או The second reason is… (הסיבה השנייה היא…)."
      ]},
      {h:"סיבה ותוצאה", p:[
        "This means that… (זה אומר ש…): This means that teachers can focus on students (זה אומר שמורים יכולים להתמקד בתלמידים).",
        "As a result, … (כתוצאה מכך) אומר מה קרה: As a result, scores went up (כתוצאה מכך הציונים עלו). Therefore, … (לכן) אומר מה המסקנה: Therefore, we need more training (לכן אנחנו צריכים עוד הכשרה).",
        "Given that… הוא ״בהתחשב בכך ש…״: Given that most schools have no budget, the tool must be free (בהתחשב בכך שלרוב בתי הספר אין תקציב, הכלי חייב להיות בחינם)."
      ]},
      {h:"להודות בנקודה", p:[
        "להודות בנקודה של הצד השני: Admittedly, it's expensive, but it saves time (אני מודה, זה יקר, אבל זה חוסך זמן). Granted, the first version was slow (נכון, הגרסה הראשונה הייתה איטית). It's true that… but… (נכון ש… אבל…).",
        "הודאה בנקודה טובה של הצד השני מראה שאתה הוגן, ומחזקת את הטיעון שלך. השופטים והקהל אוהבים את זה."
      ]},
      {h:"לסכם", p:[
        "On balance, the benefits are greater than the risks (בסך הכול, כששוקלים את שני הצדדים, היתרונות גדולים מהסיכונים).",
        "What this shows is that… (מה שזה מראה הוא ש…). All in all, … (בסך הכול…).",
        "סיכום חוזר על המסר במילים אחרות, ולא מוסיף נקודה חדשה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית דיון נוטה להיות אסוציאטיבי: עוברים מנקודה לנקודה בלי להכריז. באנגלית, בדיבייט, המבנה הגלוי הוא חלק מהשכנוע.",
        "״זה אומר ש…״ יוצא This is meaning that. mean מתאר משמעות ולא פעולה, ולכן הוא לא מקבל ing: This means that."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "טיעון בלי מבנה, גם כשהוא חכם, נשמע מפוזר. הקהל מאבד את החוט.",
        "There are two reasons. First… Second… So, on balance… נשמע כמו מישהו שחשב על זה, גם אם התוכן פשוט."
      ]}
    ],
    bridges: [
      {h:"יש שלוש סיבות שזה חשוב", e:"There are three reasons why this matters.", n:"מספר בהתחלה נותן לקהל מפה: שלוש סיבות, והם יספרו איתך. matters עם s, כי this הוא אחד."},
      {h:"קודם כול, למורים אין זמן", e:"First of all, teachers don't have time.", n:"First of all הוא ״קודם כול״. אחריו Secondly ו־Finally, ולא second of all."},
      {h:"פירוש הדבר שהם יכולים להתמקד בתלמידים", e:"This means that they can focus on students.", n:"mean הוא מצב, ולכן This means ולא This is meaning."},
      {h:"אני מודה שזה יקר, אבל זה חוסך זמן", e:"Admittedly, it's expensive, but it saves time.", n:"נותנים נקודה לצד השני לפני שהוא מבקש אותה, ואז but והטיעון שלך."},
      {h:"בשקלול הכול, היתרונות גדולים מהסיכונים", e:"On balance, the benefits are greater than the risks.", n:"balance הוא ״מאזניים״: שקלת את שני הצדדים, ורק אז הכרעת."},
      {h:"בהתחשב בכך שלבתי ספר אין תקציב, זה חייב להיות חינמי", e:"Given that schools have no budget, it must be free.", n:"Given that הוא ״בהתחשב בכך ש…״. מתאים לעובדה שכולם מסכימים עליה."}
    ],
    pairs: [
      {same:1, a:["First of all…, second of all…","(נשמע ילדותי)"], b:["First of all…, secondly…","קודם כול…, שנית…"], w:"First of all פותח, אבל second of all ממשיך בצורה יומיומית. בדיבייט ובמצגת אומרים Secondly, או The second reason is. הקהל שומע שיש לך סדר, ויודע באיזה שלב של הטיעון אתה נמצא."},
      {a:["This is meaning that…","(שגוי)"], b:["This means that…","פירוש הדבר ש…"], w:"mean מתאר משמעות, לא פעולה שקורה עכשיו, ולכן הוא לא מקבל am/is/are + ing. אומרים This means, עם s, כי This הוא ״זה״, כמו it."},
      {a:["It's expensive. It saves time.","זה יקר. זה חוסך זמן."], b:["Admittedly, it's expensive, but it saves time.","אני מודה שזה יקר, אבל זה חוסך זמן."], w:"הראשון שם שתי עובדות זו ליד זו, והקהל לא יודע מה חשוב יותר. השני מודה בנקודה של הצד השני (Admittedly: ״יש להודות״), ומיד מראה ב־but למה היא פחות חשובה. מה שבא אחרי but הוא מה שזוכרים."},
      {a:["So, the AI is good.","אז, הבינה המלאכותית טובה."], b:["On balance, the benefits are greater than the risks.","בשקלול הכול, היתרונות גדולים מהסיכונים."], w:"הראשון קופץ למסקנה בלי לומר על מה היא נשענת. On balance פירושו ״אחרי ששקלנו את הכול״: אתה מכיר בכך שיש גם סיכונים, ומסביר לאיזה צד המאזניים נוטים. כך מסכמים טיעון שקול."}
    ],
    examples: [
      {e:"There are three reasons why this matters.", h:"יש שלוש סיבות שזה חשוב.", c:"work"},
      {e:"First of all, teachers don't have time.", h:"קודם כול, למורים אין זמן.", c:"learn"},
      {e:"This means that they can focus on students.", h:"פירוש הדבר שהם יכולים להתמקד בתלמידים.", c:"learn"},
      {e:"Admittedly, it's expensive, but it saves time.", h:"אני מודה שזה יקר, אבל זה חוסך זמן.", c:"work"},
      {e:"On balance, the benefits are greater than the risks.", h:"בשקלול הכול, היתרונות גדולים מהסיכונים.", c:"tech"},
      {e:"Given that schools have no budget, it must be free.", h:"בהתחשב בכך שלבתי ספר אין תקציב, זה חייב להיות חינמי.", c:"learn"},
      {e:"My main point is that kids learn by doing.", h:"הנקודה העיקרית שלי היא שילדים לומדים מתוך עשייה.", c:"learn"},
      {e:"Secondly, it's easy to use.", h:"שנית, זה קל לשימוש.", c:"tech"},
      {e:"Finally, parents love it.", h:"ולבסוף, ההורים אוהבים את זה.", c:"home"},
      {e:"As a result, scores went up by ten percent.", h:"כתוצאה מכך, הציונים עלו בעשרה אחוזים.", c:"learn"},
      {e:"Therefore, we need more training for teachers.", h:"לכן, אנחנו צריכים עוד הכשרה למורים.", c:"learn"},
      {e:"Granted, the first version was slow.", h:"נכון, הגרסה הראשונה הייתה איטית.", c:"tech"},
      {e:"What this shows is that the method works.", h:"מה שזה מראה הוא שהשיטה עובדת.", c:"work"},
      {e:"It's true that it takes time, but it's worth it.", h:"נכון שזה לוקח זמן, אבל זה שווה את זה.", c:"feel"},
      {e:"All in all, it was a good year.", h:"בסך הכול, זו הייתה שנה טובה.", c:"work"},
      {e:"The second reason is cost.", h:"הסיבה השנייה היא העלות.", c:"work"},
      {e:"If we look at the data, the answer is clear.", h:"אם מסתכלים על הנתונים, התשובה ברורה.", c:"work"},
      {e:"Let me explain why.", h:"תנו לי להסביר למה.", c:"learn"},
      {e:"It follows that we should start small.", h:"מכאן נובע שכדאי להתחיל בקטן.", c:"work"},
      {e:"Public transport is cheaper, faster, and better for the planet.", h:"תחבורה ציבורית זולה יותר, מהירה יותר וטובה יותר לכדור הארץ.", c:"travel"},
      {e:"First of all, home cooking is healthier.", h:"קודם כול, בישול ביתי בריא יותר.", c:"food"},
      {e:"Given the price, the quality is excellent.", h:"בהתחשב במחיר, האיכות מצוינת.", c:"fun"},
      {e:"Admittedly, I'm not a big fan of football.", h:"אני מודה שאני לא אוהד גדול של כדורגל.", c:"fun"},
      {e:"This is why we chose a different approach.", h:"זו הסיבה שבחרנו בגישה אחרת.", c:"work"},
      {e:"In other words, it pays for itself.", h:"במילים אחרות, זה מחזיר את עצמו.", c:"work"},
      {e:"On balance, I'd say working from home is better.", h:"בשקלול הכול, הייתי אומר שעבודה מהבית עדיפה.", c:"home"},
      {e:"Kids need screens less, not more.", h:"ילדים צריכים פחות מסכים, לא יותר.", c:"home"},
      {e:"As a result, we've saved two hours a week.", h:"כתוצאה מכך, חסכנו שעתיים בשבוע.", c:"work"},
      {e:"For these reasons, I believe we should vote yes.", h:"מהסיבות האלה, אני מאמין שצריך להצביע בעד.", c:"work"},
      {e:"The first point is simple: learning should be fun.", h:"הנקודה הראשונה פשוטה: למידה צריכה להיות כיפית.", c:"learn"},
      {e:"Friendship matters more than winning.", h:"חברות חשובה יותר מניצחון.", c:"friends"},
      {e:"That's why I think we need a change.", h:"בגלל זה אני חושב שאנחנו צריכים שינוי.", c:"feel"}
    ]
  },
  {
    id: "reb",
    name: "להפריך: That may be true, but…",
    tag: "That may be true, but… / I'd challenge that. / Even if that were true, … / You're assuming that…",
    goal: "לענות לטיעון של הצד השני: להכיר במה שנכון בו, לחשוף את החולשה שלו, ולהציג את שלך, בלי להתקיף את האדם.",
    train: [["That","subj","זה"],["may be","rest","אולי"],["true,","rest","נכון"],["but","q","אבל"],["it's not the whole picture.","rest","השאר"]],
    hint: ["מכירים ואז הופכים: That may be true, but… / I take the point, but…","חולקים ישירות, בנימוס: I'd challenge that. / Let me push back on that.","חושפים הנחה: You're assuming that… / That's a false choice.","גם אם: Even if that were true, … (were גם עם that ו־it)"],
    dis: ["wrong","you","no","was"],
    chunks: [
      {e:"That may be true, but …", h:"ייתכן שזה נכון, אבל …"},
      {e:"I take the point, but …", h:"אני מקבל את הנקודה, אבל …"},
      {e:"I'd challenge that.", h:"הייתי חולק על זה."},
      {e:"Let me push back on that.", h:"תן לי לחלוק על זה."},
      {e:"That argument doesn't hold up.", h:"הטיעון הזה לא עומד."},
      {e:"Even if that were true, …", h:"גם אם זה היה נכון, …"},
      {e:"You're assuming that …", h:"אתה מניח ש…"},
      {e:"The evidence suggests otherwise.", h:"הראיות מצביעות על משהו אחר."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "הפרכה טובה תוקפת את הטיעון, לא את האדם. היא מכירה במה שנכון בו, ואז מראה איפה הוא נשבר: בנתונים, בהנחה, או בכך שהוא מציג רק חלק מהתמונה.",
        "בדיבייט באנגלית, טון רגוע ומנומס הוא חלק מהניצחון. מי שמתעצבן נשמע כאילו אין לו תשובה."
      ]},
      {h:"להכיר ואז להפוך", p:[
        "That may be true, but… (זה אולי נכון, אבל…). I take the point, but… (אני מקבל את הנקודה, אבל…). That's a fair point, but… (זו נקודה הוגנת, אבל…).",
        "קודם מכירים במה שנכון. כך הקהל רואה שאתה הוגן, ואז ה־but שלך חזק יותר."
      ]},
      {h:"לחלוק ישירות", p:[
        "I'd challenge that (הייתי חולק על זה). Let me push back on that (הרשה לי לחלוק על זה). That argument doesn't hold up, because… (הטיעון הזה לא מחזיק, כי…).",
        "אפשר גם לתת לראיות לדבר: The evidence suggests otherwise (הראיות מצביעות על ההפך). That's not the whole picture (זו לא כל התמונה).",
        "push back on הוא מילה במילה ״לדחוף בחזרה״. הוא נשמע ענייני ולא כועס, ולכן אומרים אותו הרבה גם בישיבות עבודה."
      ]},
      {h:"לחשוף הנחה", p:[
        "לכל טיעון יש הנחה שלא תמיד אומרים בקול. You're assuming that teachers don't want help (אתה מניח שמורים לא רוצים עזרה). ברגע שאומרים אותה, אפשר לבדוק אם היא נכונה.",
        "Correct me if I'm wrong, but didn't your own study show the opposite? (תקן אותי אם אני טועה, אבל המחקר שלכם עצמו לא הראה את ההפך?) זו שאלה מנומסת שמצביעה על סתירה.",
        "That's a false choice: we can have both (זו בחירה כוזבת: אפשר גם וגם). אומרים את זה כשהצד השני מציג רק שתי אפשרויות, ויש עוד."
      ]},
      {h:"Even if that were true", p:[
        "Even if that were true, it wouldn't change the result (גם אם זה היה נכון, זה לא היה משנה את התוצאה). אתה לא מסכים, רק מראה שהטיעון לא עוזר לצד השני.",
        "אומרים were ולא was, כי זה דמיון: ״גם אם נניח שזה נכון״. זה אותו were של If I were you. בדיבור שומעים גם was."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ויכוח חם, עם ״לא נכון!״ ו״אתה לא מבין״, נשמע לפעמים רגיל. באנגלית, על במה, זה נשמע כמו התקפה אישית, והקהל עובר לצד השני.",
        "״תתקן אותי אם אני טועה״ יוצא Correct me if I wrong, כי בעברית אין מילה ל־am. צריך Correct me if I'm wrong."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "You're wrong, you don't understand education (אתה טועה, אתה לא מבין בחינוך): זו התקפה על האדם. גם אם אתה צודק, הקהל מרחם על הצד השני.",
        "I take the point, but the evidence suggests otherwise. In our forty schools… (אני מקבל את הנקודה, אבל הראיות מצביעות על ההפך. בארבעים בתי הספר שלנו…): רגוע, הוגן ומבוסס. כך נשמע מי שמנצח בוויכוח."
      ]}
    ],
    bridges: [
      {h:"ייתכן שזה נכון, אבל זו לא כל התמונה", e:"That may be true, but it's not the whole picture.", n:"may be הוא ״ייתכן״, בשתי מילים. the whole picture הוא ״כל התמונה״: הטיעון נכון, אבל חלקי."},
      {h:"הייתי חולק על זה", e:"I'd challenge that.", n:"I'd מרכך, ו־that מצביע על הטיעון. אתה מאתגר את הרעיון, ולא את האדם."},
      {h:"גם אם זה היה נכון, זה לא היה משנה את התוצאה", e:"Even if that were true, it wouldn't change the result.", n:"were ולא was: דמיון. אתה אומר ״זה לא נכון, אבל נניח שכן״."},
      {h:"אתה מניח שמורים לא רוצים עזרה", e:"You're assuming that teachers don't want help.", n:"assume הוא ״להניח בלי לבדוק״. במקום להתווכח, מראים על מה הטיעון עומד."},
      {h:"הראיות מצביעות על משהו אחר", e:"The evidence suggests otherwise.", n:"otherwise כאן הוא ״אחרת, להפך״. the evidence הוא יחיד, ולכן suggests עם s."},
      {h:"תתקן אותי אם אני טועה, אבל…", e:"Correct me if I'm wrong, but didn't your study show the opposite?", n:"נשמע צנוע, אבל בעצם אתה בטוח שאתה צודק. אחרי but באה שאלה שלילית: didn't."}
    ],
    pairs: [
      {a:["You're wrong.","אתה טועה. (התקפה)"], b:["I'd challenge that.","הייתי חולק על זה. (ענייני)"], w:"You're wrong מדבר על האדם, ונשמע כמו התקפה. I'd challenge that מדבר על הטענה (that), ולכן אפשר לחלוק בתוקף בלי לפגוע."},
      {same:1, a:["Even if that was true…","(בדיבור, בסדר)"], b:["Even if that were true…","גם אם זה היה נכון… (חד יותר)"], w:"אחרי if בדמיון, be הופך ל־were עם כולם, גם עם that ועם I: If I were you. בדיבור יומיומי שומעים גם was. בדיבייט ובכתיבה were נשמע מדויק ומשכיל. Even if פירושו ״אפילו אם״."},
      {a:["Correct me if I wrong.","(שגוי)"], b:["Correct me if I'm wrong.","תתקן אותי אם אני טועה."], w:"wrong הוא תיאור (״טועה״), לא פועל. באנגלית תיאור צריך לפניו be, ועם I זה am: if I'm wrong. בעברית אין כאן מילה כזאת, ולכן קל לשכוח אותה."},
      {a:["No! That's not true!","לא! זה לא נכון!"], b:["That may be true in some cases, but the evidence suggests otherwise.","ייתכן שזה נכון בחלק מהמקרים, אבל הראיות מצביעות על משהו אחר."], w:"הראשון הוא רק ״לא״ חזק, והקהל נשאר עם שתי דעות. השני רגוע: הוא מכיר בכך שלפעמים זה נכון, ואז מבסס את המחלוקת על ראיות. suggests otherwise פירושו ״מרמז על משהו אחר״."}
    ],
    examples: [
      {e:"That may be true, but it's not the whole picture.", h:"ייתכן שזה נכון, אבל זו לא כל התמונה.", c:"work"},
      {e:"I'd challenge that.", h:"הייתי חולק על זה.", c:"work"},
      {e:"Even if that were true, it wouldn't change the result.", h:"גם אם זה היה נכון, זה לא היה משנה את התוצאה.", c:"work"},
      {e:"You're assuming that teachers don't want help.", h:"אתה מניח שמורים לא רוצים עזרה.", c:"learn"},
      {e:"The evidence suggests otherwise.", h:"הראיות מצביעות על משהו אחר.", c:"learn"},
      {e:"Correct me if I'm wrong, but didn't your study show the opposite?", h:"תתקן אותי אם אני טועה, אבל המחקר שלך לא הראה את ההפך?", c:"learn"},
      {e:"I take the point, but the cost is too high.", h:"אני מקבל את הנקודה, אבל העלות גבוהה מדי.", c:"work"},
      {e:"Let me push back on that.", h:"תן לי לחלוק על זה.", c:"work"},
      {e:"That argument doesn't hold up.", h:"הטיעון הזה לא עומד.", c:"work"},
      {e:"That's a false choice. We can have both.", h:"זו בחירה כוזבת. אפשר גם וגם.", c:"work"},
      {e:"That's a fair point, but our data shows the opposite.", h:"זו נקודה הוגנת, אבל הנתונים שלנו מראים את ההפך.", c:"tech"},
      {e:"With all due respect, I see it differently.", h:"בכל הכבוד, אני רואה את זה אחרת.", c:"work"},
      {e:"That's not quite what the study says.", h:"זה לא בדיוק מה שהמחקר אומר.", c:"learn"},
      {e:"I'm not sure that follows.", h:"אני לא בטוח שזה נובע מזה.", c:"work"},
      {e:"If that were the case, nobody would use it.", h:"אילו זה היה המצב, אף אחד לא היה משתמש בזה.", c:"tech"},
      {e:"You're comparing apples and oranges.", h:"אתה משווה בין דברים שונים לגמרי.", c:"food"},
      {e:"That's one study. There are dozens that say otherwise.", h:"זה מחקר אחד. יש עשרות שאומרים אחרת.", c:"learn"},
      {e:"I'd question that number.", h:"הייתי מטיל ספק במספר הזה.", c:"work"},
      {e:"Even if it were cheaper, it would still be slower.", h:"גם אם זה היה זול יותר, זה עדיין היה איטי יותר.", c:"travel"},
      {e:"That's a big assumption.", h:"זו הנחה גדולה.", c:"work"},
      {e:"Fair enough, but what about the kids who can't afford it?", h:"הוגן, אבל מה לגבי הילדים שאין להם כסף לזה?", c:"home"},
      {e:"I hear what you're saying, but I don't agree.", h:"אני שומע מה שאתה אומר, אבל אני לא מסכים.", c:"friends"},
      {e:"That might work in theory, but not in practice.", h:"זה אולי עובד בתיאוריה, אבל לא במציאות.", c:"work"},
      {e:"You've left out one important fact.", h:"השמטת עובדה חשובה אחת.", c:"work"},
      {e:"It's not either-or. It's both.", h:"זה לא או־או. זה גם וגם.", c:"feel"},
      {e:"I'd turn that argument around.", h:"הייתי הופך את הטיעון הזה.", c:"work"},
      {e:"Let's look at what actually happened.", h:"בוא נסתכל על מה שקרה בפועל.", c:"work"},
      {e:"That may be true for big cities, but not for small towns.", h:"ייתכן שזה נכון לערים גדולות, אבל לא לעיירות קטנות.", c:"travel"},
      {e:"With respect, that's not what I said.", h:"בכל הכבוד, זה לא מה שאמרתי.", c:"friends"},
      {e:"The problem with that argument is the timing.", h:"הבעיה עם הטיעון הזה היא התזמון.", c:"work"},
      {e:"I take your point about the price, but the quality is much better.", h:"אני מקבל את הנקודה שלך לגבי המחיר, אבל האיכות הרבה יותר טובה.", c:"fun"},
      {e:"Even if you're right, it's still worth trying.", h:"גם אם אתה צודק, עדיין שווה לנסות.", c:"feel"}
    ]
  }
  ],
  traps: [
    {t:"arg", h:"קודם כול…, ושנית…", w:"First of all, … At second, …", o:["First of all, … Secondly, …","First of all, … At second, …","In first, … In second, …"],
     y:"First of all פותח, ואחריו Secondly, או The second reason is. At second, In first ו־In second הם תרגום של ״ראשית״ ו״שנית״, ולא קיימים. אפשר גם Firstly, … Secondly, … Finally."},
    {t:"arg", h:"פירוש הדבר שהם יכולים להתמקד בתלמידים.", w:"This is meaning that they can focus on students.", o:["This means that they can focus on students.","This is meaning that they can focus on students.","This means that they can to focus on students."],
     y:"mean הוא פועל של מצב, ולכן לא בא עם ing: This means that. בעברית ״זה אומר ש…״ מתורגם לפעמים ל־is meaning. ואחרי can בא פועל בבסיס בלי to: can focus, ולא can to focus."},
    {t:"arg", h:"אני מודה שזה יקר, אבל זה חוסך זמן.", w:"I admit that it's expensive but it's save time.", o:["Admittedly, it's expensive, but it saves time.","I admit that it's expensive but it's save time.","Admittedly it is expensive, but it is saves time."],
     y:"Admittedly, … , but… היא הדרך המקובלת להודות בנקודה ולהמשיך. I admit נכון, אבל רשמי וכבד יותר. it saves עם s, כי it הוא אחד ו־save כאן פועל. it's save ו־is saves מחברים be עם פועל, וזה שגוי."},
    {t:"arg", h:"בהתחשב בכך שלבתי ספר אין תקציב, …", w:"Given to the fact that schools have no budget, …", o:["Given that schools have no budget, …","Given to the fact that schools have no budget, …","Giving that schools have no budget, …"],
     y:"Given that + משפט = בהתחשב בכך ש…. אפשר גם Given the fact that, אבל בלי to. Giving (עם ing) פירושו ״נותן״, וזו מילה אחרת לגמרי. Given that קצר וחד, ומתאים לדיבייט."},
    {t:"arg", h:"בשקלול הכול, היתרונות גדולים מהסיכונים.", w:"At the bottom line, the benefits are more big from the risks.", o:["On balance, the benefits are greater than the risks.","At the bottom line, the benefits are more big from the risks.","On balance, the benefits are greater from the risks."],
     y:"On balance = בשקלול הכול, סיכום שקול. ״בשורה התחתונה״ הוא The bottom line is, בלי At. בהשוואה: greater than, ולא more big ולא from. from הוא תרגום של ״מ־״ העברי, ובהשוואה אומרים than."},
    {t:"arg", h:"יש שלוש סיבות שזה חשוב.", w:"There is three reasons that it's important.", o:["There are three reasons why this matters.","There is three reasons that it's important.","It has three reasons why this matters."],
     y:"לפני רבים: There are, ולא There is. three reasons why = שלוש סיבות ש…, עם why. It has הוא תרגום של ״יש לזה״, ולא מתאים לפתיחה של טיעון. matters = חשוב, פועל שנשמע טבעי בדיבייט."},
    {t:"reb", h:"תתקן אותי אם אני טועה, אבל…", w:"Correct me if I wrong, but…", o:["Correct me if I'm wrong, but…","Correct me if I wrong, but…","Fix me if I'm mistake, but…"],
     y:"wrong הוא תיאור, ולכן צריך be: if I'm wrong. בעברית ״אני טועה״ הוא פועל, ולכן נשמט am. Fix me נשמע כמו ״תתקן אותי״ במובן של מכשיר מקולקל. I'm mistake שגוי: I'm mistaken, או פשוט I'm wrong. ב־if I wrong חסר am, בדיוק כמו ב־I tired."},
    {t:"reb", h:"גם אם זה היה נכון, זה לא היה משנה את התוצאה.", w:"Even if that is true, it won't change the result.", o:["Even if that were true, it wouldn't change the result.","Even if that is true, it won't change the result.","Even that were true, it wouldn't change the result."],
     y:"״גם אם זה היה נכון״ הוא דמיון: Even if that were true, ואז wouldn't. that is true ו־won't הופכים את זה להודאה שזה אולי נכון באמת. ובלי if (Even that were) המשפט שבור. Even לבד הוא ״אפילו״, ורק Even if הוא ״גם אם״."},
    {t:"reb", h:"אתה טועה (על במה, בדיבייט).", w:"You're wrong and you don't understand.", o:["I'd challenge that.","You're wrong and you don't understand.","You are not right at all."],
     y:"בדיבייט באנגלית תוקפים את הטיעון, לא את האדם. I'd challenge that ענייני ורגוע. You don't understand נשמע כמו עלבון, והקהל עובר לצד השני. You are not right at all ישיר מדי, וחסר בו המשך שמסביר למה."},
    {t:"reb", h:"ייתכן שזה נכון, אבל זו לא כל התמונה.", w:"Maybe it's true, but it's not all the picture.", o:["That may be true, but it's not the whole picture.","Maybe it's true, but it's not all the picture.","That maybe true, but it's not the whole picture."],
     y:"That may be true = ייתכן שזה נכון, פתיחה קבועה להפרכה. maybe במילה אחת הוא ״אולי״, ובא בתחילת משפט. may be בשתי מילים הוא ״עשוי להיות״, וזה מה שצריך כאן. ״כל התמונה״: the whole picture, ולא all the picture."},
    {t:"reb", h:"תן לי לחלוק על זה.", w:"Let me to push back that.", o:["Let me push back on that.","Let me to push back that.","Let me push that back on."],
     y:"push back on + דבר = לחלוק על. אחרי Let me בא פועל בבסיס, בלי to. on חובה לפני that: push back on that. push that back פירושו ״לדחות את זה״ (בזמן), משמעות אחרת לגמרי."},
    {t:"reb", h:"הראיות מצביעות על משהו אחר.", w:"The evidences show something other.", o:["The evidence suggests otherwise.","The evidences show something other.","The evidence suggests other."],
     y:"evidence היא מילה שלא סופרים, כמו information, ולכן בלי s, והפועל ביחיד: suggests. otherwise = אחרת, ההפך. something other לא שלם (צריך something else), ו־other לבד לא מתאים כאן."}
  ],
  choose: [
    {t:"arg", s:"There ___ three reasons why this matters.", o:["are","is","have"], y:"התשובה: are. There are לפני רבים (three reasons). There is לפני אחד, ו־There have לא מתאים כאן."},
    {t:"arg", s:"This ___ that they can focus on students.", o:["means","is meaning","mean"], y:"התשובה: means. This means that… = פירוש הדבר ש…. mean לא בא עם ing, ועם this הפועל מקבל s, כי זה אחד. is meaning לא מתאים, כי mean הוא מצב, כמו know או need."},
    {t:"arg", s:"___, it's expensive, but it saves time.", o:["Admittedly","Admitted","Admit"], y:"התשובה: Admittedly. Admittedly, …, but… = אני מודה ש…, אבל. Admitted ו־Admit לא פותחים כך משפט."},
    {t:"arg", s:"On ___, the benefits are greater than the risks.", o:["balance","the balance","balanced"], y:"התשובה: balance. On balance = בשקלול הכול, בלי the. balanced הוא תיאור, ולא מתאים לביטוי. זה סיכום שקול."},
    {t:"arg", s:"___ that schools have no budget, it must be free.", o:["Given","Giving","Give"], y:"התשובה: Given. Given that… = בהתחשב בכך ש…. Giving פירושו ״נותן״, ו־Give הוא פקודה (״תן!״). אחרי Given that בא משפט שלם."},
    {t:"arg", s:"As a ___, scores went up.", o:["result","results","resulted"], y:"התשובה: result. As a result = כתוצאה מכך. results ברבים לא מתאים אחרי a, ו־resulted הוא פועל."},
    {t:"arg", s:"First of all, … ___, it's easy to use.", o:["Secondly","At second","In second"], y:"התשובה: Secondly. אחרי First of all, השלב הבא הוא Secondly. At second ו־In second הם תרגום של ״בשנית״, ולא קיימים. (בדיבור שומעים גם Second of all.)"},
    {t:"reb", s:"That ___ be true, but it's not the whole picture.", o:["may","maybe","is maybe"], y:"התשובה: may. That may be true = ייתכן שזה נכון. maybe היא מילה אחת (אולי), ולא מתאימה לפני be."},
    {t:"reb", s:"Even if that ___ true, it wouldn't change the result.", o:["were","is","will be"], y:"התשובה: were. Even if that were true = גם אם זה היה נכון, דמיון. is ו־will be לא מתאימים לדמיון עם wouldn't."},
    {t:"reb", s:"Correct me if I'___ wrong.", o:["m","ve","d"], y:"התשובה: m. wrong הוא תיאור, ולכן צריך am: if I'm wrong. I've wrong היה ״יש לי שגוי״, ו־I'd wrong היה ״הייתי שגוי״ בלי be. אחרי שני אלה צריך פועל, ו־wrong הוא לא פועל."},
    {t:"reb", s:"Let me push back ___ that.", o:["on","to","of"], y:"התשובה: on. push back on = לחלוק על. to ו־of לא יוצרים את הביטוי הזה. push back בלי on יכול לומר גם ״לדחות בזמן״."},
    {t:"reb", s:"The evidence suggests ___.", o:["otherwise","other","others"], y:"התשובה: otherwise. suggests otherwise = מצביע על משהו אחר. other ו־others לא מתאימים בסוף המשפט במשמעות הזאת."},
    {t:"reb", s:"You're ___ that teachers don't want help.", o:["assuming","assume","assumed that"], y:"התשובה: assuming. You're assuming that… = אתה מניח ש…. אחרי you're בא ing. assume בבסיס לא בא אחרי be."},
    {t:"reb", s:"That argument doesn't hold ___.", o:["up","on","out"], y:"התשובה: up. doesn't hold up = לא עומד במבחן. hold on פירושו לחכות, ו־hold out פירושו להחזיק מעמד."}
  ],
  meaning: [
    {t:"arg", e:"Admittedly, it's expensive, but it saves time.", o:["אני מודה שזה יקר, אבל זה חוסך זמן","זה התקבל כיקר","אני מודה שזה חוסך זמן ויקר מדי"], y:"Admittedly = אני מודה ש…: מכירים בנקודה של הצד השני. אחרי but בא הטיעון שלך, שהוא החשוב יותר. ״זה התקבל כיקר״ מבלבל בין admit (להודות) ל־accept (לקבל). ובמשפט עצמו החיסכון בזמן הוא יתרון, לא עוד הודאה."},
    {t:"arg", e:"On balance, the benefits are greater than the risks.", o:["בשקלול הכול, היתרונות גדולים מהסיכונים","על המאזניים יש יתרונות","היתרונות והסיכונים שווים"], y:"On balance = אחרי ששוקלים הכול. זה סיכום שקול, שמכיר בכך שיש גם סיכונים, אבל מכריע לטובת היתרונות. ״שווים״ היה The benefits and risks are equal."},
    {t:"arg", e:"It follows that we should start small.", o:["מכאן נובע שכדאי להתחיל בקטן","זה עוקב אחרינו","זה בא אחרי ההתחלה הקטנה"], y:"It follows that… = מכאן נובע ש…: מסקנה הגיונית ממה שנאמר קודם. follow כאן לא אומר לעקוב אחרי מישהו."},
    {t:"arg", e:"Given that schools have no budget, it must be free.", o:["מאחר שלבתי ספר אין תקציב, זה חייב להיות חינמי","בתי הספר נתנו תקציב","אם ייתנו תקציב, זה יהיה חינמי"], y:"Given that = בהתחשב בכך ש…, מאחר ש…. given כאן לא אומר שמשהו ניתן, אלא פותח הנחה ידועה לכולם. ״אם ייתנו תקציב״ היה If they get a budget. כאן זו לא השערה, אלא עובדה ידועה."},
    {t:"reb", e:"That argument doesn't hold up.", o:["הטיעון הזה לא עומד במבחן","הטיעון לא מחזיק את עצמו פיזית","הטיעון לא מעוכב"], y:"doesn't hold up = לא עומד במבחן, נשבר כשבודקים אותו. זו הפרכה ישירה, אבל מנומסת, כי היא מדברת על הטיעון ולא על האדם. hold up הוא גם ״להחזיק מעמד״ פיזית וגם ״לעכב״, אבל כשמדברים על טיעון הוא תמיד ״לעמוד במבחן״."},
    {t:"reb", e:"That's a false choice.", o:["זו בחירה כוזבת: יש עוד אפשרויות","זו בחירה שגויה שעשית","זו הבחירה היחידה שיש"], y:"a false choice = כשמישהו מציג רק שתי אפשרויות, כאילו אין עוד. ההמשך הטבעי: We can have both. ״בחירה שגויה שעשית״ הייתה the wrong choice. false כאן הוא ״מדומה״: הבחירה עצמה מוצגת לא נכון."},
    {t:"reb", e:"You're comparing apples and oranges.", o:["אתה משווה דברים שאי אפשר להשוות","אתה מדבר על פירות","אתה מעדיף תפוחים"], y:"apples and oranges = שני דברים שונים לגמרי, שאי אפשר להשוות ביניהם. זה ניב, ולא מדובר בפירות. ״אתה מעדיף תפוחים״ הוא You prefer apples."},
    {t:"reb", e:"Let me push back on that.", o:["תן לי לחלוק על זה","תן לי לדחוף את זה אחורה","תן לי לדחות את זה למחר"], y:"push back on הוא ״לחלוק על״, להתנגד בנימוס, ביטוי נפוץ מאוד בעבודה. זה לא ״לדחוף אחורה״ ביד. כשאין on, הביטוי push back יכול גם לומר ״לדחות למועד מאוחר יותר״: We pushed back the meeting."}
  ],
  scene: {
    who: "Professor Grant · debate opponent",
    intro: "דיבייט חי: ״בינה מלאכותית בכיתה: עזרה או נזק?״. אתה בצד של ״עזרה״, ופרופסור גרנט מולך. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: There are… reasons why ו־First of all מכריזים על המבנה. Admittedly, …, but מודה בנקודה וממשיך. That may be true, but… ו־Even if that were true… מפריכים בלי לתקוף את האדם.",
    q: [
      {e:"The floor is yours. Why is AI good for classrooms?", h:"הכרז: יש שתי סיבות שזה חשוב.", m:"There are two reasons why this matters."},
      {e:"Go on, what's the first?", h:"אמור: קודם כול, למורים אין מספיק זמן.", m:"First of all, teachers don't have enough time."},
      {e:"But AI is expensive. Schools can't pay for it.", h:"הודה וחזור לטיעון: אני מודה שזה יקר, אבל זה חוסך שעות.", m:"Admittedly, it's expensive, but it saves hours."},
      {e:"Studies show children learn less with screens.", h:"הפרך בנימוס: ייתכן שזה נכון, אבל זו לא כל התמונה.", m:"That may be true, but it's not the whole picture."},
      {e:"And if AI replaces teachers completely?", h:"ענה: גם אם זה היה נכון, תלמידים עדיין היו צריכים מבוגרים.", m:"Even if that were true, students would still need adults."},
      {e:"Your conclusion, please.", h:"סכם: בשקלול הכול, היתרונות גדולים מהסיכונים.", m:"On balance, the benefits are greater than the risks."}
    ]
  }
});
