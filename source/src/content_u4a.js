/* World 4, unit 1: regrets. should have / shouldn't have / could have + V3; the third conditional (If I had known, I would have…), I wish I had…, If only… */
window.UNITS.push({
  id: "u4a", world: 4, order: 1,
  chapter: "עולם 4 · מוביל פרויקטים",
  title: "להתחרט",
  story: "ההשקה הראשונה שלך כמוביל פרויקט לא הלכה טוב. ג׳וש, מנהל המוצר, עורך איתך סיכום: מה היה צריך לעשות אחרת, ומה היה קורה אילו. בסוף היחידה תדבר על העבר שלא היה, ותיתן ביקורת בלי להאשים.",
  goals: [
    "להתחרט על מה שלא עשית: I should have called you.",
    "להגיד שמשהו לא היה כדאי: I shouldn't have said that.",
    "להגיד שהייתה אפשרות: We could have won. You could have told me.",
    "לדמיין עבר אחר: If I had known, I would have come.",
    "להגיד ״הלוואי״ על העבר: I wish I had studied more."
  ],
  coach: "World 4 (B2), unit 'Regrets': should have / shouldn't have + past participle for regret and criticism about the past (I should have called; You shouldn't have!), could have + V3 for missed possibilities and soft criticism (You could have asked me), contractions should've / could've (never 'should of'), softer professional criticism (It might have been better to…; We should probably have checked); the third conditional If + had + V3, would have + V3 (also could have / might have), no would in the if-clause, 'd = had vs 'd = would, I wish I had + V3, If only I had…, contrast with first and second conditionals, a glimpse of mixed conditionals. Typical Hebrew-speaker errors (Hebrew uses הייתי in both halves): 'I should called', 'I didn't should say', 'He should has asked', 'We needed to check' for regret, 'should of', 'If I would have known', 'If you told me, I would help' about the past, 'I wish I studied' about the past, 'I wouldn't do that' about a finished event, 'would caught'.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "shh",
    name: "הייתי צריך: should have",
    tag: "I should have… / You shouldn't have… / We could have…",
    goal: "להגיד מה היה נכון לעשות בעבר ולא עשית, להתחרט, ולבקר בעדינות.",
    time: "regret",
    train: [["I","subj","מי"],["should have","have","הייתי צריך"],["called","v3","צורה שלישית"],["you","rest","השאר"]],
    hint: ["חרטה: משהו שלא עשית, ועכשיו חבל? should have + צורה שלישית","עשית, וזה לא היה כדאי? shouldn't have + צורה שלישית","הייתה אפשרות, ולא ניצלת אותה? could have + צורה שלישית","בדיבור: should've, could've (נשמע ״שוּדְב״). בכתיבה לא should of"],
    dis: ["had","did","of","to"],
    chunks: [
      {e:"I should have …", h:"הייתי צריך …"},
      {e:"I shouldn't have …", h:"לא הייתי צריך …"},
      {e:"You shouldn't have!", h:"לא היית צריך! (על מתנה)"},
      {e:"We could have …", h:"יכולנו …"},
      {e:"You could have told me.", h:"יכולת להגיד לי."},
      {e:"It would have been better to …", h:"היה עדיף …"},
      {e:"What should I have done?", h:"מה הייתי צריך לעשות?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "should have + הצורה השלישית פירושו ״הייתי צריך…״, ולא עשיתי. מדברים על העבר, על משהו שכבר אי אפשר לשנות.",
        "I should have called you אומר שני דברים בבת אחת: לא התקשרתי אליך, וחבל לי על זה."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + should have + V3",
        "§מי + shouldn't have + V3",
        "§מי + could have + V3",
        "אחרי should ו־could המילה have לא משתנה אף פעם, גם לא עם he ו־she: He should have asked. לא should has."
      ]},
      {h:"should have ו־shouldn't have", p:[
        "על עצמי זו חרטה: I should have saved the file (הייתי צריך לשמור את הקובץ, ולא שמרתי). על מישהו אחר זו ביקורת: You should have told me earlier (היית צריך להגיד לי קודם).",
        "shouldn't have הוא ההפך: עשינו, וזו הייתה טעות. We shouldn't have launched so early (לא היינו צריכים להשיק כל כך מוקדם). I shouldn't have eaten so much (לא הייתי צריך לאכול כל כך הרבה)."
      ]},
      {h:"could have: הייתה אפשרות", p:[
        "could have אומר ״יכולנו, אבל זה לא קרה״: We could have won (יכולנו לנצח, ולא ניצחנו). We could have taken the train (יכולנו לנסוע ברכבת, ונסענו במשהו אחר).",
        "על מישהו אחר זו ביקורת רכה: You could have asked me (יכולת לשאול אותי). זה עדין יותר מ־You should have asked me, כי זה מזכיר אפשרות ולא חובה.",
        "ל־could have יש גם משמעות של ניחוש, ״אולי זה קרה״. עליה לומדים ביחידה הבאה."
      ]},
      {h:"הגייה וכתיבה", p:[
        "בדיבור have מתכווצת ונצמדת: should've נשמע ״שוּדֶב״, ו־could've נשמע ״קוּדֶב״. כדאי להכיר את הצליל, כי כמעט אף אחד לא אומר have במלואה.",
        "הצליל ״שוּדֶב״ דומה ל־should of, ולכן גם דוברי אנגלית כותבים כך לפעמים. זו טעות כתיב. תמיד כותבים should have."
      ]},
      {h:"ביקורת מנומסת בעבודה", p:[
        "You did it wrong נשמע כמו האשמה. אפשר לומר את אותו דבר ברכות: It might have been better to test it first (אולי היה עדיף לבדוק את זה קודם). We should probably have checked with the client (כנראה היינו צריכים לבדוק עם הלקוח).",
        "שים לב ל־We. כשאומרים We should have tested it more, הדובר כולל גם את עצמו, ואף אחד לא מרגיש שמאשימים רק אותו."
      ]},
      {h:"You shouldn't have!", p:[
        "You shouldn't have! הוא משפט קבוע כשמקבלים מתנה: ״לא היית צריך!״. למרות המילים, זו תודה ולא ביקורת.","אומרים את זה בחיוך, ולרוב ממשיכים מיד במחמאה: You shouldn't have! It's beautiful. (לא היית צריך! זה יפהפה.) אם אומרים את אותו משפט בטון רציני, ועם המשך, הוא חוזר להיות ביקורת: You shouldn't have said that."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״הייתי צריך להתקשר״ יוצא הרבה פעמים I needed to call. זה משפט נכון, אבל הוא אומר רק שהיה צורך להתקשר. השומע לא יודע אם התקשרת, ולא שומע חרטה. יוצא גם I should called, שבו חסר have.",
        "״הייתי צריך״ הוא לפעמים דווקא ״נאלצתי״: ״הייתי צריך לעבוד אתמול״, ובאמת עבדתי. זה לא should have אלא had to: I had to work yesterday."
      ]}
    ],
    bridges: [
      {h:"הייתי צריך להתקשר אליך", e:"I should have called you.", n:"״הייתי צריך״ שמתחרטים עליו הוא should have, ואחריו הצורה השלישית: called. המשפט אומר שבפועל לא התקשרתי."},
      {h:"לא הייתי צריך להגיד את זה", e:"I shouldn't have said that.", n:"shouldn't have אומר ההפך: כן אמרתי, וחבל. said היא גם הצורה השלישית של say."},
      {h:"יכולת לספר לי", e:"You could have told me.", n:"״יכולת״ עם טיפת ביקורת: הייתה לך אפשרות, ולא השתמשת בה. רך יותר מ־You should have."},
      {h:"היינו צריכים לבדוק את זה קודם", e:"We should have checked it first.", n:"we במקום you משתף את כולם באחריות. בעבודה זה נשמע הרבה פחות כמו האשמה."},
      {h:"לא היית צריך! (על מתנה)", e:"You shouldn't have!", n:"כך מודים על מתנה או על מחווה. המילים נשמעות כמו ביקורת, והמשמעות הפוכה: כמה נחמד מצידך."},
      {h:"מה הייתי צריך לעשות?", e:"What should I have done?", n:"בשאלה should עובר לפני I, ו־have נשאר במקומו: What should I have done?"}
    ],
    pairs: [
      {a:["I should call him.","כדאי שאתקשר אליו (עכשיו)."], b:["I should have called him.","הייתי צריך להתקשר אליו (ולא התקשרתי)."], w:"ה־have הוא כל ההבדל. בלעדיו העצה היא לעכשיו. איתו כבר מאוחר, וזו חרטה."},
      {a:["I should have left earlier.","הייתי צריך לצאת מוקדם יותר (ויצאתי מאוחר)."], b:["I shouldn't have left so early.","לא הייתי צריך לצאת כל כך מוקדם (ויצאתי)."], w:"בראשון לא יצאתי מוקדם, וחבל. בשני כן יצאתי מוקדם, וחבל. המשפט תמיד אומר את ההפך ממה שקרה."},
      {a:["You should have told me.","היית צריך לספר לי (ביקורת)."], b:["You could have told me.","יכולת לספר לי (ביקורת רכה יותר)."], w:"should have: זו הייתה חובתך. could have: הייתה לך אפשרות. לכן השני נשמע פחות כועס."},
      {a:["I needed to call him.","הייתי צריך להתקשר אליו (באמת היה צורך)."], b:["I should have called him.","הייתי צריך להתקשר (ולא התקשרתי, וחבל)."], w:"needed to רק מספר שהיה צורך, וכנראה גם התקשרתי. should have אומר שלא התקשרתי, ואני מצטער על זה."}
    ],
    examples: [
      {e:"I should have called you.", h:"הייתי צריך להתקשר אליך.", c:"friends"},
      {e:"I shouldn't have said that.", h:"לא הייתי צריך להגיד את זה.", c:"feel"},
      {e:"You could have told me.", h:"יכולת לספר לי.", c:"friends"},
      {e:"We should have checked it first.", h:"היינו צריכים לבדוק את זה קודם.", c:"work"},
      {e:"You shouldn't have! What a beautiful gift.", h:"לא היית צריך! איזו מתנה יפה.", c:"friends"},
      {e:"I should have saved the file.", h:"הייתי צריך לשמור את הקובץ.", c:"tech"},
      {e:"We should have left earlier.", h:"היינו צריכים לצאת מוקדם יותר.", c:"travel"},
      {e:"I shouldn't have eaten so much.", h:"לא הייתי צריך לאכול כל כך הרבה.", c:"food"},
      {e:"He should have asked for help.", h:"הוא היה צריך לבקש עזרה.", c:"work"},
      {e:"You could have hurt yourself!", h:"יכולת להיפגע!", c:"feel"},
      {e:"I should have studied harder.", h:"הייתי צריך ללמוד יותר קשה.", c:"learn"},
      {e:"They shouldn't have launched so early.", h:"הם לא היו צריכים להשיק כל כך מוקדם.", c:"tech"},
      {e:"What should I have done?", h:"מה הייתי צריך לעשות?", c:"feel"},
      {e:"We could have won the game.", h:"יכולנו לנצח במשחק.", c:"fun"},
      {e:"She should have been more careful.", h:"היא הייתה צריכה להיזהר יותר.", c:"daily"},
      {e:"I should have brought an umbrella.", h:"הייתי צריך להביא מטרייה.", c:"daily"},
      {e:"You shouldn't have paid for me.", h:"לא היית צריך לשלם עליי.", c:"food"},
      {e:"We could have taken the train.", h:"יכולנו לנסוע ברכבת.", c:"travel"},
      {e:"I should have listened to you.", h:"הייתי צריך להקשיב לך.", c:"friends"},
      {e:"The team should have tested it more.", h:"הצוות היה צריך לבדוק את זה יותר.", c:"tech"},
      {e:"I shouldn't have stayed up so late.", h:"לא הייתי צריך להישאר ער עד כל כך מאוחר.", c:"daily"},
      {e:"You should have seen his face!", h:"היית צריך לראות את הפרצוף שלו!", c:"fun", n:"זו לא נזיפה. בביטוי הזה should have seen אומר ״חבל שלא ראית״, כי זה היה מצחיק או מפתיע."},
      {e:"I could have done better.", h:"יכולתי לעשות את זה טוב יותר.", c:"learn"},
      {e:"We should have booked the hotel earlier.", h:"היינו צריכים להזמין את המלון מוקדם יותר.", c:"travel"},
      {e:"He shouldn't have shouted at her.", h:"הוא לא היה צריך לצעוק עליה.", c:"feel"},
      {e:"It would have been better to wait.", h:"היה עדיף לחכות.", c:"work"},
      {e:"I should have read the instructions.", h:"הייתי צריך לקרוא את ההוראות.", c:"tech"},
      {e:"You could have asked me first.", h:"יכולת לשאול אותי קודם.", c:"work"},
      {e:"We should have bought more food.", h:"היינו צריכים לקנות יותר אוכל.", c:"food"},
      {e:"I should have learned English earlier.", h:"הייתי צריך ללמוד אנגלית מוקדם יותר.", c:"learn"},
      {e:"She could have been a great doctor.", h:"היא יכלה להיות רופאה מעולה.", c:"learn"},
      {e:"I shouldn't have trusted him.", h:"לא הייתי צריך לסמוך עליו.", c:"friends"}
    ]
  },
  {
    id: "if3",
    name: "אילו… הייתי: If I had known…",
    tag: "If I had known, I would have… / I wish I had…",
    goal: "לדמיין עבר אחר: מה היה קורה אילו משהו היה אחרת.",
    time: "regret",
    train: [["If I had","have","If + had"],["known,","v3","צורה שלישית"],["I would have","have","would have"],["come","v3","צורה שלישית"]],
    hint: ["דמיון על העבר, שכבר לא ישתנה? If + had + צורה שלישית, would have + צורה שלישית","שני החלקים בצורה שלישית: If I had known, I would have come","בדיבור: If I'd known, I'd have come. ה־'d הראשון הוא had, השני would","הלוואי על העבר: I wish I had + צורה שלישית"],
    dis: ["will","knew","did","was"],
    chunks: [
      {e:"If I had known, …", h:"אילו ידעתי, …"},
      {e:"I would have …", h:"הייתי … (אז)"},
      {e:"I wouldn't have …", h:"לא הייתי …"},
      {e:"If you had told me, …", h:"אילו היית מספר לי, …"},
      {e:"I wish I had …", h:"חבל שלא … / הלוואי ש…"},
      {e:"If only I had …", h:"אילו רק …"},
      {e:"What would you have done?", h:"מה אתה היית עושה?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "דמיון על העבר: מה היה קורה אילו משהו היה אחרת. If I had known, I would have come (אם הייתי יודע, הייתי בא). במציאות לא ידעתי, ולכן לא באתי.",
        "הכול כבר קרה ואי אפשר לשנות אותו. המשפט רק מספר איך הסיפור היה נראה בגרסה אחרת."
      ]},
      {h:"איך בונים את זה", p:[
        "§If + had + V3, would have + V3",
        "§would have + V3 + if + had + V3",
        "הצורה השלישית מופיעה פעמיים, פעם בכל חלק: had known (הייתי יודע), would have come (הייתי בא). רק הקרונות שלפניה שונים."
      ]},
      {h:"שני 'd שונים", p:[
        "בדיבור שני החלקים מתקצרים ל־'d, ולכן הם נראים זהים: If I'd known, I'd have come.",
        "הראשון הוא had, והשני הוא would. מבחינים ביניהם לפי המילה הבאה. אם באה צורה שלישית (I'd known), זה had. אם באה have (I'd have come), זה would."
      ]},
      {h:"בלי would אחרי if", p:[
        "אחרי if אומרים had, ולא would: If I had known (אם הייתי יודע). לא If I would have known.",
        "בעברית ״הייתי״ מופיע פעמיים: ״אם הייתי יודע, הייתי בא״. באנגלית לכל ״הייתי״ יש תרגום אחר. הראשון, אחרי ״אם״, הוא had. השני, בתוצאה, הוא would have."
      ]},
      {h:"could have ו־might have", p:[
        "במקום would have אפשר לומר could have, ״היינו יכולים״: If we had left earlier, we could have caught the train (אם היינו יוצאים מוקדם יותר, היינו יכולים להספיק את הרכבת).",
        "אפשר גם might have, ״אולי היה״: If you had asked, she might have said yes (אם היית שואל, אולי היא הייתה מסכימה)."
      ]},
      {h:"I wish ו־If only", p:[
        "I wish על העבר הוא ״חבל ש…״, והמשפט אחריו הפוך ממה שקרה. I wish I had studied more: לא למדתי מספיק, וחבל. I wish I hadn't said that: אמרתי את זה, וחבל.",
        "If only I had listened! הוא ״אילו רק הקשבתי!״. המשמעות דומה ל־I wish, אבל הרגש חזק יותר."
      ]},
      {h:"שלושה סוגי תנאי", p:[
        "אותו גשם, בשלושה מצבים. הראשון אמיתי: If it rains, I'll stay home (אם יירד גשם, אשאר בבית). זה עוד יכול לקרות.",
        "השני הוא דמיון על עכשיו: If it rained, I'd stay home (אם היה יורד גשם, הייתי נשאר בבית). אין גשם, ואני רק מדמיין.",
        "השלישי הוא דמיון על העבר: If it had rained, I'd have stayed home (אם היה יורד אז גשם, הייתי נשאר בבית). אתמול לא ירד גשם, וזה כבר לא ישתנה."
      ]},
      {h:"הצצה: עבר שמשפיע על עכשיו", p:[
        "לפעמים העבר משפיע על ההווה: If I had taken that job, I would be rich now (אם הייתי לוקח אז את העבודה ההיא, הייתי עשיר היום). החלק של if מדבר על אז, ולכן had taken. התוצאה היא עכשיו, ולכן would be ולא would have been.",
        "המבנה הזה שימושי כשמדברים על החלטות גדולות: מקצוע, מעבר דירה, לימודים. המילה now בסוף עוזרת לשומע להבין שהתוצאה היא היום."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית אותו משפט, ״אם הייתי יודע״, מתאים גם לעכשיו וגם לעבר. באנגלית צריך לבחור: If I knew (אם הייתי יודע עכשיו), או If I had known (אם הייתי יודע אז).",
        "לכן קל לומר If you told me, I would help, כשמתכוונים למשהו שכבר עבר. השומע יבין שמדובר בעכשיו. על העבר אומרים If you had told me, I would have helped."
      ]}
    ],
    bridges: [
      {h:"אילו ידעתי, הייתי בא", e:"If I had known, I would have come.", n:"״אילו ידעתי״ על העבר הוא If I had known. בחלק השני would have come. שני החלקים מדברים על משהו שכבר אי אפשר לשנות."},
      {h:"אילו היית מספר לי, הייתי עוזר", e:"If you had told me, I would have helped.", n:"אחרי had וגם אחרי would have באה הצורה השלישית: told, helped."},
      {h:"לא הייתי עושה את זה", e:"I wouldn't have done that.", n:"would בלי if: ברור שמדובר ב״אני במקומך, אז״. done היא הצורה השלישית של do."},
      {h:"חבל שלא למדתי יותר", e:"I wish I had studied more.", n:"I wish על העבר צריך had ועוד צורה שלישית. ״חבל שלא״ בעברית שלילי, ובאנגלית המשפט חיובי."},
      {h:"אילו רק הקשבתי!", e:"If only I had listened!", n:"If only חזק ורגשי יותר מ־I wish. אפשר לומר אותו לבד, בלי חלק שני."},
      {h:"מה אתה היית עושה?", e:"What would you have done?", n:"would עובר לפני you, ו־have done נשאר אחריו. done ולא did."}
    ],
    pairs: [
      {a:["If I knew, I'd tell you.","אם הייתי יודע (עכשיו), הייתי אומר לך."], b:["If I had known, I'd have told you.","אילו ידעתי (אז), הייתי אומר לך."], w:"If I knew: אני לא יודע עכשיו. If I had known: לא ידעתי אז. ככל שהעבר רחוק יותר, הפועל זז עוד צעד אחורה."},
      {a:["I wish I had more time.","הלוואי שהיה לי יותר זמן (עכשיו)."], b:["I wish I had had more time.","חבל שלא היה לי יותר זמן (אז)."], w:"I wish I had: חסר לי עכשיו. I wish I had had: היה חסר לי אז. had פעמיים נראה מוזר, אבל הראשון הוא קרון והשני הוא ״היה לי״."},
      {a:["If I'd known…","אילו ידעתי… ('d = had)"], b:["I'd have come.","הייתי בא… ('d = would)"], w:"הסתכל על המילה שאחרי 'd. באה צורה שלישית (known)? זה had. באה have? זה would."},
      {a:["We would have won.","היינו מנצחים (בטוח)."], b:["We might have won.","אולי היינו מנצחים."], w:"would have: אין לי ספק שהיינו מנצחים. might have: אולי כן ואולי לא. could have: הייתה לנו אפשרות."}
    ],
    examples: [
      {e:"If I had known, I would have come.", h:"אילו ידעתי, הייתי בא.", c:"friends"},
      {e:"If you had told me, I would have helped.", h:"אילו היית מספר לי, הייתי עוזר.", c:"friends"},
      {e:"I wish I had studied more.", h:"חבל שלא למדתי יותר.", c:"learn"},
      {e:"If we had left earlier, we would have caught the train.", h:"אילו היינו יוצאים מוקדם יותר, היינו מספיקים את הרכבת.", c:"travel"},
      {e:"I wouldn't have done that.", h:"אני לא הייתי עושה את זה.", c:"feel"},
      {e:"If only I had listened!", h:"אילו רק הקשבתי!", c:"feel"},
      {e:"What would you have done?", h:"מה אתה היית עושה?", c:"work"},
      {e:"If she had asked, I would have said yes.", h:"אילו היא הייתה שואלת, הייתי מסכים.", c:"friends"},
      {e:"If I'd saved the file, I wouldn't have lost my work.", h:"אילו שמרתי את הקובץ, לא הייתי מאבד את העבודה.", c:"tech"},
      {e:"We would have won if we had played better.", h:"היינו מנצחים אילו שיחקנו טוב יותר.", c:"fun"},
      {e:"If it hadn't rained, we would have gone to the beach.", h:"אילו לא היה יורד גשם, היינו הולכים לים.", c:"fun"},
      {e:"I wish I had taken that job.", h:"חבל שלא לקחתי את העבודה ההיא.", c:"work"},
      {e:"If they had tested it, the app wouldn't have crashed.", h:"אילו הם היו בודקים, האפליקציה לא הייתה קורסת.", c:"tech"},
      {e:"If I had known about the traffic, I would have taken the train.", h:"אילו ידעתי על הפקקים, הייתי נוסע ברכבת.", c:"travel"},
      {e:"He would have been on time if he had left earlier.", h:"הוא היה מגיע בזמן אילו יצא מוקדם יותר.", c:"work"},
      {e:"If we had booked earlier, we could have saved money.", h:"אילו הזמנו מוקדם יותר, יכולנו לחסוך כסף.", c:"travel"},
      {e:"I wish I hadn't said that.", h:"חבל שאמרתי את זה.", c:"feel"},
      {e:"If you had called, I would have picked you up.", h:"אילו התקשרת, הייתי אוסף אותך.", c:"home"},
      {e:"If I had learned English as a kid, it would have been easier.", h:"אילו למדתי אנגלית בתור ילד, זה היה קל יותר.", c:"learn"},
      {e:"She might have stayed if we had asked her.", h:"אולי היא הייתה נשארת אילו ביקשנו ממנה.", c:"work"},
      {e:"If I hadn't missed the bus, I wouldn't have been late.", h:"אילו לא הייתי מפספס את האוטובוס, לא הייתי מאחר.", c:"daily"},
      {e:"If you had seen the movie, you would have loved it.", h:"אילו ראית את הסרט, היית אוהב אותו.", c:"fun"},
      {e:"I wish I had brought my camera.", h:"חבל שלא הבאתי את המצלמה.", c:"travel"},
      {e:"If the client had answered, we would have finished on time.", h:"אילו הלקוח היה עונה, היינו מסיימים בזמן.", c:"work"},
      {e:"If I had eaten breakfast, I wouldn't have been so hungry.", h:"אילו אכלתי ארוחת בוקר, לא הייתי כל כך רעב.", c:"food"},
      {e:"They would have come if they had known.", h:"הם היו באים אילו ידעו.", c:"friends"},
      {e:"If we had bought the house, we would have paid less.", h:"אילו קנינו את הבית, היינו משלמים פחות.", c:"home"},
      {e:"If I had backed up my phone, I wouldn't have lost the photos.", h:"אילו גיביתי את הטלפון, לא הייתי מאבד את התמונות.", c:"tech"},
      {e:"I wish I had spent more time with my grandparents.", h:"חבל שלא ביליתי יותר זמן עם סבא וסבתא.", c:"home"},
      {e:"If he had studied, he would have passed.", h:"אילו הוא היה לומד, הוא היה עובר.", c:"learn"},
      {e:"It would have been easier if you had explained it.", h:"זה היה קל יותר אילו היית מסביר את זה.", c:"learn"},
      {e:"If I'd known you were coming, I'd have made dinner.", h:"אילו ידעתי שאתה בא, הייתי מכין ארוחת ערב.", c:"food"}
    ]
  }
  ],
  traps: [
    {t:"shh", h:"הייתי צריך להתקשר אליך.", w:"I should called you.", o:["I should have called you.","I should called you.","I should to call you."],
     y:"חרטה על העבר: should have + צורה שלישית: I should have called you. should called מדלג על have, ובלי have זה לא מדבר על העבר. should to call שגוי בכל זמן: אחרי should אין to."},
    {t:"shh", h:"לא הייתי צריך להגיד את זה.", w:"I didn't should say that.", o:["I shouldn't have said that.","I didn't should say that.","I shouldn't said that."],
     y:"״לא הייתי צריך״ הוא shouldn't have, ואחריו הצורה השלישית: said. ב־I didn't should יש did לפני should, וזה לא אפשרי, כי should לא צריך עזרה בשלילה. ב־I shouldn't said חסר have, והוא זה שמסמן שמדובר בעבר."},
    {t:"shh", h:"יכולת לספר לי.", w:"You could told me.", o:["You could have told me.","You could told me.","You can have told me."],
     y:"״יכולת״ על אפשרות שעברה הוא could have, ואחריו הצורה השלישית: told. ב־You could told me חסר have. ב־You can have told me הבעיה היא can: הוא מדבר על ההווה, ועל העבר אומרים could."},
    {t:"shh", h:"הוא היה צריך לבקש עזרה.", w:"He should has asked for help.", o:["He should have asked for help.","He should has asked for help.","He should asked for help."],
     y:"אחרי should בא בסיס, ולכן have ולא has, גם עם he: He should have asked. בעברית ״היה צריך״ משתנה לפי הגוף, אבל should have לא משתנה אף פעם."},
    {t:"shh", h:"היינו צריכים לבדוק את זה קודם (ולא בדקנו).", w:"We needed to check it first.", o:["We should have checked it first.","We needed to check it first.","We must have checked it first."],
     y:"חרטה (לא בדקנו, וחבל): should have + צורה שלישית. We needed to check פירושו שהיה צורך, בלי להגיד שלא עשינו. must have checked פירושו ״בטח בדקנו״, משמעות אחרת לגמרי."},
    {t:"shh", h:"הייתי צריך להקשיב לך.", w:"I should of listened to you.", o:["I should have listened to you.","I should of listened to you.","I should have listen to you."],
     y:"בדיבור should have נשמע should've, ולכן יש מי שכותבים בטעות should of. הצורה הנכונה: should have. ואחרי have באה הצורה השלישית: listened, לא listen."},
    {t:"if3", h:"אילו ידעתי, הייתי בא. (אבל לא ידעתי, ולא באתי)", w:"If I would have known, I would have come.", o:["If I had known, I would have come.","If I would have known, I would have come.","If I knew, I would have come."],
     y:"דמיון על העבר: If + had + צורה שלישית: If I had known. would לא בא אחרי if. If I knew עם would have מערבב בין דמיון על עכשיו לדמיון על העבר."},
    {t:"if3", h:"אילו היית מספר לי אז, הייתי עוזר. (אבל לא סיפרת)", w:"If you told me, I would help.", o:["If you had told me, I would have helped.","If you told me, I would help.","If you had told me, I will help."],
     y:"על העבר צריך את שני החלקים בצורה שלישית: had told, would have helped. If you told me, I would help מדבר על עכשיו או על העתיד. will help לא מתאים לדמיון."},
    {t:"if3", h:"חבל שלא למדתי יותר.", w:"I wish I studied more.", o:["I wish I had studied more.","I wish I studied more.","I wish I would study more."],
     y:"הלוואי על העבר: wish + had + צורה שלישית: I wish I had studied more. I wish I studied more מדבר על עכשיו (הלוואי שהייתי לומד יותר בימים אלה). I wish I would study נשמע לא טבעי."},
    {t:"if3", h:"אני לא הייתי עושה את זה (כשזה קרה).", w:"I wouldn't do that.", o:["I wouldn't have done that.","I wouldn't do that.","I didn't have done that."],
     y:"על משהו שכבר קרה: wouldn't have + צורה שלישית: I wouldn't have done that. I wouldn't do that מדבר על עכשיו או באופן כללי. didn't have done לא קיים."},
    {t:"if3", h:"אילו היינו יוצאים מוקדם, היינו מספיקים את הרכבת.", w:"If we had left earlier, we would caught the train.", o:["If we had left earlier, we would have caught the train.","If we had left earlier, we would caught the train.","If we left earlier, we would have catch the train."],
     y:"בחלק השני would have + צורה שלישית: would have caught. would caught מדלג על have. catch בבסיס אחרי have שגוי: צריך את הצורה השלישית, caught."},
    {t:"if3", h:"אילו ידעתי שאתה בא, הייתי מכין ארוחת ערב.", w:"If I'd know you were coming, I'd made dinner.", o:["If I'd known you were coming, I'd have made dinner.","If I'd know you were coming, I'd made dinner.","If I'd knew you were coming, I'd make dinner."],
     y:"יש כאן שני 'd שונים. הראשון הוא had, ואחריו באה הצורה השלישית: If I'd known. השני הוא would, ואחריו have ועוד צורה שלישית: I'd have made dinner. know היא צורת המילון ו־knew היא העבר הפשוט, ולכן שתיהן לא מתאימות אחרי had. ו־I'd make dinner מדבר על עכשיו, ולא על ערב שכבר עבר."}
  ],
  choose: [
    {t:"shh", s:"I should ___ called you.", o:["have","had","has"], y:"התשובה: have. אחרי should הפועל תמיד כמו במילון, גם כשהוא קרון: have. לכן has ו־had לא אפשריים, גם כשמדובר ב־he וגם כשמדובר בעבר. בדיבור should have מתקצר ונשמע ״שוּדֶב״."},
    {t:"shh", s:"You shouldn't have ___ that.", o:["said","say","saying"], y:"התשובה: said. אחרי have באה הצורה השלישית, ואצל say היא said. say היא צורת המילון, ו־saying היא הצורה עם ing. שתיהן לא באות אחרי shouldn't have."},
    {t:"shh", s:"We ___ have won the game.", o:["could","can","did"], y:"התשובה: could. אפשרות בעבר שלא קרתה: could have won. can have לא מתאים לעבר, ו־did have won שגוי."},
    {t:"shh", s:"He ___ have asked for help.", o:["should","should to","shoulds"], y:"התשובה: should. ״הוא היה צריך לבקש עזרה״. should נשאר אותו דבר עם כולם, ולכן shoulds לא קיים, גם עם he. גם to לא בא אחריו: should have, ולא should to have."},
    {t:"shh", s:"I should have ___ to you.", o:["listened","listen","listening"], y:"התשובה: listened. אחרי should have באה הצורה השלישית. listen היא צורת המילון, ו־listening היא הצורה עם ing, ושתיהן לא מתאימות אחרי have. שים לב ל־to: באנגלית מקשיבים ״אל״ מישהו, listen to you."},
    {t:"shh", s:"What should I have ___?", o:["done","do","did"], y:"התשובה: done. בשאלה: What should I have done? (מה הייתי צריך לעשות?). אחרי have באה הצורה השלישית של do: done. did היא צורת העבר הפשוט, והיא לא באה אחרי have."},
    {t:"shh", s:"Thank you for the flowers! You ___!", o:["shouldn't have","didn't should","mustn't have"], y:"התשובה: shouldn't have. You shouldn't have! הוא ביטוי קבוע כשמקבלים מתנה: ״לא היית צריך!״. didn't should לא קיים, ו־mustn't have לא משמש כך."},
    {t:"if3", s:"If I had ___, I would have come.", o:["known","knew","know"], y:"התשובה: known. בדמיון על העבר אומרים If I had, ואחריו הצורה השלישית. know היא צורת המילון (know, knew, known), ו־knew היא העבר הפשוט. שתיהן לא באות אחרי had."},
    {t:"if3", s:"If you had told me, I ___ have helped.", o:["would","will","had"], y:"התשובה: would. בתוצאה: would have + צורה שלישית. will have helped לא מתאים לדמיון, ו־had have שגוי."},
    {t:"if3", s:"I wish I ___ studied more.", o:["had","have","would"], y:"התשובה: had. הלוואי על העבר: wish + had + צורה שלישית. have studied אחרי wish לא מתאים, ו־would studied שגוי."},
    {t:"if3", s:"If we had left earlier, we would have ___ the train.", o:["caught","catch","catched"], y:"התשובה: caught. אחרי would have באה הצורה השלישית. catch היא צורת המילון. catched לא קיים, כי catch הוא פועל חריג: catch, caught, caught. אותה משפחה של צליל כמו bought ו־thought."},
    {t:"if3", s:"If it ___ rained, we would have gone to the beach.", o:["hadn't","didn't","wouldn't"], y:"התשובה: hadn't. בחלק של if, בשלילה: hadn't + צורה שלישית. didn't rained שגוי, ו־wouldn't לא בא אחרי if."},
    {t:"if3", s:"What would you have ___?", o:["done","did","do"], y:"התשובה: done. אחרי would have באה הצורה השלישית של do, שהיא done. do היא צורת המילון, ו־did היא העבר הפשוט. המשמעות: ״מה אתה היית עושה?״, על משהו שכבר קרה."},
    {t:"if3", s:"If I'd known, I'd ___ come.", o:["have","had","has"], y:"התשובה: have. ה־'d השני הוא would, ואחריו have + צורה שלישית: I'd have come. had come אחרי I'd לא מתאים לתוצאה. has לא אפשרי אחרי would: אחריו הפועל תמיד כמו במילון, have."}
  ],
  meaning: [
    {t:"shh", e:"I should have called you.", o:["הייתי צריך להתקשר אליך (ולא התקשרתי)","התקשרתי אליך כי הייתי צריך","כדאי שאתקשר אליך"], y:"should have + צורה שלישית: חרטה, משהו שלא קרה. ״כדאי שאתקשר״ הוא I should call you, על עכשיו."},
    {t:"shh", e:"You shouldn't have!", o:["לא היית צריך! (תודה על המתנה)","אסור היה לך!","לא עשית את זה"], y:"You shouldn't have! הוא קריאה של תודה כשמקבלים מתנה, כמו ״באמת לא היית צריך!״. זו לא ביקורת ולא איסור: ״אסור היה לך״ הוא You weren't allowed to. ״לא עשית את זה״ הוא You didn't do it. הטון החם והחיוך מבהירים את הכוונה."},
    {t:"shh", e:"We could have won.", o:["יכולנו לנצח (אבל לא ניצחנו)","ניצחנו","אולי ננצח"], y:"could have + צורה שלישית: הייתה אפשרות, והיא לא קרתה. ״אולי ננצח״ הוא We might win, על העתיד."},
    {t:"shh", e:"You could have asked me.", o:["יכולת לשאול אותי (ביקורת עדינה)","שאלת אותי","תוכל לשאול אותי"], y:"could have אומר שהייתה אפשרות ולא השתמשת בה, כלומר לא שאלת. ״שאלת אותי״ הוא You asked me. ״תוכל לשאול אותי״, על העתיד, הוא You can ask me."},
    {t:"if3", e:"If I had known, I would have come.", o:["לא ידעתי, ולכן לא באתי","ידעתי, ולכן באתי","אם אדע, אבוא"], y:"If I had…, I would have…: דמיון על העבר. במציאות לא ידעתי, ולא באתי. ״אם אדע, אבוא״ הוא If I know, I'll come."},
    {t:"if3", e:"I wish I had studied more.", o:["חבל שלא למדתי יותר","הלוואי שאלמד יותר","למדתי הרבה"], y:"I wish ואחריו had ועוד צורה שלישית הוא חרטה על העבר: לא למדתי מספיק, וחבל. ״למדתי הרבה״ הוא I studied a lot, בדיוק ההפך. ״הלוואי שאלמד יותר״, על העתיד, הוא I hope I'll study more."},
    {t:"if3", e:"If I'd left earlier, I'd have caught the train.", o:["יצאתי מאוחר, ופספסתי את הרכבת","יצאתי מוקדם, והספקתי את הרכבת","אם אצא מוקדם, אספיק"], y:"המשפט מדמיין עבר אחר, ולכן המציאות הפוכה: לא יצאתי מוקדם, ולא הספקתי. ה־'d הראשון הוא had, והשני הוא would. ״אם אצא מוקדם, אספיק״, על משהו שעוד יכול לקרות, הוא If I leave early, I'll catch the train."},
    {t:"if3", e:"She might have stayed if we had asked her.", o:["אולי היא הייתה נשארת אילו ביקשנו","היא נשארה כי ביקשנו","היא תישאר אם נבקש"], y:"might have: אולי, בדמיון על העבר. במציאות לא ביקשנו, והיא לא נשארה. ״תישאר אם נבקש״ הוא She'll stay if we ask."}
  ],
  scene: {
    who: "Josh · after the launch",
    intro: "ג׳וש, מנהל המוצר, עורך איתך סיכום אחרי השקה שלא הלכה טוב. מה היה צריך לעשות אחרת? ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: should have + צורה שלישית לחרטה, shouldn't have למה שלא היה כדאי, could have לאפשרות שלא נוצלה, ו־If we had…, we would have… לדמיון על העבר.",
    q: [
      {e:"So, the launch didn't go well. What went wrong?", h:"אמור שהייתם צריכים לבדוק יותר.", m:"We should have tested the app more."},
      {e:"Why didn't we test it more?", h:"אמור שלא הייתם צריכים להשיק כל כך מוקדם.", m:"We shouldn't have launched so early."},
      {e:"What would have happened if we had waited a week?", h:"אמור שהייתם מוצאים את הבאג.", m:"If we had waited, we would have found the bug."},
      {e:"Could the client have helped?", h:"אמור שהם יכלו לספר לכם על הבעיה.", m:"Yes, they could have told us about the problem."},
      {e:"And you? Anything you'd do differently?", h:"הודה במשהו אחד שהיית צריך לעשות.", m:"I should have asked for help earlier."},
      {e:"Okay. Lessons learned. What about next time?", h:"אמור מה תעשו בפעם הבאה.", m:"Next time, we'll test everything before we launch."}
    ]
  }
});
