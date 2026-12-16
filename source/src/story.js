/* ---------- practice that is a story, a journey and a race ----------
   story  an episode of The Blue Suitcase (content_story.js): it moves on only when the learner speaks
   trip   the journey of a sentence (content_trips.js): one idea at five stations; choose, then say all five
   flow   the fast train: six sentences that were learned, twice. A quick answer speeds the train up, and the second
          time is compared with the first one. Saying the same thing again, faster, is how speech becomes automatic.
   boost  a short round on one tool that went badly lately. nextUp() offers it before the next station.
   Keys: so, se, sr:<unit> the opening, the end and the retelling; sf:<unit>:<beat> a choice of what to say;
   st:<unit>:<turn>:<b choose, t build, s1-s3 say with less and less help>; ty, ts:<unit>:<station> choose and say.
   P.nd: y:<unit> an episode, j:<unit> a journey, f:<tool> a fast train, b:<tool> the day it was strengthened. P.rt = {tool: the last ten answers, 1 and 0}.
   P.wk = {week: {s: sentences aloud, l: the sum of the times to start, c: how many}}. */
['story','trip','flow','boost'].forEach(m=>GUIDED.add(m));
['sopen','sfork','send','stell','fopen','flap'].forEach(x=>STEPT.add(x));
MCQT.add('leg');RETRY.add('leg');

/* ---------- the script ---------- */
const STO={};
function storyOf(u){if(STO[u]!==undefined)return STO[u];const s=(window.STORY||{})[u];if(!s)return STO[u]=null;
 const turns=[],beats=[];let pre=[],fork=null,end='',tell=null;
 const speech=x=>{const i=x.indexOf(':'),p=x.slice(i+1).split('|');return {w:x.slice(0,i).trim(),e:p[0].trim(),h:(p[1]||'').trim()}};
 const turn=x=>{const p=x.slice(1).split('|').map(y=>y.trim());turns.push({t:p[0],h:p[1],e:p[2],a:(p[3]||'').split(' / ').map(y=>y.trim()).filter(Boolean),n:'',c:'',re:[]});return turns.length-1};
 s.b.split('\n').map(x=>x.trim()).filter(Boolean).forEach(x=>{const c=x[0];
  if(c==='+'){const i=turn(x);if(fork)fork.f.push(i);else{fork={pre,f:[i]};beats.push(fork);pre=[]}return}
  if(c==='~'){turns[turns.length-1].re.push(speech(x.slice(1)));return}
  fork=null;
  if(c==='*'){beats.push({pre,i:turn(x)});pre=[]}
  else if(c==='>')pre.push({n:x.slice(1).trim()});
  else if(c==='!')end=x.slice(1).trim();
  else if(x.startsWith('R:')){const r=speech(x);tell={e:r.e,h:r.h}}
  else pre.push(speech(x))});
 return STO[u]={u,t:s.t,c:s.c,turns,beats,post:pre,end,tell}}
const EPIS=()=>UNITS.filter(u=>storyOf(u.id));
const epNo=u=>EPIS().findIndex(x=>x.id===u)+1;
const TRI={};
function tripOf(u){if(TRI[u]!==undefined)return TRI[u];const s=(window.TRIPS||{})[u];if(!s)return TRI[u]=null;
 const L=s.s.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split('|').map(y=>y.trim()),m=p[3];const i=m.indexOf('*'),j=m.lastIndexOf('*');
  return {l:p[0],t:p[1],h:p[2],e:m.replace(/\*/g,''),p0:m.slice(0,i),m:m.slice(i+1,j),p1:m.slice(j+1),y:p[4],a:[],n:'',o:(p[5]||'').split(' / ').map(y=>y.trim()).filter(Boolean)}});
 const who=x=>x.m.toLowerCase().match(/^[a-z]+/)[0];
 L.forEach(x=>{if(!x.o.length)x.o=L.filter(y=>y!==x&&who(y)===who(x)&&y.m!==x.m).map(y=>y.m).slice(0,2)});
 return TRI[u]={u,t:s.t,s:L}}

/* ---------- the items ---------- */
const SMODE={b:'best',t:'tiles',s1:'say',s2:'say',s3:'say'};
function mkS(p,key){const ty=p[0],u=p[1];if(!/^(so|se|sr|sf|st|ty|ts|fo|fl)$/.test(ty))return undefined;const step=(type,o)=>Object.assign({type,key,t:'',src:{e:''}},o);
 if(ty==='fo'||ty==='fl')return step(ty==='fo'?'fopen':'flap');
 if(ty==='ty'||ty==='ts'){const T1=tripOf(u),x=T1&&T1.s[+p[2]];if(!x)return null;return Object.assign({type:ty==='ty'?'leg':p[3]==='t'?'tiles':'say',key,t:x.t,src:x,trip:u,leg:+p[2],lv:3})}
 const s=storyOf(u);if(!s)return null;
 if(ty==='so')return step('sopen',{st:u});if(ty==='se')return step('send',{st:u});if(ty==='sr')return s.tell?step('stell',{st:u,src:s.tell}):null;
 if(ty==='sf'){const b=s.beats[+p[2]];return b&&b.f?step('sfork',{st:u,b}):null}
 const x=s.turns[+p[2]],m=p[3];if(!x||!SMODE[m])return null;
 const it={type:SMODE[m],key,t:x.t,src:x,st:u,x};
 if(m==='b'){it.w=wagonsOf(x.e);it.o=variants(it.w,'st:'+u+':'+p[2]);if(!it.o||sentOf(it.w,-1)!==x.e||it.o.some(o=>x.a.some(y=>same(y,o[0]))))return null}
 if(m==='t'){const n=words(x.e).length;if(n<3||n>11)return null}
 if(m[0]==='s')it.lv=+m[1];return it}
/* how a turn is answered: from choosing and building to saying it alone, and the second time everything is said */
const SWAY=[['b','t','t','s1'],['b','t','s1','t'],['b','t','s1','t','s2'],['t','s2','b','t','s2']];
function turnKey(u,i,n){const k=m=>'st:'+u+':'+i+':'+m;if(P.nd['y:'+u])return k('s3');const W=SWAY[Math.min(3,UM[u].world)],m=W[n%W.length];
 return k([m,'t','s1'].find(y=>mk(k(y))))}
function storyItems(u){const s=storyOf(u);if(!s)return [];let n=0;return ['so:'+u,...s.beats.map((b,i)=>b.f?'sf:'+u+':'+i:turnKey(u,b.i,n++)),'se:'+u,'sr:'+u].map(mk).filter(Boolean)}
function forkPick(i){const it=S.items[S.i];if(!it||it.type!=='sfork')return;const u=it.st,k=m=>mk('st:'+u+':'+i+':'+m);const again=!!P.nd['y:'+u];sfx('tap');
 S.items.splice(S.i+1,0,S.notalk?k('t')||k('b')||k('s1'):again?k('s3'):(UM[u].world>1&&k('s1'))||k('t')||k('s1'));next()}
function tripItems(u){const x=tripOf(u);if(!x)return [];return x.s.map((_,i)=>'ty:'+u+':'+i).concat(x.s.map((_,i)=>'ts:'+u+':'+i)).map(mk).filter(Boolean)}
/* the journeys of the units that were reached; the one that was least played first */
function tripFree(){const L=UNITS.filter(u=>tripOf(u.id)&&u.tools.some(t=>exposed(t.id))&&uIdx(u.id)<=reach()).map(u=>u.id);return L.length?L.sort((a,b)=>(P.nd['j:'+a]||0)-(P.nd['j:'+b]||0)||Math.random()-.5)[0]:null}
/* six sentences that were learned: two of the tool of this station, and the others from what is slow or shaky */
const flowN=h=>2600+words(h).length*330;/* time to read the Hebrew and to start */
function flowItems(tool){const L=nearTools().slice();if(tool&&TM[tool]&&!L.includes(tool))L.push(tool);if(!L.length)return [];
 const can=id=>pick(easyEx(id).filter(x=>{const n=words(x.e.e).length;return n>=3&&n<=(UM[TU[id]].world>3?10:8)}).slice(0,18).map(x=>'say:'+id+':'+x.i+':3'),6).sort((a,b)=>RECENT.includes(a)-RECENT.includes(b));
 const need=id=>(shaky(id)?3:0)+Math.max(0,8-((P.tools[id]||{}).fast||0))/4+Math.random()*2;const by=L.filter(id=>id!==tool).sort((a,b)=>need(b)-need(a));
 const out=tool&&TM[tool]?can(tool).slice(0,2):[];for(let r=0;out.length<6&&r<6;r++)for(const id of by.concat(tool&&TM[tool]?[tool]:[])){const k=can(id).find(x=>!out.includes(x));if(k&&out.length<6)out.push(k)}
 const lap=(a,n)=>a.map(k=>Object.assign(mk(k),{type:'flow',lap:n}));const A=shuffle(out.slice());let B=shuffle(out.slice());if(B.length>1&&B[0]===A[A.length-1])B=B.slice(1).concat(B[0]);
 return [mk('fo'),...lap(A,1),mk('fl'),...lap(B,2)]}
/* from an idea to a whole sentence, all on one tool */
function boostItems(id){const n=Math.min(3,Math.max(0,lesCount(id)-1)),used=new Set();const one=(...tys)=>{for(const ty of tys){const k=pick(pool(ty,id).filter(x=>!used.has(x)&&!RECENT.includes(x)),1)[0]||pick(pool(ty,id).filter(x=>!used.has(x)),1)[0];if(k){used.add(k);return k}}return null};
 const due=pick(Object.keys(P.deck).filter(k=>{const x=mk(k);return x&&x.t===id&&!STEPT.has(x.type)&&P.deck[k].b<2}),2);due.forEach(k=>used.add(k));const sy=l=>{const k=one('speak');return k?'say:'+k.slice(6)+':'+l:null};
 return ['tip:'+id+':0',one('gap','choose'),one('best','choose'),one('tiles'),'tip:'+id+':'+(n||1),due[0]||one('trap','choose'),one('tiles','wag'),due[1]||one('choose','trap'),sy(1),sy(2)].filter(Boolean).map(mk).filter(Boolean)}

/* ---------- what is shaky ---------- */
const rtNote=(it,ok)=>{if(it._re||!TM[it.t])return;P.rt[it.t]=((P.rt[it.t]||'')+(ok?1:0)).slice(-10)};
/* half of the last ten answers, or less: not bad luck, something is missing */
const rtOf=id=>{const r=String(P.rt[id]||'').slice(-10);return r.length<8?1:[...r].filter(x=>x==='1').length/r.length};
const shaky=id=>rtOf(id)<=.55&&(lesCount(id)>=2||passed(id));
/* the tool to strengthen now: the weakest one among what was learned, and the open unit first; the same tool at most once in three days */
function boostTool(){const n=dayNum(today()),L=nearTools().filter(id=>shaky(id)&&n-(P.nd['b:'+id]||0)>=3);if(!L.length)return null;const here=id=>curUnit().tools.some(t=>t.id===id)?0:1;return L.sort((a,b)=>here(a)-here(b)||rtOf(a)-rtOf(b))[0]}

/* ---------- speed ---------- */
/* said = after speaking (no microphone): the time of the sentence itself does not count */
function flowLat(it,said){if(!it||it.type!=='flow'||it._lat!==undefined)return;const d=Date.now()-it._t0;if(said)it._ms=d;it._lat=Math.max(300,said?d-words(it.src.e).length*380:d)}
const weekNow=()=>{const k=weekKey(new Date());return P.wk[k]=P.wk[k]||{s:0,l:0,c:0}};
function flowMark(it,ok){flowLat(it);const q=ok&&it._lat<=flowN(it.src.h);S.kmh=Math.max(40,Math.min(300,(S.kmh||60)+(ok?q?20:8:-15)));S.top=Math.max(S.top||0,S.kmh);S.laps=S.laps||{1:0,2:0};S.laps[it.lap]+=it._ms||Date.now()-it._t0;
 if(ok){const w=weekNow();w.l+=Math.min(it._lat,20000);w.c++}
 const k=$('#kmh');if(k){k.textContent=S.kmh;const r=k.closest('.frail');r.style.setProperty('--v',flowV());r.classList.remove('fast','slow');void r.offsetWidth;r.classList.add(q?'fast':ok?'':'slow')}return q}
const flowV=()=>Math.max(.35,3.4-(S.kmh||60)/100)+'s';

/* ---------- drawing: the story ---------- */
const hueOf=w=>({Ruby:12,Leo:205,Victor:265,'Mr. Bell':32,Nina:165,Grace:330,Kim:290,'Ms. Ortiz':190})[w]??(hashS(w)%360);
const PITCH={Ruby:1.2,Leo:.8,Victor:.65,'Mr. Bell':.7,Nina:1.3,Grace:1.05,Kim:1.25,'Ms. Ortiz':1.1,Lawyer:1,Reporter:.9,Voice:.5};
/* the people of the story speak one after the other, each in his own pitch */
function sayLines2(L){if(SET.auto===false||!HAS_TTS||!L.length||(S&&S.mute))return;try{pickVoice();if(!VOICES.length&&TTSBAD)return;speechSynthesis.cancel();L.forEach(x=>{const u=utter(x.e,VOICE,false);u.pitch=PITCH[x.w]||1;speechSynthesis.speak(u)})}catch(e){}}
const lineHTML=(x,he)=>x.n?`<p class="snar">${fmt(x.n)}</p>`:`<div class="sline" style="--h:${hueOf(x.w)}"><span class="sav" aria-hidden="true">${esc(x.w.replace(/^M[rs]+\. /,'')[0])}</span><div class="bubble them"><div class="swho"><b>${esc(x.w)}</b>${he?'':'<button data-act="strans" class="strb" aria-expanded="false">תרגום</button>'}${playBtn(x.e)}</div>${enW(x.e)}<p class="strh"${he?'':' hidden'}>${esc(x.h)}</p></div></div>`;
const strans=b=>{const p=b.closest('.bubble').querySelector('.strh');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden);b.textContent=p.hidden?'תרגום':'להסתיר'};
/* like in a chat, what the learner has to do now is at the bottom of the screen; on a small one the older lines move up */
function storyScroll(){const a=document.querySelector('.acts'),s=document.querySelector('.sess');if(!s)return;const L=[...s.children].filter(x=>!x.classList.contains('acts')&&x.id!=='fb'&&x.offsetHeight),z=L[L.length-1];if(!z)return;const d=z.getBoundingClientRect().bottom+12-(a?a.getBoundingClientRect().top+14:innerHeight);if(d>0)window.scrollTo(0,scrollY+d)}
/* what was said since the last turn: the learner's sentence, the reaction to it, and what comes next */
function storyCtx(it){const s=storyOf(it.st),pv=S.items.slice(0,S.i).reverse().find(x=>x.st&&x.type!=='sfork'),me=pv&&pv.x?pv.x:null,before=S.items[S.i-1]||{};let L;
 if(it.type==='send')L=s.post;else{const b=it.b||s.beats.find(y=>y.i===s.turns.indexOf(it.x)||(y.f||[]).includes(s.turns.indexOf(it.x)));L=b.f&&it.type!=='sfork'?b.pre.filter(x=>x.w).slice(-1):b.pre}
 const fresh=before.type==='sfork'?[]:(me?me.re:[]).concat(L).filter(x=>x.w);
 if(fresh.length&&it.type!=='send')setTimeout(()=>{if(S&&S.items[S.i]===it&&!it._done)sayLines2(fresh)},350);
 const he=UM[it.st].world<=1,old=before.type==='sfork';
 /* two lines in a row of the same person are one bubble */
 const A=[];(me&&!old?me.re:[]).concat(L).forEach(x=>{const z=A[A.length-1];if(z&&z.w&&z.w===x.w)A[A.length-1]={w:x.w,e:z.e+' '+x.e,h:z.h+' '+x.h};else A.push(x)});
 return `<div class="stx">${me&&!old?`<div class="bubble me sme">${esc(me.e)}</div>`:''}${A.map(x=>lineHTML(x,he)).join('')}</div>`}
const SASK={best:'מה נכון להגיד?',tiles:'בנה את התשובה שלך:',say:'ענה בקול:'};
function sopenHTML(it){const s=storyOf(it.st),w=UM[it.st].world,n=epNo(it.st);return `<div class="sopen"><div class="scene sposter" data-w="${w}">${horizonHTML(w)}<svg class="case" viewBox="0 0 120 90" aria-hidden="true"><path d="M44 22v-8a8 8 0 0 1 8-8h16a8 8 0 0 1 8 8v8" fill="none" stroke="#0b1330" stroke-width="6"/><rect x="8" y="22" width="104" height="64" rx="10" fill="#3f83f0"/><path d="M8 46h104" stroke="#0b1330" stroke-width="4" opacity=".45"/><path d="M30 22v64M90 22v64" stroke="#a9cbff" stroke-width="5"/><rect x="50" y="40" width="20" height="14" rx="3" fill="var(--amber)"/></svg></div>
 <p class="mut" style="margin:14px 0 0">המזוודה הכחולה · פרק ${n}</p><h1>${esc(s.t)}</h1><p class="srec">${s.c?`<b>בפרק הקודם:</b> ${fmt(s.c)}`:'סיפור אחד לאורך כל הדרך, ואתה הגיבור. הוא מתקדם רק כשאתה מדבר.'}</p></div>${acts('<button class="btn wide" data-act="next">להתחיל</button>')}`}
function sforkHTML(it){const s=storyOf(it.st);return `${storyCtx(it)}<h2 class="sask">מה תגיד?</h2><div class="opts" id="forks">${it.b.f.map(i=>`<button data-act="sfork" data-i="${i}">${esc(s.turns[i].h)}</button>`).join('')}</div>`}
function sendHTML(it){const s=storyOf(it.st);setTimeout(()=>{if(S&&S.items[S.i]===it)sfx('end')},250);return `${storyCtx(it)}<div class="scliff" data-w="${UM[it.st].world}"><p>${fmt(s.end)}</p></div>${acts(`<button class="btn wide" data-act="next">${s.tell?'המשך':'סיום הפרק'}</button>`)}`}
const sents=s=>String(s).match(/[^.?!]+[.?!]+/g).map(x=>x.trim());
function stellHTML(it){it._done=false;return `<h1 class="ask" style="margin:14px 0 8px">ספר את הפרק בקול</h1><p style="font-size:18px">שלושה משפטים או ארבעה, במילים שלך. כמו שהיית מספר לחבר. לא חייב לצאת מושלם.</p><details class="moreb"><summary>תזכורת בעברית</summary><p>${esc(it.src.h)}</p></details><div id="fb"></div>${acts('<button class="btn wide" data-act="tellrev">סיפרתי. להשוות לדוגמה</button><button class="ghost wide" data-act="next">לדלג</button>')}`}
function tellRev(){const it=S.items[S.i];if(!it||it.type!=='stell'||it._done)return;it._done=true;addSpoken();putSheet(sheet(null,{t:'אפשר לספר את זה ככה:',pre:`<div class="tellx">${sents(it.src.e).map(x=>`<div class="row" style="flex-wrap:nowrap">${playBtn(x)}<div class="ltr" style="flex:1">${enW(x)}</div></div>`).join('')}</div>`,btn:'<div class="nextbar"><button class="btn wide" data-act="next">סיום הפרק</button></div>'}))}

/* ---------- drawing: the journey and the fast train ---------- */
const tripRail=it=>{const x=tripOf(it.trip),say2=it.type!=='leg';return `<div class="trail" role="img" aria-label="תחנה ${it.leg+1} מתוך ${x.s.length}">${x.s.map((_,i)=>`<i class="${i<it.leg?'on':i===it.leg?'now':''}"></i>`).join('')}</div><p class="trl"><b>${esc(x.s[it.leg].l)}</b><span class="mut">${say2?'עכשיו בקול':esc(x.t)}</span></p>`};
function legQ(it){const s=it.src;it._why={};s.o.forEach(v=>it._why[v]=s.y);return {q:`<p class="q">${esc(s.h)}</p><div class="ltr tripq">${esc(s.p0)}<span class="blank">${'&nbsp;'.repeat(6)}</span>${esc(s.p1)}</div>`,opts:[s.m,...s.o],ans:s.m,ltr:true}}
const frail=()=>{const w=S.items.slice(0,S.i+1).map(x=>UM[TU[x.t]]).filter(Boolean).pop();return `<div class="frail scene" data-w="${w?w.world:1}" style="--v:${flowV()}">${horizonHTML(w?w.world:1)}<div class="fkm"><b id="kmh">${S.kmh||60}</b> קמ״ש</div><div class="ftr">${LOCO}</div></div>`};
function fopenHTML(){return `${frail()}<h1 class="ask" style="margin:18px 0 8px">רכבת מהירה</h1><p style="font-size:18px">שישה משפטים שכבר למדת. קרא בעברית, ותגיד מיד באנגלית. תשובה מהירה מאיצה את הרכבת.</p><p class="mut">אחר כך עושים את אותם משפטים שוב, ורואים כמה השתפרת.</p>${P.stat.flowBest?`<p><b>השיא שלך: ${P.stat.flowBest} קמ״ש</b></p>`:''}${acts('<button class="btn wide" data-act="next">יוצאים</button>')}`}
function flapHTML(){return `${frail()}<h1 class="ask" style="margin:18px 0 8px">סיבוב 1: ${mmss((S.laps||{})[1]||0)}</h1><p style="font-size:18px">עכשיו אותם שישה משפטים, בסדר אחר. נסה להיות מהיר יותר.</p>${acts('<button class="btn wide" data-act="next">סיבוב 2</button>')}`}
function flowHTML(it){it._done=false;it._lat=undefined;it._t0=Date.now();return `${frail()}<div class="q fq">${esc(it.src.h)}</div><div id="fb"></div>${acts((canTalk()&&!S.nomic?micMain('saymic')+'<button class="ghost wide" data-act="sayrev">אמרתי בלי מיקרופון</button>':'<button class="btn wide" data-act="sayrev">אמרתי. הראה לי</button>')+noTalk())}`}
Object.assign(STEPH,{sopen:it=>sopenHTML(it),sfork:it=>sforkHTML(it),send:it=>sendHTML(it),stell:it=>stellHTML(it),fopen:()=>fopenHTML(),flap:()=>flapHTML(),flow:it=>flowHTML(it)});
Object.assign(ASK,{sopen:'',sfork:'',send:'',stell:'',fopen:'',flap:'',flow:'',leg:''});

/* ---------- the end of a round ---------- */
function flowEnd(){if(S.quiet)return;const a=(S.laps||{})[1]||0,b=(S.laps||{})[2]||0,was=P.stat.flowBest||0;S._rec=(S.top||0)>was;P.stat.flowBest=Math.max(was,S.top||0);S._lap=[a,b]}
/* the line under the title, for each kind of round */
function storyNote(r){if(r.k==='story'){const L=EPIS(),i=L.findIndex(x=>x.id===S.uid),nx=L[i+1];return nx?`<p class="mut">הפרק הבא, ״${esc(storyOf(nx.id).t)}״, מחכה ביחידה ״${esc(nx.title)}״.</p>`:'<p>סיימת את הסיפור, והוא כולו באנגלית. כל הפרקים פתוחים לך לחזרה.</p>'}
 if(r.k==='trip')return `<div class="card tripe">${tripOf(S.uid).s.map(x=>`<div class="row" style="flex-wrap:nowrap">${playBtn(x.e)}<div class="ltr" style="flex:1">${esc(x.p0)}<mark>${esc(x.m)}</mark>${esc(x.p1)}</div></div>`).join('')}</div><p class="mut">אותו רעיון, חמש צורות. עכשיו נסה להגיד את כולן ברצף, בלי לקרוא.</p>`;
 if(r.k==='flow'&&S.quiet)return '<p class="mut">הפעם בנית בשקט. הרכבת המהירה מודדת רק דיבור, אז כשתוכל לדבר, שווה לחזור אליה.</p>';
 if(r.k==='flow'){const [a,b]=S._lap||[0,0],d=a?Math.round(100*(a-b)/a):0;return `<div class="laps"><div><span>סיבוב 1</span><b>${mmss(a)}</b></div>${uIcon('go')}<div class="${b<a?'up':''}"><span>סיבוב 2</span><b>${mmss(b)}</b></div></div><p>${d>=5?`אותם משפטים, ${d}% מהר יותר. ככה משפט יוצא מעצמו.`:'עוד סיבוב מחר, והמשפטים האלה ייצאו לך מהר יותר.'}</p><p class="mut">מהירות שיא בנסיעה הזאת: ${S.top||60} קמ״ש${S._rec?'. שיא חדש!':''}</p>`}
 return ''}

/* ---------- the story screen: every episode ---------- */
function vStory(){const L=EPIS(),lim=reach(),dn=L.filter(u=>P.nd['y:'+u.id]).length,nx=L.find(u=>!P.nd['y:'+u.id]&&uIdx(u.id)<=lim),lk=L.filter(u=>!P.nd['y:'+u.id]&&uIdx(u.id)>lim);
 return `<section class="band"><div class="kicker"><a href="#practice">תרגול</a></div><h1>המזוודה הכחולה</h1>${hostHTML(dn?dn+' מתוך '+L.length+' פרקים מאחוריך. בפעם השנייה עונים על הכול בקול, בלי עזרה.':'סיפור אחד לאורך כל הקורס, פרק בכל יחידה. ולא, המזוודה מהסיפור היא לא אני.')}
 ${window.WORLDS.map(W=>{const E=L.filter(u=>u.world===W.n&&(uIdx(u.id)<=lim||P.nd['y:'+u.id]));return E.length?`<h2 class="sect">${esc(W.t)}</h2><div class="list" data-w="${W.n}">${E.map(u=>{const d=P.nd['y:'+u.id],s=storyOf(u.id);return `<button class="lrow eprow" data-act="story" data-u="${u.id}"><span class="lic epn${d?' on':''}">${epNo(u.id)}</span><span class="lt"><b>${esc(s.t)}</b><span class="mut small">${d?'לשמוע ולספר שוב':u===nx?'הפרק הבא שלך':esc(u.title)}</span></span><span class="lgo">${uIcon(d?'repeat':'go')}</span></button>`}).join('')}</div>`:''}).join('')}
 ${lk.length?`<p class="mut" style="margin-top:18px">פרק ${epNo(lk[0].id)} נפתח ביחידה ״${esc(lk[0].title)}״${lk.length>1?`, ואחריו עוד ${lk.length-1}`:''}.</p>`:''}</section>`}

/* ---------- how the speech itself changes: this week next to the first one ---------- */
function talkCard(){const K=Object.keys(P.wk).sort(),w=P.wk[weekKey(new Date())]||{s:0,l:0,c:0},F=K.filter(k=>P.wk[k].c>=6),sec=x=>(x.l/x.c/1000).toFixed(1),a=F[0]&&P.wk[F[0]],b=F.length&&P.wk[F[F.length-1]],fast=T.filter(t=>((P.tools[t.id]||{}).fast||0)>=8).length;
 return `<div class="card talkc"><h3>הדיבור שלך</h3><div class="memr"><span style="flex:1">משפטים בקול השבוע</span><b>${w.s}</b></div>
 <div class="memr"><span style="flex:1">כמה זמן עד שהמשפט יוצא${a&&a!==b?'<br><span class="mut small">בהתחלה, ועכשיו</span>':''}</span><b>${a?a!==b?`${sec(a)} ← ${sec(b)} שניות`:sec(a)+' שניות':'עוד לא נמדד'}</b></div>
 <div class="memr"><span style="flex:1">כלים שיוצאים לך מהר</span><b>${fast}</b></div>${P.stat.flowBest?`<div class="memr"><span style="flex:1">שיא ברכבת המהירה</span><b>${P.stat.flowBest} קמ״ש</b></div>`:''}
 <button class="btn2 wide" style="margin-top:10px" data-act="flow">${a?'עוד רכבת מהירה':'למדוד עם רכבת מהירה'} · 2 דקות</button></div>`}
