/* ---------- the fluency engine: one ladder for every structure, and a coach for every day ----------
   The goal of the app is to build and say any sentence, without thinking about the rule. So every structure climbs the same
   four steps, and everything in the app moves it:
     מבין (understands it when it appears) → בונה (builds a sentence with it, in writing) → אומר (says it aloud) →
     זורם (it comes out fast and right, without thinking).
   The evidence is what the app already counts for every tool (P.tools: rec, build, say, fast), the memory of its test
   (P.mem), the last answers (P.rt), and the learner's own sentences (MINE). A conversation with Sam, a sentence of the GPS
   and the X-ray add to the same counters (flBump). A step up anywhere is celebrated at the end of that activity.
   The coach (P.daily.coach) writes the day: a warm-up when one waits, the next lesson of the path, a round that pushes two
   or three structures exactly one step up (build, say, or the fast train), and a real talk about the learner's life.
   The abilities (content_coach.js) turn the ladder into what the learner can already say: "to tell what I did". */
const FLN=['חדש','מבין','בונה','אומר','זורם'];
const FLD=['עוד לא נפגשתם','מבין אותו כשהוא מופיע','בונה איתו משפט בכתב','אומר אותו בקול','יוצא לך מהר ונכון, בלי לחשוב'];
const flName=id=>TM[id]?String(TM[id].name).replace(/\*\*/g,''):id;
const flOwn=id=>MINE.filter(m=>m&&m.tool===id&&m.en).length;
/* the step of a structure, 0 to 4 */
function flLv(id){const t=P.tools[id]||{},rec=t.rec||0,b=t.build||0,s=t.say||0,f=t.fast||0;
 if(!(passed(id)||lesCount(id)>=2||rec>=4||b>=2||s>=2))return 0;
 if(!(b>=5||s>=5||flOwn(id)>=1))return 1;
 if(s<5)return 2;
 return f>=5&&rtOf(id)>=.7?4:3}
/* a structure that waits for its memory check, or went badly lately, needs a refresh */
const flFade=id=>{const m=P.mem[id];return !!(m&&m.d<=dayNum(today()))||shaky(id)};
const flReach=id=>!!TU[id]&&uIdx(TU[id])<=reach();
/* every structure of the path so far, with its step */
function flAll(){return T.map(t=>t.id).filter(id=>TU[id]&&(flReach(id)||flLv(id)>0)).map(id=>({id,lv:flLv(id),fade:flFade(id)}))}
/* one number for the whole picture: the steps climbed, out of all the steps of the structures met */
function flScore(){const A=flAll().filter(x=>x.lv>0);if(!A.length)return 0;return Math.round(100*A.reduce((a,x)=>a+x.lv,0)/(4*A.length))}
/* a step up: kept for the coach, and celebrated at the end of the activity it happened in */
function flWatch(id,l0){const lv=flLv(id);if(lv<=l0||lv<2)return;const d=P.daily;if(!d)return;d.flup=arr(d.flup).concat([[id,lv]]).slice(-30);
 if(typeof celHold==='function'&&celHold())celebrate({k:'flup',t:`${flName(id)}: ${FLN[lv]}`,d:FLD[lv]})}
/* evidence from outside the rounds: a conversation, an own sentence, the X-ray */
function flBump(id,k){if(!TM[id])return;const l0=flLv(id),t=P.tools[id]=P.tools[id]||{};t[k]=(t[k]||0)+1;flWatch(id,l0);save()}

/* ---------- the coach of the day ---------- */
const coachDay=()=>{rollDay();const d=P.daily;if(!d.coach||typeof d.coach!=='object')d.coach={};return d.coach};
/* the structures to push today: met, not yet flowing, and the ones that need it most first */
function coachTargets(n=2,pool){const seed=dayNum(today()),cu=curUnit(),w=cu.world;
 const ids=(pool||T.map(t=>t.id)).filter(id=>TM[id]&&id!=='v3'&&(pool||flReach(id))&&flLv(id)>=1&&flLv(id)<4);
 const sc=id=>{const lv=flLv(id),u=UM[TU[id]];let s=[0,3,4,2.5,0][lv];if(flFade(id))s+=3;if(shaky(id))s+=2;if(u&&u.world===w)s+=1.5;if(cu.tools.some(t=>t.id===id))s+=2;if(arr(P.daily.flup).some(x=>x[0]===id))s-=2;return s+((seed*31+id.length*7+id.charCodeAt(0))%10)/10};
 return ids.sort((a,b)=>sc(b)-sc(a)).slice(0,n)}
/* the Sam topic that asks the most about these structures */
function coachTopic(ids){const C=window.CHATS||[];let best=null,bs=-1;C.forEach(c=>{const s=c.q.filter(q=>ids.includes(q.t)).length*3+chatQs(c).q.length-(chatQs(c).hard?6:0)-((chatP().done||{})[c.id]||0);if(s>bs){bs=s;best=c}});return best?best.id:'meet'}
/* the steps of today. They are fixed when the day starts, so that "done" means the same thing all day */
function coachSteps(){const c=coachDay();
 if(!c.made){c.made=1;c.warm=!!warmWait()&&!planOf().warm?1:0;const u=curUnit(),N=nodesOf(u),i=curIdx(N),x=i>=0?N[i]:null;
  if(x&&(x.k==='lesson'||x.k==='check')&&x.tool)c.learn=[x.tool,x.n];c.tg=coachTargets(c.learn?2:3);c.topic=coachTopic(c.tg);save()}
 const st=[];
 if(c.warm)st.push({k:'warm',ic:'repeat',t:'חימום',s:'מה שחוזר אליך היום · 2 דקות',done:!!planOf().warm,attr:'data-act="warm"'});
 if(c.learn&&TM[c.learn[0]]){const [tl,n]=c.learn;st.push({k:'learn',ic:'book',t:flName(tl),s:'חדש: '+LES[n][0]+' · 3 דקות',done:n===4?passed(tl):lesDone(tl,n)||passed(tl),attr:`data-act="lesson" data-tool="${tl}" data-n="${n}"`})}
 const tg=arr(c.tg).filter(id=>TM[id]);
 if(tg.length)st.push({k:'climb',ic:'bolt',t:'לקדם שלב',s:tg.map(id=>`${flName(id).split(':')[0]} → ${FLN[Math.min(4,flLv(id)+1)]}`).join(' · '),done:!!c.climb,attr:'data-act="coach"'});
 const tp=(window.CHATS||[]).find(x=>x.id===c.topic);if(tp)st.push({k:'talk',ic:'duo',t:'לדבר על החיים שלך',s:'שיחה עם Sam: '+tp.t,done:!!c.talk,attr:`data-act="chgo" data-k="${tp.id}"`});
 return st}
const coachMark=k=>{const c=coachDay();if(!c[k]){c[k]=1;save()}};
/* the round that pushes the targets one step: to build, to say, or (for a structure that is said already) the fast train */
const CLW=[null,{tiles:3,htiles:2,wag:2,gap:2,trap:2,pick:1,choose:1},{speak:4,trans:3,chain:1,tiles:1,pick:1},{speak:3,trans:3,pick:2,chain:1}];
function coachItems(ids){const keys=[],items=[];
 const add=(id,n,W)=>{const k0=keys.length;fill(keys,k0+n,W,{[id]:1});keys.slice(k0).forEach(k=>{const it=mk(k);if(!it)return;if(it.type==='trans')it.t=id;items.push(it)})};
 ids.forEach(id=>add(id,ids.length>2?4:5,CLW[Math.max(1,Math.min(3,flLv(id)))]));
 if(items.length<5)ids.forEach(id=>add(id,3,{speak:2,trans:2,tiles:2,gap:1,trap:1}));
 {const fk=ids.map(id=>fxKeys(id,1)[0]).find(Boolean);const fi=fk&&mk(fk);if(fi)items.push(fi)}
 return spread(items)}
function coachClimb(ids,title){const c=coachDay(),own=!ids;ids=(ids||arr(c.tg)).filter(id=>TM[id]);if(!ids.length){toast('אחרי השיעור הראשון יהיה למאמן מה לקדם.');return}
 /* the first target already said aloud: the fast train makes it flow */
 if(own&&flLv(ids[0])===3){startGuided('flow',ids[0]);if(S){S.coach=1;S.title='לזרום: '+flName(ids[0])}return}
 const items=coachItems(ids);if(items.length<3){toast('אין כרגע מספיק תרגילים לכלים האלה.');return}
 S={mode:'coach',tool:null,title:title||'לקדם שלב',items,i:0,ok:0,done:0,log:[],re:new Set(),wrong:[],mem:{},voc:{},combo:0,best:0,t0:Date.now(),x0:P.xp,coach:own?1:0,ids};
 items.forEach(it=>RECENT.push(it.key));while(RECENT.length>45)RECENT.shift();if(location.hash==='#session')renderSession();else location.hash='#session'}

/* ---------- on the home screen ---------- */
function coachCard(){if(!learnedTools().length)return '';const st=coachSteps();if(!st.length)return '';const nx=st.find(x=>!x.done),dn=st.filter(x=>x.done).length,up=arr(P.daily.flup).length,sc=flScore();
 return `<div class="card coachc"><div class="coh"><span><span class="kicker">המאמן שלך</span><h2>${nx?'האימון של היום':'האימון של היום הושלם!'}</h2></span><a class="cosc" href="#fluency" aria-label="מדד השטף ${sc}%, למפה"><b>${sc}%</b><small>שטף</small></a></div>
 <ol class="costeps">${st.map(x=>`<li class="${x.done?'done':x===nx?'now':''}"><span class="coi">${uIcon(x.done?'check':x.ic)}</span><span class="cot"><b>${esc(x.t)}</b><small class="mut">${esc(x.s)}</small></span>${x.done?'':`<button class="${x===nx?'btn2':'ghost'} cogo" ${x.attr}>התחל</button>`}</li>`).join('')}</ol>
 <p class="small mut cof">${up?`היום עלית ${up===1?'שלב אחד':up+' שלבים'}. `:''}${dn}/${st.length} · <a href="#fluency">מה אני כבר יכול להגיד</a></p></div>`}

/* ---------- the map: what I can already say ---------- */
let FLO='';
function flAbil(a){const ids=a.tools.filter(id=>TM[id]),L=ids.map(id=>({id,lv:flLv(id),fade:flFade(id),reach:flReach(id)})),met=L.filter(x=>x.lv>0||x.reach);
 const lv=met.length?met.reduce((s,x)=>s+x.lv,0)/met.length:0,own=MINE.filter(m=>m&&ids.includes(m.tool)&&m.en);return {ids,L,met,lv,own,open:met.length>0}}
const flDots=lv=>`<span class="fld" aria-label="${FLN[lv]}">${[1,2,3,4].map(i=>`<i class="${i<=lv?'on':''}"></i>`).join('')}</span>`;
function vFluency(){const A=window.ABIL||[],all=flAll(),cnt=[1,2,3,4].map(l=>all.filter(x=>x.lv===l).length),sc=flScore(),R=A.map(a=>[a,flAbil(a)]),open=R.filter(([,r])=>r.open),later=R.filter(([,r])=>!r.open);
 const card=([a,r])=>{const on=FLO===a.id,lvi=Math.round(r.lv);return `<div class="card flab${on?' on':''}"><button class="flah" data-act="flab" data-k="${a.id}" aria-expanded="${on}"><span class="flat"><b>${esc(a.t)}</b><span class="ltr small mut">${esc(a.e)}</span></span><span class="flalv">${flDots(lvi)}<small>${FLN[lvi]}</small></span></button>
  <div class="flbar" aria-hidden="true"><i style="width:${Math.round(100*r.lv/4)}%"></i></div>
  ${on?`<div class="flx">${r.L.map(x=>`<a class="flr" href="#tool-${x.id}"><span style="flex:1"><b>${fmt(TM[x.id].name)}</b><br><span class="small mut">${x.lv?FLD[x.lv]:x.reach?'עוד לא התחלת':'בהמשך הדרך'}${x.fade?' · צריך רענון':''}</span></span>${flDots(x.lv)}</a>`).join('')}
   ${r.own.length?`<h3>המשפטים שלך</h3>${r.own.slice(0,5).map(m=>`<div class="row flown">${playBtn(m.en)}<div class="ltr" style="flex:1">${esc(m.en)}</div></div>`).join('')}`:`<p class="small mut">עוד אין לך כאן משפט משלך. משפט אמיתי על החיים שלך הוא הדרך הכי טובה לזכור מבנה.</p>`}
   <div class="grid2"><button class="btn2" data-act="flclimb" data-k="${a.id}"${r.met.some(x=>x.lv>=1&&x.lv<4)?'':' disabled'}>לקדם את היכולת</button><button class="btn2" data-act="chgo" data-k="${coachTopic(r.ids)}">לדבר על זה עם Sam</button></div></div>`:''}</div>`};
 return `<section class="band flu"><div class="kicker"><a href="#progress">אני</a></div><h1>מה אני כבר יכול להגיד</h1>${hostHTML('כל מבנה עולה בארבעה שלבים, עד שהוא יוצא לך לבד. כל מה שאתה עושה באפליקציה מקדם אותו: שיעור, תרגול, משחק, שיחה עם Sam, משפט משלך.',{mood:sc>=50?'star':'happy'})}
 <div class="card flsum"><div class="flbig"><b>${sc}%</b><span>מדד השטף<br><small class="mut">השלבים שעלית, מתוך כל השלבים של המבנים שפגשת</small></span></div>
 <div class="fl4">${[1,2,3,4].map(l=>`<div><b>${cnt[l-1]}</b><span>${FLN[l]}</span><small class="mut">${esc(FLD[l])}</small></div>`).join('')}</div></div>
 <h2 class="ph">היכולות שלך</h2>${open.length?open.map(card).join(''):'<p class="mut">אחרי השיעור הראשון יופיעו כאן היכולות שלך.</p>'}
 ${later.length?`<h2 class="ph">בהמשך הדרך</h2><div class="fllater">${later.map(([a])=>`<span class="cht nowd">${esc(a.t)}</span>`).join('')}</div>`:''}</section>`}
function coachAct(a,el){switch(a){
 case 'coach':coachClimb();break;
 case 'coachopen':modal(`<div class="coach insheet">${coachCard()}</div>`);break;
 case 'flab':FLO=FLO===el.dataset.k?'':el.dataset.k;render();break;
 case 'flclimb':{const A=(window.ABIL||[]).find(x=>x.id===el.dataset.k);if(A){const ids=coachTargets(3,A.tools.filter(id=>TM[id]&&flLv(id)>=1));coachClimb(ids,'לקדם: '+A.t)}break}}}
/* on the home screen: one line above the main button, and the whole day in a sheet */
function coachStrip(){if(!learnedTools().length)return '';const st=coachSteps();if(!st.length)return '';const nx=st.find(x=>!x.done),dn=st.filter(x=>x.done).length;
 return `<button class="costrip" data-act="coachopen" aria-haspopup="dialog"><span class="coi">${uIcon('bolt')}</span><span class="cost"><b>האימון של היום ${dn}/${st.length}</b><small>${nx?'הבא: '+esc(nx.t):'הושלם. כל הכבוד!'}</small></span><span class="cosc"><b>${flScore()}%</b><small>שטף</small></span></button>`}
