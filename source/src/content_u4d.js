/* World 4, unit 4: disagreeing politely. Acknowledge then disagree (I see your point, but…), softer disagreement and suggestions as questions; softening requests, criticism and refusals (I was wondering if…, Would you mind + -ing, It might be better to…, I'm afraid…). */
window.UNITS.push({
  id: "u4d", world: 4, order: 5,
  chapter: "עולם 4 · מוביל פרויקטים",
  title: "לחלוק בנימוס",
  story: "מארק, ראש מחלקת המכירות ובכיר ממך, רוצה להשיק את המוצר כבר בשבוע הבא. אתה חושב שזה מוקדם מדי. בסוף היחידה תחלוק גם על מישהו בכיר, תבקש ותעיר בלי להישמע ״ישראלי מדי״, ותשמור על היחסים.",
  goals: [
    "לחלוק בנימוס: I see your point, but… I'm not sure I agree.",
    "להסכים חלקית: That's true, but… I agree up to a point.",
    "להציע במקום להתנגד: What if we…? Wouldn't it be better to…?",
    "לבקש ברכות: I was wondering if you could… Would you mind waiting?",
    "להעיר ולסרב בעדינות: I think there might be a small mistake. I'm afraid I can't make it."
  ],
  coach: "World 4 (B2), unit 'Disagreeing politely': acknowledge before disagreeing (I see your point / That's true / I understand, but…), graded disagreement (I see it a bit differently, I'm not sure I agree, I don't quite agree, I'm not convinced, I disagree), partial agreement (I agree up to a point, I partly agree), suggestions as questions (What if we + past…? Have we thought about…? Wouldn't it be better to…?), small softeners (quite, a bit, slightly, might); softening requests (Could you possibly…, Do you think you could…, Would you mind + -ing, answering Not at all, I was wondering if you could…), soft criticism (I think there might be a small mistake, It might be better to…), polite refusals (I'm afraid…, I'd love to, but…, Unfortunately…). Cultural note: Israeli directness sounds rude in English business settings. Typical Hebrew-speaker errors: 'You're wrong' in meetings, 'I am agree', 'I not agree', 'What if we will…', 'Do you mind to wait', answering 'Yes' to Would you mind…, bare imperatives to colleagues, 'I'm afraid I can't to come', 'Maybe better to wait'.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "pol",
    name: "לא מסכים בנימוס: I see your point, but…",
    tag: "I see your point, but… / I'm not sure I agree. / What if we…?",
    goal: "לחלוק על מישהו, גם בכיר, בלי להעליב ובלי לוותר על הדעה שלך.",
    train: [["I see","rest","אני מבין"],["your point,","rest","את הנקודה שלך"],["but","q","אבל"],["I think…","rest","הדעה שלך"]],
    hint: ["קודם מכירים בדעה השנייה (I see your point / That's true), ורק אז but","במקום You're wrong: I'm not sure I agree / I see it a bit differently","מציעים חלופה בצורת שאלה: What if we…? / Have we thought about…?","מסכימים חלקית: I agree up to a point / I partly agree"],
    dis: ["wrong","am","no","must"],
    chunks: [
      {e:"I see your point, but …", h:"אני מבין את הנקודה שלך, אבל …"},
      {e:"I'm not sure I agree.", h:"אני לא בטוח שאני מסכים."},
      {e:"That's true, but …", h:"זה נכון, אבל …"},
      {e:"I see it a bit differently.", h:"אני רואה את זה קצת אחרת."},
      {e:"What if we …?", h:"מה אם …?"},
      {e:"I agree up to a point.", h:"אני מסכים עד גבול מסוים."},
      {e:"Can I suggest something?", h:"אפשר להציע משהו?"},
      {e:"Let's agree to disagree.", h:"בואו נסכים שאנחנו לא מסכימים."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "באנגלית של עבודה, ובעיקר מול אמריקאים ובריטים, You're wrong (אתה טועה) נשמע תוקפני מאוד, גם כשאתה צודק.",
        "לכן חולקים בשני צעדים: קודם מראים שהבנת את הצד השני, ורק אז אומרים מה דעתך. הדעה עצמה לא נחלשת, והשני מסוגל להקשיב לה."
      ]},
      {h:"איך בונים את זה", p:[
        "§מכירים: I see your point / That's true / I understand",
        "§מעבירים: but / however",
        "§מציגים: I think… / I'm worried that… / What if we…?",
        "ביחד זה נשמע כך: I see your point, but I'm worried that it's too expensive (אני מבין אותך, אבל אני חושש שזה יקר מדי)."
      ]},
      {h:"מחלוקת בדרגות", p:[
        "רך: I see it a bit differently (אני רואה את זה קצת אחרת). I'm not sure that's the best option (אני לא בטוח שזו האפשרות הכי טובה).",
        "בינוני: I don't quite agree (אני לא לגמרי מסכים). I'm not convinced (לא השתכנעתי).",
        "חזק: I disagree (אני לא מסכים). I really don't think that's right (אני ממש לא חושב שזה נכון). שומרים את אלה לדברים חשובים באמת."
      ]},
      {h:"הסכמה חלקית", p:[
        "אפשר להסכים רק עם חלק: I agree up to a point (אני מסכים עד גבול מסוים). I partly agree (אני מסכים חלקית).",
        "עדיף לומר במה בדיוק השני צודק: You're right about the price, but the quality matters too (אתה צודק לגבי המחיר, אבל גם האיכות חשובה).",
        "אפשר גם להסכים ולשאול: That makes sense, but what about the cost? (זה הגיוני, אבל מה עם העלות?)"
      ]},
      {h:"שאלה במקום התנגדות", p:[
        "שאלה במקום התנגדות: What if we tried…? (מה אם ננסה…?) Have we thought about…? (חשבנו על…?) Wouldn't it be better to…? (לא עדיף…?)",
        "שאלה מזמינה את השני לחשוב איתך. הוא יכול לומר ״רעיון טוב״ בלי להודות שטעה."
      ]},
      {h:"מילים קטנות שמרככות", p:[
        "ארבע מילים קטנות שמרככות: quite (לגמרי, אחרי שלילה), a bit (קצת), slightly (במעט), might (אולי). למשל: I don't quite agree. It's a bit risky. That might be slightly too ambitious (זה אולי קצת יותר מדי שאפתני).",
        "הדעה נשארת אותה דעה. It's risky ו־It's a bit risky מזהירים שניהם, אבל השני נעים יותר לשמוע."
      ]},
      {h:"ישירות ישראלית", p:[
        "בישיבה בעברית ״לא, זה לא נכון״ הוא משפט רגיל לגמרי. No, that's wrong באנגלית נשמע גס, גם כשהכוונה טובה.",
        "לא צריך להיות פחות כן. מספיק להוסיף לפני ה־but משפט קצר אחד שמראה שהקשבת, כמו I see your point."
      ]},
      {h:"זהירות: With all due respect", p:[
        "With all due respect הוא ״עם כל הכבוד״, וכמו בעברית, הוא מכין את השומע לביקורת חריפה. הוא נשמע מנומס, אבל עלול להרגיז.",
        "I see your point פשוט ובטוח יותר, ומתאים לכל אדם ולכל מצב."
      ]}
    ],
    bridges: [
      {h:"אני מבין, אבל אני חושב שזה מסוכן", e:"I see your point, but I think it's risky.", n:"קודם מראים ששמעת (I see your point), ורק אחרי but אומרים את הדעה שלך. הסדר הזה הוא שהופך מחלוקת לנעימה."},
      {h:"אני לא בטוח שאני מסכים", e:"I'm not sure I agree.", n:"I'm not sure מוריד את הביטחון, אבל דובר אנגלית מבין היטב: אתה לא מסכים."},
      {h:"זה נכון, אבל יש בעיה אחרת", e:"That's true, but there's another problem.", n:"נותנים נקודה לצד השני, ואז מוסיפים בעיה שהוא לא חשב עליה."},
      {h:"אני רואה את זה קצת אחרת", e:"I see it a bit differently.", n:"a bit differently: ההבדל נשמע קטן, גם כשהוא לא. כך לא תוקפים את הדעה של השני."},
      {h:"מה אם נחכה שבוע?", e:"What if we waited a week?", n:"waited נראה כמו עבר, אבל ההצעה היא על העתיד. העבר הופך אותה לרכה, כמו ״נגיד שנחכה״."},
      {h:"אני מסכים איתך חלקית", e:"I partly agree with you.", n:"agree הוא פועל, ולכן I agree ולא I'm agree. אחריו with לפני אדם."}
    ],
    pairs: [
      {a:["You're wrong.","אתה טועה. (חריף מאוד)"], b:["I'm not sure I agree.","אני לא בטוח שאני מסכים. (מנומס)"], w:"שתי הדרכים אומרות שאתה לא מסכים. You're wrong מדבר על האדם, ו־I'm not sure I agree מדבר רק על הדעה שלך."},
      {a:["No, that won't work.","לא, זה לא יעבוד."], b:["I'm worried that might not work.","אני חושש שזה אולי לא יעבוד."], w:"No סוגר את הדיון. I'm worried פותח אותו, כי הוא מזמין את השני להרגיע אותך."},
      {a:["We should wait.","אנחנו צריכים לחכות."], b:["What if we waited a week?","מה אם נחכה שבוע?"], w:"We should נשמע כאילו כבר החלטת. What if משאיר לאחרים מקום להצטרף או לשנות."},
      {a:["I disagree.","אני לא מסכים."], b:["I don't quite agree.","אני לא ממש מסכים."], w:"quite היא מילה קטנה שהופכת ״לא מסכים״ ל״לא לגמרי מסכים״. המסר נשאר, אבל האדם השני לא מרגיש שדחו אותו. I disagree נכון, ונשמע חד. בישיבה עם אנשים שלא מכירים אותך עדיף הנוסח השני."}
    ],
    examples: [
      {e:"I see your point, but I think it's risky.", h:"אני מבין את הנקודה שלך, אבל אני חושב שזה מסוכן.", c:"work"},
      {e:"I'm not sure I agree.", h:"אני לא בטוח שאני מסכים.", c:"work"},
      {e:"That's true, but there's another problem.", h:"זה נכון, אבל יש בעיה אחרת.", c:"work"},
      {e:"I see it a bit differently.", h:"אני רואה את זה קצת אחרת.", c:"work"},
      {e:"What if we waited a week?", h:"מה אם נחכה שבוע?", c:"work"},
      {e:"I partly agree with you.", h:"אני מסכים איתך חלקית.", c:"learn"},
      {e:"That's a good point. However, we don't have the budget.", h:"זו נקודה טובה. עם זאת, אין לנו תקציב.", c:"work"},
      {e:"I don't quite agree with that.", h:"אני לא ממש מסכים עם זה.", c:"learn"},
      {e:"You're right about the price, but the quality matters too.", h:"אתה צודק לגבי המחיר, אבל גם האיכות חשובה.", c:"fun"},
      {e:"I understand, but I'm worried about the deadline.", h:"אני מבין, אבל אני חושש לגבי הדדליין.", c:"work"},
      {e:"Have we thought about asking the client?", h:"חשבנו לשאול את הלקוח?", c:"work"},
      {e:"I'm not convinced that's the best option.", h:"אני לא משוכנע שזו האפשרות הכי טובה.", c:"work"},
      {e:"That makes sense, but what about the cost?", h:"זה הגיוני, אבל מה לגבי העלות?", c:"work"},
      {e:"Wouldn't it be better to test it first?", h:"לא עדיף לבדוק את זה קודם?", c:"tech"},
      {e:"I agree up to a point.", h:"אני מסכים עד גבול מסוים.", c:"learn"},
      {e:"I hear you, but I think we need more time.", h:"אני שומע אותך, אבל אני חושב שאנחנו צריכים יותר זמן.", c:"work"},
      {e:"Can I suggest something different?", h:"אפשר להציע משהו אחר?", c:"work"},
      {e:"I'm afraid I don't agree.", h:"לצערי אני לא מסכים.", c:"work"},
      {e:"That's one way to look at it.", h:"זו דרך אחת להסתכל על זה.", c:"feel"},
      {e:"I see where you're coming from, but I disagree.", h:"אני מבין מאיפה זה בא, אבל אני לא מסכים.", c:"feel"},
      {e:"Maybe we could try a different approach.", h:"אולי נוכל לנסות גישה אחרת.", c:"work"},
      {e:"I'm not sure that's true for everyone.", h:"אני לא בטוח שזה נכון לגבי כולם.", c:"friends"},
      {e:"It's a fair point, but it won't work here.", h:"זו נקודה הוגנת, אבל זה לא יעבוד פה.", c:"work"},
      {e:"I'd see it slightly differently.", h:"אני הייתי רואה את זה קצת אחרת.", c:"learn"},
      {e:"Let's look at it from the client's side.", h:"בואו נסתכל על זה מהצד של הלקוח.", c:"work"},
      {e:"I take your point, but the data says something else.", h:"אני מקבל את הנקודה שלך, אבל הנתונים אומרים משהו אחר.", c:"work"},
      {e:"Fair enough, but let's think about it again.", h:"הוגן, אבל בוא נחשוב על זה שוב.", c:"friends"},
      {e:"I don't think that's quite right.", h:"אני לא חושב שזה ממש נכון.", c:"learn"},
      {e:"That might be a bit too ambitious.", h:"זה אולי קצת שאפתני מדי.", c:"work"},
      {e:"Sorry, but I have to disagree.", h:"סליחה, אבל אני חייב לחלוק עליך.", c:"work"},
      {e:"I'm with you on the design, but not on the price.", h:"אני איתך לגבי העיצוב, אבל לא לגבי המחיר.", c:"fun"},
      {e:"Let's agree to disagree.", h:"בואו נסכים שאנחנו לא מסכימים.", c:"friends"}
    ]
  },
  {
    id: "sft",
    name: "לרכך: I was wondering if…",
    tag: "Could you possibly…? / I was wondering if… / Would you mind…?",
    goal: "לבקש, להעיר ולסרב בנימוס, כך שהאדם השני ירצה לעזור.",
    train: [["I was wondering","ing","תהיתי"],["if you could","rest","אם תוכל"],["help me","v","פועל"],["with this","rest","השאר"]],
    hint: ["בקשה רכה מאוד: I was wondering if you could… / Could you possibly…?","Would you mind + ing? (Would you mind waiting?). התשובה ״בשמחה״ היא Not at all","הערה רכה: I think there might be… / It might be better to…","סירוב רך: I'm afraid I can't… / I'd love to, but…"],
    dis: ["to","will","must","now"],
    chunks: [
      {e:"I was wondering if you could …", h:"תהיתי אם תוכל …"},
      {e:"Could you possibly …?", h:"יש סיכוי שתוכל …?"},
      {e:"Would you mind …ing?", h:"אכפת לך …?"},
      {e:"Do you think you could …?", h:"אתה חושב שתוכל …?"},
      {e:"It might be better to …", h:"אולי עדיף …"},
      {e:"I'm afraid …", h:"לצערי …"},
      {e:"Just a quick question.", h:"רק שאלה קצרה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "באנגלית של עבודה עוטפים בקשות והערות במילים רכות. ככל שהבקשה גדולה יותר, או שהאדם בכיר יותר, העטיפה ארוכה יותר.",
        "זה לא חוסר כנות. העטיפה אומרת לשני ״אני יודע שזה לוקח לך זמן, ואתה יכול גם לסרב״."
      ]},
      {h:"סולם הבקשות", p:[
        "אותה בקשה, מהישירה לרכה: Send me the file (פקודה) · Can you send me the file? · Could you send me the file? · Could you possibly send it? · Would you mind sending it? · I was wondering if you could send it.",
        "לעמית מספיק Could you. למנהל, ללקוח, או כשמבקשים משהו גדול, בוחרים מהסוף של הסולם."
      ]},
      {h:"Would you mind + ing", p:[
        "אחרי Would you mind הפועל בא עם ing: Would you mind waiting a moment? (אכפת לך לחכות רגע?) Would you mind closing the window? (אכפת לך לסגור את החלון?)",
        "זהירות עם התשובה. mind הוא ״אכפת לך״, ולכן מי שמסכים עונה בשלילה: Not at all, או Of course not (ממש לא אכפת לי). Yes, I would פירושו ״כן, אכפת לי״, כלומר סירוב."
      ]},
      {h:"I was wondering if", p:[
        "I was wondering if you could help me הוא ״רציתי לשאול אם תוכל לעזור לי״. גם בעברית אומרים ״רציתי״ ומתכוונים לעכשיו. העבר כאן רק מרכך.",
        "שתי דרכים קרובות: I wonder if you could help me (מעניין אם תוכל לעזור לי), ו־I'd like to ask if you could help me (הייתי רוצה לשאול אם תוכל לעזור לי)."
      ]},
      {h:"הערות וביקורת", p:[
        "במקום This is wrong (זה שגוי) אומרים I think there might be a small mistake here (נראה לי שאולי יש כאן טעות קטנה).",
        "במקום Change it (תשנה את זה) אומרים It might be better to change it (אולי עדיף לשנות), Maybe we could change it (אולי נשנה), או Have you thought about changing it? (חשבת לשנות?)"
      ]},
      {h:"מילים קטנות שמרככות", p:[
        "מילים קטנות שמרככות כל משפט: just (Just a quick question, רק שאלה קצרה), a bit או slightly (It's a bit late, קצת מאוחר), possibly ו־perhaps (אולי).",
        "I'm afraid הוא ברוב המקרים ״לצערי״, בלי שום פחד: I'm afraid I can't (לצערי אני לא יכול)."
      ]},
      {h:"לסרב בנימוס", p:[
        "ארבע דרכים לסרב: I'm afraid I can't make it (לצערי לא אוכל להגיע). I'd love to, but I'm busy that day (הייתי שמח, אבל אני עסוק באותו יום). Unfortunately, the room isn't available (לצערנו החדר לא פנוי). Thanks for asking, but I'll pass this time (תודה ששאלת, אבל הפעם אוותר).",
        "כשמסרבים, הסדר חשוב: קודם משהו חם (תודה, הייתי שמח), ואחר כך הסירוב. כך ברור שאתה מסרב לבקשה, לא לאדם."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״תשלח לי את הקובץ״ לעמית נשמע רגיל לגמרי. Send me the file באנגלית נשמע כמו פקודה. התוספת Could you בתחילת המשפט פותרת את זה.",
        "יש גם ״אכפת לך אם אני…?״, כשאתה זה שעושה. אז אין ing, אלא if ומשפט רגיל: Do you mind if I open the window? (אכפת לך אם אפתח את החלון?)"
      ]}
    ],
    bridges: [
      {h:"תהיתי אם תוכל לעזור לי", e:"I was wondering if you could help me.", n:"הבקשה היא על עכשיו, למרות was. העבר יוצר מרחק, וכך היא נשמעת עדינה מאוד. אחריו if you could."},
      {h:"יש סיכוי שתשלח את זה היום?", e:"Could you possibly send it today?", n:"possibly נכנס בין you לבין הפועל, ואומר: ״אם זה בכלל אפשרי״."},
      {h:"אכפת לך לחכות רגע?", e:"Would you mind waiting a moment?", n:"mind הוא ״להיות אכפת״. אחריו פועל עם ing: waiting, ולא to wait."},
      {h:"אולי עדיף לחכות", e:"It might be better to wait.", n:"might ו־be better מרככים יחד: לא ״צריך לחכות״, אלא ״אולי כדאי״."},
      {h:"לצערי אני לא יכול להגיע", e:"I'm afraid I can't make it.", n:"afraid הוא ״מפחד״, אבל I'm afraid לפני חדשה רעה הוא ״לצערי״. make it הוא ״להגיע״."},
      {h:"רק שאלה קצרה", e:"Just a quick question.", n:"just ו־quick אומרים לשני: זה לא ייקח לך הרבה זמן."}
    ],
    pairs: [
      {a:["Send me the file.","שלח לי את הקובץ. (פקודה)"], b:["Could you send me the file?","תוכל לשלוח לי את הקובץ? (בקשה)"], w:"בעברית ״שלח לי את הקובץ״ נשמע רגיל. באנגלית אותן מילים נשמעות כמו פקודה, גם אם תוסיף please."},
      {a:["Would you mind waiting?","אכפת לך לחכות?"], b:["Not at all.","בכלל לא (אחכה בשמחה)."], w:"השאלה היא ״אכפת לך?״, ולכן ״לא״ הוא הסכמה: Not at all, אין בעיה. Yes היה נשמע כמו סירוב."},
      {a:["This is wrong.","זה שגוי."], b:["I think there might be a small mistake here.","נראה לי שאולי יש פה טעות קטנה."], w:"שלוש מילים עושות את העבודה: I think, might ו־small. העובדה נשארת, והעלבון נעלם."},
      {a:["I can't come.","אני לא יכול לבוא."], b:["I'm afraid I can't make it.","לצערי לא אוכל להגיע."], w:"I can't come נשמע קצר ויבש. I'm afraid מראה שחבל לך, ו־make it נשמע טבעי בעבודה."}
    ],
    examples: [
      {e:"I was wondering if you could help me.", h:"תהיתי אם תוכל לעזור לי.", c:"work"},
      {e:"Could you possibly send it today?", h:"יש סיכוי שתשלח את זה היום?", c:"work"},
      {e:"Would you mind waiting a moment?", h:"אכפת לך לחכות רגע?", c:"daily"},
      {e:"It might be better to wait.", h:"אולי עדיף לחכות.", c:"work"},
      {e:"I'm afraid I can't make it.", h:"לצערי לא אוכל להגיע.", c:"friends"},
      {e:"Just a quick question.", h:"רק שאלה קצרה.", c:"work"},
      {e:"Do you think you could check this for me?", h:"אתה חושב שתוכל לבדוק את זה בשבילי?", c:"work"},
      {e:"Would you mind closing the window?", h:"אכפת לך לסגור את החלון?", c:"home"},
      {e:"I think there might be a small mistake here.", h:"נראה לי שאולי יש פה טעות קטנה.", c:"work"},
      {e:"Maybe we could meet next week instead.", h:"אולי נוכל להיפגש בשבוע הבא במקום.", c:"work"},
      {e:"Could I possibly leave a bit early today?", h:"יש סיכוי שאוכל לצאת קצת מוקדם היום?", c:"work"},
      {e:"I'd love to, but I'm busy that day.", h:"הייתי שמח, אבל אני עסוק באותו יום.", c:"friends"},
      {e:"It's a bit too expensive for us.", h:"זה קצת יקר מדי בשבילנו.", c:"fun"},
      {e:"Would you mind if I opened the window?", h:"אכפת לך אם אפתח את החלון?", c:"travel"},
      {e:"Sorry to bother you, but do you have a minute?", h:"סליחה שאני מפריע, אבל יש לך דקה?", c:"work"},
      {e:"I was wondering if we could change the date.", h:"תהיתי אם נוכל לשנות את התאריך.", c:"work"},
      {e:"Unfortunately, the room isn't available.", h:"לצערנו, החדר לא פנוי.", c:"travel"},
      {e:"Could you speak a little more slowly, please?", h:"תוכל לדבר קצת יותר לאט, בבקשה?", c:"learn"},
      {e:"Have you thought about adding a summary?", h:"חשבת להוסיף סיכום?", c:"work"},
      {e:"I'm afraid there's been a misunderstanding.", h:"נראה לי שהייתה אי־הבנה.", c:"work"},
      {e:"Would it be possible to get a discount?", h:"יהיה אפשר לקבל הנחה?", c:"fun"},
      {e:"Thanks for asking, but I'll pass this time.", h:"תודה ששאלת, אבל הפעם אוותר.", c:"food"},
      {e:"Could you just confirm the time?", h:"תוכל רק לאשר את השעה?", c:"work"},
      {e:"It might be worth asking the client first.", h:"אולי כדאי לשאול קודם את הלקוח.", c:"work"},
      {e:"Would you mind sending me the slides?", h:"אכפת לך לשלוח לי את השקפים?", c:"work"},
      {e:"I wonder if you could give me some advice.", h:"מעניין אם תוכל לתת לי עצה.", c:"learn"},
      {e:"Perhaps we could look at it again tomorrow.", h:"אולי נוכל להסתכל על זה שוב מחר.", c:"work"},
      {e:"The design is great. Maybe the font is slightly too small.", h:"העיצוב מעולה. אולי הגופן קצת קטן מדי.", c:"tech"},
      {e:"Do you mind if I sit here?", h:"אכפת לך אם אשב פה?", c:"travel"},
      {e:"I'm sorry, but I don't think that's possible.", h:"אני מצטער, אבל אני לא חושב שזה אפשרי.", c:"work"},
      {e:"Could we possibly move the meeting to Thursday?", h:"יש סיכוי שנעביר את הפגישה ליום חמישי?", c:"work"},
      {e:"If it's not too much trouble, could you help me?", h:"אם זה לא מטריח מדי, תוכל לעזור לי?", c:"feel"}
    ]
  }
  ],
  traps: [
    {t:"pol", h:"אני לא מסכים (בישיבה, מול הבוס).", w:"You're wrong.", o:["I'm not sure I agree.","You're wrong.","I am not agree."],
     y:"You're wrong נשמע באנגלית תוקפני מאוד, גם כשבעברית ״אתה טועה״ נשמע רגיל. I'm not sure I agree מביע אותה מחלוקת בנימוס. I am not agree שגוי: agree הוא פועל, ולכן I don't agree, בלי am."},
    {t:"pol", h:"אני מסכים איתך.", w:"I am agree with you.", o:["I agree with you.","I am agree with you.","I am agreeing with you."],
     y:"agree הוא פועל ולא תיאור, ולכן בלי am: I agree with you. בעברית ״אני מסכים״ נשמע כמו תיאור, ולכן מוסיפים am. agree לא בא בדרך כלל עם ing במשמעות הזאת."},
    {t:"pol", h:"אני מבין, אבל אני חושב שזה מסוכן.", w:"I understand you, but you are wrong.", o:["I see your point, but I think it's risky.","I understand you, but you are wrong.","I see your point but no."],
     y:"המבנה המנומס: מכירים בדעה (I see your point), ואז מציגים את הדעה שלך (I think it's risky). but you are wrong מבטל את ההכרה שלפניו. but no קצר וגס."},
    {t:"pol", h:"אני לא ממש מסכים.", w:"I don't really agree with you at all.", o:["I don't quite agree.","I don't really agree with you at all.","I not quite agree."],
     y:"רצית לרכך, ו־at all עושה את ההפך: הוא מחזק ל״בכלל לא״. quite מרכך: I don't quite agree = לא לגמרי מסכים. ב־I not quite agree חסר don't: השלילה של agree, כמו של כל פועל רגיל, צריכה do."},
    {t:"pol", h:"מה אם נחכה שבוע?", w:"What if we will wait a week?", o:["What if we waited a week?","What if we will wait a week?","What if we wait a week will?"],
     y:"What if + עבר (waited) נשמע הכי רך, כהצעה. אפשר גם What if we wait a week? will לא בא אחרי if. האפשרות השלישית מערבבת את סדר המילים."},
    {t:"pol", h:"אני מסכים איתך חלקית.", w:"I agree with you half.", o:["I agree up to a point.","I agree with you half.","I half agree you."],
     y:"״חלקית״: I agree up to a point, או I partly agree. half לא בא כך בסוף המשפט. ו־agree צריך with לפני מי: agree with you, לא agree you."},
    {t:"sft", h:"אכפת לך לחכות רגע?", w:"Do you mind to wait a moment?", o:["Would you mind waiting a moment?","Do you mind to wait a moment?","Would you mind wait a moment?"],
     y:"אחרי mind בא פועל עם ing: Would you mind waiting? mind to wait שגוי. בעברית ״אכפת לך לחכות״ עם ל׳, ולכן מתפתים ל־to. בלי ing (mind wait) המבנה חסר."},
    {t:"sft", h:"״אכפת לך לחכות?״ ״לא, בכלל לא.״ (אחכה)", w:"Yes, of course.", o:["Not at all.","Yes, of course.","Yes, I mind."],
     y:"על Would you mind…? עונים Not at all או Of course not כשמסכימים: ״לא אכפת לי״. Yes פירושו ״כן, אכפת לי״, כלומר סירוב. Yes, of course מבלבל, גם כשהכוונה טובה."},
    {t:"sft", h:"תהיתי אם תוכל לעזור לי.", w:"I was wondering if you can to help me.", o:["I was wondering if you could help me.","I was wondering if you can to help me.","I wondering if you could help me."],
     y:"I was wondering if you could + בסיס. could מתאים לעבר הרך של wondering, ואחרי can או could אין to. בלי was (I wondering) המשפט חסר."},
    {t:"sft", h:"שלח לי את הקובץ (לעמית, בנימוס).", w:"Send me the file.", o:["Could you send me the file?","Send me the file.","You will send me the file."],
     y:"Send me the file נשמע באנגלית כמו פקודה, גם לעמית, אף שבעברית ״שלח לי את הקובץ״ זה רגיל. Could you send me the file? הופך את זה לבקשה. You will send נשמע כמו הוראה מלמעלה."},
    {t:"sft", h:"לצערי אני לא יכול להגיע.", w:"I'm afraid I can't to come.", o:["I'm afraid I can't make it.","I'm afraid I can't to come.","I'm afraid from coming."],
     y:"I'm afraid כאן פירושו ״לצערי״, ואחריו משפט רגיל: I can't make it (או I can't come). אחרי can't אין to. afraid of coming פירושו ״מפחד לבוא״, משמעות אחרת, ו־afraid from שגוי."},
    {t:"sft", h:"אולי עדיף לחכות.", w:"Maybe better to wait.", o:["It might be better to wait.","Maybe better to wait.","It might better to wait."],
     y:"לפני might צריכה לבוא מילה, וכאן זו It: It might be better to wait. Maybe better to wait חסר it ו־be (בדיבור מהיר שומעים Better to wait, אבל בישיבה זה קצר מדי). It might better חסר be. שתי האפשרויות השגויות חסרות את be, הפועל שמחבר בין it ל־better."}
  ],
  choose: [
    {t:"pol", s:"I see your ___, but I think it's risky.", o:["point","idea that","right"], y:"התשובה: point. I see your point = אני מבין את הנקודה שלך. your idea that חסר המשך, ו־your right לא נכון כאן."},
    {t:"pol", s:"I'm not sure I ___.", o:["agree","am agree","agreeing"], y:"התשובה: agree. agree הוא פועל בפני עצמו: I agree = אני מסכים. בעברית ״מסכים״ נשמע כמו תיאור, ולכן אומרים בטעות I am agree. agreeing עם ing חייב am לפניו, וגם אז לא אומרים אותו על דעה."},
    {t:"pol", s:"That's true, ___ there's another problem.", o:["but","because","so"], y:"התשובה: but. קודם מסכימים עם משהו (That's true), ואז מציגים צד שני, ולזה צריך ״אבל״. because (כי) היה מסביר למה זה נכון, ו־so (אז) היה מציג תוצאה."},
    {t:"pol", s:"I don't ___ agree with that.", o:["quite","very","much"], y:"התשובה: quite. I don't quite agree: לא ממש מסכים, ברכות. very agree ו־much agree לא קיימים כאן."},
    {t:"pol", s:"What if we ___ a week?", o:["waited","will wait","would wait"], y:"התשובה: waited. אחרי What if בהצעה רכה הפועל בעבר, למרות שמדברים על העתיד. will ו־would לא באים בחלק של if. אפשר גם What if we wait, ישיר יותר."},
    {t:"pol", s:"I agree up to a ___.", o:["point","place","part"], y:"התשובה: point. up to a point הוא ביטוי קבוע: ״עד נקודה מסוימת״, כלומר חלקית. place הוא מקום אמיתי, ו־part הוא חלק. שתיהן נשמעות הגיוניות בתרגום, אבל לא קיימות בביטוי הזה."},
    {t:"pol", s:"___ it be better to test it first?", o:["Wouldn't","Doesn't","Isn't"], y:"התשובה: Wouldn't. Wouldn't it be better to…? = לא עדיף…? הצעה בצורת שאלה. Doesn't it be ו־Isn't it be שגויים."},
    {t:"sft", s:"Would you mind ___ a moment?", o:["waiting","to wait","wait"], y:"התשובה: waiting. אחרי mind בא פועל עם ing. to wait ו־wait לא מתאימים, גם אם בעברית ״לחכות״."},
    {t:"sft", s:"I was wondering if you ___ help me.", o:["could","can to","will to"], y:"התשובה: could. I was wondering מתאים ל־could, כי שתי הצורות הן ״עבר״ שמרכך. can to ו־will to שגויים בכל מקרה: אחרי can ו־will אין to."},
    {t:"sft", s:"Could you ___ send it today?", o:["possibly","possible","possibility"], y:"התשובה: possibly. המילה נכנסת ליד הפועל send, ולכן צריך צורה שמתארת פועל, עם ly. possible מתאר דבר (a possible solution), ו־possibility הוא ״אפשרות״, שם של דבר."},
    {t:"sft", s:"I'm ___ I can't make it.", o:["afraid","afraid of","scared"], y:"התשובה: afraid. I'm afraid = לצערי, לפני משפט. afraid of פירושו מפחד מ…, ו־scared הוא פחד אמיתי."},
    {t:"sft", s:"It might be better ___ wait.", o:["to","for","that"], y:"התשובה: to. ״עדיף לחכות״ הוא better to wait: לפני פועל בא to. for בא לפני דבר או אדם (better for us), ו־that צריך אחריו משפט שלם (better that we wait)."},
    {t:"sft", s:"___ a quick question.", o:["Just","Only","Very"], y:"התשובה: Just. Just a quick question = רק שאלה קצרה, ביטוי קבוע. Only a quick question נשמע מוזר, ו־Very לא מתאים."},
    {t:"sft", s:"Would you mind ___ I opened the window?", o:["if","that","when"], y:"התשובה: if. ״אכפת לך אם אפתח?״ הוא Would you mind if. שים לב ש־opened בעבר מרכך, ולא מספר על משהו שקרה. that (״ש…״) ו־when (״כש…״) היו אומרים שזה כבר קורה, ולא מבקשים רשות."}
  ],
  meaning: [
    {t:"pol", e:"I see your point, but I'm not convinced.", o:["אני מבין אותך, אבל לא שוכנעתי","אני רואה מה הצבעת","אני מסכים לגמרי"], y:"I see your point: אני מבין את הטיעון. I'm not convinced: אבל אני עדיין לא מסכים. זו מחלוקת מנומסת. ״אני רואה מה הצבעת״ היה תרגום מילולי: point כאן הוא ״נקודה, טיעון״, ולא ״להצביע״."},
    {t:"pol", e:"I agree up to a point.", o:["אני מסכים חלקית","אני מסכים עם הנקודה האחרונה","אני לא מסכים בכלל"], y:"up to a point הוא ״עד נקודה מסוימת״, כלומר מסכים עם חלק מהדברים ולא עם הכול. ״עם הנקודה האחרונה״ היה I agree with the last point. ״לא מסכים בכלל״ הוא I don't agree at all."},
    {t:"pol", e:"What if we tried another approach?", o:["מה אם ננסה גישה אחרת? (הצעה)","ניסינו גישה אחרת","למה ניסינו גישה אחרת?"], y:"What if ואחריו עבר הוא הצעה לעתיד: ״מה אם ננסה?״. ״ניסינו גישה אחרת״, על משהו שקרה, הוא We tried another approach. ״למה ניסינו?״ הוא Why did we try?"},
    {t:"pol", e:"Let's agree to disagree.", o:["בואו נסכים שאנחנו לא מסכימים","בואו נסכים","בואו נריב"], y:"הביטוי אומר: כל אחד נשאר בדעתו, וזה בסדר. כך מסיימים ויכוח בלי מנצח. ״בואו נסכים״ הוא Let's agree, וכאן דווקא לא מסכימים. ״בואו נריב״ הוא Let's argue, ההפך ממה שמנסים לעשות."},
    {t:"sft", e:"Would you mind waiting?", o:["אכפת לך לחכות?","אתה זוכר לחכות?","אתה חושב לחכות?"], y:"Would you mind ואחריו ing הוא בקשה מנומסת: ״אכפת לך לחכות?״. ״אתה זוכר לחכות?״ הוא Do you remember to wait? ״אתה חושב לחכות?״ הוא Are you thinking of waiting? כדי להסכים עונים Not at all."},
    {t:"sft", e:"I was wondering if you could help me.", o:["תהיתי אם תוכל לעזור לי (בקשה עכשיו)","תהיתי אתמול אם עזרת לי","אני מתפלא שעזרת לי"], y:"was wondering נראה כמו עבר, אבל הבקשה היא עכשיו. העבר רק מרכך. ״תהיתי אתמול״ היה כולל yesterday, ו״אם עזרת לי״ היה if you helped me. ״אני מתפלא שעזרת לי״ הוא I'm surprised you helped me."},
    {t:"sft", e:"I'm afraid I can't make it.", o:["לצערי לא אוכל להגיע","אני מפחד להגיע","אני לא יכול להכין את זה"], y:"I'm afraid לפני חדשה לא נעימה הוא ״לצערי״, בלי פחד. make it כאן הוא ״להגיע״, ולא ״להכין את זה״. מי שבאמת מפחד להגיע יאמר I'm afraid of coming."},
    {t:"sft", e:"It might be better to wait.", o:["אולי עדיף לחכות","חייבים לחכות","היה טוב שחיכינו"], y:"might ו־better: הצעה רכה. ״חייבים״ הוא We must wait, ו״היה טוב שחיכינו״ הוא It was good that we waited."}
  ],
  scene: {
    who: "Mark · head of sales",
    intro: "מארק, ראש מחלקת המכירות ובכיר ממך, רוצה להשיק את המוצר כבר בשבוע הבא. אתה חושב שזה מוקדם מדי. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: קודם מכירים (I see your point, That's true), ורק אז but. What if… במקום התנגדות, ו־I was wondering if… ו־Would you like me to… לבקשות ולהצעות.",
    q: [
      {e:"I want to launch next week. The clients are waiting.", h:"הכר בטיעון, ואמור שאתה חושש שזה מוקדם מדי.", m:"I see your point, but I'm worried it's too early."},
      {e:"Too early? The product works fine.", h:"הסכם חלקית, והזכר את הבאגים.", m:"That's true, but we still have a few bugs."},
      {e:"Small bugs. Nobody will notice.", h:"אמור בעדינות שאתה לא בטוח שאתה מסכים.", m:"I'm not sure I agree. The clients use it every day."},
      {e:"So what do you suggest?", h:"הצע בצורת שאלה: מה אם נשיק בעוד שבועיים?", m:"What if we launched in two weeks?"},
      {e:"Hmm. That's a long time for the clients.", h:"בקש בנימוס שיבדוק את זה עם שניים מהלקוחות.", m:"I was wondering if you could check with two of the clients."},
      {e:"Fine. I'll ask them today.", h:"הודה לו, והצע לשלוח לו את רשימת הבאגים.", m:"Thanks. Would you like me to send you the list of bugs?"}
    ]
  }
});
