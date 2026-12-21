/* ---------- a conversation with Sam (chat.js) ----------
   Every topic is a short conversation about the learner's own life. A question:
   e = what Sam asks, h = the question in Hebrew, k = the structure of a good answer (a kind of gpsEn), t = the tool that teaches
   it (a question waits until the path reaches its tool), m = an answer for example, which passes the checker and gpsEn reads as k.
   ok = more structures that are a fine answer too (on top of CHATOK[k]); fu = a plan: Sam remembers the answer and asks next
   time how it went; nm = the answer is a name; any = every structure is a fine answer (it is about what someone said). test_logic checks every line. */
window.CHATS=[
 {id:'meet',e:'Nice to meet you',t:'להכיר',d:'מי אתה, מאיפה ומה אתה אוהב',open:"Let's get to know each other.",q:[
  {e:"I'm Sam. What's your name?",h:'אני סם. איך קוראים לך?',k:'be',t:'be1',m:'My name is Dan.',nm:1},
  {e:'Where are you from?',h:'מאיפה אתה?',k:'be',t:'be1',m:"I'm from Israel. I live in a small town.",ok:['ps']},
  {e:'What do you do?',h:'במה אתה עובד?',k:'ps',t:'ps',m:"I'm a teacher. I work with kids.",ok:['be','pc']},
  {e:'What do you do in your free time?',h:'מה אתה עושה בזמן הפנוי שלך?',k:'ps',t:'ps',m:'I play games and watch movies.'},
  {e:'Do you have any brothers or sisters?',h:'יש לך אחים או אחיות?',k:'ps',t:'hv',m:'Yes, I have two brothers and a sister.',ok:['thr','be']},
  {e:'Can you cook?',h:'אתה יודע לבשל?',k:'can',t:'can',m:"Yes, I can make pasta, but I can't bake."},
  {e:'What did you do yesterday?',h:'מה עשית אתמול?',k:'past',t:'pst',m:'I worked in the morning and watched a movie in the evening.'}]},
 {id:'day',e:'My day',t:'היום שלי',d:'בוקר, עבודה, ומה קורה עכשיו',open:"Tell me about your day.",q:[
  {e:'What time do you usually get up?',h:'באיזו שעה אתה קם בדרך כלל?',k:'ps',t:'ps',m:'I usually get up at seven.'},
  {e:'What do you usually eat for breakfast?',h:'מה אתה אוכל בדרך כלל לארוחת בוקר?',k:'ps',t:'ps',m:'I usually eat eggs and drink coffee.'},
  {e:'How do you get to work?',h:'איך אתה מגיע לעבודה?',k:'ps',t:'ps',m:'I drive to work. It takes twenty minutes.'},
  {e:'Is there a good café near your home?',h:'יש בית קפה טוב ליד הבית שלך?',k:'thr',t:'thr',m:"Yes, there's a nice café near my home."},
  {e:'What are you doing right now?',h:'מה אתה עושה ממש עכשיו?',k:'pc',t:'pc',m:"I'm sitting on the sofa and talking to you."},
  {e:'What did you have for lunch today?',h:'מה אכלת היום בצהריים?',k:'past',t:'pst',m:'I had a salad and some bread.'},
  {e:'What are you going to do this evening?',h:'מה אתה הולך לעשות הערב?',k:'going',t:'gt',m:"I'm going to watch a movie with my wife.",fu:1}]},
 {id:'weekend',e:'The weekend',t:'סוף השבוע',d:'מה עשית, ומה אתה מתכנן',open:"Let's talk about weekends.",q:[
  {e:'What do you like to do on the weekend?',h:'מה אתה אוהב לעשות בסוף השבוע?',k:'ps',t:'vto',m:'I like to sleep late and go to the beach.',ok:['want']},
  {e:'What did you do last weekend?',h:'מה עשית בסוף השבוע שעבר?',k:'past',t:'pst',m:'I visited my parents and we had a big dinner.'},
  {e:'Was it fun?',h:'היה כיף?',k:'was',t:'pstq',m:'Yes, it was really fun.'},
  {e:'What were you doing at eight last night?',h:'מה עשית אתמול בשמונה בערב (באמצע מה היית)?',k:'pastc',t:'psc',m:'I was watching TV with my wife.'},
  {e:'Do you prefer the beach or the mountains?',h:'מה אתה מעדיף, ים או הרים?',k:'ps',t:'cmp',m:"I prefer the beach. It's more relaxing than the mountains.",ok:['be']},
  {e:'What are you going to do next weekend?',h:'מה אתה הולך לעשות בסוף השבוע הבא?',k:'going',t:'gt',m:"I'm going to visit my friends in Tel Aviv.",fu:1}]},
 {id:'work',e:'Work',t:'עבודה',d:'מה אתה עושה, ממתי ולאן',open:"I'd love to hear about your work.",q:[
  {e:'What do you do for a living?',h:'במה אתה עובד (ממה אתה מתפרנס)?',k:'ps',t:'ps',m:"I'm a teacher, and I build apps in my free time.",ok:['be','pc']},
  {e:'How long have you been doing it?',h:'כמה זמן אתה עושה את זה?',k:'ppc',t:'dur',m:"I've been teaching for three years."},
  {e:'What did you do before that?',h:'מה עשית לפני זה?',k:'past',t:'pst',m:'I studied education at college.'},
  {e:'What are you working on these days?',h:'על מה אתה עובד בתקופה הזו?',k:'pc',t:'pc',m:"I'm working on an app that teaches English."},
  {e:'Do you have to work on weekends?',h:'אתה חייב לעבוד בסופי שבוע?',k:'must',t:'must',m:"No, I don't have to work on weekends."},
  {e:'What should a new teacher learn first?',h:'מה מורה חדש צריך (כדאי לו) ללמוד קודם?',k:'should',t:'shd',m:'They should learn to listen to the kids.'},
  {e:'Where do you think you will work in five years?',h:'איפה אתה חושב שתעבוד בעוד חמש שנים?',k:'will',t:'wil',m:"I think I'll work in AI.",ok:['might']},
  {e:'If you could change one thing at work, what would it be?',h:'אילו יכולת לשנות דבר אחד בעבודה, מה זה היה?',k:'if2',t:'if2',m:'I would work fewer hours.'}]},
 {id:'travel',e:'Travel',t:'טיולים',d:'איפה היית, ולאן תרצה להגיע',open:"Do you like to travel? Let's talk about it.",q:[
  {e:'Have you ever been abroad?',h:'היית פעם בחו״ל?',k:'pp',t:'ever',m:"Yes, I've been to Italy and Greece.",ok:['past','was']},
  {e:'When did you go there?',h:'מתי נסעת לשם?',k:'past',t:'past',m:'I went to Italy three years ago.'},
  {e:'What was the best thing about the trip?',h:'מה היה הדבר הכי טוב בטיול?',k:'was',t:'pstq',m:'The food was amazing.'},
  {e:'Have you ever lost your passport?',h:'איבדת פעם את הדרכון?',k:'pp',t:'ever',m:"No, I've never lost my passport.",ok:['past']},
  {e:'Is it better to travel alone or with friends?',h:'עדיף לטייל לבד או עם חברים?',k:'be',t:'cmp',m:"It's better to travel with friends. It's more fun."},
  {e:'Where would you like to go next?',h:'לאן היית רוצה לנסוע בפעם הבאה?',k:'would',t:'vto',m:"I'd like to go to Japan.",ok:['want','ps']},
  {e:'Where are you going to go on your next vacation?',h:'לאן אתה הולך לנסוע בחופשה הבאה?',k:'going',t:'gt',m:"I'm going to go to Eilat with my family.",fu:1}]},
 {id:'kid',e:'When I was a kid',t:'כשהייתי ילד',d:'איך זה היה פעם, ומה השתנה',open:"Let's go back in time a little.",q:[
  {e:'Where did you grow up?',h:'איפה גדלת?',k:'past',t:'pst',m:'I grew up in a small town in the south.'},
  {e:'What did you use to do after school?',h:'מה היית עושה (נוהג לעשות) אחרי בית הספר?',k:'used',t:'usd',m:'I used to play football with my friends.'},
  {e:'Were you a good student?',h:'היית תלמיד טוב?',k:'was',t:'pstq',m:'Yes, I was a good student, but I was very shy.'},
  {e:'What were you afraid of when you were a kid?',h:'ממה פחדת כשהיית ילד?',k:'was',t:'pstq',m:'I was afraid of the dark.'},
  {e:'What did you want to be when you were young?',h:'מה רצית להיות כשהיית צעיר?',k:'past',t:'pst',m:'I wanted to be a pilot.'},
  {e:'What is different in your life now?',h:'מה שונה בחיים שלך היום?',k:'ps',t:'ps',m:'Now I have a family and I work a lot.',ok:['be','pp']},
  {e:'If you could talk to your younger self, what would you tell him?',h:'אילו יכולת לדבר עם עצמך הצעיר, מה היית אומר לו?',k:'if2',t:'if2',m:'I would tell him to practice English every day.',ok:['want']}]},
 {id:'food',e:'Food',t:'אוכל',d:'מה אתה אוהב, מבשל וממליץ',open:"Let's talk about food. I'm a little hungry!",q:[
  {e:"What's your favorite food?",h:'מה האוכל האהוב עליך?',k:'be',t:'be1',m:'My favorite food is pizza.',ok:['ps']},
  {e:'How often do you cook?',h:'כמה פעמים אתה מבשל?',k:'ps',t:'ps',m:'I cook three times a week.'},
  {e:'What did you eat last night?',h:'מה אכלת אתמול בערב?',k:'past',t:'pst',m:'I ate chicken and rice.'},
  {e:'Have you ever tried sushi?',h:'טעמת פעם סושי?',k:'pp',t:'ever',m:"Yes, I've tried it, and I loved it.",ok:['past']},
  {e:'Where should I eat in your town?',h:'איפה כדאי לי לאכול בעיר שלך?',k:'should',t:'shd',m:'You should try the small Italian place on the main street.',ok:['ps','be']},
  {e:'What are you going to eat tomorrow?',h:'מה אתה הולך לאכול מחר?',k:'going',t:'gt',m:"I'm going to make a big salad.",fu:1},
  {e:'If you opened a restaurant, what would you serve?',h:'אילו פתחת מסעדה, מה היית מגיש?',k:'if2',t:'if2',m:'I would serve fresh pasta and good coffee.'}]},
 {id:'tech',e:'Tech and AI',t:'טכנולוגיה ו־AI',d:'אפליקציות, AI ומה שאתה לומד',open:"I want to hear what you think about technology.",q:[
  {e:'How often do you use your phone?',h:'כמה אתה משתמש בטלפון?',k:'ps',t:'ps',m:'I use my phone all the time.'},
  {e:'When did you get your first phone?',h:'מתי קיבלת את הטלפון הראשון שלך?',k:'past',t:'pst',m:'I got my first phone when I was fourteen.'},
  {e:'Have you ever used AI at work?',h:'השתמשת פעם ב־AI בעבודה?',k:'pp',t:'ever',m:"Yes, I've used it to plan lessons.",ok:['past','ps']},
  {e:'What are you learning about these days?',h:'על מה אתה לומד בתקופה הזו?',k:'pc',t:'pc',m:"I'm learning about AI agents and automation."},
  {e:'Do you think AI will change your job?',h:'אתה חושב שה־AI ישנה את העבודה שלך?',k:'will',t:'wil',m:'Yes, I think it will change it a lot.',ok:['might']},
  {e:'What should people be careful about online?',h:'ממה אנשים צריכים להיזהר ברשת?',k:'should',t:'shd',m:'They should be careful with their passwords.'},
  {e:'If you could build any app, what would it do?',h:'אילו יכולת לבנות כל אפליקציה, מה היא הייתה עושה?',k:'if2',t:'if2',m:'It would help people speak English with confidence.'}]},
 {id:'home',e:'Home',t:'הבית',d:'איפה אתה גר, וממתי',open:"Tell me about your home.",q:[
  {e:'Do you live in a house or an apartment?',h:'אתה גר בבית או בדירה?',k:'ps',t:'ps',m:'I live in an apartment.'},
  {e:'How long have you lived there?',h:'כמה זמן אתה גר שם?',k:'pp',t:'dur',m:"I've lived there for two years."},
  {e:'How many rooms are there in your home?',h:'כמה חדרים יש בבית שלך?',k:'thr',t:'thr',m:'There are four rooms.'},
  {e:"What's your favorite place in your home?",h:'מה המקום האהוב עליך בבית?',k:'be',t:'be1',m:'My favorite place is the balcony.',ok:['ps']},
  {e:'Have you bought anything new for your home lately?',h:'קנית משהו חדש לבית לאחרונה?',k:'pp',t:'just',m:"Yes, we've just bought a new sofa.",ok:['past']},
  {e:'What do you have to do at home every week?',h:'מה אתה חייב לעשות בבית כל שבוע?',k:'must',t:'must',m:'I have to clean the kitchen and take out the trash.'},
  {e:'If you could add one room, what would it be?',h:'אילו יכולת להוסיף חדר אחד, מה הוא היה?',k:'if2',t:'if2',m:'It would be a quiet room for work.'}]},
 {id:'plans',e:'Plans',t:'תוכניות',d:'מחר, השנה ובעוד עשר שנים',open:"Let's talk about the future.",q:[
  {e:'What are you doing tomorrow?',h:'מה אתה עושה מחר (מה כבר קבעת)?',k:'pc',t:'pc',m:"I'm meeting a friend for coffee.",ok:['going','will'],fu:1},
  {e:'Do you think it will rain tomorrow?',h:'אתה חושב שירד גשם מחר?',k:'will',t:'wil',m:"I don't think it will rain.",ok:['might']},
  {e:'What will you do if it rains?',h:'מה תעשה אם ירד גשם?',k:'if1',t:'if1',m:"If it rains, I'll stay at home."},
  {e:'What do you want to learn this year?',h:'מה אתה רוצה ללמוד השנה?',k:'ps',t:'vto',m:'I want to learn to speak English fluently.',ok:['want']},
  {e:'What might you do next year?',h:'מה אולי תעשה בשנה הבאה?',k:'might',t:'mby',m:'I might start a new job.',ok:['will']},
  {e:'What are you going to do this summer?',h:'מה אתה הולך לעשות בקיץ?',k:'going',t:'gt',m:"I'm going to take a short trip with my family.",fu:1},
  {e:'Where will you be in ten years?',h:'איפה תהיה בעוד עשר שנים?',k:'will',t:'wil',m:"I'll probably live in a bigger house.",ok:['might']}]},
 {id:'looking',e:'Looking back',t:'במבט לאחור',d:'מה היית עושה אחרת',open:"Let's look back for a minute.",q:[
  {e:"What's something you should have done earlier?",h:'מה היה כדאי לך לעשות מוקדם יותר?',k:'shh',t:'shh',m:'I should have started English earlier.'},
  {e:"What would you have studied if you hadn't become a teacher?",h:'מה היית לומד אילו לא היית נהיה מורה?',k:'if3',t:'if3',m:'I would have studied computer science.'},
  {e:'What did your best teacher tell you?',h:'מה המורה הכי טוב שלך אמר לך?',k:'past',t:'rep',m:'She told me that I was good at math.',any:1},
  {e:'What do you wish you had more time for?',h:'בשביל מה היית רוצה שיהיה לך יותר זמן?',k:'wish',t:'if2',m:'I wish I had more time for my family.'},
  {e:'What must it be like to live in New York?',h:'איך זה בטח מרגיש, לגור בניו יורק?',k:'deduce',t:'mh',m:'It must be exciting, but it must be expensive.'},
  {e:'Who has helped you the most in your life?',h:'מי עזר לך הכי הרבה בחיים?',k:'pp',t:'ever',m:'My parents have helped me the most.',ok:['past']}]}
];
/* how Sam reacts: by what the answer says. Short, and the same few lines a friend would use */
window.CHAT_RE={good:['That sounds great!','Nice!','Cool!','I love that!',"That's really nice."],
 plain:['I see.','Cool.','Okay, got it.','Nice.','Interesting.'],
 bad:['Oh no!',"I'm sorry to hear that.",'Oh, that sounds hard.'],
 no:['Oh, I see.',"That's okay.",'Really?'],never:['Really? Never?','Oh, never? Okay.']};
