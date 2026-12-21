/* ---------- practice that is a journey and the fast train ----------
   trip   the journey of a sentence (content_trips.js): one idea at five stations; choose, then say all five
   flow   the fast train: six sentences that were learned, twice. A quick answer speeds the train up, and the second
          time is compared with the first one. Saying the same thing again, faster, is how speech becomes automatic.
   boost  a short round on one tool that went badly lately. nextUp() offers it before the next station.
   Keys: ty, ts:<unit>:<station> choose and say. The keys of the story that was removed (so, se, sr, sf, st) make no item.
   P.nd: j:<unit> a journey, f:<tool> a fast train, b:<tool> the day it was strengthened. P.rt = {tool: the last ten answers, 1 and 0}.
   P.wk = {week: {s: sentences aloud, l: the sum of the times to start, c: how many}}. */
['trip','flow','boost'].forEach(m=>GUIDED.add(m));
['fopen','flap'].forEach(x=>STEPT.add(x));
MCQT.add('leg');RETRY.add('leg');

/* ---------- the journeys ---------- */
const TRI={};
function tripOf(u){if(TRI[u]!==undefined)return TRI[u];const s=(window.TRIPS||{})[u];if(!s)return TRI[u]=null;
 const L=s.s.split('\n').map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split('|').map(y=>y.trim()),m=p[3];const i=m.indexOf('*'),j=m.lastIndexOf('*');
  return {l:p[0],t:p[1],h:p[2],e:m.replace(/\*/g,''),p0:m.slice(0,i),m:m.slice(i+1,j),p1:m.slice(j+1),y:p[4],a:[],n:'',o:(p[5]||'').split(' / ').map(y=>y.trim()).filter(Boolean)}});
 const who=x=>x.m.toLowerCase().match(/^[a-z]+/)[0];
 L.forEach(x=>{if(!x.o.length)x.o=L.filter(y=>y!==x&&who(y)===who(x)&&y.m!==x.m).map(y=>y.m).slice(0,2)});
 return TRI[u]={u,t:s.t,s:L}}

/* ---------- the items ---------- */
function mkS(p,key){const ty=p[0],u=p[1];if(!/^(so|se|sr|sf|st|ty|ts|fo|fl)$/.test(ty))return undefined;const step=(type,o)=>Object.assign({type,key,t:'',src:{e:''}},o);
 if(ty==='fo'||ty==='fl')return step(ty==='fo'?'fopen':'flap');
 if(ty==='ty'||ty==='ts'){const T1=tripOf(u),x=T1&&T1.s[+p[2]];if(!x)return null;return Object.assign({type:ty==='ty'?'leg':p[3]==='t'?'tiles':'say',key,t:x.t,src:x,trip:u,leg:+p[2],lv:3})}
 return null}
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

/* ---------- drawing: the journey and the fast train ---------- */
const tripRail=it=>{const x=tripOf(it.trip),say2=it.type!=='leg';return `<div class="trail" role="img" aria-label="תחנה ${it.leg+1} מתוך ${x.s.length}">${x.s.map((_,i)=>`<i class="${i<it.leg?'on':i===it.leg?'now':''}"></i>`).join('')}</div><p class="trl"><b>${esc(x.s[it.leg].l)}</b><span class="mut">${say2?'עכשיו בקול':esc(x.t)}</span></p>`};
function legQ(it){const s=it.src;it._why={};s.o.forEach(v=>it._why[v]=s.y);return {q:`<p class="q">${esc(s.h)}</p><div class="ltr tripq">${esc(s.p0)}<span class="blank">${'&nbsp;'.repeat(6)}</span>${esc(s.p1)}</div>`,opts:[s.m,...s.o],ans:s.m,ltr:true}}
const frail=()=>{const w=S.items.slice(0,S.i+1).map(x=>UM[TU[x.t]]).filter(Boolean).pop();return `<div class="frail scene" data-w="${w?w.world:1}" style="--v:${flowV()}">${horizonHTML(w?w.world:1)}<div class="fkm"><b id="kmh">${S.kmh||60}</b> קמ״ש</div><div class="ftr">${LOCO}</div></div>`};
function fopenHTML(){return `${frail()}<h1 class="ask" style="margin:18px 0 8px">רכבת מהירה</h1><p style="font-size:18px">שישה משפטים שכבר למדת. קרא בעברית, ותגיד מיד באנגלית. תשובה מהירה מאיצה את הרכבת.</p><p class="mut">אחר כך עושים את אותם משפטים שוב, ורואים כמה השתפרת.</p>${P.stat.flowBest?`<p><b>השיא שלך: ${P.stat.flowBest} קמ״ש</b></p>`:''}${acts('<button class="btn wide" data-act="next">יוצאים</button>')}`}
function flapHTML(){return `${frail()}<h1 class="ask" style="margin:18px 0 8px">סיבוב 1: ${mmss((S.laps||{})[1]||0)}</h1><p style="font-size:18px">עכשיו אותם שישה משפטים, בסדר אחר. נסה להיות מהיר יותר.</p>${acts('<button class="btn wide" data-act="next">סיבוב 2</button>')}`}
function flowHTML(it){it._done=false;it._lat=undefined;it._t0=Date.now();return `${frail()}<div class="q fq">${esc(it.src.h)}</div><div id="fb"></div>${acts((canTalk()&&!S.nomic?micMain('saymic')+'<button class="ghost wide" data-act="sayrev">אמרתי בלי מיקרופון</button>':'<button class="btn wide" data-act="sayrev">אמרתי. הראה לי</button>')+noTalk())}`}
Object.assign(STEPH,{fopen:()=>fopenHTML(),flap:()=>flapHTML(),flow:it=>flowHTML(it)});
Object.assign(ASK,{fopen:'',flap:'',flow:'',leg:''});

/* ---------- the end of a round ---------- */
function flowEnd(){if(S.quiet)return;const a=(S.laps||{})[1]||0,b=(S.laps||{})[2]||0,was=P.stat.flowBest||0;S._rec=(S.top||0)>was;P.stat.flowBest=Math.max(was,S.top||0);S._lap=[a,b]}
/* the line under the title, for each kind of round */
function roundNote(r){if(r.k==='trip')return `<div class="card tripe">${tripOf(S.uid).s.map(x=>`<div class="row" style="flex-wrap:nowrap">${playBtn(x.e)}<div class="ltr" style="flex:1">${esc(x.p0)}<mark>${esc(x.m)}</mark>${esc(x.p1)}</div></div>`).join('')}</div><p class="mut">אותו רעיון, חמש צורות. עכשיו נסה להגיד את כולן ברצף, בלי לקרוא.</p>`;
 if(r.k==='flow'&&S.quiet)return '<p class="mut">הפעם בנית בשקט. הרכבת המהירה מודדת רק דיבור, אז כשתוכל לדבר, שווה לחזור אליה.</p>';
 if(r.k==='flow'){const [a,b]=S._lap||[0,0],d=a?Math.round(100*(a-b)/a):0;return `<div class="laps"><div><span>סיבוב 1</span><b>${mmss(a)}</b></div>${uIcon('go')}<div class="${b<a?'up':''}"><span>סיבוב 2</span><b>${mmss(b)}</b></div></div><p>${d>=5?`אותם משפטים, ${d}% מהר יותר. ככה משפט יוצא מעצמו.`:'עוד סיבוב מחר, והמשפטים האלה ייצאו לך מהר יותר.'}</p><p class="mut">מהירות שיא בנסיעה הזאת: ${S.top||60} קמ״ש${S._rec?'. שיא חדש!':''}</p>`}
 return ''}

/* ---------- how the speech itself changes: this week next to the first one ---------- */
function talkCard(){const K=Object.keys(P.wk).sort(),w=P.wk[weekKey(new Date())]||{s:0,l:0,c:0},F=K.filter(k=>P.wk[k].c>=6),sec=x=>(x.l/x.c/1000).toFixed(1),a=F[0]&&P.wk[F[0]],b=F.length&&P.wk[F[F.length-1]],fast=T.filter(t=>((P.tools[t.id]||{}).fast||0)>=8).length;
 return `<div class="card talkc"><h3>הדיבור שלך</h3><div class="memr"><span style="flex:1">משפטים בקול השבוע</span><b>${w.s}</b></div>
 <div class="memr"><span style="flex:1">כמה זמן עד שהמשפט יוצא${a&&a!==b?'<br><span class="mut small">בהתחלה, ועכשיו</span>':''}</span><b>${a?a!==b?`${sec(a)} ← ${sec(b)} שניות`:sec(a)+' שניות':'עוד לא נמדד'}</b></div>
 <div class="memr"><span style="flex:1">כלים שיוצאים לך מהר</span><b>${fast}</b></div>${P.stat.flowBest?`<div class="memr"><span style="flex:1">שיא ברכבת המהירה</span><b>${P.stat.flowBest} קמ״ש</b></div>`:''}
 <button class="btn2 wide" style="margin-top:10px" data-act="flow">${a?'עוד רכבת מהירה':'למדוד עם רכבת מהירה'} · 2 דקות</button></div>`}
