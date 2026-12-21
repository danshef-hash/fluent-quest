/* World 3, unit 3: "I used to…". used to + base verb for past habits and states; be used to / get used to + noun or -ing. */
window.UNITS.push({
  id: "u3c", world: 3, order: 4,
  chapter: "עולם 3 · יום ראשון בעבודה",
  title: "פעם הייתי…",
  story: "הפסקת קפה עם דן, קולגה מהצוות. הוא שואל מה עשית לפני העבודה הזאת, מה השתנה מאז, ואיך אתה מתרגל למקום החדש. בסוף היחידה תספר על מה שהיה פעם ועל מה שאתה רגיל אליו, בלי להתבלבל בין used to לבין be used to.",
  goals: [
    "לספר על הרגל או מצב שהיה ונגמר: I used to live in Haifa.",
    "לשאול ולהגיד ״פעם לא״: Did you use to…? I didn't use to like coffee.",
    "להגיד ״פעם היה פה…״: There used to be a cinema here.",
    "להגיד שאתה רגיל למשהו: I'm used to working late.",
    "להגיד שאתה מתרגל: I'm getting used to the new job. You'll get used to it."
  ],
  coach: "World 3 (B1), unit 'I used to…': used to + base verb for past habits and states that are over (I used to live in Haifa), questions and negatives with did + use to (Did you use to…? I didn't use to…), There used to be…, the contrast with past simple for single events, counted times and exact periods (I went there three times; I lived there for five years), would for repeated past actions (not states), not … anymore for the present; be used to + noun or -ing (I'm used to working late: it is familiar), get used to (process: I'm getting used to it; You'll get used to it; It took me a month to get used to it), negatives and questions with be. Typical Hebrew-speaker errors: 'I was used to live', 'Did you used to', 'I was play football' for a past habit, used to with counted times, 'I use to get up at six' for a present habit, 'I'm used to work late', 'I used to the heat', 'I'm using to', 'You will used to it', 'He doesn't used to speaking'.",
  ctx: window.FQ_CTX,
  mission: "u3",
  tools: [
  {
    id: "usd",
    name: "פעם: used to",
    tag: "I used to… / Did you use to…? / I didn't use to…",
    goal: "לספר על הרגלים ומצבים שהיו פעם, ונגמרו.",
    time: "pasthabit",
    train: [["I","subj","מי"],["used to","have","פעם"],["live","v","פועל בבסיס"],["in Haifa","rest","השאר"]],
    hint: ["הרגל או מצב בעבר שכבר לא קיים? used to + פועל בבסיס","שאלה ושלילה: did, ו־use בלי d (Did you use to…? I didn't use to…)","אירוע אחד, זמן מסוים, או ספירת פעמים? עבר פשוט, לא used to","הרגל של היום? הווה פשוט (I usually…). used to רק לעבר"],
    dis: ["use","was","usually","did"],
    chunks: [
      {e:"I used to …", h:"פעם הייתי …"},
      {e:"Did you use to …?", h:"פעם היית …?"},
      {e:"I didn't use to …", h:"פעם לא הייתי …"},
      {e:"There used to be …", h:"פעם היה פה …"},
      {e:"… but now I …", h:"… אבל עכשיו אני …"},
      {e:"When I was a kid, I used to …", h:"כשהייתי ילד, הייתי …"},
      {e:"I don't … anymore.", h:"אני כבר לא …"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "used to פירושו ״פעם הייתי…״: הרגל או מצב שהיה ונגמר. I used to play football הוא ״פעם הייתי משחק כדורגל״, והיום כבר לא. She used to live in London הוא ״פעם היא גרה בלונדון״.",
        "לא צריך להוסיף ״והיום כבר לא״. השומע מבין את זה לבד, כי זה חלק מהמשמעות של used to."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + used to + פועל בבסיס",
        "§Did + מי + use to + פועל בבסיס?",
        "§מי + didn't use to + פועל בבסיס",
        "הצורה זהה לכולם: I used to, she used to, they used to. אין s עם he ו־she, כי זה כבר עבר.",
        "בשאלה ובשלילה נכנס did, והוא לוקח את סימן העבר. לכן ה־d נעלמת וכותבים use: Did you use to smoke? I didn't use to like coffee."
      ]},
      {h:"used to או עבר פשוט?", p:[
        "עבר פשוט מתאים כשנותנים פרט מדויק: אירוע אחד (I went to Paris in 2019), כמה זמן זה נמשך (I lived in Haifa for five years), או כמה פעמים זה קרה (I went there three times).",
        "used to מתאים כשמספרים על הרגל או מצב באופן כללי, בלי לספור ובלי תאריך: I used to go there a lot (הייתי הולך לשם הרבה).",
        "לכן I used to go there three times שגוי: ״שלוש פעמים״ הוא מספר, לא הרגל. כשסופרים, אומרים I went there three times."
      ]},
      {h:"הגייה", p:[
        "used to נשמע ״יוּסטוּ״, במילה אחת. ה־s נשמעת ״ס״, וה־d כמעט נעלמת. כשהפועל use הוא ״להשתמש״, למשל I used a pen, ה־s נשמעת ״ז״: ״יוּזד״.",
        "use to, בלי d, נשמע בדיוק אותו דבר. ההבדל ביניהם קיים רק בכתיבה."
      ]},
      {h:"There used to be", p:[
        "״פעם היה פה…״ הוא There used to be. זה ״יש״ (there is) שעבר לעבר: There used to be a cinema here (פעם היה פה קולנוע). There used to be a bakery on the corner (פעם הייתה מאפייה בפינה).",
        "אפשר גם לשאול: Did there use to be a school here? שומעים את זה פחות. רוב האנשים ישאלו Was there a school here before?"
      ]},
      {h:"would להרגל בעבר", p:[
        "כשמספרים על הילדות שומעים גם would: When I was a kid, we would go to the beach every Saturday (כשהייתי ילד, היינו הולכים לים כל שבת). כאן would הוא ״היינו…״, בלי קשר לדמיון.",
        "would מתאים רק לפעולות שחזרו (הלכנו, שיחקנו), ולא למצבים (גרתי, אהבתי). לכן כדי לומר ״פעם גרתי בחיפה״ אומרים I used to live in Haifa, ולא I would live in Haifa. used to מתאים לשניהם, ולכן הוא הבחירה הבטוחה."
      ]},
      {h:"ועכשיו?", p:[
        "״אני כבר לא…״ הוא not … anymore, ו־anymore בא בסוף: I don't smoke anymore (אני כבר לא מעשן).",
        "אפשר לחבר את שני הצדדים עם but now: I used to smoke, but now I run every morning (פעם עישנתי, ועכשיו אני רץ כל בוקר)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״פעם הייתי משחק״ בנוי בעברית מ״הייתי״ ומפועל, ולכן הראש מתרגם I was play, או I was playing. הראשון שגוי. השני נכון, אבל אומר דבר אחר: ״הייתי באמצע לשחק״, ברגע מסוים.",
        "״אני רגיל ל…״ נראה כמעט אותו דבר: I'm used to. ההבדל הוא am לפני used. זה משפט אחר לגמרי, והוא הכלי הבא ביחידה."
      ]}
    ],
    bridges: [
      {h:"פעם גרתי בחיפה", e:"I used to live in Haifa.", n:"used to אומר שני דברים יחד: זה היה ככה, והיום כבר לא. אחריו הפועל כמו במילון: live."},
      {h:"פעם עישנת?", e:"Did you use to smoke?", n:"did כבר מסמן עבר, ולכן ה־d נעלמת מ־used: Did you use to."},
      {h:"פעם לא אהבתי קפה", e:"I didn't use to like coffee.", n:"גם אחרי didn't אין d: use to. המשפט רומז שהיום אתה כן אוהב קפה."},
      {h:"פעם היה פה בית קולנוע", e:"There used to be a cinema here.", n:"״פעם היה פה״ הוא There used to be, והמבנה לא משתנה. היום בית הקולנוע כבר לא קיים."},
      {h:"פעם הוא היה ביישן", e:"He used to be shy.", n:"used to מתאים גם למה שמישהו היה, ולא רק למה שעשה. אחריו be: used to be shy."},
      {h:"כשהייתי ילד, שיחקתי כדורגל כל יום", e:"When I was a kid, I used to play football every day.", n:"דבר שחזר הרבה פעמים בתקופה שנגמרה. אפשר לומר גם I played, אבל used to מדגיש שזה היה הרגל."}
    ],
    pairs: [
      {a:["I used to live in Haifa.","פעם גרתי בחיפה (היום לא)."], b:["I lived in Haifa for five years.","גרתי בחיפה חמש שנים."], w:"used to לא מקבל מספר או תאריך. ברגע שאומרים כמה זמן (for five years), עוברים לעבר פשוט: I lived."},
      {a:["I used to smoke.","פעם עישנתי."], b:["I usually smoke after lunch.","אני בדרך כלל מעשן אחרי הצהריים (היום)."], w:"used to עובד רק על העבר. על הרגל של היום אומרים usually, ולא I use to."},
      {a:["Did you use to play?","פעם שיחקת?"], b:["Did you play yesterday?","שיחקת אתמול?"], w:"Did you use to שואל על הרגל שהיה פעם. Did you play yesterday שואל על פעם אחת."},
      {a:["I didn't use to like it.","פעם לא אהבתי את זה (היום כן)."], b:["I don't like it anymore.","אני כבר לא אוהב את זה."], w:"ההפך זה מזה. I didn't use to like it: פעם לא אהבתי, והיום כן. I don't like it anymore: פעם אהבתי, והיום כבר לא. שים לב שאחרי didn't כותבים use בלי d, כי did כבר אומר שזה עבר."}
    ],
    examples: [
      {e:"I used to live in Haifa.", h:"פעם גרתי בחיפה.", c:"home"},
      {e:"She used to work as a teacher.", h:"פעם היא עבדה כמורה.", c:"work"},
      {e:"We used to go to the beach every Saturday.", h:"פעם הלכנו לים כל שבת.", c:"fun"},
      {e:"Did you use to play an instrument?", h:"פעם ניגנת על כלי נגינה?", c:"fun"},
      {e:"I didn't use to like coffee.", h:"פעם לא אהבתי קפה.", c:"food"},
      {e:"There used to be a cinema here.", h:"פעם היה פה בית קולנוע.", c:"daily"},
      {e:"He used to be very shy.", h:"פעם הוא היה מאוד ביישן.", c:"feel"},
      {e:"My parents used to have a small shop.", h:"להורים שלי הייתה פעם חנות קטנה.", c:"home"},
      {e:"I used to smoke, but I stopped.", h:"פעם עישנתי, אבל הפסקתי.", c:"feel"},
      {e:"Computers used to be much bigger.", h:"פעם מחשבים היו הרבה יותר גדולים.", c:"tech"},
      {e:"We used to write letters.", h:"פעם כתבנו מכתבים.", c:"tech"},
      {e:"Did they use to live near you?", h:"פעם הם גרו לידך?", c:"friends"},
      {e:"I used to hate math at school.", h:"פעם שנאתי מתמטיקה בבית הספר.", c:"learn"},
      {e:"She used to call me every day.", h:"פעם היא התקשרה אליי כל יום.", c:"friends"},
      {e:"This street used to be really quiet.", h:"פעם הרחוב הזה היה ממש שקט.", c:"daily"},
      {e:"I used to eat a lot of junk food.", h:"פעם אכלתי הרבה ג׳אנק פוד.", c:"food"},
      {e:"People used to pay with cash.", h:"פעם אנשים שילמו במזומן.", c:"daily"},
      {e:"He used to travel a lot for work.", h:"פעם הוא נסע הרבה בשביל העבודה.", c:"travel"},
      {e:"We didn't use to have a car.", h:"פעם לא היה לנו רכב.", c:"travel"},
      {e:"I used to be afraid of dogs.", h:"פעם פחדתי מכלבים.", c:"feel"},
      {e:"What did you use to do on weekends?", h:"מה היית עושה פעם בסופי שבוע?", c:"fun"},
      {e:"My grandfather used to tell us stories.", h:"סבא שלי היה מספר לנו סיפורים.", c:"home"},
      {e:"I used to work on weekends, but not anymore.", h:"פעם עבדתי בסופי שבוע, אבל כבר לא.", c:"work"},
      {e:"Phones didn't use to have cameras.", h:"פעם לטלפונים לא היו מצלמות.", c:"tech"},
      {e:"She used to be my boss.", h:"פעם היא הייתה הבוסית שלי.", c:"work"},
      {e:"We used to play football after school.", h:"פעם שיחקנו כדורגל אחרי בית הספר.", c:"friends"},
      {e:"There used to be a bakery on the corner.", h:"פעם הייתה מאפייה בפינה.", c:"food"},
      {e:"I used to speak French, but I forgot it.", h:"פעם דיברתי צרפתית, אבל שכחתי.", c:"learn"},
      {e:"Did you use to wear glasses?", h:"פעם הרכבת משקפיים?", c:"feel"},
      {e:"Flights used to be cheaper.", h:"פעם טיסות היו זולות יותר.", c:"travel"},
      {e:"I used to study at night.", h:"פעם למדתי בלילה.", c:"learn"},
      {e:"Kids used to play outside more.", h:"פעם ילדים שיחקו יותר בחוץ.", c:"home"}
    ]
  },
  {
    id: "beus",
    name: "רגיל ל…: be used to, get used to",
    tag: "I'm used to… / I'm getting used to… / You'll get used to it.",
    goal: "להגיד שמשהו כבר מוכר ונוח לך, או שאתה מתרגל אליו.",
    train: [["I'm","be","אני + am"],["used to","rest","רגיל ל…"],["working","ing","פועל + ing"],["late","rest","השאר"]],
    hint: ["רגיל ל… (מצב עכשיו)? be used to + שם, או פועל עם ing","מתרגל (תהליך)? get used to: I'm getting used to it","אחרי be used to אין בסיס: used to working, לא used to work","פעם הייתי (עבר שנגמר)? used to + בסיס, בלי be"],
    dis: ["work","use","was","get"],
    chunks: [
      {e:"I'm used to …", h:"אני רגיל ל…"},
      {e:"I'm not used to …", h:"אני לא רגיל ל…"},
      {e:"I'm getting used to …", h:"אני מתרגל ל…"},
      {e:"You'll get used to it.", h:"תתרגל."},
      {e:"I got used to …", h:"התרגלתי ל…"},
      {e:"It takes time to get used to …", h:"לוקח זמן להתרגל ל…"},
      {e:"Are you used to … yet?", h:"כבר התרגלת ל…?"}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "be used to פירושו ״להיות רגיל ל…״: הדבר כבר מוכר לי, והוא לא מפריע. I'm used to the heat הוא ״אני רגיל לחום״.",
        "get used to פירושו ״להתרגל ל…״: עוד לא רגילים, אבל זה בדרך. You'll get used to it הוא ״אתה תתרגל לזה״."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + am / is / are + used to + שם",
        "§מי + am / is / are + used to + verb-ing",
        "§מי + get / got / am getting + used to + …",
        "שלוש השורות נבדלות רק במה שבא אחרי used to: דבר (the noise), פעולה עם ing (working late), או התהליך עצמו עם get."
      ]},
      {h:"למה ing", p:[
        "במשפט הזה to הוא ״ל…״, כמו ב״רגיל לרעש״: I'm used to the noise. אחרי ״ל…״ כזה בא שם של דבר. אם רוצים פועל, מוסיפים לו ing, וכך הוא הופך למעין שם: ״רגיל לעבודה עד מאוחר״, I'm used to working late.",
        "לכן I'm used to work late שגוי. זה to אחר מזה של I want to work, שאחריו בא הפועל כמו במילון."
      ]},
      {h:"שלוש צורות, שלוש משמעויות", p:[
        "I used to work late: בלי am, ואחריו work. ״פעם עבדתי עד מאוחר״, והיום כבר לא.",
        "I'm used to working late: עם am, ואחריו working. ״אני רגיל לעבוד עד מאוחר״, וזה לא קשה לי.",
        "I'm getting used to working late: עם am getting. ״אני מתרגל לעבוד עד מאוחר״. עוד לא לגמרי, אבל זה הולך ומשתפר."
      ]},
      {h:"בכל הזמנים", p:[
        "הזמן משתנה רק ב־be או ב־get, ו־used to נשאר קבוע. I was used to it (הייתי רגיל לזה). I got used to it (התרגלתי לזה). I'll get used to it (אתרגל לזה).",
        "״לקח לי חודש להתרגל״ הוא It took me a month to get used to it. ״כבר התרגלתי״ הוא I've got used to it, ובאמריקה אומרים I've gotten used to it."
      ]},
      {h:"שלילה ושאלה", p:[
        "שאלה ושלילה נבנות כמו בכל משפט עם am, is או are: בשאלה הם קופצים קדימה (Are you used to the weather?), ובשלילה not בא אחריהם (She isn't used to it).",
        "get הוא פועל רגיל, ולכן בשאלה צריך did: Did you get used to the food? ״אני לא מצליח להתרגל״ הוא I can't get used to it."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "״רגיל״ בעברית מתאים לשני דברים. ״אני רגיל לקום בשש״, במובן שזה לא קשה לי, הוא I'm used to getting up at six. אם רק רוצים לספר מה קורה בדרך כלל, אומרים I usually get up at six.",
        "הטעות השנייה היא לשכוח את am: I used to the heat. בלי am השומע שומע ״פעם הייתי…״, ומחכה לפועל שלא מגיע. אומרים I'm used to the heat."
      ]}
    ],
    bridges: [
      {h:"אני רגיל לחום", e:"I'm used to the heat.", n:"used כאן הוא תיאור, ״רגיל״, ולכן לפניו am. אחריו to ודבר: the heat."},
      {h:"אני לא רגיל לקום מוקדם", e:"I'm not used to getting up early.", n:"אחרי used to של ״רגיל״ הפועל מקבל ing: getting up. ה־to הזה הוא ״ל…״, כמו לפני שם."},
      {h:"אני מתרגל לעבודה החדשה", e:"I'm getting used to the new job.", n:"״מתרגל״ הוא תהליך, ולכן getting במקום be. עוד לא רגיל, אבל בדרך."},
      {h:"תתרגל", e:"You'll get used to it.", n:"משפט עידוד קבוע: You'll get used to it. it הוא הדבר שמתרגלים אליו."},
      {h:"לקח לי חודש להתרגל", e:"It took me a month to get used to it.", n:"״לקח לי חודש״ מתחיל ב־It: It took me a month. אחריו to ופועל."},
      {h:"כבר התרגלת לגור פה?", e:"Are you used to living here yet?", n:"Are עובר קדימה, כי used הוא תיאור. אחרי to בא living עם ing, ו־yet בסוף."}
    ],
    pairs: [
      {a:["I used to work late.","פעם עבדתי עד מאוחר (היום לא)."], b:["I'm used to working late.","אני רגיל לעבוד עד מאוחר."], w:"ההבדל הוא am אחד. בלי am: פעם עשיתי את זה, והיום לא. עם am: אני עושה את זה, וזה כבר לא קשה לי. שים לב גם ל־work ו־working."},
      {a:["I'm used to it.","אני רגיל לזה."], b:["I'm getting used to it.","אני מתרגל לזה."], w:"I'm used to it: ההרגלה נגמרה, הכול בסדר. I'm getting used to it: עוד באמצע."},
      {a:["I got used to it.","התרגלתי."], b:["I'll get used to it.","אתרגל."], w:"get משתנה לפי הזמן: got לעבר, will get לעתיד. used to נשאר תמיד אותו דבר."},
      {a:["I'm not used to the cold.","אני לא רגיל לקור."], b:["I can't get used to the cold.","אני לא מצליח להתרגל לקור."], w:"not used to: עוד לא רגיל, אולי יבוא. can't get used to: ניסיתי, וזה פשוט לא קורה."}
    ],
    examples: [
      {e:"I'm used to the heat.", h:"אני רגיל לחום.", c:"daily"},
      {e:"I'm not used to getting up so early.", h:"אני לא רגיל לקום כל כך מוקדם.", c:"daily"},
      {e:"I'm getting used to the new job.", h:"אני מתרגל לעבודה החדשה.", c:"work"},
      {e:"You'll get used to it.", h:"תתרגל.", c:"feel"},
      {e:"She's used to working late.", h:"היא רגילה לעבוד עד מאוחר.", c:"work"},
      {e:"It took me a month to get used to it.", h:"לקח לי חודש להתרגל לזה.", c:"feel"},
      {e:"Are you used to living here yet?", h:"כבר התרגלת לגור פה?", c:"home"},
      {e:"We're used to the noise.", h:"אנחנו רגילים לרעש.", c:"home"},
      {e:"I can't get used to the cold.", h:"אני לא מצליח להתרגל לקור.", c:"travel"},
      {e:"He's not used to speaking in public.", h:"הוא לא רגיל לדבר מול קהל.", c:"learn"},
      {e:"I got used to the new keyboard quickly.", h:"התרגלתי מהר למקלדת החדשה.", c:"tech"},
      {e:"The kids are used to sleeping early.", h:"הילדים רגילים ללכת לישון מוקדם.", c:"home"},
      {e:"Are you used to driving on the left?", h:"אתה רגיל לנהוג בצד שמאל?", c:"travel"},
      {e:"I'm used to spicy food.", h:"אני רגיל לאוכל חריף.", c:"food"},
      {e:"It's hard to get used to a new city.", h:"קשה להתרגל לעיר חדשה.", c:"travel"},
      {e:"I'm slowly getting used to the new system.", h:"אני לאט לאט מתרגל למערכת החדשה.", c:"tech"},
      {e:"She isn't used to working from home.", h:"היא לא רגילה לעבוד מהבית.", c:"work"},
      {e:"I'm used to being alone.", h:"אני רגיל להיות לבד.", c:"feel"},
      {e:"You'll soon get used to the accent.", h:"תתרגל מהר למבטא.", c:"learn"},
      {e:"We got used to the small apartment.", h:"התרגלנו לדירה הקטנה.", c:"home"},
      {e:"I'm not used to this kind of weather.", h:"אני לא רגיל למזג אוויר כזה.", c:"daily"},
      {e:"Did you get used to your new phone?", h:"התרגלת לטלפון החדש?", c:"tech"},
      {e:"I'm used to hearing English every day.", h:"אני רגיל לשמוע אנגלית כל יום.", c:"learn"},
      {e:"My dog isn't used to cats.", h:"הכלב שלי לא רגיל לחתולים.", c:"home"},
      {e:"They're used to working with clients.", h:"הם רגילים לעבוד עם לקוחות.", c:"work"},
      {e:"I'm still getting used to the time difference.", h:"אני עדיין מתרגל להפרש השעות.", c:"travel"},
      {e:"He's used to eating dinner late.", h:"הוא רגיל לאכול ארוחת ערב מאוחר.", c:"food"},
      {e:"I'm not used to people being so direct.", h:"אני לא רגיל לכך שאנשים ישירים כל כך.", c:"friends"},
      {e:"Getting used to a new team takes time.", h:"להתרגל לצוות חדש לוקח זמן.", c:"work"},
      {e:"I'm used to it by now.", h:"כבר התרגלתי לזה.", c:"daily"},
      {e:"She's getting used to her new glasses.", h:"היא מתרגלת למשקפיים החדשים שלה.", c:"feel"},
      {e:"We're not used to so much rain.", h:"אנחנו לא רגילים לכל כך הרבה גשם.", c:"daily"}
    ]
  }
  ],
  traps: [
    {t:"usd", h:"פעם גרתי בחיפה.", w:"I was used to live in Haifa.", o:["I used to live in Haifa.","I was used to live in Haifa.","I use to live in Haifa."],
     y:"״פעם גרתי״: used to + בסיס, בלי was: I used to live. was used to פירושו ״הייתי רגיל ל…״, משמעות אחרת לגמרי. use to בלי d נכתב רק אחרי did (Did you use to…?)."},
    {t:"usd", h:"פעם עישנת?", w:"Did you used to smoke?", o:["Did you use to smoke?","Did you used to smoke?","Used you to smoke?"],
     y:"בשאלה did כבר לוקח את העבר, ולכן use בלי d: Did you use to smoke? (זה נשמע בדיוק אותו דבר). Used you to…? הוא מבנה ישן מאוד, וכמעט לא שומעים אותו היום."},
    {t:"usd", h:"פעם שיחקתי כדורגל.", w:"I was play football.", o:["I used to play football.","I was play football.","I was used to play football."],
     y:"בעברית ״פעם הייתי משחק״ בנוי עם ״הייתי״, ולכן מתפתים ל־I was play. באנגלית הרגל בעבר הוא used to + בסיס. I was playing פירושו ״הייתי באמצע לשחק״ ברגע מסוים, ו־was used to פירושו ״הייתי רגיל ל…״."},
    {t:"usd", h:"הלכתי לשם שלוש פעמים.", w:"I used to go there three times.", o:["I went there three times.","I used to go there three times.","I was going there three times."],
     y:"כשסופרים פעמים, זה עבר פשוט: I went there three times. used to מתאר הרגל כללי, בלי ספירה (I used to go there a lot). I was going מתאר רגע באמצע פעולה, לא ספירה."},
    {t:"usd", h:"פעם לא אהבתי ירקות.", w:"I didn't used to like vegetables.", o:["I didn't use to like vegetables.","I didn't used to like vegetables.","I used to not liked vegetables."],
     y:"בשלילה didn't כבר לוקח את העבר, ולכן use בלי d: I didn't use to like. אחרי used to (או use to) הפועל בבסיס (like), ולכן liked שגוי."},
    {t:"usd", h:"אני בדרך כלל קם בשש.", w:"I used to get up at six.", o:["I usually get up at six.","I used to get up at six.","I use to get up at six."],
     y:"הרגל של היום: הווה פשוט עם usually: I usually get up at six. used to רק לעבר שנגמר, ולכן I used to get up at six אומר שהיום כבר לא. I use to בהווה לא קיים במשמעות הזאת."},
    {t:"beus", h:"אני רגיל לעבוד עד מאוחר.", w:"I'm used to work late.", o:["I'm used to working late.","I'm used to work late.","I used to working late."],
     y:"אחרי be used to בא שם, או פועל עם ing: I'm used to working late. to כאן היא מילת יחס, כמו ״ל…״ לפני שם, ולא חלק מהפועל. I used to working מחבר שני מבנים: בלי am זה ״פעם״. I'm used to work late שגוי, כי עם am הפועל חייב ing."},
    {t:"beus", h:"אני רגיל לחום.", w:"I used to the heat.", o:["I'm used to the heat.","I used to the heat.","I use to the heat."],
     y:"״רגיל ל…״ צריך be: I'm used to the heat. בלי am,\u200F used to פירושו ״פעם הייתי…״, ואז חסר פועל. use to לבד לא קיים במשמעות הזאת. לכן I used to the heat נשמע כמו ״פעם הייתי החום״."},
    {t:"beus", h:"אני מתרגל לעבודה החדשה.", w:"I'm using to the new job.", o:["I'm getting used to the new job.","I'm using to the new job.","I'm used to getting the new job."],
     y:"״מתרגל״ הוא get used to, וכאן בתהליך: I'm getting used to the new job. using to לא קיים. האפשרות השלישית אומרת ״אני רגיל לקבל את העבודה״, משמעות אחרת. כלומר getting חייב לבוא לפני used to, ולא אחריו."},
    {t:"beus", h:"תתרגל.", w:"You will used to it.", o:["You'll get used to it.","You will used to it.","You'll use to it."],
     y:"בעתיד: will get used to: You'll get used to it. used בלי get אחרי will שגוי, ו־use to לא אומר ״להתרגל״. get היא המילה שעושה את התהליך."},
    {t:"beus", h:"לקח לי זמן להתרגל לזה.", w:"It took me time to use to it.", o:["It took me time to get used to it.","It took me time to use to it.","It took me time to be used it."],
     y:"״להתרגל״ הוא to get used to: It took me time to get used to it. use to לבד אומר משהו אחר, ו־be used it חסר את to (be used to it). get used to הוא ביטוי אחד, ואי אפשר לוותר על אף חלק בו."},
    {t:"beus", h:"הוא לא רגיל לדבר מול קהל.", w:"He doesn't used to speaking in public.", o:["He's not used to speaking in public.","He doesn't used to speaking in public.","He didn't use to speak in public."],
     y:"״לא רגיל ל…״ בנוי עם be: He's not used to speaking. doesn't used to שגוי: used כאן הוא תיאור אחרי be, לא פועל. האפשרות השלישית נכונה דקדוקית, אבל אומרת ״פעם הוא לא דיבר מול קהל״, משמעות אחרת. לכן תמיד כדאי לחפש את is או am: הם שמסמנים ״רגיל״."}
  ],
  choose: [
    {t:"usd", s:"I ___ to live in Haifa.", o:["used","was used","use"], y:"התשובה: used. ״פעם גרתי״: used to + בסיס. was used to פירושו ״הייתי רגיל ל…״, ו־use to בלי did שגוי."},
    {t:"usd", s:"Did you ___ to play the guitar?", o:["use","used","using"], y:"התשובה: use. אחרי did, בלי d: Did you use to…? did כבר לוקח את העבר, ולכן used היה עבר כפול. גם using לא מתאים, כי אחרי did הפועל תמיד כמו במילון."},
    {t:"usd", s:"She used to ___ in a bank.", o:["work","working","worked"], y:"התשובה: work. אחרי used to של ״פעם״ הפועל כמו במילון, ולכן working ו־worked שגויים. העבר כבר נמצא ב־used. She used to work = פעם היא עבדה."},
    {t:"usd", s:"There ___ to be a cinema here.", o:["used","use","did"], y:"התשובה: used. ״פעם היה פה…״: There used to be. use בלי d בא רק אחרי did (Did there use to be…?), ו־did לא בא לפני to."},
    {t:"usd", s:"I ___ there three times last year.", o:["went","used to go","was used to go"], y:"התשובה: went. סופרים פעמים, ולכן עבר פשוט. used to מתאים להרגל כללי בלי ספירה, ו־was used to go שגוי."},
    {t:"usd", s:"I didn't ___ to like coffee.", o:["use","used","using"], y:"התשובה: use. אחרי didn't, בלי d: I didn't use to like coffee. didn't כבר אומר ״עבר״. ההגייה של use to ו־used to זהה. גם using לא מתאים: אחרי didn't הפועל תמיד כמו במילון."},
    {t:"usd", s:"He used to smoke, but he doesn't ___.", o:["anymore","already","still"], y:"התשובה: anymore. ״כבר לא״: not … anymore, בסוף המשפט. already לא בא בשלילה, ו־doesn't still הפוך: still בא לפני doesn't."},
    {t:"beus", s:"I'm used to ___ late.", o:["working","work","worked"], y:"התשובה: working. כשיש am, is או are לפני used to, המשמעות היא ״רגיל ל…״, והפועל שאחריו מקבל ing. work ו־worked לא מתאימים, כי ה־to כאן הוא ״ל…״ כמו לפני שם, ולא ה־to של הפועל."},
    {t:"beus", s:"I'm ___ used to the new job.", o:["getting","get","got"], y:"התשובה: getting. ״מתרגל״ עכשיו, בתהליך: be + getting used to. I'm get ו־I'm got שגויים: אחרי am בא פועל עם ing."},
    {t:"beus", s:"Don't worry, you'll ___ used to it.", o:["get","use","got"], y:"התשובה: get. ״תתרגל״: will get used to it. use to לא אומר ״להתרגל״, ו־will got שגוי, כי אחרי will בא בסיס."},
    {t:"beus", s:"She ___ used to working from home.", o:["isn't","doesn't","didn't"], y:"התשובה: isn't. ״לא רגילה ל…״ בנוי עם be: She isn't used to working. doesn't ו־didn't לא באים עם used to + ing."},
    {t:"beus", s:"Are you used to ___ here yet?", o:["living","live","lived"], y:"התשובה: living. אחרי used to של ״רגיל ל…״ בא פועל עם ing. live בבסיס מתאים רק ל־used to של ״פעם״, בלי be. lived לא מתאים, כי אחרי to אף פעם לא בא פועל בעבר."},
    {t:"beus", s:"It took me a month to get used ___ it.", o:["to","with","for"], y:"התשובה: to. get used to: ה־to קבוע בביטוי. with ו־for לא מתאימים, גם אם בעברית ״להתרגל ל…״ נשמע כאילו אפשר כל מילת יחס."},
    {t:"beus", s:"I ___ used to the heat now.", o:["am","use","was"], y:"התשובה: am. ״אני רגיל עכשיו״: am used to. use לבד לא בונה את המשמעות הזאת, ו־was לא מתאים ל־now."}
  ],
  meaning: [
    {t:"usd", e:"I used to play football.", o:["פעם שיחקתי כדורגל (היום לא)","אני רגיל לשחק כדורגל","אני משחק כדורגל בדרך כלל"], y:"used to + בסיס: הרגל בעבר, שנגמר. ״רגיל לשחק״ הוא I'm used to playing, ו״בדרך כלל״ הוא I usually play."},
    {t:"usd", e:"There used to be a park here.", o:["פעם היה פה פארק","יש פה פארק עכשיו","ישתמשו פה בפארק"], y:"There used to be: פעם היה, והיום כבר לא. ״יש פה פארק עכשיו״ הוא There's a park here. המילה used כאן לא קשורה ל״להשתמש״."},
    {t:"usd", e:"I didn't use to like coffee.", o:["פעם לא אהבתי קפה (היום כן)","אני לא אוהב קפה","לא השתמשתי בקפה"], y:"didn't use to: פעם לא, ומשתמע שהיום כן. ״לא אוהב היום״ הוא I don't like coffee. בשאלה: Did you use to like coffee? ״לא השתמשתי בקפה״ הוא I didn't use coffee, בלי to."},
    {t:"usd", e:"Did you use to live here?", o:["פעם גרת פה?","אתה רגיל לגור פה?","גרת פה אתמול?"], y:"Did you use to…: שאלה על משהו שהיה פעם. ״רגיל לגור פה?״ הוא Are you used to living here?, ו״אתמול״ הוא Did you live here yesterday?"},
    {t:"beus", e:"I'm used to working late.", o:["אני רגיל לעבוד עד מאוחר","פעם עבדתי עד מאוחר","עבדתי עד מאוחר אתמול"], y:"be used to + ing: רגיל, זה לא קשה לי. ״פעם עבדתי״ הוא I used to work late, בלי be ועם בסיס."},
    {t:"beus", e:"You'll get used to it.", o:["תתרגל לזה","תשתמש בזה","היית רגיל לזה"], y:"get used to: להתרגל, תהליך. ״תשתמש בזה״ הוא You'll use it, ו״היית רגיל״ הוא You were used to it."},
    {t:"beus", e:"I'm getting used to the new office.", o:["אני מתרגל למשרד החדש","אני רגיל למשרד החדש מזמן","אני משתמש במשרד החדש"], y:"be getting used to: מתרגל עכשיו, עוד לא לגמרי. ״רגיל מזמן״ הוא I've been used to it for a long time. ״אני משתמש במשרד החדש״ הוא I'm using the new office, בלי used ובלי to."},
    {t:"beus", e:"She isn't used to the cold.", o:["היא לא רגילה לקור","פעם היא לא אהבה קור","היא לא משתמשת בקור"], y:"isn't used to: לא רגילה, זה עדיין קשה לה. ״פעם לא אהבה״ הוא She didn't use to like the cold. ״היא לא משתמשת״ היה She doesn't use."}
  ],
  scene: {
    who: "Dan · the coffee break",
    intro: "דן, קולגה מהצוות, שואל אותך בהפסקת הקפה מה עשית לפני העבודה הזאת, ואיך אתה מתרגל. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: used to + בסיס ל״פעם״, not … anymore ל״כבר לא״, be used to + ing ל״רגיל ל…״, ו־getting used to ל״מתרגל״.",
    q: [
      {e:"So, what did you use to do before this job?", h:"ספר מה עשית פעם.", m:"I used to be a teacher."},
      {e:"Really? Did you use to work with kids?", h:"ענה, והוסף מה לימדת.", m:"Yes, I did. I used to teach math."},
      {e:"Is it hard to work in an office now?", h:"אמור שאתה עוד מתרגל.", m:"A little. I'm still getting used to it."},
      {e:"Are you used to sitting at a computer all day?", h:"אמור שאתה לא רגיל.", m:"Not really. I'm not used to sitting all day."},
      {e:"Do you still teach sometimes?", h:"אמור שכבר לא, אבל פעם לימדת גם בערב.", m:"No, not anymore. But I used to teach in the evenings too."},
      {e:"Well, you'll get used to it soon!", h:"הסכם, ואמור שלנסיעה כבר התרגלת.", m:"I hope so. At least I'm used to the commute now."}
    ]
  }
});
