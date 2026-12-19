/* ---------- what I can already say (coach.js) ----------
   The structures of the course, as abilities: what a learner can say with them in real life. t = the ability in Hebrew,
   e = an example in English, tools = the tools that build it, in the order of the path. Every tool of the course is in one
   ability at least (test_logic checks it), and the example passes the checker. */
window.ABIL=[
 {id:'basic',t:'לבנות משפט פשוט: מי, מה ולמי',e:'I love this song. Give it to me.',tools:['svo','adjn','obj','own','ths','art','the']},
 {id:'me',t:'להציג את עצמי',e:"I'm Dan. I'm a teacher, and I have a daughter.",tools:['be1','hv','beq']},
 {id:'routine',t:'לספר על השגרה וההרגלים שלי',e:"I usually get up at seven, but I don't work on Fridays.",tools:['ps','psn','tim','adv','sos']},
 {id:'ask',t:'לשאול שאלות',e:'Where do you work? Did you like it?',tools:['doq','whq','pstq','tag','sod']},
 {id:'place',t:'לתאר מה יש ואיפה',e:"There's a small park near my home, and there are a few good cafés.",tools:['thr','plc','qty','mm']},
 {id:'can',t:'להגיד מה אני יכול, ולבקש',e:"I can't come today. Could you send me the file?",tools:['can','canr','letmake']},
 {id:'past',t:'לספר מה עשיתי',e:'I visited my parents yesterday, and we had a big dinner.',tools:['pst','pstq','past']},
 {id:'now',t:'לתאר מה קורה עכשיו ובתקופה הזו',e:"I'm working on a new app these days.",tools:['pc','pcs']},
 {id:'story',t:'לספר סיפור',e:'I was driving home when my phone rang. I had forgotten my wallet.',tools:['psc','whn','hdd','hbn','stry','hook']},
 {id:'plans',t:'לדבר על תוכניות ועל העתיד',e:"I'm going to visit Eilat next month. I think it'll be hot.",tools:['gt','wil','mby','fcn','fpf']},
 {id:'likes',t:'להגיד מה אני אוהב ורוצה',e:'I enjoy cooking, and I want you to try my pasta.',tools:['vto','ving','wantto','rth']},
 {id:'compare',t:'להשוות',e:'My new phone is faster than the old one. It is the best phone I have had.',tools:['cmp','sup']},
 {id:'must',t:'חובות ועצות',e:'I have to finish it today. You should try it.',tools:['must','shd']},
 {id:'exp',t:'לספר על ניסיון ועל מה שחדש',e:"I've never been to Japan, but I've just booked a ticket.",tools:['ever','just','yet']},
 {id:'dur',t:'להגיד כמה זמן משהו נמשך',e:"I've lived in Gedera for three years.",tools:['dur']},
 {id:'used',t:'לספר איך היה פעם',e:"I used to play football. Now I'm used to working at night.",tools:['usd','beus']},
 {id:'if',t:'תנאים ודמיון',e:"If it rains, we'll stay home. If I had more time, I'd travel more.",tools:['if1','if2','mix']},
 {id:'regret',t:'חרטה וניחושים על מה שקרה',e:'I should have called her. She must have been busy.',tools:['shh','if3','bet','mh','mgh']},
 {id:'report',t:'לספר מה מישהו אמר או שאל',e:'She told me that she was busy, and she asked if I could wait.',tools:['rep','repq']},
 {id:'passive',t:'לספר מה נעשה, בלי מי עשה',e:'The report was sent yesterday. I had my car fixed.',tools:['pas','pasm','hsd']},
 {id:'connect',t:'לחבר רעיונות במשפט אחד',e:'I stayed home because it was raining, which was a good idea.',tools:['conn','rel','nrl','ptc','slf']},
 {id:'polite',t:'לדבר בנימוס ובמקצועיות',e:'I was wondering if you could help me with the report.',tools:['pol','sft','eml','emf','frm','hedge','polite']},
 {id:'natural',t:'לדבר טבעי, כמו דובר אנגלית',e:"Let's figure it out. We're on the same page.",tools:['phr','col','idm','iron','wit','inv','cleft']},
 {id:'present',t:'להציג, לשכנע ולהתווכח',e:"Let's move on to the numbers. Sales rose by 20 percent.",tools:['sig','data','qa','brg','prs','evd','arg','reb','open','clos']}
];
