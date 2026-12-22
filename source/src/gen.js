/* ---------- the sentence generator: a new sentence every time ----------
   The course has a closed set of sentences, and after a while they are remembered by heart. The generator builds a
   sentence from parts (content_gen.js): who, a verb with its Hebrew forms, what comes after it, a time word, and one of
   24 structures in its forms (statement, negative, question, question word). The Hebrew carries the clue (כל בוקר, עכשיו,
   אתמול, כבר שעתיים, אף פעם לא, אם…), and the learner chooses the structure and says the sentence in English.
   Nothing is built unless it was approved: every object lists the frames it was read in (a habit with these time words,
   a plan, a task that can be "not done yet"…), and genSpec lets a sentence through only inside those frames. A sentence
   that is correct but that nobody would say (My boss is sleeping on the sofa right now) is not a sentence of the generator.
   A generated sentence is a "speak" item of the practice (practice.js): the same screen, the checker, the reason, the
   points, the tool's counters and the review. Its key holds the parts, so mk() can build it again:
     gen:<structure>:<form>:<who>:<verb>:<object>:<time>:<extra>
   genSpec checks that the parts go together, genMk builds the item, genKeys draws a round, vGen is the screen.
   P.gen = {sel: the structures that were chosen, k: {structure: [right, answered]}, t: {structure: [ms to the first letter, answers]}}. */
const GEN={S:{},SL:[],V:{},VL:[],HAVE:[],BE:[],T:{},EV:[],PAIRS:[]};
/* the frames of an object: "H:ame.F.A+" → {H:'ame',F:true,A:'+'}. A and S without a sign are both signs, D1 and D2 without letters are all four. */
function genFrames(s){const f={};String(s||'').split('.').forEach(t=>{if(!t)return;const i=t.indexOf(':');let k=i>0?t.slice(0,i):t,v=i>0?t.slice(i+1):true;
  if(i<0&&/[+-]$/.test(t)){k=t.slice(0,-1);v=t.slice(-1)}if(v===true&&(k==='A'||k==='S'))v='+-';if(v===true&&k==='D1')v='21mt';if(v===true&&k==='D2')v='36s2';f[k]=v});return f}
/* a list of objects: [who]English=Hebrew@frames */
const genList=s=>String(s).split(';').map(x=>{const i=x.indexOf('='),e=x.slice(0,i),m=(e.match(/^[&%$<+1^]+/)||[''])[0],r=x.slice(i+1),j=r.indexOf('@');return {e:e.slice(m.length),h:j<0?r:r.slice(0,j),m,f:genFrames(j<0?'':r.slice(j+1))}});
(function(){
 window.GEN_SUBJ.split('\n').forEach(l=>{const [id,w,k,he,p,o,cx]=l.split('|');const s={id,w,k,he,p:+p,o,cx:cx||'',np:!/^(I|you|he|she|we|they)$/.test(w)};GEN.S[id]=s;GEN.SL.push(s)});
 window.GEN_VERBS.split('\n').forEach(l=>{const [id,b,p,pp,inf,pr,pa,fu,fl,wh,ob]=l.split('|');const v={id,b,p,pp,inf,pr:pr.split(' '),pa:pa?pa.split(' '):null,fu:fu?fu.split(' '):null,fl:fl||'',w:genFrames(wh),o:genList(ob)};GEN.V[id]=v;GEN.VL.push(v)});
 GEN.HAVE=genList(window.GEN_HAVE);
 GEN.BE=window.GEN_BE.split('\n').map(l=>{const [a,d,pt,cl]=l.split('|'),i=a.indexOf('='),h=a.slice(i+1),w=h.split(' ');return {e:a.slice(0,i),h:w.length===3?w:[h,h,h],d:d||'',p:pt||'',m:cl||''}});
 Object.keys(window.GEN_TIME).forEach(k=>GEN.T[k]=genList(window.GEN_TIME[k]));
 GEN.EV=window.GEN_EVENTS.split('\n').map(l=>{const [h,e,s]=l.split('|');return {h,e,s:s||''}});
 GEN.PAIRS=window.GEN_PAIRS.split('\n').map(l=>l.split('>').map(x=>{const i=x.indexOf(':'),v=GEN.V[x.slice(0,i)];return [v,v?v.o.findIndex(o=>o.e===x.slice(i+1)):-1]}));
})();
/* the letters of the time words in the frames, by the order of the lists in GEN_TIME, and of the events in GEN_EVENTS */
const GLT={freq:'amkstew',past:'ynwdmsoalt',fut:'twnmsy',day:'0dtn',hours:'21mt',years:'36s2',ev:'camrgpd'};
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
/* how many time words and extras a structure has (the sizes of the loops).
   present simple: 0-6 the frequency words, 7 none (a fact), 8 usually, 9 always. will and might: 0 none, then the future words. */
const GENT={ps:10,was:10,past:10,pc:3,going:6,will:7,can:4,must:4,might:7,dur:8,durb:4},GENX={will:3,pastc:GEN.EV.length,just:2,want:GEN.SL.length};
/* the tool that teaches a structure in a form */
function genTool(k,f){const q=f==='?'||f[0]==='q';
 return {be:f==='+'?'be1':'beq',ps:f==='+'?'ps':f==='-'?'psn':f==='?'?'doq':'whq',hv:'hv',can:q?'canr':'can',was:'pst',past:f==='+'?'pst':'pstq',pc:'pc',pastc:'psc',going:'gt',will:'wil',must:'must',should:'shd',ever:'ever',just:'just',yet:'yet',dur:'dur',durb:'dur',used:'usd',if1:'if1',if2:'if2',if3:'if3',might:'mby',want:'wantto',shh:'shh'}[k]}

/* ---------- Hebrew ---------- */
const GPR=[0,0,1,0,1,2,2,2],GPA=[0,1,1,2,3,4,5,6],GFU=[0,1,2,3,1,4,5,6];
const GHAYA=['הייתי','היית','היית','היה','הייתה','היינו','הייתם','היו'],GDAT=['לי','לך','לך','לו','לה','לנו','לכם','להם'];
const GHW={can:['יכול','יכולה','יכולים'],know:['יודע','יודעת','יודעים'],must:['חייב','חייבת','חייבים'],need:['צריך','צריכה','צריכים'],go:['הולך','הולכת','הולכים'],want:['רוצה','רוצה','רוצים']};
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
/* my boss … the boss, the manager … to the manager: who does it is not also what comes after the verb */
const gSelf=(S,o)=>S.np&&new RegExp('\\b'+S.w.split(' ').pop()+'\\b','i').test(o||'');
/* Everyone stays in their own world: my boss and the manager do not cook dinner or sleep on the sofa (P, &), family, friends
   and neighbors do not fix the bug (%), my parents do not study for the exam (<), and the client does only what is marked $.
   1 is what one person does (finds a new job, works at a bank): not for we, they, my parents, my friends.
   A group (my parents, my friends, our neighbors) is not at the office with me: it does only what is marked ^. */
const gGroup=S=>S.np&&S.p===7;
const gDom=(S,m)=>!(/[wc]/.test(S.cx)&&m.includes('&')||/[ho]/.test(S.cx)&&m.includes('%')||(S.cx==='o'||S.id==='nb')&&m.includes('<')||S.p>=5&&m.includes('1')||gGroup(S)&&!m.includes('^'));
/* "want someone to": who wants and who does it are from one world. My neighbors and my friends do not want things from
   others here, my sister and my parents do not want office tasks (% or $) and the client wants only them. "my boss" and
   "my sister" do it only for I (I want my sister to…), or my sister for my parents, and the boss, the manager and the
   client are asked only for what the client can do ($: I want the manager to read the contract). */
const gWant=(S,S2,O)=>{const of=/[%$]/.test(O.m);return !/^(nb|fr)$/.test(S.id)&&S2.id!=='nb'&&!(/[ho]/.test(S.cx)&&of)&&!(S.cx==='c'&&!of)&&(!S2.cx||(S.id==='i'||S.id==='par'&&S2.id==='sis')&&(!/[wc]/.test(S2.cx)||O.m.includes('$')))};
/* and about our neighbors I know only what can be seen from next door: where they live and travel, what they buy, sell and build */
const GENNB=/^(live|sell|buy|rent|build|fly|visit|drive|speak|listen|fix|come|work)$/;
const gFits=(S,V,O)=>gDom(S,O.m)&&!(S.id==='nb'&&V&&!GENNB.test(V.id))&&!(/[wc]/.test(S.cx)&&V&&V.fl.includes('P'))&&(S.cx!=='c'||O.m.includes('$'));
const genSame=(a,b)=>a.id===b.id||a.k==='you'&&b.k==='you'||/^(i|we)$/.test(a.id)&&/^(i|we)$/.test(b.id);
/* N alone: right now and at the moment. N:m only at the moment (is learning English), N:r only right now */
const gNow=(N,ti)=>!!N&&(N===true||N.includes('rm'[ti]));
/* the frame that a structure needs on the object (genSpec checks the rest) */
const GENNEED={ps:['H','F','Y'],past:['P'],pc:['N','W'],pastc:['K'],going:['G'],will:['V','O'],might:['G','V'],can:['C'],must:['M'],should:['A'],used:['U'],ever:['E'],just:['J'],yet:['J'],shh:['S'],dur:['D1','D2'],want:['T']};
/* the parts of a key, checked. null when they do not go together.
   Telling someone about themselves is odd (You drink coffee every morning), so in the structures that tell what is,
   "you" comes in questions (and in "You haven't sent it yet"). A question about myself is odd too (Do I work from home?). */
function genSpec(k,f,sid,vid,oi,ti,x){const S=GEN.S[sid];if(!S||!GENF[k]||!GENF[k].includes(f))return null;oi=+oi||0;ti=+ti||0;x=+x||0;
 const q=f==='?'||f[0]==='q',neg=f==='-',you=S.k==='you',us=S.id==='we',me=S.id==='i',mine=me||us,sp={k,f,S,oi,ti,x};
 /* what do I know about our neighbors? What they have, where they are and what they did, not what they have to do today */
 if(S.id==='nb'&&/^(pc|pastc|can|must|should|shh|want|dur)$/.test(k)||S.id==='nb'&&(f==='qa'||f==='qw'))return null;
 if(k==='be'||k==='was'||k==='durb'){const O=GEN.BE[oi];if(!O||vid!=='be'||x||S.cx==='c'&&!O.m.includes('$')||gGroup(S)&&!O.m.includes('^')||q&&mine||you&&!q||neg&&O.m.includes('+'))return null;sp.O=O;
  if(k==='be')return ti?null:sp;
  if(k==='was'){const T=GEN.T.past[ti];if(!T||!O.p.includes(GLT.past[ti]))return null;sp.T=T;return sp}
  const T=O.d&&GEN.T[O.d==='d'?'days':'hours'][ti];if(!T||q&&ti)return null;sp.T=T;return sp}
 if(k==='hv'){const O=GEN.HAVE[oi];if(!O||vid!=='have'||ti||x||q&&me||q&&us&&O.m.replace('^','')!=='$'||!q&&you||gSelf(S,O.e)||!gDom(S,O.m)||neg&&O.m.includes('+')||S.cx==='c'&&!O.m.includes('$'))return null;sp.O=O;return sp}
 if(/^if[123]$/.test(k)){const P=GEN.PAIRS[+String(vid).slice(1)];if(!P||vid[0]!=='p'||oi||ti||x||P.some(p=>!p[0]||p[1]<0))return null;
  if(k==='if3'&&P.some(p=>p[0].id==='getup')||P.some(p=>gSelf(S,p[0].o[p[1]].e)||!gFits(S,p[0],p[0].o[p[1]])))return null;sp.P=P;return sp}
 const V=GEN.V[vid];if(!V)return null;sp.V=V;const told=you&&!q;
 /* "What…?" and "Where…?" have no object: they are kept under the first one, and their frames are the verb's */
 if(f==='qa'||f==='qw'){const W=V.w;if(oi||x||me||us&&k!=='going'||S.cx==='c'||/[wc]/.test(S.cx)&&V.fl.includes('P'))return null;sp.O=V.o[0];
  if(f==='qw')return k==='ps'&&V.fl.includes('p')&&!ti?sp:null;
  if(k==='ps'){if(ti===7)return W.F?sp:null;const T=GEN.T.freq[ti];if(!T||!W.H||!W.H.includes(GLT.freq[ti]))return null;sp.T=T;return sp}
  if(k==='pc'){const T=GEN.T.now[ti];if(!T||ti>1||!gNow(W.N,ti))return null;sp.T=T;return sp}
  if(k!=='past'&&k!=='going')return null;const key=k==='past'?'past':'fut',T=GEN.T[key][ti],L=W[k==='past'?'P':'G'];if(!T||!L||!L.includes(GLT[key][ti])||k==='going'&&V.id==='go')return null;sp.T=T;return sp}
 const O=V.o[oi];if(!O||gSelf(S,O.e))return null;sp.O=O;const F=O.f;
 if(!(GENNEED[k]||[]).some(n=>F[n])||!gFits(k==='want'?GEN.SL[x]||S:S,V,O))return null;
 /* a time word of a list, when the frame has its letter */
 const tm=(list,i,letters)=>{const T=GEN.T[list][i];if(!T||!letters||letters===true||!letters.includes(GLT[list][i]))return false;sp.T=T;return true};
 switch(k){
  case 'ps':if(x||q&&mine||told)return null;
   if(f==='qn')return F.Qp&&F.H&&!ti?sp:null;if(f==='qy'&&!F.B)return null;
   if(ti===7)return F.F&&!(neg&&F.F==='+')?sp:null;if(ti>7){if(!F.Y||ti>9)return null;sp.usu=ti===9?['always','תמיד']:['usually','בדרך כלל'];return sp}
   return (!neg||ti===3||ti===6)&&tm('freq',ti,F.H)?sp:null;
  case 'pc':{const T=GEN.T.now[ti];if(!T||x||q&&mine||told||!(ti===2?F.W:gNow(F.N,ti)))return null;sp.T=T;return sp}
  case 'past':if(x||q&&me||q&&us&&!F.J||you&&!q&&!(neg&&F.J))return null;
   if(f==='qn')return F.Q&&!ti?sp:null;if(f==='qy'&&!F.B)return null;
   /* a negative only where it was expected to happen (didn't send the report), not "didn't meet an old friend" */
   if(neg&&!F.x)return null;return tm('past',ti,F.P)?sp:null;
  case 'pastc':{const E=GEN.EV[x];if(!E||ti||you||!F.K.includes(GLT.ev[x])||E.s&&genSame(S,GEN.S[E.s]))return null;sp.E=E;return sp}
  case 'going':if(x||q&&me||told||V.id==='go'||neg&&!(F.x||F.Q))return null;if(f==='qn')return F.Q&&!ti?sp:null;return tm('fut',ti,F.G)?sp:null;
  case 'will':if(V.fl.includes('I')&&me||V.fl.includes('F'))return null;
   if(f==='+'&&x===2){if(!F.O||!/^(i|we)$/.test(S.id))return null}else if(x>(f==='+'?1:0)||!F.V)return null;
   return !ti||tm('fut',ti-1,F.G)?sp:null;
  case 'might':if(x||you||V.fl.includes('I')&&me||V.fl.includes('F')||neg&&!(F.V||F.J))return null;return !ti||tm('fut',ti-1,F.G)?sp:null;
  case 'can':case 'must':{const L=F[k==='can'?'C':'M'];if(x||!L||L===true||neg&&L.includes('+')||!neg&&!q&&L.includes('-'))return null;if(k==='can'&&L.includes('k')){if(ti)return null;sp.know=1;return sp}
   if(!L.includes(GLT.day[ti]))return null;if(ti)sp.T=GEN.T.day[ti];return sp}
  case 'should':return ti||x||q&&you||!F.A.includes(neg?'-':'+')?null:sp;
  case 'shh':return ti||x||!F.S.includes(neg?'-':'+')?null:sp;
  case 'used':return ti||x||q&&mine||told||neg&&F.U==='+'?null:sp;
  case 'ever':return ti||x||q&&mine||told||V.fl.includes('X')?null:sp;
  case 'just':return ti||x>1||you||V.fl.includes('X')?null:sp;
  case 'yet':return ti||x||q&&me||V.fl.includes('X')?null:sp;
  case 'dur':{if(x||ti>7||q&&mine||told)return null;if(q){if(ti)return null;sp.long=!!F.D2;return sp}const yr=ti>=4,L=F[yr?'D2':'D1'];
   if(!L||!L.includes(GLT[yr?'years':'hours'][ti%4]))return null;sp.T=GEN.T[yr?'years':'hours'][ti%4];sp.long=yr;return sp}
  case 'want':{const S2=GEN.SL[x];if(!S2||ti||genSame(S,S2)||gSelf(S2,O.e)||!gDom(S,O.m.replace('1','')+'^')||!gWant(S,S2,O)||q&&mine||told||V.fl.includes('I')&&S2.id==='i'||V.fl.includes('F'))return null;sp.S2=S2;return sp}}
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
  case 'pastc':return 'זה היה באמצע, בתהליך, כשקרה הדבר האחר, ולכן was או were ואחריו הפועל עם ing. מה שקרה בבת אחת, אחרי when, בא בעבר פשוט.';
  case 'going':return '״הולך ל…״ היא תוכנית שכבר הוחלט עליה, ולכן be + going to ואחריו הפועל בבסיס.';
  case 'will':return f==='+'&&sp.x===2?'״אל תדאג״ ואחריו הבטחה, או החלטה של הרגע: will, ובדיבור I\'ll. אחרי will הפועל בבסיס.':'מה שאתה חושב שיקרה הוא תחזית, ולכן will. אחרי will הפועל בבסיס, בלי to ובלי s.';
  case 'can':return (sp.know?'״יודע ל…״ הוא יכולת, ובאנגלית can (לא know to), ואחריו הפועל בבסיס, בלי to ובלי s.':'״יכול ל…״ באנגלית can, ואחריו הפועל בבסיס, בלי to ובלי s.')+(q?' בשאלה can קופץ לפני מי שעושה.':'');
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
   /* doesn't always = לא תמיד (תמיד לא would be never) */
   else{h=(neg&&u&&u[0]==='always'?gJ(S.he,'לא תמיד',gPr(V,S),O.h):gJ(wh&&wh[0],S.he,uh,lo,gPr(V,S),O.h,Th))+end;o.obj=O.e;o.time=Te}
   e=genEn('ps',f,S,V,o);if(V.id==='like')a.push(e.replace(/\blike(s?)\b/,'love$1'));break}
  case 'pc':if(f==='qa'){h=gJ('מה',S.he,gPr(V,S),Th)+'?';e=genEn('pc',f,S,V,{wh:'What',time:Te})}else{h=gJ(S.he,lo,gPr(V,S),O.h,Th)+end;e=genEn('pc',f,S,V,{obj:O.e,time:Te})}break;
  case 'past':{const o={wh:wh&&wh[1]};
   if(f==='qa'){h=gJ('מה',who,gPa(V,S),Th)+'?';o.time=Te}
   else if(f==='qn'){h=gJ('מתי',who,gPa(V,S),O.h)+'?';o.obj=O.e}
   else if(f==='qy'){h=gJ('למה',who,gPa(V,S),O.h,Th)+'?';o.obj=O.e;o.time=Te}
   else{h=(dr?(q?gJ(gPa(V,S),O.h,Th):gJ(Th,lo,gPa(V,S),O.h)):gJ(S.he,lo,gPa(V,S),O.h,Th))+end;o.obj=O.e;o.time=Te}
   e=genEn('past',f,S,V,o);break}
  case 'pastc':h=gJ(who,gPa(V,S),O.h,sp.E.h)+'. ('+GHAYA[S.p]+' באמצע)';e=genEn('pastc','+',S,V,{obj:O.e,raw:1})+' '+sp.E.e+'.';a.push(gCap(sp.E.e)+', '+genEn('pastc','+',S,V,{obj:O.e,low:1}));break;
  case 'going':{const o={wh:wh&&wh[1]};
   if(f==='qa'){h=gJ('מה',S.he,gW('go',S),V.inf,Th)+'?';o.time=Te}
   else if(f==='qn'){h=gJ('מתי',S.he,gW('go',S),V.inf,O.h)+'?';o.obj=O.e}
   else{h=gJ(S.he,lo,gW('go',S),V.inf,O.h,Th)+end;o.obj=O.e;o.time=Te;a.push(genEn('pc',f,S,V,o))}
   e=genEn('going',f,S,V,o);break}
  case 'will':{const inH='ש'+gJ(S.he,gFu(V,S),O.h,Th),o={obj:O.e,time:Te,low:1,raw:1},inE=genEn('will','+',S,V,o),inG=genEn('going','+',S,V,o);
   if(f==='+'&&sp.x===2){h='אל תדאג, '+gJ(S.he,gFu(V,S),O.h,Th)+'.';e="Don't worry, "+inE+'.'}
   else{const L=f==='-'?['אני לא חושב ','I don\'t think ']:f==='?'?[['אתה חושב ','את חושבת ','אתם חושבים '][S.k==='you'?GPR[S.p]:0],'Do you think ']:sp.x===1?['אני בטוח ','I\'m sure ']:['אני חושב ','I think '];h=L[0]+inH+end;e=L[1]+inE+end;a.push(L[1]+inG+end)}break}
  case 'might':{const o={obj:O.e,time:Te};h=gJ('אולי',S.he,lo,gFu(V,S),O.h,Th)+'.';e=genEn('might',f,S,V,o);a.push(e.replace(' might ',' may '),'Maybe '+genEn('will',f,S,V,Object.assign({low:1},o)));break}
  case 'can':case 'must':h=gJ(S.he,lo,gW(sp.know?'know':k,S),V.inf,O.h,Th)+end;e=genEn(k,f,S,V,{obj:O.e,time:Te});break;
  case 'should':h=gJ(lo,'כדאי',gDat(S),V.inf,O.h)+end;e=genEn('should',f,S,V,{obj:O.e});break;
  /* a state that is over is plain past in Hebrew (פעם גרתי בחיפה); a habit that is over is הייתי + the present (פעם הייתי שותה קפה), so that פעם is not read as "one time" */
  case 'used':h=(!O.f.H&&!O.f.Y?gJ('פעם',who,lo,gPa(V,S),O.h):gJ('פעם',who,lo,GHAYA[S.p],gPr(V,S),O.h))+end;e=genEn('used',f,S,V,{obj:O.e});break;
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
 const W={ps:['H','F'],pc:['N'],past:['P'],going:['G']}[k]||[];return GEN.VL.filter(V=>V.o.some(o=>GENNEED[k].some(n=>o.f[n]))||W.some(n=>V.w[n])).map(V=>[V.id,V.o.length])}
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
/* A sentence that waits in the review and can no longer be built (its parts were filtered out in a later version) would
   wait there forever and be counted as due. Called once when the app starts. */
function genPrune(){let n=0;for(const k in P.deck)if(k.slice(0,4)==='gen:'&&!genMk(k)){delete P.deck[k];n++}return n}
/* ---------- the chain: one sentence, and then one change at a time ----------
   In a conversation the hard part is to move between structures on the same thought: she drinks → she doesn't drink →
   does she drink? → she drank yesterday. A chain is a new sentence (with its Hebrew, like every sentence of the generator)
   and after it up to three links. A link has no new Hebrew: it shows the sentence that was just said and what to change.
   Every link is a sentence of the generator with its own key (approved like all the others), it keeps who, the verb and
   what comes after it, and it differs from the sentence before it in one thing: the form (statement, negative,
   question) or the structure (a habit, now, the past, a plan…). */
const GENFAM=[['ps','pc','past','going','can','must','should','might','used','ever','yet','just'],['be','was'],['if1','if2','if3']];
/* the sentences that are one change away from this one, inside the structures that are allowed */
function genLinks(key,allowed){const [,k,f,sid,vid,oi,ti,x]=String(key).split(':'),out=[];if(!/^[-+?]$/.test(f)||k==='will')return out;
 const to=(k2,f2)=>{const L=[],nt=GENT[k2]||1;for(const x2 of k2===k?[+x]:k2==='just'?[0,1]:[0])for(let t=0;t<nt;t++)if(genSpec(k2,f2,sid,vid,oi,t,x2))L.push(genKey(k2,f2,sid,vid,oi,t,x2));
  if(!L.length)return;const same=k2===k&&L.find(q=>q.split(':')[6]===String(+ti));out.push(same||L[Math.floor(Math.random()*L.length)])};
 ['+','-','?'].forEach(f2=>{if(f2!==f&&GENF[k].includes(f2))to(k,f2)});
 const fam=GENFAM.find(F=>F.includes(k));if(fam)fam.forEach(k2=>{if(k2!==k&&(!allowed||allowed.has(k2))&&GENF[k2].includes(f))to(k2,f)});
 return out}
/* a chain from a sentence: up to n links, never back to a structure and form that the chain already had */
function genChain(base,n,allowed){const kf=q=>q.split(':').slice(1,3).join(),keys=[base],had=new Set([kf(base)]);
 while(keys.length<=n){const L=genLinks(keys[keys.length-1],allowed).filter(q=>!had.has(kf(q)));if(!L.length)break;const q=L[Math.floor(Math.random()*L.length)];keys.push(q);had.add(kf(q))}
 return keys}
/* what to change, in the words of the meaning (so the learner still chooses the structure): from the spec a to the spec b.
   It names the new time word, and says when the time word goes (She drinks coffee every morning → She doesn't drink coffee). */
function genTask(a,b){const tl=s=>s.usu?s.usu[1]:s.T&&s.T.h||'',tb=tl(b),q=b.f==='?',neg=b.f==='-',w=tb?' ״'+tb+'״':'',drop=tl(a)&&!tb?', בלי מילת הזמן':'';
 if(a.k===b.k)return (neg?(b.k==='ever'?'הפעם: אף פעם לא':b.k==='yet'?'הפעם: עוד לא':b.k==='might'?'הפעם: אולי לא':'הפעם בשלילה'):q?'הפעם כשאלה':'הפעם בחיוב')+(tb&&tb!==tl(a)?', עם'+w:drop);
 const L={ps:tb?'הפעם כהרגל:'+w:'הפעם כעובדה',pc:'הפעם זה קורה:'+w,past:'הפעם זה קרה ונגמר:'+w,going:'הפעם זו תוכנית:'+w,can:b.know?'הפעם: יודע איך':'הפעם: יכול'+w,must:'הפעם: חייב'+w,should:'הפעם: כדאי',
  might:'הפעם: אולי'+w,used:'הפעם: בעבר כן, והיום כבר לא',ever:'הפעם כניסיון בחיים: מתישהו, עד היום',yet:neg?'הפעם: עוד לא':'הפעם: כבר…? עד עכשיו',just:b.x?'הפעם: כבר':'הפעם: בדיוק',was:'הפעם בעבר:'+w,be:'הפעם בהווה',
  if1:'הפעם כאפשרות אמיתית: אם זה יקרה',if2:'הפעם כדמיון על עכשיו',if3:'הפעם על העבר: זה לא קרה'}[b.k]||'הפעם אחרת';
 return L+drop+(b.k==='yet'?'':neg?' (עדיין בשלילה)':q?' (עדיין שאלה)':'')}
/* a round of chains: c new sentences, each with up to n links. GENCH keeps what a link shows: {prev, task, i, n}.
   The links stay inside the structures that were chosen. When those have no chain (only "have been + ing"), every structure is allowed. */
let GENCH={};
function genChainRound(c,n){const G=genP(),sel=genSel(),used=new Set(RECENT),out=[];GENCH={};
 const draw=allowed=>{const W={};(allowed?sel:GENIDS).forEach(k=>{const r=G.k[k]||[0,0];W[k]=r[1]<3?3:1+3*(1-r[0]/r[1])});let best=null;
  for(let g=0;g<80;g++){const base=genDraw(wpick(W),used);if(!base||!/^[-+?]$/.test(base.split(':')[2]))continue;const ch=genChain(base,n,allowed);
   if(ch.some(q=>used.has(q)&&q!==base))continue;if(!best||ch.length>best.length)best=ch;if(ch.length>n)break}
  return best&&best.length>1?best:null};
 for(let i=0;i<c;i++){const ch=draw(new Set(sel))||draw(null);if(!ch)continue;
  ch.forEach((q,j)=>{used.add(q);out.push(q);if(j){const a=genSpec.apply(null,ch[j-1].split(':').slice(1)),b=genSpec.apply(null,q.split(':').slice(1));GENCH[q]={prev:genBuild(a).e,task:genTask(a,b),i:j,n:ch.length-1}}})}
 return out}

/* ---------- how fast the answer starts ----------
   The gap between understanding and speaking is also time: in a conversation there are two or three seconds to start a
   sentence. The generator measures, quietly, from the moment a sentence is on the screen to the first letter that is
   typed or the first word that the microphone hears. It never changes the points; the end of the round shows it. */
function genFirst(){const it=typeof S!=='undefined'&&S&&S.items[S.i];if(it&&it.gen&&it._t0&&!it._lat&&!it._done)it._lat=Math.max(1,Date.now()-it._t0)}
function genLatHTML(){const L=S&&S.lat||[];if(L.length<3)return '';const G=genP(),avg=a=>a.reduce((x,y)=>x+y,0)/a.length,sec=ms=>(ms/1000).toFixed(1),by={};
 L.forEach(([k,ms])=>(by[k]=by[k]||[]).push(ms));const rows=Object.keys(by).map(k=>[k,avg(by[k])]).sort((a,b)=>b[1]-a[1]);
 return `<div class="card gnlat"><h2>כמה מהר התחלת לענות</h2><p><b class="gnsec">${sec(avg(L.map(x=>x[1])))}</b> שניות בממוצע, בתשובות הנכונות.</p>
 ${rows.length>1?`<ul>${rows.map(([k,ms])=>{const h=G.t&&G.t[k],nm=GENKIND.find(x=>x[0]===k);return `<li><bdi dir="ltr" class="nowd">${esc(nm[2])}</bdi><span><b>${sec(ms)}</b>${h&&h[1]>=6?`<small>בדרך כלל ${sec(h[0]/h[1])}</small>`:''}</span></li>`}).join('')}</ul>`:''}
 <p class="mut small">מהרגע שהמשפט מופיע ועד האות הראשונה שהקלדת או המילה הראשונה שאמרת. הזמן לא משפיע על הנקודות.</p></div>`}
/* called by rec(): how each structure goes */
function genNote(it,ok){const G=genP(),r=G.k[it.gen]=G.k[it.gen]||[0,0];r[1]++;if(ok)r[0]++;if(r[1]>40){r[0]=Math.round(r[0]/2);r[1]=Math.round(r[1]/2)}G.n=(G.n||0)+1;
 /* the time to the first letter or word, of right answers at the first try: G.t = {structure: [sum of ms, answers]} */
 if(ok&&!it._re&&it._lat>0&&it._lat<60000){G.t=G.t||{};const t=G.t[it.gen]=G.t[it.gen]||[0,0];t[0]+=it._lat;t[1]++;if(t[1]>30){t[0]=Math.round(t[0]/2);t[1]=Math.round(t[1]/2)}
  if(typeof S!=='undefined'&&S)(S.lat=S.lat||[]).push([it.gen,it._lat])}}

/* ---------- the screen ---------- */
function vGen(){const G=genP(),sel=new Set(genSel()),ready=genCounts(),tot=ready?[...sel].reduce((a,k)=>a+GENN[k],0):0,all=ready?GENIDS.reduce((a,k)=>a+GENN[k],0):0;if(!ready&&!GENBUSY){GENBUSY=true;setTimeout(genCountSoon,80)}
 const chip=([k,he,en])=>{const r=G.k[k],on=sel.has(k);return `<button class="xrc gnc" data-act="gentog" data-k="${k}" aria-pressed="${on}"><span><span class="gnh">${esc(he)}</span><bdi dir="ltr" class="gne nowd">${esc(en)}</bdi></span>${r&&r[1]?`<b>${r[0]}/${r[1]}</b>`:''}</button>`};
 const mine=GENKIND.filter(x=>genReached(x[0])),ahead=GENKIND.filter(x=>!genReached(x[0]));
 return `<section class="band gen"><div class="kicker"><a href="#practice">תרגול</a></div><h1>מחולל המשפטים</h1>
 ${hostHTML('בכל סבב עשרה משפטים חדשים, שנבנים עכשיו ולא חוזרים. אני נותן משפט בעברית, והרמז למבנה בתוך המשפט: ״כל בוקר״, ״עכשיו״, ״כבר שעתיים״. אתה בוחר את המבנה, ואומר או כותב את המשפט באנגלית.',{mood:'happy'})}
 <div class="card gnsum" aria-live="polite">${ready?`<b class="gnnum">${tot.toLocaleString('en-US')}</b><span>משפטים שונים במבנים שבחרת, מתוך ${all.toLocaleString('en-US')} שהמחולל יודע לבנות.</span>`:'<span>סופר כמה משפטים שונים אפשר לבנות…</span>'}</div>
 <button class="btn cta" data-act="gengo"${sel.size?'':' disabled'}><span><small>10 משפטים, ${sel.size===1?'מבנה אחד':sel.size+' מבנים'} מעורבבים</small><b>התחל סבב</b></span>${uIcon('go')}</button>
 <button class="btn2 cta gnx" data-act="genxgo"${sel.size?'':' disabled'}><span><small>משפט חדש, ואז משנים אותו: שלילה, שאלה, זמן</small><b>סבב שרשרת</b></span>${uIcon('go')}</button>
 ${mine.length?`<h2 class="ph">מבנים שכבר הגעת אליהם במסלול</h2><div class="xrchips">${mine.map(chip).join('')}</div>`:''}
 ${ahead.length?`<h2 class="ph">${mine.length?'מבנים שעוד לפניך במסלול':'כל המבנים'}</h2>${mine.length?'<p class="mut small">אפשר לתרגל אותם כבר עכשיו. ההסבר המלא של כל מבנה מחכה בשיעור שלו.</p>':''}<div class="xrchips">${ahead.map(chip).join('')}</div>`:''}
 <div class="grid2">${mine.length?'<button class="btn2" data-act="genmine">רק מה שלמדתי</button>':''}<button class="btn2" data-act="genall">כל המבנים</button></div>
 <p class="mut small">המספר ליד מבנה: כמה משפטים שלו יצאו נכון מתוך האחרונים. מבנה שהולך פחות טוב חוזר יותר. משפט שלא יצא חוזר מחר בחזרה. בסוף כל סבב מופיע כמה מהר התחלת לענות.</p></section>`}
function genAct(a,el){const G=genP();
 switch(a){
 case 'gentog':{const s=new Set(genSel()),k=el.dataset.k;if(s.has(k))s.delete(k);else s.add(k);if(!s.size){toast('צריך לבחור מבנה אחד לפחות.');return}G.sel=GENIDS.filter(x=>s.has(x));break}
 case 'genall':G.sel=GENIDS.slice();break;
 case 'genmine':{const r=GENIDS.filter(genReached);G.sel=r.length?r:GENIDS.slice(0,3);break}
 case 'gengo':G.sel=genSel();save();startSession('gen',null,'מחולל המשפטים');return;
 case 'genxgo':G.sel=genSel();save();startSession('genx',null,'שרשרת משפטים');return}
 save();render()}
