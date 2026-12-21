/* ---------- the sentence generator: a new sentence every time ----------
   The course has a closed set of sentences, and after a while they are remembered by heart. The generator builds a
   sentence from parts (content_gen.js): who, a verb with its Hebrew forms, what comes after it, a time word, and one of
   24 structures in its forms (statement, negative, question, question word). The Hebrew carries the clue (כל בוקר, עכשיו,
   אתמול, כבר שעתיים, אף פעם לא, אם…), and the learner chooses the structure and says the sentence in English.
   A generated sentence is a "speak" item of the practice (practice.js): the same screen, the checker, the reason, the
   points, the tool's counters and the review. Its key holds the parts, so mk() can build it again:
     gen:<structure>:<form>:<who>:<verb>:<object>:<time>:<extra>
   genSpec checks that the parts go together, genMk builds the item, genKeys draws a round, vGen is the screen.
   P.gen = {sel: the structures that were chosen, k: {structure: [right, answered]}}. */
const GEN={S:{},SL:[],V:{},VL:[],HAVE:[],BE:[],T:{},EV:[],PAIRS:[]};
const genList=s=>String(s).split(';').map(x=>{const i=x.indexOf('='),e=x.slice(0,i),m=(e.match(/^[!\-*^~&%+#]+/)||[''])[0];return {e:e.slice(m.length),h:x.slice(i+1),m}});
(function(){
 window.GEN_SUBJ.split('\n').forEach(l=>{const [id,w,k,he,p,o,cx]=l.split('|');const s={id,w,k,he,p:+p,o,cx:cx||'',np:!/^(I|you|he|she|we|they)$/.test(w)};GEN.S[id]=s;GEN.SL.push(s)});
 window.GEN_VERBS.split('\n').forEach(l=>{const [id,b,p,pp,inf,pr,pa,fu,fl,K,ob]=l.split('|');const v={id,b,p,pp,inf,pr:pr.split(' '),pa:pa?pa.split(' '):null,fu:fu?fu.split(' '):null,fl:fl||'',K:K?K.split(','):null,o:genList(ob)};GEN.V[id]=v;GEN.VL.push(v)});
 GEN.HAVE=genList(window.GEN_HAVE);
 GEN.BE=window.GEN_BE.split('\n').map(l=>{const [a,d]=l.split('|'),i=a.indexOf('='),h=a.slice(i+1),w=h.split(' ');return {e:a.slice(0,i),h:w.length===3?w:[h,h,h],d:d||''}});
 Object.keys(window.GEN_TIME).forEach(k=>GEN.T[k]=genList(window.GEN_TIME[k]));
 GEN.EV=window.GEN_EVENTS.split('\n').map(l=>{const [h,e,s]=l.split('|');return {h,e,s:s||''}});
 GEN.PAIRS=window.GEN_PAIRS.split('\n').map(l=>l.split('>').map(x=>{const i=x.indexOf(':'),v=GEN.V[x.slice(0,i)];return [v,v?v.o.findIndex(o=>o.e===x.slice(i+1)):-1]}));
})();
/* the structures, in the order of the course: [id, what you want to say, the English name] */
const GENKIND=[['be','תיאור או מקום','am / is / are'],['ps','הרגל או עובדה','present simple'],['hv','יש לי, אין לי','have / has'],['can','יכול','can'],
 ['was','תיאור או מקום, בעבר','was / were'],['past','קרה ונגמר','past simple'],['pc','קורה עכשיו','present continuous'],['pastc','הייתי באמצע','past continuous'],
 ['going','תוכנית','going to'],['will','תחזית או הבטחה','will'],['must','חייב, לא חייב','have to'],['should','כדאי','should'],
 ['ever','ניסיון בחיים','have ever / never'],['just','בדיוק, כבר','have just / already'],['yet','עוד לא','have … yet'],['dur','כבר שעתיים, כבר שנים','have been + ing'],['durb','כמה זמן, בלי פעולה','have been'],
 ['used','פעם הייתי','used to'],['if1','אם זה יקרה','If + הווה, will'],['if2','אם זה היה כך','If + עבר, would'],['might','אולי','might'],['want','רוצה ש…','want + מי + to'],
 ['shh','הייתי צריך, ולא עשיתי','should have'],['if3','אילו זה היה קורה','If + had, would have']];
const GENIDS=GENKIND.map(x=>x[0]);
const GENF={be:['+','-','?'],ps:['+','-','?','qa','qw','qn','qy'],hv:['+','-','?'],can:['+','-','?'],was:['+','-','?'],past:['+','-','?','qa','qn','qy'],pc:['+','-','?','qa'],pastc:['+'],going:['+','-','?','qa','qn'],will:['+','-','?'],must:['+','-','?'],should:['+','-','?'],
 ever:['+','-','?'],just:['+'],yet:['-','?'],dur:['+','qh'],durb:['+','qh'],used:['+','-','?'],if1:['+'],if2:['+'],if3:['+'],might:['+','-'],want:['+','-','?'],shh:['+','-']};
/* how many time words and extras a structure has (the sizes of the loops) */
const GENT={ps:7,was:8,past:8,pc:3,going:5,will:6,can:4,must:4,might:6,dur:8,durb:4},GENX={will:3,pastc:GEN.EV.length,just:2,want:GEN.SL.length};
/* the tool that teaches a structure in a form */
function genTool(k,f){const q=f==='?'||f[0]==='q';
 return {be:f==='+'?'be1':'beq',ps:f==='+'?'ps':f==='-'?'psn':f==='?'?'doq':'whq',hv:'hv',can:q?'canr':'can',was:'pst',past:f==='+'?'pst':'pstq',pc:'pc',pastc:'psc',going:'gt',will:'wil',must:'must',should:'shd',ever:'ever',just:'just',yet:'yet',dur:'dur',durb:'dur',used:'usd',if1:'if1',if2:'if2',if3:'if3',might:'mby',want:'wantto',shh:'shh'}[k]}

/* ---------- Hebrew ---------- */
const GPR=[0,0,1,0,1,2,2,2],GPA=[0,1,1,2,3,4,5,6],GFU=[0,1,2,3,1,4,5,6];
const GHAYA=['הייתי','היית','היית','היה','הייתה','היינו','הייתם','היו'],GDAT=['לי','לך','לך','לו','לה','לנו','לכם','להם'];
const GHW={can:['יכול','יכולה','יכולים'],must:['חייב','חייבת','חייבים'],need:['צריך','צריכה','צריכים'],go:['הולך','הולכת','הולכים'],want:['רוצה','רוצה','רוצים']};
const gJ=(...a)=>a.filter(Boolean).join(' ');
const gPr=(V,S)=>V.pr[GPR[S.p]],gPa=(V,S)=>V.pa[GPA[S.p]],gFu=(V,S)=>V.fu[GFU[S.p]],gW=(k,S)=>GHW[k][GPR[S.p]];
const gDat=S=>S.np?'ל'+(S.he[0]==='ה'?S.he.slice(1):S.he):GDAT[S.p];
/* אני, אתה, את, אנחנו, אתם: in the past the verb already says who, and natural Hebrew leaves the word out */
const gDrop=S=>!S.np&&[0,1,2,5,6].includes(S.p);
/* he, she or they, for the second part of a sentence about Dana or my parents */
const gBack=S=>S.np?GEN.S[S.p===3?'he':S.p===4?'she':'they']:S;

/* ---------- English ---------- */
const gCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const gBe=S=>S.k==='i'?'am':S.k==='he3'?'is':'are',gWas=S=>S.k==='i'||S.k==='he3'?'was':'were',gHave=S=>S.k==='he3'?'has':'have',gDo=S=>S.k==='he3'?'does':'do';
function gVf(V,f){const w=V.b.split(' '),r=w.length>1?' '+w.slice(1).join(' '):'';return f==='b'?V.b:f==='s'?s3(w[0])+r:f==='g'?ing(w[0])+r:f==='p'?V.p:V.pp}
const GNEG={am:'am not',is:"isn't",are:"aren't",was:"wasn't",were:"weren't",have:"haven't",has:"hasn't",will:"won't",can:"can't",should:"shouldn't",might:'might not',do:"don't",does:"doesn't",did:"didn't"};
const GCON={am:"'m",is:"'s",are:"'re",have:"'ve",will:"'ll"};
/* One part in English: who, the verb in its structure, and what comes after it.
   form: + statement, - negative, ? question, q… a question word (o.wh). o: obj, time, end (yet, before), adv (just, never),
   usu (usually), low (inside a sentence: no capital), raw (no last mark). */
function genEn(st,form,S,V,o={}){const sub=S.w,he=S.k==='he3',q=form==='?'||form[0]==='q',neg=form==='-',b=V?V.b:'',C=o.low?x=>x:gCap;let aux='',main='',D=null;
 switch(st){
  case 'be':aux=gBe(S);break;
  case 'was':aux=gWas(S);break;
  case 'pc':aux=gBe(S);main=gVf(V,'g');break;
  case 'pastc':aux=gWas(S);main=gVf(V,'g');break;
  case 'going':aux=gBe(S);main='going to '+b;break;
  case 'will':case 'can':case 'should':case 'might':aux=st;main=b;break;
  case 'pp':aux=gHave(S);main=V.pp;break;
  case 'ppc':aux=gHave(S);main='been '+gVf(V,'g');break;
  case 'ppb':aux=gHave(S);main='been';break;
  case 'ps':D=[he?gVf(V,'s'):b,gDo(S),b];break;
  case 'past':D=[V.p,'did',b];break;
  case 'must':D=[(he?'has':'have')+' to '+b,gDo(S),'have to '+b];break;
  case 'used':D=['used to '+b,'did','use to '+b];break;
  case 'hv':D=[he?'has':'have',gDo(S),'have'];break}
 const pre=o.wh?o.wh+' ':'';let s;
 if(D){const u=o.usu?o.usu+' ':'';s=q?pre+(pre?D[1]:gCap(D[1]))+' '+sub+' '+u+D[2]:neg?C(sub)+' '+GNEG[D[1]]+' '+u+D[2]:C(sub)+' '+u+D[0]}
 else{const m=(o.adv?o.adv+' ':'')+main,t=m?' '+m:'';
  s=q?pre+(pre?aux:gCap(aux))+' '+sub+t:neg?(aux==='am'?"I'm not":C(sub)+' '+GNEG[aux])+t:(!S.np&&GCON[aux]?C(sub)+GCON[aux]:C(sub)+' '+aux)+t}
 const tail=gJ(o.obj,o.end,o.time);return s+(tail?' '+tail:'')+(o.raw?'':q?'?':'.')}

/* ---------- which parts go together ---------- */
const GCLASH=[[/breakfast/,/evening|night|every week/],[/lunch/,/morning|evening|night|every week/],[/dinner/,/morning|every week/],[/\b(early|at (five|six|eight|nine))\b/,/night|morning|evening/],[/\btoday\b/,/./]];
const gClash=(o,t)=>!!o&&!!t&&GCLASH.some(([a,b])=>a.test(o)&&b.test(t));
/* my boss … the boss, the kids … the kids to school: who does it is not also what comes after the verb */
const gSelf=(S,o)=>S.np&&new RegExp('\\b'+S.w.split(' ').pop()+'\\b','i').test(o||'');
/* my boss does not sleep on the sofa in these sentences, and my parents do not fix the bug */
const gFits=(S,V,O)=>!(S.cx==='w'&&(V.fl.includes('P')||O.m.includes('&'))||S.cx==='h'&&O.m.includes('%'));
/* a verb fits a structure by its flags, or by the list of structures in its line */
function genVerbOk(k,V){const F=V.fl,has=c=>F.includes(c),st=has('s');if(V.K&&!V.K.includes(k))return false;
 switch(k){
  case 'ps':return !has('n');
  case 'pc':return has('c')||!st&&!has('n')&&!has('t');
  case 'past':return !!V.pa&&(!st||!!V.K);
  case 'pastc':return has('c');
  case 'going':return !st&&V.id!=='go';
  case 'will':case 'might':case 'want':return !st&&!has('F')&&!!V.fu;
  case 'can':case 'should':case 'must':return !st||!!V.K;
  case 'used':return has('u');
  case 'ever':case 'just':case 'yet':return !!V.pa&&!has('X');
  case 'shh':return !!V.pa;
  case 'dur':return has('h')||has('l')}
 return false}
/* an object fits a structure by its marks: ! a task, - once, * only "ever", ^ also "ever", ~ has its own time */
function genObjOk(k,O){const m=O.m,has=c=>m.includes(c);
 switch(k){
  case 'ever':return has('*')||has('^');
  case 'just':case 'yet':case 'shh':return has('!');
  case 'ps':case 'used':return !has('*')&&!has('-');
  case 'pc':case 'pastc':return !has('*')&&!has('~');
  case 'dur':return !has('*')&&!has('~')&&!has('#')}
 return !has('*')}
const GDAYT={past:[0,3,5,7],fut:[0,4]};
const genSame=(a,b)=>a.id===b.id||a.k==='you'&&b.k==='you'||/^(i|we)$/.test(a.id)&&/^(i|we)$/.test(b.id);
/* the parts of a key, checked. null when they do not go together */
function genSpec(k,f,sid,vid,oi,ti,x){const S=GEN.S[sid];if(!S||!GENF[k]||!GENF[k].includes(f))return null;oi=+oi||0;ti=+ti||0;x=+x||0;
 const q=f==='?'||f[0]==='q',sp={k,f,S,oi,ti,x};
 if(k==='be'||k==='was'||k==='durb'){const O=GEN.BE[oi];if(!O||vid!=='be'||x)return null;sp.O=O;const pl=O.d.includes('d')?'days':O.d.includes('s')?'hours':'';
  if(k==='be'){if(ti||q&&S.id==='i')return null}
  else if(k==='was'){const T=GEN.T.past[ti];if(!T||O.d.includes('n'))return null;sp.T=T}
  else{const T=pl&&GEN.T[pl][ti];if(!T||q&&(S.id==='i'||ti))return null;sp.T=T}
  return sp}
 if(k==='hv'){const O=GEN.HAVE[oi];if(!O||vid!=='have'||ti||x||q&&S.id==='i'||gSelf(S,O.e)||f==='-'&&O.m.includes('+'))return null;sp.O=O;return sp}
 if(/^if[123]$/.test(k)){const P=GEN.PAIRS[+String(vid).slice(1)];if(!P||vid[0]!=='p'||oi||ti||x||P.some(p=>!p[0]||p[1]<0))return null;
  if(k==='if3'&&P.some(p=>p[0].id==='getup')||P.some(p=>gSelf(S,p[0].o[p[1]].e)||!gFits(S,p[0],p[0].o[p[1]])))return null;sp.P=P;return sp}
 const V=GEN.V[vid];if(!V||!genVerbOk(k,V))return null;const O=V.o[oi];if(!O||!genObjOk(k,O)||gSelf(S,O.e))return null;sp.V=V;sp.O=O;
 if(!gFits(k==='want'?GEN.SL[x]||S:S,V,O))return null;
 const own=O.m.includes('~'),fact=V.fl.includes('s')||V.fl.includes('t');
 const day=(key,i,none)=>{if(none&&!i)return true;if(none&&/^(lose|forget)$/.test(V.id))return false;const j=none?i-1:i,T=GEN.T[key][j];if(!T||gClash(O.e,T.e)||own&&!GDAYT[key].includes(j)||key==='fut'&&(j===1||j===3)&&!O.m.includes('-')&&!V.fl.includes('n'))return false;sp.T=T;return true};
 switch(k){
  case 'ps':if(q&&S.id==='i'||x)return null;
   if(f==='qa'&&(!V.fl.includes('w')||own)||f==='qw'&&(!V.fl.includes('p')||oi||ti)||f==='qn'&&(fact||own||ti))return null;
   if(fact){if(ti)return null}else if(own){if(ti>1)return null;sp.usu=ti?['always','תמיד']:['usually','בדרך כלל']}
   else if(f!=='qw'&&f!=='qn'){const T=GEN.T.freq[ti];if(!T||gClash(O.e,T.e)||f==='-'&&ti!==3&&ti!==6)return null;sp.T=T}
   /* without its object the question is the same for every object: only the first one counts */
   if((f==='qa'||f==='qw')&&oi!==V.o.findIndex(o=>genObjOk(k,o)&&(f!=='qa'||!o.m.includes('~'))))return null;
   return sp;
  case 'pc':{const T=GEN.T.now[ti];if(!T||x||ti===2&&!V.fl.includes('l')||q&&S.id==='i'||f==='qa'&&(!V.fl.includes('w')||oi!==V.o.findIndex(o=>genObjOk(k,o))))return null;sp.T=T;return sp}
  case 'past':if(x||q&&S.id==='i'||f==='qa'&&(!V.fl.includes('w')||oi!==V.o.findIndex(o=>genObjOk(k,o))))return null;
   if(f==='qn'){if(ti)return null;return sp}return day('past',ti)?sp:null;
  case 'pastc':{const E=GEN.EV[x];if(!E||ti||E.s&&genSame(S,GEN.S[E.s]))return null;sp.E=E;return sp}
  case 'going':if(x||q&&S.id==='i'||f==='qa'&&(!V.fl.includes('w')||oi!==V.o.findIndex(o=>genObjOk(k,o))))return null;
   if(f==='qn'){if(ti)return null;return sp}return day('fut',ti)?sp:null;
  case 'will':if(f==='+'?x>2||x===2&&!/^(i|we)$/.test(S.id):x)return null;if(V.fl.includes('I')&&S.id==='i')return null;return day('fut',ti,1)?sp:null;
  case 'might':if(x||V.fl.includes('I')&&S.id==='i')return null;return day('fut',ti,1)?sp:null;
  case 'can':case 'must':{if(x)return null;const T=GEN.T.day[ti];if(!T||T.e&&(gClash(O.e,T.e)||own&&ti===3))return null;if(T.e)sp.T=T;return sp}
  case 'should':return ti||x||q&&S.k==='you'?null:sp;
  case 'shh':return ti||x?null:sp;
  case 'used':return ti||x||q&&S.id==='i'?null:sp;
  case 'ever':return ti||x?null:sp;
  case 'just':return ti||x>1?null:sp;
  case 'yet':return ti||x||q&&S.id==='i'?null:sp;
  case 'dur':{const L=V.fl.includes('l'),H=V.fl.includes('h'),yr=ti>=4;if(x||ti>7)return null;if(q){if(S.id==='i'||ti)return null;sp.long=L;return sp}if(yr?!L:!H)return null;sp.T=GEN.T[yr?'years':'hours'][ti%4];sp.long=yr;return sp}
  case 'want':{const S2=GEN.SL[x];if(!S2||ti||genSame(S,S2)||gSelf(S2,O.e)||q&&S.id==='i'||V.fl.includes('I')&&S2.id==='i')return null;sp.S2=S2;return sp}}
 return null}

/* ---------- the reason: why this structure ---------- */
function genWhy(sp){const {k,f}=sp,q=f==='?'||f[0]==='q',neg=f==='-',T=sp.T&&sp.T.h?'״'+sp.T.h+'״':'';
 switch(k){
  case 'be':return 'אין כאן פעולה, רק תיאור או מקום. בעברית אין כאן מילה, ובאנגלית חייבים am, is או are.'+(neg?' בשלילה not בא מיד אחריו, בלי do.':q?' בשאלה הוא קופץ לפני מי שמדברים עליו, בלי do.':'');
  case 'was':return 'תיאור או מקום בזמן שכבר עבר ('+sp.T.h+'), בלי פעולה. was בא עם I, he, she ו־it, ו־were בא עם you, we ו־they.'+(q?' בשאלה הוא קופץ קדימה, בלי did.':'');
  case 'ps':return (sp.usu?'״'+sp.usu[1]+'״ מספר על הרגל, ולכן present simple. המילה '+sp.usu[0]+' באה לפני הפועל.':T?T+' מספר על הרגל שחוזר, ולכן present simple.':'זו עובדה שנכונה באופן כללי, ולא משהו שקורה רק ברגע זה, ולכן present simple.')+(q?' בשאלה Do או Does קופץ קדימה, והפועל בבסיס.':neg?' בשלילה don\'t או doesn\'t, והפועל חוזר לבסיס, בלי s.':' עם he, she או it הפועל מקבל s.');
  case 'hv':return '״יש לי״ באנגלית הוא have (עם he, she או it: has), ולא there is.'+(q||neg?' בשלילה ובשאלה עוזר do: don\'t have, Do you have.':'');
  case 'pc':return T+' אומר שזה קורה בזמן הזה ולא תמיד, ולכן am, is או are ואחריו הפועל עם ing. בעברית ההווה אחד, ובאנגלית יש הבדל בין עכשיו להרגל.';
  case 'past':return (T?T+' הוא זמן שכבר נגמר, ולכן past simple.':'שואלים מתי זה קרה, על משהו שכבר נגמר, ולכן past simple.')+(q||neg?' בשלילה ובשאלה did לוקח את העבר, והפועל חוזר לבסיס.':' הפועל בא בצורת העבר שלו.');
  case 'pastc':return '״באמצע״ מתאר משהו שהיה בתהליך כשקרה דבר אחר, ולכן was או were ואחריו הפועל עם ing. החלק עם when בא בעבר פשוט.';
  case 'going':return '״הולך ל…״ היא תוכנית שכבר הוחלט עליה, ולכן be + going to ואחריו הפועל בבסיס.';
  case 'will':return f==='+'&&sp.x===2?'״אל תדאג״ ואחריו הבטחה, או החלטה של הרגע: will, ובדיבור I\'ll. אחרי will הפועל בבסיס.':'מה שאתה חושב שיקרה הוא תחזית, ולכן will. אחרי will הפועל בבסיס, בלי to ובלי s.';
  case 'can':return '״יכול ל…״ באנגלית can, ואחריו הפועל בבסיס, בלי to ובלי s.'+(q?' בשאלה can קופץ לפני מי שעושה.':'');
  case 'must':return neg?'״לא חייב״ אומר שאין חובה, ולכן don\'t have to. זה לא איסור: mustn\'t אומר ״אסור״.':'״חייב ל…״ היא חובה: have to, ועם he, she או it: has to.'+(q?' בשאלה עוזר Do או Does.':'');
  case 'should':return '״כדאי״ היא עצה, ולכן should, ואחריו הפועל בבסיס, בלי to.';
  case 'ever':return f==='+'?'״כבר … פעם״ הוא ניסיון בחיים, בלי זמן מסוים, ולכן have ואחריו הצורה השלישית.':neg?'״אף פעם לא״, עד היום: have never ואחריו הצורה השלישית. never כבר שולל, ולכן בלי not.':'״… פעם?״ שואל על ניסיון בחיים: Have או Has קופץ קדימה, ו־ever בא לפני הצורה השלישית.';
  case 'just':return sp.x?'״כבר״, בלי זמן מסוים: have already ואחריו הצורה השלישית.':'״בדיוק״ על משהו שקרה ממש עכשיו: have just ואחריו הצורה השלישית.';
  case 'yet':return neg?'״עוד לא״ על משהו שעוד צפוי לקרות: haven\'t או hasn\'t, הצורה השלישית, ו־yet בסוף המשפט.':'״כבר…?״ בשאלה: Have או Has קופץ קדימה, ו־yet בא בסוף המשפט.';
  case 'dur':return q?'״כמה זמן״ על משהו שעדיין נמשך: How long, ואז have או has, been והפועל עם ing.':'זה התחיל בעבר ועדיין נמשך. בעברית אומרים את זה בהווה, ובאנגלית have been ואחריו הפועל עם ing. for בא עם משך הזמן, ו־since עם נקודת ההתחלה.';
  case 'durb':return 'זה התחיל בעבר ועדיין נמשך, ואין כאן פעולה אלא מצב, ולכן have been, בלי ing.'+(q?' השאלה מתחילה ב־How long.':'');
  case 'used':return '״פעם…״ מתאר הרגל או מצב שהיה ונגמר, ולכן used to ואחריו הפועל בבסיס.'+(q||neg?' בשלילה ובשאלה did לוקח את העבר, ולכן use בלי d.':'');
  case 'if1':return 'תנאי שבאמת יכול לקרות. אחרי If בא הווה, גם כשמדברים על העתיד, ו־will בא רק בחלק השני.';
  case 'if2':return 'דמיון על עכשיו: זה לא המצב. אחרי If בא עבר, ובחלק השני would ואחריו הפועל בבסיס.';
  case 'if3':return 'דמיון על העבר: זה כבר לא קרה. אחרי If בא had והצורה השלישית, ובחלק השני would have והצורה השלישית.';
  case 'might':return '״אולי״ על משהו שעשוי לקרות: might ואחריו הפועל בבסיס. אפשר גם Maybe בהתחלה, ואחריו המשפט עם will.';
  case 'want':return '״רוצה ש…״ באנגלית: want, אחריו מי שיעשה את זה (me, him, her, them), ואז to והפועל. בלי that ובלי will.';
  case 'shh':return neg?'זה קרה, וחבל שקרה: shouldn\'t have ואחריו הצורה השלישית.':'זה היה הדבר הנכון לעשות, והוא לא קרה: should have ואחריו הצורה השלישית.'}
 return ''}

/* ---------- building the sentence: Hebrew, English, and the other right ways to say it ---------- */
function genBuild(sp){const {k,f,S,V,O,T}=sp,q=f==='?'||f[0]==='q',neg=f==='-',end=q?'?':'.',dr=gDrop(S),who=dr?'':S.he,lo=neg?'לא':'',Th=T&&T.h||'',Te=T&&T.e||'';let h='',e='',a=[];
 const wh={qa:['מה','What'],qw:['איפה','Where'],qn:['מתי','When'],qy:['למה','Why'],qh:['כמה זמן','How long']}[f];
 switch(k){
  case 'be':h=gJ(S.he,lo,O.h[GPR[S.p]])+end;e=genEn('be',f,S,null,{obj:O.e});break;
  case 'was':h=(dr?(q?gJ(GHAYA[S.p],O.h[GPR[S.p]],Th):gJ(Th,lo,GHAYA[S.p],O.h[GPR[S.p]])):gJ(S.he,lo,GHAYA[S.p],O.h[GPR[S.p]],Th))+end;e=genEn('was',f,S,null,{obj:O.e,time:Te});break;
  case 'hv':h=(S.np?gJ(gDat(S),neg?'אין':'יש',O.h):gJ(neg?'אין':'יש',gDat(S),O.h))+end;e=genEn('hv',f,S,null,{obj:O.e});break;
  case 'ps':{const u=sp.usu,uh=u?u[1]:'',o={usu:u?u[0]:'',wh:wh&&wh[1]};
   if(f==='qa'){h=gJ('מה',S.he,uh,gPr(V,S),Th)+'?';o.time=Te}
   else if(f==='qw'){h=gJ('איפה',S.he,gPr(V,S))+'?';o.usu=''}
   else if(f==='qn'){h=gJ('מתי',S.he,gPr(V,S),O.h)+'?';o.obj=O.e}
   else{h=gJ(wh&&wh[0],S.he,uh,lo,gPr(V,S),O.h,Th)+end;o.obj=O.e;o.time=Te}
   e=genEn('ps',f,S,V,o);if(V.id==='like')a.push(e.replace(/\blike(s?)\b/,'love$1'));break}
  case 'pc':if(f==='qa'){h=gJ('מה',S.he,gPr(V,S),Th)+'?';e=genEn('pc',f,S,V,{wh:'What',time:Te})}else{h=gJ(S.he,lo,gPr(V,S),O.h,Th)+end;e=genEn('pc',f,S,V,{obj:O.e,time:Te})}break;
  case 'past':{const o={wh:wh&&wh[1]};
   if(f==='qa'){h=gJ('מה',who,gPa(V,S),Th)+'?';o.time=Te}
   else if(f==='qn'){h=gJ('מתי',who,gPa(V,S),O.h)+'?';o.obj=O.e}
   else if(f==='qy'){h=gJ('למה',who,gPa(V,S),O.h,Th)+'?';o.obj=O.e;o.time=Te}
   else{h=(dr?(q?gJ(gPa(V,S),O.h,Th):gJ(Th,lo,gPa(V,S),O.h)):gJ(S.he,lo,gPa(V,S),O.h,Th))+end;o.obj=O.e;o.time=Te}
   e=genEn('past',f,S,V,o);break}
  case 'pastc':h=sp.E.h+', '+gJ(who,GHAYA[S.p],'באמצע',V.inf,O.h)+'.';e=gCap(sp.E.e)+', '+genEn('pastc','+',S,V,{obj:O.e,low:1});break;
  case 'going':{const o={wh:wh&&wh[1]};
   if(f==='qa'){h=gJ('מה',S.he,gW('go',S),V.inf,Th)+'?';o.time=Te}
   else if(f==='qn'){h=gJ('מתי',S.he,gW('go',S),V.inf,O.h)+'?';o.obj=O.e}
   else{h=gJ(S.he,lo,gW('go',S),V.inf,O.h,Th)+end;o.obj=O.e;o.time=Te;a.push(genEn('pc',f,S,V,o))}
   e=genEn('going',f,S,V,o);break}
  case 'will':{const inH='ש'+gJ(S.he,gFu(V,S),O.h,Th),o={obj:O.e,time:Te,low:1,raw:1},inE=genEn('will','+',S,V,o),inG=genEn('going','+',S,V,o);
   if(f==='+'&&sp.x===2){h='אל תדאג, '+gJ(S.he,gFu(V,S),O.h,Th)+'.';e="Don't worry, "+inE+'.'}
   else{const L=f==='-'?['אני לא חושב ','I don\'t think ']:f==='?'?['אתה חושב ','Do you think ']:sp.x===1?['אני בטוח ','I\'m sure ']:['אני חושב ','I think '];h=L[0]+inH+end;e=L[1]+inE+end;a.push(L[1]+inG+end)}break}
  case 'might':{const o={obj:O.e,time:Te};h=gJ('אולי',S.he,lo,gFu(V,S),O.h,Th)+'.';e=genEn('might',f,S,V,o);a.push(e.replace(' might ',' may '),'Maybe '+genEn('will',f,S,V,Object.assign({low:1},o)));break}
  case 'can':case 'must':h=gJ(S.he,lo,gW(k,S),V.inf,O.h,Th)+end;e=genEn(k,f,S,V,{obj:O.e,time:Te});break;
  case 'should':h=gJ(lo,'כדאי',gDat(S),V.inf,O.h)+end;e=genEn('should',f,S,V,{obj:O.e});break;
  case 'used':h=(V.fl.includes('t')?gJ('פעם',who,lo,gPa(V,S),O.h):gJ('פעם',who,lo,GHAYA[S.p],gPr(V,S),O.h))+end;e=genEn('used',f,S,V,{obj:O.e});break;
  case 'ever':if(f==='+'){h=gJ(who,'כבר',gPa(V,S),'פעם',O.h)+'.';e=genEn('pp','+',S,V,{obj:O.e,end:'before'});a.push(genEn('pp','+',S,V,{obj:O.e}))}
   else if(neg){h=gJ(who,'אף פעם לא',gPa(V,S),O.h)+'.';e=genEn('pp','+',S,V,{adv:'never',obj:O.e});a.push(genEn('pp','-',S,V,{obj:O.e,end:'before'}),genEn('pp','-',S,V,{obj:O.e}),genEn('pp','-',S,V,{adv:'ever',obj:O.e}),genEn('pp','+',S,V,{adv:'never',obj:O.e,end:'before'}))}
   else{h=gJ(who,gPa(V,S),'פעם',O.h)+'?';e=genEn('pp','?',S,V,{adv:'ever',obj:O.e});a.push(genEn('pp','?',S,V,{obj:O.e,end:'before'}),genEn('pp','?',S,V,{obj:O.e}),genEn('pp','?',S,V,{adv:'ever',obj:O.e,end:'before'}))}break;
  case 'just':h=gJ(who,sp.x?'כבר':'בדיוק',gPa(V,S),O.h)+'.';e=genEn('pp','+',S,V,{adv:sp.x?'already':'just',obj:O.e});break;
  case 'yet':h=gJ(who,neg?'עוד לא':'כבר',gPa(V,S),O.h)+end;e=genEn('pp',f,S,V,{obj:O.e,end:'yet'});if(q)a.push(genEn('pp','?',S,V,{adv:'already',obj:O.e}));break;
  case 'dur':if(q){h=gJ('כמה זמן',S.he,gPr(V,S),O.h)+'?';e=genEn('ppc','qh',S,V,{wh:'How long',obj:O.e});if(sp.long)a.push(genEn('pp','qh',S,V,{wh:'How long',obj:O.e}))}
   else{h=gJ(S.he,gPr(V,S),O.h,Th)+'.';e=genEn('ppc','+',S,V,{obj:O.e,time:Te});if(sp.long)a.push(genEn('pp','+',S,V,{obj:O.e,time:Te}))}break;
  case 'durb':if(q){h=gJ('כמה זמן',S.he,O.h[GPR[S.p]])+'?';e=genEn('ppb','qh',S,null,{wh:'How long',obj:O.e})}else{h=gJ(S.he,O.h[GPR[S.p]],Th)+'.';e=genEn('ppb','+',S,null,{obj:O.e,time:Te})}break;
  case 'want':h=gJ(S.he,lo,gW('want',S),'ש'+sp.S2.he,gFu(V,sp.S2),O.h)+end;e=genEn('ps',f,S,GEN.V.want,{obj:sp.S2.o+' to '+V.b+' '+O.e});break;
  case 'shh':h=gJ(who,lo,GHAYA[S.p],gW('need',S),V.inf,O.h)+'. '+(neg?'(בסוף זה כן קרה)':'(בסוף זה לא קרה)');e=gCap(S.w)+(neg?" shouldn't have ":' should have ')+V.pp+' '+O.e+'.';break;
  default:{const [A,B]=sp.P,Va=A[0],Oa=Va.o[A[1]],Vb=B[0],Ob=Vb.o[B[1]],R=gBack(S),w2=dr?'':R.he;
   if(k==='if1'){h='אם '+gJ(who,gFu(Va,S),Oa.h)+', '+gJ(w2,gFu(Vb,S),Ob.h)+'.';e='If '+genEn('ps','+',S,Va,{obj:Oa.e,low:1,raw:1})+', '+genEn('will','+',R,Vb,{obj:Ob.e,low:1})}
   else{h='אם '+gJ(who,GHAYA[S.p],gPr(Va,S),Oa.h)+', '+gJ(w2,GHAYA[S.p],gPr(Vb,S),Ob.h)+'. '+(k==='if2'?'(דמיון על עכשיו)':'(על העבר: זה לא קרה)');
    e=k==='if2'?'If '+S.w+' '+Va.p+' '+Oa.e+', '+R.w+' would '+Vb.b+' '+Ob.e+'.':'If '+S.w+' had '+Va.pp+' '+Oa.e+', '+R.w+' would have '+Vb.pp+' '+Ob.e+'.'}}}
 /* Dana's working = Dana is working, Dana's finished = Dana has finished */
 if(S.np&&/^[A-Z]/.test(S.w)&&S.k==='he3'&&!q&&!neg&&/^(be|pc|going|ever|just|dur|durb)$/.test(k)){const m=e.match(new RegExp('^('+S.w.replace(/^./,c=>'['+c.toUpperCase()+c.toLowerCase()+']')+') (is|has) (?!to )'));if(m)a.push(m[1]+"'s "+e.slice(m[0].length))}
 if(/\bcanceled\b/.test(e))a.push(e.replace(/\bcanceled\b/,'cancelled'));
 a=a.filter((x,i)=>x&&x!==e&&a.indexOf(x)===i);
 return {e,h,a,n:genWhy(sp),c:'gen'}}

/* ---------- items and rounds ---------- */
const genKey=(k,f,sid,vid,oi,ti,x)=>['gen',k,f,sid,vid,oi||0,ti||0,x||0].join(':');
function genMk(key){const p=String(key).split(':');if(p[0]!=='gen'||p.length!==8)return null;const sp=genSpec(p[1],p[2],p[3],p[4],p[5],p[6],p[7]);if(!sp)return null;
 const t=genTool(sp.k,sp.f);return {type:'speak',key,t:TM[t]?t:'other',src:genBuild(sp),gen:sp.k}}
/* the verbs (or what stands in their place) that a structure can use */
function genVerbs(k){if(k==='be'||k==='was'||k==='durb')return [['be',GEN.BE.length]];if(k==='hv')return [['have',GEN.HAVE.length]];if(/^if[123]$/.test(k))return GEN.PAIRS.map((p,i)=>['p'+i,1]);
 return GEN.VL.filter(V=>genVerbOk(k,V)).map(V=>[V.id,V.o.length])}
/* every sentence of a structure, by its key: for counting, and for the tests */
function genEach(k,cb){const F=GENF[k],nt=GENT[k]||1,nx=GENX[k]||1;let n=0;
 genVerbs(k).forEach(([vid,no])=>{for(let oi=0;oi<no;oi++)for(const f of F)for(const S of GEN.SL)for(let ti=0;ti<nt;ti++)for(let x=0;x<nx;x++)if(genSpec(k,f,S.id,vid,oi,ti,x)){n++;if(cb)cb(genKey(k,f,S.id,vid,oi,ti,x))}});return n}
const GENN={};
const genCount=k=>GENN[k]!==undefined?GENN[k]:(GENN[k]=genEach(k));
/* Counting every sentence takes a moment on a phone. The numbers are kept for this version (fq:gn), and counted once, a
   structure at a time, so the screen does not wait for them. */
let GENCT=false,GENBUSY=false;
function genCounts(){if(GENCT)return true;try{const c=JSON.parse(localStorage.getItem('fq:gn')||'null');if(c&&c.v===APP_VERSION&&c.n&&GENIDS.every(k=>c.n[k]>0)){Object.assign(GENN,c.n);GENCT=true}}catch(e){}return GENCT}
function genCountSoon(){const k=GENIDS.find(k=>GENN[k]===undefined);if(k){genCount(k);setTimeout(genCountSoon,0);return}GENCT=true;GENBUSY=false;try{localStorage.setItem('fq:gn',JSON.stringify({v:APP_VERSION,n:GENN}))}catch(e){}if(typeof cur!=='undefined'&&cur==='gen')render()}
/* one new sentence of a structure. Statements come more often than questions with a question word. */
const GENFW={'+':4,'-':3,'?':3};
function genDraw(k,skip){const V=genVerbs(k),W={};GENF[k].forEach(f=>W[f]=GENFW[f]||1);
 for(let g=0;g<400;g++){const f=wpick(W),S=GEN.SL[Math.floor(Math.random()*GEN.SL.length)],[vid,no]=V[Math.floor(Math.random()*V.length)];
  const key=genKey(k,f,S.id,vid,Math.floor(Math.random()*no),Math.floor(Math.random()*(GENT[k]||1)),Math.floor(Math.random()*(GENX[k]||1)));
  if(genSpec.apply(null,key.split(':').slice(1))&&!(skip&&skip.has(key)))return key}
 return null}
const genP=()=>P.gen&&typeof P.gen==='object'&&!Array.isArray(P.gen)?(P.gen.k=P.gen.k||{},P.gen):(P.gen={sel:null,k:{},n:0});
/* a structure is "in the path" when the unit of its tool was reached */
const genReached=k=>{const t=genTool(k,'+');return typeof chatReach==='function'&&!!TM[t]&&chatReach(t)};
function genSel(){const G=genP(),s=Array.isArray(G.sel)?G.sel.filter(k=>GENF[k]):[];if(s.length)return s;const r=GENIDS.filter(genReached);return r.length>=3?r:GENIDS.slice(0,3)}
/* a round: structures that went less well come more often, and the same structure does not come three times in a row */
function genKeys(sel,n){const G=genP(),W={};(sel&&sel.length?sel:genSel()).forEach(k=>{const r=G.k[k]||[0,0];W[k]=r[1]<3?3:1+3*(1-r[0]/r[1])});
 const keys=[],used=new Set(RECENT);let last='',run=0;
 for(let g=0;keys.length<n&&g<n*30;g++){const k=wpick(W);if(k===last&&run>=2&&Object.keys(W).length>2)continue;const key=genDraw(k,used);if(!key)continue;used.add(key);keys.push(key);run=k===last?run+1:1;last=k}
 return keys}
/* called by rec(): how each structure goes */
function genNote(it,ok){const G=genP(),r=G.k[it.gen]=G.k[it.gen]||[0,0];r[1]++;if(ok)r[0]++;if(r[1]>40){r[0]=Math.round(r[0]/2);r[1]=Math.round(r[1]/2)}G.n=(G.n||0)+1}

/* ---------- the screen ---------- */
function vGen(){const G=genP(),sel=new Set(genSel()),ready=genCounts(),tot=ready?[...sel].reduce((a,k)=>a+GENN[k],0):0,all=ready?GENIDS.reduce((a,k)=>a+GENN[k],0):0;if(!ready&&!GENBUSY){GENBUSY=true;setTimeout(genCountSoon,80)}
 const chip=([k,he,en])=>{const r=G.k[k],on=sel.has(k);return `<button class="xrc gnc" data-act="gentog" data-k="${k}" aria-pressed="${on}"><span><span class="gnh">${esc(he)}</span><bdi dir="ltr" class="gne nowd">${esc(en)}</bdi></span>${r&&r[1]?`<b>${r[0]}/${r[1]}</b>`:''}</button>`};
 const mine=GENKIND.filter(x=>genReached(x[0])),ahead=GENKIND.filter(x=>!genReached(x[0]));
 return `<section class="band gen"><div class="kicker"><a href="#practice">תרגול</a></div><h1>מחולל המשפטים</h1>
 ${hostHTML('בכל סבב עשרה משפטים חדשים, שנבנים עכשיו ולא חוזרים. אני נותן משפט בעברית, והרמז למבנה בתוך המשפט: ״כל בוקר״, ״עכשיו״, ״כבר שעתיים״. אתה בוחר את המבנה, ואומר או כותב את המשפט באנגלית.',{mood:'happy'})}
 <div class="card gnsum" aria-live="polite">${ready?`<b class="gnnum">${tot.toLocaleString('en-US')}</b><span>משפטים שונים במבנים שבחרת, מתוך ${all.toLocaleString('en-US')} שהמחולל יודע לבנות.</span>`:'<span>סופר כמה משפטים שונים אפשר לבנות…</span>'}</div>
 <button class="btn cta" data-act="gengo"${sel.size?'':' disabled'}><span><small>10 משפטים, ${sel.size===1?'מבנה אחד':sel.size+' מבנים'} מעורבבים</small><b>התחל סבב</b></span>${uIcon('go')}</button>
 ${mine.length?`<h2 class="ph">מבנים שכבר הגעת אליהם במסלול</h2><div class="xrchips">${mine.map(chip).join('')}</div>`:''}
 ${ahead.length?`<h2 class="ph">${mine.length?'מבנים שעוד לפניך במסלול':'כל המבנים'}</h2>${mine.length?'<p class="mut small">אפשר לתרגל אותם כבר עכשיו. ההסבר המלא של כל מבנה מחכה בשיעור שלו.</p>':''}<div class="xrchips">${ahead.map(chip).join('')}</div>`:''}
 <div class="grid2">${mine.length?'<button class="btn2" data-act="genmine">רק מה שלמדתי</button>':''}<button class="btn2" data-act="genall">כל המבנים</button></div>
 <p class="mut small">המספר ליד מבנה: כמה משפטים שלו יצאו נכון מתוך האחרונים. מבנה שהולך פחות טוב חוזר יותר. משפט שלא יצא חוזר מחר בחזרה.</p></section>`}
function genAct(a,el){const G=genP();
 switch(a){
 case 'gentog':{const s=new Set(genSel()),k=el.dataset.k;if(s.has(k))s.delete(k);else s.add(k);if(!s.size){toast('צריך לבחור מבנה אחד לפחות.');return}G.sel=GENIDS.filter(x=>s.has(x));break}
 case 'genall':G.sel=GENIDS.slice();break;
 case 'genmine':{const r=GENIDS.filter(genReached);G.sel=r.length?r:GENIDS.slice(0,3);break}
 case 'gengo':G.sel=genSel();save();startSession('gen',null,'מחולל המשפטים');return}
 save();render()}
