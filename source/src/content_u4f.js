/* World 4, unit 6: presenting a project. Signposting (opening, moving on, referring to slides, summing up, handling questions) and describing data and trends (rose by / fell to, an increase in, sharply / slightly, remained stable, peaked). */
window.UNITS.push({
  id: "u4f", world: 4, order: 8,
  chapter: "עולם 4 · מוביל פרויקטים",
  title: "להציג פרויקט",
  story: "מחר אתה מציג את הפרויקט שלך להנהלה. לינדה, המנהלת שלך, עושה איתך חזרה: איך פותחים, איך עוברים בין חלקים, איך מתארים את הגרף, ומה עונים על שאלה קשה. בסוף היחידה תוביל מצגת קצרה מתחילתה ועד סופה.",
  goals: [
    "לפתוח מצגת: Today I'm going to talk about… I'll start with…",
    "לעבור בין חלקים: Let's move on to… That brings me to…",
    "לתאר שקף ונתונים: As you can see, sales rose by 20%.",
    "לתאר מגמה: a sharp increase in…, remained stable, peaked in May",
    "לסכם ולענות על שאלות: To sum up… Let me get back to you on that."
  ],
  coach: "World 4 (B2), unit 'Presenting': signposting for openings (Today I'm going to talk about…, I'll start with…, then…, finally…), transitions (Let's move on to…, Now let's look at…, That brings me to…, Going back to…), referring to visuals (As you can see on this slide…, This chart shows…), emphasis and examples (The key point is…, Let me give you an example, In other words…), closings (To sum up…, To conclude…, Thank you for listening, Are there any questions?), handling questions (That's a good question, Let me get back to you on that, I'll come to that in a minute); describing data: rise / rose / risen, fall / fell / fallen, increase, decrease, go up / down, grow, drop, remain stable, stay the same, peak at, double; by (size of change) vs to (end point), from… to…, noun + in (an increase in sales), adverbs vs adjectives (rose sharply / a sharp rise; slightly / slight), rise vs raise, past simple for finished periods vs present perfect for trends up to now, compared to, twice as many. Typical Hebrew-speaker errors: 'I will speak on', 'Let's move to the budget', 'Like you see in the slide', 'I will check and return you', 'In summary of all', 'rose in 20%', 'increase of sales', 'They rose the prices', 'rised', 'fell slight', 'increase since January' without have, 'went down until 500'.",
  ctx: window.FQ_CTX,
  mission: "w4",
  tools: [
  {
    id: "sig",
    name: "מפת הדרכים: Let's move on to…",
    tag: "Today I'm going to talk about… / Let's move on to… / To sum up…",
    goal: "להוביל את הקהל במצגת: להגיד מה יהיה, לעבור בין חלקים, להפנות לשקף ולסכם.",
    train: [["Let's","rest","בואו"],["move on","v","נעבור"],["to","rest","ל…"],["the budget","rest","החלק הבא"]],
    hint: ["פתיחה: Today I'm going to talk about… / I'll start with…, then…","מעבר: Let's move on to… / Now let's look at… / That brings me to…","שקף: As you can see on this slide… / This chart shows…","סיום: To sum up… / Are there any questions? ושאלה קשה: Let me get back to you on that"],
    dis: ["for","with","from","by"],
    chunks: [
      {e:"Today I'm going to talk about …", h:"היום אדבר על …"},
      {e:"I'll start with …", h:"אתחיל ב…"},
      {e:"Let's move on to …", h:"בואו נעבור ל…"},
      {e:"As you can see, …", h:"כפי שאפשר לראות, …"},
      {e:"This brings me to …", h:"וזה מביא אותי ל…"},
      {e:"To sum up, …", h:"לסיכום, …"},
      {e:"Are there any questions?", h:"יש שאלות?"},
      {e:"Let me give you an example.", h:"אתן לכם דוגמה."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "״שלטי דרכים״ (signposting) הם משפטים קצרים שאומרים לקהל איפה הוא נמצא במצגת: מה כבר היה, מה עכשיו ומה יבוא.",
        "הם עוזרים גם לך. כשאתה לחוץ, משפט קבוע כמו Let's move on to the next part נותן לך רגע לנשום ולהיזכר."
      ]},
      {h:"הפתיחה", p:[
        "פתיחה שלמה, מוכנה לשימוש: Good morning, everyone. Today I'm going to talk about our new app. I'll start with the problem, then I'll show you a demo, and finally I'll talk about the price (אפתח בבעיה, אחר כך אראה הדגמה, ולבסוף אדבר על המחיר).",
        "כדאי לומר כמה זמן זה ייקח ומתי שואלים: It'll take about ten minutes (זה ייקח כעשר דקות). Feel free to ask questions at the end (אתם מוזמנים לשאול בסוף)."
      ]},
      {h:"מעברים", p:[
        "לעבור לחלק הבא: Let's move on to… (בואו נמשיך ל…). Now let's look at… (עכשיו נסתכל על…). That brings me to… (וזה מביא אותי ל…). לחזור אחורה: Going back to… (אם נחזור ל…).",
        "צריך את המילה on: move on to הוא ״להמשיך הלאה ל…״. בלי on,\u200F move to פירושו לעבור למקום אחר, למשל move to Haifa."
      ]},
      {h:"להפנות לשקף", p:[
        "להפנות את העיניים לשקף: As you can see on this slide… (כפי שאפשר לראות בשקף). This chart shows… (הגרף הזה מראה…). If you look at the numbers… (אם תסתכלו על המספרים…).",
        "בעברית ״בשקף״, ולכן יוצא in this slide. באנגלית אומרים on this slide, כמו on the screen (על המסך)."
      ]},
      {h:"הדגשה ודוגמה", p:[
        "לפני הדבר החשוב: The key point here is… (הנקודה המרכזית היא…). What's important is… (מה שחשוב הוא…). לפני דוגמה: Let me give you an example (אתן לכם דוגמה). לפני הסבר פשוט יותר: In other words… (במילים אחרות…)."
      ]},
      {h:"הסיום", p:[
        "לסיכום: To sum up… (לסיכום…). So, the main points are… (אז הנקודות העיקריות הן…). ואז סוגרים: Thank you for listening. Are there any questions? (תודה על ההקשבה. יש שאלות?)"
      ]},
      {h:"שאלות, גם קשות", p:[
        "That's a good question (זו שאלה טובה). חוץ מהמחמאה, המשפט קונה לך שתי שניות לחשוב.",
        "Let me get back to you on that (אבדוק ואחזור אליך עם תשובה). זה נשמע מקצועי, ועדיף בהרבה על ניחוש.",
        "I'll come to that in a minute (אגיע לזה עוד רגע). מתאים כשהתשובה נמצאת בשקף הבא."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "במצגות בעברית עוברים הרבה פעמים ישר לנושא הבא: ״ועכשיו, התקציב״. באנגלית הקהל מצפה למשפט מעבר, ובלעדיו המצגת נשמעת כמו רשימה של נושאים.",
        "״אדבר על״ יוצא I will speak on. הדרך הטבעית לפתוח היא I'm going to talk about, כי התוכנית כבר מוכנה, ואחרי talk בא about."
      ]}
    ],
    bridges: [
      {h:"היום אדבר על הפרויקט החדש", e:"Today I'm going to talk about the new project.", n:"going to אומר לקהל שיש תוכנית. ״לדבר על״ הוא talk about, לא talk on."},
      {h:"אתחיל בבעיה", e:"I'll start with the problem.", n:"״להתחיל ב…״ הוא start with. start in מדבר על מקום או זמן: start in May."},
      {h:"נעבור לתקציב", e:"Let's move on to the budget.", n:"move on to אומר שהנושא הקודם נגמר. הקהל יודע שאפשר לנשום ולהתחיל להקשיב מחדש."},
      {h:"כפי שאפשר לראות בשקף", e:"As you can see on this slide.", n:"על שקף אומרים on, כמו על דף או על מסך. as הוא ״כפי ש…״."},
      {h:"לסיכום", e:"To sum up.", n:"ברגע שאומרים את זה, הקהל מתעורר: הסוף קרוב. אחריו משפט אחד או שניים, לא יותר."},
      {h:"יש שאלות?", e:"Are there any questions?", n:"questions ברבים, ולכן are. any כי לא יודעים אם יש."}
    ],
    pairs: [
      {a:["And now, the budget.","ועכשיו, התקציב."], b:["Let's move on to the budget.","בואו נעבור לתקציב."], w:"And now נכון, אבל לא עוזר. Let's move on אומר גם שהחלק הקודם נגמר וגם מה מתחיל."},
      {a:["I don't know.","אני לא יודע."], b:["Let me get back to you on that.","אבדוק ואחזור אליך."], w:"I don't know סוגר את השיחה. Let me get back to you אומר את אותו דבר, אבל מבטיח תשובה, ואז חייבים גם לשלוח אותה."},
      {a:["This chart shows our sales.","הגרף הזה מציג את המכירות."], b:["As you can see, sales went up.","כפי שאפשר לראות, המכירות עלו."], w:"קודם אומרים מה מוצג בגרף, ורק אז מה רואים בו. כך הקהל לא הולך לאיבוד."},
      {a:["To sum up, …","לסיכום, …"], b:["In other words, …","במילים אחרות, …"], w:"To sum up פותח את הסיכום, בסוף. In other words מסביר שוב את אותו רעיון, באמצע, במילים פשוטות יותר."}
    ],
    examples: [
      {e:"Today I'm going to talk about our new project.", h:"היום אדבר על הפרויקט החדש שלנו.", c:"work"},
      {e:"I'll start with the problem.", h:"אתחיל בבעיה.", c:"work"},
      {e:"Let's move on to the budget.", h:"בואו נעבור לתקציב.", c:"work"},
      {e:"As you can see on this slide, sales went up.", h:"כפי שאפשר לראות בשקף, המכירות עלו.", c:"work"},
      {e:"To sum up, we need more time.", h:"לסיכום, אנחנו צריכים יותר זמן.", c:"work"},
      {e:"Are there any questions?", h:"יש שאלות?", c:"learn"},
      {e:"This chart shows our users by country.", h:"הגרף הזה מציג את המשתמשים שלנו לפי מדינה.", c:"tech"},
      {e:"That brings me to my next point.", h:"וזה מביא אותי לנקודה הבאה.", c:"work"},
      {e:"Let me give you an example.", h:"אתן לכם דוגמה.", c:"learn"},
      {e:"The key point here is speed.", h:"הנקודה החשובה כאן היא מהירות.", c:"tech"},
      {e:"First, I'll explain the idea. Then I'll show you a demo.", h:"קודם אסביר את הרעיון. אחר כך אראה לכם הדגמה.", c:"tech"},
      {e:"Now let's look at the results.", h:"עכשיו בואו נסתכל על התוצאות.", c:"learn"},
      {e:"In other words, we saved half the time.", h:"במילים אחרות, חסכנו חצי מהזמן.", c:"work"},
      {e:"That's a good question.", h:"זו שאלה טובה.", c:"work"},
      {e:"Let me get back to you on that.", h:"אבדוק ואחזור אליך על זה.", c:"work"},
      {e:"I'll come to that in a minute.", h:"אגיע לזה עוד רגע.", c:"work"},
      {e:"Let's go back to the first slide.", h:"בואו נחזור לשקף הראשון.", c:"work"},
      {e:"Thank you for listening.", h:"תודה שהקשבתם.", c:"learn"},
      {e:"If you look at the numbers, the trend is clear.", h:"אם מסתכלים על המספרים, המגמה ברורה.", c:"work"},
      {e:"What's important is the customer experience.", h:"מה שחשוב הוא חוויית הלקוח.", c:"work"},
      {e:"Finally, I'd like to thank the team.", h:"ולבסוף, אני רוצה להודות לצוות.", c:"work"},
      {e:"Here we can see the plan for next year.", h:"כאן אפשר לראות את התוכנית לשנה הבאה.", c:"work"},
      {e:"So, what does this mean for us?", h:"אז מה זה אומר לגבינו?", c:"work"},
      {e:"I'll keep it short, about ten minutes.", h:"אני אהיה קצר, בערך עשר דקות.", c:"work"},
      {e:"Let me show you how the app works.", h:"תנו לי להראות לכם איך האפליקציה עובדת.", c:"tech"},
      {e:"Before we start, can everyone see the screen?", h:"לפני שנתחיל, כולם רואים את המסך?", c:"tech"},
      {e:"On the left, you can see the old design.", h:"משמאל אפשר לראות את העיצוב הישן.", c:"tech"},
      {e:"Let's take a short break.", h:"בואו ניקח הפסקה קצרה.", c:"learn"},
      {e:"To conclude, I'd like to share three ideas.", h:"לסיום, אני רוצה לשתף שלושה רעיונות.", c:"learn"},
      {e:"I'd like to start with a short story.", h:"אני רוצה להתחיל בסיפור קצר.", c:"feel"},
      {e:"Our main goal this year is to grow in Europe.", h:"המטרה העיקרית שלנו השנה היא לגדול באירופה.", c:"travel"},
      {e:"Feel free to interrupt me with questions.", h:"אתם מוזמנים לעצור אותי עם שאלות.", c:"friends"}
    ]
  },
  {
    id: "data",
    name: "לתאר נתונים: rose by 20%",
    tag: "Sales rose by 20%. / a sharp increase in… / remained stable",
    goal: "לתאר מספרים, מגמות וגרפים: עלה, ירד, נשאר יציב, בכמה, עד כמה ובאיזו מהירות.",
    train: [["Sales","subj","מה"],["rose","v2","עלו"],["by 20%","rest","בכמה"],["last year","time","מתי"]],
    hint: ["עלה: rose / increased / went up. ירד: fell / decreased / dropped / went down","בכמה? by (rose by 20%). עד איזה מספר? to (rose to 500)","כמה מהר? sharply / dramatically (הרבה), steadily (בהתמדה), slightly (מעט)","בלי שינוי: remained stable / stayed the same. שיא: peaked at…"],
    dis: ["with","of","until","on"],
    chunks: [
      {e:"… went up by …", h:"… עלה ב…"},
      {e:"… fell to …", h:"… ירד ל…"},
      {e:"a sharp increase in …", h:"עלייה חדה ב…"},
      {e:"a slight drop in …", h:"ירידה קלה ב…"},
      {e:"… remained stable.", h:"… נשאר יציב."},
      {e:"… peaked at …", h:"… הגיע לשיא של …"},
      {e:"compared to last year", h:"בהשוואה לשנה שעברה"},
      {e:"almost doubled", h:"כמעט הוכפל"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "כמעט בכל מצגת בעבודה יש גרף. כדי לתאר אותו צריך לומר שלושה דברים: לאן הקו הולך, בכמה הוא השתנה, וכמה מהר.","למשל: Sales rose sharply by ten percent in March (המכירות עלו בחדות בעשרה אחוזים במרץ). rose אומר לאן, sharply אומר כמה מהר, ו־by ten percent אומר בכמה. מי שיודע לבנות את המשפט הזה יכול לתאר כמעט כל גרף."
      ]},
      {h:"הפעלים", p:[
        "לעלות: rise, increase, go up, grow. בעבר: rose, increased, went up, grew. למשל: Sales went up (המכירות עלו). go up הוא הפשוט ביותר, ומתאים תמיד.",
        "לרדת: fall, decrease, drop, go down. בעבר: fell, decreased, dropped, went down. drop מתאר ירידה חדה ומהירה.",
        "כשאין שינוי: remain stable או stay the same (להישאר יציב, להישאר אותו דבר). level off הוא להתייצב אחרי עלייה או ירידה. peak at הוא להגיע לשיא: Sales peaked at 900 in June (המכירות הגיעו לשיא של 900 ביוני)."
      ]},
      {h:"by או to", p:[
        "by אומר בכמה זה השתנה: Sales rose by 20% (המכירות עלו ב־20 אחוז).",
        "to אומר לאיזה מספר הגענו: Sales rose to 500 (המכירות עלו ל־500).",
        "from ו־to ביחד נותנים התחלה וסוף: Sales rose from 400 to 500 (המכירות עלו מ־400 ל־500). במקרה הזה הן עלו by 100."
      ]},
      {h:"שמות: an increase in", p:[
        "אפשר לומר גם ״הייתה עלייה״ במקום ״עלה״: There was a sharp increase in sales (הייתה עלייה חדה במכירות). כך גם a rise in, a drop in, a decrease in.",
        "אחרי המילים האלה בא in, ולא of: an increase in sales. בעברית אומרים גם ״עלייה במכירות״ וגם ״העלייה של המכירות״, ובאנגלית רק in."
      ]},
      {h:"כמה מהר וכמה הרבה", p:[
        "אחרי פועל מוסיפים מילה שנגמרת ב־ly: Sales rose sharply (עלו בחדות), steadily (בהתמדה), gradually (בהדרגה), slightly (במעט).",
        "לפני שם אין ly: a sharp rise (עלייה חדה), a steady increase (עלייה מתמדת), a slight drop (ירידה קלה)."
      ]},
      {h:"השוואה", p:[
        "להשוות בין מספרים: compared to last year (לעומת השנה שעברה), twice as many (פי שניים), half as much (חצי מזה), almost doubled (כמעט הוכפל), the highest in five years (הגבוה ביותר מזה חמש שנים)."
      ]},
      {h:"איזה זמן", p:[
        "על תקופה שנגמרה אומרים עבר פשוט: Sales rose in May (המכירות עלו במאי).",
        "על מגמה שנמשכת עד עכשיו אומרים have: Sales have increased since January (המכירות עולות מאז ינואר).",
        "על תחזית אומרים are expected to: Sales are expected to grow (המכירות צפויות לגדול). זה זהיר יותר מ־Sales will grow, שנשמע כמו הבטחה."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״עלה ב־20 אחוז״ יוצא rose in 20%, כי ״ב״ נראית כמו in. כשמדובר בגודל השינוי, ״ב״ הוא by: rose by 20%.",
        "״עשרים אחוזים״ ברבים, ולכן יוצא twenty percents. באנגלית percent אף פעם לא מקבלת s: twenty percent.",
        "rise ו־raise נשמעים דומה, אבל rise הוא לעלות לבד, ו־raise הוא להעלות משהו: Prices rose (המחירים עלו). They raised prices (הם העלו את המחירים)."
      ]}
    ],
    bridges: [
      {h:"המכירות עלו ב־20 אחוז", e:"Sales rose by 20%.", n:"by אומר בכמה השתנה: ההפרש. לא rose in 20%."},
      {h:"מספר המשתמשים ירד ל־500", e:"The number of users fell to 500.", n:"to אומר לאן הגיעו: המספר הסופי. The number of הוא יחיד, למרות users."},
      {h:"הייתה עלייה חדה במחירים", e:"There was a sharp increase in prices.", n:"sharp לפני increase, כי תיאור בא לפני שם. אחרי increase בא in, ואז מה עלה."},
      {h:"ההכנסות נשארו יציבות", e:"Revenue remained stable.", n:"remain הוא ״להישאר״. אחריו תיאור, stable, בלי be."},
      {h:"ההרשמות הגיעו לשיא במאי", e:"Registrations peaked in May.", n:"peak כפועל הוא ״להגיע לשיא״. מילה אחת במקום ארבע."},
      {h:"בהשוואה לשנה שעברה", e:"compared to last year", n:"compared to: הצורה השלישית, כמו ״בהשוואה ל…״. לפני last year אין in."}
    ],
    pairs: [
      {a:["Sales rose by 100.","המכירות עלו ב־100 (בכמה)."], b:["Sales rose to 100.","המכירות עלו ל־100 (עד)."], w:"הבדל של מילה אחת, ומספר אחר לגמרי. by 100: נוספו מאה. to 100: עכשיו יש מאה."},
      {a:["a sharp increase","עלייה חדה"], b:["a slight increase","עלייה קלה"], w:"sharp: הקו בגרף כמעט עומד, והעלייה גדולה ומהירה. slight: צריך להתקרב כדי לראות שהוא זז. שני התארים באים לפני increase או drop. כפועל אומרים rose sharply או rose slightly, עם ly."},
      {a:["Prices rose.","המחירים עלו. (בלי מושא)"], b:["They raised prices.","הם העלו את המחירים. (עם מושא)"], w:"rise לא מקבל אחריו דבר: המחיר עולה לבד. raise חייב דבר אחריו: מישהו מעלה את המחיר."},
      {a:["Sales increased in May.","המכירות עלו במאי."], b:["Sales have increased since May.","המכירות עולות מאז מאי."], w:"May נגמר, ולכן increased. since May אומר ״ממאי ועד היום״, ולכן have increased."}
    ],
    examples: [
      {e:"Sales rose by 20% last year.", h:"המכירות עלו ב־20 אחוז בשנה שעברה.", c:"work"},
      {e:"The number of users fell to 500.", h:"מספר המשתמשים ירד ל־500.", c:"tech"},
      {e:"There was a sharp increase in prices.", h:"הייתה עלייה חדה במחירים.", c:"daily"},
      {e:"Revenue remained stable.", h:"ההכנסות נשארו יציבות.", c:"work"},
      {e:"Registrations peaked in May.", h:"ההרשמות הגיעו לשיא במאי.", c:"learn"},
      {e:"Our costs went down slightly.", h:"העלויות שלנו ירדו מעט.", c:"work"},
      {e:"The number of visitors almost doubled.", h:"מספר המבקרים כמעט הוכפל.", c:"travel"},
      {e:"Compared to last year, we sold more.", h:"בהשוואה לשנה שעברה, מכרנו יותר.", c:"work"},
      {e:"Prices have increased since January.", h:"המחירים עולים מאז ינואר.", c:"daily"},
      {e:"There was a slight drop in sales in August.", h:"הייתה ירידה קלה במכירות באוגוסט.", c:"work"},
      {e:"Downloads grew steadily during the year.", h:"ההורדות גדלו בהתמדה במהלך השנה.", c:"tech"},
      {e:"The temperature dropped to zero last night.", h:"הטמפרטורה ירדה לאפס בלילה.", c:"daily"},
      {e:"Our team grew from five to twelve people.", h:"הצוות שלנו גדל מחמישה לשנים־עשר אנשים.", c:"work"},
      {e:"The graph shows a steady rise in users.", h:"הגרף מראה עלייה מתמדת במספר המשתמשים.", c:"tech"},
      {e:"Sales are expected to grow next year.", h:"המכירות צפויות לגדול בשנה הבאה.", c:"work"},
      {e:"The price of coffee went up by ten percent.", h:"מחיר הקפה עלה בעשרה אחוזים.", c:"food"},
      {e:"The number of students increased dramatically.", h:"מספר הסטודנטים עלה בצורה דרמטית.", c:"learn"},
      {e:"Traffic to the website fell sharply after the update.", h:"התנועה לאתר ירדה בחדות אחרי העדכון.", c:"tech"},
      {e:"Rent has gone up a lot in Tel Aviv.", h:"שכר הדירה עלה מאוד בתל אביב.", c:"home"},
      {e:"Our income stayed the same in the summer.", h:"ההכנסה שלנו נשארה זהה בקיץ.", c:"work"},
      {e:"The new feature doubled our sales.", h:"הפיצ׳ר החדש הכפיל את המכירות שלנו.", c:"tech"},
      {e:"Complaints decreased by half.", h:"התלונות ירדו בחצי.", c:"work"},
      {e:"Flight prices usually peak in August.", h:"מחירי הטיסות בדרך כלל מגיעים לשיא באוגוסט.", c:"travel"},
      {e:"Most of our users are between 25 and 40.", h:"רוב המשתמשים שלנו בין 25 ל־40.", c:"tech"},
      {e:"We had twice as many visitors as last month.", h:"היו לנו פי שניים מבקרים לעומת החודש שעבר.", c:"fun"},
      {e:"The number of tourists dropped during the winter.", h:"מספר התיירים ירד בחורף.", c:"travel"},
      {e:"Energy costs have risen significantly.", h:"עלויות האנרגיה עלו באופן משמעותי.", c:"home"},
      {e:"The chart shows a big difference between the two groups.", h:"הגרף מראה הבדל גדול בין שתי הקבוצות.", c:"learn"},
      {e:"Profits reached a record high this quarter.", h:"הרווחים הגיעו לשיא של כל הזמנים ברבעון הזה.", c:"work"},
      {e:"My screen time went down by an hour a day.", h:"זמן המסך שלי ירד בשעה ביום.", c:"feel"},
      {e:"Orders fell slightly in December.", h:"ההזמנות ירדו מעט בדצמבר.", c:"food"},
      {e:"About a third of our clients are in Europe.", h:"בערך שליש מהלקוחות שלנו באירופה.", c:"work"}
    ]
  }
  ],
  traps: [
    {t:"sig", h:"היום אדבר על הפרויקט החדש.", w:"Today I'm going to talk the new project.", o:["Today I'm going to talk about the new project.","Today I'm going to talk the new project.","Today I talk about the new project."],
     y:"פתיחה טבעית: Today I'm going to talk about… (תוכנית). talk צריך about לפני הנושא, ולכן talk the new project שגוי. (יש גם speak on, רשמי מאוד.) I talk about בהווה פשוט נשמע כמו הרגל (אני מדבר על זה תמיד)."},
    {t:"sig", h:"נעבור לתקציב.", w:"Let's pass to the budget.", o:["Let's move on to the budget.","Let's pass to the budget.","We move the budget."],
     y:"המעבר הקבוע במצגות: move on to (ממשיכים הלאה ל…). pass to הוא תרגום של ״לעבור ל…״, ולא קיים במשמעות הזאת. (שומעים גם Let's move to, בלי on.) We move the budget אומר שמזיזים את התקציב."},
    {t:"sig", h:"כפי שאפשר לראות בשקף…", w:"Like you see in the slide…", o:["As you can see on this slide…","Like you see in the slide…","How you can see the slide…"],
     y:"״כפי ש…״ לפני פועל הוא As: As you can see. like בא לפני שם (like a train), ו־how הוא ״איך״. שניהם תרגומים של ״כמו״, ולכן קל לטעות. ועל שקף אומרים on, כמו על דף או על מסך, ולא in."},
    {t:"sig", h:"אבדוק ואחזור אליך (על שאלה).", w:"I will check and return you.", o:["Let me get back to you on that.","I will check and return you.","I come back to you."],
     y:"הביטוי המקצועי: Let me get back to you on that. return you פירושו ״להחזיר אותך״, ולא ״לחזור אליך״. I come back to you בהווה לא מבטיח המשך."},
    {t:"sig", h:"לסיכום, אנחנו צריכים יותר זמן.", w:"In summary of all, we need more time.", o:["To sum up, we need more time.","In summary of all, we need more time.","For summary, we need more time."],
     y:"פתיחת סיכום: To sum up, או In summary (בלי of all). For summary שגוי. מילת הסיכום מסמנת לקהל שהמצגת מסתיימת, ולכן כדאי להגיד אותה בבירור."},
    {t:"sig", h:"יש שאלות?", w:"There are questions?", o:["Are there any questions?","There are questions?","Have you questions?"],
     y:"השאלה הקבועה: Are there any questions? (are קופץ, ו־any בשאלה). There are questions? הוא משפט רגיל עם סימן שאלה. Have you questions? ישן מאוד; היום אומרים Do you have any questions?"},
    {t:"data", h:"המכירות עלו ב־20 אחוז.", w:"Sales rose in 20%.", o:["Sales rose by 20%.","Sales rose in 20%.","Sales rised by 20%."],
     y:"גודל השינוי: by: rose by 20%. in אחרי rose מתאים לזמן (rose in May), לא לגודל. העבר של rise הוא rose (חריג), ו־rised לא קיים."},
    {t:"data", h:"הייתה עלייה חדה במכירות.", w:"There was a sharp increase of sales.", o:["There was a sharp increase in sales.","There was a sharp increase of sales.","There was a sharply increase in sales."],
     y:"אחרי השם increase (וגם rise, drop, decrease) בא in: an increase in sales. of כאן נשמע מתורגם. לפני שם אומרים sharp, בלי ly. sharply מתאר פועל (rose sharply)."},
    {t:"data", h:"הם העלו את המחירים.", w:"They rose the prices.", o:["They raised the prices.","They rose the prices.","They rised the prices."],
     y:"raise (raised) = להעלות משהו, ותמיד אומרים מה: They raised prices. rise (rose) = לעלות לבד: Prices rose. rised לא קיים. כדי לזכור: מחירים עולים לבד (rise), ומישהו מעלה אותם (raise)."},
    {t:"data", h:"המכירות ירדו מעט.", w:"Sales fell slight.", o:["Sales fell slightly.","Sales fell slight.","Sales felled slightly."],
     y:"אחרי פועל בא תיאור עם ly: fell slightly. slight, בלי ly,\u200F בא לפני שם (a slight drop). העבר של fall הוא fell, ו־felled הוא פועל אחר (לכרות עצים)."},
    {t:"data", h:"המחירים עולים מאז ינואר.", w:"Prices increase since January.", o:["Prices have increased since January.","Prices increase since January.","Prices are increased since January."],
     y:"מגמה שהתחילה בעבר ונמשכת עד עכשיו, עם since: have + צורה שלישית: have increased. הווה פשוט עם since שגוי. are increased הוא סביל, ולא מתאים כאן. כדי לזכור: since מותח חוט מהעבר ועד עכשיו, ורק have יכול להחזיק את שני הקצוות."},
    {t:"data", h:"מספר המשתמשים ירד ל־500.", w:"The number of users went down until 500.", o:["The number of users fell to 500.","The number of users went down until 500.","The number of user fell to 500."],
     y:"המספר בסוף: to: fell to 500. until מתאר זמן, לא מספר. the number of + רבים: users, עם s. בעברית ״עד״ משמש גם לזמן וגם למספר, ובאנגלית לא."}
  ],
  choose: [
    {t:"sig", s:"Today I'm going to ___ about our new project.", o:["talk","speak on","say"], y:"התשובה: talk. ״לדבר על״ הוא talk about. speak on about מחבר שתי מילות יחס (אפשר speak about, רשמי יותר). say צריך אחריו את הדברים עצמם (say hello), ולכן say about לא מתאים."},
    {t:"sig", s:"Let's move ___ to the budget.", o:["on","in","up"], y:"התשובה: on. move on to הוא ״לעבור הלאה ל…״. move in הוא ״להיכנס לגור״, ו־move up הוא ״לעלות, להתקדם״. המילה הקטנה משנה את כל המשמעות."},
    {t:"sig", s:"As you can see ___ this slide, sales went up.", o:["on","in","at"], y:"התשובה: on. המידע נמצא ״על״ השקף, כמו על דף או על מסך. in היה אומר ״בתוך״, ו־at מצביע על מקום או שעה."},
    {t:"sig", s:"That ___ me to my next point.", o:["brings","arrives","gives"], y:"התשובה: brings. That brings me to = ״וזה מביא אותי ל…״. arrives הוא ״מגיע״, ואף אחד לא ״מגיע אותי״. gives הוא ״נותן״, ולא יוצר את הביטוי. שים לב ל־s, כי That הוא אחד."},
    {t:"sig", s:"Let me get ___ to you on that.", o:["back","return","again"], y:"התשובה: back. get back to you הוא ״לחזור אליך עם תשובה״. return כבר אומר ״לחזור״ ולא מתחבר ל־get. get again הוא ״לקבל שוב״, משמעות אחרת."},
    {t:"sig", s:"To ___ up, we need more time.", o:["sum","summary","some"], y:"התשובה: sum. To sum up = לסיכום. אחרי To צריך פועל, ו־summary הוא שם של דבר (In summary). some נשמע בדיוק כמו sum, אבל פירושו ״כמה, קצת״."},
    {t:"sig", s:"Are there ___ questions?", o:["any","some of","a"], y:"התשובה: any. שואלים בלי לדעת אם יש שאלות, ולכן any. some of צריך אחריו קבוצה מסוימת (some of the questions). a מתאים רק לאחת, ו־questions ברבים."},
    {t:"data", s:"Sales rose ___ 20% last year.", o:["by","in","with"], y:"התשובה: by. גודל השינוי: by. in מתאים לזמן או למקום, ו־with לא מתאים. by = בכמה, to = עד איזה מספר."},
    {t:"data", s:"There was a sharp increase ___ prices.", o:["in","of","on"], y:"התשובה: in. ״עלייה במחירים״ הוא an increase in prices. כאן ה־ב׳ בעברית דווקא עוזרת. of מתאים לפני המספר (an increase of 20%), ו־on לא בא אחרי increase."},
    {t:"data", s:"The number of users fell ___ 500.", o:["to","until","by until"], y:"התשובה: to. המספר שבו נגמר השינוי: to. until מתאר זמן. by = בכמה, to = עד איזה מספר. על גרף שנגמר מדברים בעבר פשוט."},
    {t:"data", s:"Revenue ___ stable.", o:["remained","remain","was remain"], y:"התשובה: remained. remained stable = ״נשארו יציבות״, בעבר. remain בלי ed הוא הווה, ועם Revenue, שהוא אחד, היה צריך s. was remain מחבר שני פעלים, וזה לא אפשרי."},
    {t:"data", s:"Our costs went down ___.", o:["slightly","slight","slighter"], y:"התשובה: slightly. המילה מתארת איך ירדו (went down), כלומר מתארת פועל, ולכן צריך ly. slight מתאר דבר (a slight drop). slighter הוא ״קל יותר״, השוואה."},
    {t:"data", s:"They ___ the price last month.", o:["raised","rose","risen"], y:"התשובה: raised. יש כאן מישהו שמעלה (They) ודבר שעולה (the price), ולכן raise. rose ו־risen שייכים ל־rise, שבא בלי דבר אחריו: The price rose."},
    {t:"data", s:"Prices have ___ since January.", o:["increased","increase","increasing"], y:"התשובה: increased. since January אומר ״מינואר ועד היום״, ולכן have ואחריו הצורה השלישית. increase היא צורת המילון, ו־increasing היה צריך been לפניו: have been increasing."}
  ],
  meaning: [
    {t:"sig", e:"Let's move on to the budget.", o:["בואו נעבור לתקציב","בואו נזיז את התקציב","בואו נוותר על התקציב"], y:"move on to הוא ״לעבור לנושא הבא״. ״להזיז את התקציב״ הוא move the budget, בלי on to. ״לוותר עליו״ הוא skip the budget, או drop it."},
    {t:"sig", e:"Let me get back to you on that.", o:["אבדוק ואחזור אליך על זה","תחזור אליי","בוא נחזור אחורה"], y:"get back to you הוא ״אחזור אליך עם תשובה״: אני לא יודע כרגע, ואבדוק. ״תחזור אליי״ הוא Get back to me. ״בוא נחזור אחורה״ הוא Let's go back."},
    {t:"sig", e:"That brings me to my next point.", o:["וזה מביא אותי לנקודה הבאה","תביא לי את הנקודה הבאה","הנקודה הזאת חשובה"], y:"That מצביע על מה שאמרתי עכשיו, וזה ״מביא אותי״ לנקודה הבאה. כך מחברים שני חלקים במצגת. ״תביא לי״ הוא Bring me, פקודה. ״הנקודה הזאת חשובה״ הוא This point is important."},
    {t:"sig", e:"To sum up, …", o:["לסיכום, …","לחבר את הכול","בהתחלה, …"], y:"To sum up הוא ״לסיכום״, ומסמן שהסוף קרוב. sum up הוא גם ״לחבר״ מספרים, אבל בתחילת משפט, עם פסיק אחריו, זה תמיד ״לסיכום״. ״בהתחלה״ הוא At first, או To begin with."},
    {t:"data", e:"Sales rose by 20%.", o:["המכירות עלו ב־20 אחוז","המכירות עלו ל־20 אחוז","המכירות ירדו ב־20 אחוז"], y:"by: גודל השינוי. ״עלו ל־20 אחוז״ הוא rose to 20%, ו״ירדו״ הוא fell. by = בכמה, to = עד איזה מספר."},
    {t:"data", e:"Revenue remained stable.", o:["ההכנסות נשארו יציבות","ההכנסות עלו","ההכנסות קרסו"], y:"remained stable הוא ״נשארו יציבות״: הקו בגרף כמעט ישר. ״עלו״ הוא rose, ו״קרסו״ הוא collapsed, או fell sharply."},
    {t:"data", e:"Registrations peaked in May.", o:["ההרשמות הגיעו לשיא במאי","ההרשמות התחילו במאי","ההרשמות נעצרו במאי"], y:"peak כפועל הוא ״להגיע לשיא״: במאי היה המספר הגבוה ביותר. ״התחילו״ הוא started, ו״נעצרו״ הוא stopped. אחרי שיא בדרך כלל באה ירידה, אבל המשפט עצמו לא אומר אותה."},
    {t:"data", e:"The number of visitors almost doubled.", o:["מספר המבקרים כמעט הוכפל","מספר המבקרים ירד בחצי","יש שני מבקרים"], y:"double הוא ״להכפיל״, ו־almost הוא ״כמעט״: כמעט פי שניים. ״ירד בחצי״ הוא fell by half, ההפך. ״יש שני מבקרים״ הוא There are two visitors: double לא אומר ״שניים״, אלא ״פי שניים״."}
  ],
  scene: {
    who: "Linda · the practice run",
    intro: "מחר אתה מציג את הפרויקט להנהלה. לינדה, המנהלת שלך, עושה איתך חזרה ומבקשת לשמוע משפטים מהמצגת. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: Today I'm going to talk about…, As you can see…, rose by…, remained stable, Let's move on to…, Let me get back to you on that, ו־To sum up.",
    q: [
      {e:"Okay, start. How do you open?", h:"פתח: היום תדבר על אפליקציית הלמידה החדשה.", m:"Good morning. Today I'm going to talk about our new learning app."},
      {e:"Good. What's on the first slide?", h:"תאר: כפי שאפשר לראות, מספר המשתמשים עלה ב־30 אחוז.", m:"As you can see, the number of users rose by 30%."},
      {e:"Nice. And the costs?", h:"אמור שהעלויות נשארו יציבות.", m:"Our costs remained stable."},
      {e:"How do you get to the next part?", h:"עבור לתוכנית לשנה הבאה.", m:"Let's move on to our plan for next year."},
      {e:"And if someone asks a question you can't answer?", h:"אמור שתבדוק ותחזור אליהם.", m:"That's a good question. Let me get back to you on that."},
      {e:"Great. How do you finish?", h:"סכם במשפט אחד, ושאל אם יש שאלות.", m:"To sum up, the app is growing fast. Are there any questions?"}
    ]
  }
});
