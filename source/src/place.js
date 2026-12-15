/* ---------- placement test ----------
   Adaptive: blocks of 4 items. It starts at A2. 3 or 4 right moves up a level; 2 or fewer moves down, unless the level
   next to it was already tested. The level reached is the highest one with 3 or 4 right. No feedback until the end, so
   the result is not shaped by the test itself. Then 5 statements about speaking, answered honestly. */
const PL_LV=window.PLACE_LEVELS,PLB=window.PLACE,PARTS=window.PLACE_PARTS,CANDO=window.CANDO;
let PL=null;
function placeNew(){PL={stage:'intro',lv:1,scores:{},block:[],bi:0,used:new Set(),ans:[],cando:[]}}
function placeBlock(){const pool=PLB.map((x,i)=>[x,i]).filter(([x,i])=>x.lv===PL_LV[PL.lv]&&!PL.used.has(i));
 const byPart={};shuffle(pool).forEach(([x,i])=>{(byPart[x.p]=byPart[x.p]||[]).push(i)});
 const out=[];while(out.length<4){let added=false;for(const p of Object.keys(byPart)){if(out.length<4&&byPart[p].length){out.push(byPart[p].shift());added=true}}if(!added)break}
 out.forEach(i=>PL.used.add(i));PL.block=out;PL.bi=0;PL.opts={}}
function placeNext(){const lv=PL.lv,got=PL.block.filter(i=>PL.ans.find(a=>a.i===i&&a.ok)).length;PL.scores[lv]=got;
 const pass=got>=3;
 if(pass){if(lv>=PL_LV.length-1||PL.scores[lv+1]!==undefined)return placeDone();PL.lv=lv+1}
 else{if(lv<=0||PL.scores[lv-1]!==undefined)return placeDone();PL.lv=lv-1}
 placeBlock()}
function placeDone(){PL.stage='cando'}
function placeLevel(scores){let best=-1;for(const k in scores)if(scores[k]>=3&&+k>best)best=+k;return best}
function speakLevel(c){let best=-1;for(let i=0;i<CANDO.length;i++){const a=c[i];if(a==null||a===0)break;if(a===2)best=i;else break}return best}
const lvName=i=>i<0?'מתחת ל־A1':PL_LV[i];
/* 0 or 1 right out of 4 at A1 means the basics are not there yet: World 0 (sounds, the 100 words, the first sentence) comes first. */
function placeFinish(){const g=placeLevel(PL.scores),s=speakLevel(PL.cando);const base=Math.min(g,s);const zero=PL.scores[0]!==undefined&&PL.scores[0]<=1;const world=zero?0:Math.max(0,Math.min(6,base+2));
 const parts={};PL.ans.forEach(a=>{const p=PLB[a.i].p;parts[p]=parts[p]||[0,0];parts[p][1]++;if(a.ok)parts[p][0]++});
 P.place={t:Date.now(),g,s,world,parts,n:PL.ans.length,scores:PL.scores,wrong:PL.ans.filter(a=>!a.ok).map(a=>({i:a.i,a:a.a}))};
 const fu=UNITS.find(u=>u.world>=world);if(fu)P.cu=fu.id;
 PL.stage='res';achCheck();save()}
function vPlace(){if(!PL)placeNew();const st=PL.stage;
 if(st==='intro')return `<section class="band"><div class="kicker">מבחן אבחון</div><h1>איפה אתה עומד?</h1>
 <p>כ־8 עד 10 דקות. השאלות מתאימות את עצמן: כשאתה צודק הן עולות רמה, וכשאתה טועה הן יורדות. בסוף יש חמש שאלות קצרות על הדיבור שלך.</p>
 <ul style="padding-inline-start:20px"><li>אין משוב באמצע, כדי שהתוצאה תהיה מדויקת. בסוף תראה כל טעות עם הסבר מלא.</li><li>לא יודע? לחץ ״לא יודע״. ניחוש מקלקל את ההערכה.</li><li>התוצאה היא הערכה של הרמה שלך, ולא תעודה רשמית.</li></ul>
 <button class="btn wide" data-act="plstart">התחל</button>${P.place?'<button class="btn2 wide" style="margin-top:8px" data-act="plres">התוצאה הקודמת</button>':''}</section>`;
 if(st==='q'){const i=PL.block[PL.bi],x=PLB[i];const opts=PL.opts[i]||(PL.opts[i]=shuffle(x.o.slice()));const heb=/[֐-׿]/.test(x.s)&&!/___/.test(x.s);
  return `<section class="band"><div class="kicker">מבחן אבחון, שאלה ${PL.ans.length+1}</div><div class="bar" style="margin:8px 0 14px"><i style="width:${Math.min(95,PL.ans.length*5)}%"></i></div>
  <div class="card"><p class="mut">${heb?'':'השלם את המשפט:'}</p><div class="q ${heb?'':'ltr'}">${heb?esc(x.s):esc(x.s).replace('___','<span style="color:var(--sky)">_____</span>')}</div>
  <div class="opts">${opts.map(o=>`<button class="${/[֐-׿]/.test(o)?'':'ltr'}" data-act="plans" data-v="${esc(o)}">${esc(o)}</button>`).join('')}<button class="ghost" data-act="plans" data-v="">לא יודע</button></div></div></section>`}
 if(st==='cando')return `<section class="band"><div class="kicker">מבחן אבחון: הדיבור שלך</div><h1>מה אתה מסוגל להגיד היום?</h1><p class="mut">ענה בכנות, לפי איך שזה מרגיש בשיחה אמיתית ולא בכתב.</p>
  ${CANDO.map((c,i)=>`<div class="card"><p style="margin:0 0 8px"><b class="en">${c.lv}</b> · ${esc(c.h)}</p><div class="row">${[['כן',2],['חלקית',1],['עוד לא',0]].map(([l,v])=>`<button data-act="plcando" data-i="${i}" data-v="${v}" class="${PL.cando[i]===v?'btn':''}" aria-pressed="${PL.cando[i]===v}">${l}</button>`).join('')}</div></div>`).join('')}
  <div id="err" class="small" style="color:var(--red)"></div><button class="btn wide" data-act="plfinish">לתוצאות</button></section>`;
 return placeResHTML(P.place)}
function placeResHTML(r){if(!r)return '';const W=window.WORLDS[r.world];const gap=r.g-r.s;
 const parts=Object.keys(r.parts).map(p=>[p,r.parts[p][0],r.parts[p][1]]).sort((a,b)=>a[1]/a[2]-b[1]/b[2]);
 const here=UNITS.filter(u=>u.world===r.world),near=UNITS.find(u=>u.world>=r.world);
 const where=here.length?(here.length===1?'בעולם הזה כבר פתוחה יחידה, ״'+here[0].title+'״, והיא מחכה לך במסך הבית.':'בעולם הזה כבר פתוחות '+here.length+' יחידות, והראשונה, ״'+here[0].title+'״, מחכה לך במסך הבית.'):near?'היחידות של העולם שלך עוד בבנייה. בינתיים היחידה הקרובה, ״'+near.title+'״ (עולם '+near.world+'), מחכה לך במסך הבית.':'היחידות של העולם שלך עוד בבנייה. בינתיים היחידות הפתוחות יהיו לך חזרה וביסוס.';
 return `<section class="hero scene" data-w="${W.n}"><div class="kicker">מבחן אבחון: התוצאות</div><h1>העולם שלך: ${esc(W.t)}</h1><p class="lead">${esc(W.story)}</p>${sceneTrack(W.n,[['World','v','עולם'],[String(W.n),'do','המספר'],[W.lv,'ing','רמה']])}</section><section class="band">
 <div class="grid2">${statBox(lvName(r.g),'זיהוי והשלמה')}${statBox(lvName(r.s),'דיבור (ההערכה שלך)')}</div>
 <div class="card"><h3>איך נקבע העולם</h3><p style="margin:0">${r.world===0?'ברמת A1 ענית נכון על '+((r.scores||{})[0]||0)+' מתוך 4. לכן כדאי להתחיל מעולם 0: הצלילים של האנגלית, 100 המילים הכי שימושיות, והמשפט הראשון שלך. זה בסיס קצר, ואחריו עולם 1 כבר ירגיש טבעי. אפשר לעבור לעולם 1 בכל רגע מהמפה.':'העולם נקבע לפי החלש מבין השניים, ומתחיל ברמה שאחריו: שם צריך לעבוד עכשיו. '+where}</p>${gap>0?'<p style="margin:8px 0 0">הזיהוי שלך גבוה מהדיבור. זה בדיוק הפער שהאפליקציה בנויה לסגור: התרגול מעביר מבנים מ״מזהה״ ל״אומר״, עד שהם יוצאים לבד.</p>':''}</div>
 <div class="card"><h3>לפי חלקי המשפט</h3>${parts.map(([p,ok,n],i)=>`<div style="margin:6px 0"><div class="row" style="justify-content:space-between"><span>${esc(PARTS[p]||p)}${i<2&&ok<n?' · לחזק':''}</span><span class="mut small">${ok}/${n}</span></div><div class="bar"><i style="width:${Math.round(100*ok/n)}%;background:${ok/n<0.6?'var(--coral)':'var(--teal)'}"></i></div></div>`).join('')}</div>
 ${r.wrong.length?`<h2 style="margin-top:20px">הטעויות, עם ההסבר המלא</h2>${r.wrong.map(w=>{const x=PLB[w.i];if(!x)return '';const full=/___/.test(x.s)?x.s.replace('___',x.o[0]):x.o[0];return `<div class="card"><div class="mut small"><span class="en">${x.lv}</span> · ${esc(PARTS[x.p]||'')}</div><div class="q ${/[֐-׿]/.test(x.s)&&!/___/.test(x.s)?'':'ltr'}" style="font-size:18px">${esc(x.s)}</div><p class="small" style="margin:0">ענית: <bdi dir="ltr" style="color:var(--red)">${esc(w.a||'לא יודע')}</bdi></p><div class="row" style="margin-top:6px">${playBtn(full)}<div class="ltr" style="flex:1;color:var(--teal)">${esc(full)}</div></div><p style="margin-top:8px">${fmt(x.y)}</p></div>`}).join('')}`:'<div class="card"><p style="margin:0">לא טעית באף שאלה.</p></div>'}
 <p class="mut small">זו הערכה של הרמה שלך, ולא תעודה רשמית. כדאי לחזור על המבחן פעם בחודש ולראות את ההתקדמות.</p>
 <div class="grid2"><button class="btn" data-act="go" data-h="map">למפה</button><button class="btn2" data-act="start" data-mode="mixed" data-title="אימון של 10 דקות">התחל אימון</button></div>
 <button class="ghost wide" style="margin-top:8px" data-act="plagain">לעשות את המבחן שוב</button></section>`}

/* ---------- the map ---------- */
function vMap(){const cu=curUnit(),here=cu.world,pw=P.place?P.place.world:null;
 const uLink=x=>{const u=UM[x.u];const on=u===cu;return `<a class="unit ready${on?' on':''}${unitStars(u)>=unitMax(u)?' full':''}" href="#unit-${u.id}"><b>${esc(x.t)}</b><bdi class="en small" dir="ltr">${esc(x.e)}</bdi><span class="us">${on?'<span class="herechip" style="margin:0">אתה כאן</span>':`${unitStars(u)}/${unitMax(u)} ★`}</span></a>`};
 return `<section class="band"><h1>המפה</h1><p class="mut">שבעה קווים, מאפס ועד במה. כל תחנה היא משהו שרוצים להגיד, והדקדוק מגיע בתור הכלי שחסר לך. היחידה שתפתח תחכה לך בבית.</p>
 ${P.place?'':'<a href="#place" class="btn" style="margin-bottom:12px">מבחן אבחון: איפה אני על המפה?</a>'}
 <div class="map">${window.WORLDS.map(W=>{const ready=W.units.filter(u=>(u.u&&UM[u.u])||u.href).length;const M=W.m&&MIS[W.m];const wu=UNITS.filter(u=>u.world===W.n);return `<details class="world ${W.n===here?'here':''}" data-w="${W.n}"${W.n===here?' open':''}><summary class="fold">${horizonHTML(W.n)}<span class="wnum">${W.n}</span><span class="wt"><h2>${esc(W.t)}</h2><span class="small"><bdi class="en" dir="ltr">${esc(W.lv)}</bdi>, ${W.units.length} יחידות, ${wu.reduce((a,u)=>a+unitStars(u),0)}/${wu.reduce((a,u)=>a+unitMax(u),0)} ★</span>${pw===W.n?`<span class="herechip rec">המלצת האבחון</span>`:''}</span></summary>
 <div class="wbody"><p style="margin:0 0 6px">${esc(W.story)}</p><p class="small mut" style="margin:0"><b>בסוף העולם תדע:</b> ${esc(W.can)}</p>
 <div class="units">${W.units.map(u=>u.u&&UM[u.u]?uLink(u):u.href?`<a class="unit ready" href="${esc(u.href)}"><b>${esc(u.t)}</b><bdi class="en small" dir="ltr">${esc(u.e)}</bdi></a>`:`<div class="unit off"><b>${esc(u.t)}</b><bdi class="en small" dir="ltr">${esc(u.e)}</bdi><span class="us">בבנייה</span></div>`).join('')}
 ${M?`<a class="unit boss" href="#mission-${M.id}"><b>משימת בוס: ${esc(W.boss)}</b><span class="us">${missionOf(M.id).done?'✓':''}</span></a>`:`<div class="unit boss off"><b>משימת בוס: ${esc(W.boss)}</b><span class="us">בבנייה</span></div>`}</div></div></details>`}).join('')}</div></section>`}
