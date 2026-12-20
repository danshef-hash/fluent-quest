/* ---------- lessons, memory and the path ----------
   A lesson is 10 to 15 small screens (about 3 minutes) on one tool: an idea, and right after it something to do with it.
   Each tool has four lessons and a station test:
     1 meet it     what it means, how it sounds
     2 build it    the missing wagon, then whole sentences
     3 tell apart  typical mistakes, pairs, and "which structure do I need?"
     4 say it      aloud, with less and less help
     5 the test    8 new sentences, no hints. 6 right opens the memory of the tool.
   From the second lesson on, two screens come from tools that were learned before.
   Memory: a tool that passed comes back after 1, 3, 7, 16 and 35 days, three questions each time. Only a tool that was
   still there after 16 days counts as mastered. A failed check brings it back tomorrow, one step lower.
   P.les = {tool: {d: lessons done (a bit for each), t}}, P.mem = {tool: {b: step, d: due day, n: checks passed, u}},
   P.voc = the same for words, P.me = {tool: the learner's own sentence}, P.nd = the other stations of the path,
   P.res = the session to continue, P.daily.plan = what was already done today. */
const LES=[['להכיר','מה זה אומר, ואיך זה נשמע'],['לבנות','משפטים, חלק אחרי חלק'],['להבחין','מה נכון, ומה רק נשמע נכון'],['לדבר','בקול, עם פחות ופחות עזרה'],['מבחן התחנה','8 משפטים חדשים, בלי רמזים']];
const MEMI=[1,3,7,16,35,60];
const lesOf=id=>P.les[id]||{d:0,t:0};
const lesDone=(id,n)=>!!(lesOf(id).d&(1<<n));
const lesCount=id=>[0,1,2,3].filter(n=>lesDone(id,n)).length;
const passed=id=>!!P.mem[id];
const exposed=id=>{const x=P.tools[id]||{};return passed(id)||lesOf(id).d>0||(x.rec||0)+(x.build||0)+(x.say||0)+(x.fast||0)>=6};
const learnedTools=()=>T.map(t=>t.id).filter(exposed);
/* where a tool stands, in words */
function memInfo(id){const m=P.mem[id],n=dayNum(today());if(!m){const c=lesCount(id);return {k:c?'learn':'new',t:c?'באמצע הלימוד':'חדש',d:c?c+' מתוך 4 שיעורים':''}}
 const due=m.d-n,when=due<=0?'בדיקת זיכרון היום':due===1?'בדיקת זיכרון מחר':'בדיקת זיכרון בעוד '+due+' ימים';
 return m.b>=4?{k:'master',t:'שליטה',d:when}:m.b>=3?{k:'remember',t:'זוכר',d:when}:{k:'know',t:'יודע',d:when}}

/* ---------- which examples suit which step ---------- */
const sameS=s=>words(s).join(' ').toLowerCase().replace(/[’']m\b/g,' am').replace(/[’']re\b/g,' are').replace(/\b(he|she|it|that|there)[’']s\b/g,'$1 is').replace(/[^a-z0-9 ]/g,'');
const single1=e=>!e.x&&!/[.?!…]\s+\S/.test(e.e);
const exScore=e=>{const w=words(e.e);return w.length+w.filter(x=>x.length>7).length*.6+(/,/.test(e.e)?2:0)+(e.n?2.5:0)};/* a sentence with a special note (a trick between the languages) waits for later */
const EASY={};
/* from the easiest up. With the focus on grammar: five short sentences to see the structure, then the rich ones (r), then the rest */
function easyEx(id){const g=gramOn(),k=id+(g?':g':'');if(EASY[k])return EASY[k];const L=TM[id].examples.map((e,i)=>({e,i,s:exScore(e)})).filter(x=>single1(x.e)&&words(x.e.e).length>=2).sort((a,b)=>a.s-b.s||a.i-b.i);
 const b=L.filter(x=>!x.e.r);return EASY[k]=g?[...b.slice(0,5),...L.filter(x=>x.e.r),...b.slice(5)]:L}
/* the wagons of an example, with at least two decisions: when the grammar gives fewer, the last part or the one who does it is chosen too */
const WPR=['I','You','He','She','We','They','It'],WPRH={i:'אני',you:'אתה, או אתם',he:'הוא',she:'היא',we:'אנחנו',they:'הם',it:'זה, או הדבר'};
const WAGC={};
function wagOf(id,i){const k=id+':'+i;if(WAGC[k]!==undefined)return WAGC[k];const t=TM[id],e=t&&t.examples[i];if(!e||!single1(e)||words(e.e).length>13)return WAGC[k]=null;
 const W=wagonsOf(e.e,e.h).map(x=>Object.assign({},x));let n=W.filter(x=>x.o).length;const r=seeded(k);
 if(n<2){const su=W.find(x=>!x.o&&x.k==='subj'&&WPR.includes(x.w));if(su&&!(su.w==='You'&&/^(אסור|מותר|אפשר)/.test(e.h))){const o=WPR.filter(x=>x!==su.w&&x!=='It'&&!(/^(He|She)$/.test(x)&&/^(He|She)$/.test(su.w)&&false)).sort(()=>r()-.5).slice(0,2);su.l='מי';su.o=o.map(x=>[x,`${x} הוא ״${WPRH[x.toLowerCase()]}״. כאן מדובר על ״${WPRH[su.w.toLowerCase()]}״, ולכן ${su.w}.`]);n++}}
 if(n<2){const li=W.length-1,la=W[li];if(la&&!la.o&&la.k==='rest'&&W.length>1){const tail=tailP(la.w),core=la.w.slice(0,la.w.length-tail.length);const o=[];easyEx(id).map(x=>x).sort(()=>r()-.5).forEach(x=>{if(o.length>=2||x.i===i)return;const z=wagonsOf(x.e.e);const y=z[z.length-1];if(z.length<2||y.o||y.k!=='rest')return;const c=y.w.slice(0,y.w.length-tailP(y.w).length);if(c&&c!==core&&!o.some(q=>q[0]===c)&&Math.abs(words(c).length-words(core).length)<=2)o.push([c,'החלק הזה שייך למשפט אחר: '+x.e.h])});
  if(o.length===2){la.o=o;la.l='השאר';la.p=tail;la.w=core;n++}}}
 return WAGC[k]=(n>=2||W.some(x=>x.key))&&n<=6?W:null}
const wagEx=id=>easyEx(id).filter(x=>wagOf(id,x.i));

/* ---------- item types that live in lessons ---------- */
const STEPT=new Set(['idea','see','card','pair','bridge','me','tip','vf','rep']);
function mkL(p,key){const ty=p[0],t=TM[p[1]],i=+p[2];const q=mkQ(p,key);if(q!==undefined)return q;
 if(ty==='pick'){const s=window.PICKS[+p[1]];return s&&TM[s.t]?{type:ty,key,t:s.t,src:s}:null}
 if(ty==='chain'){const c=chainOf(key);return c?{type:ty,key,t:p[1],src:c}:null}
 if(!t)return null;
 if(ty==='idea'||ty==='me')return {type:ty,key,t:t.id,src:t};
 if(ty==='see'&&t.examples[i])return {type:ty,key,t:t.id,src:t.examples[i]};
 if(ty==='card'&&t.sections[i])return {type:ty,key,t:t.id,src:t.sections[i]};
 if(ty==='pair'&&t.pairs[i])return {type:ty,key,t:t.id,src:t.pairs[i]};
 if(ty==='bridge'&&t.bridges[i])return {type:ty,key,t:t.id,src:t.bridges.slice(i,i+3)};
 if(ty==='wag'&&wagOf(t.id,i))return {type:ty,key,t:t.id,src:t.examples[i],w:wagOf(t.id,i)};
 if(ty==='say'&&t.examples[i])return {type:ty,key,t:t.id,src:t.examples[i],lv:+p[3]||3};
 return null}
/* the chain: one sentence, one change at a time (who, not, a question, another time), said aloud.
   It only asks for forms that were already taught by the time of its tool: the negative joins with the tool that teaches it. */
const FORMT={be:{'+':'be1','-':'beq','?':'beq'},was:{'+':'pst','-':'pstq','?':'pstq'},ps:{'+':'ps','-':'psn','?':'doq'},past:{'+':'pst','-':'pstq','?':'pstq'},pc:'pc',pastc:'psc',pp:'ever',ppc:'dur',going:'gt',will:'wil',can:'can',should:'shd',must:'must',would:'if2',used:'usd'};
const tIdx=id=>T.findIndex(x=>x.id===id);
const formKnown=(st,f,tool)=>{const m=FORMT[st],o=typeof m==='string'?m:m[f];return tIdx(o)<=tIdx(tool)};
function chainOf(key){const [,tool,si,vi]=String(key).split(':'),st=TOOL_ENG[tool];if(!st||!ESTR[st]||!ESUBJ[+si]||!EVERB[+vi])return null;const K=f=>formKnown(st,f,tool),he=i=>ESUBJ[i].k==='he3';
 const used=[+si];const who=()=>{const l=used[used.length-1],n=[3,5,2,4,0].find(i=>!used.includes(i)&&he(i)!==he(l));const x=n===undefined?[4,0,1].find(i=>!used.includes(i)):n;used.push(x);return x};
 const L=[{c:conj(st,'+',+si,+vi)}];let f='+',w=+si;const toWho=()=>{w=who();const c=conj(st,f,w,+vi);L.push({q:'עכשיו על '+ESUBJ[w].w+' ('+WPRH[ESUBJ[w].w.toLowerCase()].split(',')[0]+')',c,y:f==='+'?whoRule(st,w):c.rule})},toForm=(x,q)=>{f=x;const c=conj(st,f,w,+vi);L.push({q,c,y:c.rule})};
 toWho();if(!K('-'))toWho();else toForm('-','עכשיו לשלילה');if(K('-')&&!K('?'))toWho();if(K('?')){toForm('?','עכשיו לשאלה')}
 const sh=(ESHIFT[st]||[]).find(x=>formKnown(x,'+',tool));
 if(sh){const c=conj(sh,'+',w,+vi);L.push({q:'ועכשיו '+ESHIFTH[sh],c,y:c.rule})}else toWho();
 return {st,L,h:isBeSt(st)?EBE[+vi%EBE.length].h:EVERB[+vi].h}}
function whoRule(st,si){const S=ESUBJ[si],he=S.k==='he3',w=S.w;
 return {be:`עם ${w} אומרים ${he?'is':'are'}. התיאור עצמו לא משתנה.`,was:`עם ${w} אומרים ${he?'was':'were'}.`,ps:he?`עם ${w} הפועל מקבל s.`:`עם ${w} הפועל נשאר בלי s, כמו במילון.`,pc:`עם ${w} אומרים ${he?'is':'are'}. ה־ing לא משתנה.`,going:`עם ${w} אומרים ${he?'is':'are'}. going to לא משתנה.`,past:'בעבר הפועל זהה לכולם. לא מוסיפים s גם עם he ו־she.',pastc:`עם ${w} אומרים ${he?'was':'were'}. ה־ing לא משתנה.`,pp:`עם ${w} אומרים ${he?'has':'have'}. הצורה השלישית לא משתנה.`,ppc:`עם ${w} אומרים ${he?'has':'have'} been. ה־ing לא משתנה.`,must:`עם ${w} אומרים ${he?'has to':'have to'}. הפועל אחריו לא משתנה.`,used:'used to זהה לכולם, והפועל אחריו לא משתנה.'}[st]||`${ESTR[st].s} זהה לכולם, והפועל אחריו לא משתנה: בלי s גם עם he ו־she.`}
const chainKeys=id=>{const st=TOOL_ENG[id];if(!st||!ESTR[st])return [];const vs=st==='ppc'?DURV:EVERB.map((_,i)=>i);return vs.map((v,j)=>'chain:'+id+':'+[0,3,5,1][j%4]+':'+v)};
/* a choice is fair only when the unit of every option is not ahead of the learner */
const uIdx=id=>UNITS.findIndex(u=>u.id===id);
function pickKeys(ok,lim){return window.PICKS.map((s,i)=>[s,i]).filter(([s])=>TM[s.t]&&ok(s.t)&&s.o.every(k=>uIdx(window.PICKL[k].u)<=lim)).map(([,i])=>'pick:'+i)}
function poolL(type,ok){const k=[];if(QT.has(type))return poolQ(type,ok);
 if(type==='pick')return pickKeys(ok,Math.max(uIdx(curUnit().id),...T.filter(t=>ok(t.id)).map(t=>uIdx(TU[t.id]))));
 if(type==='wag')T.forEach(t=>{if(ok(t.id))wagEx(t.id).forEach(x=>k.push('wag:'+t.id+':'+x.i))});
 if(type==='chain')T.forEach(t=>{if(ok(t.id))chainKeys(t.id).forEach(x=>{if(!k.includes(x))k.push(x)})});
 return k}

/* ---------- the plan of a lesson ---------- */
function lessonKeys(id,n){const t=TM[id],u=UM[TU[id]],E=easyEx(id),WG=wagEx(id).map(x=>x.i);const q=ty=>u[MCQ[ty]].map((m,i)=>m.t===id?mcqKey(ty,u.id,i):null).filter(Boolean);
 const ch=q('choose'),tr=q('trap'),me=q('meaning'),pk=pickKeys(x=>x===id,uIdx(u.id)),cn=chainKeys(id);
 /* a new sentence is taken once along the four lessons, and may come back later in a harder form; whatever is left is new in the test */
 const used=new Set();const take=(list,k)=>{const o=[];for(const i of list){if(o.length>=k)break;if(!used.has(i)){used.add(i);o.push(i)}}return o};
 const idx=E.map(x=>x.i),len0=i=>words(t.examples[i].e).length,tileOk=idx.filter(i=>len0(i)>=3&&len0(i)<=10),gr=WG.filter(i=>wagOf(id,i).some(gramK));
 const A0=take(gr,3),A1=take(tileOk,1),A2=take(idx,1),B0=take(gr,2),B1=take(tileOk,3),B2=take(WG,1),C0=take(gr,1),C1=take(WG,1),D0=take(idx,2),D1=take(idx,2);
 const ex=(ty,i,x='')=>i==null?null:ty+':'+id+':'+i+x,gp=i=>i==null?null:'gap:'+id+':'+i+':'+gapAt(id,i);
 /* the first of these that this tool has */
 const or=(...k)=>k.find(x=>x&&mk(x))||null;
 const out=n===0?['tip:'+id+':0',or(gp(A0[0]),ch[0]),ex('hear',A2[0],':1'),'tip:'+id+':1',or(gp(A0[1]),ch[1]),'match:'+id+':0',me[0],or(ex('best',A0[2]),tr[0]),ex('tiles',A1[0]),ch[0],or(ex('rep',A0[0]),ex('rep',A2[0]))]
  :n===1?['tip:'+id+':2',or(gp(B0[0]),ch[1]),ex('tiles',B1[0]),ex('say',B1[0],':1'),tr[0],ex('wag',B2[0]),or(ex('hear',A0[1],':2'),ex('hear',A1[0],':1')),ch[1],ex('tiles',B1[1]),or(ex('best',B0[1]),me[1]),ex('htiles',A1[0]),ex('say',B1[1],':1'),ex('tiles',B1[2])]
  :n===2?(()=>{/* two of the traps become "fix the mistake": the typical mistake of this structure, in its own sentences */const fx=fxKeys(id,2);return ['tip:'+id+':3',pqKey(id,0),pk[0]||me[2],tr[1],or(gp(C0[0]),ch[3]),pqKey(id,1),pk[1]||ch[3],ex('say',B1[2],':2'),fx[0]||tr[2],ex('wag',C1[0]),ex('say',C1[0],':2'),ch[3],fx[1]||tr[3]||me[2]]})()
  :n===3?[ex('rep',B1[1]),ex('say',A1[0],':2'),ex('say',B1[0],':2'),cn[0],ex('say',D0[0],':2'),ex('say',D0[1],':2'),or(ex('htiles',B1[2]),ex('tiles',B1[2])),pk[2]||or(ex('best',B0[0]),me[1]),ex('say',D1[0],':3'),ex('say',D1[1],':3'),'me:'+id]
  :(()=>{/* the test: sentences the lessons did not use come first, in a new order every time */
   const met=new Set([0,1,2,3].flatMap(k=>lessonKeys(id,k)).filter(k=>/^(choose|trap|meaning|pick):/.test(k)));const no=l=>pick(l.filter(k=>k&&!met.has(k)),99);
   const fresh=pick(idx.filter(i=>!used.has(i)),99).concat(pick(t.examples.map((e,i)=>i).filter(i=>!idx.includes(i)&&!t.examples[i].x),99),pick([...used],99)),len=i=>words(t.examples[i].e).length;
   /* the same sentence never shows up twice in one test: one question would give the answer to another */
   const said=new Set(),o=[],txt=k=>{const x=mk(k);if(!x)return '';const s=x.src;return sameS(x.type==='choose'?String(s.s).replace(/_+/,s.o[0]):x.type==='trap'?s.o[0]:x.type==='meaning'?s.s:s.e)};
   const add=(list,n)=>{for(const k of list){if(!n)break;const s=txt(k);if(!s||said.has(s))continue;said.add(s);o.push(k);n--}return n};
   const tl=fresh.filter(i=>tileOk.includes(i)).map(i=>'tiles:'+id+':'+i),sp=fresh.filter(i=>len(i)>=3&&len(i)<=(idx.includes(i)?12:15)).map(i=>'speak:'+id+':'+i);
   add(no(ch),2);add(no(tr),1);add(no(pk),1);add(tl,2);add([...no(me),...no(ch),...no(tr)],4-o.filter(k=>!/^tiles/.test(k)).length);const A=o.slice();o.length=0;add(sp,2);const B=o.slice();o.length=0;add(tl,6-A.length);
   const q=A.filter(k=>!/^tiles/.test(k)),b=[...A.filter(k=>/^tiles/.test(k)),...o];return [q[0],b[0],q[1],B[0],q[2],b[1],q[3],...b.slice(2),B[1]]})();
 const seen=new Set();return out.filter(k=>k&&!seen.has(k)&&seen.add(k)&&mk(k))}
/* reading never comes twice in a row: a question moves up between */
const READ=new Set(['idea','card','pair','bridge','tip']);
function weave(items){const a=items.slice();for(let i=1;i<a.length;i++)if(READ.has(a[i].type)&&READ.has(a[i-1].type)){const j=a.findIndex((x,k)=>k>i&&!READ.has(x.type)&&x.type!=='me');if(j>0)a.splice(i,0,a.splice(j,1)[0])}return a}
/* how far the learner got: the open unit, or the furthest unit with a lesson. Reviews never bring anything from beyond it,
   even when it was once tried in free practice. */
const reach=()=>Math.max(uIdx(curUnit().id),...T.filter(t=>lesOf(t.id).d||passed(t.id)).map(t=>uIdx(TU[t.id])));
const nearTools=()=>{const r=reach();return learnedTools().filter(id=>uIdx(TU[id])<=r)};
const nearDue=()=>{const r=reach();return dueKeys().filter(k=>{const x=mk(k);if(!x)return false;const u=unitOf(x.t)||(x.t==='v3'?UM[LEGACY]:null);return !u||uIdx(u.id)<=r})};
/* something from before: a mistake that is due, else a tool that was learned, the least practised first */
function oldKeys(id,n,not=new Set()){const L=nearTools().filter(x=>x!==id);if(!L.length)return [];const LS=new Set(L),out=[];
 pick(nearDue().filter(k=>{const x=mk(k);return x&&LS.has(x.t)&&!STEPT.has(x.type)&&!not.has(k)}),n).forEach(k=>out.push(k));
 const by=L.map(x=>[x,(lesOf(x).t||0)/864e5+Math.random()*4]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);let g=0;
 while(out.length<n&&g<24){const x=by[g%by.length],ty=['best','gap','tiles','choose'][(g+out.length)%4];g++;const p=pick(pool(ty,x).filter(k=>!RECENT.includes(k)&&!out.includes(k)),1)[0];if(p)out.push(p)}return out}
function lessonItems(id,n){let it=lessonKeys(id,n).map(mk);if(!HAS_TTS)it=it.map(x=>x.type==='hear'||x.type==='htiles'?mk(x.key.replace(/^hear:(\w+:\d+).*/,'best:$1').replace('htiles:','tiles:')):x).filter(Boolean);
 it=weave(it);if(n>=1&&n<=3)oldKeys(id,2).forEach((k,j)=>{const x=mk(k);if(x){x._old=true;it.splice(Math.min(it.length-1,[4,9][j]),0,x)}});return it}

/* ---------- today ---------- */
const memDue=()=>{const n=dayNum(today());return Object.keys(P.mem).filter(id=>TM[id]&&P.mem[id].d<=n).sort((a,b)=>P.mem[a].d-P.mem[b].d||P.mem[a].b-P.mem[b].b)};
/* a short review: the memory checks that are due (three questions for a tool), mistakes, words, then something light */
function warmItems(){const out=[],used=new Set(),tail=[];const add=(k,m)=>{if(!k||used.has(k))return false;const it=mk(k);if(!it)return false;used.add(k);if(m)it._m=m;out.push(it);return true};
 const one=(tys,id)=>{for(const ty of tys){const pl=pick(pool(ty,id).filter(k=>!RECENT.includes(k)&&!used.has(k)),1);if(pl.length)return pl[0]}return pool(tys[0],id)[0]};
 /* the longer a tool is remembered, the longer the sentences it is asked in */
 const far=id=>(P.mem[id]||{b:0}).b>=2;
 const sayOf=id=>{const k=pick(pool('speak',id).filter(k=>{const e=mk(k),n=words(e.src.e).length;return (far(id)?n>=6&&n<=15:n<=11)&&!RECENT.includes('say:'+k.slice(6)+':3')}),1)[0];return k?'say:'+k.slice(6)+':3':one(['tiles'],id)};
 memDue().slice(0,2).forEach(id=>{add(one(far(id)?['trap','choose']:['gap','choose','meaning'],id),id);add(one(far(id)?['tiles']:['best','tiles'],id),id);add(sayOf(id),id)});
 pick(nearDue().filter(k=>!/^v[hesm]:/.test(k)),4).forEach(k=>add(k));
 vocDue().slice(0,5).forEach(w=>add(wordQ(w)));
 /* the learner's own mistakes that keep coming back: fix them */
 fxWarm(2).forEach(k=>add(k));
 const L=nearTools();let g=0;while(out.length<8&&L.length&&g++<40){const id=L[Math.floor(Math.random()*L.length)];add(one([['gap','meaning'],['best','choose'],['tiles','wag'],['pick','chunk']][g%4],id))}
 /* and at the end, whole sentences aloud: from what was said least */
 const sd=id=>(P.tools[id]||{}).say||0;nearTools().filter(id=>!memDue().slice(0,2).includes(id)).sort((a,b)=>sd(a)-sd(b)+Math.random()*6-3).slice(0,3).forEach(id=>tail.push(sayOf(id)));
 return spread(out).concat(tail.filter(k=>k&&!used.has(k)).map(mk).filter(Boolean))}
/* speaking: choose the structure, change it, and say whole sentences. From the path: the tools of that unit first. */
function talkItems(uid){const L=nearTools();if(!L.length)return [];const LS=new Set(L),lim=Math.max(...L.map(id=>uIdx(TU[id])));const own=uid&&UM[uid]?UM[uid].tools.map(t=>t.id).filter(x=>LS.has(x)):[];const rcnt=own.length?own:L.slice().sort((a,b)=>(lesOf(b).t||0)-(lesOf(a).t||0)).slice(0,3);
 const from=(ty,n)=>{const a=pick(pool(ty,new Set(rcnt)).filter(k=>!RECENT.includes(k)),n),b=pick(pool(ty,LS).filter(k=>!a.includes(k)),n);const o=[];for(let i=0;i<n;i++){const x=(i%2?b:a).shift()||a.shift()||b.shift();if(x)o.push(x)}return o};
 const S0=from('speak',16).filter(k=>words(mk(k).src.e).length<=12);const sayK=(l,n)=>S0.splice(0,n).map(k=>k.replace('speak:','say:')+':'+l);
 const pk=pick(pickKeys(id=>LS.has(id),lim),2),cn=from('chain',1),rp=S0.splice(0,1).map(k=>k.replace('speak:','rep:'));
 return [...rp,pk[0],...sayK(2,2),cn[0],pk[1],...sayK(3,3)].filter(Boolean).map(mk).filter(Boolean)}
/* the test of a whole unit. It also opens the unit for someone who already knows it. */
function gateItems(u){const out=[],used=new Set();const one=(tys,id)=>{for(const ty of tys){const k=pick(pool(ty,id).filter(k=>!RECENT.includes(k)&&!used.has(k)),1)[0]||pick(pool(ty,id).filter(k=>!used.has(k)),1)[0];if(k){used.add(k);return mk(k)}}return null};
 const R=[['choose','gap'],['tiles'],['trap','best'],['speak']];R.forEach((r,j)=>{if(j===2&&u.tools.length>2)return;u.tools.forEach(t=>out.push(one(r,t.id)))});
 const ids=new Set(u.tools.map(t=>t.id));pick(pickKeys(x=>ids.has(x),uIdx(u.id)),1).forEach(k=>out.push(mk(k)));oldKeys(u.tools[0].id,3).map(mk).filter(x=>x&&!ids.has(x.t)).slice(0,2).forEach(x=>{x._old=true;out.push(x)});
 return spread(out.filter(Boolean))}
const planOf=()=>{rollDay();return P.daily.plan=P.daily.plan&&typeof P.daily.plan==='object'?P.daily.plan:{}};
const planMark=k=>{planOf()[k]=1;save()};

/* ---------- sessions: start, save, continue, finish ---------- */
const GUIDED=new Set(['lesson','check','warm','talk','vocab','gate']);
/* tool and n: a lesson (n 0 to 3) or its test (4). uid: the unit of a word lesson, a speaking station or a unit test. */
function startGuided(mode,tool,n,uid){let items,title;
 if(mode==='warm'){items=warmItems();title='חימום'}
 else if(mode==='talk'){items=talkItems(uid);title='לדבר'}
 else if(mode==='vocab'){items=wordItems(uid,n);title='מילים חדשות'}
 else if(mode==='gate'){items=gateItems(UM[uid]);title=UM[uid].title}
 else if(mode==='story'){items=storyItems(uid);title='המזוודה הכחולה'}
 else if(mode==='trip'){uid=uid||tripFree();items=tripItems(uid);title='מסע של משפט'}
 else if(mode==='flow'){items=flowItems(tool);title='רכבת מהירה'}
 else if(mode==='boost'){items=boostItems(tool);title='לחזק: '+TM[tool].name}
 else{items=lessonItems(tool,n);title=TM[tool].name;mode=n===4?'check':'lesson';uid=TU[tool];if(!P.read[tool])P.read[tool]=1}
 document.querySelectorAll('.cel').forEach(d=>{clearTimeout(d._t);d.remove()});CELON=false;
 if(!items.length){toast('אין עדיין מה לתרגל כאן. התחל בשיעור הראשון.');return}
 if(uid&&UM[uid]&&P.cu!==uid&&!['story','trip'].includes(mode)){P.cu=uid}/* an old episode does not move the path back */
 S={mode,tool:tool||null,n,uid:uid||null,title,items,i:0,ok:0,done:0,log:[],re:new Set(),wrong:[],mem:{},voc:{},combo:0,best:0,t0:Date.now(),x0:P.xp};items.forEach(it=>RECENT.push(it.key));while(RECENT.length>60)RECENT.shift();
 if(location.hash==='#session')renderSession();else location.hash='#session'}
function keepSession(){if(!S||!GUIDED.has(S.mode)||S.mode==='flow')return;P.res={m:S.mode,tool:S.tool,n:S.n,uid:S.uid,title:S.title,i:S.i,ok:S.ok,done:S.done,log:S.log,wrong:S.wrong,mem:S.mem,voc:S.voc,re:[...S.re],it:S.items.map(x=>[x.key,x.type,x._m||'',x._re?1:0,x._old?1:0]),d:today()};save()}
/* a session that was stopped can be continued for three days */
function resumable(){const r=P.res;if(!r||typeof r!=='object'||!Array.isArray(r.it)||!(r.i>0)||r.i>=r.it.length||dayNum(today())-dayNum(r.d)>3)return null;return r}
function resumeSession(){const r=resumable();if(!r)return false;const items=r.it.map(([k,ty,m,re,old])=>{const x=mk(k);if(!x)return null;if(ty==='shadow')x.type='shadow';if(m)x._m=m;if(re)x._re=true;if(old)x._old=true;return x});
 if(items.some(x=>!x)){P.res=null;save();return false}
 S={mode:r.m,tool:r.tool,n:r.n,uid:r.uid||null,title:r.title,items,i:r.i,ok:r.ok,done:r.done,log:arr(r.log),re:new Set(arr(r.re)),wrong:arr(r.wrong),mem:r.mem||{},voc:r.voc||{},combo:0,best:0,t0:Date.now(),x0:P.xp};
 if(location.hash==='#session')renderSession();else location.hash='#session';return true}
/* called for every graded answer of a guided session */
function guidedAnswer(it,ok){if(!S.mem)S.mem={};if(!S.voc)S.voc={};if(it._m&&!it._re){const m=S.mem[it._m]=S.mem[it._m]||[0,0];m[1]++;if(ok)m[0]++}
 if(it.t==='voc'&&it.type!=='vm'&&!it._re){const w=it.src.w;S.voc[w]=S.voc[w]===0?0:ok?1:0}}
function memPass(id,ok){const n=dayNum(today()),m=P.mem[id];
 if(!m){if(ok)P.mem[id]={b:0,d:n+MEMI[0],n:0,u:Date.now()};return}
 if(ok){m.b=Math.min(m.b+1,MEMI.length-1);m.n=(m.n||0)+1}else m.b=Math.max(0,m.b-1);m.d=n+(ok?MEMI[m.b]:1);m.u=Date.now()}
/* the end of a guided session: what it changes, and what to show */
function finishGuided(){const r={k:S.mode};P.res=null;const n=dayNum(today()),V=S.voc||{};
 if(S.mode==='lesson'){const was=lesDone(S.tool,S.n);const l=P.les[S.tool]=Object.assign({d:0,t:0},P.les[S.tool]);l.d|=1<<S.n;l.t=Date.now();if(!was)addXP(XP.lesson)}
 if(S.mode==='check'){const need=Math.ceil(S.done*.75);r.need=need;r.pass=S.done>0&&S.ok>=need;r.again=passed(S.tool);const m=P.mem[S.tool];
  /* the test again before its day proves nothing about memory: a pass changes nothing, a failure brings the check forward */
  if(r.pass){if(!r.again)addXP(XP.check);if(!m||m.d<=n)memPass(S.tool,true)}else if(m&&m.d>n+1)m.d=n+1}
 if(S.mode==='warm'){r.mem=Object.keys(S.mem).map(id=>{const [ok,c]=S.mem[id],p=c>0&&ok>=Math.max(1,c-1),b0=P.mem[id]?P.mem[id].b:0;memPass(id,p);const b=P.mem[id]?P.mem[id].b:0;if(p&&b===4&&b0<4)celebrate({k:'level',t:'שליטה: '+TM[id].name,d:'זכרת את זה גם אחרי יותר משבועיים. זה כבר שלך.'});return {id,p,info:memInfo(id)}});planMark('warm')}
 if(S.mode==='talk'&&S.uid)P.nd['t:'+S.uid]=1;
 {const k=S.mode==='story'?'y:'+S.uid:S.mode==='trip'?'j:'+S.uid:S.mode==='flow'&&S.tool?'f:'+S.tool:'';if(k){if(!P.nd[k])addXP(XP.lesson);P.nd[k]=(P.nd[k]||0)+1}}
 if(S.mode==='flow')flowEnd();if(S.mode==='boost'){P.rt[S.tool]='';P.nd['b:'+S.tool]=dayNum(today());planMark('boost')}
 if(S.mode==='vocab'){const L=vocPart(S.uid,S.n),k='w:'+S.uid+':'+S.n;r.fresh=L.filter(w=>!P.voc[w]).length;L.forEach(w=>{if(!P.voc[w])vocPass(w,true);if(V[w]===0)P.voc[w].d=n+1});if(!P.nd[k])addXP(XP.lesson);P.nd[k]=1}
 else Object.keys(V).forEach(w=>{if(VOC[w]&&(P.voc[w]||S.mode!=='warm'))vocPass(w,!!V[w])});
 if(S.mode==='gate'){const u=UM[S.uid],need=Math.ceil(S.done*.8);r.need=need;r.pass=S.done>0&&S.ok>=need;r.jump=u.tools.some(t=>!passed(t.id));
  if(r.pass){const was=!!P.nd['g:'+u.id];if(!was)addXP(XP.check);P.nd['g:'+u.id]=1;u.tools.forEach(t=>{if(!passed(t.id)){memPass(t.id,true);P.les[t.id]=Object.assign({d:0,t:0},P.les[t.id],{t:Date.now()})}});
   /* the first time: on to the next unit, or the boss mission that is left in this world */
   if(!was){r.nu=unitOn(u);r.boss=!r.nu&&bossOf(u)&&!unitPassed(u)?bossOf(u):null}}}
 if(S.mode!=='warm')planMark('learn');
 save();return r}

/* ---------- drawing the steps ---------- */
const stepNext=(t='הבא')=>`<div class="stepbar"><button class="btn wide" data-act="next">${t}</button></div>`;
const bigEn=s=>`<div class="seen"><div class="q ltr" style="margin:0">${esc(s)}</div></div>`;
function ideaHTML(it){const t=it.src;return `<h1 style="margin-top:4px">${fmt(t.name)}</h1><p class="lead2">${fmt(t.goal)}</p><div class="card stage0"><div class="track"><div class="train big">${cars(t.train)}</div></div></div>
 <div class="card"><h3>מתי בוחרים בזה?</h3><p style="margin:0">${fmt(t.hint[0])}</p></div>${stepNext('מתחילים')}`}
/* listen first: the main button plays the sentence, and only then it is time to move on */
function seeHTML(it){const s=it.src;return `<p class="mut">הקשב, וחזור בקול:</p>${bigEn(s.e)}<p class="heb">${esc(s.h)}</p>${s.n?`<p class="note">${fmt(s.n)}</p>`:''}
 <div class="row" style="margin:14px 0 6px"><button class="btn2" style="flex:1" data-say="${esc(s.e)}">השמע</button><button class="btn2" style="flex:1" data-act="slow" data-s="${esc(s.e)}">לאט</button></div>${bdHTML(s.e)}${stepNext('חזרתי בקול. הבא')}`}
/* a section as a card: the first ideas are open, the rest is one tap away */
function cardHTML(it){const s=it.src,H=p=>p.startsWith('§')?formulaHTML(p.slice(1)):paraHTML(p);let n=0,k=0;while(k<s.p.length&&(k===0||n+s.p[k].length<=430)){n+=s.p[k].length;k++}
 return `<h2 class="cardh">${fmt(s.h)}</h2><div class="secs">${s.p.slice(0,k).map(H).join('')}</div>${k<s.p.length?`<details class="moreb"><summary>עוד על זה</summary><div class="secs">${s.p.slice(k).map(H).join('')}</div></details>`:''}${stepNext('הבנתי. לתרגל')}`}
function pairHTML2(it){const p=it.src,b=x=>`<div class="card" style="margin:8px 0"><div class="row" style="flex-wrap:nowrap">${playBtn(x[0])}<div style="flex:1"><div class="ltr" style="font-size:20px;font-weight:700;line-height:1.35">${esc(x[0])}</div><div class="mut">${esc(x[1])}</div></div></div></div>`;
 return `<p class="mut">שני משפטים כמעט זהים. מה ההבדל?</p>${b(p.a)}${b(p.b)}<div id="rev"><button class="btn2 wide" data-act="srev">חשבתי. הראה את ההבדל</button></div><div id="revb" hidden><div class="card accent"><p style="margin:0">${fmt(p.w)}</p></div>${stepNext()}</div>`}
/* bridges: the Hebrew thought first, then a tap shows the English */
function bridgeHTML(it){return `<p class="mut">נסה להגיד כל משפט באנגלית, ואז לחץ כדי לבדוק:</p>${it.src.map(b=>`<details class="flip card"><summary><b>${esc(b.h)}</b><span class="mut small">לחץ לבדיקה</span></summary><div class="row" style="flex-wrap:nowrap;margin-top:6px">${playBtn(b.e.replace(/…/g,''))}<div class="ltr" style="flex:1;font-size:20px;font-weight:700;color:var(--sky)">${esc(b.e)}</div></div><p style="margin:8px 0 0">${fmt(b.n)}</p></details>`).join('')}${stepNext()}`}
function meHTML(it){const t=it.src,m=P.me[t.id]||'';return `<p style="font-size:18px">אמור משפט אחד אמיתי עליך, עם המבנה הזה:</p><div class="seen"><div class="ltr" style="font-size:20px;font-weight:700">${esc(t.tag)}</div></div>
 <div class="row" style="align-items:flex-start;flex-wrap:nowrap;margin-top:14px"><textarea id="meT" rows="2" dir="ltr" placeholder="Something true about you" autocomplete="off" spellcheck="false">${esc(m)}</textarea>${micBtn('meT')}</div><div id="mefb"></div>${acts('<button class="btn wide" data-act="mesave" id="meGo">לבדוק</button><button class="ghost wide" data-act="next">לדלג</button>')}`}
/* the learner's own sentence: the first tap checks it on the phone (check.js), the next one saves.
   With a fix, the main button puts the fixed sentence in the box (and checks it again); saving as written stays one tap away */
function meActs(st){const A=document.querySelector('#view .acts');if(!A)return;const B=(act,cls,txt,id)=>`<button class="${cls} wide" data-act="${act}"${id?` id="${id}"`:''}>${txt}</button>`;
 A.innerHTML=st==='fix'?B('mefocus','btn','לתקן בעצמי')+B('mefix','btn2','להשתמש בתיקון של הבודק')+B('mesave','ghost','לשמור כמו שכתבתי','meGo'):st==='ok'?B('mesave','btn','לשמור ולהמשיך','meGo')+B('next','ghost','לדלג'):st==='asis'?B('mesave','btn','לשמור כמו שכתבתי','meGo')+B('next','ghost','לדלג'):B('mesave','btn','לבדוק שוב','meGo')+B('next','ghost','לדלג')}
function meCheck(){const f=$('#meT'),v=(f&&f.value||'').trim(),it=S.items[S.i];if(!v){toast('כתוב או הכתב משפט אחד, או לחץ ״לדלג״.');return}
 if(it._ck===v){P.me[it.t]=v;addSpoken();next();return}
 it._ck=v;const r=ckRun(v,it.t,{speech:!!MICUSED}),bad=r.issues.some(x=>!x.soft)||r.spell.length>0,fx=bad&&r.fixed?ckEnd(r):null;it._fix=fx&&fx!==v?fx:null;
 /* the mistakes marked, with the rule and not the answer: the learner fixes first, and the checker's fix is one tap away */
 const box=$('#mefb');if(box)box.innerHTML=ckHTML(r,{tag:(TM[it.t]||{}).tag,self:!!it._fix});meActs(it._fix?'fix':bad?'asis':'ok');sfx(bad?'tap':'clack');if(f&&it._fix)f.dataset.mrep='1';
 if(f&&!f._ckw){f._ckw=1;f.addEventListener('input',()=>{if(it._ck!==(f.value||'').trim()&&it._ck!==null){it._ck=null;it._fix=null;meActs('again')}})}}
function meFix(){const f=$('#meT'),it=S.items[S.i];if(f&&it._fix){f.value=it._fix;meCheck()}}
/* the guided builder: one wagon at a time; a wrong one says why, and stays out */
function wagHTML(it){it._p=0;it._err=0;it._done=false;it._bad=[];while(it._p<it.w.length&&!it.w[it._p].o)it._p++;
 return `<div class="q">${esc(it.src.h)}</div><div class="card wagc"><div class="track"><div class="train" id="wtr"></div></div></div><div id="wq"></div><div id="fb"></div>`}
const wagLab=x=>x.l||(x.k==='subj'?'מי':/^(what|where|when|why|who|how|which|whose)\b/i.test(x.w)&&/^[A-Z]/.test(x.w)?'מילת שאלה':'השאר');
function drawWag(it){const tr=$('#wtr'),q=$('#wq');if(!tr)return;const c=it.w.slice(0,it._p).map(x=>[x.w+(x.p||''),x.k,wagLab(x)]);const x=it.w[it._p];
 tr.removeAttribute('data-fit');tr.innerHTML=cars(c)+(x?`<div class="car next"><b>?</b><small>${esc(wagLab(x))}</small></div>`:'');
 if(!x){q.innerHTML='';return}
 const r=seeded(it.key+it._p);const o=[x.w,...x.o.map(y=>y[0])].map(v=>[v,r()]).sort((a,b)=>a[1]-b[1]).map(y=>y[0]);
 q.innerHTML=`<div class="opts" id="wopts">${o.map(v=>`<button data-act="wag" data-v="${esc(v)}" class="${HEB.test(v)?'':'ltr'}" ${it._bad.includes(v)?'disabled':''}>${esc(v)}</button>`).join('')}</div><div id="wy" aria-live="polite"></div>`}
function wagTap(btn){const it=S.items[S.i];if(!it||it._done)return;const x=it.w[it._p],v=btn.dataset.v;
 if(v!==x.w){it._err++;sfx('no');buzz(40);it._bad.push(v);btn.disabled=true;btn.classList.add('no');const y=x.o.find(o=>o[0]===v);$('#wy').innerHTML=`<p class="whyno">${fmt(y?y[1]:'')}</p>`;return}
 it._bad=[];sfx('clack');it._p++;while(it._p<it.w.length&&!it.w[it._p].o)it._p++;drawWag(it);if(it._p>=it.w.length){it._done=true;const ok=it._err===0;finish(it,ok);const s=it.src;
  putSheet(sheet(ok,{t:ok?null:'הרכבת מוכנה. היא תחזור עוד פעם.',en:s.e,full:`${s.n?`<p class="note">${fmt(s.n)}</p>`:''}${bdHTML(s.e)}`}),s.e);return}
 fitTrains()}
const foldBd=(s,fold,said)=>{const b=bdHTML(s,said);return !b?'':fold?`<details class="moreb"><summary>פירוק המשפט</summary>${b}</details>`:`<h3 style="margin-top:12px">פירוק המשפט</h3>${b}`};
/* saying a sentence with less and less help: 1 the first letters, 2 only the first word and the number of words, 3 nothing */
function sayHTML(it){const s=it.src,W=words(s.e);it._done=false;const h=it.lv===1?W.map((w,i)=>i?w[0]+w.slice(1).replace(/[A-Za-z]/g,'_'):w).join(' '):it.lv===2?[W[0],...W.slice(1).map(()=>'▢')].join(' '):'';
 return `<div class="q">${esc(s.h)}</div>${h?`<div class="sayh ltr">${esc(h)}</div>`:`<div class="row"><button class="ghost small" data-act="hint2">רמז</button></div><div id="hint" class="small" style="margin:6px 0"></div>`}
 <div id="fb"></div>${acts((canTalk()&&!S.nomic?micMain('saymic')+'<button class="ghost wide" data-act="sayrev">אמרתי בלי מיקרופון. הראה לי</button>':'<button class="btn wide" data-act="sayrev">אמרתי. הראה לי</button>')+noTalk())}`}
/* with a microphone: the phone compares. When it is not sure, the learner decides. */
function sayMic(btn){const it=S.items[S.i];earStart(btn,h=>{if(!S||S.items[S.i]!==it||it._done)return;MICUSED=true;const acc=[it.src.e].concat(arr(it.src.a)),r=Math.max(...h.map(x=>cover(x,acc)));
 if(r>=.85){it._done=true;addSpoken();finish(it,true);putSheet(sheet(true,{t:r===1?'מושלם. שמעתי כל מילה!':'נכון!',en:it.src.e,full:(it.src.n?`<p class="note">${fmt(it.src.n)}</p>`:'')+bdHTML(it.src.e)}),it.src.e);if(it.type==='flow')S._auto=setTimeout(next,1500)}else sayReveal(h[0])})}
const selfBar=(a,b)=>`<div class="nextbar selfb"><p class="selfq"><b>יצא לך אותו דבר?</b></p><div class="grid2"><button class="btn" data-act="${a}" data-v="1">כן</button><button class="btn2" data-act="${a}" data-v="0">${b}</button></div></div>`;
function sayReveal(heard){const it=S.items[S.i];if(!it||it._done)return;const s=it.src;if(it.type==='flow'&&it._ms===undefined)it._ms=Date.now()-it._t0;earStop();addSpoken();
 putSheet(sheet(null,{t:'ככה אומרים את זה:',en:s.e,pre:heard?`<p class="mut small" style="margin:0 0 6px">שמעתי: <bdi dir="ltr">${esc(heard)}</bdi></p>${ckMini(heard,{speech:true})}`:'',full:`${arr(s.a).length?`<p class="mut small">גם נכון: <bdi dir="ltr">${arr(s.a).map(esc).join(' / ')}</bdi></p>`:''}${s.n?`<p class="note">${fmt(s.n)}</p>`:''}${bdHTML(s.e)}`,btn:selfBar('sayself','לא בדיוק')}),s.e)}
function saySelf(v){const it=S&&S.items[S.i];if(!it)return;if(it._done){next();return}/* counted already (the microphone heard it late): on to the next one */it._done=true;finish(it,v);if(v)next();else{const s=it.src;putSheet(sheet(false,{t:S.items.slice(S.i+1).some(x=>x.key===it.key)?'בסדר. זה יחזור עוד מעט.':'בסדר. זה יחזור אליך מחר.',en:s.e,short:'הקשב, ואמור את המשפט פעם אחת נכון.',full:`<h3>איך בוחרים את המבנה</h3>${hintHTML(it.t)}${bdHTML(s.e)}`}),s.e)}}
const keepSeen=q=>{const e=$(q);if(e&&e.scrollIntoView)e.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})};
/* the chain */
function chainHTML(it){it._p=0;it._bad=0;it._done=false;return `<div id="chn"></div><div id="fb"></div>${acts('<button class="btn wide" data-act="chrev">אמרתי. הראה לי</button>'+noTalk())}`}
function diffCars(a,b){const A=a.map(x=>x[0].toLowerCase());return b.map(x=>[x[0],x[1]+(A.includes(x[0].toLowerCase())?'':' new'),x[2]])}
function drawChain(it,open){const C=it.src.L,p=it._p,base=C[p],nx=C[p+1],el=$('#chn');if(!el)return;
 el.innerHTML=`<div class="seen"><div class="row" style="flex-wrap:nowrap">${playBtn(base.c.text)}<div class="ltr" style="flex:1;font-size:21px;font-weight:700">${enW(base.c.text)}</div></div></div>
 ${nx?`<div class="cstep"><span class="small mut">שינוי ${p+1} מתוך ${C.length-1}</span><div class="q" style="margin:2px 0 10px">${fmt(nx.q)}</div></div>`:''}`;
 if(open&&nx)putSheet(sheet(null,{t:'ככה זה משתנה:',pre:`<div class="track" style="margin-top:0"><div class="train">${cars(diffCars(base.c.cars,nx.c.cars))}</div></div>`,en:nx.c.text,short:nx.y,btn:selfBar('chself','לא בדיוק')}),nx.c.text);else{const f=$('#fb');if(f)f.innerHTML='';padSheet()}fitTrains()}
function chainSelf(v){const it=S.items[S.i];if(!it||it._done)return;if(!v)it._bad++;it._p++;const C=it.src.L;
 if(it._p<C.length-1){drawChain(it,false);window.scrollTo(0,0);return}
 it._done=true;const ok=it._bad<=1;finish(it,ok);$('#chn').innerHTML=`<div class="seen">${C.map(x=>`<div class="row" style="flex-wrap:nowrap;padding:4px 0">${playBtn(x.c.text)}<div class="ltr" style="flex:1;font-size:18px;font-weight:500">${esc(x.c.text)}</div></div>`).join('')}</div>`;putSheet(sheet(ok,{t:ok?'השרשרת הושלמה!':'עברת את כולה. היא תחזור.',short:'אמור את כולם ברצף, מהר יותר.'}));window.scrollTo(0,0)}
/* after a choice: the sentence, with the words that decided */
function pickFb(s){const c=s.c.split('…')[0].trim(),i=s.h.indexOf(c);const h=i<0?esc(s.h):esc(s.h.slice(0,i))+'<mark>'+esc(s.h.slice(i,i+c.length))+'</mark>'+esc(s.h.slice(i+c.length)),L=window.PICKL[s.o[0]];
 return `<p style="font-size:19px;margin-bottom:4px">${h}</p><p class="mut">${esc(L.n)} <bdi dir="ltr" class="en nb">(${esc(L.x)})</bdi></p><div class="row" style="flex-wrap:nowrap">${playBtn(s.e)}<div class="ltr" style="flex:1;font-size:20px;font-weight:700;color:var(--teal)">${esc(s.e)}</div></div>${rest1(s.y)}${foldBd(s.e,true,s.y)}`}
