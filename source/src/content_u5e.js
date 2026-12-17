/* World 5, unit 5: handling tough questions. Buying time and checking the question (That's a great question, Let me make sure I understand, If I understand correctly, you're asking whether…, Could you say a bit more?), honest answers when you don't know (I don't have the exact figures with me, but I'll get back to you; To be honest, we don't know yet; That's outside my area), closing the loop (Does that answer your question?); bridging and reframing (That's a fair concern. What I can tell you is…, Let me put that in context, The real question is…, Let's look at the bigger picture, That brings me back to…, I'd put it slightly differently). */
window.UNITS.push({
  id: "u5e", world: 5, order: 5,
  chapter: "עולם 5 · המקצוען",
  title: "שאלות קשות",
  story: "אתה מעביר סדנה לשלושים מנהלים על הכלי שבנית. מר סטון, מנהל ותיק וספקן, יושב בשורה הראשונה ושואל שאלות קשות. בסוף היחידה תדע להרוויח זמן, לוודא שהבנת את השאלה, להודות כשאתה לא יודע, ולהחזיר את השיחה למסר שלך בלי להתחמק.",
  goals: [
    "להרוויח רגע לחשוב: That's a great question. Let me think about that for a second.",
    "לוודא שהבנת: If I understand correctly, you're asking whether…",
    "להודות בכנות: I don't have the exact figures with me, but I'll get back to you.",
    "לגשר אל המסר: That's a fair concern. What I can tell you is…",
    "למסגר מחדש: Let me put that in context. The real question is…"
  ],
  coach: "World 5 (C1), unit 'Handling tough questions': buying time (That's a great question, I'm glad you asked that, Let me think about that for a second), checking the question (Let me make sure I understand, If I understand correctly, you're asking whether / if…, Could you say a bit more about…?, Do you mean…?), answering honestly when you don't know (I don't have the exact figures with me, but I'll get back to you by…, To be honest, we don't know yet, That's outside my area, but…, I'd rather not guess), closing (Does that answer your question?, I'm happy to talk more after the session); bridging and reframing (That's a fair concern. What I can tell you is…, Let me put that in context, The real question is…, What matters more is…, Let's look at the bigger picture, That brings me back to…, I'd put it slightly differently, Before I answer that, let me…, With respect, I don't think that's quite the case). Typical Hebrew-speaker errors: answering immediately and defensively, 'You didn't understand', 'Your question is not relevant', 'If I understand right, you ask if…' (no continuous / indirect order problems: 'you're asking what is the price'), 'I will return to you', 'I don't have the numbers on me now', inventing numbers instead of saying I'll get back to you, 'What I can say you is…'.",
  ctx: window.FQ_CTX,
  mission: "w5",
  tools: [
  {
    id: "qa",
    name: "לנהל שאלות: If I understand correctly…",
    tag: "That's a great question. / If I understand correctly, you're asking… / I'll get back to you.",
    goal: "לענות על שאלות קשות בביטחון: להרוויח רגע, לוודא שהבנת, לענות בכנות, ולהודות כשאתה לא יודע.",
    train: [["If I understand","rest","אם הבנתי"],["correctly,","rest","נכון"],["you're asking","ing","אתה שואל"],["whether","q","האם"],["it's safe.","rest","השאלה, בסדר רגיל"]],
    hint: ["מרוויחים רגע: That's a great question. / Let me think about that for a second.","מוודאים: If I understand correctly, you're asking whether… (סדר רגיל, כמו בשאלה עקיפה)","לא יודע? לא ממציאים: I don't have the exact figures with me, but I'll get back to you.","סוגרים: Does that answer your question?"],
    dis: ["do","return","you","what"],
    chunks: [
      {e:"That's a great question.", h:"זו שאלה מצוינת."},
      {e:"Let me make sure I understand.", h:"רגע, אני רוצה לוודא שהבנתי."},
      {e:"If I understand correctly, you're asking …", h:"אם הבנתי נכון, אתה שואל …"},
      {e:"I'll get back to you on that.", h:"אחזור אליך לגבי זה."},
      {e:"To be honest, we don't know yet.", h:"למען האמת, אנחנו עוד לא יודעים."},
      {e:"Does that answer your question?", h:"זה עונה על השאלה שלך?"},
      {e:"Could you say a bit more about …?", h:"תוכל להרחיב קצת על …?"},
      {e:"That's outside my area, but …", h:"זה לא התחום שלי, אבל …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "שאלה קשה בסוף מצגת היא לא התקפה. היא הזדמנות להראות שאתה מכיר את הנושא, ושאתה כן. רוב הקהל זוכר את התשובות לשאלות יותר מאשר את המצגת עצמה.",
        "יש ארבעה שלבים: להרוויח רגע, לוודא שהבנת, לענות (או להודות שאתה לא יודע), ולסגור."
      ]},
      {h:"שלב 1: להרוויח רגע", p:[
        "That's a great question (שאלה מצוינת). I'm glad you asked that (אני שמח ששאלת). Let me think about that for a second (תן לי לחשוב על זה רגע).",
        "אם אומרים That's a great question על כל שאלה, אחרי פעמיים זה נשמע אוטומטי. אפשר גם פשוט לעצור, לנשום ולחשוב שנייה בשקט. הקהל רואה בזה ביטחון."
      ]},
      {h:"שלב 2: לוודא שהבנת", p:[
        "If I understand correctly, you're asking whether the data is safe (אם הבנתי נכון, אתה שואל אם הנתונים מוגנים).",
        "Let me make sure I understand: you're asking how much it costs? (רק לוודא שהבנתי: אתה שואל כמה זה עולה?)",
        "אחרי you're asking הסדר הוא של משפט רגיל, לא של שאלה: how much it costs, ולא how much does it cost. זה אותו כלל כמו ב״הוא שאל איפה אני גר״."
      ]},
      {h:"שלב 3: כשלא יודעים", p:[
        "I don't have the exact figures with me, but I'll get back to you by Friday (אין לי כאן את המספרים המדויקים, אבל אחזור אליך עד יום שישי).",
        "To be honest, we don't know yet. We're testing it now (האמת, אנחנו עוד לא יודעים. אנחנו בודקים את זה עכשיו).",
        "That's outside my area, but I can connect you with our CTO (זה מחוץ לתחום שלי, אבל אני יכול לחבר אותך עם מנהל הטכנולוגיה שלנו).",
        "לעולם לא ממציאים מספר. ״אני לא יודע, ואבדוק״ בונה אמון. מספר מומצא שמתגלה כלא נכון הורס אותו."
      ]},
      {h:"שלב 4: לסגור", p:[
        "Does that answer your question? (זה עונה על השאלה שלך?) I'm happy to talk more after the session (אשמח לדבר על זה עוד אחרי המפגש).",
        "כך השואל מרגיש שהקשבת לו, ולך יש דרך מסודרת לעבור לשאלה הבאה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית מקובל לענות מהר ולהתווכח (״לא, אתה לא הבנת״). באנגלית מקצועית תגובה מיידית ומתגוננת נשמעת חסרת ביטחון.",
        "״אחזור אליך״ הוא I'll get back to you. I'll return to you נשמע כאילו אתה חוזר פיזית למקום, כמו בסרט רומנטי."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "No, you're wrong, it's safe (לא, אתה טועה, זה מוגן): נשמע מתגונן, והקהל מתחיל לחשוד.",
        "That's a fair question. If I understand correctly, you're asking whether the data is safe. The short answer is yes, and here's why (שאלה הוגנת. אם הבנתי נכון, אתה שואל אם הנתונים מוגנים. התשובה הקצרה היא כן, והנה הסיבה): נשמע בטוח ושקול."
      ]}
    ],
    bridges: [
      {h:"זו שאלה מצוינת", e:"That's a great question.", n:"המחמאה קצרה, והיא קונה לך שתיים או שלוש שניות לחשוב. אל תגיד אותה על כל שאלה."},
      {h:"אם הבנתי נכון, אתה שואל אם זה בטוח", e:"If I understand correctly, you're asking whether it's safe.", n:"אחרי whether (״אם״) הסדר רגיל: it's safe, ולא is it safe. כך גם מוודאים שהבנת, וגם מרוויחים זמן."},
      {h:"אין לי את המספרים המדויקים, אבל אחזור אליך", e:"I don't have the exact figures with me, but I'll get back to you.", n:"get back to you הוא ״אחזור אליך״ עם תשובה. return to you היה חזרה פיזית."},
      {h:"למען האמת, אנחנו עוד לא יודעים", e:"To be honest, we don't know yet.", n:"To be honest מכין את השומע לאמת פחות נעימה. עדיף על המצאה של תשובה."},
      {h:"זה עונה על השאלה שלך?", e:"Does that answer your question?", n:"Does, כי that הוא אחד. answer בלי to: answer your question."},
      {h:"תוכל להרחיב קצת?", e:"Could you say a bit more about that?", n:"say more about הוא ״להרחיב על״. a bit מרכך, וזה נשמע כמו סקרנות ולא כמו ביקורת."}
    ],
    pairs: [
      {a:["I will return to you.","(נשמע כמו חזרה פיזית)"], b:["I'll get back to you.","אחזור אליך (עם תשובה)."], w:"get back to you הוא הביטוי הקבוע לחזרה עם תשובה. return מדבר על מקום."},
      {a:["You're asking how much does it cost?","(סדר של שאלה, שגוי)"], b:["You're asking how much it costs?","אתה שואל כמה זה עולה?"], w:"אחרי you're asking השאלה נמצאת בתוך משפט, ולכן הסדר רגיל: how much it costs, קודם מי ואחריו הפועל. does נעלם, וה־s חוזרת לפועל. אותו דבר קורה אחרי I don't know ואחרי Can you tell me."},
      {a:["I think it's about two million.","אני חושב שזה בערך שני מיליון. (ניחוש)"], b:["I don't have the exact figures with me, but I'll get back to you.","אין לי את המספרים המדויקים, אבל אחזור אליך."], w:"הראשון הוא ניחוש, ואם הוא יתגלה כלא נכון, יפקפקו גם בשאר המספרים שלך. השני כן ומקצועי: אין לי כאן את המספר המדויק, ואני אחזור אליך. get back to you היא הבטחה, ולכן חשוב לקיים אותה."},
      {a:["You didn't understand.","לא הבנת."], b:["Let me put it another way.","תן לי לנסח את זה אחרת."], w:"הראשון מאשים את השואל, והקהל כולו מרגיש את זה. השני לוקח אחריות על ההסבר: ״תן לי לומר את זה אחרת״. גם אם השואל באמת לא הקשיב, אתה נשאר רגוע ומקבל הזדמנות נוספת להעביר את המסר."}
    ],
    examples: [
      {e:"That's a great question.", h:"זו שאלה מצוינת.", c:"work"},
      {e:"If I understand correctly, you're asking whether it's safe.", h:"אם הבנתי נכון, אתה שואל אם זה בטוח.", c:"tech"},
      {e:"I don't have the exact figures with me, but I'll get back to you.", h:"אין לי את המספרים המדויקים, אבל אחזור אליך.", c:"work"},
      {e:"To be honest, we don't know yet.", h:"למען האמת, אנחנו עוד לא יודעים.", c:"work"},
      {e:"Does that answer your question?", h:"זה עונה על השאלה שלך?", c:"learn"},
      {e:"Could you say a bit more about that?", h:"תוכל להרחיב קצת על זה?", c:"learn"},
      {e:"Let me make sure I understand.", h:"רגע, אני רוצה לוודא שהבנתי.", c:"work"},
      {e:"I'm glad you asked that.", h:"טוב ששאלת את זה.", c:"work"},
      {e:"Let me think about that for a second.", h:"תן לי לחשוב על זה שנייה.", c:"work"},
      {e:"That's outside my area, but I can find out.", h:"זה לא התחום שלי, אבל אני יכול לברר.", c:"work"},
      {e:"So you're asking how much it costs per student?", h:"אז אתה שואל כמה זה עולה לכל תלמיד?", c:"learn"},
      {e:"Do you mean the free version or the paid one?", h:"אתה מתכוון לגרסה החינמית או לגרסה בתשלום?", c:"tech"},
      {e:"I'll get back to you by Friday.", h:"אחזור אליך עד יום שישי.", c:"work"},
      {e:"I'd rather not guess. Let me check and email you.", h:"אני מעדיף לא לנחש. אבדוק ואשלח לך מייל.", c:"work"},
      {e:"I'm happy to talk more after the session.", h:"אשמח לדבר על זה עוד אחרי הסדנה.", c:"learn"},
      {e:"Sorry, could you repeat the question?", h:"סליחה, תוכל לחזור על השאלה?", c:"learn"},
      {e:"The short answer is yes.", h:"התשובה הקצרה היא כן.", c:"work"},
      {e:"Good question. Let me show you on the screen.", h:"שאלה טובה. תן לי להראות לך על המסך.", c:"tech"},
      {e:"I'm not sure I understood. Could you give me an example?", h:"אני לא בטוח שהבנתי. תוכל לתת לי דוגמה?", c:"learn"},
      {e:"Honestly, I don't know, but I'll ask the chef.", h:"האמת שאני לא יודע, אבל אשאל את השף.", c:"food"},
      {e:"That's a fair question, and I'll be honest with you.", h:"זו שאלה הוגנת, ואהיה כן איתך.", c:"work"},
      {e:"If I've understood you, you'd like a discount.", h:"אם הבנתי אותך, היית רוצה הנחה.", c:"fun"},
      {e:"Let me answer the first part first.", h:"תן לי לענות קודם על החלק הראשון.", c:"work"},
      {e:"Are you asking about this year or next year?", h:"אתה שואל על השנה או על השנה הבאה?", c:"work"},
      {e:"That's something we're still working on.", h:"זה משהו שאנחנו עדיין עובדים עליו.", c:"tech"},
      {e:"Great question. I wondered the same thing at first.", h:"שאלה מצוינת. גם אני תהיתי על זה בהתחלה.", c:"feel"},
      {e:"I can't share those numbers, but I can tell you the trend.", h:"אני לא יכול לשתף את המספרים האלה, אבל אני יכול לספר על המגמה.", c:"work"},
      {e:"Let me check with my partner and get back to you.", h:"אבדוק עם השותף שלי ואחזור אליך.", c:"home"},
      {e:"I'm afraid I don't know the exact time.", h:"לצערי אני לא יודע את השעה המדויקת.", c:"travel"},
      {e:"Is that what you were asking?", h:"זה מה ששאלת?", c:"friends"},
      {e:"We'll send you the full report after the meeting.", h:"נשלח לך את הדוח המלא אחרי הפגישה.", c:"work"},
      {e:"Any other questions? Yes, in the back.", h:"עוד שאלות? כן, שם מאחור.", c:"learn"}
    ]
  },
  {
    id: "brg",
    name: "לגשר: What I can tell you is…",
    tag: "That's a fair concern. What I can tell you is… / Let me put that in context.",
    goal: "לקבל שאלה קשה או ביקורת, ולהחזיר את השיחה בעדינות למסר שלך, בלי להתחמק ובלי להתווכח.",
    train: [["That's","be","זו"],["a fair concern.","rest","חשש הוגן"],["What I can tell you","rest","מה שאני יכול לומר"],["is","be","זה"],["that it works.","rest","המסר שלך"]],
    hint: ["מכירים בשאלה: That's a fair concern. / I understand why you'd ask that.","מגשרים: What I can tell you is… / What matters more is… / The real question is…","מוסיפים הקשר: Let me put that in context. / Let's look at the bigger picture.","חולקים ברכות: I'd put it slightly differently. / I don't think that's quite the case."],
    dis: ["say","you","no","wrong"],
    chunks: [
      {e:"That's a fair concern.", h:"זה חשש הוגן."},
      {e:"What I can tell you is …", h:"מה שאני יכול לומר הוא …"},
      {e:"Let me put that in context.", h:"תן לי לשים את זה בהקשר."},
      {e:"The real question is …", h:"השאלה האמיתית היא …"},
      {e:"Let's look at the bigger picture.", h:"בוא נסתכל על התמונה הרחבה."},
      {e:"That brings me back to …", h:"זה מחזיר אותי ל…"},
      {e:"I'd put it slightly differently.", h:"הייתי מנסח את זה קצת אחרת."},
      {e:"Before I answer that, let me …", h:"לפני שאענה על זה, תן לי …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "״לגשר״ (bridging) הוא לעבור מהשאלה שנשאלת אל המסר שחשוב לך. עושים את זה בשלושה צעדים: מראים שהשאלה לגיטימית, עונים עליה בקצרה, ואז עוברים למה שחשוב.",
        "זה לא התחמקות. מי שמתחמק לא עונה בכלל. מי שמגשר עונה, ואז מוסיף את ההקשר שהשואל לא ראה."
      ]},
      {h:"איך בונים", p:[
        "§מכירים: That's a fair concern. / I understand why you'd ask that.",
        "§עונים בקצרה: Yes, the first version was slow.",
        "§מגשרים: What I can tell you is… / What matters more is…",
        "§המסר: that the new version is three times faster.",
        "ביחד: That's a fair concern. Yes, the first version was slow. What I can tell you is that the new version is three times faster (זו דאגה מוצדקת. כן, הגרסה הראשונה הייתה איטית. מה שאני יכול לומר לך הוא שהגרסה החדשה מהירה פי שלושה)."
      ]},
      {h:"משפטי גשר", p:[
        "משפטי גשר מוכנים: What matters more is… (מה שחשוב יותר הוא…). The real question is… (השאלה האמיתית היא…). That brings me back to… (וזה מחזיר אותי ל…). Let's look at the bigger picture (בואו נסתכל על התמונה הגדולה).",
        "ב־What I can tell you is יש is, ואין לפניו it. זה אותו מבנה זרקור שלמדת ביחידה הראשונה של העולם הזה."
      ]},
      {h:"הקשר ומסגור מחדש", p:[
        "לתת הקשר הוא להוסיף את המידע שחסר לשואל: Let me put that in context: last year we had ten clients. Now we have two hundred (אשים את זה בהקשר: בשנה שעברה היו לנו עשרה לקוחות. עכשיו יש לנו מאתיים).",
        "מסגור מחדש משנה את נקודת המבט: ״זה יקר״ ← The real question is how much time it saves."
      ]},
      {h:"כשהשאלה מניחה משהו לא נכון", p:[
        "לפעמים השאלה עצמה לא מדויקת. I'd put it slightly differently (הייתי מנסח את זה קצת אחרת). I don't think that's quite the case (אני לא חושב שזה בדיוק המצב). With respect, the data shows something else (עם כל הכבוד, הנתונים מראים משהו אחר).",
        "לא חוזרים על המילים השליליות של השואל. אם אומרים No, we are not failing (לא, אנחנו לא נכשלים), הקהל זוכר את המילה ״נכשלים״. אומרים את הצד שלך: Actually, we're growing faster than planned (למעשה, אנחנו גדלים מהר מהמתוכנן)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״זה לא נכון!״ הוא תגובה טבעית לשאלה עוקצנית. באנגלית מול קהל זה נשמע כמו איבוד שליטה.",
        "״מה שאני יכול להגיד לך״ יוצא What I can say you. אחרי say לא בא מיד האדם, ואחרי tell כן: What I can tell you."
      ]},
      {h:"מה דובר אנגלית שומע", p:[
        "דובר שמגשר טוב נשמע כמו מנכ״ל בראיון: רגוע, כן ושולט במסר.",
        "דובר שמתווכח נשמע מותקף. דובר שמתחמק לגמרי נשמע כאילו יש לו מה להסתיר. הגשר הוא הדרך האמצעית."
      ]}
    ],
    bridges: [
      {h:"זה חשש הוגן", e:"That's a fair concern.", n:"fair כאן הוא ״הוגן, מוצדק״. אתה מכיר בחשש, ועדיין לא אומר שהוא נכון."},
      {h:"מה שאני יכול לומר זה שזה עובד", e:"What I can tell you is that it works.", n:"tell חייב אדם אחריו: tell you. say היה צריך to: say to you."},
      {h:"תן לי לשים את זה בהקשר", e:"Let me put that in context.", n:"context הוא ״הקשר״. אחרי המשפט הזה מביאים השוואה או רקע, ולא מתווכחים על המספר."},
      {h:"השאלה האמיתית היא כמה זמן זה חוסך", e:"The real question is how much time it saves.", n:"אחרי how much time הסדר רגיל: it saves, בלי does. כך מחליפים את השאלה בשאלה טובה יותר."},
      {h:"בוא נסתכל על התמונה הרחבה", e:"Let's look at the bigger picture.", n:"the bigger picture הוא ״התמונה הרחבה״. מתאים כשנתקעים על פרט קטן."},
      {h:"הייתי מנסח את זה קצת אחרת", e:"I'd put it slightly differently.", n:"put כאן הוא ״לנסח״. אתה חולק, אבל רק על הניסוח, ולכן זה נשמע עדין."}
    ],
    pairs: [
      {a:["That's not true!","זה לא נכון!"], b:["I'd put it slightly differently.","הייתי מנסח את זה קצת אחרת."], w:"הראשון נשמע כמו אדם מותקף, והקהל שם לב לכעס ולא לתשובה. השני פירושו ״הייתי מנסח את זה קצת אחרת״: ברור שאתה לא מסכים, אבל אתה שומר על שליטה ועובר מיד לניסוח שלך."},
      {a:["What I can say you is…","(שגוי)"], b:["What I can tell you is…","מה שאני יכול לומר הוא…"], w:"tell בא כמעט תמיד עם מי ששומע: tell you, tell her. say בא בלי מי, או עם to: say to you. לכן What I can say you שגוי. בעברית ״להגיד לך״ מתאים לשניהם, ומכאן הבלבול."},
      {a:["It's expensive, yes.","זה יקר, כן."], b:["It's not cheap. The real question is how much time it saves.","זה לא זול. השאלה האמיתית היא כמה זמן זה חוסך."], w:"הראשון מסכים עם הביקורת ונעצר שם. השני מודה בעובדה, ומיד מעביר את השיחה לשאלה החשובה יותר: לא כמה זה עולה, אלא כמה זמן זה חוסך. כך עוברים ממחיר לערך בלי להתווכח."},
      {a:["No, we are not failing.","לא, אנחנו לא נכשלים."], b:["Actually, we're growing faster than planned.","למעשה, אנחנו גדלים מהר מהמתוכנן."], w:"כשחוזרים על המילה של השואל, failing, זו המילה שהקהל זוכר, גם אם אמרת not לפניה. עדיף לדלג עליה ולתאר את התמונה שלך: אנחנו גדלים מהר מהמתוכנן. Actually פותח תיקון רגוע."}
    ],
    examples: [
      {e:"That's a fair concern.", h:"זה חשש הוגן.", c:"work"},
      {e:"What I can tell you is that it works.", h:"מה שאני יכול לומר הוא שזה עובד.", c:"tech"},
      {e:"Let me put that in context.", h:"תן לי לשים את זה בהקשר.", c:"work"},
      {e:"The real question is how much time it saves.", h:"השאלה האמיתית היא כמה זמן זה חוסך.", c:"work"},
      {e:"Let's look at the bigger picture.", h:"בוא נסתכל על התמונה הרחבה.", c:"work"},
      {e:"I'd put it slightly differently.", h:"הייתי מנסח את זה קצת אחרת.", c:"work"},
      {e:"I understand why you'd ask that.", h:"אני מבין למה היית שואל את זה.", c:"feel"},
      {e:"What matters more is the result.", h:"מה שחשוב יותר זו התוצאה.", c:"work"},
      {e:"That brings me back to my main point.", h:"זה מחזיר אותי לנקודה העיקרית שלי.", c:"learn"},
      {e:"Before I answer that, let me show you one number.", h:"לפני שאענה על זה, תן לי להראות לך מספר אחד.", c:"work"},
      {e:"I don't think that's quite the case.", h:"אני לא חושב שזה בדיוק המצב.", c:"work"},
      {e:"Yes, it's more expensive. But it lasts twice as long.", h:"כן, זה יקר יותר. אבל זה מחזיק פי שניים.", c:"fun"},
      {e:"Actually, we're growing faster than planned.", h:"למעשה, אנחנו גדלים מהר מהמתוכנן.", c:"work"},
      {e:"The key point here is safety.", h:"הנקודה החשובה כאן היא בטיחות.", c:"tech"},
      {e:"It's true that the first version was slow.", h:"נכון שהגרסה הראשונה הייתה איטית.", c:"tech"},
      {e:"To put it simply, it saves you an hour a day.", h:"בפשטות, זה חוסך לך שעה ביום.", c:"daily"},
      {e:"That's one way to see it. Here's another.", h:"זו דרך אחת לראות את זה. הנה עוד אחת.", c:"friends"},
      {e:"I hear you. Let's look at what the parents said.", h:"אני שומע אותך. בוא נסתכל על מה שההורים אמרו.", c:"home"},
      {e:"The flight is long, but the beaches are worth it.", h:"הטיסה ארוכה, אבל החופים שווים את זה.", c:"travel"},
      {e:"It's a valid point. What we've learned is to test earlier.", h:"זו נקודה נכונה. מה שלמדנו זה לבדוק מוקדם יותר.", c:"work"},
      {e:"With respect, the data shows something else.", h:"בכל הכבוד, הנתונים מראים משהו אחר.", c:"work"},
      {e:"I wouldn't call it a failure. It was a lesson.", h:"לא הייתי קורא לזה כישלון. זה היה שיעור.", c:"feel"},
      {e:"Let me come back to that at the end.", h:"אחזור לזה בסוף.", c:"learn"},
      {e:"What really matters to our users is speed.", h:"מה שבאמת חשוב למשתמשים שלנו זו המהירות.", c:"tech"},
      {e:"The question isn't whether we grow, but how fast.", h:"השאלה היא לא אם נגדל, אלא כמה מהר.", c:"work"},
      {e:"Fair point. And that's exactly why we built this.", h:"נקודה הוגנת. ובדיוק בגלל זה בנינו את זה.", c:"work"},
      {e:"The portions are small, but the quality is amazing.", h:"המנות קטנות, אבל האיכות מדהימה.", c:"food"},
      {e:"I'd focus less on the price and more on the value.", h:"הייתי מתמקד פחות במחיר ויותר בערך.", c:"fun"},
      {e:"In context, ten percent is a big jump.", h:"בהקשר הזה, עשרה אחוזים זו קפיצה גדולה.", c:"work"},
      {e:"That's a common worry, and it's a fair one.", h:"זה חשש נפוץ, והוא הוגן.", c:"learn"},
      {e:"Let's not lose sight of the goal.", h:"בוא לא נאבד את המטרה.", c:"work"},
      {e:"Mistakes happen. What matters is what you learn.", h:"טעויות קורות. מה שחשוב זה מה שלומדים.", c:"learn"}
    ]
  }
  ],
  traps: [
    {t:"qa", h:"אחזור אליך לגבי זה.", w:"I will return to you about it.", o:["I'll get back to you on that.","I will return to you about it.","I'll come back you on that."],
     y:"״לחזור אל מישהו עם תשובה״ באנגלית הוא get back to you. return to you נשמע כמו חזרה פיזית למקום שבו אתה נמצא. come back you חסר to, ובכל מקרה come back מדבר על חזרה למקום. on that = לגבי זה."},
    {t:"qa", h:"אם הבנתי נכון, אתה שואל כמה זה עולה.", w:"If I understand correct, you ask how much does it cost.", o:["If I understand correctly, you're asking how much it costs.","If I understand correct, you ask how much does it cost.","If I understood correct, you are ask how much it costs."],
     y:"correctly עם ly, כי הוא מתאר איך הבנתי. you're asking בהווה מתמשך, כי השאלה קורית עכשיו. ואחרי asking השאלה עקיפה, ולכן סדר רגיל: how much it costs, בלי does. are ask מחבר be עם פועל בבסיס, וזה שגוי."},
    {t:"qa", h:"אין לי את המספרים המדויקים כאן.", w:"There isn't to me the exact figures.", o:["I don't have the exact figures with me.","There isn't to me the exact figures.","I don't have with me the exact figures now here."],
     y:"״איתי״ הוא with me, והוא בא אחרי הדבר עצמו: the exact figures with me. There isn't to me הוא תרגום של ״אין לי״, ולא קיים: אומרים I don't have. באפשרות השלישית with me נכנס באמצע, וגם now here מיותר. figures מקצועי יותר מ־numbers."},
    {t:"qa", h:"תן לי לנסח את זה אחרת (במקום לומר לשואל ״לא הבנת״).", w:"You didn't understand.", o:["Let me put it another way.","You didn't understand.","You understand wrong."],
     y:"You didn't understand מאשים את השואל, ונשמע מול קהל כמו התקפה. Let me put it another way לוקח את האחריות על ההסבר, ומאפשר לך להסביר שוב. You understand wrong שגוי גם בדקדוק (צריך understood) וגם בטון."},
    {t:"qa", h:"למען האמת, אנחנו עוד לא יודעים.", w:"To say the truth, we still not know.", o:["To be honest, we don't know yet.","To say the truth, we still not know.","For honest, we don't know yet."],
     y:"״למען האמת״ באנגלית: To be honest (או To tell the truth, עם tell ולא say). we still not know חסר do: we don't know yet, או we still don't know. For honest לא קיים. יש תמיד do בשלילה של פועל רגיל."},
    {t:"qa", h:"זה עונה על השאלה שלך?", w:"Is it answering on your question?", o:["Does that answer your question?","Is it answering on your question?","Does that answer on your question?"],
     y:"answer בא בלי on: answer your question. בעברית ״לענות על״, ולכן מתפתים להוסיף on. השאלה בהווה פשוט, עם does: Does that answer…? Is it answering נשמע כמו תהליך שקורה עכשיו, ולא מתאים לשאלת סגירה."},
    {t:"brg", h:"מה שאני יכול לומר לך הוא שזה עובד.", w:"What I can say you is that it works.", o:["What I can tell you is that it works.","What I can say you is that it works.","What I can tell you it is that it works."],
     y:"tell בא עם מי: tell you. say בא בלי מי (I can say that…), או עם to (say to you). זה מבנה הזרקור מ״להדגיש״: What I can tell you is…, עם is ובלי it. it מיותר, כי What I can tell you כבר פותח את המשפט. הסדר הנכון: What I can tell you, ואז ישר is."},
    {t:"brg", h:"הייתי מנסח את זה קצת אחרת (לשאלה עוקצנית, בלי להישמע כועס).", w:"That's not true!", o:["I'd put it slightly differently.","That's not true!","You are lying."],
     y:"מול קהל, That's not true! נשמע כמו איבוד שליטה, ו־You are lying הוא האשמה קשה מאוד. I'd put it slightly differently חולק, בביטחון ובשקט, ונותן לך להציג את הגרסה שלך. הקהל זוכר את הטון יותר מאשר את התוכן."},
    {t:"brg", h:"תן לי לשים את זה בהקשר.", w:"Let me put it in a context.", o:["Let me put that in context.","Let me put it in a context.","Let me to put that in context."],
     y:"put in context הוא ביטוי קבוע, בלי a: put that in context. אחרי Let me בא פועל בבסיס בלי to: Let me put. זה משפט גשר מצוין לפני מספר שמשנה את התמונה: last year we had ten clients, now we have two hundred."},
    {t:"brg", h:"השאלה האמיתית היא כמה זמן זה חוסך.", w:"The real question is how much time does it save.", o:["The real question is how much time it saves.","The real question is how much time does it save.","The real question it is how much time it saves."],
     y:"אחרי The real question is, השאלה עקיפה: סדר רגיל, בלי does. how much time it saves, עם s כי it. it מיותר, כי The real question כבר פותח את המשפט. זה המבנה של שאלה עקיפה מעולם 4, בתוך משפט גשר."},
    {t:"brg", h:"למעשה, אנחנו גדלים מהר מהמתוכנן (לשאלה ״למה אתם נכשלים?״).", w:"No, we are not failing!", o:["Actually, we're growing faster than planned.","No, we are not failing!","We are not failure."],
     y:"כשהשאלה מניחה משהו שלילי, לא חוזרים על המילה השלילית שלה (failing): היא נשארת לקהל בראש. אומרים את הגרסה שלך במילים חיוביות: Actually, we're growing faster than planned. We are not failure שגוי גם בדקדוק: חסר a."},
    {t:"brg", h:"זה חשש הוגן.", w:"It's a right worry.", o:["That's a fair concern.","It's a right worry.","That's a fair worrying."],
     y:"״חשש הוגן״ באנגלית: a fair concern (או a fair point, a valid concern). right worry לא טבעי. worrying הוא תיאור (מדאיג) ולא שם. That's a fair concern הוא הפתיחה הקלאסית לגשר: מכירים בשאלה לפני שעוברים למסר."}
  ],
  choose: [
    {t:"qa", s:"If I understand ___, you're asking whether it's safe.", o:["correctly","correct","right way"], y:"התשובה: correctly. מתארים איך הבנתי, ולכן צריך תיאור עם ly. correct הוא תיאור של דבר, ו־right way לא מתאים כאן."},
    {t:"qa", s:"I'll get ___ to you by Friday.", o:["back","return","again"], y:"התשובה: back. get back to you = לחזור אליך עם תשובה. return ו־again לא יוצרים את הביטוי הזה."},
    {t:"qa", s:"Does that answer ___ question?", o:["your","on your","to your"], y:"התשובה: your. באנגלית answer מתחבר ישר לשאלה: answer your question. בעברית עונים ״על״ שאלה, ולכן מתפתים ל־on your, או ל־to your. שתי מילות היחס מיותרות כאן. כשמדובר בשם, an answer, דווקא כן בא to: the answer to your question."},
    {t:"qa", s:"So you're asking how much it ___?", o:["costs","does cost","cost does"], y:"התשובה: costs. אחרי you're asking השאלה עקיפה: סדר רגיל ו־s של it. does cost הוא סדר של שאלה ישירה."},
    {t:"qa", s:"To be ___, we don't know yet.", o:["honest","honestly","honesty"], y:"התשובה: honest. To be honest = למען האמת, ואחרי be בא תיאור. honestly הוא ״בכנות״, ו־honesty הוא ״כנות״."},
    {t:"qa", s:"I don't have the exact figures ___ me.", o:["with","to","for"], y:"התשובה: with. with me = איתי, כאן. to me הוא תרגום של ״אין לי״, ו־for me פירושו ״בשבילי״. (גם on me קיים: על דברים שנמצאים עליך, כמו כסף בכיס.) figures מקצועי יותר מ־numbers."},
    {t:"qa", s:"Could you say a bit more ___ that?", o:["about","on to","for"], y:"התשובה: about. say more about = להרחיב על. on to ו־for לא מתאימים לבקשת הבהרה. a bit מרכך את הבקשה."},
    {t:"brg", s:"What I can ___ you is that it works.", o:["tell","say","speak"], y:"התשובה: tell. tell you = לומר לך, עם מי. say לא בא עם you בלי to, ו־speak you לא קיים. זה מבנה הזרקור, עם is ובלי it."},
    {t:"brg", s:"Let me put that in ___.", o:["context","a context","the context of"], y:"התשובה: context. put in context, בלי a. the context of צריך המשך, ו־a context לא מתאים לביטוי."},
    {t:"brg", s:"The real question is how much time it ___.", o:["saves","does save","save"], y:"התשובה: saves. אחרי The real question is: סדר רגיל, ו־s של it. does save הוא סדר של שאלה ישירה."},
    {t:"brg", s:"Let's look at the ___ picture.", o:["bigger","more big","biggest of"], y:"התשובה: bigger. the bigger picture = התמונה הרחבה, ביטוי קבוע. more big שגוי, ו־biggest of לא מתאים."},
    {t:"brg", s:"I'd put it slightly ___.", o:["differently","different","difference"], y:"התשובה: differently. מתארים איך הייתי מנסח, ולכן צריך תיאור עם ly. different הוא תיאור, ו־difference הוא שם."},
    {t:"brg", s:"That's a fair ___.", o:["concern","worrying","afraid"], y:"התשובה: concern. a fair concern = חשש הוגן. worrying הוא תיאור (מדאיג), ו־afraid הוא תיאור של אדם."},
    {t:"brg", s:"That brings me ___ to my main point.", o:["back","return","behind"], y:"התשובה: back. That brings me back to… = זה מחזיר אותי ל…. return הוא פועל (לחזור), ו־behind פירושו ״מאחורי״. אף אחד מהם לא יוצר את הביטוי."}
  ],
  meaning: [
    {t:"qa", e:"I'll get back to you on that.", o:["אחזור אליך עם תשובה","אחזור למקום שלך","אני אחזיר לך את זה"], y:"get back to you = לחזור אליך עם תשובה, בטלפון או במייל. זה לא חזרה פיזית ולא החזרה של חפץ (זה give back). ״אחזור למקום שלך״ הוא I'll come back to your place."},
    {t:"qa", e:"Let me make sure I understand.", o:["רגע, אני רוצה לוודא שהבנתי","תן לי לגרום לך להבין","אני בטוח שהבנתי"], y:"Let me make sure I understand = אני רוצה לוודא שהבנתי נכון. זו בקשה להבהרה, לא הבטחה שהבנת. ״תן לי לגרום לך להבין״ היה Let me make you understand, ונשמע מאיים. ״אני בטוח שהבנתי״ הוא I'm sure I understand."},
    {t:"qa", e:"That's outside my area.", o:["זה לא התחום שלי","זה מחוץ לאזור שלי","זה רחוק ממני"], y:"area כאן = תחום מקצועי, לא אזור גיאוגרפי. זו דרך כנה להודות שאתה לא המומחה, בלי להתבייש, ולהפנות למי שכן יודע. ״זה רחוק ממני״ הוא It's far from me."},
    {t:"qa", e:"I'd rather not guess.", o:["אני מעדיף לא לנחש","הייתי צריך לא לנחש","אני לא יכול לנחש"], y:"I'd rather not = אני מעדיף שלא. זו בחירה מקצועית: לא להמציא מספרים, ולבדוק במקום. 'd כאן הוא would. ״הייתי צריך לא לנחש״ הוא I shouldn't have guessed, ו״אני לא יכול לנחש״ הוא I can't guess."},
    {t:"brg", e:"Let's look at the bigger picture.", o:["בוא נסתכל על התמונה הרחבה","בוא נסתכל על התמונה הגדולה בקיר","בוא נגדיל את התמונה"], y:"the bigger picture = התמונה הרחבה, ההקשר הכללי. זו לא תמונה אמיתית, אלא נקודת מבט: מעבר מפרט קטן למה שבאמת חשוב. ״בוא נגדיל את התמונה״ הוא Let's make the picture bigger."},
    {t:"brg", e:"I'd put it slightly differently.", o:["הייתי מנסח את זה קצת אחרת (אני לא מסכים)","הייתי שם את זה במקום אחר","אני מסכים לגמרי"], y:"I'd put it differently = הייתי מנסח את זה אחרת: מחלוקת עדינה. put כאן פירושו לנסח, לא לשים. ״אני מסכים לגמרי״ הוא I completely agree."},
    {t:"brg", e:"With respect, the data shows something else.", o:["בכל הכבוד, הנתונים מראים משהו אחר","אני מכבד את הנתונים","הנתונים מכבדים אותך"], y:"With respect = בכל הכבוד, ואחריו מחלוקת. זה מנומס, אבל ברור: אני לא מסכים איתך, והנה הסיבה. With respect נשמע כמו כבוד, אבל דובר אנגלית כבר יודע: עכשיו תבוא מחלוקת."},
    {t:"brg", e:"The question isn't whether we grow, but how fast.", o:["השאלה היא לא אם נגדל, אלא כמה מהר","אנחנו לא יודעים אם נגדל","השאלה היא אם אנחנו מהירים"], y:"The question isn't X, but Y = משנים את נקודת המבט: הצמיחה בטוחה, והשאלה רק בקצב. זה מסגור מחדש. ״אנחנו לא יודעים אם נגדל״ הוא We don't know if we'll grow, וזה ההפך מהביטחון שבמשפט."}
  ],
  scene: {
    who: "Mr. Stone · a tough participant",
    intro: "אתה מעביר סדנה לשלושים מנהלים על הכלי שבנית. מר סטון, מנהל ותיק וספקן, יושב בשורה הראשונה. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: If I understand correctly, you're asking… מוודא שהבנת, I'll get back to you כן ומקצועי, ו־That's a fair concern. What I can tell you is… מכיר בשאלה ומחזיר את השיחה למסר שלך.",
    q: [
      {e:"Is this thing even safe? Where does our data go?", h:"ודא שהבנת: אם הבנתי נכון, אתה שואל אם המידע בטוח.", m:"If I understand correctly, you're asking whether the data is safe."},
      {e:"Exactly. So is it?", h:"ענה בקצרה, ואמור שהמידע נשאר בשרתים שלכם.", m:"Yes. The data stays on your own servers."},
      {e:"How many companies are using it right now?", h:"אמור שאין לך את המספר המדויק, אבל תחזור אליו.", m:"I don't have the exact number with me, but I'll get back to you."},
      {e:"I heard the first version was terribly slow.", h:"הכר בחשש, וגשר: מה שאתה יכול לומר הוא שהגרסה החדשה מהירה פי שלושה.", m:"That's a fair concern. What I can tell you is that the new version is three times faster."},
      {e:"It still sounds expensive.", h:"מסגר מחדש: השאלה האמיתית היא כמה זמן זה חוסך.", m:"The real question is how much time it saves."},
      {e:"Hmm. Maybe. Let's see.", h:"שאל אם זה עונה על השאלה שלו.", m:"Does that answer your question?"}
    ]
  }
});
