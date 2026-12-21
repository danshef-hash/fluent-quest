/* ---------- the grammar GPS: from a thought in Hebrew to the English structure, on the phone ----------
   gpsRead(he) reads the clues of a Hebrew sentence: when (yesterday, tomorrow, every day, now), done or still going
   (כבר שלוש שנים, עוד לא, אי פעם), plan or promise, must, can, maybe, if, wish, a question, a negative. It gives the
   structure to use and why, who does it and the English verb. When the clues are not enough it asks one question, as a
   teacher would, and never guesses between two structures that mean different things.
   gpsEn(en) says which structure an English sentence uses, so the learner's sentence can be checked against the plan.
   There is no translation and no AI: the learner builds the sentence, and check.js checks it. */

/* the structures the GPS can send you to: the verb engine's (ESTR) and a few that it builds as a formula */
const GPSX={
 if1:{n:'תנאי אמיתי: אם זה יקרה',s:'If + הווה, ואז will',tool:'if1',f:'If it rains, we will stay home.'},
 if2:{n:'דמיון על עכשיו: אם זה היה כך',s:'If + עבר, ואז would + פועל',tool:'if2',f:'If I had more time, I would learn Spanish.'},
 if3:{n:'דמיון על העבר: מה היה קורה אילו',s:'If + had + V3, ואז would have + V3',tool:'if3',f:'If I had known, I would have come.'},
 wish:{n:'משאלה: הלוואי',s:'I wish + עבר (על העבר: I wish + had + V3)',tool:'if2',f:'I wish I had more time.'},
 shh:{n:'חרטה: היה נכון, ולא קרה',s:'should have / could have + V3',tool:'shh',f:'I should have called you.'},
 had:{n:'חובה בעבר: הייתי חייב, וזה קרה',s:'had to + פועל',tool:'must',f:'I had to work late yesterday.'},
 ppf:{n:'משהו שקרה עוד לפני רגע אחר בעבר',s:'had + V3',tool:'hdd',f:'When we arrived, the movie had already started.'},
 could:{n:'יכולת בעבר: הצלחתי, זה היה אפשרי',s:'could / was able to + פועל',tool:'can',f:'I could swim when I was five.'},
 mustnt:{n:'איסור: אסור',s:"mustn't / can't + פועל",tool:'must',f:"You mustn't smoke here."},
 might:{n:'אולי: אפשרות',s:'might + פועל',tool:'mby',f:'It might rain later.'},
 deduce:{n:'מסקנה: כנראה, בטח',s:"must be / can't be",tool:'bet',f:'She must be tired.'},
 pas:{n:'סביל: עשו את זה למשהו',s:'be + V3',tool:'pas',f:'The email was sent yesterday.'},
 born:{n:'נולד',s:'was / were born',tool:'pas',f:'I was born in Haifa.'},
 want:{n:'רוצה שמישהו אחר יעשה',s:'want + מי + to + פועל',tool:'wantto',f:'I want you to come with me.'},
 thr:{n:'יש / אין: משהו קיים במקום',s:'there is / there are',tool:'thr',f:"There's a pool in the hotel."}};
/* the tool that teaches it: for have + V3 the one that fits the clue (ever, already, yet) */
const gpsK=(k,a)=>{if(!ESTR[k])return GPSX[k]||null;const tl=k==='was'?'pstq':k==='pastc'?'psc':k==='pp'?(a&&(a.just||a.already)?'just':a&&a.yet?'yet':'ever'):ENG_TOOL(k);return {n:ESTR[k].n,s:ESTR[k].s,tool:TM[tl]?tl:ENG_TOOL(k)}};

/* ---------- Hebrew ---------- */
const hb=s=>new RegExp('(?<![א-ת])(?:'+s+')(?![א-ת])');
const heNorm=s=>String(s||'').replace(/[\u0591-\u05C7]/g,'').replace(/[״"“”׳`]/g,'').replace(/[־–—-]/g,' ').replace(/\s+/g,' ').trim();
const heToks=s=>heNorm(s).split(/[\s,.!?;:()]+/).filter(Boolean);
const HEFIN={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};const heFin=w=>w.replace(/[ךםןףץ]/g,c=>HEFIN[c]);
const HEPRON={'אני':0,'אתה':1,'הוא':2,'היא':3,'אנחנו':4,'אנו':4,'אתם':1,'אתן':1,'הם':5,'הן':5};
const HEBE=/^(?:ו|ש|כש)?(הייתי|היית|היה|הייתה|היתה|היינו|הייתם|היו)$/;
const HEFUTBE=/^(?:ו|ש)?(אהיה|תהיה|יהיה|נהיה|יהיו|תהיו)$/;
/* nouns and small words that end like a past verb (-תי, -נו) */
const HENOTP=new Set('מתי אותי איתי אתי ביתי אמיתי חברתי כיתתי שלנו אצלנו אותנו איתנו אתנו בשבילנו לנו ממנו עלינו אלינו בנו כמונו אנחנו אנו הנה שנו עכשיו מעולם עדיין אינו בתי עבודתי משפחתי דירתי חיי אבי אמי'.split(' '));
const heFormPast=x=>!!HEWORD[x]&&!/^ל/.test(x)&&!/^מ/.test(x)&&x[1]!=='ו'&&!/(ים|ות)$/.test(x)&&x.length>=3&&!/^(אתקשר|אלך|נלך|ילך|תלך|אבוא|נבוא|יבוא|תבוא|אעבוד|אלמד|אקנה|אראה|אעשה|אדבר|אסע|ניסע|אגיע|אסיים|אפגוש|אתן|אקח|אגור|אדע|ארצה|יודע|יודעת|ישן|ישנה|ישנים|יושב|יושבת|רוצה|גרה|נוהג|נוהגת|מכיר|צריך|צריכה|נח|נחה|קם|קמה|טס|טסה|רץ|בא|באה|גר|תצליח|יצליח|אצליח|נהנה|נהנית|קורה|מקווה|שוחה|צופה|עונה|קונה|שותה|רואה|עושה|מנסה|מחכה|מנקה|משנה)$/.test(x);
const hePast=w=>{const x=w.replace(/^(ו|ש|כש)/,'');if(HENOTP.has(w)||HENOTP.has(x))return false;return HEBE.test(w)||/^[א-ת]{2,}(תי|נו|תם|תן)$/.test(x)&&x.length>=4||heFormPast(x)};
const HEQW={'כמה זמן':'How long','מה':'What','איפה':'Where','מתי':'When','למה':'Why','מדוע':'Why','איך':'How','מי':'Who','כמה':'How much / How many','איזה':'Which','איזו':'Which','אילו':'Which','לאן':'Where … to','מאיפה':'Where … from','מאין':'Where … from','ממתי':'Since when','האם':''};
const HESUBJ=[[/(?<![א-ת])(אמא|אימא) שלי/,'my mom',3],[/(?<![א-ת])אבא שלי/,'my dad',2],[/(?<![א-ת])(אחי|האח שלי)(?![א-ת])/,'my brother',2],[/(?<![א-ת])(אחותי|האחות שלי)(?![א-ת])/,'my sister',3],[/(?<![א-ת])(אשתי|אשה שלי)(?![א-ת])/,'my wife',3],[/(?<![א-ת])בעלי(?![א-ת])/,'my husband',2],
 [/(?<![א-ת])(הבן שלי|בני)(?![א-ת])/,'my son',2],[/(?<![א-ת])(הבת שלי|בתי)(?![א-ת])/,'my daughter',3],[/(?<![א-ת])(התינוקת|התינוק)(?![א-ת])/,'the baby',3],[/(?<![א-ת])(הילדים|הילדים שלי)(?![א-ת])/,'the kids',5],[/(?<![א-ת])ההורים( שלי)?(?![א-ת])/,'my parents',5],
 [/(?<![א-ת])החברים( שלי)?(?![א-ת])/,'my friends',5],[/(?<![א-ת])(החבר שלי|חבר שלי|החברה שלי|חברה שלי)(?![א-ת])/,'my friend',2],[/(?<![א-ת])(הבוס|המנהל|המנהלת)( שלי)?(?![א-ת])/,'my boss',2],[/(?<![א-ת])(המורה|המורה שלי)(?![א-ת])/,'the teacher',3],[/(?<![א-ת])(הצוות|הצוות שלי)(?![א-ת])/,'the team',2],
 [/(?<![א-ת])(המשפחה שלי|המשפחה)(?![א-ת])/,'my family',2],[/(?<![א-ת])כולם(?![א-ת])/,'everyone',2],[/(?<![א-ת])אנשים(?![א-ת])/,'people',5],[/(?<![א-ת])השכנים( שלי)?(?![א-ת])/,'my neighbors',5],[/(?<![א-ת])(השכן|השכנה)( שלי)?(?![א-ת])/,'my neighbor',2]];
/* a sentence about a thing (the email, the meeting): it */
const HEIT=/^(?:ה)(מייל|פגישה|אוטובוס|רכבת|טיסה|סרט|שיעור|מבחן|חנות|מסעדה|אפליקציה|מחשב|טלפון|פרויקט|דוח|חבילה|הזמנה|מכונית|רכב|בית|דירה|חדר|אוכל|מזגן|אור|קורס|משחק|ספר|שיר|הצגה|מסיבה|חתונה)(?![א-ת])/;

/* the time words, with what to say in English */
const HENUM={'אחת':'one','אחד':'one','שתי':'two','שני':'two','שתיים':'two','שניים':'two','שלוש':'three','שלושה':'three','ארבע':'four','ארבעה':'four','חמש':'five','חמישה':'five','שש':'six','שישה':'six','שבע':'seven','שבעה':'seven','שמונה':'eight','תשע':'nine','תשעה':'nine','עשר':'ten','עשרה':'ten','כמה':'a few','הרבה':'many','עשרים':'twenty','שלושים':'thirty','ארבעים':'forty','חמישים':'fifty','מאה':'a hundred','אלף':'a thousand'};
const HEUNIT={'שנה':['a year','years'],'שנים':['years','years'],'שנתיים':['two years'],'חודש':['a month','months'],'חודשים':['months','months'],'חודשיים':['two months'],'שבוע':['a week','weeks'],'שבועות':['weeks','weeks'],'שבועיים':['two weeks'],'יום':['a day','days'],'ימים':['days','days'],'יומיים':['two days'],'שעה':['an hour','hours'],'שעות':['hours','hours'],'שעתיים':['two hours'],'דקה':['a minute','minutes'],'דקות':['minutes','minutes']};
const HEDUR=`(?:(\\d+|${Object.keys(HENUM).join('|')})\\s+)?(${Object.keys(HEUNIT).join('|')}|הרבה זמן|זמן רב)`;
function heDurEn(num,unit,half){if(!unit)return '';if(half==='pre')return {'שנה':'six months','שעה':'half an hour','חודש':'two weeks','יום':'half a day'}[unit]||'';if(half==='post')return {'שנה':'a year and a half','שעה':'an hour and a half','חודש':'a month and a half'}[unit]||'';if(/זמן/.test(unit))return 'a long time';const u=HEUNIT[unit];if(!u)return '';if(u.length===1)return u[0];if(!num)return u[0];const n=HENUM[num]||num;return n+' '+u[1]}
const HETIME=[[/בסוף השבוע הבא/,'next weekend'],[/(ב)?סוף השבוע|בסופי שבוע|בסופ״ש/,'on the weekend'],[/כל בוקר/,'every morning'],[/כל ערב/,'every evening'],[/אתמול בערב/,'last night'],[/(?<![א-ת])אתמול(?![א-ת])/,'yesterday'],[/שלשום/,'the day before yesterday'],[/(?<![א-ת])מחרתיים/,'the day after tomorrow'],[/(?<![א-ת])(ו|ו?עד )?מחר(?![א-ת])/,'tomorrow'],[/(?<![א-ת])(עכשיו|כרגע|כעת)(?![א-ת])/,'now'],
 [/בשבוע שעבר/,'last week'],[/בחודש שעבר/,'last month'],[/בשנה שעברה/,'last year'],[/בשבוע הבא/,'next week'],[/בחודש הבא/,'next month'],[/בשנה הבאה/,'next year'],[/(?<![א-ת])השבוע(?![א-ת])/,'this week'],[/(?<![א-ת])החודש(?![א-ת])/,'this month'],[/(?<![א-ת])השנה(?![א-ת])/,'this year'],
 [/(?<![א-ת])הבוקר(?![א-ת])/,'this morning'],[/(?<![א-ת])הערב(?![א-ת])/,'tonight'],[/כל יום/,'every day'],[/כל בוקר/,'every morning'],[/כל ערב/,'every evening'],[/כל שבוע/,'every week'],[/כל שבת/,'every Saturday'],[/בדרך כלל/,'usually'],[/(?<![א-ת])תמיד/,'always'],[/(?<![א-ת])לפעמים/,'sometimes'],[/(?<![א-ת])בקרוב/,'soon'],[/לאחרונה|בזמן האחרון/,'recently']];

/* Hebrew verbs to English: the roots of the most common verbs, and every verb of the tap dictionary that has an infinitive */
const HEROOT={'גר':'live','אהב':'love like','רצ':'want run','צרכ':'need','ידע':'know','חשב':'think','בנ':'build','לכ':'go','הלכ':'go','בא':'come','עבד':'work','למד':'study learn','אכל':'eat','שת':'drink','קנ':'buy','רא':'see','שמע':'hear','דבר':'speak talk','כתב':'write','קרא':'read','נסע':'travel go drive','חזר':'come back','חכ':'wait','עזר':'help','שחק':'play','בשל':'cook','שנ':'sleep','קמ':'get up','קשר':'call','גע':'arrive','צא':'go out','כנס':'come in','תחל':'start','סמ':'finish','פגש':'meet','כר':'know meet','תנ':'give','נתנ':'give','לקח':'take','קח':'take','עש':'do make','נס':'try','רגש':'feel','זכר':'remember','שכח':'forget','אבד':'lose','מצא':'find','שלח':'send','שלמ':'pay','פתח':'open','סגר':'close','נהג':'drive','טס':'fly','שאל':'ask','ענ':'answer','בקש':'ask','חי':'live','גדל':'grow','נח':'rest','שב':'sit','ישב':'sit','עמד':'stand','צלמ':'take a photo','תקנ':'fix','מכר':'sell','שכר':'rent','חפש':'look for','שנא':'hate','בחר':'choose','לבש':'wear','שמ':'put','צחק':'laugh','בכ':'cry','רקד':'dance','שר':'sing','שחה':'swim','רחצ':'wash','נקה':'clean','נק':'clean','טייל':'travel','טל':'travel','סע':'travel go','חלט':'decide','תכננ':'plan','נצח':'win','פסד':'lose','סבר':'explain','סביר':'explain','קבל':'get','שמר':'keep','בטח':'promise','פחד':'be afraid','דאג':'worry','זמנ':'order invite','חלמ':'dream','חגג':'celebrate','בקר':'visit','גש':'meet','שתמש':'use','מש':'use','צלצל':'call','תאמנ':'train work out','אמנ':'train believe','תחתנ':'get married','חתנ':'get married','רגע':'relax','הנ':'enjoy','נהנ':'enjoy','סתכל':'look','כל':'look eat','חכה':'wait'};
/* the common verbs in the forms people write them (the root alone mixes up מכיר and מכר) */
const HEWORD={};('know:יודע יודעת יודעים יודעות ידעתי ידעת ידע ידעה ידענו ידעו לדעת אדע מכיר מכירה מכירים מכירות הכרתי הכרת הכיר להכיר|want:רוצה רוצים רוצות רציתי רצית רצינו רצו לרצות ארצה|need:צריך צריכה צריכים צריכות|like:אוהב אוהבת אוהבים אוהבות אהבתי אהבת אהב אהבה אהבנו לאהוב|think:חושב חושבת חושבים חושבות חשבתי חשבת חשב חשבה חשבנו לחשוב|live:גר גרה גרים גרות גרתי גרת גרנו לגור אגור|go:הולך הולכת הולכים הולכות הלכתי הלכת הלך הלכה הלכנו הלכו ללכת אלך נלך ילך תלך|come:בא באה באים באות באתי באת באנו באו לבוא אבוא נבוא יבוא תבוא|work:עובד עובדת עובדים עובדות עבדתי עבדת עבד עבדה עבדנו לעבוד אעבוד|study:לומד לומדת לומדים לומדות למדתי למדת למד למדה למדנו ללמוד אלמד|eat:אוכל אוכלת אוכלים אוכלות אכלתי אכלת אכל אכלה אכלנו לאכול|drink:שותה שותים שותות שתיתי שתית שתה שתתה שתינו לשתות|buy:קונה קונים קונות קניתי קנית קנה קנתה קנינו לקנות אקנה|see:רואה רואים רואות ראיתי ראית ראה ראתה ראינו לראות אראה|do:עושה עושים עושות עשיתי עשית עשה עשתה עשינו לעשות אעשה|speak:מדבר מדברת מדברים דיברתי דיברת דיבר דיברה דיברנו לדבר אדבר|write:כותב כותבת כותבים כתבתי כתבת כתב לכתוב|read:קורא קוראת קוראים קראתי קראת קרא לקרוא|travel:נוסע נוסעת נוסעים נסעתי נסעת נסע נסענו לנסוע אסע ניסע|wait:מחכה מחכים חיכיתי חיכית חיכה לחכות|help:עוזר עוזרת עוזרים עזרתי עזרת עזר לעזור|play:משחק משחקת משחקים שיחקתי שיחקת שיחק לשחק|cook:מבשל מבשלת מבשלים בישלתי בישלת בישל לבשל|sleep:ישן ישנה ישנים ישנתי ישנת לישון|call:מתקשר מתקשרת מתקשרים התקשרתי התקשרת התקשר להתקשר אתקשר|arrive:מגיע מגיעה מגיעים הגעתי הגעת הגיע להגיע אגיע|start:מתחיל מתחילה מתחילים התחלתי התחלת התחיל להתחיל|finish:מסיים מסיימת מסיימים סיימתי סיימת סיים לסיים אסיים|meet:פוגש פוגשת פוגשים פגשתי פגשת פגש לפגוש אפגוש|give:נותן נותנת נותנים נתתי נתת נתן לתת אתן|take:לוקח לוקחת לוקחים לקחתי לקח אקח|feel:מרגיש מרגישה מרגישים הרגשתי הרגשת הרגיש להרגיש|remember:זוכר זוכרת זוכרים זכרתי לזכור|forget:שוכח שוכחת שוכחים שכחתי שכחת שכח לשכוח|understand:מבין מבינה מבינים הבנתי הבנת הבין להבין|try:מנסה מנסים ניסיתי ניסית ניסה לנסות|send:שולח שולחת שולחים שלחתי שלחת שלח לשלוח|pay:משלם משלמת שילמתי שילמת שילם לשלם|come back:חוזר חוזרת חוזרים חזרתי חזרת חזר לחזור|bring:מביא מביאה מביאים הבאתי הבאת הביא להביא|open:פותח פותחת פתחתי פתח לפתוח|close:סוגר סוגרת סגרתי סגר לסגור|drive:נוהג נוהגת לנהוג|fly:טס טסה טסים טסתי לטוס|swim:שוחה שוחים שחיתי לשחות|run:רץ רצים רצתי לרוץ|sit:יושב יושבת ישבתי לשבת|win:מנצח ניצחתי לנצח|decide:מחליט החלטתי החליט החלטנו להחליט|plan:מתכנן מתכננת תכננתי לתכנן|move:עברתי עברנו לעבור|get up:קם קמה קמתי לקום|go out:יוצא יוצאת יצאתי יצאנו לצאת|rest:נח נחה נחתי לנוח|watch:צופה צפיתי לצפות|listen:מקשיב מקשיבה הקשבתי להקשיב|hear:שומע שומעת שמעתי לשמוע|look:מסתכל הסתכלתי להסתכל|smoke:מעשן מעשנת עישנתי לעשן|promise:מבטיח מבטיחה הבטחתי להבטיח|succeed:מצליח מצליחה הצלחתי הצליח תצליח יצליח אצליח להצליח|find:מוצא מוצאת מצאתי למצוא|teach:מלמד מלמדת לימדתי ללמד|sell:מכרתי למכור|miss:מתגעגע מתגעגעת התגעגעתי פספסתי לפספס|enjoy:נהנה נהנית נהנים נהניתי ליהנות|worry:דואג דואגת דאגתי לדאוג|visit:מבקר מבקרת ביקרתי לבקר|travel around:מטייל מטיילת טיילתי לטייל|change:משנה שיניתי לשנות|use:משתמש משתמשת השתמשתי להשתמש|get married:מתחתן התחתנתי להתחתן|ring:מצלצל צלצל|clean:מנקה ניקיתי לנקות|wear:לובש לובשת לבשתי ללבוש|lose:מאבד איבדתי לאבד|choose:בוחר בחרתי לבחור|answer:עונה עניתי לענות|ask:שואל שואלת שאלתי לשאול|order:מזמין הזמנתי להזמין|rent:שוכר שכרתי לשכור|build:נבנה נבנתה נבנו|send:נשלח נשלחה נשלחו|steal:נגנב נגנבה נגנבו|write:נכתב נכתבה נכתבו|sell:נמכר נמכרה נמכרו|close:נסגר נסגרה נסגרו|check:נבדק נבדקה נבדקו|break:נשבר נשברה נשברו|save:נשמר נשמרה נשמרו|delete:נמחק נמחקה נמחקו|fix:תוקן תוקנה תוקנו|cancel:בוטל בוטלה בוטלו|approve:אושר אושרה אושרו|publish:פורסם פורסמה פורסמו|invite:הוזמן הוזמנה הוזמנו|choose:נבחר נבחרה נבחרו|open:נפתח נפתחה נפתחו|do:נעשה נעשתה נעשו|explain:מסביר מסבירה הסברתי להסביר תסביר יסביר אסביר|happen:קרה קורה קרתה קורים לקרות|stay:נשאר נשארת נשארים נשארתי נשארנו להישאר אשאר|get:מקבל מקבלת קיבלתי קיבלנו קיבל לקבל|tell:מספר מספרת סיפרתי סיפר לספר|say:אומר אומרת אמרתי אמר אמרה לומר להגיד|fall:נופל נפלתי נפל לנפול|fix:מתקן מתקנת תיקנתי תיקן לתקן|build:בונה בניתי בנה לבנות|bake:אופה אפיתי לאפות|return:מחזיר החזרתי להחזיר|turn on:מדליק הדלקתי להדליק|turn off:מכבה כיביתי לכבות|wake up:מתעורר מתעוררת התעוררתי להתעורר|take a shower:מתקלח מתקלחת התקלחתי להתקלח|believe:מאמין מאמינה האמנתי להאמין|agree:מסכים מסכימה הסכמתי להסכים|prefer:מעדיף מעדיפה העדפתי להעדיף|mean:מתכוון מתכוונת התכוונתי להתכוון|become:נהייתי נהיה להיות|grow up:גדלתי גדלנו|quit:מתפטר התפטרתי להתפטר|work out:מתאמן מתאמנת התאמנתי להתאמן|come in:נכנס נכנסת נכנסתי להיכנס|celebrate:חוגג חוגגת חגגתי לחגוג|dream:חולם חולמת חלמתי לחלום|laugh:צוחק צוחקת צחקתי לצחוק|cry:בוכה בכיתי לבכות|smile:מחייך חייכתי לחייך|translate:מתרגם תרגמתי לתרגם|fail:נכשל נכשלתי להיכשל|continue:ממשיך ממשיכה המשכתי להמשיך|stop:מפסיק מפסיקה הפסקתי להפסיק|improve:משתפר משתפרת השתפרתי להשתפר|develop:מפתח מפתחת פיתחתי לפתח|create:יוצר יוצרת יצרתי ליצור|manage:מנהל מנהלת ניהלתי לנהל|record:מקליט הקלטתי להקליט|take photos:מצלם מצלמת צילמתי לצלם|walk:צועד צעדתי לצעוד|hope:מקווה מקווים מקוות קיוויתי לקוות|leave:עוזב עוזבת עזבתי עזבת עזב עזבה עזבנו לעזוב|lose:הפסדתי מפסיד להפסיד').split('|').forEach(x=>{const [en,f]=x.split(':');f.split(' ').forEach(w=>HEWORD[w]=en)});
{const nf={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};Object.keys(HEWORD).forEach(x=>{if(heFormPast(x)&&!/(ה|ו|תי|ת|נו|תם)$/.test(x)){const b=x.slice(0,-1)+(nf[x.slice(-1)]||x.slice(-1));if(!HEWORD[b+'ה'])HEWORD[b+'ה']=HEWORD[x];if(!HEWORD[b+'ו'])HEWORD[b+'ו']=HEWORD[x]}})}
const HESTOP=new Set('בדיוק בטח כבר עוד עדיין אולי ביחד מאוד קצת הרבה יותר פחות אבל כי אז גם רק כן לא עם בלי אצל של על את זה זאת זו הזה הזאת מה מי איפה מתי למה איך כמה לפני אחרי בעוד מאז אתמול מחר עכשיו היום תמיד לפעמים בדרך כלל כל זמן בזמן הזמן בוקר הבוקר ערב הערב לילה בלילה צהריים שבת בשבת שבוע שבועות שנה שנים חודש חודשים יום ימים שעה שעות דקות שעבר שעברה הבא הבאה בבית בעבודה הביתה לבד שלי שלך שלו שלה שלנו שלכם שלהם אותו אותה אותי אותך אותנו אותם איתי איתך איתו איתה אליך אליו אליה אליי בשביל מ בשבע פה כאן שם יש אין היה הייתי היית הייתה היו יהיה אהיה הלוואי אם לו אסור אפשר מותר כדאי חייב חייבת חייבים צריך צריכה צריכים יכול יכולה יכולים יכולתי מתכנן עומד עומדת הולך הולכת הולכים קפה אמא אימא אבא ילדים הילדים בחוץ במלון בריכה גשם שלג מבחן פרויקט הפרויקט דוח הדוח אנגלית ספרדית נעליים כדורגל טלפון הטלפון מפתחות המפתחות כלום משהו מישהו ארוחת עבודה העבודה במשך בינה מלאכותית חצי וחצי מוקדם מאוחר טוב לאט מהר מדי בסוף חדש חדשה החדש'.split(' '));
let HEIDX=null;
function heIdx(){if(HEIDX)return HEIDX;HEIDX=Object.create(null);const put=(k,en,w)=>{if(!k||k.length<2)return;(HEIDX[k]=HEIDX[k]||[]).some(x=>x[0]===en)||HEIDX[k].push([en,w])};
 Object.entries(HEROOT).forEach(([k,v])=>v.split(' ').forEach((en,i)=>put(k,en==='a'||en==='photo'||en==='up'||en==='out'||en==='in'||en==='back'||en==='for'||en==='married'||en==='afraid'?null:en,3-i*0.1)));
 Object.entries(HEROOT).forEach(([k,v])=>{const p=v.match(/(take a photo|get up|go out|come in|come back|look for|get married|be afraid|work out)/g);if(p)p.forEach(x=>put(k,x,3.2))});
 const D=String(window.DICT||'');for(const m of D.matchAll(/\|([a-z][a-z' -]*)=([^|]+)(?=\|)/g)){const en=m[1];if(!(WBASE.has(en)||CKIRR[en]))continue;m[2].split(/[,;]\s*/).forEach(h=>{const w=h.trim().replace(/\s*\(.*\)$/,'');if(/^ל[א-ת]{2,}$/.test(w))put(heInfSk(w),en,2)})}
 EVERB.forEach(v=>put(heInfSk(v.h.split(' ')[0]),v.b,2.5));return HEIDX}
/* the root of an infinitive: ללכת → לכ, לגור → גר, להתחיל → תחל, לקנות → קנ */
function heInfSk(w){w=heFin(String(w||'').replace(/^ל/,''));if(/^הת/.test(w))w=w.slice(2);else if(/^ה/.test(w)&&w.length>3)w=w.slice(1);if(/ות$/.test(w)&&w.length>3)w=w.slice(0,-2);else if(/ת$/.test(w)&&w.length===3)w=w.slice(0,-1);const r=w.replace(/[וי]/g,'');return r.length>=2?r:w}
/* the roots a Hebrew word could have: without its prefixes, its ending, and the letters ו and י */
function heSks(w){const o=new Map();const P=['','ו','ש','כש','וש','ה','ל','לה','להת','מ','ת','א','נ','י','הת','מת','נת','ית','את','תת','שה','שמ','שת','שא','שנ','וה','ול','ומ','וא','ונ','ות','וי','ב','כ','שהת','והת','ומת'],S=['','תי','נו','תם','תן','ת','ו','ה','ים','ות','י','נה','תה'];
 for(const p of P){if(!w.startsWith(p))continue;const r=w.slice(p.length);for(const s of S){if(!r.endsWith(s))continue;const c=heFin(r.slice(0,r.length-s.length));if(c.length<2)continue;const k=c.replace(/[וי]/g,'');const cost=p.length+s.length;[k,c].forEach(x=>{if(x.length>=2&&x.length<=4&&(!o.has(x)||o.get(x)>cost))o.set(x,cost)})}}return o}
function heVerbOf(w){const x=w.replace(/^(ו|ש|כש|וש)/,'');if(HEWORD[w])return [{en:HEWORD[w],he:w,s:20}];if(HEWORD[x])return [{en:HEWORD[x],he:w,s:20}];const I=heIdx(),best=[];for(const [k,cost] of heSks(w)){const L=I[k];if(!L)continue;L.forEach(([en,wt])=>best.push({en,he:w,s:wt+k.length*0.6-cost*0.35}))}best.sort((a,b)=>b.s-a.s);return best}
const heInf=w=>/^ל[א-ת]{2,}$/.test(w)&&!/^(לי|לו|לך|לה|לנו|לכם|להם|לפני|לכן|למה|לא|לבד|לפעמים|ליד|לאן|לגבי|לכל|למרות|לעומת|לשם|לרוב|לפחות|לגמרי|לאט|לאחרונה|לבית|לעבודה|לים|לעיר|למשך|לפי|לאחר|ללא|לגבי|לשנה|לשבוע|לחודש|למשל|לכן|לתוך|למטה|למעלה|לחוץ|לחוצה|לבן|לבנה|ליום|לילה|לפעמים)$/.test(w)&&heVerbOf(w).length>0;

/* ---------- reading the Hebrew ---------- */
function gpsRead(raw){const he=heNorm(raw),T=heToks(raw),has=s=>hb(s).test(he);const cues=[];let kind=null,ask=null,note='';
 const cue=(k,t,why,w)=>cues.push({k,t,why,w});
 /* who */
 let si=null,sub=null;for(let i=0;i<T.length;i++){const w=T[i].replace(/^ו/,'');if(HEPRON[w]!==undefined&&!(w==='את'&&i>0)){si=HEPRON[w];break}if(w==='את'&&i===0){si=1;break}}
 if(si===null){const m=he.match(/(?<![א-ת])(?:ש|ו|כש)?(יש|אין|היה|הייתה|יהיה) (לי|לך|לו|לה|לנו|לכם|להם)(?![א-ת])/);if(m)si={'לי':0,'לך':1,'לו':2,'לה':3,'לנו':4,'לכם':1,'להם':5}[m[2]]}
 if(si===null&&!sub){const f=T.find(w=>hePast(w)||/^(ו|ש)?(היית|הייתם)$/.test(w));if(f){const x=f.replace(/^(ו|ש|כש)/,'');si=/תי$/.test(x)||x==='הייתי'?0:/נו$/.test(x)?4:/^(היית|הייתם)$/.test(x)||/[^ו]ת$/.test(x)&&HEWORD[x]?1:/תם$/.test(x)?1:null}}
 if(si===null&&!sub){const m=he.match(/(?<![א-ת])(כדאי|אסור|מותר|אפשר|קשה|קל|חשוב|נעים|קר|חם) (לי|לך|לו|לה|לנו|לכם|להם)(?![א-ת])/);if(m)si={'לי':0,'לך':1,'לו':2,'לה':3,'לנו':4,'לכם':1,'להם':5}[m[2]]}
 if(si===null&&!sub)for(const [rx,w,i] of HESUBJ){const m=he.match(rx);if(m&&he.slice(0,m.index).split(' ').filter(Boolean).length<=2&&!/(?<![א-ת])(עם|של|את|ל|אל|בשביל|אצל)$/.test(he.slice(0,m.index).trim())){sub={w,k:i===5?'pl':'he3',si:i};break}}
 if(si===null&&!sub&&/(?<![א-ת])(אפשר|מותר)(?![א-ת])/.test(he))si=0;
 if(si===null&&!sub&&/^(זה|זאת|זו)$/.test(T[0]||''))sub={w:'it',k:'he3',si:2,it:1};
 if(si===null&&!sub&&(HEIT.test(T[0]||'')||HEQW[T[0]]!==undefined&&HEIT.test(T[1]||'')))sub={w:'it',k:'he3',si:2,it:1};
 /* question and negative */
 const howLong=/^כמה זמן/.test(he)||/^(מאז|ממתי) /.test(he);const qw=howLong?'כמה זמן':HEQW[T[0]]!==undefined?T[0]:null,q=/\?\s*$/.test(String(raw).trim())||!!qw;
 const neg=has('לא|אין|אף פעם|בחיים לא|מעולם לא|אף אחד|שום|כלום')&&!/(?<![א-ת])אם לא(?![א-ת])/.test(he);
 const form=q?'?':neg?'-':'+';
 /* the verbs */
 const pastV=T.some(hePast)||has('היה לי|היה לך|היה לו|היה לה|היה לנו|היו לי'),futBe=T.some(w=>HEFUTBE.test(w));
 let futV=futBe;const futI=new Set();for(let i=1;i<T.length;i++){const p=T[i-1].replace(/^(ו|ש|כש)/,''),w=T[i],f0=futV;if(p==='אני'&&/^א[^ו]/.test(w)&&w.length>=3&&!/^(אם|אז|אף|אבל|את|אתה|אחד|אחת|אחרי|איך|אין|איפה|אצל|אך|אחר|אמא|אבא|אישה|אפשר|אחי|אחות|אחותי|אוהב|אוהבת|אוכל|אוכלת|אומר|אומרת|אולי|איתך|אותך|אותו|אותה|אנגלית|אני|אתמול|אחרת|אמור|אמורה|אמיתי|אפילו|אסור|ארוחת|אישית)$/.test(w))futV=true;
  if(p==='אנחנו'&&/^נ/.test(w)&&!/(ים|ות)$/.test(w)&&w.length>=3&&!/^(נמצאים|נשואים|נכון)$/.test(w))futV=true;
  if((p==='הוא'||p==='הם')&&/^י[^ו]/.test(w)&&w.length>=3&&!/^(יודע|יודעת|יכול|יושב|יוצא|יש|יותר|ישן|ישר|יפה|ילד|יום|יחד)$/.test(w))futV=true;
  if((p==='היא'||p==='אתה')&&/^ת[^ו]/.test(w)&&w.length>=3&&!/^(תמיד|תלמיד|תלמידה|תודה|תמיד)$/.test(w))futV=true;if(futV&&!f0||futV&&/^(א|נ|י|ת)/.test(w)&&HEPRON[p]!==undefined)futI.add(i)}
 /* the verbs: a verb right after who, or in the past or the future, comes first. After צריך, יכול, הולך ל or רוצה ל comes an infinitive */
 const subjEnd=(()=>{for(const [rx] of HESUBJ){const m=he.match(rx);if(m){return he.slice(0,m.index+m[0].length).split(' ').length}}return -1})();
 const cand=[];T.forEach((w,i)=>{const x=w.replace(/^(ו|ש|כש)/,'');if(HESTOP.has(w)||HESTOP.has(x)&&!HEWORD[w]||HEQW[w]!==undefined||HEPRON[x]!==undefined)return;const vs=heVerbOf(w);if(!vs.length)return;
  const p=(T[i-1]||'').replace(/^(ו|ש|כש)/,''),pp=(T[i-2]||'').replace(/^(ו|ש|כש)/,'');let b=0;if(HEPRON[p]!==undefined||i===subjEnd||(p==='לא'||p==='גם'||p==='כבר'||p==='תמיד'||p==='עדיין')&&HEPRON[pp]!==undefined)b+=4;if(hePast(w))b+=3;if(futI.has(i))b+=3;if(i===0)b+=1;if(/^ש(ת|י|נ|א)[א-ת]{2,}/.test(w))b+=4;
  vs.slice(0,3).forEach((v,j)=>cand.push({en:v.en,he:w,i,lead:heInf(w)||/^ל/.test(w)&&!!HEWORD[w],s:v.s+b-j*0.5}))});
 if(/(?<![א-ת])(ירד|יורד|ירדה|ירד|ירדו) (גשם|שלג)/.test(he)){const sn=/שלג/.test(he)?'snow':'rain';cand.unshift({en:sn,he:'גשם',i:-1,lead:false,s:50});if(si===null&&!sub)sub={w:'it',k:'he3',si:2,it:1}}
 cand.sort((a,b)=>b.s-a.s);for(let k=cand.length-1;k>=0;k--){const c=cand[k];if(!(c.s>=20||c.lead||c.s>=7))cand.splice(k,1)}const infAt=T.findIndex(w=>heInf(w)||/^ל/.test(w)&&!!HEWORD[w]);
 const verbs=cand;const main=cand.find(v=>!v.lead)||null,lead=cand.find(v=>v.lead)||null;
 const stateV=v=>v&&/^(know|like|love|want|need|understand|believe|think|remember|hate|prefer|own|have|live|mean|belong|feel|agree|seem|cost|miss|hope)$/.test(v.en);
 /* the time */
 let tEn='';for(const [rx,en] of HETIME)if(rx.test(he)){tEn=en;break}
 const ago=he.match(new RegExp('(?<![א-ת])לפני '+HEDUR+'(?![א-ת])')),inT=he.match(new RegExp('(?<![א-ת])בעוד '+HEDUR+'(?![א-ת])'));
 const durK=he.match(new RegExp('(?<![א-ת])(?:כבר|מזה|כבר כמעט|כבר בערך|כבר יותר מ ?|כמעט)\\s+'+HEDUR+'(?![א-ת])'))||(/(?<![א-ת])(כבר|מזה) (חצי (שנה|שעה|חודש)|(שנה|שעה|חודש) וחצי)/.test(he)?['',null,null]:null),since=he.match(/(?<![א-ת])(?:(?:מאז|מ) ?((?:19|20)\d\d)|(מאז|מגיל))(?![א-ת])/);
 const durBare=!ago&&!inT&&!durK&&he.match(new RegExp('(?<![א-ת])(?:במשך )?'+HEDUR+'(?![א-ת])'));
 if(ago)tEn=heDurEn(ago[1],ago[2])+' ago';if(inT)tEn='in '+heDurEn(inT[1],inT[2]);
 const half=he.match(/(?<![א-ת])(?:(כבר|לפני|בעוד|במשך) )?(?:חצי (שנה|שעה|חודש|יום)|(שנה|שעה|חודש) וחצי)(?![א-ת])/);const halfEn=half?heDurEn(null,half[2]||half[3],half[2]?'pre':'post'):'';
 if(half&&halfEn){tEn=half[1]==='לפני'?halfEn+' ago':half[1]==='בעוד'?'in '+halfEn:'for '+halfEn}
 const yr=he.match(/(?<![א-ת])ב ?((19|20)\d\d)/);if(yr&&!tEn)tEn='in '+yr[1];
 const pastT=/(אתמול|שלשום|בשבוע שעבר|בחודש שעבר|בשנה שעברה|בפעם הקודמת|בפעם שעברה)/.test(he)||!!ago||/(?<![א-ת])ב ?(19|20)\d\d/.test(he)&&!/מ ?(19|20)\d\d/.test(he);
 const futT=/(?<![א-ת])(מחר|מחרתיים|בשבוע הבא|בחודש הבא|בשנה הבאה|בקרוב)(?![א-ת])/.test(he)||!!inT;
 const nowT=has('עכשיו|כרגע|כעת|ברגע זה|ממש עכשיו'),tempT=has('השבוע|החודש|השנה|בתקופה הזאת|בתקופה האחרונה|בימים אלה|בינתיים|לאחרונה|בזמן האחרון');
 const habT=/(?<![א-ת])(ב?כל (יום|בוקר|ערב|לילה|שבוע|חודש|שנה|שבת|יום [א-ת]+|פעם ש|הזמן)|בדרך כלל|תמיד|לפעמים|לרוב|לעתים|לעתים|בימי [א-ת]+|פעם ב[א-ת]+|פעמיים ב[א-ת]+|הרבה פעמים|מדי [א-ת]+|אף פעם לא)(?![א-ת])/.test(he);
 const be0=T.findIndex(w=>HEBE.test(w));
 /* ---- the clues, strongest first ---- */
 const whether=/(?<![א-ת])(יודע|יודעת|יודעים|בטוח|בטוחה|שאל|שאלה|שאלתי|לבדוק|תבדוק|לשאול|תשאל|מעניין|תגיד לי|מנסה להבין) אם(?![א-ת])/.test(he);
 if(has('הלוואי')){kind='wish';cue('wish','הלוואי','״הלוואי ש…״ זו משאלה על משהו שהוא לא המצב. באנגלית I wish, ואחריו צעד אחד אחורה בזמן: על עכשיו בא עבר (I wish I had), ועל העבר בא had + V3 (I wish I had known).',3)}
 else if(!whether&&(hb('אם|אילו').test(he)||/(?<![א-ת])במקרה ש/.test(he)||/^(ו)?לו$/.test(T[0]||''))){const unreal=T.some(w=>HEBE.test(w))&&/(?<![א-ת])(אם|לו|אילו)(?![א-ת])/.test(he);
  if(unreal){cue('if2','אם הייתי…','״אם הייתי…, הייתי…״ זה דמיון: זה לא המצב. השאלה היא אם הדמיון על עכשיו או על העבר.',3);
   if(pastT)kind='if3';else if(nowT||futT)kind='if2';else ask={q:'על מה הדמיון?',o:[['if2','על עכשיו או על העתיד: זה פשוט לא המצב'],['if3','על העבר: זה כבר קרה אחרת, ואי אפשר לשנות']]}}
  else{kind='if1';cue('if1','אם…','״אם…״ על משהו שבאמת יכול לקרות: תנאי אמיתי. באנגלית אחרי If בא הווה, גם כשמדברים על העתיד (If it rains), וה־will בא רק בחלק השני.',3)}}
 if(!kind&&!ask&&has('נולדתי|נולדת|נולד|נולדה|נולדנו|נולדו')){kind='born';cue('born','נולד','״נולדתי״ באנגלית סביל: I was born. משהו שנעשה לך, ולא משהו שאתה עשית.',3)}
 if(!kind&&!ask&&(has('על ידי')||has('נבנה|נבנתה|נבנו|נשלח|נשלחה|נשלחו|נגנב|נגנבה|נגנבו|נכתב|נכתבה|נכתבו|נמכר|נמכרה|נמכרו|נסגר|נסגרה|נבדק|נבדקה|נשבר|נשברה|נקבע|נקבעה|נשמר|נשמרה|נמחק|נמחקה|תוקן|תוקנה|תוקנו|בוטל|בוטלה|בוטלו|אושר|אושרה|פורסם|פורסמה|הוזמן|הוזמנה|נבחר|נבחרה|נדחה|נדחתה'))){kind='pas';cue('pas','נעשה למשהו','הפועל מספר מה שעשו למשהו (נשלח, נבנה, בוטל), ולא מי עשה. באנגלית סביל: be + V3 (was sent, was built).',3)}
 /* past modals: had to or should have, could or could have */
 if(!kind&&!ask&&hb('הייתי צריך|הייתי צריכה|היית צריך|היית צריכה|היה צריך|הייתה צריכה|היינו צריכים|היו צריכים|הייתי חייב|הייתי חייבת|היה צריך').test(he)){cue('had','הייתי צריך','״הייתי צריך״ יכול להיות שני דברים שונים באנגלית, ולכן השאלה למטה.',3);ask={q:'מה קרה בסוף?',o:[['had','עשיתי את זה: הייתי חייב, ועשיתי (had to)'],['shh','לא עשיתי, וחבל: זה היה הדבר הנכון (should have)']]}}
 else if(!kind&&!ask&&hb('יכולתי|יכולת|יכולנו|יכל|יכלה|יכלו|היה אפשר|היה ניתן').test(he)){cue('could','יכולתי','״יכולתי״ יכול להיות שני דברים שונים באנגלית, ולכן השאלה למטה.',3);ask={q:'מה קרה בסוף?',o:[['could','הצלחתי: זה היה אפשרי, ועשיתי (could, was able to)'],['shh','לא עשיתי: הייתה אפשרות, ופספסתי אותה (could have)']]}}
 /* must, can, should, maybe */
 if(!kind&&!ask){
  if(has('אסור')){kind='mustnt';cue('mustnt','אסור','״אסור״ באנגלית: mustn\'t, או can\'t. זהירות: don\'t have to זה ״לא חייב״, משהו אחר לגמרי.',3)}
  else if(has('לא צריך|לא צריכה|לא צריכים|אין צורך|לא חייב|לא חייבת|לא חייבים')&&infAt>=0){kind='must';cue('must','לא צריך','״לא צריך ל…״ זה ״אין חובה״: don\'t have to. (״אסור״ זה משהו אחר: mustn\'t.)',3)}
  else if(has('חייב להיות|חייבת להיות|בטח|בוודאי')&&!futV&&!pastV){kind='deduce';cue('deduce','בטח','״בטח הוא עייף״ זו מסקנה ממה שרואים, לא חובה: must be. ההפך, ״אין מצב ש…״: can\'t be.',3)}
  else if(has('חייב|חייבת|חייבים|מוכרח|מוכרחה|מוכרחים')){kind='must';cue('must','חייב','״חייב ל…״ זו חובה: have to (או must). בעבר: had to.',3)}
  else if(has('צריך|צריכה|צריכים|צריכות')&&infAt>=0){kind='must';cue('must','צריך ל…','״צריך ל…״ זו חובה או צורך: have to (או need to). אם זו עצה למישהו, באנגלית should.',2)}
  else if(has('כדאי|כדאי לך|כדאי לכם|הייתי ממליץ|אני ממליץ')){kind='should';cue('should','כדאי','״כדאי ל…״ זו עצה: should.',3)}
  else if(has('יכול|יכולה|יכולים|יכולות|מסוגל|מסוגלת|אפשר|מותר')&&(infAt>=0||has('אפשר|מותר'))&&!has('יכול להיות')){kind='can';cue('can','יכול / אפשר','״יכול ל…״, ״אפשר…״ או ״מותר…״: can. אחרי can הפועל בא בלי to.',3)}
  else if(hb('יודע|יודעת|יודעים').test(he)&&infAt>=0&&/(?<![א-ת])(יודע|יודעת|יודעים) ל/.test(he)){kind='can';cue('can','יודע ל…','״יודע לשחות״ באנגלית: can swim (או know how to swim). know to לא אומרים.',3)}
  else if(has('אולי|יכול להיות ש|יכול להיות|ייתכן|ייתכן ש')){kind='might';cue('might','אולי','״אולי״ על משהו שעשוי לקרות: might (או may). אפשר גם Maybe בהתחלה, עם המשפט הרגיל: Maybe it will rain.',3)}
  else if(/(?<![א-ת])(רוצה|רוצים|רוצות|ביקש|ביקשה|ביקשתי|מבקש|מבקשת) ?(ש|ממני ל|ממנו ל|ממנה ל|מהם ל|ממך ל)/.test(he)&&!/(?<![א-ת])(רוצה|רוצים|רוצות) ש(אני|נ)/.test(he)&&!/(?<![א-ת])(רוצה|רוצים) ל/.test(he)){kind='want';cue('want','רוצה ש…','״אני רוצה שתבוא״ באנגלית: I want you to come. אחרי want באים מי ו־to + פועל, בלי that.',3)}}
 /* experience, already, not yet, just, still going */
 if(!kind&&!ask){
  if(pastT&&(has('כבר|בדיוק|עוד לא|עדיין לא|אי פעם'))){kind='past';note='יש במשפט זמן שכבר נגמר ('+(tEn||'yesterday')+'), ולכן באנגלית עבר פשוט, גם עם ״כבר״ או ״בדיוק״. have + V3 לא בא עם זמן שנגמר.'}
  else if(has('אי פעם|יצא לי|יצא לך|יצא לכם|יצא לו|יצא לה|יצא לנו|כמה פעמים')||q&&has('פעם')&&pastV){kind='pp';cue('pp','אי פעם','״אי פעם״, ״יצא לך…״: ניסיון בחיים, בלי זמן מסוים. have + V3: Have you ever been to Japan?',3)}
  else if(has('אף פעם לא|בחיים לא|מעולם לא')&&pastV){kind='pp';cue('pp','אף פעם לא','״אף פעם לא…״ על העבר, עד היום: ניסיון בחיים. have never + V3: I\'ve never been to Japan.',3)}
  else if(has('עוד לא|עדיין לא')&&pastV){kind='pp';cue('pp','עוד לא','״עוד לא…״ על משהו שעוד יכול לקרות: haven\'t + V3 … yet. I haven\'t finished yet.',3)}
  else if(has('בדיוק')&&pastV&&!nowT){kind='pp';cue('pp','בדיוק','״בדיוק סיימתי״: קרה עכשיו־עכשיו. have just + V3: I\'ve just finished.',3)}
  else if((durK||since||howLong)&&!pastV&&!ago){const st=main&&/^(know|like|love|want|need|understand|believe|have|own|belong|hate)$/.test(main.en)||!main&&T.some(w=>HEBE.test(w))||/(?<![א-ת])(נשוי|נשואה|נשואים|מכיר|מכירה|מכירים|יודע|יודעת)(?![א-ת])/.test(he);kind=st?'pp':'ppc';
   if(durK&&durK[2])tEn='for '+heDurEn(durK[1],durK[2]);else if(durK)tEn=tEn;else if(howLong&&!since)tEn='';else if(since)tEn='since '+(since[1]||'…');
   cue(kind,durK?(durK[0]||'כבר'):since?since[0]:'כמה זמן','משהו שהתחיל בעבר ועדיין נמשך עכשיו. בעברית אומרים אותו בהווה (״אני גר פה כבר שלוש שנים״), ובאנגלית ההווה לבד אומר שזה לא קשור לעבר, ולכן have + '+(st?'V3 (פועל של מצב, כמו know או be, לא בא עם ing): I\'ve known him for years.':'been + ing: I\'ve been living here for three years. (גם I\'ve lived here for three years נכון.)'),3)}
  else if(has('כבר')&&pastV&&!pastT){kind='pp';cue('pp','כבר','״כבר עשיתי״, בלי זמן מסוים: have already + V3. I\'ve already eaten. (באמריקאית מדוברת שומעים גם עבר פשוט: I already ate.)',2)}
  else if(has('לאחרונה|בזמן האחרון')&&pastV){kind='pp';cue('pp','לאחרונה','״לאחרונה…״ עם משהו שקרה: have + V3 (I\'ve been busy lately).',2)}}
 /* used to, the middle of something in the past, finished past */
 if(!kind&&!ask&&(pastV||pastT)){
  if(/^פעם /.test(he)&&!q&&main&&/^(live|work|study|have|like|love|play|know|teach)$/.test(main.en)&&pastV){kind='used';cue('used','פעם','״פעם גרנו…״, ״פעם עבדתי…״: מצב או הרגל שהיה ונגמר. used to + פועל: We used to live in Tel Aviv. (גם עבר פשוט, We lived, נכון.)',3)}
  else if(/(?<![א-ת])(פעם|כשהייתי|כשהיינו) /.test(he)&&(T.filter(w=>HEBE.test(w)).length&&T.some((w,i)=>HEBE.test(w)&&T[i+1]&&!/^(ב|ל|מ)/.test(T[i+1])&&heVerbOf(T[i+1]).length)||habT||has('נהגתי|נהגנו|נהג|נהגה'))){kind='used';cue('used','פעם הייתי…','״פעם הייתי…״, ״כשהייתי ילד הייתי…״: הרגל שהיה ונגמר. used to + פועל: I used to play football.',3)}
  else if(has('באמצע')||/(?<![א-ת])בזמן ש/.test(he)||has('פתאום')&&/(?<![א-ת])כש/.test(he)){kind='pastc';if(has('באמצע')&&!heInf(T[T.findIndex(w=>/באמצע$/.test(w))+1]||''))note='״הייתי באמצע ארוחת ערב״ באנגלית: I was in the middle of dinner. והחלק עם ״כש…״ בעבר פשוט: when he called.';cue('pastc','באמצע','״הייתי באמצע…״, ״בזמן ש…״: מה שהיה בתהליך ברגע מסוים בעבר. was / were + ing: I was cooking when you called.',3)}
  else if(be0>=0&&!T.slice(be0+1).some(w=>heVerbOf(w).length&&!/^(ב|ל|מ)/.test(w))&&!main){kind='was';cue('was',T[be0],'״הייתי עייף״, ״היה קר״: תיאור או מקום בעבר, בלי פעולה. was / were.',2)}
  else{kind='past';cue('past',pastT?(ago?ago[0]:(he.match(/אתמול|שלשום|בשבוע שעבר|בחודש שעבר|בשנה שעברה|בפעם הקודמת|בפעם שעברה|(19|20)\d\d/)||[''])[0]):'עבר','משהו שקרה ונגמר'+(pastT?', בזמן שכבר עבר':'')+'. past simple: הפועל בעבר (ed, או צורה חריגה). בשלילה ובשאלה did, והפועל חוזר לבסיס.',pastT?3:2)}}
 /* the future */
 if(!kind&&!ask&&(futT||futV||/(?<![א-ת])(הולך|הולכת|הולכים|הולכות) ל/.test(he)&&infAt>=0||has('מתכנן|מתכננת|מתכננים|עומד ל|עומדת ל|עומדים ל|החלטתי|החלטנו|מבטיח|מבטיחה|מבטיחים'))){
  if(has('מבטיח|מבטיחה|מבטיחים')){kind='will';cue('will','מבטיח','הבטחה: will. I promise I\'ll call.',3)}
  else if(/(?<![א-ת])(הולך|הולכת|הולכים|הולכות) ל/.test(he)&&infAt>=0||has('מתכנן|מתכננת|מתכננים|עומד ל|עומדת ל|עומדים ל|החלטתי|החלטנו')){kind='going';cue('going','הולך ל…','״אני הולך ל…״, ״מתכנן״, ״החלטתי״: תוכנית שכבר החלטת עליה. be + going to + פועל.',3)}
  else if(/(?<![א-ת])(אני חושב ש|אני חושבת ש|נראה לי ש|אני בטוח ש|אני בטוחה ש|אני מניח ש)/.test(he)||has('כנראה|בטח')){kind='will';cue('will','נראה לי','תחזית, מה שאתה חושב שיקרה: will. I think it will rain.',2)}
  else if(futT&&!futV){kind='going';cue('going',tEn||'מחר','תוכנית לעתיד שכבר מסודרת: be + going to (או be + ing: I\'m meeting Dana tomorrow).',2)}
  else{cue('will','עתיד','משפט על העתיד. באנגלית יש שתי דרכים, לפי מתי החלטת.',2);ask={q:'מתי החלטת על זה?',o:[['going','כבר קודם: זו תוכנית (going to)'],['will','עכשיו, תוך כדי דיבור, או שזו הבטחה או תחזית (will)']]}}}
 /* now, habits, have, there is, descriptions */
 if(!kind&&!ask){
  if(has('יש|אין')&&!/(?<![א-ת])(יש|אין) (לי|לך|לו|לה|לנו|לכם|להם)(?![א-ת])/.test(he)&&infAt<0){kind='thr';cue('thr','יש','״יש…״ על משהו שקיים במקום: there is / there are. (״יש לי״ זה משהו אחר: I have.)',2)}
  else if(/(?<![א-ת])(יש|אין) (לי|לך|לו|לה|לנו|לכם|להם)(?![א-ת])/.test(he)){kind='ps';verbs.unshift({en:'have',he:'יש',s:9});cue('ps','יש ל…','״יש לי״ באנגלית: I have (עם he / she / it: has). there is לא מתאים כאן, כי זה מספר מה שייך למישהו.',3)}
  else if(nowT&&!stateV(main)){kind='pc';cue('pc',(he.match(/עכשיו|כרגע|כעת|ברגע זה/)||['עכשיו'])[0],'משהו שקורה עכשיו, ברגע הזה: am / is / are + ing. בעברית ההווה אחד, ובאנגלית יש הבדל בין עכשיו להרגל.',3)}
  else if(tempT&&!stateV(main)&&main){kind='pc';cue('pc',(he.match(/השבוע|החודש|השנה|בתקופה הזאת|בתקופה האחרונה|בימים אלה|בינתיים|לאחרונה|בזמן האחרון/)||[''])[0],'משהו זמני, שקורה בתקופה הזאת: am / is / are + ing (I\'m studying a lot this month).',2)}
  else if(habT){kind='ps';if(has('אף פעם לא'))note='״אף פעם לא״ על הרגל: never בא לפני הפועל, בלי don\'t: I never eat meat.';cue('ps',(he.match(/ב?כל [א-ת]+|בדרך כלל|תמיד|לפעמים|לרוב|אף פעם לא|הרבה פעמים|פעם ב[א-ת]+/)||[''])[0],'הרגל, משהו שחוזר: present simple. הפועל לבד, ועם he / she / it מוסיפים s.',3)}
  else if(stateV(main)){kind='ps';cue('ps',main.he,`${main.en} הוא פועל של מצב (מה שיודעים, אוהבים, רוצים), ולכן present simple, גם כשזה נכון עכשיו. פעלים כאלה לא באים עם ing.`,2)}
  else if(!main&&T.length>=2&&(si!==null||sub||/^(זה|זאת|זו)$/.test(T[0]))){kind='be';cue('be','בלי פועל','אין כאן פעולה: תיאור, מקום או מקצוע. בעברית אין כאן מילה, ובאנגלית צריך am / is / are.',2)}
  else if(main){cue('ps',main.he,'יש כאן פועל בהווה. בעברית הווה אחד, ובאנגלית שתי צורות, לפי מה שאתה מתכוון.',1);ask={q:'מה אתה מתאר?',o:[['ps','משהו קבוע: הרגל, עובדה, מה שעושים בדרך כלל'],['pc','משהו שקורה עכשיו, או בתקופה הזאת בלבד']]}}}
 if(!kind&&!ask)ask={q:'על מה המשפט?',o:[['ps','הרגל או עובדה'],['pc','קורה עכשיו'],['past','קרה ונגמר'],['going','תוכנית לעתיד'],['pp','ניסיון בחיים, עד היום'],['ppc','התחיל בעבר ועדיין נמשך'],['be','תיאור או מקום, בלי פעולה'],['can','יכולת: יכול ל…']]};
 /* the verb that the engine builds: the infinitive after a modal or a plan, else the main verb */
 const k0=kind||(ask&&ask.o[0][0]);const modal=/^(can|could|should|must|mustnt|had|going|will|might|would|used|shh|if2|if3|want)$/.test(k0);
 const vOrder=modal&&lead?[lead].concat(verbs.filter(v=>v!==lead)):verbs.slice().sort((a,b)=>(a.lead?1:0)-(b.lead?1:0));
 let obj=null;{const m=he.match(/(?<![א-ת])(?:רוצה|רוצים|רוצות|רציתי) ?ש(אתה|את|אתם|הוא|היא|הם|הן|ת|י|נ)/);if(m)obj={'אתה':'you','את':'you','אתם':'you','הוא':'him','היא':'her','הם':'them','הן':'them','ת':'you','י':'him','נ':'us'}[m[1]]}
 const inf=lead&&main&&/^(want|like|love|try|need|hope|plan|decide|start|forget|remember|learn|prefer|promise)$/.test(main.en)&&!modal?lead.en:null;
 if(kind==='will'&&/(?<![א-ת])(חושב|חושבת|חושבים|נראה לי|בטוח|בטוחה|מניח|מבטיח|מבטיחה|מקווה) ?ש/.test(he)){const m=he.match(/(?<![א-ת])ש(אני|אתה|את|הוא|היא|אנחנו|אתם|הם|הן|זה)(?![א-ת])/);if(m){if(m[1]==='זה'){sub={w:'it',k:'he3',si:2,it:1};si=null}else{si=HEPRON[m[1]]===undefined?1:HEPRON[m[1]];sub=null}}}
 if(!cand.length&&/^(pp|ppc|used|past|if2|if3|wish)$/.test(kind||'')){const hv=/(?<![א-ת])(?:ש|ו|כש)?(היה|יש|יהיה|הייתה|היו) (לי|לך|לו|לה|לנו|לכם|להם)(?![א-ת])/.test(he);if(hv||T.some(w=>HEBE.test(w)))cand.push({en:hv?'have':'be',he:'היה',i:Math.max(0,T.findIndex(w=>/היה|הייתי|היית|הייתה|היינו|היו/.test(w))),lead:false,s:20})}
 if(!tEn&&durBare&&(pastV||kind==='past'))tEn='for '+heDurEn(durBare[1],durBare[2]);
 const never=has('אף פעם לא')&&!pastV;const brk=(()=>{const c=heNorm(raw).indexOf(',');const az=T.indexOf('אז');return c>0?heNorm(raw).slice(0,c).split(' ').length:az>0?az:T.length})();
 const v1=cand.find(v=>v.i<brk&&v.i>=0),v2=cand.find(v=>v.i>=brk);const mid=kind==='pastc'&&has('באמצע')&&!heInf(T[T.findIndex(w=>/באמצע$/.test(w))+1]||'');
 const haveIn=/(?<![א-ת])(יהיה|יש|היה|הייתה|היו|יהיו) (לי|לך|לו|לה|לנו|לכם|להם)(?![א-ת])/.test(he);const plural=/(?<![א-ת])(הרבה|שני|שתי|כמה|מספר)(?![א-ת])|[א-ת]{2,}(ים|ות)(?![א-ת])/.test(he.replace(/(?<![א-ת])(אנחנו|אנשים)/,''));
 return {he:String(raw).trim(),kind,ask,form:never&&form==='-'?'+':form,never,already:has('כבר')&&kind==='pp'&&pastV,just:has('בדיוק')&&kind==='pp',ger:main&&lead&&/^(finish|stop|enjoy|keep|mind|quit|practice|avoid)$/.test(main.en)?lead.en:null,obj,howLong,mid,plural,haveIn,v1:v1?v1.en:(haveIn&&brk>0?'have':null),v2:v2?v2.en:null,pastW:pastT||has('קודם|לפני כן'),shhm:/יכולתי|יכולת|יכולנו|יכל|היה אפשר/.test(he)?'could':'should',yet:has('עוד לא|עדיין לא'),q:qw,si,sub,inf,verbs:(modal&&lead?[lead].concat(cand.filter(v=>v!==lead)):cand.slice().sort((a,b)=>(a.lead?1:0)-(b.lead?1:0))).map(v=>v.en).filter((v,i,a)=>a.indexOf(v)===i).slice(0,5),time:tEn,cues,note}}

/* ---------- the English: which structure a sentence uses ---------- */
const GPSADJ='tired|bored|interested|excited|worried|married|surprised|scared|pleased|confused|stressed|relaxed|annoyed|amazed|shocked|disappointed|embarrassed|satisfied|organized|crowded|located|qualified|experienced|involved|retired|exhausted|frustrated|motivated|prepared|used|done|closed|engaged|divorced|dressed|injured|tied|stuck|gone|supposed|related|based|delighted|thrilled|impressed|overwhelmed|convinced|concerned|limited|advanced|detailed|complicated|talented|educated|skilled';
/* a verb in the past after who: went, saw, worked (not tired or interested after be) */
function gpsPastIn(s){const W=String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]/g,' ').split(/\s+/).filter(Boolean);for(let i=0;i<W.length;i++){const w=W[i],p=W[i-1]||'';if(/^(am|is|are|was|were|be|been|being|'m|'re|'s|get|gets|got|feel|feels|felt|look|looks|looked|seem|seems|seemed|sound|sounds|become|becomes|became|stay|stays|stayed|keep|keeps|have|has|had|'ve|'d|the|a|an|my|your|his|her|our|their|this|that|very|so|too|more|most|to|will|would|can|could|should|must|might|may|did|didn't)$/.test(p)||/'(m|re|s|ve|d)$/.test(p))continue;const nx=W[i+1]||'';if(w==='had'&&!(CKPPB[nx]||ckEdB(nx)||/^(been|to|just|already|never)$/.test(nx)))return true;if(w!=='was'&&w!=='were'&&w!=='had'&&(CKPB[w]&&CKPB[w]!==w||ckEdB(w)&&WBASE.has(ckEdB(w))||/^[a-z]{3,}ed$/.test(w)&&(/^(i|you|he|she|it|we|they|who)$/.test(p)||/^(the|my|your|his|her|our|their|this|that)$/.test(W[i-2]||'')&&!/^(with|for|of|in|on|at|by|to|from|about|very|so|more|most)$/.test(p))))return true}return false}
/* -ing words that describe (It was amazing): not a continuous tense */
const GPSING='amazing|interesting|boring|exciting|relaxing|surprising|tiring|annoying|confusing|disappointing|embarrassing|frightening|shocking|terrifying|charming|missing|outstanding|satisfying|depressing|refreshing|inspiring|challenging|rewarding|entertaining|fascinating|overwhelming|encouraging|frustrating|amusing|astonishing|convincing|demanding|exhausting|promising|touching|welcoming|willing|loving|caring|striking|upcoming|ongoing|existing|appealing|stunning|thrilling|worrying|puzzling|alarming|irritating|disgusting|pleasing|calming|interesting|good-looking|easygoing|outgoing';
function gpsEn(s){const t=(' '+String(s||'').toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]/g,' ')+' ').replace(/(\w)'(m|re|s|ve|ll|d) /g,"$1 '$2 ").replace(/\s+/g,' ');const r=x=>new RegExp(x).test(t);
 const PPF="(?:\\w+ed|been|gone|done|seen|known|had|made|taken|given|eaten|written|spoken|bought|brought|thought|told|sent|met|found|left|lost|paid|read|heard|come|become|run|begun|drunk|driven|flown|forgotten|got|gotten|grown|kept|slept|sold|spent|stood|sat|taught|understood|won|worn|broken|chosen|fallen|felt|held|said|shown|caught|built|stolen|cut|put|set|hurt|hit|shut|bitten|hidden|forgiven|frozen|ridden|risen|shaken|sung|sunk|stuck|struck|sworn|swept|swum|torn|thrown|woken|withdrawn|drawn|fed|fought|led|lent|meant|sought|shot|spun|split|spread)";
 const ifc=r(' (if|unless) ')&&!r(' (wonder|wondering|know|sure|ask|asked|see|check|whether) if ');
 if(r(' wish ')||r(' if only '))return r(' if only ')?'if3':'wish';
 if(r(" (would|wouldn't|'d|might|might not) (have|'ve) "+PPF+" ")||ifc&&r(" (had|'d|hadn't) "+PPF+" ")&&r(" (would|wouldn't|'d|could|couldn't|might) "))return 'if3';
 if(ifc&&r(" (would|wouldn't|'d|could|couldn't|might) "))return 'if2';
 if(ifc)return 'if1';
 if(r(" (should|shouldn't|could|couldn't) (have|'ve) "))return 'shh';
 if(r(' (was|were) born '))return 'born';
 if(r(" (mustn't|must not) "))return 'mustnt';
 if(r(" (must|can't|cannot|couldn't) be ")&&!(r(" (must|can't) be \\w+(ed|en|t) ")&&!r(" be ("+GPSADJ+") ")))return 'deduce';
 if(r(' had to '))return 'had';
 /* had + V3: before another moment in the past (the X-ray reads real texts, where it is common) */
 if(r(" (had|hadn't|had not) (just |already |never |not |ever |since )?"+PPF+" ")||r(" '?d (just |already |never )?(been|gone|done|seen|known|taken|given|eaten|written|spoken|forgotten|begun|driven|flown|broken|chosen|finished|left|told|started|decided|arrived) "))return 'ppf';
 if(r(" (might|may) ")||r("^ maybe ")&&!r(" (should|must|can|could|will|'ll|would|have to) "))return 'might';
 if(r(" (want|wants|wanted|asked|asks|ask|need|needs|told|tells|tell|like|invited|invite|reminded|remind|advised|advise|allow|allows|allowed|expect|expects|expected|encouraged|encourage|let) (me|you|him|her|us|them|the \\w+|my \\w+|\\w+) (not )?to "))return 'want';
 if(r(" (have|has|'ve|'s|haven't|hasn't) (just |already |never |ever |not |been )?been \\w+ing "))return 'ppc';
 if((r(" (have|has|'ve|haven't|hasn't) (just |already |never |ever |not |also |recently |always |often |sometimes |finally |still )?"+PPF+" ")||r("^ (have|has|haven't|hasn't) \\w+ (ever |never |just |already |not )?"+PPF+" "))&&!r(' (have|has) to ')&&!r(" (have|has) got ")||r(" (he|she) 's (just |already |never |not |always |ever )?(been|gone|left|seen|eaten|taken|given|written|bought|met|told|sent|forgotten|lost|found|broken|\\w+ed) ")&&!r(" 's ("+GPSADJ+") "))return 'pp';
 if(r(" (am|is|are|was|were|be|been|being|'m|'re|'s|isn't|aren't|wasn't|weren't) (not |never |always |often |usually |also |still |already |just )?"+PPF+" ")&&!r(" (am|'m|are|'re|is|'s|was|were|be|been|isn't|aren't|wasn't|weren't) (very |so |really |not |too |a bit )?("+GPSADJ+") ")&&!r(" (he|she) 's (\\w+ed|been|gone|done|seen|eaten|taken|left) "))return 'pas';
 if(r(" (was|were|wasn't|weren't) (\\w+ )?(?!(?:"+GPSING+") )\\w+ing "))return 'pastc';
 if(r(" (am|is|are|'m|'re|'s|isn't|aren't) (not )?going to "))return 'going';
 if(r(" (will|'ll|won't) "))return 'will';
 if(r(" (would|'d|wouldn't) ")&&!r(" 'd (better|rather) "))return 'would';
 if(r(" (used to|use to) "))return 'used';
 if(r(" (have to|has to|need to|needs to|must|don't have to|doesn't have to) "))return 'must';
 if(r(" (should|shouldn't|ought to|'d better) "))return 'should';
 if(r(" (could|couldn't|was able to|were able to) "))return 'could';
 if(r(" (can|can't|cannot|able to) "))return 'can';
 if(r(" there (is|are|'s|isn't|aren't) | (is|are) there "))return 'thr';
 if(r(" (am|is|are|'m|'re|'s|isn't|aren't) (not |still |always |just |really )?(?!(?:"+GPSING+") )\\w+ing "))return 'pc';
 if(r(" (was|were|wasn't|weren't) ")&&!gpsPastIn(s))return 'was';
 if(r(" (did|didn't) ")||gpsPastIn(s))return 'past';
 if(r(" (am|is|are|isn't|aren't|'m|'re) ")||r(" (it|that|he|she|there|what|who|where) 's "))return 'be';
 return 'ps'}
/* the structures that are the same plan, or a fine way to say it */
const GPSOK={ppf:['ppf'],ppc:['ppc','pp'],pp:['pp','ppc'],going:['going','pc','will'],will:['will','going'],pc:['pc'],ps:['ps'],past:['past','pastc','used'],pastc:['pastc','past'],used:['used','would','past'],was:['was','past'],be:['be','thr'],
 can:['can'],could:['could','can','past'],must:['must'],had:['had'],should:['should','must'],mustnt:['mustnt','can'],might:['might','will'],deduce:['deduce'],if1:['if1','will'],if2:['if2'],if3:['if3','wish'],wish:['wish'],shh:['shh'],pas:['pas'],born:['born'],want:['want'],thr:['thr','be'],would:['would','if2']};
const GPSNAME={ps:'present simple',pc:'present continuous',past:'past simple',pastc:'past continuous',pp:'present perfect',ppc:'present perfect continuous',going:'going to',will:'will',be:'am / is / are',was:'was / were',can:'can',could:'could',must:'have to',had:'had to',should:'should',mustnt:"mustn't",might:'might',deduce:'must be',if1:'If + הווה, will',if2:'If + עבר, would',if3:'If + had + V3, would have',wish:'I wish',shh:'should have / could have',pas:'סביל (be + V3)',born:'was born',want:'want + מי + to',thr:'there is',would:'would',used:'used to',ppf:'past perfect'};

/* the start of the sentence, built for who and the verb: the verb engine for its structures, and a formula for the rest */
function gpsVerb(en){en=String(en||'').trim().toLowerCase().replace(/[^a-z' ]/g,'');if(!en)return null;const w=en.split(' ');const b=w[0],r=w.slice(1).join(' ');const I=CKIRR[b];
 const p=b==='be'?'was':I?I.p:ckEd(b),pp=b==='be'?'been':I?I.pp:ckEd(b),R=r?' '+r:'';return {b:en,b0:b,p:p+R,pp:pp+R,ing:ing(b)+R,s3:s3(b)+R,r:''}}
function gpsCars(a,kind,si,sub,verb,verb2){const k=kind;if(!k)return null;let f=a.form;const S=sub?{w:sub.w,k:sub.k}:si==null&&/^(mustnt|should|can|must)$/.test(k)?ESUBJ[1]:ESUBJ[si==null?0:si];
 const he3=S.k==='he3',I=S.k==='i',W=S.w,Wc=W==='I'?'I':W.charAt(0).toUpperCase()+W.slice(1),Wl=W==='I'?'I':W.toLowerCase(),ob=x=>x==='I'?'I':x;
 const V=gpsVerb(verb),V2=gpsVerb(verb2),sub_=[Wc,'subj','מי'],rest=['…','rest','השאר'],tm=a.time?[[a.time,'time','זמן']]:[];
 const be=I?'am':he3?'is':'are',was=(I||he3)?'was':'were',have=he3?'has':'have';
 let c=null;
 if(ESTR[k]){if(!isBeSt(k)&&!V)return null;
  if(a.mid){c=[sub_,[was,'be','be בעבר'],['in the middle of','rest','באמצע'],rest]}
  else{const r=conj(k,f,S,isBeSt(k)?{r:''}:{b:V.b,p:V.p,pp:V.pp,r:''});c=r.cars.filter(x=>x[1]!=='time'&&!(x[1]==='rest'&&!x[0]));
   if(sub&&/\s/.test(W))c=c.map(x=>[x[0].toLowerCase().startsWith(W.toLowerCase()+"'")?x[0].replace(/'s$/,' is').replace(/'re$/,' are').replace(/'ve$/,' have'):x[0],x[1],x[2]]).flatMap(x=>/ (is|are|have)$/.test(x[0])&&x[1]!=='subj'?[[x[0].replace(/ (is|are|have)$/,''),'subj','מי'],[x[0].split(' ').pop(),x[1],x[2]]]:[x]);
   if((a.already||a.just)&&k==='pp'&&f==='+'){const vi=c.findIndex(x=>x[1]==='v3');if(vi>0)c.splice(vi,0,[a.just?'just':'already','time',a.just?'בדיוק':'כבר'])}
   if(a.ger&&!/^(can|should|must|going|will|would|used)$/.test(k))c.push([ing(a.ger),'ing','פועל + ing']);
   if(a.never&&k==='ps'&&f==='+'){const vi=c.findIndex(x=>x[1]==='v');if(vi>0)c.splice(vi,0,['never','time','אף פעם'])}
   if(a.inf&&!/^(can|should|must|going|will|would|used)$/.test(k))c.push(['to '+a.inf,'v','to + פועל']);
   if(a.yet&&k==='pp'&&f==='-'){c=[sub_,[he3?"hasn't":"haven't",'have','have + not'],[V.pp,'v3','צורה שלישית']];tm.splice(0,tm.length,['yet','time','עדיין'])}
   c.push(rest)}}
 else{const neg=f==='-',Q=f==='?',b=V?V.b:'…',pp=V?V.pp:'…';
  switch(k){
   case 'might':c=[sub_,[neg?'might not':'might','have','אולי'],[b,'v','פועל בבסיס'],rest];break;
   case 'could':c=Q?[['Could','have','could קפץ'],[ob(Wl),'subj','מי'],[b,'v','פועל בבסיס'],rest]:[sub_,[neg?"couldn't":'could','have','יכולתי'],[b,'v','פועל בבסיס'],rest];break;
   case 'had':c=Q?[['Did','do','did קפץ'],[ob(Wl),'subj','מי'],['have to','have','חובה'],[b,'v','פועל בבסיס'],rest]:[sub_,[neg?"didn't have to":'had to','have',neg?'לא הייתה חובה':'חובה בעבר'],[b,'v','פועל בבסיס'],rest];break;
   case 'mustnt':c=[sub_,["mustn't",'have','אסור'],[b,'v','פועל בבסיס'],rest];break;
   case 'shh':c=[sub_,[(a.shhm==='could'?'could':'should')+(neg?"n't":'')+' have','have',a.shhm==='could'?'היה אפשר':'היה נכון'],[pp,'v3','צורה שלישית'],rest];break;
   case 'deduce':c=[sub_,[neg?"can't be":'must be','be',neg?'אין מצב':'מסקנה'],rest];break;
   case 'born':c=[sub_,[was,'be','be בעבר'],['born','v3','נולד'],rest];break;
   case 'pas':{const S2=sub&&sub.it?{w:'it'}:S,pl=S.k==='pl'||a.plural&&!(sub&&sub.it);const w0=sub&&sub.it?'It':Wc;
    c=a.yet&&neg?[[w0,'subj','מה'],[pl?"haven't been":"hasn't been",'have','עוד לא'],[pp,'v3','צורה שלישית'],rest,['yet','time','עדיין']]:Q?[[pl?'Were':'Was','be','be קפץ'],[w0.toLowerCase()==='it'?'it':ob(Wl),'subj','מה'],[pp,'v3','צורה שלישית'],rest]:[[w0,'subj','מה'],[(pl?'were':'was')+(neg?"n't":''),'be','be בעבר'],[pp,'v3','צורה שלישית'],rest];break}
   case 'want':{const past=/רציתי|רצית|רצינו|רצה/.test(a.he);const w2=verb2||(verb&&verb!=='want'?verb:'…');c=[sub_,[neg?(past?"didn't want":he3?"doesn't want":"don't want"):past?'wanted':he3?'wants':'want','v','רוצה'],[a.obj||'you','obj','את מי'],['to '+w2,'v','to + פועל'],rest];break}
   case 'thr':{const past=/(?<![א-ת])(היה|הייתה|היתה|היו)(?![א-ת])/.test(a.he),pl=a.plural;const x=past?(pl?'were':'was'):(pl?'are':'is');c=Q?[[x.charAt(0).toUpperCase()+x.slice(1)+' there','be','קיים?'],rest]:[[(neg?'There '+x+"n't":pl||past?'There '+x:"There's"),'be','קיים'],rest];break}
   case 'if1':{const a1=gpsVerb(verb)||{s3:'is',b:'are'},b2=V2?V2.b:'…';c=[['If','q','אם'],[Wl==='I'?'I':Wl,'subj','מי'],[a1.b0==='be'?be:he3?a1.s3:a1.b,'v','הווה'],['…,','rest','השאר'],[ob(Wl)+"'ll",'have','will'],[b2,'v','פועל בבסיס'],rest];break}
   case 'if2':{const a1=gpsVerb(verb);const p1=!a1||a1.b0==='be'?'were':a1.p;c=[['If','q','אם'],[ob(Wl),'subj','מי'],[p1,'v2','עבר'],['…,','rest','השאר'],[ob(Wl)+"'d",'have','would'],[V2?V2.b:'…','v','פועל בבסיס'],rest];break}
   case 'if3':{const a1=gpsVerb(verb);c=[['If','q','אם'],[ob(Wl),'subj','מי'],['had','have','had'],[a1?a1.pp:'been','v3','צורה שלישית'],['…,','rest','השאר'],[ob(Wl)+"'d have",'have','would have'],[V2?V2.pp:'…','v3','צורה שלישית'],rest];break}
   case 'wish':{const a1=gpsVerb(verb);const past=a.pastW;c=[['I wish','v','הלוואי'],[ob(Wl),'subj','מי'],...(past?[['had','have','had'],[a1?a1.pp:'…','v3','צורה שלישית']]:[[!a1||a1.b0==='be'?'were':a1.p,'v2','עבר']]),rest];break}
   default:return null}
  if(k!=='want'&&k!=='if1'&&k!=='if2'&&k!=='if3')c=c.concat(tm)}
 if(ESTR[k])c=c.concat(tm);
 if(a.q&&HEQW[a.q]&&f==='?'&&ESTR[k]){const Q=HEQW[a.q].split(' / ')[0].split(' … ')[0];c[0]=[c[0][0]==='I'||/^I'/.test(c[0][0])?c[0][0]:c[0][0].charAt(0).toLowerCase()+c[0][0].slice(1),c[0][1],c[0][2]];c.unshift([Q,'q','מילת שאלה'])}
 const text=c.map(x=>x[0]).join(' ').replace(/ …,/g,' …,').replace(/\s+…$/,' …')+(f==='?'?'?':'');
 return {cars:c,text,rule:ESTR[k]?ERULE[k][f]:''}}

/* ---------- your own sentence as a train: every word gets the colour of its job ---------- */
function gpsTrain(en){const W=String(en||'').replace(/[.!?]+$/,'').split(/\s+/).filter(Boolean),out=[];let prev='';
 const push=(w,k,l)=>{if((k==='rest')&&out.length&&out[out.length-1][1]==='rest')out[out.length-1][0]+=' '+w;else out.push([w,k,l]);prev=k};
 W.forEach((w0,i)=>{const w=w0.toLowerCase().replace(/[,;:]$/,''),p=(W[i-1]||'').toLowerCase();
  if(i===0&&QW.has(w))return push(w0,'q','מילת שאלה');
  if(/^(i|you|he|she|it|we|they)$/.test(w))return push(w0,'subj','מי');
  if(/^(i'm|you're|he's|she's|it's|we're|they're|that's|there's)$/.test(w))return push(w0,'be','מי + be');
  if(/^(i've|you've|we've|they've|i'd|you'd|he'd|she'd|we'd|they'd|i'll|you'll|he'll|she'll|we'll|they'll|it'll)$/.test(w))return push(w0,'have','מי + עוזר');
  if(/^(am|is|are|was|were|be|been|being|isn't|aren't|wasn't|weren't)$/.test(w))return push(w0,'be','be');
  if(/^(do|does|did|don't|doesn't|didn't)$/.test(w))return push(w0,'do','do');
  if(/^(have|has|had|haven't|hasn't|hadn't)$/.test(w)&&!/^(to)$/.test((W[i+1]||'').toLowerCase())&&(CKPPB[(W[i+1]||'').toLowerCase()]||ckEdB((W[i+1]||'').toLowerCase())||/^(been|just|already|never|ever|not)$/.test((W[i+1]||'').toLowerCase())))return push(w0,'have','have');
  if(CKMOD.has(w)||/^(might|may|must|mustn't|ought)$/.test(w))return push(w0,'have','עוזר');
  if(/^(yesterday|today|tomorrow|now|tonight|ago|always|usually|often|sometimes|never|already|yet|just|still|ever|recently|soon|later|lately|before)$/.test(w))return push(w0,'time','זמן');
  if(/^(every|last|next|this)$/.test(w)&&/^(day|morning|evening|night|week|month|year|weekend|time|summer|winter|sunday|monday|tuesday|wednesday|thursday|friday|saturday)$/.test((W[i+1]||'').toLowerCase().replace(/[,.]$/,''))){out.push([w0+' '+W[i+1],'time','זמן']);W[i+1]='';prev='time';return}
  if(/^(for|since)$/.test(w)&&/^(\d+|a|an|two|three|four|five|six|seven|eight|nine|ten|many|several|a few|years|months|weeks|days|hours|ages|long|the|last|this|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|\d{4}|morning|yesterday)$/.test((W[i+1]||'').toLowerCase().replace(/[,.]$/,''))){let ph=w0;let j=i+1;while(j<W.length&&j<i+4&&/^(\d+|a|an|two|three|four|five|six|seven|eight|nine|ten|many|several|few|half|years?|months?|weeks?|days?|hours?|minutes?|ages|long|time|the|last|this|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|\d{4}|morning|yesterday|and)$/.test(W[j].toLowerCase().replace(/[,.]$/,''))&&!(/^and$/i.test(W[j])&&(/,$/.test(W[j-1])||!/^(a|half)$/i.test(W[j+1]||'')))){ph+=' '+W[j];W[j]='';j++}out.push([ph,'time',w==='for'?'משך':'מאז']);prev='time';return}
  if(!w)return;
  if(/ing$/.test(w)&&/^(be|have)$/.test(prev)||/ing$/.test(w)&&/^(am|is|are|was|were|been|'m|'re|'s)$/.test(p))return push(w0,'ing','ing');
  if(prev==='have'&&(CKPPB[w]||ckEdB(w)))return push(w0,'v3','צורה שלישית');
  if(prev==='be'&&/^(been|be|was|were|is|are|am)$/.test(p)&&(CKPPB[w]||ckEdB(w))&&!new RegExp('^('+GPSADJ+')$').test(w))return push(w0,'v3','צורה שלישית');
  if(/^(subj|do|have|be)$/.test(prev)||p==='to'||p==='never'){if(CKPB[w]&&CKPB[w]!==w||ckEdB(w)&&WBASE.has(ckEdB(w))&&!/^(be|have)$/.test(prev))return push(w0,'v2','עבר');if(WBASE.has(w)||WBASE.has(b3w(w))||CKIRR[w])return push(w0,'v',prev==='subj'&&WBASE.has(b3w(w))&&w!==b3w(w)?'פועל + s':'פועל')}
  if(w==='to'&&WBASE.has((W[i+1]||'').toLowerCase()))return push(w0,'rest','to');
  push(w0,'rest','השאר')});
 return out.map(x=>x[1]==='rest'&&x[2]==='השאר'?[x[0],'rest','…']:x)}
const b3w=w=>WS[w]||S3B[w]||w;

/* why, when the structure came from the answer to a question */
const GPSWHY={had:'עשית את זה כי היית חייב: חובה בעבר. had to + פועל: I had to call her. (בשלילה: I didn\'t have to.)',
 shh:'לא עשית, וחבל: חרטה על העבר. should have + V3: I should have called her. (על הזדמנות שפספסת: could have + V3.)',
 could:'הצלחת, זה היה אפשרי: could + פועל (I could come). על פעם אחת שהצלחת אומרים גם was able to.',
 if2:'דמיון על עכשיו או על העתיד: זה לא המצב. If + עבר, ובחלק השני would + פועל: If I were rich, I would buy a house.',
 if3:'דמיון על העבר: מה היה קורה אילו. If + had + V3, ובחלק השני would have + V3: If I had known, I would have come.',
 going:'תוכנית שכבר החלטת עליה לפני שדיברת: be + going to + פועל.',will:'החלטה של הרגע, הבטחה או תחזית: will + פועל. אותו will לכל מי שעושה.',
 ps:'משהו קבוע: הרגל, עובדה, מה שעושים בדרך כלל. present simple: הפועל לבד, ועם he / she / it מוסיפים s.',pc:'משהו שקורה עכשיו, או רק בתקופה הזאת. am / is / are + ing.',
 past:'קרה ונגמר: past simple.',pp:'ניסיון בחיים, עד היום, בלי זמן מסוים: have + V3.',ppc:'התחיל בעבר ועדיין נמשך: have been + ing, עם for או since.',be:'תיאור, מקום או מקצוע, בלי פעולה: am / is / are.',can:'יכולת: can + פועל, בלי to.'};
/* ---------- the screen ---------- */
let GP=null;
const GPEX=['אני גר בגדרה כבר שלוש שנים','אתמול נשארתי בבית עם הבת שלי','אם יהיה לי זמן, אני אלמד פייתון','עוד לא סיימתי את הפרויקט','הייתי צריך להתקשר אליו','הלוואי שהייתי יודע את זה קודם','מחר אני הולך להתחיל קורס חדש','אני לא יודע לשחות','כדאי לך לנוח קצת','פעם עבדתי כמורה','אף פעם לא הייתי ביפן','הבית נבנה לפני מאה שנה'];
function gpsStart(he){const a=gpsRead(he);GP={he,a,k:null,si:a.sub?null:a.si,sub:a.sub,v:'',v2:'',r:null,try:''};if(a.kind)gpsPick(a.kind)}
/* the verbs that the chosen structure needs: two clauses for if, the second verb for want */
function gpsPick(k){const a=GP.a;GP.k=k;GP.r=null;GP.v=(/^(if1|if2|if3|wish)$/.test(k)?a.v1:a.verbs[0])||'';GP.v2=k==='want'?(a.verbs.find(v=>v!=='want')||''):/^(if1|if2|if3)$/.test(k)?a.v2||'':''}
function gpsNeedV(k){return !/^(be|was|thr|deduce|born)$/.test(k)}
function gpsMark(he,cues){let h=esc(he);cues.map(c=>c.t).filter(t=>t&&t.length>1&&!/[a-z]/.test(t)).sort((a,b)=>b.length-a.length).forEach(t=>{const e=esc(t);if(h.includes(e))h=h.replace(e,`<mark>${e}</mark>`)});return h}
function gpsHTML(){if(!GP)return '';const a=GP.a,k=GP.k,K=k&&gpsK(k,a);let h=`<div class="card gps" id="gpsc"><div class="gpsh">${trolley('think',{cls:'sm'})}<div><span class="mut small">אמרת:</span><p class="gpshe">${gpsMark(GP.he,a.cues)}</p></div></div>`;
 if(!k&&a.ask){h+=`<div class="gpsq"><h3>${esc(a.ask.q)}</h3>${a.cues.filter(c=>c.why).map(c=>`<p class="small">${fmt(c.why)}</p>`).join('')}<div class="opts">${a.ask.o.map(([kk,l])=>`<button data-act="gpsk" data-k="${kk}"><b>${esc(GPSNAME[kk]||kk)}</b><span class="small mut">${esc(l)}</span></button>`).join('')}</div></div></div>`;return h}
 if(!K)return h+'</div>';
 const why=a.ask?[GPSWHY[k]||K.n]:a.cues.filter(c=>c.k===k||a.cues.length===1).map(c=>c.why).concat(a.note?[a.note]:[]);
 h+=`<div class="gpsk"><span class="kicker">המבנה</span><h2><bdi dir="ltr">${esc(GPSNAME[k]||K.s)}</bdi></h2><p class="mut">${esc(K.n)}</p></div>`;
 if(why.length)h+=`<div class="gpsw"><h3>למה?</h3>${why.map(x=>`<p>${fmt(x)}</p>`).join('')}</div>`;
 if(a.ask&&a.ask.o.some(o=>o[0]===k))h+=`<button class="ghost small" data-act="gpsre">לבחור תשובה אחרת לשאלה</button>`;
 const subs=ESUBJ.map((s,i)=>[String(i),s.w]).concat(a.sub?[['s',a.sub.w]]:[]),curS=GP.sub?'s':String(GP.si==null?(k==='mustnt'||k==='should'||k==='can'?1:0):GP.si);
 if(!/^(thr|pas)$/.test(k)||k==='pas'&&!(a.sub&&a.sub.it))h+=`<h3 class="gpsl">מי?</h3><div class="filters" role="group" style="flex-wrap:wrap">${subs.map(([v,l])=>`<button data-act="gpss" data-v="${v}" aria-pressed="${v===curS}">${esc(l)}</button>`).join('')}</div>`;
 if(gpsNeedV(k)){const vs=a.verbs.slice(0,4);h+=`<h3 class="gpsl">${/^(if1|if2|if3)$/.test(k)?'הפועל בחלק של If':'הפועל באנגלית'}</h3><div class="row" style="flex-wrap:wrap;gap:6px">${vs.map(v=>`<button class="chip en${v===GP.v?' on':''}" data-act="gpsv" data-v="${esc(v)}">${esc(v)}</button>`).join('')}<input id="gpsV" dir="ltr" class="gpsin" placeholder="${vs.length?'פועל אחר':'למשל: live, work'}" value="${vs.includes(GP.v)?'':esc(GP.v)}" autocomplete="off" spellcheck="false" aria-label="הפועל באנגלית"></div>`;
  if(/^(if1|if2|if3|want)$/.test(k))h+=`<h3 class="gpsl">${k==='want'?'מה הוא יעשה?':'הפועל בחלק השני'}</h3><input id="gpsV2" dir="ltr" class="gpsin" value="${esc(GP.v2)}" placeholder="למשל: come, call" autocomplete="off" spellcheck="false" aria-label="הפועל השני">`}
 const b=gpsCars(a,k,GP.sub?null:GP.si,GP.sub,GP.v,GP.v2);
 h+=`<div class="gpsb"><h3>ככה מתחילים</h3>${b?carsHTML(b.cars):`<p class="mut">בחר או כתוב את הפועל באנגלית, והרכבת תיבנה.</p>`}${GPSX[k]?`<p class="formula"><bdi dir="ltr">${esc(K.s)}</bdi></p>`:''}${b&&b.rule?`<p class="small">${fmt(b.rule)}</p>`:''}<p class="small mut">ה־… הוא החלק שאתה משלים: מה, עם מי, איפה.</p></div>`;
 const T=TM[K.tool],ex=T?((T.examples||[]).filter(e=>e.r)[0]||(T.examples||[])[0]):null;
 if(ex)h+=`<div class="gpse"><span class="mut small">משפט מהקורס עם אותו מבנה:</span><div class="ex">${playBtn(ex.e)}<div class="t"><div class="e">${esc(ex.e.replace(/[{}]/g,''))}</div><div class="h">${esc(ex.h)}</div></div></div>${T?`<a class="small" href="#tool-${T.id}">ללמוד את זה: ${esc(T.name)}</a>`:''}</div>`;
 else if(GPSX[k]&&GPSX[k].f)h+=`<div class="gpse"><span class="mut small">דוגמה:</span><div class="ex">${playBtn(GPSX[k].f)}<div class="t"><div class="e">${esc(GPSX[k].f)}</div></div></div></div>`;
 h+=`<div class="gpst"><h3>עכשיו אתה: כל המשפט באנגלית</h3><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea id="gpsT" rows="2" dir="ltr" placeholder="Your sentence" autocomplete="off" spellcheck="false">${esc(GP.try)}</textarea>${micBtn('gpsT')}</div><button class="btn wide" data-act="gpscheck" style="margin-top:8px">לבדוק</button></div>`;
 if(GP.r)h+=gpsResHTML();
 return h+'</div>'}
function gpsResHTML(){const r=GP.r,K=gpsK(GP.k,GP.a);const ok=(GPSOK[GP.k]||[GP.k]).includes(r.st);let h=`<div class="gpsr" id="gpsr"><h3>מה בנית</h3>${carsHTML(gpsTrain(r.en))}`;
 h+=ok?`<p class="cku ok">${r.st===GP.k?'השתמשת במבנה שתכננו':'גם זה מבנה נכון לזה'}: <bdi dir="ltr">${esc(GPSNAME[r.st]||r.st)}</bdi>.</p>`:`<p class="cku">תכננו <bdi dir="ltr">${esc(GPSNAME[GP.k]||K.s)}</bdi>, אבל המשפט שלך בנוי כמו <bdi dir="ltr">${esc(GPSNAME[r.st]||r.st)}</bdi>. ${esc(gpsDiff(GP.k,r.st))}</p>`;
 h+=ckHTML(r.ck,{note:false});
 const keep=r.ck.fixed&&r.ck.fixed!==r.en?r.ck.fixed:r.en;
 h+=`<div class="row" style="margin-top:12px;flex-wrap:wrap">${GP.saved?`<p class="small" style="color:var(--teal)">נשמר ברשימה שלך, ויחזור אליך בחימום.</p>`:`<button class="btn wide" data-act="gpssave">${r.ck.fixed&&r.ck.fixed!==r.en?'לשמור את המשפט המתוקן':'לשמור למשפטים שלי'}</button>`}<button class="ghost wide" data-act="gpsnew">משפט חדש</button></div>${GP.saved?'':`<p class="small mut">יישמר: <bdi dir="ltr">${esc(keep)}</bdi></p>`}${bdHTML(keep)}</div>`;
 return h}
/* what is different between the plan and what was built, in one sentence */
function gpsDiff(plan,got){const T=k=>(ESTR[k]&&ESTR[k].n)||(GPSX[k]&&GPSX[k].n)||'';return T(got)?`המבנה הזה אומר ״${T(got)}״, ומה שרצית להגיד הוא ״${T(plan)}״. אם התכוונת למה שבנית, הכול בסדר. אם לא, נסה עם המבנה שלמעלה.`:`נסה לבנות את המשפט לפי הרכבת שלמעלה.`}
function gpsCheck(){const f=$('#gpsT'),v=(f&&f.value||'').trim();if(!v){toast('כתוב או אמור את המשפט באנגלית.');return}if(MICUSED)addSpoken();
 GP.try=v;const ck=ckRun(v,(gpsK(GP.k,GP.a)||{}).tool);GP.r={en:v,st:gpsEn(v),ck};GP.saved=false;sfx(ck.issues.some(x=>!x.soft)?'tap':'clack');renderGps();const r=$('#gpsr');if(r)r.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})}
function gpsSave(){if(!GP||!GP.r)return;const r=GP.r,en=r.ck.fixed&&r.ck.fixed!==r.en?r.ck.fixed:r.en,K=gpsK(GP.k,GP.a),T=TM[K.tool];const l0=T?flLv(K.tool):0;
 const why=GP.a.cues.map(c=>c.why).concat(GP.a.note?[GP.a.note]:[]).join(' ');
 storeMine(GP.he,{english:en,alternatives:[],parts:bd(en).map(([k,t])=>({part:k,why:t})),explanation:`המבנה: ${GPSNAME[GP.k]||K.s} (${K.n}). ${why}`,more:T?(T.examples||[]).filter(e=>e.r).slice(0,2).map(e=>({en:e.e.replace(/[{}]/g,''),he:e.h})):[],tool:K.tool||'other'});if(T)flWatch(K.tool,l0);
 if(GP.pid){MINE=MINE.filter(x=>x.id!==GP.pid);saveMine();GP.pid=null}GP.saved=true;if(cur==='mine'){render();const r=$('#gpsr');if(r)r.scrollIntoView({block:'start'})}}
function renderGps(){const b=$('#mbox');if(b)b.innerHTML=gpsHTML()}
/* reading the boxes before a change: the verb that was typed stays */
function gpsSync(){const v=$('#gpsV'),v2=$('#gpsV2'),t=$('#gpsT');if(v&&v.value.trim())GP.v=v.value.trim().toLowerCase();if(v2)GP.v2=v2.value.trim().toLowerCase();if(t)GP.try=t.value}
