/* ---------- lessons, memory and the daily plan ----------
   A lesson is a short walk (about 10 steps, 4 to 5 minutes) through one tool: never two reading cards in a row, and
   every idea is used right after it is read. Each tool has four lessons and a station test:
     1 meet it     what it means, how it sounds
     2 build it    wagon by wagon, then from word tiles
     3 tell apart  typical mistakes, pairs, and "which structure do I need?"
     4 say it      aloud, with less and less help
     5 the test    8 new sentences, no hints. 6 right opens the memory of the tool.
   Memory: a tool that passed comes back after 1, 3, 7, 16 and 35 days, three questions each time. Only a tool that was
   still there after 16 days counts as mastered. A failed check brings it back tomorrow, one step lower.
   P.les = {tool: {d: lessons done (a bit for each), t}}, P.mem = {tool: {b: step, d: due day, n: checks passed, u}},
   P.me = {tool: the learner's own sentence}, P.res = the session to continue, P.daily.plan = today's stops. */
const LES=[['להכיר','מה זה אומר, ואיך זה נשמע'],['לבנות','משפט, קרון אחר קרון'],['להבחין','מה נכון, ומה רק נשמע נכון'],['לדבר','בקול, עם פחות ופחות עזרה'],['מבחן התחנה','8 משפטים חדשים, בלי רמזים']];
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
const MEMK=['new','learn','know','remember','master'];

/* ---------- which examples suit which step ---------- */
const sameS=s=>words(s).join(' ').toLowerCase().replace(/[’']m\b/g,' am').replace(/[’']re\b/g,' are').replace(/\b(he|she|it|that|there)[’']s\b/g,'$1 is').replace(/[^a-z0-9 ]/g,'');
const single1=e=>!e.x&&!/[.?!…]\s+\S/.test(e.e);
const exScore=e=>{const w=words(e.e);return w.length+w.filter(x=>x.length>7).length*.6+(/,/.test(e.e)?2:0)+(e.n?2.5:0)};/* a sentence with a special note (a trick between the languages) waits for later */
const EASY={};
function easyEx(id){if(EASY[id])return EASY[id];const t=TM[id];return EASY[id]=t.examples.map((e,i)=>({e,i,s:exScore(e)})).filter(x=>single1(x.e)&&words(x.e.e).length>=2).sort((a,b)=>a.s-b.s||a.i-b.i)}
/* the wagons of an example, with at least two decisions: when the grammar gives fewer, the last part or the one who does it is chosen too */
const WPR=['I','You','He','She','We','They','It'],WPRH={i:'אני',you:'אתה, או אתם',he:'הוא',she:'היא',we:'אנחנו',they:'הם',it:'זה, או הדבר'};
const WAGC={};
function wagOf(id,i){const k=id+':'+i;if(WAGC[k]!==undefined)return WAGC[k];const t=TM[id],e=t&&t.examples[i];if(!e||!single1(e)||words(e.e).length>13)return WAGC[k]=null;
 const W=wagonsOf(e.e).map(x=>Object.assign({},x));let n=W.filter(x=>x.o).length;const r=seeded(k);
 if(n<2){const su=W.find(x=>!x.o&&x.k==='subj'&&WPR.includes(x.w));if(su){const o=WPR.filter(x=>x!==su.w&&x!=='It'&&!(/^(He|She)$/.test(x)&&/^(He|She)$/.test(su.w)&&false)).sort(()=>r()-.5).slice(0,2);su.l='מי';su.o=o.map(x=>[x,`${x} הוא ״${WPRH[x.toLowerCase()]}״. כאן מדובר על ״${WPRH[su.w.toLowerCase()]}״, ולכן ${su.w}.`]);n++}}
 if(n<2){const li=W.length-1,la=W[li];if(la&&!la.o&&la.k==='rest'&&W.length>1){const tail=tailP(la.w),core=la.w.slice(0,la.w.length-tail.length);const o=[];easyEx(id).map(x=>x).sort(()=>r()-.5).forEach(x=>{if(o.length>=2||x.i===i)return;const z=wagonsOf(x.e.e);const y=z[z.length-1];if(z.length<2||y.o||y.k!=='rest')return;const c=y.w.slice(0,y.w.length-tailP(y.w).length);if(c&&c!==core&&!o.some(q=>q[0]===c)&&Math.abs(words(c).length-words(core).length)<=2)o.push([c,'החלק הזה שייך למשפט אחר: '+x.e.h])});
  if(o.length===2){la.o=o;la.l='השאר';la.p=tail;la.w=core;n++}}}
 return WAGC[k]=n>=2&&n<=6?W:null}
const wagEx=id=>easyEx(id).filter(x=>wagOf(id,x.i));

/* ---------- item types that live in lessons ---------- */
const STEPT=new Set(['idea','see','card','pair','bridge','me']);
function mkL(p,key){const ty=p[0],t=TM[p[1]],i=+p[2];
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
const FORMT={be:{'+':'be1','-':'beq','?':'beq'},was:{'+':'pst','-':'pstq','?':'pstq'},ps:{'+':'ps','-':'psn','?':'doq'},past:{'+':'pst','-':'pstq','?':'pstq'},pc:'pc',pastc:'stry',pp:'ever',ppc:'dur',going:'gt',will:'wil',can:'can',should:'shd',must:'must',would:'if2',used:'usd'};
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
function poolL(type,ok){const k=[];
 if(type==='pick')return pickKeys(ok,Math.max(uIdx(curUnit().id),...T.filter(t=>ok(t.id)).map(t=>uIdx(TU[t.id]))));
 if(type==='wag')T.forEach(t=>{if(ok(t.id))wagEx(t.id).forEach(x=>k.push('wag:'+t.id+':'+x.i))});
 if(type==='chain')T.forEach(t=>{if(ok(t.id))chainKeys(t.id).forEach(x=>{if(!k.includes(x))k.push(x)})});
 return k}

/* ---------- the plan of a lesson ---------- */
function lessonKeys(id,n){const t=TM[id],u=UM[TU[id]],E=easyEx(id),WG=wagEx(id).map(x=>x.i);const q=ty=>u[MCQ[ty]].map((m,i)=>m.t===id?mcqKey(ty,u.id,i):null).filter(Boolean);
 const ch=q('choose'),tr=q('trap'),me=q('meaning'),pk=pickKeys(x=>x===id,uIdx(u.id)),cn=chainKeys(id);const S=t.sections.length,hard=S-2,last=S-1;
 /* each example is used once along the four lessons; whatever is left is new in the test */
 const used=new Set();const take=(list,k)=>{const o=[];for(const i of list){if(o.length>=k)break;if(!used.has(i)){used.add(i);o.push(i)}}return o};
 const idx=E.map(x=>x.i),tileOk=idx.filter(i=>{const c=words(t.examples[i].e).length;return c>=3&&c<=10});
 const P1={see:take(idx,3),wag:take(WG,2)},P2={wag:take(WG,2),tiles:take(tileOk,3)},P4={sh:take(idx.filter(i=>words(t.examples[i].e).length>=3),1),s1:take(idx,2),s2:take(idx,2),s3:take(idx,2),sp:take(idx,1)};
 const c=i=>i>=0&&i<S?'card:'+id+':'+i:null,ex=(ty,i,x='')=>i==null?null:ty+':'+id+':'+i+x;
 const out=n===0?['idea:'+id,ex('see',P1.see[0]),ex('see',P1.see[1]),me[0],c(0),ex('wag',P1.wag[0]),c(1),ch[0],ex('see',P1.see[2]),ex('wag',P1.wag[1]),me[1]]
  :n===1?[c(2),ex('wag',P2.wag[0]),ex('tiles',P2.tiles[0]),S>7?c(3):null,ch[1],'bridge:'+id+':0',ex('tiles',P2.tiles[1]),tr[0],S>8?c(4):null,ex('wag',P2.wag[1]),ch[2],ex('tiles',P2.tiles[2])]
  :n===2?['pair:'+id+':0',me[2]||ch[3],...(pk.length?pk.slice(0,2):[]),...(()=>{const mid=[];for(let i=(S>8?5:S>7?4:3);i<hard;i++)mid.push(i);const o=[];mid.forEach((m,j)=>{o.push(c(m),tr[1+j]||ch[3+j])});return o})(),'pair:'+id+':1',tr[2]||ch[4],c(hard),tr[3]||tr[1],pk[2]||ch[3]]
  :n===3?[ex('speak',P4.sh[0]),ex('say',P4.s1[0],':1'),ex('say',P4.s1[1],':1'),cn[0],ex('say',P4.s2[0],':2'),ex('say',P4.s2[1],':2'),c(last),cn[4]||pk[0],ex('say',P4.s3[0],':3'),ex('say',P4.s3[1],':3'),ex('speak',P4.sp[0]),'me:'+id]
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
/* reading cards never come one after another: a question moves up between them */
const READ=new Set(['idea','card','pair','bridge']);
function weave(items){const a=items.slice();for(let i=1;i<a.length;i++)if(READ.has(a[i].type)&&READ.has(a[i-1].type)){const j=a.findIndex((x,k)=>k>i&&!READ.has(x.type)&&x.type!=='me');if(j>0)a.splice(i,0,a.splice(j,1)[0])}return a}
function lessonItems(id,n){const it=lessonKeys(id,n).map(mk);if(n===3&&it[0]&&it[0].type==='speak')it[0].type='shadow';return weave(it)}

/* ---------- today ---------- */
const memDue=()=>{const n=dayNum(today());return Object.keys(P.mem).filter(id=>TM[id]&&P.mem[id].d<=n).sort((a,b)=>P.mem[a].d-P.mem[b].d||P.mem[a].b-P.mem[b].b)};
/* warm-up: the memory checks that are due (three questions for a tool), then yesterday's mistakes, then something light from what was learned */
function warmItems(){const out=[],used=new Set();const add=(k,m)=>{if(!k||used.has(k))return false;const it=mk(k);if(!it)return false;used.add(k);if(m)it._m=m;out.push(it);return true};
 const one=(tys,id)=>{for(const ty of tys){const pl=pick(pool(ty,id).filter(k=>!RECENT.includes(k)&&!used.has(k)),1);if(pl.length)return pl[0]}return pool(tys[0],id)[0]};
 memDue().slice(0,3).forEach(id=>{add(one(['choose','trap','meaning'],id),id);add(one(['tiles','wag'],id),id);add(one(['speak'],id),id)});
 pick(dueKeys(),6).forEach(k=>add(k));
 const L=learnedTools();let g=0;while(out.length<6&&L.length&&g++<40){const id=L[Math.floor(Math.random()*L.length)];add(one([['choose','meaning'],['pick','choose'],['tiles','wag'],['chunk','choose']][g%4],id))}
 return spread(out)}
/* speaking: choose the structure, change it, and say whole sentences, mixed from everything learned so far */
function talkItems(){const L=learnedTools();if(!L.length)return [];const LS=new Set(L),lim=Math.max(...L.map(id=>uIdx(TU[id])));const rcnt=L.slice().sort((a,b)=>(lesOf(b).t||0)-(lesOf(a).t||0)).slice(0,3);
 const from=(ty,n)=>{const a=pick(pool(ty,new Set(rcnt)).filter(k=>!RECENT.includes(k)),n),b=pick(pool(ty,LS).filter(k=>!a.includes(k)),n);const o=[];for(let i=0;i<n;i++){const x=(i%2?b:a).shift()||a.shift()||b.shift();if(x)o.push(x)}return o};
 const sayK=(l,n)=>from('speak',n*2).filter(k=>{const e=mk(k);return e&&words(e.src.e).length<=12}).slice(0,n).map(k=>k.replace('speak:','say:')+':'+l);
 const pk=pick(pickKeys(id=>LS.has(id),lim),2),cn=from('chain',1),sh=from('speak',1);
 const sp=from('speak',1).filter(k=>!sh.includes(k));
 const it=[...sh.map(k=>{const x=mk(k);x.type='shadow';return x}),...[pk[0],...sayK(2,2),cn[0],pk[1],...sayK(3,2),...sp].filter(Boolean).map(mk)];return it.filter(Boolean)}
/* the next lesson of a unit: the first tool that did not pass its test. A tool that was already practised a lot goes straight to the test. */
function nextLesson(u){for(const t of u.tools){if(passed(t.id))continue;const n=[0,1,2,3].find(i=>!lesDone(t.id,i));
  if(n===0&&!lesOf(t.id).d&&stars(t.id)>=3)return {tool:t.id,n:4,skip:true};return {tool:t.id,n:n===undefined?4:n}}return null}
/* after the tools: the opening scene again, now with everything learned; then the boss or the next unit */
function nextStop(u){const sc=u.scene?sceneOf(u.id):null,M=MIS[u.mission],nx=nextUnit(u);
 if(sc&&!sc.first&&!u.tools.some(t=>exposed(t.id)||P.read[t.id]))return {k:'scene',h:'scene-'+u.id,s:'מתחילים כאן · 3 דקות',t:'סצנת הפתיחה',d:'מנסים לענות עוד לפני שלומדים. אין ציון.'};
 const l=nextLesson(u);if(l)return {k:'lesson',tool:l.tool,n:l.n,s:l.n===4?(l.skip?'כבר תרגלת את זה. בוא נבדוק':'מבחן התחנה · 4 דקות'):'שיעור '+(l.n+1)+' מתוך 4 · 5 דקות',t:TM[l.tool].name,d:LES[l.n][0]+': '+LES[l.n][1]+'.'};
 if(sc&&sc.first&&!sc.last)return {k:'scene',h:'scene-'+u.id,s:'סיום היחידה · 3 דקות',t:'חוזרים לסצנת הפתיחה',d:'אותן שאלות, אחרי כל מה שלמדת. בסוף תראה את שתי הגרסאות שלך.'};
 if(nx&&nx.world===u.world)return {k:'go',h:'unit-'+nx.id,s:'היחידה הבאה',t:nx.title,d:'כל הכלים של היחידה הזאת עברו את מבחן התחנה.'};
 if(M&&!missionOf(M.id).done)return {k:'go',h:'mission-'+M.id,s:'סוף העולם',t:M.title,d:'משימת הבוס: שיחה אחת שמשתמשת בכל מה שלמדת.'};
 if(nx)return {k:'go',h:'unit-'+nx.id,s:'עולם '+nx.world,t:nx.title,d:'עוברים לעולם הבא.'};
 return null}
const planOf=()=>{rollDay();return P.daily.plan=P.daily.plan&&typeof P.daily.plan==='object'?P.daily.plan:{}};
const planMark=k=>{planOf()[k]=1;save()};
/* today's stops. Warm-up and speaking join once there is something learned to bring back. */
function todayStops(u){const pl=planOf(),L=learnedTools(),due=memDue().length,dk=dueKeys().length,st=nextStop(u);const out=[];
 if(L.length||dk)out.push({k:'warm',done:!!pl.warm,t:'חימום',d:due?`${due===1?'בדיקת זיכרון אחת':due+' בדיקות זיכרון'}${dk?' ו־'+dk+' טעויות לחזרה':''}`:dk?(dk===1?'טעות אחת שחוזרת':Math.min(dk,6)+' טעויות שחוזרות'):'להיזכר במה שכבר למדת',m:3});
 if(st)out.push({k:'learn',done:!!pl.learn,t:pl.learn?'השיעור של היום':st.k==='lesson'?'השיעור: '+st.t:st.t,d:pl.learn?'הושלם. הבא בתור: '+(st.k==='lesson'?st.t+', '+LES[st.n][0]:st.t):st.k==='lesson'?LES[st.n][0]+' · '+LES[st.n][1]:st.d,m:st.k==='scene'?3:st.k==='lesson'&&st.n===4?4:5,st});
 if(L.length)out.push({k:'talk',done:!!pl.talk,t:'לדבר',d:'לבחור מבנה, לשנות אותו ולהגיד משפטים בקול',m:4});
 return out}

/* ---------- sessions: start, save, continue, finish ---------- */
const GUIDED=new Set(['lesson','check','warm','talk']);
function startGuided(mode,tool,n){let items,title;
 if(mode==='warm'){items=warmItems();title='חימום'}
 else if(mode==='talk'){items=talkItems();title='לדבר'}
 else{items=lessonItems(tool,n);title=TM[tool].name;mode=n===4?'check':'lesson';if(!P.read[tool])P.read[tool]=1}
 document.querySelectorAll('.cel').forEach(d=>{clearTimeout(d._t);d.remove()});CELON=false;
 if(!items.length){toast('אין עדיין מה לתרגל כאן. התחל בשיעור הראשון.');return}
 S={mode,tool:tool||null,n,title,items,i:0,ok:0,done:0,log:[],re:new Set(),wrong:[],mem:{}};items.forEach(it=>RECENT.push(it.key));while(RECENT.length>45)RECENT.shift();
 if(location.hash==='#session')renderSession();else location.hash='#session'}
function keepSession(){if(!S||!GUIDED.has(S.mode))return;P.res={m:S.mode,tool:S.tool,n:S.n,title:S.title,i:S.i,ok:S.ok,done:S.done,log:S.log,wrong:S.wrong,mem:S.mem,re:[...S.re],it:S.items.map(x=>[x.key,x.type,x._m||'',x._re?1:0]),d:today()};save()}
/* a session that was stopped can be continued for three days */
function resumable(){const r=P.res;if(!r||typeof r!=='object'||!Array.isArray(r.it)||!(r.i>0)||r.i>=r.it.length||dayNum(today())-dayNum(r.d)>3)return null;return r}
function resumeSession(){const r=resumable();if(!r)return false;const items=r.it.map(([k,ty,m,re])=>{const x=mk(k);if(!x)return null;if(ty==='shadow')x.type='shadow';if(m)x._m=m;if(re)x._re=true;return x});
 if(items.some(x=>!x)){P.res=null;save();return false}
 S={mode:r.m,tool:r.tool,n:r.n,title:r.title,items,i:r.i,ok:r.ok,done:r.done,log:arr(r.log),re:new Set(arr(r.re)),wrong:arr(r.wrong),mem:r.mem||{}};
 if(location.hash==='#session')renderSession();else location.hash='#session';return true}
/* called for every graded answer of a guided session */
function guidedAnswer(it,ok){if(it._m&&!it._re){const m=S.mem[it._m]=S.mem[it._m]||[0,0];m[1]++;if(ok)m[0]++}}
function memPass(id,ok){const n=dayNum(today()),m=P.mem[id];
 if(!m){if(ok)P.mem[id]={b:0,d:n+MEMI[0],n:0,u:Date.now()};return}
 if(ok){m.b=Math.min(m.b+1,MEMI.length-1);m.n=(m.n||0)+1}else m.b=Math.max(0,m.b-1);m.d=n+(ok?MEMI[m.b]:1);m.u=Date.now()}
/* the end of a guided session: what it changes, and what to show */
function finishGuided(){const r={};P.res=null;
 if(S.mode==='lesson'){const was=lesDone(S.tool,S.n);const l=P.les[S.tool]=Object.assign({d:0,t:0},P.les[S.tool]);l.d|=1<<S.n;l.t=Date.now();if(!was)addXP(XP.lesson);planMark('learn');r.k='lesson'}
 if(S.mode==='check'){const need=Math.ceil(S.done*.75);r.k='check';r.need=need;r.pass=S.done>0&&S.ok>=need;r.again=passed(S.tool);const m=P.mem[S.tool],n=dayNum(today());
  /* the test again before its day proves nothing about memory: a pass changes nothing, a failure brings the check forward */
  if(r.pass){if(!r.again)addXP(XP.check);if(!m||m.d<=n)memPass(S.tool,true)}else if(m&&m.d>n+1)m.d=n+1;planMark('learn')}
 if(S.mode==='warm'){r.k='warm';r.mem=Object.keys(S.mem).map(id=>{const [ok,n]=S.mem[id],p=n>0&&ok>=Math.max(1,n-1),b0=P.mem[id]?P.mem[id].b:0;memPass(id,p);const b=P.mem[id].b;if(p&&b===4&&b0<4)celebrate({k:'level',t:'שליטה: '+TM[id].name,d:'זכרת את זה גם אחרי יותר משבועיים. זה כבר שלך.'});return {id,p,info:memInfo(id)}});planMark('warm')}
 if(S.mode==='talk'){r.k='talk';planMark('talk')}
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
function meHTML(it){const t=it.src,m=P.me[t.id]||'';return `<h2 class="cardh">המשפט שלך</h2><p>עכשיו משהו אמיתי עליך. אמור משפט אחד עם המבנה הזה, וכתוב אותו כאן. הוא יישמר בעמוד של הכלי.</p><div class="card"><p class="mut small" style="margin:0 0 4px">להיעזר במבנה:</p><div class="ltr" style="font-weight:700">${esc(t.tag)}</div></div>
 <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea id="meT" rows="2" dir="ltr" placeholder="Something true about you" autocomplete="off" spellcheck="false">${esc(m)}</textarea>${micBtn('meT')}</div><div class="stepbar"><button class="btn wide" data-act="mesave">שמור וסיים</button><button class="ghost small" style="margin:8px auto 0;display:block" data-act="next">לדלג הפעם</button></div>`}
/* the guided builder: one wagon at a time; a wrong one says why, and stays out */
function wagHTML(it){it._p=0;it._err=0;it._done=false;it._bad=[];while(it._p<it.w.length&&!it.w[it._p].o)it._p++;
 return `<p class="mut">בנה את המשפט, קרון אחר קרון:</p><div class="q">${esc(it.src.h)}</div><div class="card wagc"><div class="track"><div class="train" id="wtr"></div></div></div><div id="wq"></div><div id="fb"></div>`}
const wagLab=x=>x.l||(x.k==='subj'?'מי':/^(what|where|when|why|who|how|which|whose)\b/i.test(x.w)&&/^[A-Z]/.test(x.w)?'מילת שאלה':'השאר');
function drawWag(it){const tr=$('#wtr'),q=$('#wq');if(!tr)return;const c=it.w.slice(0,it._p).map(x=>[x.w+(x.p||''),x.k,wagLab(x)]);const x=it.w[it._p];
 tr.removeAttribute('data-fit');tr.innerHTML=cars(c)+(x?`<div class="car next"><b>?</b><small>${esc(wagLab(x))}</small></div>`:'');
 if(!x){q.innerHTML='';return}
 const r=seeded(it.key+it._p);const o=[x.w,...x.o.map(y=>y[0])].map(v=>[v,r()]).sort((a,b)=>a[1]-b[1]).map(y=>y[0]);
 q.innerHTML=`<p class="wask"><b>הקרון הבא: ${esc(wagLab(x))}</b></p><div class="opts" id="wopts">${o.map(v=>`<button data-act="wag" data-v="${esc(v)}" class="${HEB.test(v)?'':'ltr'}" ${it._bad.includes(v)?'disabled':''}>${esc(v)}</button>`).join('')}</div><div id="wy" aria-live="polite"></div>`}
function wagTap(btn){const it=S.items[S.i];if(!it||it._done)return;const x=it.w[it._p],v=btn.dataset.v;
 if(v!==x.w){it._err++;it._bad.push(v);btn.disabled=true;btn.classList.add('no');const y=x.o.find(o=>o[0]===v);$('#wy').innerHTML=`<p class="whyno">${fmt(y?y[1]:'')}</p>`;return}
 it._bad=[];it._p++;while(it._p<it.w.length&&!it.w[it._p].o)it._p++;drawWag(it);if(it._p>=it.w.length){it._done=true;const ok=it._err===0;finish(it,ok);const s=it.src;
  $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'הרכבת מוכנה!':'הרכבת מוכנה. המשפט יחזור פעם נוספת.'}</h3><div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1;font-size:20px;font-weight:700">${esc(s.e)}</div></div>${s.n?`<p class="note">${fmt(s.n)}</p>`:''}${foldBd(s.e,ok)}${nextBtn}</div>`}
 fitTrains()}
const foldBd=(s,fold)=>{const b=bdHTML(s);return !b?'':fold?`<details class="moreb"><summary>פירוק המשפט</summary>${b}</details>`:`<h3 style="margin-top:12px">פירוק המשפט</h3>${b}`};
/* saying a sentence with less and less help: 1 the first letters, 2 only the first word and the number of words, 3 nothing */
function sayHTML(it){const s=it.src,W=words(s.e);it._done=false;const h=it.lv===1?W.map((w,i)=>i?w[0]+w.slice(1).replace(/[A-Za-z]/g,'_'):w).join(' '):it.lv===2?[W[0],...W.slice(1).map(()=>'▢')].join(' '):'';
 return `<p class="mut">אמור את זה באנגלית, בקול:</p><div class="q">${esc(s.h)}</div>${h?`<div class="sayh ltr">${esc(h)}</div>`:`<div class="row"><button class="ghost small" data-act="hint1">רמז: איזה מבנה?</button></div><div id="hint" class="small" style="margin:6px 0"></div>`}
 <div id="rev"><button class="btn wide" style="margin-top:14px" data-act="sayrev">אמרתי. הראה לי</button></div><div id="fb"></div>`}
const selfBar=(a,b)=>`<p class="selfq" style="margin:12px 0 8px"><b>יצא לך אותו דבר?</b></p><div class="grid2"><button class="btn" data-act="${a}" data-v="1">כן, ככה</button><button class="btn2" data-act="${a}" data-v="0">${b}</button></div>`;
function sayReveal(){const it=S.items[S.i];if(!it||it._done)return;const s=it.src;$('#rev').remove();addSpoken();
 $('#fb').innerHTML=`<div class="fb"><div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1;font-size:21px;font-weight:700;color:var(--teal)">${esc(s.e)}</div></div>${arr(s.a).length?`<p class="mut small" style="margin:8px 0 0">גם נכון: <bdi dir="ltr">${arr(s.a).map(esc).join(' / ')}</bdi></p>`:''}${s.n?`<p class="note">${fmt(s.n)}</p>`:''}${foldBd(s.e,true)}${selfBar('sayself','היה שונה')}</div>`;keepSeen('#fb')}
function saySelf(v){const it=S.items[S.i];if(!it||it._done)return;it._done=true;finish(it,v);if(v)next();else{const f=$('#fb .fb');f.classList.add('no');f.querySelectorAll('.grid2,.selfq').forEach(x=>x.remove());f.insertAdjacentHTML('beforeend',`<p>בסדר גמור. הקשב למשפט, אמור אותו פעם אחת נכון, והוא יחזור אליך עוד מעט.</p><h3>איך בוחרים את המבנה</h3>${hintHTML(it.t)}${nextBtn}`);keepSeen('#fb .nextbar')}}
const keepSeen=q=>{const e=$(q);if(e&&e.scrollIntoView)e.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})};
/* the chain */
function chainHTML(it){it._p=0;it._bad=0;it._done=false;return `<p class="mut">שרשרת: משפט אחד, ובכל פעם שינוי אחד. אמור כל שינוי בקול לפני שאתה חושף אותו.</p><div id="chn"></div><div id="fb"></div>`}
function diffCars(a,b){const A=a.map(x=>x[0].toLowerCase());return b.map(x=>[x[0],x[1]+(A.includes(x[0].toLowerCase())?'':' new'),x[2]])}
function drawChain(it,open){const C=it.src.L,p=it._p,base=C[p],nx=C[p+1],el=$('#chn');if(!el)return;
 el.innerHTML=`<div class="card"><div class="row" style="flex-wrap:nowrap">${playBtn(base.c.text)}<div class="ltr" style="flex:1;font-size:20px;font-weight:700">${esc(base.c.text)}</div></div>${p===0?`<p class="mut small" style="margin:6px 0 0">${esc(it.src.h)}</p>`:''}</div>
 ${nx?`<div class="cstep"><span class="small mut">שינוי ${p+1} מתוך ${C.length-1}</span><div class="q" style="margin:2px 0 10px">${fmt(nx.q)}</div></div>${open?`<div class="fb"><div class="track" style="margin-top:0"><div class="train">${cars(diffCars(base.c.cars,nx.c.cars))}</div></div><div class="row" style="flex-wrap:nowrap">${playBtn(nx.c.text)}<div class="ltr" style="flex:1;font-size:21px;font-weight:700;color:var(--teal)">${esc(nx.c.text)}</div></div><p style="margin:10px 0 0"><b>מה השתנה:</b> ${fmt(nx.y)}</p>${selfBar('chself','היה שונה')}</div>`:`<button class="btn wide" data-act="chrev">אמרתי. הראה לי</button>`}`:''}`;fitTrains();if(open)keepSeen('#chn .fb')}
function chainSelf(v){const it=S.items[S.i];if(!it||it._done)return;if(!v)it._bad++;it._p++;const C=it.src.L;
 if(it._p<C.length-1){drawChain(it,false);window.scrollTo(0,0);return}
 it._done=true;const ok=it._bad<=1;finish(it,ok);$('#chn').innerHTML='';$('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'השרשרת הושלמה!':'עברת את כולה. היא תחזור, עד שתצא חלק.'}</h3><p class="mut">כל המשפטים ברצף. אמור אותם שוב, מהר יותר:</p>${C.map(x=>`<div class="row" style="flex-wrap:nowrap;padding:4px 0">${playBtn(x.c.text)}<div class="ltr" style="flex:1;font-size:18px;font-weight:500">${esc(x.c.text)}</div></div>`).join('')}${nextBtn}</div>`;window.scrollTo(0,0)}
/* after a choice: the sentence, with the words that decided */
function pickFb(s){const c=s.c.split('…')[0].trim(),i=s.h.indexOf(c);const h=i<0?esc(s.h):esc(s.h.slice(0,i))+'<mark>'+esc(s.h.slice(i,i+c.length))+'</mark>'+esc(s.h.slice(i+c.length)),L=window.PICKL[s.o[0]];
 return `<p style="font-size:19px;margin-bottom:4px">${h}</p><p class="mut">${esc(L.n)} <bdi dir="ltr" class="en nb">(${esc(L.x)})</bdi></p><div class="row" style="flex-wrap:nowrap">${playBtn(s.e)}<div class="ltr" style="flex:1;font-size:20px;font-weight:700;color:var(--teal)">${esc(s.e)}</div></div><p style="margin-top:8px">${fmt(s.y)}</p>${foldBd(s.e,true)}<button class="btn2 wide" style="margin-top:10px" data-act="spoke1">אמרתי את המשפט בקול</button>`}
