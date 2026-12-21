/* ---------- the path: the home screen ----------
   One line of stations for the unit that is open, from its first lesson to its last conversation, and one big button
   that always leads to the next thing. What is ahead is locked: a station opens when you get to it (see "what is open").
   A unit: for every tool four lessons and a test; between them two word lessons, a short dialogue to listen to and the
   fast train; then the part where everything is used: the journey of a sentence, an episode of the story, a minute of
   free speaking, the conversation of the unit (the scene), and the unit test. The boss mission closes a world. */
const WICO=['bulb','blocks','scales','mic','star'];
const listenOf=u=>{const L=window.LISTEN.map((x,i)=>[x.lv,i]).filter(x=>x[0]===u.world).map(x=>x[1]),k=UNITS.filter(x=>x.world===u.world).indexOf(u);return k>=0&&k<L.length?L[k]:null};
/* the focus on grammar (a setting, on by default): no word lessons on the way, and richer sentences in the same structures */
const gramOn=()=>SET.gram!==false;
function nodesOf(u){const N=[],all=!!P.nd['g:'+u.id],li=listenOf(u),M=MIS[u.mission];
 const gf=gramOn();/* with the focus on grammar, words are there for whoever wants them, and the button goes past them */
 const words=r=>({k:'words',n:r,t:'מילים חדשות',d:'8 מילים של היחידה, בשמיעה ובמשפטים.',ic:'words',m:3,opt:gf,done:!!P.nd['w:'+u.id+':'+r],attr:`data-act="words" data-u="${u.id}" data-n="${r}"`});
 u.tools.forEach((t,j)=>{/* someone who already practised this tool a lot goes to its test */const skip=!passed(t.id)&&!lesOf(t.id).d&&stars(t.id)>=3;
  LES.forEach(([a,b],n)=>{N.push({k:n===4?'check':'lesson',tool:t.id,n,t:a,d:b+'.',ic:WICO[n],m:n===4?4:3,sign:n===0?t:null,opt:skip&&n<4,done:n===4?passed(t.id):lesDone(t.id,n)||passed(t.id),attr:`data-act="lesson" data-tool="${t.id}" data-n="${n}"`});
   if(j<2&&n===j&&vocOf(u.id).length)N.push(words(j));
   if(j===1&&n===2)N.push({k:'race',t:'מרוץ הזוגות',d:'משחק של דקה: מילה והתרגום שלה, כמה שיותר מהר.',ic:'pairs',m:1,opt:gf,done:!!P.nd['r:'+u.id],attr:`data-act="race" data-u="${u.id}"`});
   if(li!=null&&n===1&&j===Math.min(1,u.tools.length-1))N.push({k:'listen',t:'להקשיב',d:'שיחה קצרה: '+window.LISTEN[li].t+'. שאלה אחת.',ic:'ear',m:2,done:!!P.lst[li],attr:`data-act="go" data-h="listen-${li}"`})});
  /* after the test of the first tool: the fast train, with what was learned so far */
  if(j===0)N.push({k:'flow',t:'רכבת מהירה',d:'6 משפטים שכבר למדת, בקול, פעמיים. כמה מהר הם יוצאים?',ic:'bolt',m:2,opt:skip,done:!!P.nd['f:'+t.id],attr:`data-act="flow" data-tool="${t.id}"`});
  /* a gift after every test, and a game after the second one */
  N.push({k:'chest',t:'מתנה',d:passed(t.id)?'עברת את המבחן, והיא שלך.':'נפתחת אחרי מבחן התחנה של ״'+t.name+'״.',ic:'gift',m:0,lock:!passed(t.id),done:!!P.nd['c:'+t.id],attr:`data-act="chest" data-c="${t.id}"`});
  if(j===1)N.push({k:'bridge',t:'הגשר',d:'משחק: לבנות משפט לפני שהרכבת מגיעה.',ic:'bridge',m:3,done:!!P.nd['i:'+u.id],attr:`data-act="bridge" data-u="${u.id}"`})});
 if(u.forms)N.push({k:'forms',t:'הצורה השלישית',d:'been, seen, done: משפחות של פעלים.',ic:'forms',m:4,sign:{name:'להשתמש בזה'},done:!!P.nd.v3||stars('v3')>=1,attr:'data-act="start" data-mode="v3" data-title="הצורה השלישית"'});
 if(tripOf(u.id))N.push({k:'trip',t:'מסע של משפט',d:'רעיון אחד, חמש צורות: '+tripOf(u.id).t+'. בוחרים, ואז אומרים.',ic:'line',m:3,sign:u.forms?null:{name:'להשתמש בזה'},done:!!P.nd['j:'+u.id],attr:`data-act="trip" data-u="${u.id}"`});
 if(storyOf(u.id))N.push({k:'story',t:'פרק '+epNo(u.id)+' בסיפור',d:'המזוודה הכחולה: '+storyOf(u.id).t+'. הסיפור מתקדם כשאתה מדבר.',ic:'case',m:4,done:!!P.nd['y:'+u.id],attr:`data-act="story" data-u="${u.id}"`});
 /* from World 2 on: a minute of free speaking */
 if(u.world>=2)N.push({k:'sixty',t:'דקה לדבר',d:'נושא אחד, 60 שניות, בלי לעצור.',ic:'clock',m:2,done:!!P.nd['s:'+u.id],attr:`data-act="sixty" data-u="${u.id}"`});
 if(u.scene)N.push({k:'scene',t:'שיחה אמיתית',d:(u.scene.who||'')+'. 6 שאלות, ואתה עונה.',ic:'chat',m:4,done:!!(sceneOf(u.id).last||(sceneOf(u.id).first&&u.tools.every(t=>passed(t.id)))),attr:`data-act="go" data-h="scene-${u.id}"`});
 N.push({k:'gate',t:'מבחן היחידה',d:'מכל הכלים של היחידה. עוברים עם 80%.',ic:'flag',m:5,done:all,attr:`data-act="gate" data-u="${u.id}"`});
 if(all)N.forEach(x=>{if(!x.done)x.opt=true});
 if(bossOf(u))N.push({k:'boss',t:'משימת בוס',d:M.title+'. שיחה אחת שמשתמשת בכל מה שלמדת בעולם.',ic:'trophy',m:8,done:missionOf(M.id).done>0,attr:`data-act="go" data-h="mission-${M.id}"`});
 return N}
/* the boss mission that closes a world sits in the last unit of the world (or in the unit that is its own) */
const bossOf=u=>{const M=MIS[u.mission];return M&&(M.id===u.id||!UNITS.some(x=>x.world===u.world&&UNITS.indexOf(x)>UNITS.indexOf(u)))?M:null};

/* ---------- what is open ----------
   A unit opens when the one before it is passed (its unit test, and the boss mission where it closes a world), when the
   placement test put you there or further, or when something in it was already done. In an open unit a station opens when
   you get to it: what is done, and everything up to the next station. Two tests stay open, to go on by passing them: the
   unit test, and the test of a tool you got to. Nothing that was done is ever locked again. Explanations, the libraries
   (listening, words, sounds), Sam, the checker, the X-ray and the GPS are not stations, and stay open. */
const placeAt=()=>{if(!P.place)return 0;const k=UNITS.findIndex(u=>u.world>=P.place.world);return k<0?UNITS.length-1:k};
/* read without making an empty record, as sceneOf and missionOf do */
const scRec=id=>id===LEGACY?P.scene:P.scenes[id],misRec=id=>id===LEGACY?P.mission:P.missions[id];
function unitPassed(u){if(!P.nd['g:'+u.id])return false;const M=bossOf(u),m=M&&misRec(M.id);return !M||!!m&&m.done>0}
function unitBegun(u){const sc=scRec(u.id);return u.tools.some(t=>lesOf(t.id).d>0||passed(t.id))||Object.keys(P.nd).some(k=>k.split(':')[1]===u.id)||!!(sc&&sc.last)}
function unitOpen(u){const k=UNITS.indexOf(u);return k<=0||k<=placeAt()||unitPassed(UNITS[k-1])||unitBegun(u)}
/* A unit that is passed now (its unit test, and the boss mission where it closes a world) moves the home screen on, to the
   next unit that is not passed yet. Returns that unit. */
function unitOn(u){if(!u||!unitPassed(u))return null;let k=UNITS.indexOf(u)+1;while(k<UNITS.length&&unitPassed(UNITS[k]))k++;const n=UNITS[k];if(!n)return null;P.cu=n.id;return n}
/* the first unit, from where the placement test put you, that is not passed yet */
function frontier(){for(let k=placeAt();k<UNITS.length;k++)if(!unitPassed(UNITS[k]))return UNITS[k];return UNITS[UNITS.length-1]}
/* which stations of a unit are open */
function openOf(u,N,c=curIdx(N)){const uo=unitOpen(u);return N.map((x,i)=>x.done||uo&&(c<0||i<=c||x.k==='gate'||x.k==='check'&&N.findIndex(y=>y.tool===x.tool)<=c))}
/* a lesson or the test of a tool (n = 4) */
function lessonOpen(id,n){const u=unitOf(id);if(!u)return true;const N=nodesOf(u),i=N.findIndex(x=>x.tool===id&&x.n===n&&(x.k==='lesson'||x.k==='check'));return i<0||openOf(u,N)[i]}
const toolOpen=id=>lessonOpen(id,0);
/* why it is locked, in words */
function unitWhy(u){const k=UNITS.indexOf(u),p=UNITS[k-1];if(!p)return '';const M=bossOf(p);
 return P.nd['g:'+p.id]&&M?`היא נפתחת אחרי משימת הבוס של עולם ${p.world}: ${esc(M.title)}.`:`היא נפתחת אחרי מבחן היחידה של ״${esc(p.title)}״${M?` ומשימת הבוס של עולם ${p.world}`:''}.`}
function stationWhy(N,c){const x=N[c];return x?`היא נפתחת כשתגיע אליה במסלול. התחנה הבאה שלך: ${x.tool?fmt(TM[x.tool].name)+', '+esc(x.t):esc(x.t)}.`:''}
function lockSheet(h,why){modal(`<div class="msi lk">${uIcon('lock')}</div><h2>${h}</h2><p>${why}</p><button class="btn wide" data-act="lkgo">להמשיך במסלול</button>`)}
const unitLock=u=>lockSheet('״'+esc(u.title)+'״ עוד נעולה',unitWhy(u));
/* The station that a button opens. Lessons and the stations of the path open by the station; an episode, a conversation and
   a boss mission open by their unit, because they are also in their own lists; the practice of a tool opens when you got to
   the tool. Returns true when it showed why it is locked. */
const LOCKA=new Set(['lesson','gate','trip','sixty','words','race','bridge','flow']);
function lockGuard(a,ds){
 if(a==='story'){const u=UM[ds.u];if(u&&!unitOpen(u)){unitLock(u);return true}return false}
 if(a==='start'){if(ds.tool&&/^(tool|shadow|indep)$/.test(ds.mode||'')&&!toolOpen(ds.tool)){lockSheet('התרגול של הכלי הזה עוד נעול',`הוא נפתח כשתגיע לכלי במסלול. בינתיים אפשר לקרוא את ההסבר.`);return true}return false}
 if(!LOCKA.has(a))return false;
 /* only the unit that the button belongs to: a lesson by its tool, the rest by data-u (the fast train of a tool by its tool) */
 const u=ds.tool?unitOf(ds.tool):UM[ds.u];if(!u)return false;
 const N=nodesOf(u),i=N.findIndex(x=>{const m=x.attr.match(/data-([a-z]+)="([^"]*)"/g)||[];return m.length>1&&m.every(q=>{const [,k,v]=q.match(/data-([a-z]+)="([^"]*)"/);return String(k==='act'?a:ds[k])===v})});
 if(i<0)return false;const c=curIdx(N);if(openOf(u,N,c)[i])return false;if(!unitOpen(u))unitLock(u);else lockSheet('התחנה הזו עוד נעולה',stationWhy(N,c));return true}
/* an address: a unit, its conversation, or a boss mission */
function routeLock(h){const b=h.split('-')[0],arg=h.slice(h.indexOf('-')+1);if(!h.includes('-'))return null;
 const u=b==='unit'||b==='scene'?UM[arg]:b==='mission'?UNITS.find(x=>{const M=bossOf(x);return M&&M.id===arg}):null;return u&&!unitOpen(u)?u:null}

/* how much of a unit is done, in stations */
const unitGo=u=>{const N=nodesOf(u).filter(x=>!x.opt||x.done),n=N.filter(x=>x.done||P.nd['g:'+u.id]).length;return {n,of:N.length}};
const curIdx=N=>N.findIndex(x=>!x.done&&!x.opt);
/* a review comes before the next station when memory checks, mistakes or words are waiting, once a day */
function warmWait(){const m=memDue().length,k=nearDue().length,v=vocDue().length;return m||k>=3||v>=5?{m,k,v}:null}
/* the one next thing, for the big button and for the end of every lesson */
function nextUp(){const r=resumable();if(r)return {k:'resume',t:'להמשיך מאיפה שעצרת',s:r.title+', שלב '+(r.i+1)+' מתוך '+r.it.length,attr:'data-act="resume"'};
 const w=warmWait();if(w&&!planOf().warm)return {k:'warm',t:'חימום קצר',s:(w.m?'לבדוק מה נשאר בזיכרון':w.k?'הטעויות שלך חוזרות':'מילים חוזרות')+' · 2 דקות',attr:'data-act="warm"'};
 /* a tool that went badly lately is strengthened before going on, once a day */
 const bt=boostTool();if(bt&&!planOf().boost)return {k:'boost',t:'לחזק: '+TM[bt].name,s:'כאן היו לך טעויות · 3 דקות',attr:`data-act="boost" data-tool="${bt}"`};
 const u=curUnit(),N=nodesOf(u),i=curIdx(N);if(i>=0){const x=N[i];return Object.assign({},x,{s:(x.k==='chest'?'עברת את המבחן':x.tool?x.t:x.k==='race'||x.k==='bridge'?'זמן למשחק':'התחנה הבאה')+(x.m?' · '+(x.m===1?'דקה':x.m+' דקות'):''),t:x.k==='chest'?'לפתוח את המתנה':x.tool?TM[x.tool].name:x.t})}
 const nx=nextUnit(u);if(nx)return {k:'unit',t:nx.title,s:'היחידה הבאה',attr:`data-act="go" data-h="unit-${nx.id}"`};
 return {k:'flow',t:'רכבת מהירה',s:'להמשיך לחזק',attr:'data-act="flow"'}}
/* the daily goal: a number of stations, chosen in the settings */
const GOALS={1:'קליל',2:'רגיל',4:'רציני'};
function goalNow(){rollDay();const s=P.daily.sess;return {n:Object.keys(s).reduce((a,k)=>a+s[k],0),of:P.goal||2}}
function goalRing(){const g=goalNow(),p=Math.min(1,g.n/g.of),c=2*Math.PI*9;return `<svg class="ring${p>=1?' full':''}" viewBox="0 0 24 24" role="img" aria-label="היעד היומי: ${g.n} מתוך ${g.of}"><circle cx="12" cy="12" r="9"/><circle class="v" cx="12" cy="12" r="9" stroke-dasharray="${(p*c).toFixed(1)} 60"/>${p>=1?'<path d="M8.500 12.200l2.500 2.500 4.500-5"/>':''}</svg>`}

/* ---------- drawing ---------- */
const XO=[0,44,66,44,0,-44,-66,-44];
function pathRail(N,cur){const P0=[];let y=18,j=0;N.forEach((x,i)=>{if(x.sign)y+=100;else if(i===cur)y+=30;/* room for the bubble above the next station */x.y=y;x.x=XO[j%8];j++;P0.push([x.x,y+34]);y+=106});const H=y+6;
 const d=k=>P0.slice(0,k).map((p,i)=>i?`C${P0[i-1][0]} ${(P0[i-1][1]+p[1])/2} ${p[0]} ${(P0[i-1][1]+p[1])/2} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join('');const full=d(N.length),done=cur<0?full:cur>0?d(cur+1):'';
 return {H,svg:`<svg class="rails" viewBox="-110 0 220 ${H}" width="220" height="${H}" aria-hidden="true"><path class="tie" d="${full}"/><path class="rl" d="${full}"/><path class="rg" d="${full}"/>${done?`<path class="tie on" d="${done}"/><path class="rl on" d="${done}"/><path class="rg" d="${done}"/>`:''}</svg>`}}
function signHTML(x){const t=x.sign,m=t.id&&passed(t.id)?memInfo(t.id):null;return `<div class="sign" style="top:${x.y-92}px">${t.id?`<a href="#tool-${t.id}" aria-label="המדריך: ${esc(t.name)}"><b>${fmt(t.name)}</b>${m?`<span class="mk ${m.k}">${m.t}</span>`:uIcon('book')}</a>`:`<span><b>${esc(t.name)}</b></span>`}</div>`}
/* A reminder to back up to a file, because the progress lives only on this phone. Only after 3 days of use; then after 7 days
   without any backup, or 14 days since the last one. "In a week" moves it on 7 days (P.bks). Returns the days since the last
   backup, -1 when there has never been one, and 0 when there is nothing to remind. */
function bkDue(now=Date.now(),last=window.DG&&DG.last?DG.last():null){const day=864e5;if(last===null||!P.days||P.days.length<3||(P.bks||0)>now)return 0;
 if(last)return now-last>=14*day?Math.floor((now-last)/day):0;
 return now-new Date(P.days[0]+'T12:00:00').getTime()>=7*day?-1:0}
function bkHTML(){const n=bkDue();if(!n)return'';return `<section class="bkr" role="note"><b>${n<0?'עוד לא גיבית':`עברו ${n} ימים מהגיבוי האחרון`}</b><p>ההתקדמות שמורה רק בטלפון הזה. קובץ גיבוי שומר עליה אם הטלפון יתאפס, יאבד או יוחלף.</p><div class="grid2"><button class="btn2" data-dgopen>לגבות עכשיו</button><button class="ghost" data-act="bklater">בעוד שבוע</button></div></section>`}
function vHome(){rollDay();const u=curUnit(),N=nodesOf(u),cur=curIdx(N),O=openOf(u,N,cur),nu=nextUp(),R=pathRail(N,cur),nx=nextUnit(u),nxo=nx&&unitOpen(nx),fresh=!P.place&&!learnedTools().length&&!Object.keys(P.nd).length;
 const must=N.filter(x=>!x.opt||x.done),dn=must.filter(x=>x.done).length;
 return `<section class="uhead scene" data-w="${u.world}">${horizonHTML(u.world)}<div class="uh"><div style="flex:1"><div class="kicker">${esc(unitKicker(u))}</div><h1>${esc(u.title)}</h1></div><a class="uhb" href="#map" aria-label="כל היחידות">${IC.map}<span>יחידות</span></a></div><div class="ubar" role="img" aria-label="${dn} מתוך ${must.length} תחנות"><i style="width:${Math.round(100*dn/must.length)}%"></i></div></section>
 ${fresh?`<section class="welcome">${trolley('joy',{cls:'hop'})}<h2>ברוך הבא! אני טרולי</h2><p>לוחצים על הכפתור הצהוב, ומתחילים. כבר יודע קצת אנגלית? מבחן קצר ימצא לך את נקודת ההתחלה.</p><a href="#place" class="btn2">לבדוק את הרמה שלי</a></section>`:bkHTML()}
 <section class="line" data-w="${u.world}" style="height:${R.H}px">${R.svg}${N.filter(x=>x.sign).map(signHTML).join('')}
 ${N.map((x,i)=>`<button class="nd ${x.done?'done':i===cur?'now':!O[i]?'lk':x.opt?'opt':''} k-${x.k}" style="top:${x.y}px;--x:${x.x}px" data-act="node" data-i="${i}" aria-label="${esc(x.t)}${x.tool?', '+esc(TM[x.tool].name):''}${x.done?', הושלם':!O[i]?', נעול':''}">${i===cur?`<span class="ndb">${['resume','warm','boost'].includes(nu.k)?'כאן':'התחל'}</span>`:''}<span class="nc">${uIcon(x.done&&!['check','gate','boss','chest'].includes(x.k)?'check':!O[i]?'lock':x.ic)}</span><span class="nl">${esc(x.t)}</span></button>`).join('')}${cur>=0?trolSpot(N,cur,u):''}</section>
 <section class="band unext${fresh?"":" cos"}">${chatHome()}${P.stat.xr?`<a class="card gpsin1" href="#mine"><span class="gico">${uIcon('compass')}</span><span><b>יש לך משפט משלך?</b><span class="small mut">כתוב אותו בעברית, ואגיד לך באיזה מבנה להשתמש ולמה</span></span><span class="lgo">${uIcon('go')}</span></a>`:xrHome()}${nx?`<div class="card" data-w="${nx.world}"><span class="small mut">${cur<0?'מוכן ליחידה הבאה':'בהמשך הדרך'}</span><h2>${esc(nx.title)}</h2><div class="grid2">${nxo?`<a class="btn2" href="#unit-${nx.id}">לעבור אליה</a>`:`<button class="btn2 lkb" data-act="ulock" data-u="${nx.id}">${uIcon('lock')}נעולה</button>`}<button class="btn2" data-act="gate" data-u="${u.id}">${P.nd['g:'+u.id]?'מבחן היחידה שוב':'לדלג עם מבחן'}</button></div></div>`:''}</section>
 <div class="gobar">${fresh?'':coachStrip()}<button class="btn cta" ${nu.attr}><span><small>${esc(nu.s)}</small><b>${fmt(nu.t)}</b></span>${uIcon('go')}</button></div>`}
/* a station that is not the next one: what it is, and a button */
function nodeSheet(i){const u=curUnit(),N=nodesOf(u),x=N[i];if(!x)return;const cur=curIdx(N);if(i===cur){run(x.attr);return}
 if(!openOf(u,N,cur)[i]){const nu=nextUp();modal(`<div class="msi lk">${uIcon('lock')}</div><h2>${esc(x.t)}</h2>${x.tool?`<p class="mut" style="margin:0 0 4px">${fmt(TM[x.tool].name)}</p>`:''}<p>${fmt(x.d)}</p><p class="lkwhy">${uIcon('lock')}<span>${stationWhy(N,cur)}</span></p><button class="btn wide" ${nu.attr}>לתחנה הבאה שלי</button>${x.tool?`<button class="btn2 wide" data-act="go" data-h="tool-${x.tool}">המדריך: הסבר ודוגמאות</button>`:''}`);return}
 modal(`<div class="msi">${uIcon(x.ic)}</div><h2>${esc(x.t)}</h2>${x.tool?`<p class="mut" style="margin:0 0 4px">${fmt(TM[x.tool].name)}</p>`:''}<p>${fmt(x.d)}</p>${x.lock?'':x.k==='chest'?(x.done?'<p class="mut">כבר פתחת אותה.</p>':`<button class="btn wide" ${x.attr}>לפתוח</button>`):`<button class="btn wide" ${x.attr}>${x.done?'לעשות שוב':'להתחיל'} · ${x.m===1?'דקה':x.m+' דקות'}</button>`}${x.tool?`<button class="btn2 wide" data-act="go" data-h="tool-${x.tool}">המדריך: הסבר ודוגמאות</button>`:x.k==='forms'?'<button class="btn2 wide" data-act="go" data-h="forms">המדריך: כל הצורות</button>':''}${!x.done&&cur>=0&&i>cur?`<p class="mut small" style="text-align:center;margin:10px 0 0">${x.k==='gate'?'מבחן היחידה פתוח תמיד: מי שעובר אותו פותח את היחידה הבאה.':'המבחן פתוח כבר עכשיו: מי שעובר אותו ממשיך הלאה.'}</p>`:''}`)}
/* runs the action written in an attribute string, as if its button was pressed */
function run(attr){const d=document.createElement('div');d.innerHTML=`<button ${attr}></button>`;const b=d.firstChild;act(b.dataset.act,b)}
function modal(h){modalOff();const d=document.createElement('div');d.className='modal';d.innerHTML=`<div class="msheet" role="dialog" aria-modal="true"><button class="x" data-act="mclose" aria-label="סגירה">${uIcon('close')}</button>${h}</div>`;d.addEventListener('click',e=>{if(e.target===d)modalOff()});document.body.appendChild(d);const b=d.querySelector('.btn');if(b)b.focus({preventScroll:true})}
function modalOff(){document.querySelectorAll('.modal').forEach(x=>x.remove())}
/* when the path opens, the next station is in the middle of the screen */
function pathScroll(){const n=document.querySelector('.line .now');if(!n||document.querySelector('.welcome,.bkr'))return;const y=n.getBoundingClientRect().top+scrollY-innerHeight*.42;if(y>120)window.scrollTo({top:y,behavior:'auto'})}

/* ---------- Trolley on the path: next to the next station, and after a station is done it rides there along the rails ---------- */
let LASTH=null,RIDE=null;
function trolSpot(N,cur,u){const x=N[cur],left=x.x>0;RIDE=LASTH&&LASTH.u===u.id&&cur>LASTH.i&&N[LASTH.i]?{x:N[LASTH.i].x,y:N[LASTH.i].y}:null;LASTH={u:u.id,i:cur};
 return `<button class="trbtn onl${left?' lf':''}" data-act="trol" aria-label="טרולי" style="top:${x.y-22}px;--x:${x.x+(left?-82:82)}px"><span class="tsay" hidden></span>${trolley(['resume','boost'].includes(nextUp().k)?'think':'happy',{cls:'idle'})}</button>`}
function homeRide(){const R=RIDE,b=document.querySelector('.trbtn.onl'),now=document.querySelector('.line .now');RIDE=null;if(!R||!b||!fxOn())return;const pth=document.querySelector('.rails .rl.on'),tie=document.querySelector('.rails .tie.on');if(!pth||!pth.getTotalLength)return;
 const L=pth.getTotalLength(),at=y=>{let a=0,z=L;for(let i=0;i<24;i++){const m=(a+z)/2;if(pth.getPointAtLength(m).y<y)a=m;else z=m}return a},l0=at(R.y+34),q=b.getBoundingClientRect(),sv=pth.ownerSVGElement.getBoundingClientRect(),cx=q.left+q.width/2-sv.left-110,cy=q.top+q.height-14-sv.top,tr=b.querySelector('.trol');
 const D=Math.min(1700,700+(L-l0)*4),t0=performance.now()+250;b.classList.add('ride');if(now)now.classList.add('wait');pth.style.strokeDasharray=L;if(tie)tie.style.opacity=0;let beat=0;
 const f=t=>{if(!b.isConnected)return;const k=Math.max(0,Math.min(1,(t-t0)/D)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,l=l0+(L-l0)*e,p=pth.getPointAtLength(l);pth.style.strokeDashoffset=L-l;b.style.transform=`translate(${p.x-cx}px,${p.y-cy}px)`;if(k>0&&k<1&&t>beat){beat=t+150;sfx('chug',beat%2)}
  if(k<1)requestAnimationFrame(f);else{b.style.transition='transform .28s cubic-bezier(.3,1.4,.5,1)';b.style.transform='';pth.style.strokeDasharray='';pth.style.strokeDashoffset='';if(tie)tie.style.opacity='';b.classList.remove('ride');if(now){now.classList.remove('wait');now.classList.add('pop');sparkEl(now.querySelector('.nc'),18,300)}sfx('pop');if(tr){tr.classList.remove('idle');tr.classList.add('hop')}setTimeout(()=>{b.style.transition='';if(tr){tr.classList.remove('hop');tr.classList.add('idle')}},900)}};
 b.style.transform=`translate(${R.x-cx}px,${R.y+34-cy}px)`;requestAnimationFrame(f)}
