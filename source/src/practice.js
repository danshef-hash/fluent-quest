/* ---------- items & sessions ---------- */
const MCQ={meaning:'meaning',choose:'choose',trap:'traps'};
const mcqKey=(ty,uid,i)=>uid===LEGACY?ty+':'+i:ty+':'+uid+':'+i;
function mk(key){const p=String(key).split(':'),ty=p[0];
 if(MCQ[ty]){const uid=p.length===2?LEGACY:p[1],i=+(p.length===2?p[1]:p[2]);const u=UM[uid],x=u&&u[MCQ[ty]][i];return x?{type:ty,key,t:x.t,src:x}:null}
 const a=p[1],b=p[2];
 if((ty==='tiles'||ty==='speak'||ty==='shadow')&&TM[a]&&TM[a].examples[+b])return {type:ty,key,t:a,src:TM[a].examples[+b]};
 if(ty==='v3'&&V3.verbs[+a])return {type:ty,key,t:'v3',src:V3.verbs[+a]};
 if(ty==='mine'){const m=MINE.find(x=>x.id===a);if(m&&m.en)return {type:'speak',key,t:TM[m.tool]?m.tool:'other',src:{e:m.en,h:m.he,a:arr(m.alts),c:''}}}
 return mkX(key)}
/* tool: null (every unit), one tool id, or a Set of tool ids. */
function pool(type,tool){const k=[];const ok=id=>!tool||(typeof tool==='string'?id===tool:tool.has(id));
 if(['time','chunk','dict','trans','real','word'].includes(type))return poolX(type,ok);
 if(['pick','wag','chain'].includes(type))return poolL(type,ok);
 if(MCQ[type])UNITS.forEach(u=>u[MCQ[type]].forEach((m,i)=>{if(ok(m.t))k.push(mcqKey(type,u.id,i))}));
 if(type==='tiles'||type==='speak'||type==='shadow')T.forEach(t=>{if(!ok(t.id))return;t.examples.forEach((e,i)=>{if(e.x)return;const n=words(e.e).length;if(type==='tiles'&&(n<3||n>11||/[.?!]\s+\S/.test(e.e)))return;k.push(type+':'+t.id+':'+i)})});
 if(type==='v3')V3.verbs.forEach((v,i)=>k.push('v3:'+i));
 return k}
const RECENT=[];
const pick=(a,n)=>shuffle(a.slice()).slice(0,n);
function wpick(W){const ks=Object.keys(W).filter(k=>W[k]>0);const tot=ks.reduce((a,k)=>a+W[k],0);let r=Math.random()*tot;for(const k of ks){r-=W[k];if(r<=0)return k}return ks[0]}
function spread(items){const out=[],rest=items.slice();while(rest.length){let i=rest.findIndex(x=>!out.length||x.type!==out[out.length-1].type);if(i<0)i=0;out.push(rest.splice(i,1)[0])}return out}
function build(mode,tool){let keys=[];let act=activeTools();
 /* mixed practice brings only what was already met: a tool that was not opened yet waits for its first lesson */
 {const met=Object.keys(act).filter(id=>exposed(id)||P.read[id]);if(met.length)act=Object.fromEntries(met.map(id=>[id,act[id]]))}
 const AS=new Set(Object.keys(act));
 /* the forms drill (v3) joins only when the unit that teaches it is in play */
 const v3on=tool?tool==='ever':[...AS].some(id=>{const u=unitOf(id);return u&&u.forms});
 if(mode==='review'){keys=shuffle(dueKeys()).slice(0,15)}
 else if(mode==='speed'){keys=pick([...pool('meaning',tool||AS),...pool('choose',tool||AS),...(v3on?pick(pool('v3'),12):[])],20)}
 else if(mode==='v3'){keys=pick(pool('v3'),15)}
 else if(mode==='indep'){keys=pick(pool('speak',tool||AS),5)}
 else if(mode==='shadow'){keys=pick(pool('shadow',tool||AS),8)}
 else if(XMODE[mode]){const [ty,n]=XMODE[mode];keys=pick(pool(ty,tool||AS),n);
  /* not enough in the current unit (a unit without that game): take from the units up to the next world */
  if(keys.length<n&&!tool){const lim=curUnit().world+1;const more=pool(ty,null).filter(k=>{const it=mk(k);if(!it)return false;const u=unitOf(it.t);return !keys.includes(k)&&(!u||u.world<=lim)});keys=keys.concat(pick(more,n-keys.length))}}
 else if(mode==='weak'){/* the weak spots: their mistakes from the review first, then new items, weighted toward the weakest tool and toward producing (fix, build, say) */
  const wk=weakTools().ids,WS=new Set(wk);keys=pick(dueKeys().filter(k=>{const it=mk(k);return it&&WS.has(it.t)}),4);
  const tw={};wk.forEach((id,i)=>tw[id]=wk.length-i+1);
  fill(keys,12,{meaning:1,choose:2,trap:3,tiles:2,speak:3,trans:1,pick:2,wag:2,chain:1},tw)}
 else{const n=mode==='quick'?6:15;if(!tool)keys=pick(dueKeys(),mode==='quick'?2:4);
  const acc=accuracy();const W=acc>=.85?{meaning:1,choose:2,tiles:2,trap:3,speak:4,v3:1}:(acc<=.6&&P.answers>=10)?{meaning:3,choose:3,tiles:3,trap:2,speak:1,v3:2}:{meaning:2,choose:3,tiles:3,trap:3,speak:3,v3:1};
  Object.assign(W,{time:1,chunk:1,dict:HAS_TTS?1:0,trans:2,real:tool?0:1,pick:2,wag:acc<=.6?3:1,chain:1});
  if(!v3on)W.v3=0;
  fill(keys,n,W,tool?{[tool]:1}:act)}
 let items=keys.map(mk).filter(Boolean);
 if(mode==='shadow')items.forEach(it=>it.type='shadow');
 if(tool)items.forEach(it=>{if(it.type==='trans')it.t=tool});
 return ['review','mixed','quick','tool','weak'].includes(mode)?spread(items):items}
/* adds n-keys.length new keys: an item type by the weights W, a tool by the weights tw, avoiding the last sessions' items when it can */
function fill(keys,n,W,tw){const used=new Set(keys);let g=0;
 while(keys.length<n&&g++<600){const ty=wpick(W);const tl=wpick(tw);const pl=pool(ty,ty==='v3'?null:tl).filter(k=>!used.has(k)&&(g>300||!RECENT.includes(k)));if(!pl.length)continue;const k=pl[Math.floor(Math.random()*pl.length)];used.add(k);keys.push(k)}
 return keys}
/* the lab's game modes: mode → [item type, items in a round] */
const XMODE={timeline:['time',12],chunks:['chunk',12],dict:['dict',8],trans:['trans',10],real:['real',10],words:['word',15],pick:['pick',10],wag:['wag',8],chain:['chain',3],tiles:['tiles',8]};
let S=null;
function startSession(mode,tool,title){const items=build(mode,tool);if(!items.length){toast(mode==='review'?'אין כרגע פריטים לחזרה. מה שתטעה בו יחזור לכאן מחר.':'אין פריטים זמינים כרגע.');return}
 S={mode,tool,title:title||'אימון',items,i:0,ok:0,done:0,log:[],re:new Set(),wrong:[]};items.forEach(it=>RECENT.push(it.key));while(RECENT.length>45)RECENT.shift();
 if(location.hash==='#session')renderSession();else location.hash='#session'}
let TIMER=null;
function clearTimer(){if(TIMER){clearInterval(TIMER);TIMER=null}if(S&&S._auto){clearTimeout(S._auto);S._auto=null}}
function renderSession(){clearTimer();if(!S){location.hash='#practice';return}
 if(S.i>=S.items.length){summary();return}
 const it=S.items[S.i];MICUSED=false;keepSession();
 const pct=Math.round(100*S.i/S.items.length);
 let body='';
 if(['meaning','choose','trap','v3','time','chunk','real','word','pick'].includes(it.type))body=mcqHTML(it);else if(STEPH[it.type])body=STEPH[it.type](it);else if(it.type==='dict')body=dictHTML(it);else if(it.type==='trans')body=transHTML(it);else if(it.type==='tiles')body=tilesHTML(it);else if(it.type==='speak')body=speakHTML(it);else if(it.type==='shadow')body=shadowHTML(it);
 const label={meaning:'מה זה אומר?',choose:'השלמה',trap:'מלכודת עברית',v3:'הצורה השלישית',tiles:'בונה משפטים',speak:'אמור את זה',shadow:'הקשב וחזור',time:'ציר הזמן',chunk:'צייד הגושים',dict:'הכתבה',trans:'מכונת ההמרה',real:'מה הוא באמת התכוון',word:'מילים',idea:'הרעיון',see:'לשמוע ולחזור',card:'הסבר קצר',pair:'מה ההבדל?',bridge:'מעברית לאנגלית',me:'עליך',wag:'קרון אחר קרון',say:'אמור את זה',chain:'שרשרת',pick:'איזה מבנה?'}[it.type];
 view.innerHTML=`<section class="band" style="padding-top:8px"><div class="shead"><button class="x" data-act="quit" aria-label="סיום האימון">${uIcon('close')}</button><div class="srail" role="img" aria-label="${S.i+1} מתוך ${S.items.length}"><i style="width:${pct}%"></i><span style="position:absolute;bottom:0;inset-inline-start:${Math.max(9,Math.min(88,pct))}%;width:0;height:22px">${LOCO}</span></div><span class="scount">${S.i+1}/${S.items.length}</span></div>
 ${S.mode==='speed'?'<div style="margin-top:8px" class="bar"><i id="tm" class="timer" style="width:100%"></i></div>':''}
 <div class="slabel"><b>${esc(label)}</b><span class="mut small">${it.t&&TM[it.t]&&it.type!=='time'?fmt(TM[it.t].name):fmt(S.title)}${it._re?' (חוזר אחרי טעות)':it._m?' (בדיקת זיכרון)':''}</span></div>
 <div class="sess">${body}</div></section>`;
 topBar();if(it.type==='tiles')drawTiles(it);if(it.type==='wag')drawWag(it);if(it.type==='chain')drawChain(it,false);
 window.scrollTo(0,0);
 if(S.mode==='speed'&&['meaning','choose','trap','v3'].includes(it.type)){const t0=Date.now(),D=10000;TIMER=setInterval(()=>{const left=Math.max(0,D-(Date.now()-t0));const el=$('#tm');if(el)el.style.width=(100*left/D)+'%';if(left<=0){clearTimer();timeUp(it)}},100)}}
function mcqHTML(it){const s=it.src;let q='',opts=[],ans='';const X=mcqX(it);if(X){q=X.q;opts=X.opts;ans=X.ans}
 if(it.type==='meaning'){q=`<div class="row">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${esc(s.e)}</div></div><p class="mut" style="margin-top:10px">מה המשפט הזה אומר?</p>`;opts=s.o;ans=s.o[0]}
 if(it.type==='choose'){q=`<p class="mut">השלם את המשפט:</p><div class="q ltr">${esc(s.s).replace('___','<span style="color:var(--sky)">_____</span>')}</div>`;opts=s.o;ans=s.o[0]}
 if(it.type==='trap'){q=`<p class="mut">רצית להגיד:</p><div class="q">${esc(s.h)}</div><p class="mut">ומה שיצא:</p><div class="q ltr" style="color:var(--red)">${esc(s.w)}</div><p class="mut">איזה תיקון נכון?</p>`;opts=s.o;ans=s.o[0]}
 if(it.type==='v3'){q=`<p class="mut">איזו צורה באה אחרי have? (${esc(s.h)})</p><div class="q ltr">I've <span style="color:var(--sky)">_____</span> &nbsp;<span class="mut">(${esc(s.b)})</span></div>`;opts=v3opts(s);ans=s.pp}
 it._ans=ans;it._done=false;
 return q+`<div class="opts" id="opts">${shuffle(opts.slice()).map(o=>{const v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return `<button data-act="opt" data-v="${esc(v)}" class="${X?(X.ltr?'ltr':''):it.type==='meaning'?'':'ltr'}">${esc(l)}</button>`}).join('')}</div><div id="fb"></div>`}
function finish(it,ok){rec(it,ok,{speed:S.mode==='speed'});guidedAnswer(it,ok);S.done++;S.log.push(ok?1:0);if(ok)S.ok++;else{S.wrong.push(it.key);if(!['speed','indep','check'].includes(S.mode)&&!S.re.has(it.key)){S.re.add(it.key);const c=mk(it.key);if(c){c._re=true;if(it.type==='shadow')c.type='shadow';S.items.splice(Math.min(S.items.length,S.i+4),0,c)}}}}
function answerMCQ(btn){const it=S.items[S.i];if(it._done)return;it._done=true;clearTimer();const ok=btn.dataset.v===it._ans;if(S.mode==='lesson'&&!ok&&!it._try){/* in a lesson the first mistake gets a hint and another try; it still comes back later */it._try=1;it._done=false;btn.disabled=true;btn.classList.add('no');$('#fb').innerHTML=`<div class="whyno"><p style="margin:0 0 4px"><b>לא זה. עוד ניסיון אחד.</b></p>${it.type==='pick'?'<p style="margin:0">שאל את עצמך: יש כאן פעולה, או תיאור ומקום? זה קבוע, קורה עכשיו או כבר קרה?</p>':((TM[it.t]||{}).hint||HINT_OTHER).slice(0,2).map(x=>`<p style="margin:4px 0 0">${fmt(x)}</p>`).join('')}</div>`;return}
 document.querySelectorAll('#opts button').forEach(b=>{b.disabled=true;if(b.dataset.v===it._ans)b.classList.add('ok');else if(b===btn)b.classList.add('no')});
 finish(it,ok&&!it._try);$('#fb').innerHTML=fbHTML(it,ok);if(S.mode==='speed'&&ok)S._auto=setTimeout(next,1200)}
function timeUp(it){if(it._done)return;it._done=true;document.querySelectorAll('#opts button').forEach(b=>{b.disabled=true;if(b.dataset.v===it._ans)b.classList.add('ok')});finish(it,false);$('#fb').innerHTML='<p style="color:var(--coral);margin-top:10px">נגמר הזמן.</p>'+fbHTML(it,false)}
const nextBtn='<div class="nextbar"><button class="btn wide" data-act="next">הבא</button></div>';
const STEPH={idea:it=>ideaHTML(it),see:it=>seeHTML(it),card:it=>cardHTML(it),pair:it=>pairHTML2(it),bridge:it=>bridgeHTML(it),me:it=>meHTML(it),wag:it=>wagHTML(it),say:it=>sayHTML(it),chain:it=>chainHTML(it)};
function fbHTML(it,ok){const s=it.src;let b='';if(['time','chunk','real','word','pick'].includes(it.type))b=fbX(it);
 if(it.type==='meaning')b=`<p>${fmt(s.y)}</p><div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1">${esc(s.e)}</div></div>${foldBd(s.e,ok)}`;
 if(it.type==='choose'){const full=s.o[0]==='(בלי מילה)'?s.s.replace(/___ ?/,''):s.s.replace('___',s.o[0]);b=`<div class="row">${playBtn(full)}<div class="ltr" style="flex:1;font-size:18px">${esc(full)}</div></div><p style="margin-top:8px">${fmt(s.y)}</p>${foldBd(full,ok)}`}
 if(it.type==='trap')b=`<p class="mut small">המשפט הנכון:</p><div class="row">${playBtn(s.o[0])}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(s.o[0])}</div></div><h3 style="margin-top:12px">למה</h3><p>${fmt(s.y)}</p>${foldBd(s.o[0],ok)}<button class="btn2 wide" data-act="spoke1">אמרתי את המשפט הנכון בקול</button>`;
 if(it.type==='v3'){const f=V3.families.find(x=>x.id===s.f)||{};const p0=s.p;b=`<div class="row">${playBtn(s.b+', '+p0.replace(' / ',', ')+', '+s.pp)}<div class="ltr" style="flex:1;font-size:18px">${esc(s.b)} · ${esc(p0)} · <b style="color:var(--sky)">${esc(s.pp)}</b></div></div><p style="margin-top:8px"><b>${esc(f.t||'')}</b>: ${fmt(f.d||'')}</p>${s.n?`<p class="mut">${fmt(s.n)}</p>`:''}<p class="mut small">הצורה השלישית באה אחרי have: I've ${esc(s.pp)}…</p>`}
 return `<div class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון!':'לא בדיוק. הנה ההסבר המלא:'}</h3>${b}${nextBtn}</div>`}
function tilesHTML(it){const s=it.src;const tk=tileToks(s.e);const ds=distract(it.t,tk);const bank=shuffle(tk.concat(ds).map((w,i)=>({w,i})));it._bank=bank;it._sel=[];it._ans=tk;it._done=false;
 return `<p class="mut">בנה את המשפט באנגלית מהמילים (יש מילה מיותרת אחת):</p><div class="q">${esc(s.h)}</div><div class="tiles" id="ansrow" aria-label="המשפט שלך"></div><div class="tiles" id="bank" aria-label="המילים"></div><div id="err" class="small" style="color:var(--red)"></div><div class="row"><button class="btn" data-act="tcheck">בדוק</button><button class="ghost" data-act="treset">נקה</button></div><div id="fb"></div>`}
function drawTiles(it){const a=$('#ansrow'),b=$('#bank');if(!a||!b)return;a.innerHTML=it._sel.map(i=>{const t=it._bank.find(x=>x.i===i);return `<button data-act="tile" data-i="${i}">${esc(t.w)}</button>`}).join('');b.innerHTML=it._bank.filter(x=>!it._sel.includes(x.i)).map(x=>`<button data-act="tile" data-i="${x.i}">${esc(x.w)}</button>`).join('')}
function tcheck(){const it=S.items[S.i];if(it._done)return;if(!it._sel.length){$('#err').textContent='בחר מילים קודם.';return}
 const user=it._sel.map(i=>it._bank.find(x=>x.i===i).w).join(' ');const acc=[it.src.e].concat(arr(it.src.a));const ok=acc.some(a=>words(a).join(' ').toLowerCase()===user.toLowerCase());it._done=true;
 document.querySelectorAll('#ansrow button,#bank button').forEach(b=>b.disabled=true);finish(it,ok);
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון!':'הסדר לא מדויק. הנה המשפט וההסבר:'}</h3>${ok?'':diffHTML(user,[it.src.e],true)}<div class="row" style="margin-top:10px">${playBtn(it.src.e)}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(it.src.e)}</div></div>${it.src.n?`<p class="n" style="color:var(--teal);margin-top:6px">${fmt(it.src.n)}</p>`:''}${foldBd(it.src.e,ok)}${ok?'':`<h3 style="margin-top:12px">איך בוחרים את המבנה</h3>${hintHTML(it.t)}`}${nextBtn}</div>`}
function speakHTML(it){const s=it.src,ind=S.mode==='indep'||S.mode==='check'||!!it._m;it._acc=[s.e].concat(arr(s.a));it._done=false;it._said=false;
 return `<p class="mut">אמור את זה באנגלית בקול, ואז כתוב או הכתב:</p><div class="q">${esc(s.h)}</div>${s.c&&CTX[s.c]?`<span class="chip">${esc(CTX[s.c])}</span>`:''}
 ${ind?'<p class="mut small" style="margin-top:8px">'+(S.mode==='check'?'מבחן התחנה':it._m?'בדיקת זיכרון':'מבחן עצמאות')+': בלי רמזים.</p>':`<div class="row" style="margin:10px 0 0"><button class="ghost small" data-act="hint1">רמז: איזה מבנה?</button><button class="ghost small" data-act="hint2">רמז: אותיות ראשונות</button></div><div id="hint" class="small" style="margin:6px 0"></div>`}
 <div class="row" style="align-items:flex-start;margin-top:10px;flex-wrap:nowrap"><textarea id="sp" rows="2" dir="ltr" placeholder="Type or dictate your sentence" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>${micBtn('sp')}</div>
 <p class="mut small" style="margin-top:6px">אין כאן כפתור מיקרופון? אפשר ללחוץ על המיקרופון במקלדת של הטלפון ולדבר.</p>
 <div id="err" class="small" style="color:var(--red)"></div><div class="row"><button class="btn" data-act="scheck">בדוק</button>${ind?'<button class="ghost" data-act="spoke" id="spk">אמרתי בקול</button>':'<button class="btn2" data-act="sprev" id="spk">אמרתי. הראה לי</button>'}</div><div id="fb"></div>`}
function markSpoken(it){if(it&&!it._said){it._said=true;addSpoken()}}
async function scheck(){const it=S.items[S.i];if(it._done)return;const f=$('#sp');const val=(f.value||'').trim();if(!val){$('#err').textContent='כתוב או הכתב משפט קודם.';return}$('#err').textContent='';
 if(MICUSED)markSpoken(it);const ok=it._acc.some(a=>same(a,val));it._done=true;f.disabled=true;finish(it,ok);
 const s=it.src,canSelf=S.mode!=='indep';
 let h=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון!':'כמעט. הנה ההבדלים וההסבר המלא:'}</h3>`;
 if(!ok)h+=diffHTML(val,it._acc);
 h+=`<p class="mut small" style="margin-top:10px">${ok?'ככה זה נשמע בדיבור:':'משפט נכון לדוגמה:'}</p><div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(s.e)}</div></div>`;
 if(arr(s.a).length)h+=`<p class="mut small">גם נכון: <bdi dir="ltr">${arr(s.a).map(esc).join(' / ')}</bdi></p>`;
 if(s.n)h+=`<p style="color:var(--teal)">${fmt(s.n)}</p>`;
 h+=foldBd(s.e,ok);
 if(!ok){h+=`<h3 style="margin-top:12px">איך בוחרים את המבנה</h3>${hintHTML(it.t)}<div id="aibox"><p class="mut small needai">המאמן כותב לך הסבר אישי על המשפט שלך…</p><p class="mut small noai">כשמאמן ה־AI פעיל (מפתח API במסך ההתקדמות וחיבור לאינטרנט), יופיע כאן הסבר אישי מפורט על המשפט שכתבת.</p></div>`;if(canSelf)h+=`<button class="ghost small noai" data-act="selfok" style="margin-top:8px">אני בטוח שגם המשפט שלי נכון (סמן כנכון)</button>`}
 h+=`<button class="btn2 wide" style="margin-top:12px" data-act="spoke1">אמרתי את המשפט הנכון בקול</button>${nextBtn}</div>`;
 $('#fb').innerHTML=h;
 if(!ok&&hasAI()){try{const r=await aiJSON(checkPrompt(s.h,it._acc,val,unitOf(it.t)||curUnit()));if(S&&S.items[S.i]===it){const box=$('#aibox');if(box)box.innerHTML=aiCheckHTML(r);if(r.correct===true&&!it._flipped)flip(it)}}catch(e){const box=$('#aibox');if(box)box.innerHTML=`<p class="mut small">${esc(aiErr(e))}</p>`}}}
function flip(it){it._flipped=true;P.correct++;addXP(XP.answer);if(P.daily){P.daily.correct++;P.daily.types.speak=(P.daily.types.speak||0)+1;questCheck()}if(P.recent.length)P.recent[P.recent.length-1]=1;const tt=P.tools[it.t];if(tt)tt.say++;if(P.err[it.t])P.err[it.t]--;if(P.err['type_'+it.type])P.err['type_'+it.type]--;if(it._prev)P.deck[it.key]=it._prev;else delete P.deck[it.key];S.ok++;S.log[S.log.length-1]=1;const wi=S.wrong.lastIndexOf(it.key);if(wi>=0)S.wrong.splice(wi,1);save();const h=$('#fb h3');if(h)h.textContent='נכון! המשפט שלך נכון.';const fbx=$('#fb .fb');if(fbx){fbx.classList.remove('no');fbx.classList.add('ok')}}
function shadowHTML(it){const s=it.src;return `<p class="mut">הקשב, וחזור בקול מיד אחרי, באותו קצב ובאותה מנגינה. אפשר לחזור כמה פעמים.</p><div class="q">${esc(s.h)}</div>
 <div class="row"><button class="btn" data-say="${esc(s.e)}">השמע</button><button class="btn2" data-act="slow" data-s="${esc(s.e)}">לאט</button></div>
 <div class="q ltr" style="margin-top:14px">${esc(s.e)}</div>${bdHTML(s.e)}<button class="btn wide" style="margin-top:12px" data-act="shdone">חזרתי בקול, הבא</button>`}
function next(){clearTimer();if(!S)return;S.i++;renderSession()}
function summary(){clearTimer();if(GUIDED.has(S.mode)){guidedSummary();return}const pct=S.done?Math.round(100*S.ok/S.done):0;let extra='';if(!S._fin){S._fin=1;gameSession(S)}
 if(S.mode==='indep'){const pass=S.ok>=5&&S.done>=5;if(pass&&P.tools[S.tool]&&!P.tools[S.tool].indep){const sb=starSnap();P.tools[S.tool].indep=1;addXP(XP.indep);starDiff(sb);achCheck();save()}extra=pass?'<div class="card" style="border-color:var(--teal)"><h3>עברת את מבחן העצמאות</h3><p>בנית ואמרת 5 משפטים חדשים בלי רמזים. זה הכוכב החמישי של הכלי הזה.</p></div>':'<div class="card"><h3>עוד לא 5 מתוך 5</h3><p>כדי לקבל את הכוכב החמישי צריך לבנות 5 משפטים חדשים בלי רמזים, כולם נכונים. המשפטים שטעית בהם נכנסו לחזרה המרווחת. תתאמן עוד קצת ונסה שוב.</p></div>'}
 view.innerHTML=`<section class="band"><div class="kicker">${fmt(S.title)}</div><h1>סיכום הסבב</h1><div class="ticket"><div class="tt"><div><b>${S.mode==='shadow'?'משפטים שחזרת עליהם':'תשובות נכונות'}</b><br><span class="small">${S.mode==='shadow'?'סך הכול בקול: '+P.spoken+' משפטים':'דיוק בסבב: '+pct+'%'}</span></div><span class="sc">${S.ok}/${S.done}</span></div>${S.log.length?`<div class="holes" aria-hidden="true">${S.log.map(x=>`<i class="${x?'ok':''}"></i>`).join('')}</div>`:''}</div>${extra}
 ${S.wrong.length?`<div class="card"><h3>יחזרו אליך בחזרה המרווחת</h3><p class="mut">${S.wrong.length} פריטים. הם יופיעו שוב מחר, ואחרי כל תשובה נכונה המרווח יגדל: 3 ימים, שבוע, ויותר.</p></div>`:''}
 ${(()=>{const su=S.tool&&TU[S.tool]?UM[TU[S.tool]]:curUnit();return `<div class="card"><h3>כוכבי שליטה: ${esc(su.title)}</h3>${su.tools.map(t=>`<div class="row" style="justify-content:space-between;padding:4px 0"><span>${fmt(t.name)}</span>${starsHTML(t.id)}</div>`).join('')}${su.forms?`<div class="row" style="justify-content:space-between;padding:4px 0"><span>הצורה השלישית</span>${starsHTML('v3')}</div>`:''}</div>`})()}
 <div class="grid2"><button class="btn" data-act="again">עוד סבב</button><button class="btn2" data-act="go" data-h="home">לבית</button></div></section>`;topBar();window.scrollTo(0,0)}
/* the end of a guided session: what was learned, what stays in memory, and one button to the next stop */
function guidedSummary(){if(!S._fin){S._r=finishGuided();gameSession(S);S._won=CEL.splice(0);S._fin=1}const r=S._r,u=curUnit(),t=S.tool&&TM[S.tool];const pct=S.done?Math.round(100*S.ok/S.done):0;
 const head={lesson:['השיעור הושלם',t?LES[S.n][0]+': '+t.name:''],check:r.pass?['עברת את מבחן התחנה',t.name]:['עוד לא, וזה בסדר',t?t.name:''],warm:['החימום הושלם','מה שחזר היום נשמר חזק יותר'],talk:['סיימת לדבר',P.daily.spoken+' משפטים בקול היום']}[r.k];
 let b='';
 if(r.k==='lesson'){const c=lesCount(S.tool);b=`<div class="card"><h3>${c>=4?'סיימת את ארבעת השיעורים':'שיעור '+c+' מתוך 4'}</h3>${dotsHTML(S.tool)}<p class="mut" style="margin:8px 0 0">${c>=4?'נשאר מבחן התחנה: 8 משפטים חדשים, בלי רמזים.':'השיעור הבא: '+LES[[0,1,2,3].find(i=>!lesDone(S.tool,i))][1]+'.'}</p>${c<4&&pct>=90&&!passed(S.tool)?`<button class="ghost small" style="margin-top:10px" data-act="lesson" data-tool="${S.tool}" data-n="4">ידעת כמעט הכול. לדלג ישר למבחן</button>`:''}</div>`}
 if(r.k==='check')b=r.pass?`<div class="card" style="border-color:var(--teal)"><h3>הכלי עובר לזיכרון</h3><p style="margin:0">${r.again?'עברת גם הפעם.':'מחר הוא יחזור ב״חימום״, בשלוש שאלות. אחר כך אחרי 3 ימים, שבוע, 16 ימים ו־35 ימים. מה שנשאר גם אחרי 16 ימים הוא שליטה.'}</p></div>`:`<div class="card"><h3>צריך ${r.need} מתוך ${S.done}</h3><p style="margin:0">הטעויות נכנסו לחזרה של מחר. כדאי לעבור שוב על השיעור ״להבחין״ או ״לדבר״, ואז לנסות שוב. המשפטים במבחן מתחלפים בכל פעם.</p></div>`;
 if(r.k==='warm'&&r.mem.length)b=`<div class="card"><h3>בדיקות זיכרון</h3>${r.mem.map(m=>`<div class="memr"><span class="mk ${m.p?m.info.k:'miss'}">${m.p?m.info.t:'מתרעננים'}</span><span style="flex:1"><b>${fmt(TM[m.id].name)}</b><br><span class="mut small">${m.p?m.info.d:'יחזור מחר, עד שיישב'}</span></span></div>`).join('')}</div>`;
 /* what was earned is listed here, quietly, and not on top of the lesson */
 const won=arr(S._won);const more=r.k==='lesson'?nextLesson(UM[TU[S.tool]]):null;
 const nx=todayStops(u).find(x=>!x.done);const again=r.k==='check'&&!r.pass;
 const btn=again?`<button class="btn wide" data-act="lesson" data-tool="${S.tool}" data-n="2">לחזור על ״להבחין״</button><button class="btn2 wide" style="margin-top:8px" data-act="lesson" data-tool="${S.tool}" data-n="4">לנסות את המבחן שוב</button>`
  :nx?`<button class="btn cta" data-act="${nx.st&&nx.st.k!=='lesson'?'go':'stop'}" data-k="${nx.k}" data-h="${nx.st?nx.st.h||'':''}"><span><small>${nx.k==='learn'?(nx.st.s||''):'התחנה הבאה להיום · '+nx.m+' דקות'}</small><b>${fmt(nx.t)}</b></span>${uIcon('go')}</button>`
  :`<button class="btn wide" data-act="go" data-h="home">סיימת להיום. לבית</button>${(()=>{const s=nextStop(u);return s&&s.k==='lesson'?`<button class="btn2 wide" style="margin-top:8px" data-act="lesson" data-tool="${s.tool}" data-n="${s.n}">יש לי עוד כוח. לשיעור הבא</button>`:''})()}`;
 view.innerHTML=`<section class="band"><div class="kicker">${fmt(head[1])}</div><h1>${head[0]}</h1><div class="ticket"><div class="tt"><div><b>תשובות נכונות</b><br><span class="small">דיוק בסבב: ${pct}%</span></div><span class="sc">${S.ok}/${S.done}</span></div>${S.log.length?`<div class="holes" aria-hidden="true">${S.log.map(x=>`<i class="${x?'ok':''}"></i>`).join('')}</div>`:''}</div>${b}
 ${S.wrong.length&&r.k!=='check'?`<p class="mut small">${new Set(S.wrong).size===1?'פריט אחד שטעית בו יחזור':new Set(S.wrong).size+' פריטים שטעית בהם יחזרו'} מחר בחימום.</p>`:''}
 ${btn}${more&&nx&&nx.k!=='learn'?`<button class="btn2 wide" style="margin-top:8px" data-act="lesson" data-tool="${more.tool}" data-n="${more.n}">להמשיך ישר ל${more.n===4?'מבחן התחנה':'שיעור הבא'}</button>`:''}${nx||again?'<button class="ghost wide" style="margin-top:8px" data-act="go" data-h="home">לבית</button>':''}
 ${won.length?`<div class="won"><h3>הרווחת</h3>${won.map(o=>`<div class="memr"><span class="wi">${achIcon(o.k==='star'?'star':o.k==='freeze'?'snow':o.k==='quest'?'target':'trophy')}</span><span style="flex:1"><b>${esc(o.t)}</b>${o.d&&o.k!=='level'?`<br><span class="mut small">${esc(o.d)}</span>`:''}</span></div>`).join('')}</div>`:''}</section>`;topBar();window.scrollTo(0,0)}
