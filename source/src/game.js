/* ---------- game: XP, levels, daily quests, weekly challenge, streak freezes, achievements ----------
   XP comes only from mastery: a right answer, a sentence said aloud, a new star, a finished quest or mission.
   Time on screen earns nothing. */
const XP={lesson:40,check:100,answer:10,spoken:5,star:50,quest:30,allQuests:50,week:200,mission:100,indep:150};
/* tickets for milestones outside the rounds */
const TIXO={level:10,quest:5,allQuests:10,week:40,ach:10,rung:20,mine:3,place:20};
const lvlNeed=L=>50*L*(L+1);
function levelOf(xp){let L=1;while(xp>=lvlNeed(L))L++;return L}
function levelInfo(){const L=levelOf(P.xp),lo=L>1?lvlNeed(L-1):0,hi=lvlNeed(L);return {L,cur:P.xp-lo,need:hi-lo,pct:Math.max(0,Math.min(100,Math.round(100*(P.xp-lo)/(hi-lo))))}}
function addXP(n){if(!n)return;const before=levelOf(P.xp);P.xp=(P.xp||0)+n;const after=levelOf(P.xp);if(after>before){addTix(TIXO.level);celebrate({k:'level',t:'עלית לרמה '+after,d:'וקיבלת '+TIXO.level+' כרטיסים לחנות.',x:TIXO.level})}}
function starSnap(){const o={};T.forEach(t=>o[t.id]=stars(t.id));o.v3=stars('v3');return o}
/* how much a tool was practised (recognise, build, say, say fast, without hints) stays behind the scenes: it chooses what to
   practise, and every step up is worth points. What the learner sees is one thing: lessons, the test, and the memory. */
function starDiff(before){const after=starSnap();for(const id in after){const d=after[id]-(before[id]||0);if(d>0)addXP(XP.star*d)}}

/* ---------- days and weeks ---------- */
function weekKey(d){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());const day=(x.getDay()+6)%7;x.setDate(x.getDate()-day+3);const y=x.getFullYear();const first=new Date(y,0,4);const w=1+Math.round(((x-first)/864e5-3+((first.getDay()+6)%7))/7);return y+'-W'+String(w).padStart(2,'0')}
function seeded(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return ()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return (h>>>0)/4294967296}}
const ty=(...k)=>d=>k.reduce((a,x)=>a+(d.types[x]||0),0),se=(...k)=>d=>k.reduce((a,x)=>a+(d.sess[x]||0),0);
/* t = what to do, n = how many, v = how many were done today, go = the button that opens it */
const QUESTS={
 lesson:{t:'סיים שיעור אחד',n:1,v:se('lesson','check'),go:()=>nextUp().attr},
 talk:{t:'סיים סבב ״לדבר״',n:1,v:se('talk'),go:()=>'data-act="talk"'},
 pick:{t:'בחר נכון מבנה ל־4 משפטים',n:4,v:ty('pick'),go:()=>modeAttr('pick','איזה מבנה?')},
 correct15:{t:'ענה נכון על 15 שאלות',n:15,v:d=>d.correct,go:()=>nextUp().attr},
 correct25:{t:'ענה נכון על 25 שאלות',n:25,v:d=>d.correct,go:()=>nextUp().attr},
 spoken5:{t:'אמור 5 משפטים בקול',n:5,v:d=>d.spoken,go:()=>'data-act="talk"'},
 spoken10:{t:'אמור 10 משפטים בקול',n:10,v:d=>d.spoken,go:()=>'data-act="talk"'},
 speak3:{t:'אמור נכון 3 משפטים באנגלית',n:3,v:ty('speak','say','flow'),go:()=>'data-act="talk"'},
 trap5:{t:'ענה נכון על 5 שאלות ״איך אומרים את זה״',n:5,v:ty('trap','best'),go:()=>modeAttr('mixed','אימון מעורב')},
 tiles4:{t:'בנה נכון 4 משפטים',n:4,v:ty('tiles','htiles','wag'),go:()=>modeAttr('tiles','בונה משפטים')},
 mixed:{t:'סיים אימון מעורב',n:1,v:se('mixed'),go:()=>modeAttr('mixed','אימון מעורב')},
 shadow:{t:'סיים סבב ״הקשב וחזור״',n:1,v:se('shadow'),go:()=>modeAttr('shadow','הקשב וחזור')},
 weak:{t:'סיים אימון נקודות חולשה',n:1,v:se('weak'),go:()=>modeAttr('weak','נקודות חולשה')},
 review:{t:'סיים את כל החזרה של היום',n:1,v:d=>d.clear?1:0,go:()=>modeAttr('review','חזרה')},
 mine:{t:'בנה משפט אחד ב״המשפט שלי״',n:1,v:d=>d.mine,go:()=>'data-act="go" data-h="mine"'},
 trans:{t:'סיים סבב במכונת ההמרה',n:1,v:se('trans'),go:()=>modeAttr('trans','מכונת ההמרה')},
 sixty:{t:'דבר 60 שניות על נושא',n:1,v:se('sixty'),go:()=>'data-act="sixty"'},
 story:{t:'סיים פרק ב״מזוודה הכחולה״',n:1,v:se('story'),go:()=>'data-act="go" data-h="story"'},
 flow:{t:'סיים נסיעה ברכבת המהירה',n:1,v:se('flow'),go:()=>'data-act="flow"'},
 race:{t:'שחק ב״מרוץ הזוגות״',n:1,v:se('race'),go:()=>'data-act="race"'},
 bridge:{t:'שחק ב״גשר״',n:1,v:se('bridge'),go:()=>'data-act="bridge"'},
 trip:{t:'סיים מסע של משפט',n:1,v:se('trip'),go:()=>'data-act="trip"'},
 chat:{t:'נהל שיחה אחת עם Sam',n:1,v:se('chat'),go:()=>'data-act="go" data-h="chat"'},
 listen:{t:'הקשב לשיחה וענה',n:1,v:se('listen'),go:()=>'data-act="go" data-h="listen-'+nextTalk()+'"'}
};
function pickQuests(day){const r=seeded('fq'+day);const pick=a=>a[Math.floor(r()*a.length)];
 const c=['lesson','lesson','lesson','talk','talk','pick','mixed','shadow','trap5','tiles4','trans','listen','listen','flow','flow','trip','race','race','bridge','bridge','chat','chat'];if(dueKeys().length)c.push('review','review');if(Object.keys(P.err).some(k=>!k.startsWith('type_')&&P.err[k]>0))c.push('weak');if(AIKEY)c.push('mine');
 return [pick(['correct15','correct15','correct25']),pick(['spoken5','spoken10','speak3']),pick(c)]}
function blankDaily(d){return {d,correct:0,spoken:0,mine:0,sess:{},types:{},q:pickQuests(d),done:{},all:0,clear:0}}
function rollDay(){const t=today();if(!P.daily||P.daily.d!==t)P.daily=blankDaily(t);else if(P.daily.q.some(q=>!QUESTS[q]))P.daily.q=P.daily.q.filter(q=>QUESTS[q]);
 const w=weekKey(new Date());if(!P.week||P.week.w!==w)P.week={w,spoken:0,days:[],done:0};
 applyFreeze()}
/* A freeze keeps the streak over a missed day. One is earned for every 7 days in a row (at most 2 kept). */
function applyFreeze(){if(P.fzd===today())return;P.fzd=today();const n=dayNum(today());const S=new Set(P.days.concat(P.frozen||[]).map(dayNum));if(S.has(n-1)||!S.size)return;
 let m=-Infinity;S.forEach(x=>{if(x<n&&x>m)m=x});const gap=n-1-m;if(gap>0&&gap<=(P.freeze||0)&&m>-Infinity){for(let i=1;i<=gap;i++)P.frozen.push(dayStr(m+i));P.freeze-=gap;celebrate({k:'freeze',t:gap>1?gap+' הקפאות שמרו על הרצף':'הקפאה שמרה על הרצף',d:'פספסת '+(gap>1?gap+' ימים':'יום')+', והרצף שלך ממשיך.'})}}
function dayStr(n){const d=new Date(n*864e5);return d.getUTCFullYear()+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+String(d.getUTCDate()).padStart(2,'0')}
function streakTick(){const s=streak();if(s>(P.best||0))P.best=s;if(s>=7&&Math.floor(s/7)>Math.floor((P.fz7||0)/7)){P.fz7=s;if((P.freeze||0)<2){P.freeze=(P.freeze||0)+1;celebrate({k:'freeze',t:'הרווחת הקפאה',d:'7 ימים ברצף. אם תפספס יום, ההקפאה תשמור על הרצף.'})}}}

/* ---------- hooks, called from the rest of the app ---------- */
function gameAnswer(it,ok,before){rollDay();P.week.days.includes(today())||P.week.days.push(today());
 if(ok){P.daily.correct++;P.daily.types[it.type]=(P.daily.types[it.type]||0)+1;addXP(XP.answer)}
 streakTick();starDiff(before);questCheck();achCheck()}
function addSpoken(){rollDay();markDay();P.spoken++;P.daily.spoken++;P.week.spoken++;weekNow().s++;P.week.days.includes(today())||P.week.days.push(today());addXP(XP.spoken);streakTick();questCheck();achCheck();save()}
function gameSession(s){rollDay();P.stat.sessions++;const m=s.mode;P.daily.sess[m]=(P.daily.sess[m]||0)+1;
 if(m==='review'&&!dueKeys().length){P.daily.clear=1;P.stat.reviewClear++}
 questCheck();achCheck();save()}
/* an activity outside the practice sessions (60 seconds, listening, the ladder…) counts toward today's quests */
function gameAct(kind){rollDay();P.daily.sess[kind]=(P.daily.sess[kind]||0)+1;questCheck();achCheck();save()}
function gameMine(){rollDay();P.daily.mine++;questCheck();achCheck();save()}
function questCheck(){const d=P.daily;if(!d)return;for(const q of d.q){const Q=QUESTS[q];if(Q&&!d.done[q]&&Q.v(d)>=Q.n){d.done[q]=Date.now();addXP(XP.quest);addTix(TIXO.quest);celebrate({k:'quest',t:'משימה הושלמה: '+Q.t,d:'+'+TIXO.quest+' כרטיסים',x:TIXO.quest})}}
 if(!d.all&&d.q.every(q=>d.done[q])){d.all=1;P.stat.allQuests++;addXP(XP.allQuests);addTix(TIXO.allQuests);celebrate({k:'quest',t:'כל המשימות של היום הושלמו!',d:'בונוס: +'+TIXO.allQuests+' כרטיסים',x:TIXO.allQuests})}
 const w=P.week;if(w&&!w.done&&w.spoken>=WEEK.spoken&&w.days.length>=WEEK.days){w.done=1;addXP(XP.week);addTix(TIXO.week);celebrate({k:'quest',t:'האתגר השבועי הושלם!',d:'+'+TIXO.week+' כרטיסים',x:TIXO.week})}}
const WEEK={spoken:30,days:4};

/* ---------- achievements: real milestones only ---------- */
const ACH=[
 {id:'first',t:'צעד ראשון',d:'סיימת סבב אימון ראשון',ok:()=>P.stat.sessions>=1,ic:'step'},
 {id:'place',t:'יודע איפה אני',d:'סיימת את מבחן האבחון',ok:()=>!!P.place,ic:'map'},
 {id:'scene',t:'ניסיון ראשון',d:'ניהלת שיחה אמיתית ראשונה',ok:()=>!!P.scene.first||Object.keys(P.scenes).some(k=>P.scenes[k].first),ic:'chat'},
 {id:'les1',t:'התחנה הראשונה',d:'סיימת שיעור ראשון',ok:()=>Object.keys(P.les).some(k=>P.les[k].d),ic:'step'},
 {id:'chk1',t:'עבר את המבחן',d:'עברת מבחן תחנה של כלי אחד',ok:()=>Object.keys(P.mem).length>=1,ic:'check'},
 {id:'chk10',t:'עשר תחנות',d:'עברת מבחן תחנה של 10 כלים',ok:()=>Object.keys(P.mem).length>=10,ic:'map'},
 {id:'mem2',t:'זה נשאר',d:'זכרת כלי גם אחרי שבוע',ok:()=>Object.keys(P.mem).some(k=>P.mem[k].b>=3),ic:'flame'},
 {id:'mem4',t:'שליטה אמיתית',d:'זכרת כלי גם אחרי יותר משבועיים',ok:()=>Object.keys(P.mem).some(k=>P.mem[k].b>=4),ic:'trophy'},
 {id:'v10',t:'הקול שלי',d:'10 משפטים בקול',ok:()=>P.spoken>=10,ic:'mic'},
 {id:'v100',t:'מאה משפטים',d:'100 משפטים בקול',ok:()=>P.spoken>=100,ic:'mic'},
 {id:'v500',t:'דובר',d:'500 משפטים בקול',ok:()=>P.spoken>=500,ic:'mic'},
 {id:'c100',t:'מאה תשובות נכונות',d:'100 תשובות נכונות',ok:()=>P.correct>=100,ic:'check'},
 {id:'c1000',t:'אלף תשובות נכונות',d:'1,000 תשובות נכונות',ok:()=>P.correct>=1000,ic:'check'},
 {id:'s3',t:'שלושה ימים ברצף',d:'התאמנת 3 ימים ברצף',ok:()=>(P.best||0)>=3,ic:'flame'},
 {id:'s7',t:'שבוע ברצף',d:'התאמנת 7 ימים ברצף',ok:()=>(P.best||0)>=7,ic:'flame'},
 {id:'s30',t:'חודש ברצף',d:'התאמנת 30 ימים ברצף',ok:()=>(P.best||0)>=30,ic:'flame'},
 {id:'star3',t:'כלי שלם',d:'ארבעת השיעורים והמבחן של כלי אחד',ok:()=>T.some(t=>passed(t.id)&&lesCount(t.id)===4),ic:'star'},
 {id:'indep',t:'בלי רמזים',d:'עמדת באתגר ״בלי רמזים״ של כלי אחד',ok:()=>T.some(t=>P.tools[t.id].indep),ic:'star'},
 {id:'all15',t:'שולט ביחידה',d:'כל הכלים של יחידה אחת נשארו בזיכרון אחרי שבוע',ok:()=>UNITS.some(u=>u.tools.every(t=>P.mem[t.id]&&P.mem[t.id].b>=3)),ic:'trophy'},
 {id:'boss',t:'משימת בוס',d:'סיימת משימת בוס',ok:()=>P.mission.done>=1||Object.keys(P.missions).some(k=>P.missions[k].done>=1),ic:'trophy'},
 {id:'ask30',t:'שואל בביטחון',d:'30 תשובות נכונות בכלי השאלות והשלילה',ok:()=>['beq','psn','doq','whq'].reduce((a,id)=>{const x=P.tools[id]||{};return a+(x.rec||0)+(x.build||0)+(x.say||0)+(x.fast||0)},0)>=30,ic:'chat'},
 {id:'units3',t:'שלוש יחידות',d:'חותמות של 3 יחידות בדרכון',ok:()=>UNITS.filter(stamped).length>=3,ic:'map'},
 {id:'speed18',t:'ברק',d:'15 תשובות נכונות ברצף',ok:()=>(P.stat.comboBest||0)>=15,ic:'bolt'},
 {id:'mine5',t:'המשפטים שלי',d:'5 משפטים שבנית ב״המשפט שלי״',ok:()=>MINE.filter(m=>m.en).length>=5,ic:'chat'},
 {id:'clear',t:'שולחן נקי',d:'סיימת את כל החזרה של יום אחד',ok:()=>(P.stat.reviewClear||0)>=1,ic:'check'},
 {id:'q3',t:'יום מלא',d:'כל שלוש המשימות של יום אחד',ok:()=>(P.stat.allQuests||0)>=1,ic:'target'},
 {id:'ep1',t:'המזוודה הלא נכונה',d:'סיימת את הפרק הראשון בסיפור',ok:()=>Object.keys(P.nd).some(k=>k[0]==='y'&&k[1]===':'),ic:'map'},
 {id:'ep12',t:'עמוק בתוך הסיפור',d:'12 פרקים של ״המזוודה הכחולה״',ok:()=>Object.keys(P.nd).filter(k=>k.startsWith('y:')).length>=12,ic:'map'},
 {id:'epall',t:'הסיפור השלם',d:'כל הפרקים של ״המזוודה הכחולה״',ok:()=>EPIS().every(u=>P.nd['y:'+u.id]),ic:'trophy'},
 {id:'kmh200',t:'רכבת מהירה',d:'200 קמ״ש ברכבת המהירה',ok:()=>(P.stat.flowBest||0)>=200,ic:'bolt'},
 {id:'fast5',t:'יוצא מעצמו',d:'5 כלים שיוצאים לך מהר, בקול',ok:()=>T.filter(t=>((P.tools[t.id]||{}).fast||0)>=8).length>=5,ic:'bolt'},
 {id:'race20',t:'מהיר עם מילים',d:'20 זוגות במרוץ הזוגות',ok:()=>(P.stat.raceBest||0)>=20,ic:'bolt'},
 {id:'bridge12',t:'בונה גשרים',d:'כל 12 המשפטים בגשר',ok:()=>(P.stat.bridgeBest||0)>=12,ic:'trophy'},
 {id:'stamp5',t:'דרכון מלא',d:'חותמות של 5 יחידות',ok:()=>UNITS.filter(stamped).length>=5,ic:'map'},
 {id:'sixty',t:'דקה שלמה',d:'דיברת 60 שניות על נושא',ok:()=>(P.flu||[]).length>=1,ic:'mic'},
 {id:'sixty10',t:'עשר דקות',d:'עשר פעמים 60 שניות',ok:()=>(P.flu||[]).length>=10,ic:'mic'},
 {id:'rec1',t:'ההקלטה הראשונה',d:'ההקלטה החודשית הראשונה שלך',ok:()=>(P.recs||[]).length>=1,ic:'mic'},
 {id:'debate1',t:'מתווכח',d:'סיימת דיבייט',ok:()=>(P.deb||0)>=1,ic:'chat'},
 {id:'ladder3',t:'שלוש מדרגות',d:'3 שלבים בסולם הביטחון',ok:()=>Object.keys(P.ladder||{}).length>=3,ic:'step'},
 {id:'ladder12',t:'בראש הסולם',d:'כל 12 השלבים בסולם הביטחון',ok:()=>Object.keys(P.ladder||{}).length>=12,ic:'trophy'},
 {id:'shop1',t:'מלתחה חדשה',d:'קנית לטרולי פריט ראשון',ok:()=>bought()>=1,ic:'star'},
 {id:'shop10',t:'ארון מלא',d:'קנית לטרולי 10 פריטים',ok:()=>bought()>=10,ic:'star'},
 {id:'gift10',t:'אוסף מתנות',d:'פתחת 10 מתנות במסלול',ok:()=>Object.keys(P.nd).filter(k=>k.startsWith('c:')).length>=10,ic:'trophy'}];
const bought=()=>Object.keys(P.own).filter(k=>PRICE[k]&&k!=='h:cap').length;
function achCheck(silent){for(const a of ACH){if(!P.ach[a.id]&&a.ok()){P.ach[a.id]=Date.now();if(!silent){addTix(TIXO.ach);celebrate({k:'ach',t:'הישג חדש: '+a.t,d:a.d+'. +'+TIXO.ach+' כרטיסים',x:TIXO.ach})}}}}
const ACH_IC={step:'<path d="M5 19h4v-4h4v-4h4V7h3"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',check:'<path d="M5 12l5 5 9-10"/>',flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 1-2 0-5 0-7z"/>',star:'<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6v4H9z"/>',bolt:'<path d="M13 3 4 14h7l-1 7 9-11h-7z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',snow:'<path d="M12 2v20M4 7l16 10M20 7 4 17M9 4l3 3 3-3M9 20l3-3 3 3"/>'};
const achIcon=k=>SV+(ACH_IC[k]||ACH_IC.star)+'</svg>';

/* ---------- celebrations: one at a time, never blocking ---------- */
let CEL=[],CELON=false;
function celebrate(o){CEL.push(o);if(CEL.length>6)CEL.splice(1,CEL.length-6);if(!CELON)nextCel()}
/* nothing covers a round or an activity: what was earned waits for its end */
const celHold=()=>(ARC&&ARC.hold)||typeof location==='object'&&(location.hash==='#session'?!!S&&!S._fin:BUSYRX.test(location.hash||''));
function nextCel(){if(celHold()){CELON=false;return}const o=CEL.shift();if(!o){CELON=false;return}CELON=true;const d=document.createElement('div');d.className='cel cel-'+o.k;d.setAttribute('role','status');
 const ic=o.k==='level'?'trophy':o.k==='freeze'?'snow':o.k==='quest'?'target':o.k==='flup'?'bolt':'trophy';
 d.innerHTML=`<span class="celt">${trolley(o.k==='level'||o.k==='ach'?'star':'joy',{cls:'hop'})}</span><span class="celx"><b>${esc(o.t)}</b>${o.d?`<br><span class="small">${esc(o.d)}</span>`:''}</span><span class="celic">${achIcon(ic)}</span>`;
 document.body.appendChild(d);sfx('coin');d._t=setTimeout(()=>{d.remove();nextCel()},o.k==='level'?4200:3200)}

const celFlush=()=>{if(CEL.length&&!CELON)nextCel()};

/* ---------- views ---------- */
/* the level, the points to the next one, the streak and its freezes, in one strip */
function playerHTML(){const li=levelInfo(),st=streak();
 return `<div class="player"><div class="lv"><b class="big">${li.L}</b>רמה</div><div class="pb"><div class="bar" role="img" aria-label="${li.pct}% לרמה הבאה"><i style="width:${li.pct}%"></i></div><div class="small mut" style="margin-top:4px">עוד ${li.need-li.cur} נקודות לרמה ${li.L+1}</div>
 <div class="pm"><span><span class="ico flame">${achIcon('flame')}</span> <b>${st}</b> ${st===1?'יום ברצף':'ימים ברצף'}${Math.max(P.best||0,st)>st?` (שיא: ${P.best})`:''}</span><span><span class="ico snow">${achIcon('snow')}</span> <b>${P.freeze||0}</b> ${(P.freeze||0)===1?'הקפאה':'הקפאות'}</span></div></div></div>`}
const weekHTML=()=>{const w=P.week;return `<div class="week"><div class="row"><b>האתגר השבועי${w.done?' ✓':''}</b><span class="tixs">${tixIcon()}${TIXO.week}</span></div>
 <div class="row small mut" style="margin-top:6px"><span>משפטים בקול</span><span>${Math.min(w.spoken,WEEK.spoken)}/${WEEK.spoken}</span></div><div class="bar"><i style="width:${Math.round(100*Math.min(w.spoken,WEEK.spoken)/WEEK.spoken)}%"></i></div>
 <div class="row small mut" style="margin-top:8px"><span>ימי אימון</span><span>${Math.min(w.days.length,WEEK.days)}/${WEEK.days}</span></div><div class="bar"><i style="width:${Math.round(100*Math.min(w.days.length,WEEK.days)/WEEK.days)}%"></i></div></div>`};
/* today's quests: every one is a button that opens what it asks for */
const questsLeft=()=>{rollDay();const d=P.daily;return d.q.filter(q=>QUESTS[q]&&!d.done[q]).length};
function questsHTML(){rollDay();const d=P.daily;
 return `<div class="card qcard"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><h2 style="margin:0">המשימות של היום</h2>${d.all?'<span class="mk remember">הושלמו</span>':`<span class="mut small">שלוש ביחד: עוד ${TIXO.allQuests}</span>`}</div>${d.q.map(q=>{const Q=QUESTS[q];if(!Q)return '';const v=Math.min(Q.n,Q.v(d)),done=!!d.done[q];return `<button class="quest ${done?'done':''}" ${done?'disabled':Q.go()}><span class="tick">${achIcon('check')}</span><span class="qt">${esc(Q.t)}</span>${done?'<span></span>':`<span class="tixs">${tixIcon()}${TIXO.quest}</span>`}<span class="bar"><i style="width:${Math.round(100*(done?1:v/Q.n))}%${done?';background:var(--teal)':''}"></i></span></button>`}).join('')}
 <details class="moreb"><summary>האתגר השבועי: ${P.week.done?'הושלם':Math.min(P.week.spoken,WEEK.spoken)+' מתוך '+WEEK.spoken+' משפטים בקול'}</summary>${weekHTML()}</details></div>`}
function achHTML(){const n=ACH.filter(a=>P.ach[a.id]).length;
 return `<div><p class="mut">${n} מתוך ${ACH.length}. כל הישג מביא ${TIXO.ach} כרטיסים.</p><div class="achs">${ACH.map(a=>{const got=P.ach[a.id];return `<div class="ach ${got?'got':''}"><span class="celic">${achIcon(a.ic)}</span><b>${esc(a.t)}</b><span class="small">${esc(a.d)}</span></div>`}).join('')}</div></div>`}
