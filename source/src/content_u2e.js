/* World 2, unit 5: how much? some / any / no and something, anyone…; much / many / a lot of / a few / a little / too / enough. */
window.UNITS.push({
  id: "u2e", world: 2, order: 7,
  chapter: "עולם 2 · התמקמות",
  title: "כמה?",
  story: "אתה ותום, השותף לדירה, מתכננים מסיבה קטנה ביום שישי. צריך לבדוק מה יש במקרר, מה אין בכלל, כמה אנשים באים, וכמה מכל דבר לקנות. בסוף היחידה תגיד ״קצת״, ״הרבה״, ״יותר מדי״ ו״מספיק״ בלי להתלבט בין much לבין many.",
  goals: [
    "להגיד ״יש קצת״ ו״אין בכלל״: There's some milk. There's no sugar.",
    "לשאול אם יש: Do you have any questions? Is there any milk?",
    "להגיד משהו, מישהו, כלום ואף אחד: something, anyone, nothing, nobody",
    "לשאול כמה ולענות: How many people? How much time? A lot. A few.",
    "להגיד ״יותר מדי״ ו״מספיק״: too expensive, too many cars, big enough"
  ],
  coach: "World 2 (A2), unit 'How much?': countable vs uncountable nouns (advice, information, news, money, furniture, luggage are uncountable); some in positive sentences, offers and requests (Would you like some…? Can I have some…?), any in questions and negatives, no = not any with a positive verb, any in positive sentences meaning 'whichever'; something / anything / nothing, someone / anyone / nobody, somewhere / anywhere / nowhere; many with plural countables, much with uncountables (mostly in questions and negatives), a lot of in positive sentences, How many / How much (and How much is it? for price), a few / a little vs few / little, too + adjective, too much / too many + noun, enough + noun, adjective + enough. Typical Hebrew-speaker errors: double negatives ('I don't have no time', 'I didn't see nobody', 'Nobody doesn't know'), 'an advice', 'informations', 'much people', 'a lot people', 'How much people', 'too much expensive', 'enough big', 'a few French'.",
  ctx: window.FQ_CTX,
  mission: "w2",
  tools: [
  {
    id: "qty",
    name: "יש קצת? some, any, no",
    tag: "some / any / no / something, anyone, nothing",
    goal: "להגיד ״קצת״, ״כמה״, ״אין בכלל״, ״משהו״ ו״מישהו״, בחיוב, בשאלה ובשלילה.",
    train: [["There's","be","יש"],["some","adv","קצת"],["milk","rest","מה"],["in the fridge","rest","איפה"]],
    hint: ["משפט חיובי: some (I need some milk). שאלה או שלילה: any (Do you have any…? I don't have any…)","מציעים או מבקשים משהו? some גם בשאלה: Would you like some coffee?","אין בכלל: not … any, או no עם פועל חיובי (There's no milk). אף פעם לא שתי שלילות יחד","משהו, מישהו: something, someone בחיוב · anything, anyone בשאלה ובשלילה · nothing, nobody עם פועל חיובי"],
    dis: ["any","some","no","a"],
    chunks: [
      {e:"Do you have any …?", h:"יש לך …?", n:"ברבים לדברים שסופרים: any questions. בלי s לשאר: any time."},
      {e:"I don't have any …", h:"אין לי …", n:"any כאן הוא ״שום״, ולא חובה לתרגם אותו."},
      {e:"There's some … / There are some …", h:"יש קצת … / יש כמה …", n:"There's לדבר שלא סופרים (There's some milk), There are לרבים."},
      {e:"Would you like some …?", h:"תרצה …?", n:"כשמציעים משהו אומרים some גם בשאלה, כי מצפים לתשובה ״כן״: Would you like some tea?"},
      {e:"Can I have some …?", h:"אפשר לקבל …?", n:"כשמבקשים משהו אומרים some גם בשאלה, כי מקווים לתשובה ״כן״: Can I have some water?"},
      {e:"There's no …", h:"אין בכלל …", n:"no כבר עושה את השלילה, ולכן הפועל נשאר חיובי: There's no milk. לא There isn't no milk."},
      {e:"Is there anything …?", h:"יש משהו …?", n:"Is there anything I can do? הוא דרך יפה להציע עזרה."},
      {e:"Nothing. / Nobody.", h:"כלום. / אף אחד.", n:"תשובה קצרה לשאלה: Who called? Nobody."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "some פירושו ״קצת״ או ״כמה״, כשהכמות המדויקת לא חשובה או לא ידועה: I need some milk (קצת חלב). I have some questions (כמה שאלות).",
        "any אומר אותו דבר, אבל בשאלה ובשלילה: Do you have any questions? I don't have any money."
      ]},
      {h:"איך בונים את זה", p:[
        "§מי + פועל + some + מה (חיוב)",
        "§Do you have + any + מה?",
        "§מי + don't / doesn't + פועל + any + מה (שלילה)",
        "דברים שסופרים באים אחרי some ו־any ברבים, עם s: some apples, any friends.",
        "דברים שלא סופרים באים אחריהם בלי s: some water, any time, some help."
      ]},
      {h:"סופרים ולא סופרים", p:[
        "דברים שסופרים (countable): apple, friend, question, chair. אפשר a לפניהם, ויש להם רבים: a chair · two chairs.",
        "דברים שלא סופרים (uncountable): water, milk, money, time, bread, information, advice, furniture, luggage. אין להם a ואין להם s: some advice, ולא an advice. information, ולא informations.",
        "רוצים ״אחד״ מדבר שלא סופרים? a piece of advice, a glass of water, a cup of coffee.",
        "news נגמר ב־s, ובכל זאת הוא יחיד ולא נספר: The news is good."
      ]},
      {h:"בקשות והצעות: some גם בשאלה", p:[
        "כשמציעים או מבקשים, ומצפים לתשובה ״כן״, אומרים some גם בשאלה: Would you like some tea? Can I have some water? Could you give me some advice?",
        "any בהצעה נשמע קר. Would you like any tea? נשמע כמו ״במקרה אתה רוצה תה?״, כאילו אתה מקווה שיגידו לא."
      ]},
      {h:"no ו־not any: אין בכלל", p:[
        "There isn't any milk = There's no milk. שתיהן נכונות. no בא עם פועל חיובי, ו־any בא עם not.",
        "באנגלית אין שלילה כפולה: I don't have no time שגוי. אומרים I don't have any time, או I have no time.",
        "על ״כמה?״ אפשר לענות במילה אחת, None, כלומר ״אף אחד״ או ״כלום״: How many tickets are left? None (כמה כרטיסים נשארו? אף אחד)."
      ]},
      {h:"something, anyone, nothing", p:[
        "some, any, no מתחברים ל־thing (דבר), one או body (אדם), ו־where (מקום).",
        "בחיוב: something, someone, somewhere. בשאלה ובשלילה: anything, anyone, anywhere. עם פועל חיובי, במשמעות שלילית: nothing, nobody (no one), nowhere.",
        "I didn't see anyone = I saw nobody (לא ראיתי אף אחד). Nobody knows (אף אחד לא יודע): nobody מתנהג כמו he, ולכן knows עם s.",
        "אותו כלל עובד עם something: Do you want something to drink? (גם anything נכון, אבל something נשמע כמו הצעה שמצפה ל״כן״)."
      ]},
      {h:"any במשפט חיובי: ״כל … שהוא״", p:[
        "You can call me any time (בכל שעה שתרצה). Take any seat (שב איפה שתרצה). Anyone can learn this (כל אחד יכול).","בעברית זה ״כל״: בכל זמן, כל אחד, כל דבר. אבל every שונה מ־any: every day הוא כל הימים, אחד אחרי השני, ו־any day הוא יום אחד, לא משנה איזה. You can come any day: תבחר יום אחד שנוח לך."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית שלילה כפולה היא דבר רגיל: ״לא ראיתי אף אחד״, ״אין שום דבר״. לכן קל לשים שתי מילות שלילה במשפט אחד, ויוצא I didn't see nobody.",
        "״כמה״ בעברית משמשת גם לשאלה וגם למשפט רגיל: ״כמה חברים יש לך?״, ״באו כמה חברים״. באנגלית אלה שתי מילים שונות: How many friends do you have? מול Some friends came.",
        "בעברית ״יש לך שאלות?״ בלי מילה נוספת. באנגלית Do you have questions? נכון, אבל Do you have any questions? הרבה יותר נפוץ."
      ]}
    ],
    bridges: [
      {h:"יש חלב במקרר?", e:"Is there any milk in the fridge?", n:"שאלה, ובאמת לא יודעים אם יש. לכן any."},
      {h:"אין לי זמן", e:"I don't have any time.", n:"don't כבר אומר ״לא״, ולכן אחריו any ולא no. אפשר גם I have no time, בלי don't."},
      {h:"תרצה קפה?", e:"Would you like some coffee?", n:"מציעים ומקווים לשמוע ״כן״, ולכן some, למרות שזו שאלה."},
      {h:"אני צריך עצה", e:"I need some advice.", n:"״עצה״ באנגלית לא נספרת, כמו מים. לכן some advice, ולא an advice."},
      {h:"אין אף אחד בבית", e:"There's nobody at home.", n:"nobody כבר אומר ״אף אחד״, ולכן הפועל נשאר חיובי: There's, לא There isn't."},
      {h:"לא ראיתי כלום", e:"I didn't see anything.", n:"בעברית יש שתי שלילות (״לא״, ״כלום״). באנגלית רק אחת: didn't שולל, ו־anything משלים."}
    ],
    pairs: [
      {a:["I have some questions.","יש לי כמה שאלות."], b:["Do you have any questions?","יש לכם שאלות?"], w:"אותו רעיון, ״כמה״ או ״כל מיני״. some באה כשאתה מספר שיש לך, ו־any באה כשאתה שואל אם יש. גם בשלילה באה any: I don't have any questions. בעברית לרוב לא אומרים שום מילה, ובאנגלית המשפט נשמע חסר בלעדיה."},
      {same:1, a:["There isn't any milk.","אין חלב."], b:["There's no milk.","אין בכלל חלב."], w:"אותה משמעות: any עם not, ו־no עם פועל חיובי. no נשמע קצת יותר חזק."},
      {a:["Would you like some tea?","תרצה תה? (הצעה)"], b:["Do you have any tea?","יש לך תה? (באמת לא יודע)"], w:"הצעה: some, כי אתה מקווה שיגידו כן. שאלה אמיתית, למשל בחנות: any, כי אתה לא יודע אם יש."},
      {a:["some water","קצת מים"], b:["some apples","כמה תפוחים"], w:"water לא סופרים, ולכן בלי s. apples סופרים, ולכן עם s. המילה some לא משתנה."},
      {a:["I didn't see anyone.","לא ראיתי אף אחד."], b:["I saw nobody.","לא ראיתי אף אחד."], w:"משפט אחד, שלילה אחת. או שהיא בפועל (didn't), או שהיא במילה nobody. אף פעם לא בשניהם."}
    ],
    examples: [
      {e:"I need some milk.", h:"אני צריך קצת חלב.", c:"food"},
      {e:"Do you have any questions?", h:"יש לכם שאלות?", c:"learn"},
      {e:"I don't have any money on me.", h:"אין עליי כסף.", c:"daily"},
      {e:"There's some pasta in the fridge.", h:"יש קצת פסטה במקרר.", c:"food"},
      {e:"Are there any good restaurants near here?", h:"יש מסעדות טובות פה בסביבה?", c:"food"},
      {e:"Would you like some coffee?", h:"תרצה קפה?", c:"friends", n:"בשאלות בא לרוב any, אבל כשמציעים משהו אומרים some, כי מצפים לתשובה ״כן״."},
      {e:"Can I have some water, please?", h:"אפשר לקבל מים, בבקשה?", c:"food"},
      {e:"There's no sugar left.", h:"לא נשאר סוכר.", c:"food", n:"no פירושו ״אין שום״, והוא כבר עושה את השלילה. לכן There's, לא There isn't. left פירושו ״נשאר״."},
      {e:"I didn't buy anything.", h:"לא קניתי כלום.", c:"fun"},
      {e:"Is there anything I can do?", h:"יש משהו שאני יכול לעשות?", c:"feel"},
      {e:"Someone is at the door.", h:"מישהו בדלת.", c:"home"},
      {e:"Nobody knows the answer.", h:"אף אחד לא יודע את התשובה.", c:"learn", n:"nobody כבר שלילי, ולכן הפועל חיובי, בלי doesn't. מתייחסים אליו כמו ל־he: knows."},
      {e:"Did anyone call?", h:"מישהו התקשר?", c:"work"},
      {e:"I have some good news.", h:"יש לי חדשות טובות.", c:"feel", n:"news נגמרת ב־s אבל היא לא רבים, ולא סופרים אותה. לכן some news, ולא a news."},
      {e:"Can you give me some advice?", h:"אתה יכול לתת לי עצה?", c:"work", n:"advice (עצה) לא סופרים באנגלית, ולכן לא an advice ולא advices, אלא some advice."},
      {e:"We need some information about the flight.", h:"אנחנו צריכים מידע על הטיסה.", c:"travel"},
      {e:"I don't know anyone here.", h:"אני לא מכיר אף אחד פה.", c:"friends"},
      {e:"There aren't any seats left.", h:"לא נשארו מקומות.", c:"travel"},
      {e:"Let's go somewhere quiet.", h:"בוא נלך למקום שקט.", c:"friends"},
      {e:"I can't find my keys anywhere.", h:"אני לא מוצא את המפתחות שלי בשום מקום.", c:"home"},
      {e:"Nothing happened.", h:"שום דבר לא קרה.", c:"daily"},
      {e:"You can call me any time.", h:"אתה יכול להתקשר אליי מתי שתרצה.", c:"work", n:"any במשפט חיובי פירושו ״כל … שתרצה״: any time הוא ״בכל זמן שתרצה״."},
      {e:"I bought some apples and some bread.", h:"קניתי כמה תפוחים וקצת לחם.", c:"food"},
      {e:"Is there any problem with the app?", h:"יש בעיה כלשהי עם האפליקציה?", c:"tech"},
      {e:"I don't need any help, thanks.", h:"אני לא צריך עזרה, תודה.", c:"daily"},
      {e:"There's no internet in the room.", h:"אין אינטרנט בחדר.", c:"tech"},
      {e:"Do you want something to drink?", h:"אתה רוצה משהו לשתות?", c:"friends", n:"כשמציעים משהו אומרים לרוב something, כי מצפים לתשובה ״כן״. גם anything נכון כאן, רק פחות חם."},
      {e:"I have some free time this afternoon.", h:"יש לי קצת זמן פנוי היום אחר הצהריים.", c:"work"},
      {e:"We didn't have any problems.", h:"לא היו לנו בעיות.", c:"travel"},
      {e:"Someone left a bag here.", h:"מישהו השאיר פה תיק.", c:"travel"},
      {e:"There's something wrong with my phone.", h:"משהו לא בסדר עם הטלפון שלי.", c:"tech"},
      {e:"Do you have any plans for the weekend?", h:"יש לך תוכניות לסוף השבוע?", c:"fun"},
      /* richer words, the same grammar */
      {e:"We received very little feedback.", h:"קיבלנו מעט מאוד משוב.", c:"work", r:1},
      {e:"A few employees complained about the change.", h:"כמה עובדים התלוננו על השינוי.", c:"work", r:1},
      {e:"There isn't much evidence for that theory.", h:"אין הרבה ראיות לתיאוריה הזאת.", c:"learn", r:1},
      {e:"Too many meetings waste too much time.", h:"יותר מדי ישיבות מבזבזות יותר מדי זמן.", c:"work", r:1},
      {e:"How much influence does he have?", h:"כמה השפעה יש לו?", c:"work", r:1},
      {e:"Very few people read the terms and conditions.", h:"מעט מאוד אנשים קוראים את תנאי השימוש.", c:"tech", r:1},
      {e:"We need some advice from a professional.", h:"אנחנו צריכים קצת ייעוץ מאיש מקצוע.", c:"work", r:1, n:"advice לא סופרים, ולכן בלי an ובלי s: some advice."},
      {e:"How many applicants have the right skills?", h:"לכמה מועמדים יש הכישורים המתאימים?", c:"work", r:1},
      {e:"There's a lot of pressure on young parents.", h:"יש הרבה לחץ על הורים צעירים.", c:"home", r:1},
      {e:"He doesn't have much patience for bureaucracy.", h:"אין לו הרבה סבלנות לבירוקרטיה.", c:"daily", r:1},
      {e:"I have a few concerns about the contract.", h:"יש לי כמה חששות לגבי החוזה.", c:"work", r:1},
      {e:"She gave me a lot of useful information.", h:"היא נתנה לי הרבה מידע שימושי.", c:"learn", r:1, n:"information לא סופרים, ולכן אין s בסוף."}
    ]
  },
  {
    id: "mm",
    name: "כמה הרבה? much, many, a few",
    tag: "much / many / a lot of / a few / a little / too / enough",
    goal: "להגיד כמה: הרבה, מעט, יותר מדי ומספיק, עם דברים שסופרים ושלא סופרים.",
    train: [["We","subj","מי"],["don't have","do","שלילה"],["much","adv","הרבה"],["time","rest","מה"]],
    hint: ["סופרים (people, apples)? many, a few, How many. לא סופרים (time, money, water)? much, a little, How much","במשפט חיובי: a lot of לשני הסוגים (a lot of people, a lot of time). much ו־many בעיקר בשאלה ובשלילה","יותר מדי: too much או too many לפני שם, too לבד לפני תיאור (too expensive)","מספיק: enough לפני שם (enough money), ואחרי תיאור (big enough)"],
    dis: ["much","many","a","too"],
    chunks: [
      {e:"How much …?", h:"כמה …? (לא סופרים, או מחיר)", n:"time, money, water, ולכל שאלה על מחיר."},
      {e:"How many …?", h:"כמה …? (סופרים)", n:"אחריו תמיד רבים: How many kids? How many times?"},
      {e:"a lot of …", h:"הרבה …", n:"of הוא חלק מהביטוי, ואי אפשר להשמיט אותו לפני הדבר: a lot of work, a lot of people."},
      {e:"a few …", h:"כמה …, מעט (סופרים)", n:"a few הוא ״כמה״, מספר קטן. אחריו בא דבר שסופרים, ברבים: a few minutes."},
      {e:"a little …", h:"קצת … (לא סופרים)", n:"אחריו דבר שלא סופרים: a little time."},
      {e:"too much / too many", h:"יותר מדי", n:"much לדברים שלא סופרים (too much noise), many לרבים (too many cars)."},
      {e:"not enough …", h:"לא מספיק …", n:"בעברית ״לא מספיק זמן״, וגם באנגלית enough בא לפני הדבר: not enough time."},
      {e:"… enough", h:"מספיק … (אחרי תיאור)", n:"אחרי התיאור: good enough, old enough."}
    ],
    sections: [
      {h:"מה זה אומר", p:[
        "המילים האלה אומרות כמה: הרבה, מעט, יותר מדי, מספיק.",
        "כדי לבחור את המילה הנכונה שואלים שאלה אחת: אפשר לספור את זה?","סופרים תפוחים, ימים ואנשים: many apples, a few days. לא סופרים מים, זמן וכסף: much water, a little time. המבחן: אפשר לומר ״אחד, שניים, שלושה״ לפני המילה? אז סופרים. שלושה ימים כן, שלושה מים לא."
      ]},
      {h:"סופרים או לא סופרים", p:[
        "many לדברים שסופרים, תמיד ברבים: many people (הרבה אנשים), many friends (הרבה חברים). גם a few: a few minutes (כמה דקות). בשאלה: How many chairs? (כמה כיסאות?)",
        "much לדברים שלא סופרים, בלי s בסוף: much time (הרבה זמן), much money (הרבה כסף). גם a little: a little water (קצת מים). בשאלה: How much sugar? (כמה סוכר?)",
        "מחיר תמיד עם much: How much is it? או How much does it cost? אמנם סופרים שקלים, אבל המילה money עצמה לא נספרת."
      ]},
      {h:"איך בונים את זה", p:[
        "§How many + רבים + do you + פועל?",
        "§How much + דבר שלא סופרים + do you + פועל?",
        "§There are + a lot of + רבים",
        "§There isn't + much + דבר שלא סופרים","כמה שאלות ותשובות כאלה: How many kids do you have? (כמה ילדים יש לך?) How much time do we have? (כמה זמן יש לנו?) There are a lot of people here (יש פה הרבה אנשים). There isn't much milk (אין הרבה חלב). במשפט חיובי a lot of מתאים לשני הסוגים, ולכן הוא הבחירה הבטוחה."
      ]},
      {h:"a lot of בחיוב, much ו־many בשאלה ובשלילה", p:[
        "במשפט חיובי אומרים a lot of, לשני הסוגים: I have a lot of work. There are a lot of people. I have much work נשמע רשמי ומוזר בדיבור.",
        "בשאלה ובשלילה much ו־many טבעיים: Do you have much work? I don't have many friends here.",
        "many בחיוב קיים, בעיקר בתחילת משפט (Many people think…), אבל בדיבור a lot of נפוץ יותר.",
        "a lot לבד, בלי שם, בא בסוף המשפט: I like it a lot. Thanks a lot."
      ]},
      {h:"a few ו־a little", p:[
        "a few הוא ״כמה״, לדברים שסופרים: a few days (כמה ימים), a few friends (כמה חברים). זה לא הרבה, אבל יש.",
        "a little הוא ״קצת״, לדברים שלא סופרים: a little sugar (קצת סוכר), a little time (קצת זמן). גם כאן: מעט, אבל יש.",
        "בלי a המשמעות שלילית: few people came (באו מעט מדי, כמעט אף אחד). We have little time (כמעט אין לנו זמן)."
      ]},
      {h:"too ו־enough", p:[
        "״יותר מדי״ לפני דבר: too much למה שלא סופרים, too much sugar (יותר מדי סוכר). too many למה שסופרים, too many people (יותר מדי אנשים).",
        "לפני תיאור מספיק too: too expensive (יקר מדי), too late (מאוחר מדי), too hot (חם מדי). לא too much expensive.",
        "enough (״מספיק״) בא לפני דבר: enough time (מספיק זמן), enough chairs (מספיק כיסאות). אחרי תיאור הוא בא בסוף: big enough (מספיק גדול), old enough (מספיק מבוגר). לא enough big.",
        "בשלילה: It's not warm enough (לא מספיק חם). We don't have enough money (אין לנו מספיק כסף)."
      ]},
      {h:"very או too?", p:[
        "very expensive הוא ״יקר מאוד״. זה רק אומר כמה, ואולי נקנה בכל זאת.",
        "too expensive הוא ״יקר מדי״. יש כאן בעיה, ולכן לא נקנה.",
        "too בסוף משפט הוא מילה אחרת לגמרי, ״גם״: Me too (גם אני). I like it too (גם אני אוהב את זה)."
      ]},
      {h:"למה זה קשה לדוברי עברית", p:[
        "בעברית ״הרבה״ אחד לכל דבר, ולכן יוצא much people, ו־a lot people בלי of.",
        "בעברית יש ״כמה״ אחד לכל דבר, ולכן יוצא How much people. אנשים סופרים, ולכן How many people.",
        "״כמה״ בעברית משמשת גם להתפעלות: ״כמה יפה!״. באנגלית זה לא How much אלא How או so: How beautiful! It's so beautiful!"
      ]}
    ],
    bridges: [
      {h:"כמה אנשים באו?", e:"How many people came?", n:"אנשים סופרים: אחד, שניים, שלושה. לכן many."},
      {h:"כמה זה עולה?", e:"How much is it?", n:"שואלים על כסף, וכסף לא נספר. לכן much."},
      {h:"יש לי הרבה עבודה", e:"I have a lot of work.", n:"במשפט חיובי הכי טבעי a lot of. much work היה נשמע רשמי."},
      {h:"זה יקר מדי", e:"It's too expensive.", n:"״מדי״ הוא too, והוא בא לפני התיאור. too much לא מתאים לפני תיאור."},
      {h:"אין לנו מספיק זמן", e:"We don't have enough time.", n:"״מספיק זמן״: enough לפני הדבר, כמו בעברית. לפני תיאור הסדר מתהפך: big enough."},
      {h:"רק כמה דקות", e:"Just a few minutes.", n:"דקות סופרים, ולכן few. ה־a חשובה: few לבד היה ״כמעט אין״."}
    ],
    pairs: [
      {a:["How many apples?","כמה תפוחים?"], b:["How much sugar?","כמה סוכר?"], w:"נסה לשים מספר לפני המילה. three apples עובד, ולכן many. three sugars לא עובד, ולכן much."},
      {a:["a few friends","כמה חברים"], b:["a little time","קצת זמן"], w:"שתיהן אומרות ״קצת, אבל יש״. friends סופרים, ולכן few. time לא סופרים, ולכן little."},
      {a:["It's very expensive.","זה יקר מאוד."], b:["It's too expensive.","זה יקר מדי."], w:"very רק מספר כמה, ואולי בכל זאת תקנה. too אומר שזה עובר את הגבול, ולכן לא."},
      {a:["It's big enough.","זה מספיק גדול."], b:["We have enough chairs.","יש לנו מספיק כיסאות."], w:"המקום של enough משתנה. אחרי תיאור: big enough. לפני דבר: enough chairs."},
      {a:["A few people came.","באו כמה אנשים."], b:["Few people came.","באו מעט מדי אנשים."], w:"ה־a הקטנה הופכת את התחושה. A few people came: באו כמה, נחמד. Few people came: כמעט לא באו, חבל."}
    ],
    examples: [
      {e:"How many people are coming?", h:"כמה אנשים מגיעים?", c:"friends"},
      {e:"How much is this shirt?", h:"כמה עולה החולצה הזאת?", c:"fun"},
      {e:"I don't have much time today.", h:"אין לי הרבה זמן היום.", c:"work"},
      {e:"There are a lot of people here.", h:"יש פה הרבה אנשים.", c:"daily"},
      {e:"We have a lot of work this week.", h:"יש לנו הרבה עבודה השבוע.", c:"work"},
      {e:"I only need a few minutes.", h:"אני צריך רק כמה דקות.", c:"work"},
      {e:"Can I have a little more sugar?", h:"אפשר עוד קצת סוכר?", c:"food"},
      {e:"It's too expensive for us.", h:"זה יקר מדי בשבילנו.", c:"home"},
      {e:"There are too many cars in the city.", h:"יש יותר מדי מכוניות בעיר.", c:"travel"},
      {e:"I ate too much last night.", h:"אכלתי יותר מדי אתמול בלילה.", c:"food"},
      {e:"We don't have enough chairs.", h:"אין לנו מספיק כיסאות.", c:"home"},
      {e:"Is the room big enough?", h:"החדר מספיק גדול?", c:"travel"},
      {e:"How many languages do you speak?", h:"כמה שפות אתה מדבר?", c:"learn"},
      {e:"How much money do we need?", h:"כמה כסף אנחנו צריכים?", c:"travel"},
      {e:"I have a few friends in London.", h:"יש לי כמה חברים בלונדון.", c:"friends"},
      {e:"She doesn't eat much meat.", h:"היא לא אוכלת הרבה בשר.", c:"food"},
      {e:"Thanks a lot!", h:"תודה רבה!", c:"friends"},
      {e:"There isn't much milk left.", h:"לא נשאר הרבה חלב.", c:"food"},
      {e:"Many people work from home now.", h:"הרבה אנשים עובדים מהבית עכשיו.", c:"work", n:"many אפשרי גם במשפט חיובי, אבל הוא קצת רשמי. בשיחה רגילה יותר לומר a lot of people."},
      {e:"He's not old enough to drive.", h:"הוא לא מספיק גדול כדי לנהוג.", c:"home"},
      {e:"It's too late to call him.", h:"מאוחר מדי להתקשר אליו.", c:"daily"},
      {e:"I spend too much time on my phone.", h:"אני מבלה יותר מדי זמן בטלפון.", c:"tech"},
      {e:"Just a little, please.", h:"רק קצת, בבקשה.", c:"food"},
      {e:"How many times did you call?", h:"כמה פעמים התקשרת?", c:"work"},
      {e:"I don't have many friends here yet.", h:"עוד אין לי הרבה חברים פה.", c:"friends"},
      {e:"My phone doesn't have enough memory.", h:"אין לטלפון שלי מספיק זיכרון.", c:"tech"},
      {e:"Few people know about it.", h:"מעט מאוד אנשים יודעים על זה.", c:"learn", n:"few בלי a פירושו ״כמעט אף אחד״. עם a, כלומר a few people, הכוונה היא ״כמה אנשים״."},
      {e:"I speak a little French.", h:"אני מדבר קצת צרפתית.", c:"learn"},
      {e:"It was a lot of fun.", h:"היה ממש כיף.", c:"fun"},
      {e:"There are a few problems with the plan.", h:"יש כמה בעיות בתוכנית.", c:"work"},
      {e:"I don't have enough energy today.", h:"אין לי מספיק אנרגיה היום.", c:"feel"},
      {e:"It's not warm enough for the beach.", h:"לא מספיק חם בשביל ים.", c:"fun"},
      {e:"How much does the app cost?", h:"כמה עולה האפליקציה?", c:"tech"},
      /* richer words, the same grammar */
      {e:"We have too much work and not enough staff.", h:"יש לנו יותר מדי עבודה ולא מספיק עובדים.", c:"work", r:1},
      {e:"How many responsibilities does she have?", h:"כמה תחומי אחריות יש לה?", c:"work", r:1},
      {e:"There's too much information in this report.", h:"יש יותר מדי מידע בדוח הזה.", c:"work", r:1},
      {e:"How much experience do you have?", h:"כמה ניסיון יש לך?", c:"work", r:1},
      {e:"Too many choices confuse people.", h:"יותר מדי אפשרויות מבלבלות אנשים.", c:"feel", r:1},
      {e:"He puts too much pressure on his team.", h:"הוא מפעיל יותר מדי לחץ על הצוות שלו.", c:"work", r:1},
      {e:"How many countries does the company operate in?", h:"בכמה מדינות החברה פועלת?", c:"work", r:1},
      {e:"We don't have much influence on prices.", h:"אין לנו הרבה השפעה על המחירים.", c:"work", r:1},
      {e:"Not many teachers use this method.", h:"לא הרבה מורים משתמשים בשיטה הזאת.", c:"learn", r:1},
      {e:"How much storage does this plan include?", h:"כמה נפח אחסון התוכנית הזאת כוללת?", c:"tech", r:1},
      {e:"There are too many distractions at home.", h:"יש יותר מדי הסחות דעת בבית.", c:"home", r:1},
      {e:"How much damage did the storm cause?", h:"כמה נזק הסערה גרמה?", c:"travel", r:1}
    ]
  }
  ],
  traps: [
    {t:"qty", h:"אין לי זמן.", w:"I don't have no time.", o:["I don't have any time.","I don't have no time.","I don't have some time."],
     y:"באנגלית אין שלילה כפולה: don't כבר שולל, ולכן אחריו any: I don't have any time. אפשר גם I have no time (no עם פועל חיובי). בעברית ״אין לי שום זמן״ רגיל לגמרי, ולכן מתפתים ל־don't + no. some לא בא בשלילה."},
    {t:"qty", h:"תן לי עצה.", w:"Give me an advice.", o:["Give me some advice.","Give me an advice.","Give me some advices."],
     y:"advice (עצה) לא נספר באנגלית: אין לו a ואין לו רבים. אומרים some advice, או a piece of advice. בעברית ״עצה״ ו״עצות״ נספרות, ולכן מתפתים ל־an advice. אותו דבר עם information, furniture ו־luggage."},
    {t:"qty", h:"לא ראיתי אף אחד.", w:"I didn't see nobody.", o:["I didn't see anyone.","I didn't see nobody.","I didn't see someone."],
     y:"didn't כבר שולל, ולכן אחריו anyone: I didn't see anyone. nobody שלילי בעצמו, ובא עם פועל חיובי: I saw nobody. שתי שלילות יחד (didn't + nobody) נשמעות כמו אנגלית לא תקנית. someone בא במשפט חיובי."},
    {t:"qty", h:"תרצה קצת עוגה?", w:"Would you like many cake?", o:["Would you like some cake?","Would you like many cake?","Would you like a cake?"],
     y:"בהצעה ובבקשה מצפים לתשובה ״כן״, ולכן some גם בשאלה: Would you like some cake? many בא רק עם דברים שסופרים, ברבים, וכאן העוגה היא כמות. a cake היא עוגה שלמה, לא פרוסה."},
    {t:"qty", h:"אין חלב במקרר.", w:"There isn't no milk in the fridge.", o:["There's no milk in the fridge.","There isn't no milk in the fridge.","There's not milk in the fridge."],
     y:"שתי דרכים נכונות: There's no milk (no עם פועל חיובי) או There isn't any milk (not עם any). isn't + no היא שלילה כפולה. There's not milk לא טבעי: לפני שם בלי a באים no או not any."},
    {t:"qty", h:"אני צריך מידע על הטיסה.", w:"I need informations about the flight.", o:["I need some information about the flight.","I need informations about the flight.","I need an information about the flight."],
     y:"information לא נספר באנגלית: אין לו s ואין לו a. אומרים some information, או a piece of information. דוברי עברית רבים מוסיפים s בגלל ״נתונים״ ו״פרטים״, שהם ברבים. news הפוך: נגמר ב־s, ובכל זאת יחיד (The news is good)."},
    {t:"qty", h:"אף אחד לא יודע.", w:"Nobody doesn't know.", o:["Nobody knows.","Nobody doesn't know.","Nobody know."],
     y:"nobody כבר שלילי, ולכן הפועל חיובי: Nobody knows. ו־nobody מתנהג כמו he או she, ולכן know מקבל s. Nobody doesn't know היא שלילה כפולה, ובעצם אומרת ״כולם יודעים״."},
    {t:"mm", h:"יש פה הרבה אנשים.", w:"There are much people here.", o:["There are a lot of people here.","There are much people here.","There are a lot people here."],
     y:"people אפשר לספור (אנשים), ולכן much לא מתאים: much בא רק לדברים שלא סופרים (time, money). במשפט חיובי a lot of מתאים לשני הסוגים: a lot of people. בלי of (a lot people) זו טעות נפוצה מאוד של דוברי עברית."},
    {t:"mm", h:"כמה אנשים באו?", w:"How much people came?", o:["How many people came?","How much people came?","How many people did come?"],
     y:"people אפשר לספור, ולכן How many. How much בא לדברים שלא סופרים (How much time? How much money?) ולמחיר. כאן מילת השאלה היא מי שעשה, ולכן בלי did: How many people came? עם did זה נשמע כמו הדגשה מיוחדת."},
    {t:"mm", h:"זה יקר מדי.", w:"It's too much expensive.", o:["It's too expensive.","It's too much expensive.","It's very much expensive."],
     y:"לפני תיאור (expensive, late, big) בא too לבד: too expensive. too much בא לפני שם שלא סופרים (too much sugar), או לבד בסוף המשפט (I ate too much). בעברית ״יותר מדי יקר״, ולכן מתפתים להוסיף much."},
    {t:"mm", h:"החדר מספיק גדול.", w:"The room is enough big.", o:["The room is big enough.","The room is enough big.","The room is enough bigger."],
     y:"enough בא אחרי תיאור: big enough, old enough, warm enough. לפני שם הוא בא לפניו: enough time, enough chairs. בעברית ״מספיק גדול״, ולכן מתפתים לשים enough קודם. enough bigger מחבר השוואה, וזה לא קשור כאן."},
    {t:"mm", h:"אני מדבר קצת צרפתית.", w:"I speak a few French.", o:["I speak a little French.","I speak a few French.","I speak few French."],
     y:"שפה (French) לא סופרים, ולכן a little. a few בא לפני רבים שסופרים: a few words, a few friends. few בלי a (וגם little בלי a) פירושו ״כמעט אין״, ונותן למשפט טעם שלילי."},
    {t:"mm", h:"אין לי הרבה חברים פה.", w:"I don't have much friends here.", o:["I don't have many friends here.","I don't have much friends here.","I don't have a lot friends here."],
     y:"friends אפשר לספור (ברבים), ולכן many: I don't have many friends. much בא לדברים שלא סופרים (much time). a lot friends חסר of: a lot of friends (גם נכון כאן, אבל בלי of זו טעות)."}
  ],
  choose: [
    {t:"qty", s:"I don't have ___ money on me.", o:["any","some","no"], y:"התשובה: any. אחרי don't (שלילה) בא any. no עם don't היא שלילה כפולה, ו־some בא במשפט חיובי (I have some money)."},
    {t:"qty", s:"Would you like ___ tea?", o:["some","many","a few"], y:"התשובה: some. זו הצעה, ומצפים ל״כן״, ולכן some גם בשאלה. many ו־a few באים רק עם דברים שסופרים אחד־אחד, ותה לא סופרים. בבית קפה אפשר לשמוע גם a tea, כלומר ״כוס תה אחת״."},
    {t:"qty", s:"Is there ___ milk in the fridge?", o:["any","a","many"], y:"התשובה: any. שאלה פתוחה, באמת לא יודעים אם יש: any. milk לא נספר, ולכן a milk שגוי, ו־many מתאים רק לדברים שסופרים."},
    {t:"qty", s:"There's ___ sugar left.", o:["no","any","not"], y:"התשובה: no. There's (פועל חיובי) + no = אין בכלל. any בא אחרי not (There isn't any sugar), ו־There's not sugar לא טבעי."},
    {t:"qty", s:"I didn't see ___ at the office.", o:["anyone","nobody","someone"], y:"התשובה: anyone. didn't שולל, ולכן anyone. nobody עם didn't היא שלילה כפולה, ו־someone בא במשפט חיובי (I saw someone)."},
    {t:"qty", s:"Can you give me some ___?", o:["advice","advices","an advice"], y:"התשובה: advice. ״עצה״ באנגלית לא נספרת, ולכן אין לה רבים (advices) ואין לפניה an (an advice). עם some אומרים פשוט some advice. רוצה לומר ״עצה אחת״? a piece of advice. אותו דבר עם information."},
    {t:"qty", s:"___ knows the answer.", o:["Nobody","Anybody not","No"], y:"התשובה: Nobody. nobody כבר שלילי, ואחריו פועל חיובי עם s (knows). Anybody not לא בא בתחילת משפט, ו־No לבד צריך שם אחריו."},
    {t:"qty", s:"I'm hungry. Is there ___ to eat?", o:["anything","anyone","nothing"], y:"התשובה: anything. שואלים על דבר (לאכול), ולכן ‑thing: anything. anyone הוא אדם, ו־nothing שלילי ולא בא בשאלה כזאת."},
    {t:"mm", s:"How ___ people are coming?", o:["many","much","lot"], y:"התשובה: many. people אפשר לספור, ולכן How many. How much לדברים שלא סופרים ולמחיר, ו־How lot לא קיים."},
    {t:"mm", s:"How ___ is this jacket?", o:["much","many","cost"], y:"התשובה: much. זו שאלה על מחיר, ומחיר הוא כסף. money לא נספר באנגלית, ולכן How much. How many בא לפני דברים שסופרים, ו־How cost לא קיים (אפשר How much does it cost?)."},
    {t:"mm", s:"There are a lot ___ cars in the city.", o:["of","(בלי מילה)","much"], y:"התשובה: of. ״הרבה מכוניות״ = a lot of cars, ובלי of זו טעות נפוצה. גם a lot much לא קיים: בוחרים או a lot of או much. a lot בלי of בא רק בסוף משפט (I like it a lot)."},
    {t:"mm", s:"It's ___ expensive. I can't buy it.", o:["too","too much","very much"], y:"התשובה: too. לפני תיאור (expensive) בא too לבד: too expensive = יקר מדי, ולכן לא קונים. too much בא לפני שם (too much sugar)."},
    {t:"mm", s:"We don't have ___ chairs for everyone.", o:["enough","too","much"], y:"התשובה: enough. ״מספיק כיסאות״ = enough chairs, ו־enough בא לפני שם. too לבד לא בא לפני שם, ו־much לא מתאים לדברים שסופרים."},
    {t:"mm", s:"I only need a ___ minutes.", o:["few","little","lot"], y:"התשובה: few. minutes אפשר לספור (ברבים), ולכן a few. a little לדברים שלא סופרים (a little time), ו־a lot minutes חסר of."},
    {t:"mm", s:"I don't have ___ time today.", o:["much","many","a few"], y:"התשובה: much. time לא סופרים, ובשלילה much: I don't have much time. many ו־a few מתאימים לדברים שסופרים."},
    {t:"mm", s:"Is the room big ___?", o:["enough","too much","much"], y:"התשובה: enough. ״מספיק גדול״ = big enough, ו־enough בא אחרי התיאור. big too much ו־big much לא קיימים."}
  ],
  meaning: [
    {t:"qty", e:"There's no milk.", o:["אין בכלל חלב","יש מעט חלב","אין חלב טוב"], y:"no עם פועל חיובי פירושו ״אין בכלל״, כמו There isn't any milk. ״יש מעט חלב״ הוא There's a little milk. ״אין חלב טוב״ היה There's no good milk."},
    {t:"qty", e:"Nobody called.", o:["אף אחד לא התקשר","מישהו התקשר","כולם התקשרו"], y:"nobody = אף אחד, והוא כבר שלילי, ולכן הפועל חיובי (called). ״מישהו התקשר״ הוא Someone called."},
    {t:"qty", e:"You can sit anywhere.", o:["אתה יכול לשבת איפה שתרצה","אתה לא יכול לשבת בשום מקום","אתה יכול לשבת במקום מסוים"], y:"any במשפט חיובי פירושו ״כל … שהוא״: anywhere = בכל מקום שתבחר. בשלילה (You can't sit anywhere) המשמעות הפוכה: בשום מקום."},
    {t:"qty", e:"Would you like some water?", o:["תרצה מים?","יש לך מים?","אין מים?"], y:"Would you like some…? היא הצעה, ולכן some. ״יש לך מים?״ הוא Do you have any water?, ו״אין מים?״ הוא Isn't there any water?"},
    {t:"mm", e:"It's too expensive.", o:["זה יקר מדי, לא נקנה","זה יקר מאוד, אבל נקנה","זה גם יקר"], y:"too לפני תיאור פירושו ״יותר מדי״, ולכן יש בעיה. ״יקר מאוד״ הוא very expensive, ו״גם יקר״ הוא It's expensive too (too בסוף)."},
    {t:"mm", e:"Few people came.", o:["באו מעט מדי אנשים","באו כמה אנשים, וזה בסדר","באו הרבה אנשים"], y:"few בלי a פירושו ״כמעט אף אחד״, עם אכזבה. A few people came פירושו ״באו כמה אנשים״, בלי אכזבה. ״באו הרבה אנשים״ הוא A lot of people came."},
    {t:"mm", e:"He's not old enough.", o:["הוא עוד לא מספיק גדול (בגיל)","הוא זקן מדי","הוא לא זקן"], y:"not … enough פירושו ״לא מספיק״: עוד לא בגיל המתאים. ״זקן מדי״ הוא too old, ו״לא זקן״ הוא He's not old."},
    {t:"mm", e:"I speak a little Spanish.", o:["אני מדבר קצת ספרדית","אני לא מדבר ספרדית בכלל","אני מדבר ספרדית של ילדים"], y:"a little לפני דבר שלא סופרים פירושו ״קצת״: כמות קטנה, אבל יש. ״לא מדבר בכלל״ הוא I don't speak any Spanish. ״ספרדית של ילדים״ לא מתאים: little לפני ילד הוא ״קטן״, אבל a little לפני שפה הוא תמיד ״קצת״."}
  ],
  scene: {
    who: "Tom · before the party",
    intro: "אתה ותום, השותף לדירה, מכינים רשימת קניות למסיבה ביום שישי. ענה כמו שאתה יכול עכשיו. אין ציון. בסוף היחידה תעשה את זה שוב.",
    after: "שים לב לתשובות לדוגמה: any בשאלה ובשלילה, some בחיוב, many לדברים שסופרים ו־much לדברים שלא, a lot of במשפט חיובי, ו־enough לפני שם.",
    q: [
      {e:"How many people are coming on Friday?", h:"אמור כמה אנשים מגיעים.", m:"About ten people are coming."},
      {e:"Do we have any drinks?", h:"אמור שאין, ושצריך לקנות.", m:"No, we don't have any drinks. We need some."},
      {e:"How much bread do we need?", h:"אמור שצריך הרבה.", m:"We need a lot of bread for ten people."},
      {e:"Is there any cheese in the fridge?", h:"אמור שיש קצת, אבל לא הרבה.", m:"Yes, there's some cheese, but not much."},
      {e:"Do we have enough chairs?", h:"אמור שאין מספיק, וכמה חסרים.", m:"No, we don't have enough chairs. We need a few more."},
      {e:"Anything else?", h:"הוסף עוד דבר אחד לרשימה.", m:"Yes, we need some ice. That's it."}
    ]
  }
});
