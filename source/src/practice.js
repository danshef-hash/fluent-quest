/* ---------- items & sessions ---------- */
const MCQ={meaning:'meaning',choose:'choose',trap:'traps'};
const mcqKey=(ty,uid,i)=>uid===LEGACY?ty+':'+i:ty+':'+uid+':'+i;
function mk(key){const p=String(key).split(':'),ty=p[0];
 if(MCQ[ty]){const uid=p.length===2?LEGACY:p[1],i=+(p.length===2?p[1]:p[2]);const u=UM[uid],x=u&&u[MCQ[ty]][i];return x?{type:ty,key,t:x.t,src:x}:null}
 const a=p[1],b=p[2];
 if((ty==='tiles'||ty==='speak'||ty==='shadow')&&TM[a]&&TM[a].examples[+b])return {type:ty,key,t:a,src:TM[a].examples[+b]};
 if(ty==='v3'&&V3.verbs[+a])return {type:ty,key,t:'v3',src:V3.verbs[+a]};
 if(ty==='fixit')return fxMk(p,key);
 if(ty==='mine'){const m=MINE.find(x=>x.id===a);if(m&&m.en)return {type:'speak',key,t:TM[m.tool]?m.tool:'other',src:{e:m.en,h:m.he,a:arr(m.alts),c:''}}}
 const z=mkS(p,key);return z!==undefined?z:mkX(key)}
/* tool: null (every unit), one tool id, or a Set of tool ids. */
function pool(type,tool){const k=[];const ok=id=>!tool||(typeof tool==='string'?id===tool:tool.has(id));
 if(['time','chunk','dict','trans','real','word'].includes(type))return poolX(type,ok);
 if(['pick','wag','chain'].includes(type)||QT.has(type))return poolL(type,ok);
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
 {const met=Object.keys(act).filter(id=>exposed(id)||P.read[id]&&toolOpen(id));/* reading the explanation of a tool ahead does not bring it in */if(met.length)act=Object.fromEntries(met.map(id=>[id,act[id]]))}
 const AS=new Set(Object.keys(act));
 /* the forms drill (v3) joins only when the unit that teaches it is in play */
 const v3on=tool?tool==='ever':[...AS].some(id=>{const u=unitOf(id);return u&&u.forms});
 if(mode==='review'){keys=[...shuffle(dueKeys()).slice(0,12),...vocDue().slice(0,8).map(wordQ)]}
 else if(mode==='voc'){const L=pick(Object.keys(P.voc).filter(w=>VOC[w]),12);keys=[...new Set([...vocDue().slice(0,12),...L])].slice(0,12).map(wordQ)}
 else if(mode==='v3'){keys=pick(pool('v3'),15)}
 else if(mode==='indep'){keys=pick(pool('speak',tool||AS),5)}
 else if(mode==='shadow'){keys=pick(pool('shadow',tool||AS),8)}
 else if(XMODE[mode]){const [ty,n]=XMODE[mode];keys=pick(pool(ty,tool||AS),n);
  /* not enough in the current unit (a unit without that game): take from the units up to the next world */
  if(keys.length<n&&!tool){const lim=curUnit().world+1;const more=pool(ty,null).filter(k=>{const it=mk(k);if(!it)return false;const u=unitOf(it.t);return !keys.includes(k)&&(!u||u.world<=lim)});keys=keys.concat(pick(more,n-keys.length))}}
 else if(mode==='weak'){/* the weak spots: their mistakes from the review first, then new items, weighted toward the weakest tool and toward producing (fix, build, say) */
  const wk=weakTools().ids,WS=new Set(wk);keys=pick(dueKeys().filter(k=>{const it=mk(k);return it&&WS.has(it.t)}),4);
  const tw={};wk.forEach((id,i)=>tw[id]=wk.length-i+1);
  fill(keys,12,{gap:2,best:2,choose:1,trap:3,tiles:2,speak:2,pick:2,wag:1,chain:1},tw)}
 else{const n=15;if(!tool)keys=pick(dueKeys(),4);
  const acc=accuracy();const W=acc>=.85?{meaning:1,choose:1,tiles:2,trap:3,speak:4,v3:1,best:2,htiles:2}:(acc<=.6&&P.answers>=10)?{meaning:2,choose:2,tiles:2,trap:1,speak:1,v3:2,gap:4,best:2,match:2}:{meaning:1,choose:2,tiles:3,trap:3,speak:2,v3:1,gap:2,best:2,hear:1,match:1};
  Object.assign(W,{time:1,chunk:1,dict:HAS_TTS?1:0,trans:2,real:tool?0:1,pick:2,wag:acc<=.6?3:1,chain:1});
  if(!v3on)W.v3=0;
  fill(keys,n,W,tool?{[tool]:1}:act)}
 let items=keys.map(mk).filter(Boolean);
 if(mode==='shadow')items.forEach(it=>it.type='shadow');
 if(tool)items.forEach(it=>{if(it.type==='trans')it.t=tool});
 return ['review','mixed','tool','weak','voc'].includes(mode)?spread(items):items}
/* adds n-keys.length new keys: an item type by the weights W, a tool by the weights tw, avoiding the last sessions' items when it can */
function fill(keys,n,W,tw){const used=new Set(keys);let g=0;
 while(keys.length<n&&g++<600){const ty=wpick(W);const tl=wpick(tw);const pl=pool(ty,ty==='v3'?null:tl).filter(k=>!used.has(k)&&(g>300||!RECENT.includes(k)));if(!pl.length)continue;const k=pl[Math.floor(Math.random()*pl.length)];used.add(k);keys.push(k)}
 return keys}
/* the lab's game modes: mode → [item type, items in a round] */
const XMODE={timeline:['time',12],chunks:['chunk',12],dict:['dict',8],trans:['trans',10],real:['real',10],words:['word',15],pick:['pick',10],wag:['wag',8],chain:['chain',3],tiles:['tiles',8],hear:['hear',10]};
let S=null;
function startSession(mode,tool,title){const items=build(mode,tool);if(!items.length){toast(mode==='review'?'אין כרגע פריטים לחזרה. מה שתטעה בו יחזור לכאן מחר.':'אין פריטים זמינים כרגע.');return}
 S={mode,tool,title:title||'אימון',items,i:0,ok:0,done:0,log:[],re:new Set(),wrong:[],mem:{},voc:{},combo:0,best:0,t0:Date.now(),x0:P.xp};items.forEach(it=>RECENT.push(it.key));while(RECENT.length>45)RECENT.shift();
 if(location.hash==='#session')renderSession();else location.hash='#session'}
function clearTimer(){if(S&&S._auto){clearTimeout(S._auto);S._auto=null}}
/* what to do on this screen, in a few words */
const ASK={fixit:'תקן את הטעות',meaning:'מה זה אומר?',choose:'מה חסר?',gap:'מה חסר?',trap:'איך אומרים את זה נכון?',best:'איך אומרים את זה?',v3:'איזו צורה באה אחרי have?',tiles:'בנה את המשפט',htiles:'בנה את מה שאתה שומע',speak:'אמור את זה באנגלית',shadow:'הקשב וחזור בקול',rep:'הקשב וחזור בקול',time:'מתי זה קורה?',chunk:'איך אומרים את זה?',dict:'כתוב את מה שאתה שומע',trans:'שנה את המשפט',real:'למה הוא באמת התכוון?',word:'מה זה אומר?',idea:'הרעיון',see:'הקשב וחזור בקול',card:'הסבר קצר',pair:'מה ההבדל?',bridge:'מעברית לאנגלית',me:'משפט עליך',wag:'בנה את המשפט, חלק אחרי חלק',say:'אמור את זה באנגלית',chain:'שנה את המשפט, בקול',pick:'מה המשפט הזה אומר?',tip:'',hear:'מה שמעת?',match:'חבר זוגות',pq:'איזה משפט מתאים?',vf:'מילה חדשה',vh:'מה זה אומר?',ve:'איך אומרים את זה?',vs:'איזו מילה חסרה?',vm:'חבר זוגות'};
const MCQT=new Set(['meaning','choose','trap','v3','time','chunk','real','word','pick','gap','best','hear','pq','vh','ve','vs']);
function renderSession(){clearTimer();earStop();document.querySelectorAll('.wpop,.cbo').forEach(x=>x.remove());if(!S){location.hash='#practice';return}
 if(S.i>=S.items.length){summary();return}
 const it=S.items[S.i];MICUSED=false;keepSession();view.style.paddingBottom='';
 const pct=Math.round(100*S.i/S.items.length);
 const body=MCQT.has(it.type)?mcqHTML(it):STEPH[it.type]?STEPH[it.type](it):it.type==='dict'?dictHTML(it):it.type==='trans'?transHTML(it):it.type==='tiles'||it.type==='htiles'?tilesHTML(it):it.type==='speak'?speakHTML(it):it.type==='shadow'?shadowHTML(it):'';
 const own=S.mode==='story'&&it.st,tag=own?'':it._re?'עוד ניסיון':it._m?'בדיקת זיכרון':it._old?'ממה שכבר למדת':'';
 view.innerHTML=`<section class="play1"><div class="shead"><button class="x" data-act="quit" aria-label="יציאה">${uIcon('close')}</button><div class="srail" role="img" aria-label="${S.i+1} מתוך ${S.items.length}"><i style="width:${pct}%"></i><span style="position:absolute;bottom:0;inset-inline-start:${Math.max(9,Math.min(88,pct))}%;width:0;height:22px">${LOCO}</span></div><span id="combo" class="combo" aria-label="תשובות נכונות ברצף"></span></div>
 ${!own&&!it.trip&&(tag||ASK[it.type])?`<div class="askh">${tag?`<span class="tagq">${tag}</span>`:''}<h1 class="ask">${ASK[it.type]||''}</h1></div>`:''}
 <div class="sess">${own&&it.x?storyCtx(it)+`<h2 class="sask">${SASK[it.type]}</h2>`:it.trip?tripRail(it):''}${body}</div></section>`;
 topBar();comboChip();if(it.type==='tiles'||it.type==='htiles')drawTiles(it);if(it.type==='wag')drawWag(it);if(it.type==='chain')drawChain(it,false);
 /* the phone cannot read right now: these questions change, but the round is not muted, so the voice can come back */
 if((it.aud||it.type==='hear')&&TTSBAD&&!S.mute&&!it._deaf){it._deaf=true;hearOff();return}
 if(it.aud||it.type==='hear')ttsSoon(it,350,()=>say(it.src.e));
 window.scrollTo(0,0);if(own&&it.type!=='sopen')storyScroll();}
const noHear='<div class="nohear"><button class="link" data-act="voice">לא שומע? בדיקת קול</button><button class="link" data-act="mute">לא יכול לשמוע עכשיו</button></div>';
function mcqHTML(it){const s=it.src;let q='',opts=[],ans='';const X=it.type==='leg'?legQ(it):mcqQ(it)||mcqX(it);if(X){q=X.q;opts=X.opts;ans=X.ans}
 if(it.type==='meaning'){q=`<div class="row" style="flex-wrap:nowrap">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${enW(s.e)}</div></div>`;opts=s.o;ans=s.o[0]}
 if(it.type==='choose'){q=`<div class="q ltr">${esc(s.s).replace(/_+/,`<span class="blank">${'&nbsp;'.repeat(6)}</span>`)}</div>`;opts=s.o;ans=s.o[0]}
 if(it.type==='trap'){q=heQ(s.h);opts=s.o;ans=s.o[0]}
 if(it.type==='v3'){q=`<p class="heb0">${esc(s.h)}</p><div class="q ltr">I've <span class="blank">${'&nbsp;'.repeat(6)}</span> &nbsp;<span class="mut">(${esc(s.b)})</span></div>`;opts=v3opts(s);ans=s.pp}
 it._ans=ans;it._done=false;const L=opts.map(o=>Array.isArray(o)?o:[o,o]);const row=(X?X.row:it.type==='choose'||it.type==='v3')&&L.every(o=>String(o[1]).length<=10);
 const ltr=X?X.ltr:it.type!=='meaning';if(!it._ord)it._ord=shuffle(L.map(o=>o[0]));
 return q+`<div class="opts${row?' orow'+(L.some(o=>String(o[1]).length>7)?' osm':''):''}" id="opts">${it._ord.map(v=>{const l=(L.find(o=>o[0]===v)||[v,v])[1];return `<button data-act="opt" data-v="${esc(v)}" class="${ltr&&!(it.type==='choose'&&HEB.test(l))?'ltr':''}">${esc(l)}</button>`}).join('')}</div>${it.type==='hear'?noHear:''}<div id="fb"></div>`}
function finish(it,ok,o={}){S.combo=ok?(S.combo||0)+1:0;S.best=Math.max(S.best||0,S.combo);P.stat.comboBest=Math.max(P.stat.comboBest||0,S.combo);sfx(ok||o.fixed?'ok':'no',S.combo-1);buzz(ok||o.fixed?15:[40,40,40]);comboChip();fxAnswer(ok);{const quick=it.type==='flow'&&flowMark(it,ok);rec(it,ok,{quick})}guidedAnswer(it,ok);S.done++;S.log.push(ok?1:0);if(ok)S.ok++;else{S.wrong.push(it.key);if(!['indep','check','gate','story','trip','flow'].includes(S.mode)&&!S.re.has(it.key)){S.re.add(it.key);const c=mk(it.key);if(c){c._re=true;if(it.type==='shadow')c.type='shadow';S.items.splice(Math.min(S.items.length,S.i+4),0,c)}}}}
/* a wrong choice with a known reason: say why, and let the learner choose again */
const RETRY=new Set(['gap','best','choose','trap','pick']);
function tryHint(it,v){if(it._why&&it._why[v])return it._why[v];if(it.type==='pick')return 'יש כאן פעולה, או תיאור ומקום? זה קורה תמיד, עכשיו, או שכבר קרה?';return ''}
function answerMCQ(btn){const it=S.items[S.i];if(it._done)return;clearTimer();const v=btn.dataset.v,ok=v===it._ans;
 if(['lesson','story','trip','boost'].includes(S.mode)&&!ok&&!it._try&&RETRY.has(it.type)){it._try=1;btn.disabled=true;btn.classList.add('no');sfx('no');buzz(40);S.combo=0;comboChip();$('#fb').innerHTML=`<div class="whyno" role="status"><b>לא זה. נסה שוב.</b>${tryHint(it,v)?`<p>${fmt(tryHint(it,v))}</p>`:''}</div>`;return}
 it._done=true;it._pick=v;document.querySelectorAll('#opts button').forEach(b=>{b.disabled=true;if(b.dataset.v===it._ans)b.classList.add('ok');else if(b===btn)b.classList.add('no')});
 finish(it,ok&&!it._try);putSheet(fbHTML(it,ok),fbEn(it))}
const nextBtn='<div class="nextbar"><button class="btn wide" data-act="next">המשך</button></div>';
const STEPH={fixit:it=>fxHTML(it),idea:it=>ideaHTML(it),see:it=>seeHTML(it),card:it=>cardHTML(it),pair:it=>pairHTML2(it),bridge:it=>bridgeHTML(it),me:it=>meHTML(it),wag:it=>wagHTML(it),say:it=>sayHTML(it),chain:it=>chainHTML(it),tip:it=>tipHTML(it),vf:it=>vfHTML(it),match:it=>matchHTML(it),vm:it=>matchHTML(it),rep:it=>repHTML(it)};
/* the English sentence that the answer is about */
function fbEn(it){const s=it.src;if(it.type==='choose')return s.o[0]==='(בלי מילה)'?s.s.replace(/___ ?/,''):s.s.replace('___',s.o[0]);if(it.type==='trap')return s.o[0];if(it.type==='vh'||it.type==='ve')return s.w;if(it.type==='vs')return it.ex.e;if(it.type==='v3')return s.b+', '+s.p.replace(' / ',', ')+', '+s.pp;if(it.type==='real'||it.type==='time'||it.type==='word'||it.type==='chunk')return String(s.e).replace(/…/g,'');return s.e||''}
/* why the right answer is right: what the breakdown of the sentence says about the word that was asked */
function whyRight(it){const s=it.src,W=it.w||[],x=it.type==='gap'?W[it.k]:W.find(gramK),B=bd(s.e),L=x?words(x.w).map(lc).filter(y=>y!=='not'):[];const f=B.find(([k])=>{const K=words(k).map(lc);return L.some(y=>K.includes(y))})||B[0];return !f?'':f[1].toLowerCase().startsWith(f[0].toLowerCase())?f[1]:f[0]+': '+f[1]}
/* two sentences side by side, with their Hebrew, and the difference. The explanations say "the first" and "the second" */
const pqRow=(n,x)=>`<li><b>${n}</b> <bdi class="en" dir="ltr">${esc(x[0])}</bdi><br><span class="mut">${esc(x[1])}</span></li>`;
function pqHTML(key){const k=key.split(':'),p=TM[k[1]].pairs[+k[2]];return `<ul class="bd pqs">${pqRow('הראשון:',p.a)}${pqRow('השני:',p.b)}</ul><p class="why1">${fmt(p.w)}</p>`}
/* what was chosen and what was heard. The words are marked only when the two sentences are close */
function hearDiff(a,b){const A=words(a).map(lc),B=words(b).map(lc),near=lcs(A,B).len>=Math.max(A.length,B.length)/2;return near?diffHTML(a,[b],true).replace('מה כתבת','מה בחרת').replace('שהיה חסר אצלך','ששמעת ולא היה בבחירה שלך'):`<p class="mut small">בחרת: <bdi dir="ltr">${esc(a)}</bdi></p>`}
function fbHTML(it,ok,t){const s=it.src,en=fbEn(it),o={t,en};const why=it._why&&it._pick&&it._why[it._pick];
 if(['meaning','choose','trap'].includes(it.type)){o.short=short1(s.y);o.full=rest1(s.y)+bdHTML(en,s.y)}
 else if(it.type==='pick'){o.short=short1(s.y);o.full=pickFb(s)}
 else if(it.type==='gap'||it.type==='best'){o.short=!ok&&why||whyRight(it);o.full=`${s.n?`<p class="note">${fmt(s.n)}</p>`:''}${bdHTML(s.e,o.short)}${ok?'':`<h3>איך בוחרים את המבנה</h3>${hintHTML(it.t)}`}`}
 else if(it.type==='hear'){o.he=s.h;o.full=(ok||!it._pick?'':hearDiff(it._pick,s.e))+bdHTML(s.e)}
 else if(it.type==='pq')o.post=pqHTML(it.key);
 else if(it.type==='leg'){o.short=s.y;o.full=bdHTML(s.e);o.open=true}
 else if(it.type==='vh'||it.type==='ve'){o.he=s.h;o.sum='בתוך משפט';if(it.ex)o.full=`<div class="row" style="flex-wrap:nowrap">${playBtn(it.ex.e)}<div class="ltr" style="flex:1">${enW(it.ex.e)}</div></div><p class="heb0">${esc(it.ex.h)}</p>`}
 else if(it.type==='vs'){o.he=it.ex.h;o.short=s.w+' = '+s.h}
 else if(it.type==='v3'){const f=V3.families.find(x=>x.id===s.f)||{};o.full=`<p><b>${esc(f.t||'')}</b>: ${fmt(f.d||'')}</p>${s.n?`<p class="mut">${fmt(s.n)}</p>`:''}<p class="mut small">הצורה השלישית באה אחרי have: I've ${esc(s.pp)}…</p>`}
 else{o.en='';o.post=fbX(it)}
 return sheet(ok,o)}
function tilesHTML(it){const s=it.src;const tk=tileToks(s.e);const ds=distract(it.t,tk).slice(0,S&&S.mode==='lesson'?(S.n>1?2:1):3);const bank=shuffle(tk.concat(ds).map((w,i)=>({w,i})));it._bank=bank;it._sel=[];it._ans=tk;it._done=false;
 return `${it.aud?bigPlay(s.e):heQ(s.h)}<div class="tiles" id="ansrow" aria-label="המשפט שלך"></div><div class="tiles" id="bank" aria-label="המילים"></div>${it.aud?noHear:''}<div id="err" class="small" style="color:var(--red)"></div><div id="fb"></div>${acts('<button class="btn wide" data-act="tcheck">בדוק</button>')}`}
/* a word that was used leaves its place empty, so nothing jumps under the finger */
function drawTiles(it){const a=$('#ansrow'),b=$('#bank');if(!a||!b)return;a.innerHTML=it._sel.map(i=>{const t=it._bank.find(x=>x.i===i);return `<button data-act="tile" data-i="${i}">${esc(t.w)}</button>`}).join('');b.innerHTML=it._bank.map(x=>it._sel.includes(x.i)?`<span class="tgap">${esc(x.w)}</span>`:`<button data-act="tile" data-i="${x.i}">${esc(x.w)}</button>`).join('')}
function tileTap(it,i,el){const r=el.getBoundingClientRect(),k=it._sel.indexOf(i);if(k>=0)it._sel.splice(k,1);else it._sel.push(i);const e=$('#err');if(e)e.textContent='';drawTiles(it);sfx(k>=0?'tap':'clack');buzz(6);flyFrom(r,document.querySelector(`${k>=0?'#bank':'#ansrow'} [data-i="${i}"]`))}
function tcheck(){const it=S.items[S.i];if(it._done)return;if(!it._sel.length){$('#err').textContent='לחץ על המילים לפי הסדר.';return}
 const user=it._sel.map(i=>it._bank.find(x=>x.i===i).w).join(' ');const eq=a=>words(a).join(' ').toLowerCase()===user.toLowerCase(),std=[it.src.e].concat(arr(it.src.a)).some(eq),ok=std||!it.aud&&wOrders(it.src.e).some(eq);it._done=true;
 document.querySelectorAll('#ansrow button,#bank button').forEach(b=>b.disabled=true);finish(it,ok);
 putSheet(sheet(ok,{en:it.src.e,he:it.aud?it.src.h:'',pre:std?'':ok?alsoLine(user):mineLine(user),full:`${ok?'':diffHTML(user,[it.src.e],true)}${it.src.n?`<p class="note">${fmt(it.src.n)}</p>`:''}${bdHTML(it.src.e)}${ok?'':`<h3>איך בוחרים את המבנה</h3>${hintHTML(it.t)}`}`}),it.src.e)}
/* an answer that is right, and is not the sentence of the exercise */
const alsoLine=s=>`<p class="mut small" style="margin:0 0 4px">גם <bdi dir="ltr">${esc(s)}</bdi> נכון. זה המשפט של התרגיל:</p>`;
const sayRight=(it,v)=>[it.src.e].concat(arr(it.src.a)).some(e=>{const L=[e,...rightWays(e,it.src.h)];return L.some(a=>same(a,v))||L.slice(0,60).some(a=>wOrders(a).some(x=>same(x,v)))});
const mineLine=s=>`<p class="mut small" style="margin:0 0 4px">כתבת: <bdi dir="ltr">${esc(s)}</bdi></p>`;
function speakHTML(it){const s=it.src,ind=S.mode==='indep'||S.mode==='check'||S.mode==='gate'||!!it._m;it._acc=[s.e].concat(arr(s.a));it._done=false;it._said=false;
 return `<div class="q">${esc(s.h)}</div>
 <div class="row" style="align-items:flex-start;margin-top:10px;flex-wrap:nowrap"><textarea id="sp" rows="2" dir="ltr" placeholder="Type or dictate" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>${micBtn('sp')}</div>
 <div id="err" class="small" style="color:var(--red)"></div>${ind?'':'<div class="row"><button class="ghost small" data-act="hint2">רמז</button></div><div id="hint" class="small" style="margin:6px 0"></div>'}<div id="fb"></div>${acts('<button class="btn wide" data-act="scheck">בדוק</button>'+(ind?'':'<button class="ghost wide" data-act="sprev">אמרתי בקול. הראה לי</button>'))}`}
function markSpoken(it){if(it&&!it._said){it._said=true;addSpoken()}}
async function scheck(){const it=S.items[S.i];if(it._done)return;const f=$('#sp');const val=(f.value||'').trim();if(!val){$('#err').textContent='כתוב או הכתב משפט קודם.';return}$('#err').textContent='';
 if(MICUSED)markSpoken(it);const std=it._acc.some(a=>same(a,val)),ok=std||sayRight(it,val);if(!ok&&!it._give&&ckSelf(it,val,'scheck'))return;const self=ok&&!!it._ck2;if(self)ckSelfOk(it);it._done=true;f.disabled=true;finish(it,ok&&!self,{fixed:self});
 const s=it.src,canSelf=S.mode!=='indep';
 const full=`${arr(s.a).length?`<p class="mut small">גם נכון: <bdi dir="ltr">${arr(s.a).map(esc).join(' / ')}</bdi></p>`:''}${s.n?`<p class="note">${fmt(s.n)}</p>`:''}${bdHTML(s.e)}${ok?'':`<h3>איך בוחרים את המבנה</h3>${hintHTML(it.t)}`}`;
 putSheet(sheet(ok,{t:ok?(self?'תיקנת בעצמך!':null):'כמעט. ככה אומרים את זה:',en:s.e,pre:(self?selfAgain(it):'')+(std?'':ok?alsoLine(val):mineLine(val)),full:(ok?'':diffHTML(val,it._acc))+full,post:ok?'':`<div id="aibox"><p class="mut small needai">המאמן כותב לך הסבר אישי על המשפט שלך…</p></div>${hasAI()?'':ckOwn(val)}${canSelf?'<button class="ghost small noai" data-act="selfok" style="margin-top:8px">גם המשפט שלי נכון</button>':''}`}),s.e);
 if(!ok&&hasAI()){try{const r=await aiJSON(checkPrompt(s.h,it._acc,val,unitOf(it.t)||curUnit()));if(S&&S.items[S.i]===it){const box=$('#aibox');if(box)box.innerHTML=aiCheckHTML(r);padSheet();if(r.correct===true&&!it._flipped)flip(it)}}catch(e){const box=$('#aibox');if(box)box.innerHTML=`<p class="mut small">${esc(aiErr(e))}</p>`}}}
function flip(it){it._flipped=true;P.correct++;addXP(XP.answer);if(P.daily){P.daily.correct++;P.daily.types.speak=(P.daily.types.speak||0)+1;questCheck()}if(P.recent.length)P.recent[P.recent.length-1]=1;const tt=P.tools[it.t];if(tt)tt.say++;if(P.err[it.t])P.err[it.t]--;if(P.err['type_'+it.type])P.err['type_'+it.type]--;if(it._prev)P.deck[it.key]=it._prev;else delete P.deck[it.key];S.ok++;S.log[S.log.length-1]=1;const wi=S.wrong.lastIndexOf(it.key);if(wi>=0)S.wrong.splice(wi,1);save();const h=$('#fb h3');if(h)h.innerHTML='<span class="fi">'+ICOK+'</span>המשפט שלך נכון!';const fbx=$('#fb .fb');if(fbx){fbx.classList.remove('no');fbx.classList.add('ok')}}
function shadowHTML(it){return repHTML(it)}
function next(){clearTimer();if(!S)return;ttsStop();S.i++;renderSession()}
function summary(){clearTimer();view.style.paddingBottom='';if(S&&S.coach)coachMark('climb');if(GUIDED.has(S.mode)){guidedSummary();return}const pct=S.done?Math.round(100*S.ok/S.done):0,first=!S._fin,M=S.mode;
 if(first){const good=pct>=80&&S.done>=5,all=S.done>=8&&S.ok===S.done&&M!=='shadow',ind=M==='indep'&&S.ok>=5&&S.done>=5,tl=P.tools[S.tool];let n=(good?5:2)+(all?3:0);
  if(ind){S._ind=1;if(tl&&!tl.indep){tl.indep=1;addXP(XP.indep);n+=15}}
  if(M==='v3'&&S.done>=10)P.nd.v3=1;if(M==='words'&&good)P.nd.wd=1;
  gameSession(S);S._good=good||M==='shadow';S._all=all;S._tix=addTix(n);S._won=CEL.splice(0);POST=posts(S._won);S._xp=P.xp-(S.x0??P.xp);S._fin=1;save();sfx('end');buzz([30,60,30])}
 const wr=new Set(S.wrong).size,b=M==='indep'?(S._ind?'<p>חמישה משפטים חדשים, בלי אף רמז. הכלי הזה כבר שלך.</p>':'<p>האתגר הוא 5 מתוך 5, בלי רמזים. המשפטים שלא יצאו יחזרו אליך מחר בחימום, ואז שווה לנסות שוב.</p>'):wr?`<p class="mut">${wr===1?'טעות אחת תחזור':wr+' טעויות יחזרו'} אליך מחר, בחימום.</p>`:'';
 view.innerHTML=`<section class="band fin">${trolley(S._all||S._ind?'star':S._good?'joy':'happy',{cls:'big '+(S._good?'dance':'peek')})}${S._all?'<div><span class="perf">בלי אף טעות!</span></div>':''}<h1>${M==='indep'?(S._ind?'עברת בלי רמזים!':'כמעט, וזה בסדר'):'הסבב הושלם!'}</h1><p class="mut">${fmt(S.title)}</p>
 ${num3([[S._xp,'נקודות','+'],M==='shadow'?[S.ok,'משפטים בקול']:[pct,'דיוק','%'],[S._tix,'כרטיסים','+',1]])}${b}${goalLine()}${wonHTML(arr(S._won))}
 <div class="finb">${ctaHTML(nextUp())}<button class="btn2 wide" data-act="again">עוד סבב</button>${backBtn()}</div></section>`;topBar();window.scrollTo(0,0);if(first){countUp();if(S._good)party(S._all?150:90)}}
/* the end of a guided session: one line about what happened, three numbers, and one button to the next station */
const mmss=ms=>{const s=Math.max(1,Math.round(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
/* the big moments that wait for the button at the end of a round: the streak, the goal, a new level, a stamp */
let POST=[];
function posts(won){const L=[],g=goalNow(),d=P.daily;if(!d.sk&&g.n>=1){d.sk=1;L.push(stStreak())}if(!d.gd&&g.n>=g.of){d.gd=1;addTix(10);L.push(stGoal())}const lv=won.filter(o=>o.k==='level').pop();if(lv)L.push(stLevel(lv));return L}
function guidedSummary(){const first=!S._fin;if(first){S._r=finishGuided();gameSession(S);const q=S._r,bad0=(q.k==='check'||q.k==='gate')&&!q.pass,all=S.done>=5&&S.ok===S.done;S._all=all;S._tix=addTix(bad0?2:5+(all?5:0)+(S.best>=10?5:S.best>=5?2:0));
  S._won=CEL.splice(0);POST=posts(S._won);if(q.k==='gate'&&q.pass&&!P.stp[S.uid]){P.stp[S.uid]=dayNum(today());addTix(30);POST.push(stStamp(UM[S.uid]))}
  S._xp=P.xp-(S.x0??P.xp);S._ms=Date.now()-(S.t0||Date.now());S._fin=1;save();sfx(bad0?'pop':'end');if(!bad0)buzz([30,60,30])}const r=S._r,t=S.tool&&TM[S.tool],u=S.uid&&UM[S.uid]||curUnit();const pct=S.done?Math.round(100*S.ok/S.done):100;
 const bad=(r.k==='check'||r.k==='gate')&&!r.pass,wr=new Set(S.wrong).size;
 const head={lesson:['השיעור הושלם!',t&&LES[S.n]?LES[S.n][0]+': '+t.name:''],check:bad?['עוד לא, וזה בסדר',t?t.name:'']:['עברת את המבחן!',t?t.name:''],warm:['החימום הושלם!','מה שחזר היום נשמר חזק יותר'],talk:['סיימת לדבר!',P.daily.spoken+' משפטים בקול היום'],story:['סוף הפרק!',S.mode==='story'?storyOf(S.uid).t:''],trip:['המסע הושלם!',S.mode==='trip'?tripOf(S.uid).t:''],flow:['הגעת לתחנה!','רכבת מהירה'],boost:['זה חזק יותר!',t?t.name:''],vocab:['8 מילים חדשות!',vocKnown()+' מילים כבר אצלך'],gate:bad?['עוד לא, וזה בסדר',u.title]:['היחידה הושלמה!',u.title]}[r.k]||['סיימת!',''];
 let b='';
 if(bad)b=`<p>צריך ${r.need} מתוך ${S.done}. השאלות מתחלפות בכל פעם, והטעויות יחזרו אליך בחימום.</p>`;
 else if(r.k==='check')b=`<p>${r.again?'עברת גם הפעם.':'מחר נבדוק שזה נשאר, בשלוש שאלות קצרות.'}</p>`;
 else if(r.k==='gate')b=`<p>${r.jump?'הכלים של היחידה נרשמו כנלמדים, והם יחזרו אליך לבדיקות קצרות.':'כל הכלים של היחידה אצלך.'}</p>${r.nu?`<p class="unlk">${uIcon('map')}<span>היחידה הבאה נפתחה: <b>${esc(r.nu.title)}</b>. המסלול כבר מחכה לך שם.</span></p>`:r.boss?`<p class="unlk">${uIcon('map')}<span>נשארה משימת הבוס של העולם: <b>${esc(r.boss.title)}</b>. אחריה העולם הבא נפתח.</span></p>`:''}`;
 else if(r.k==='warm'&&r.mem.length)b=`<div class="card">${r.mem.map(m=>`<div class="memr"><span class="mk ${m.p?m.info.k:'miss'}">${m.p?m.info.t:'עוד קצת'}</span><span style="flex:1"><b>${fmt(TM[m.id].name)}</b><br><span class="mut small">${m.p?m.info.d:'יחזור מחר'}</span></span></div>`).join('')}</div>`;
 else if(['story','trip','flow'].includes(r.k))b=storyNote(r);
 else if(wr)b=`<p class="mut">${wr===1?'טעות אחת תחזור':wr+' טעויות יחזרו'} אליך מחר, בחימום.</p>`;
 const won=arr(S._won),nx=nextUp();
 const btn=bad?(r.k==='check'?`<button class="btn wide" data-act="lesson" data-tool="${S.tool}" data-n="2">לתרגל שוב את ״להבחין״</button><button class="btn2 wide" data-act="lesson" data-tool="${S.tool}" data-n="4">לנסות את המבחן שוב</button>`:`<button class="btn wide" data-act="gate" data-u="${u.id}">לנסות שוב</button>`)
  :ctaHTML(nx);
 const jump=r.k==='lesson'&&pct>=90&&S.n<3&&!passed(S.tool)?`<button class="btn2 wide" data-act="lesson" data-tool="${S.tool}" data-n="4">ידעת כמעט הכול. לדלג למבחן</button>`:'';
 view.innerHTML=`<section class="band fin">${trolley(bad?'happy':S._all?'star':'joy',{cls:'big '+(bad?'peek':'dance')})}${S._all&&!bad?'<div><span class="perf">בלי אף טעות!</span></div>':''}<h1>${head[0]}</h1><p class="mut">${fmt(head[1])}</p>
 <div class="fin3"><div><b data-cu="${S._xp}" data-p="+">+${S._xp}</b><span>נקודות</span></div><div><b data-cu="${pct}" data-q="%">${pct}%</b><span>דיוק</span></div><div><b class="tn"><span data-cu="${S._tix}" data-p="+">+${S._tix}</span>${tixIcon()}</b><span>כרטיסים</span></div></div>${b}
 ${goalLine()}
 ${wonHTML(won)}
 <div class="finb">${btn}${jump}<button class="ghost wide" data-act="go" data-h="home">למסלול</button></div></section>`;view.style.paddingBottom='';topBar();window.scrollTo(0,0);if(first){countUp();if(!bad)party(S._all?150:90)}}
