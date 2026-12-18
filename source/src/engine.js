/* ---------- the verb engine ----------
   Builds the train of a structure (present simple, now, past, have + V3, will, can…) for a subject, a verb and a form
   (+ statement, - negative, ? question). Used by the grammar compass and by the transformation game. */
const ESUBJ=[{w:'I',k:'i'},{w:'you',k:'you'},{w:'he',k:'he3'},{w:'she',k:'he3'},{w:'we',k:'pl'},{w:'they',k:'pl'}];
const EVERB=[
 {b:'work',p:'worked',pp:'worked',r:'from home',h:'לעבוד'},{b:'drink',p:'drank',pp:'drunk',r:'coffee',h:'לשתות'},
 {b:'go',p:'went',pp:'been',r:'to the gym',h:'ללכת'},{b:'watch',p:'watched',pp:'watched',r:'the news',h:'לצפות'},
 {b:'cook',p:'cooked',pp:'cooked',r:'dinner',h:'לבשל'},{b:'study',p:'studied',pp:'studied',r:'English',h:'ללמוד'},
 {b:'play',p:'played',pp:'played',r:'basketball',h:'לשחק'},{b:'call',p:'called',pp:'called',r:'the office',h:'להתקשר'},
 {b:'take',p:'took',pp:'taken',r:'the bus',h:'לנסוע (לקחת)'},{b:'eat',p:'ate',pp:'eaten',r:'breakfast',h:'לאכול'},
 {b:'read',p:'read',pp:'read',r:'a book',h:'לקרוא'},{b:'write',p:'wrote',pp:'written',r:'emails',h:'לכתוב'},
 {b:'drive',p:'drove',pp:'driven',r:'to work',h:'לנהוג'},{b:'meet',p:'met',pp:'met',r:'friends',h:'לפגוש'},
 {b:'buy',p:'bought',pp:'bought',r:'groceries',h:'לקנות'},{b:'make',p:'made',pp:'made',r:'lunch',h:'להכין'}];
/* what comes after be: there is no verb in these sentences. The same number of entries as EVERB, so a task key works for both. */
const EBE=[{r:'tired',h:'עייף'},{r:'at home',h:'בבית'},{r:'late',h:'מאחר'},{r:'ready',h:'מוכן'},{r:'hungry',h:'רעב'},{r:'at work',h:'בעבודה'},{r:'busy',h:'עסוק'},{r:'in Tel Aviv',h:'בתל אביב'},
 {r:'sick',h:'חולה'},{r:'nervous',h:'לחוץ'},{r:'in a meeting',h:'בפגישה'},{r:'happy',h:'שמח'},{r:'outside',h:'בחוץ'},{r:'cold',h:'קר לו'},{r:'at the airport',h:'בשדה התעופה'},{r:'angry',h:'כועס'}];
const isBeSt=st=>st==='be'||st==='was';
/* n = what you want to say; t = the time words that go with it; u = the unit that teaches it; tl = its place on the timeline */
const ESTR={
 be:{n:'תיאור, מקום או מקצוע: בלי פעולה',s:'am, is, are',t:{'+':'','-':'','?':''},u:'u1a'},
 was:{n:'תיאור או מקום, בעבר',s:'was, were',t:{'+':'yesterday','-':'yesterday','?':'yesterday'},u:'u2a',tl:'past'},
 ps:{n:'משהו שחוזר, או נכון תמיד',s:'present simple',t:{'+':'every day','-':'every day','?':'every day'},u:'u1b',tl:'habit'},
 pc:{n:'קורה עכשיו, או בתקופה הזאת',s:'present continuous',t:{'+':'right now','-':'right now','?':'right now'},u:'u2b',tl:'now'},
 past:{n:'קרה ונגמר, בזמן מסוים',s:'past simple',t:{'+':'yesterday','-':'yesterday','?':'yesterday'},u:'u2a',tl:'past'},
 pastc:{n:'היה באמצע, ברגע מסוים בעבר',s:'past continuous',t:{'+':"at eight o'clock",'-':"at eight o'clock",'?':"at eight o'clock"},u:'u6b',tl:'pastint'},
 pp:{n:'מתישהו בחיים, עד עכשיו',s:'present perfect',t:{'+':'before','-':'','?':''},u:'u3',tl:'life'},
 ppc:{n:'התחיל בעבר ועדיין נמשך',s:'present perfect continuous',t:{'+':'for two hours','-':'for long','?':'for long'},u:'u3',tl:'dur'},
 going:{n:'תוכנית שכבר החלטתי עליה',s:'going to',t:{'+':'tomorrow','-':'tomorrow','?':'tomorrow'},u:'u2c',tl:'future'},
 will:{n:'החלטה עכשיו, הבטחה או תחזית',s:'will',t:{'+':'tomorrow','-':'tomorrow','?':'tomorrow'},u:'u2c',tl:'future'},
 can:{n:'יכולת או אפשרות',s:'can',t:{'+':'','-':'','?':''},u:'u1e'},
 should:{n:'עצה',s:'should',t:{'+':'','-':'','?':''},u:'u2f'},
 must:{n:'חובה',s:'have to',t:{'+':'','-':'','?':''},u:'u2f'},
 would:{n:'דמיון: לא באמת, או לא עכשיו',s:'would',t:{'+':'','-':'','?':''},u:'u3d',tl:'unreal'},
 used:{n:'הרגל בעבר, שכבר לא קיים',s:'used to',t:{'+':'','-':'','?':''},u:'u3c',tl:'pasthabit'}};
const ESTR_ORDER=['be','was','ps','pc','past','pastc','pp','ppc','going','will','can','should','must','would','used'];
const ERULE={
 be:{'+':'am, is או are אחרי מי שמדברים עליו, ואז התיאור או המקום. בעברית אין כאן מילה.','-':'not מיד אחרי am, is או are: I\'m not, she isn\'t, they aren\'t. בלי do.','?':'am, is או are קופצים לפני מי ששואלים עליו. בלי do.'},
 was:{'+':'was עם I, he, she, it. were עם you, we, they.','-':'not אחרי was או were: wasn\'t, weren\'t. בלי did.','?':'was או were קופצים קדימה. בלי did.'},
 ps:{'+':'הפועל לבד, בלי קרונות. עם he, she, it מוסיפים s.','-':"don't או doesn't, ואחריו הפועל בבסיס. ה־s עוברת ל־does.",'?':'Do או Does קופץ קדימה, והפועל בבסיס.'},
 pc:{'+':'am, is או are, ואחריו הפועל עם ing.','-':'not מיד אחרי be.','?':'be קופץ לפני מי שעושה.'},
 past:{'+':'הפועל בצורת עבר: ed, או צורה חריגה.','-':"didn't ואחריו הפועל בבסיס: did כבר אומר ״עבר״.",'?':'Did קופץ קדימה, והפועל בבסיס.'},
 pastc:{'+':'was או were, ואחריו הפועל עם ing: באמצע, ברגע בעבר.','-':'not אחרי was או were.','?':'was או were קופץ קדימה.'},
 pp:{'+':'have או has, ואחריו הצורה השלישית. בלי זמן מוגדר.','-':'never בין have לבין הצורה השלישית, בלי not.','?':'Have או Has קופץ קדימה, ו־ever לפני הצורה השלישית.'},
 ppc:{'+':'have been ואחריו ing, ומשך הזמן עם for או since.','-':"haven't או hasn't been, ואחריו ing.",'?':'Have או Has קופץ קדימה, ואחריו been ו־ing.'},
 going:{'+':'be + going to, ואחריו הפועל בבסיס.','-':'not אחרי be, לפני going to.','?':'be קופץ קדימה, ואחריו going to.'},
 will:{'+':'will ואחריו הפועל בבסיס. אותו will לכל מי שעושה.',"-":"won't (will not) ואחריו הפועל בבסיס.",'?':'Will קופץ קדימה, לפני מי שעושה.'},
 can:{'+':'can ואחריו הפועל בבסיס, בלי to ובלי s.','-':"can't ואחריו הפועל בבסיס.",'?':'Can קופץ קדימה, לפני מי שעושה.'},
 should:{'+':'should ואחריו הפועל בבסיס, בלי to.','-':"shouldn't ואחריו הפועל בבסיס.",'?':'Should קופץ קדימה, לפני מי שעושה.'},
 must:{'+':'have to (או has to) ואחריו הפועל בבסיס.','-':"don't או doesn't have to: אין חובה, לא איסור.",'?':'Do או Does קופץ קדימה, ואחריו have to.'},
 would:{'+':'would ואחריו הפועל בבסיס: מצב דמיוני (בדרך כלל עם If + עבר).','-':"wouldn't ואחריו הפועל בבסיס.",'?':'Would קופץ קדימה, לפני מי שעושה.'},
 used:{'+':'used to ואחריו הפועל בבסיס: פעם, וכבר לא.','-':"didn't use to: did לוקח את העבר, ולכן use בלי d.",'?':'Did קופץ קדימה, ואחריו use to.'}};
const ESHIFT={be:['was'],was:['be'],ps:['past','pc','going'],pc:['ps','pastc'],past:['ps','pp'],pastc:['past'],pp:['past'],ppc:['pp'],going:['will'],will:['going'],can:['should'],should:['must'],must:['should'],would:['will'],used:['ps']};
const ESHIFTH={be:'כמשהו שנכון עכשיו',was:'כמשהו שהיה נכון אתמול (yesterday)',ps:'כהרגל, שחוזר (every day)',pc:'כמשהו שקורה עכשיו (right now)',past:'כמשהו שקרה אתמול (yesterday)',pastc:"כמשהו שהיה באמצע, ברגע בעבר (at eight o'clock)",pp:'כניסיון בחיים, עד עכשיו (before)',ppc:'כמשהו שעדיין נמשך כבר שעתיים (for two hours)',going:'כתוכנית למחר שכבר החלטת עליה (going to)',will:'כהבטחה או החלטה למחר (tomorrow)',can:'כיכולת (can)',should:'כעצה (should)',must:'כחובה (have to)',would:'כדמיון (would)',used:'כהרגל בעבר שכבר נגמר (used to)'};
/* which tool practices which structure, so the transformation game can join that tool's practice */
const TOOL_ENG={be1:'be',beq:'be',just:'pp',yet:'pp',ps:'ps',psn:'ps',doq:'ps',whq:'ps',pst:'past',pstq:'past',pc:'pc',pcs:'pc',ever:'pp',past:'past',dur:'ppc',gt:'going',wil:'will',can:'can',canr:'can',must:'must',shd:'should',if2:'would',usd:'used',stry:'pastc',psc:'pastc'};
const TIME_DEFAULT={ps:'habit',psn:'habit',ever:'life',dur:'dur',past:'past'};
const TL={habit:'הרגל או עובדה: חוזר, או נכון תמיד',now:'עכשיו, בתהליך (או בתקופה הזאת)',past:'קרה ונגמר, בזמן מסוים בעבר',pastint:'היה באמצע, ברגע מסוים בעבר',life:'מתישהו בחיים, עד עכשיו (בלי זמן)',dur:'התחיל בעבר ועדיין נמשך',future:'בעתיד: תוכנית, החלטה או תחזית',unreal:'דמיון: לא אמיתי, או לא עכשיו',pasthabit:'הרגל בעבר שכבר לא קיים',regret:'חרטה או דמיון על העבר: איך זה היה יכול להיות אחרת'};

function conj(st,form,si,vi){const S=typeof si==='object'?si:ESUBJ[si],V=typeof vi==='object'?vi:EVERB[vi];const he=S.k==='he3',I=S.k==='i';
 const be=I?'am':he?'is':'are',bec=I?"I'm":S.w+(he?"'s":"'re"),was=(I||he)?'was':'were',have=he?'has':'have';
 const cap=w=>w.charAt(0).toUpperCase()+w.slice(1),sub=[S.w,'subj','מי'];
 const vb=[V.b,'v','פועל בבסיס'],vi_=[ing(V.b),'ing','בתהליך'];
 const beNeg=I?"I'm not":S.w+(he?" isn't":" aren't");
 let c;
 switch(st){
  case 'be':c=form==='+'?[[bec,'be','מי + be']]:form==='-'?[[beNeg,'be','מי + be + not']]:[[cap(be),'be','be קפץ'],sub];break;
  case 'was':c=form==='+'?[sub,[was,'be','be בעבר']]:form==='-'?[sub,[was+"n't",'be','be בעבר + not']]:[[cap(was),'be','be בעבר קפץ'],sub];break;
  case 'ps':c=form==='+'?[sub,[he?s3(V.b):V.b,'v',he?'פועל + s':'הפועל לבד']]:form==='-'?[sub,[he?"doesn't":"don't",'do',he?'does + not':'do + not'],vb]:[[he?'Does':'Do','do','קפץ קדימה'],sub,vb];break;
  case 'pc':c=form==='+'?[[bec,'be','מי + be'],vi_]:form==='-'?[[beNeg,'be','מי + be + not'],vi_]:[[cap(be),'be','be קפץ'],sub,vi_];break;
  case 'past':c=form==='+'?[sub,[V.p,'v2','צורת עבר']]:form==='-'?[sub,["didn't",'do','did + not'],vb]:[['Did','do','did קפץ'],sub,vb];break;
  case 'pastc':c=form==='+'?[sub,[was,'be','be בעבר'],vi_]:form==='-'?[sub,[was+"n't",'be','be בעבר + not'],vi_]:[[cap(was),'be','be בעבר קפץ'],sub,vi_];break;
  case 'pp':{const hv=he?[sub,['has','have','has']]:[[S.w+"'ve",'have','מי + have']];const pp=[V.pp,'v3','צורה שלישית'];
   c=form==='+'?hv.concat([pp]):form==='-'?hv.concat([['never','adv','אף פעם'],pp]):[[cap(have),'have','have קפץ'],sub,['ever','adv','אי פעם'],pp];break}
  case 'ppc':{const hv=he?[sub,['has','have','has']]:[[S.w+"'ve",'have','מי + have']];
   c=form==='+'?hv.concat([['been','v3','been'],vi_]):form==='-'?[sub,[have+"n't",'have','have + not'],['been','v3','been'],vi_]:[[cap(have),'have','have קפץ'],sub,['been','v3','been'],vi_];break}
  case 'going':c=form==='+'?[[bec,'be','מי + be'],['going to','ing','תוכנית'],vb]:form==='-'?[[beNeg,'be','מי + be + not'],['going to','ing','תוכנית'],vb]:[[cap(be),'be','be קפץ'],sub,['going to','ing','תוכנית'],vb];break;
  case 'will':c=form==='+'?[[S.w+"'ll",'have','מי + will'],vb]:form==='-'?[sub,["won't",'have','will + not'],vb]:[['Will','have','will קפץ'],sub,vb];break;
  case 'can':case 'should':case 'would':{const m=st,neg={can:"can't",should:"shouldn't",would:"wouldn't"}[st];c=form==='+'?[sub,[m,'have',st==='can'?'יכול':st==='should'?'כדאי':'דמיון'],vb]:form==='-'?[sub,[neg,'have',m+' + not'],vb]:[[cap(m),'have',m+' קפץ'],sub,vb];break}
  case 'must':c=form==='+'?[sub,[he?'has to':'have to','have','חובה'],vb]:form==='-'?[sub,[he?"doesn't":"don't",'do','do + not'],['have to','have','חובה'],vb]:[[he?'Does':'Do','do','קפץ קדימה'],sub,['have to','have','חובה'],vb];break;
  case 'used':c=form==='+'?[sub,['used to','v2','פעם'],vb]:form==='-'?[sub,["didn't",'do','did + not'],['use to','v2','פעם (בלי d)'],vb]:[['Did','do','did קפץ'],sub,['use to','v2','פעם (בלי d)'],vb];break;
 }
 const tm=ESTR[st].t[form];c=c.concat([[isBeSt(st)?(typeof vi==='object'?vi.r:EBE[vi%EBE.length].r):V.r,'rest',isBeSt(st)?'איך או איפה':'השאר']]).concat(tm?[[tm,'time','זמן']]:[]);
 c[0]=[c[0][0]==='I'||/^I'/.test(c[0][0])?c[0][0]:cap(c[0][0]),c[0][1],c[0][2]];
 const text=c.map(x=>x[0]).join(' ')+(form==='?'?'?':'.');
 return {cars:c,text,rule:ERULE[st][form]}}
/* A transformation task from its key: trans:<structure>:<neg|q|target structure>:<subject>:<verb> */
function transTask(key){const [,st,task,si,vi]=String(key).split(':');if(!ESTR[st]||!ESUBJ[+si]||!EVERB[+vi])return null;
 if(task!=='neg'&&task!=='q'&&!ESTR[task])return null;
 const from=conj(st,'+',+si,+vi),to=task==='neg'?conj(st,'-',+si,+vi):task==='q'?conj(st,'?',+si,+vi):conj(task,'+',+si,+vi);
 const how=task==='neg'?'הפוך לשלילה':task==='q'?'הפוך לשאלת כן או לא':'אמור את אותו משפט '+ESHIFTH[task];
 return {from,to,how,st,task,target:task==='neg'||task==='q'?st:task,alt:transAlt(to.text,st,task)}}
/* other right answers to the same task: I've never been there = I haven't been there before */
function transAlt(t,st,task){const o=[],b=t.replace(/[.?]$/,''),e=t.slice(-1);let m;
 if((st==='pp'||task==='pp')&&(m=b.match(/^(\w+)(?:'ve| has| have) never (.+)$/))){const n=/ has /.test(b)?" hasn't ":" haven't ";o.push(m[1]+n+m[2]+' before.',m[1]+n+m[2]+'.',m[1]+n+'ever '+m[2]+'.',b+' before.')}
 if(st==='pp'&&task==='q'&&(m=b.match(/^(Have|Has) (\w+) ever (.+)$/)))o.push(`${m[1]} ${m[2]} ${m[3]} before?`,`${m[1]} ${m[2]} ${m[3]}?`,b+' before?');
 if(task==='pp'&&/ before$/.test(b))o.push(b.replace(/ before$/,'')+e);
 if(st==='ppc'&&/ for long$/.test(b))o.push(b.replace(/ for long$/,' for two hours')+e);
 if(st==='used'&&task==='neg'&&(m=b.match(/^(\w+) didn't use to (.+)$/)))o.push(`${m[1]} never used to ${m[2]}.`);
 return o.concat([t,...o].flatMap(wOrders))}
/* verbs that make sense with "for two hours" */
const DURV=[0,5,6,3,10,11,12,4];
function transKeys(tool){const st=TOOL_ENG[tool];if(!st)return [];const tasks=['neg','q'].concat(ESHIFT[st]||[]);const k=[];
 tasks.forEach((tk,ti)=>{for(let j=0;j<6;j++){const n=j*5+ti*3+st.length;const vi=(st==='ppc'||tk==='ppc')?DURV[n%DURV.length]:n%EVERB.length;k.push('trans:'+st+':'+tk+':'+j+':'+vi)}});return k}
function carsHTML(c){return `<div class="track"><div class="train">${cars(c)}</div></div>`}
