/* ---------- extra game types inside practice sessions ----------
   time: where is this sentence on the timeline? · chunk: which ready-made chunk says this? · dict: write what you heard ·
   trans: the transformation machine (negative, question, another time) · real: what he really meant */
const toolTime=t=>t&&(t.time||TIME_DEFAULT[t.id])||null;
const isIngAfterBe=s=>{const L=words(s).map(w=>w.toLowerCase().replace(/[’]/g,"'"));return L.some((w,i)=>/ing$/.test(w)&&w.length>4&&!NOTING.has(w)&&L.slice(Math.max(0,i-3),i).some(x=>BEW.test(x)))};
const PERFRX=/(\bhave\b|\bhas\b|'ve\b|haven't|hasn't|'s (been|never|ever|just|already))/i;
/* a sentence joins the timeline game only when it clearly shows its tool's time */
const TLRX={habit:s=>!PERFRX.test(s)&&!isIngAfterBe(s)&&!/\b(will|did|didn't|was|were|ago|yesterday|last)\b|'ll\b|going to/i.test(s),
 now:s=>isIngAfterBe(s)&&!PERFRX.test(s),
 past:s=>!PERFRX.test(s)&&!/\bwill\b|'ll\b|going to/i.test(s)&&!isIngAfterBe(s),
 life:s=>PERFRX.test(s)&&!/\b(for|since|ago)\b/i.test(s),
 dur:s=>PERFRX.test(s)&&/\b(for|since)\b/i.test(s),
 /* "If you heat ice, it melts" is always true and not only in the future */
 future:s=>/\b(will|won't|shall|might|gonna|going to)\b|'ll\b/i.test(s)||isIngAfterBe(s),unreal:s=>!/^it would be great/i.test(s)};
const TLIFE=TLRX.life,THAB=TLRX.habit;TLRX.life=s=>TLIFE(s)&&!/\b(always|this week|today)\b/i.test(s);TLRX.habit=s=>THAB(s)&&!/\b(feel well|isn't at home|thanks|answer)\b/i.test(s);
/* the times that also fit a sentence, so they are never offered next to the right one. "She lived in Berlin" is over, and it is also
   something that no longer exists. "I need help" is true now. */
const TNO=(c,s)=>({past:['pasthabit'],pasthabit:['past'],regret:['past','unreal'],unreal:['now','future'],dur:['now','life'],life:/\bnever\b/i.test(s)?['dur']:[],
 habit:/\b(every|always|usually|often|sometimes|never|times a|on [a-z]+days|on the weekend|at (seven|eight|nine|night)|in the morning)\b/i.test(s)?[]:['now'],future:/\b(will|won't|going to)\b|'ll\b/i.test(s)?[]:['now']}[c]||[]);
function poolX(type,ok){const k=[];const single=e=>!e.x&&!/[.?!]\s+\S/.test(e.e);
 if(type==='time')T.forEach(t=>{const c=toolTime(t);if(!c||!ok(t.id))return;const f=TLRX[c]||(()=>true);t.examples.forEach((e,i)=>{if(single(e)&&words(e.e).length>=3&&!/^(yes|no)\b/i.test(e.e)&&f(e.e))k.push('time:'+t.id+':'+i)})});
 if(type==='chunk')T.forEach(t=>{if(ok(t.id))t.chunks.forEach((c,i)=>k.push('chunk:'+t.id+':'+i))});
 if(type==='dict'&&HAS_TTS)T.forEach(t=>{if(ok(t.id))t.examples.forEach((e,i)=>{const n=words(e.e).length;if(single(e)&&n>=3&&n<=14)k.push('dict:'+t.id+':'+i)})});
 if(type==='trans')T.forEach(t=>{if(ok(t.id))transKeys(t.id).forEach(x=>{if(!k.includes(x))k.push(x)})});
 if(type==='real'){const w=Math.max(1,curUnit().world);window.REAL.forEach((r,i)=>{if(r.lv<=w+1)k.push('real:'+i)})}
 return k}
const ENG_TOOL=st=>Object.keys(TOOL_ENG).find(id=>TM[id]&&TOOL_ENG[id]===st)||null;
function mkX(key){const p=String(key).split(':'),ty=p[0];
 if(ty==='time'||ty==='chunk'||ty==='dict'){const t=TM[p[1]];if(!t)return null;const src=ty==='chunk'?t.chunks[+p[2]]:t.examples[+p[2]];if(!src||(ty==='time'&&!toolTime(t)))return null;return {type:ty,key,t:p[1],src}}
 if(ty==='trans'){const x=transTask(key);if(!x)return null;return {type:'trans',key,t:ENG_TOOL(x.target)||ENG_TOOL(x.st)||'trans',src:x}}
 if(ty==='real'&&window.REAL[+p[1]])return {type:'real',key,t:'real',src:window.REAL[+p[1]]};
 return mkL(p,key)}
const hashS=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
/* question, options ([value, label] or text) and right value of the new multiple-choice types */
function mcqX(it){const s=it.src;
 if(it.type==='time'){const c=toolTime(TM[it.t]);const pool=['habit','now','past','life','dur','future','pasthabit','unreal'].filter(x=>x!==c);const r=seeded(it.key);const no=TNO(c,s.e);const o=[c];while(o.length<3){const x=pool[Math.floor(r()*pool.length)];if(!o.includes(x)&&!no.includes(x))o.push(x)}
  return {q:`<div class="row">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${esc(s.e)}</div></div>`,opts:o.map(x=>[x,TL[x]]),ans:c,ltr:false}}
 if(it.type==='chunk'){const u=unitOf(it.t);const all=(u?u.tools:T).reduce((a,t)=>a.concat(t.chunks),[]).filter(c=>c.e!==s.e&&!heSame(c.h,s.h));const r=seeded(it.key);const o=[s.e];let g=0;while(o.length<3&&g++<50){const x=all[Math.floor(r()*all.length)];if(x&&!o.includes(x.e))o.push(x.e)}
  return {q:`<div class="q">${esc(s.h)}</div>`,opts:o,ans:s.e,ltr:true}}
 if(it.type==='real')return {q:`<p class="mut">${esc(s.c)}</p><div class="row">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${esc(s.e)}</div></div>`,opts:s.o,ans:s.o[0],ltr:false};
 if(it.type==='pick'){const o=s.o.map(k=>[k,window.PICKL[k].n]);return {q:`<div class="q">${esc(s.h)}</div>`,opts:o,ans:s.o[0],ltr:false}}
 return null}
function fbX(it){const s=it.src;
 if(it.type==='time'){const c=toolTime(TM[it.t]);return `<p><b>${esc(TL[c])}</b></p><div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1">${esc(s.e)}</div></div><p class="mut small">${esc(s.h)}</p><p>${fmt(TM[it.t].name+': '+TM[it.t].goal)}</p>${bdHTML(s.e)}`}
 if(it.type==='chunk'){const t=TM[it.t];const ex=t.examples.find(e=>bd(e.e).some(([k])=>k===s.e));return `<div class="row">${playBtn(s.e.replace(/…/g,''))}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(s.e)}</div></div><p>${esc(s.h)}</p>${s.n?`<p class="mut">${fmt(s.n)}</p>`:''}${ex?`<p class="mut small">בתוך משפט:</p><div class="row">${playBtn(ex.e)}<div class="ltr" style="flex:1">${esc(ex.e)}</div></div><p class="mut small">${esc(ex.h)}</p>`:''}`}
 if(it.type==='real')return `<p>${fmt(s.y)}</p>`;
 if(it.type==='pick')return pickFb(s);
 return ''}
function dictHTML(it){const s=it.src;it._done=false;ttsSoon(it,350,()=>say(s.e));
 return `<div class="row"><button class="btn" data-say="${esc(s.e)}">השמע שוב</button><button class="btn2" data-act="slow" data-s="${esc(s.e)}">לאט</button></div>
 <textarea id="sp" rows="2" dir="ltr" placeholder="Type what you heard" autocomplete="off" autocapitalize="sentences" spellcheck="false" style="margin-top:10px"></textarea><div id="err" class="small" style="color:var(--red)"></div><button class="btn" data-act="dcheck">בדוק</button><div id="fb"></div>`}
function dcheck(){const it=S.items[S.i];if(it._done)return;const f=$('#sp'),v=(f.value||'').trim();if(!v){$('#err').textContent='כתוב מה שמעת קודם.';return}
 const acc=[it.src.e].concat(arr(it.src.a));const ok=acc.some(a=>same(a,v));it._done=true;f.disabled=true;finish(it,ok);
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון! שמעת כל מילה.':'כמעט. הנה מה שנאמר:'}</h3>${ok?'':diffHTML(v,acc)}<div class="row" style="margin-top:10px">${playBtn(it.src.e)}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(it.src.e)}</div></div><p class="mut">${esc(it.src.h)}</p>${bdHTML(it.src.e)}${nextBtn}</div>`}
function transHTML(it){const x=it.src;it._done=false;
 return `<p class="mut">${esc(x.how)}:</p><div class="row">${playBtn(x.from.text)}<div class="q ltr" style="flex:1;margin:0">${esc(x.from.text)}</div></div>${carsHTML(x.from.cars)}
 <div class="row" style="align-items:flex-start;margin-top:10px;flex-wrap:nowrap"><textarea id="sp" rows="2" dir="ltr" placeholder="Your sentence" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>${micBtn('sp')}</div><div id="err" class="small" style="color:var(--red)"></div><button class="btn" data-act="trcheck">בדוק</button><div id="fb"></div>`}
function trcheck(){const it=S.items[S.i];if(it._done)return;const f=$('#sp'),v=(f.value||'').trim();if(!v){$('#err').textContent='כתוב או הכתב את המשפט קודם.';return}
 if(MICUSED)markSpoken(it);const x=it.src,ok=[x.to.text,...x.alt].some(a=>same(a,v));if(!ok&&!it._give&&ckSelf(it,v,'trcheck'))return;const self=ok&&!!it._ck2;if(self)ckSelfOk(it);it._done=true;f.disabled=true;finish(it,ok&&!self,{fixed:self});const E=ESTR[x.target];
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?(self?'תיקנת בעצמך!':'נכון!'):'כמעט. הנה המשפט וההסבר:'}</h3>${self?selfAgain(it):''}${ok?'':diffHTML(v,[x.to.text,...x.alt])+ckOwn(v)}<div class="row" style="margin-top:10px">${playBtn(x.to.text)}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(x.to.text)}</div></div>${carsHTML(x.to.cars)}
 <h3 style="margin-top:10px">מה השתנה</h3><p>${fmt((x.task==='neg'||x.task==='q'?'':'המבנה: '+E.n+' ('+E.s+'). ')+x.to.rule)}</p>${bdHTML(x.to.text)}<button class="btn2 wide" data-act="spoke1">אמרתי את המשפט הנכון בקול</button>${nextBtn}</div>`}

/* ---------- the grammar compass ---------- */
let CMP={st:'ps',f:'+',si:1,vi:0};
function vCompass(){if(CMP.st==='ppc'&&!DURV.includes(CMP.vi))CMP.vi=0;const r=conj(CMP.st,CMP.f,CMP.si,CMP.vi),E=ESTR[CMP.st],u=UM[E.u];const tl=ENG_TOOL(CMP.st);
 const chips=(k,list)=>`<div class="filters" role="group" style="flex-wrap:wrap">${list.map(([v,l])=>`<button data-act="cmp" data-k="${k}" data-v="${v}" aria-pressed="${String(CMP[k])===String(v)}">${fmt(l)}</button>`).join('')}</div>`;
 return `<section class="band"><div class="kicker"><a href="#practice">תרגול</a></div><h1>מצפן הדקדוק</h1>${hostHTML('מה אתה רוצה להגיד? כל בחירה למטה משנה את הרכבת.')}<p class="small"><a href="#mine">יש לך משפט משלך בעברית? המנווט ימצא לו את המבנה</a></p>
 <div class="card stage">${carsHTML(r.cars)}<div class="row" style="flex-wrap:nowrap">${playBtn(r.text)}<div class="ltr" style="flex:1;font-size:20px;font-weight:700;line-height:1.3">${esc(r.text)}</div></div></div>
 <h3 style="margin-top:20px">מה אתה רוצה להגיד?</h3>${chips('st',ESTR_ORDER.map(k=>[k,ESTR[k].n]))}
 <h3 style="margin-top:14px">איך?</h3>${chips('f',[['+','חיוב'],['-','שלילה'],['?','שאלה']])}
 <h3 style="margin-top:14px">מי?</h3>${chips('si',ESUBJ.map((s,i)=>[i,s.w]))}
 <h3 style="margin-top:14px">${isBeSt(CMP.st)?'מה אומרים עליו?':'איזה פועל?'}</h3>${chips('vi',(isBeSt(CMP.st)?EBE.map((v,i)=>[i,v.r+' · '+v.h]):EVERB.map((v,i)=>[i,v.b+' · '+v.h])).filter(([i])=>CMP.st!=='ppc'||DURV.includes(i)))}
 <div class="card"><h2>למה ככה?</h2><div class="formula">${esc(E.s)}</div><p>${fmt(r.rule)}</p>${bdHTML(r.text)}
 ${u?`<p style="margin:14px 0 0"><a href="#unit-${u.id}">היחידה שמלמדת את זה: ${esc(u.title)}</a></p>`:'<p class="mut small">היחידה שמלמדת את זה עוד בבנייה.</p>'}
 ${tl?`<button class="btn2 wide" style="margin-top:12px" data-act="start" data-mode="trans" data-tool="${tl}" data-title="מכונת ההמרה">תרגל את המבנה הזה במכונת ההמרה</button>`:''}</div></section>`}

/* ---------- pronunciation ---------- */
let SND=null;
function vSounds(){return `<section class="band"><div class="kicker"><a href="#practice">תרגול</a></div><h1>צלילים והגייה</h1>${hostHTML('אלה הצלילים שהכי מבלבלים בעברית. בכל נושא: איך עושים אותו עם הפה, ואז תרגיל ״איזו מילה שמעת?״.')}
 <div class="list">${window.SOUNDS.map(s=>`<a href="#sound-${s.id}" class="lrow"><span class="lt"><b>${fmt(s.t)}</b>${P.snd[s.id]!=null?`<span class="mut small">השיא שלך: ${P.snd[s.id]} מתוך 10</span>`:''}</span><span class="chip en">${esc(s.s)}</span><span class="lgo">${uIcon('go')}</span></a>`).join('')}</div></section>`}
function soundRound(s){const r=Math.random;if(s.pairs){const p=s.pairs[Math.floor(r()*s.pairs.length)];const w=p[Math.floor(r()*2)];return {w,opts:p.slice(),ans:w}}
 const ks=Object.keys(s.groups);const k=ks[Math.floor(r()*ks.length)];const g=s.groups[k];const w=g[Math.floor(r()*g.length)];return {w,opts:ks,ans:k}}
function vSound(id){const s=window.SOUNDS.find(x=>x.id===id);if(!s)return vSounds();if(!SND||SND.id!==id)SND={id,n:0,ok:0,cur:null,done:false};
 const GL={t:'t',d:'d',id:'״איד״',s:'s',z:'z',iz:'״איז״'};
 if(SND.cur){const c=SND.cur;return `<section class="play1">${shead(10*SND.n,'sdquit')}<div class="askh"><h1 class="ask">${s.pairs?'איזו מילה שמעת?':'איך נשמעת הסיומת?'}</h1></div><div class="bigp"><button class="bigplay" data-act="splay" aria-label="השמע שוב">${IC.vol}</button></div><div class="opts" id="opts">${c.opts.map(o=>`<button class="${s.pairs?'ltr':''}" data-act="sans" data-v="${esc(o)}">${s.pairs?esc(o):esc(GL[o]||o)}</button>`).join('')}</div><div id="fb"></div></section>`}
 const drill=`${P.snd[s.id]!=null?`<p class="mut">השיא שלך: ${P.snd[s.id]} מתוך 10.</p>`:''}<button class="btn wide" data-act="sdrill" data-id="${s.id}">להתחיל: 10 שאלות</button>`;
 return `<section class="band"><div class="kicker"><a href="#sounds">צלילים והגייה</a></div><h1>${fmt(s.t)}</h1>
 ${s.d.map(p=>`<p>${fmt(p)}</p>`).join('')}<div class="card"><h3>איך עושים את זה</h3><p style="margin:0">${fmt(s.tip)}</p></div>
 ${s.pairs?`<h2>זוגות להשוואה</h2>${s.pairs.map(p=>`<div class="pair2"><div class="row">${playBtn(p[0])}<span class="ltr">${esc(p[0])}</span></div><div class="row">${playBtn(p[1])}<span class="ltr">${esc(p[1])}</span></div></div>`).join('')}`:`<h2>לפי הצליל</h2>${Object.keys(s.groups).map(k=>`<div class="card"><h3 style="margin:0 0 6px">${esc(GL[k]||k)}</h3><div class="row" style="flex-wrap:wrap">${s.groups[k].map(w=>`<button class="chip" data-say="${esc(w)}"><bdi dir="ltr">${esc(w)}</bdi></button>`).join('')}</div></div>`).join('')}`}
 <h2 style="margin-top:18px">תרגיל: איזו מילה שמעת?</h2>${drill}
 <h2 style="margin-top:18px">אמור בקול</h2><p class="mut small">הקשב, ואמור אחרי. עם מיקרופון וחיבור לאינטרנט, המכשיר כותב מה הוא שמע.</p>
 ${s.say.map((w,i)=>`<div class="ex">${playBtn(w)}<div class="t"><div class="e">${esc(w)}</div><div class="row" style="flex-wrap:nowrap;margin-top:4px"><input id="sy${i}" dir="ltr" placeholder="…" style="flex:1" autocomplete="off">${micBtn('sy'+i)}<button class="ghost small" data-act="scheck2" data-i="${i}" data-w="${esc(w)}">בדוק</button></div><div class="small" id="syr${i}"></div></div></div>`).join('')}
 <div class="card"><h3>משפט לתרגול</h3><div class="row">${playBtn(s.tw)}<button class="btn2" data-act="slow" data-s="${esc(s.tw)}">לאט</button><div class="ltr" style="flex:1">${esc(s.tw)}</div></div></div></section>`}
function soundAns(v){const c=SND&&SND.cur;if(!c||c.done)return;c.done=true;const ok=v===c.ans;if(ok)SND.ok++;SND.n++;sfx(ok?'ok':'no');buzz(ok?15:[40,40,40]);
 document.querySelectorAll('#opts button').forEach(b=>{b.disabled=true;if(b.dataset.v===c.ans){b.classList.add('ok');if(ok)sparkEl(b,12,240)}else if(b.dataset.v===v)b.classList.add('no')});
 const s=window.SOUNDS.find(x=>x.id===SND.id);
 putSheet(sheet(ok,{t:ok?null:'נאמר:',pre:`<div class="row fben">${playBtn(c.w)}<div class="ltr">${esc(c.w)}</div></div>`,btn:`<div class="nextbar"><button class="btn wide" data-act="snext">${SND.n>=10?'לסיום':'המשך'}</button></div>`}));
 if(SND.n>=10){const x0=P.xp,n=SND.ok,was=P.snd[s.id]||0;P.snd[s.id]=Math.max(was,n);markDay();addXP(n*3);gameAct('sounds');
  wrapUp({h:n>=9?'אוזן של מקצוען!':n>=7?'האוזן מתחדדת':'עוד סבב, והאוזן תתרגל',sub:s.t,n:[[n,'מתוך 10']],tix:n>=8?5:2,x0,mood:n>=9?'star':n>=7?'joy':'happy',body:was&&n>was?'<p>שיא חדש!</p>':'',again:['סבב חדש',`data-act="sdrill" data-id="${s.id}"`]})}}

/* ---------- listening ---------- */
/* Trolley listens with headphones on */
const earOn=()=>Object.assign({},wearNow(),{h:'phones'});
/* the next conversation that was not heard yet, from the level of the learner up */
function nextTalk(after){const L=window.LISTEN,w=Math.max(1,curUnit().world),ord=L.map((x,j)=>j).sort((a,b)=>L[a].lv-L[b].lv||a-b),far=j=>L[j].lv<w?1:0;const a=ord.filter(j=>j!==after).sort((p,q)=>far(p)-far(q)||ord.indexOf(p)-ord.indexOf(q));const x=a.find(j=>!P.lst[j]);return x===undefined?a[0]:x}
let LST=null;
function vListen(){const w=Math.max(1,curUnit().world);const L=window.LISTEN;
 return `<section class="band"><div class="kicker"><a href="#practice">תרגול</a></div><h1>להקשיב</h1>${hostHTML('קודם רק מקשיבים, אחר כך עונים, ובסוף רואים מה נאמר.',{wear:earOn()})}
 <h2>שיחות קצרות</h2><div class="list">${[1,2,3,4,5,6].map(lv=>{const items=L.map((x,i)=>[x,i]).filter(([x])=>x.lv===lv);return `<details${lv===w?' open':''}><summary class="fold"><b>עולם ${lv}${lv>w+1?' <span class="mut small">(מתקדם בשבילך כרגע)</span>':''}</b><span class="mut small">${items.filter(([,i])=>P.lst[i]).length}/${items.length}</span></summary><div class="dbody plain">${items.map(([x,i])=>`<a href="#listen-${i}" class="unit${P.lst[i]?' ready':''}"><b>${esc(x.t)}</b><span class="us">${P.lst[i]?'✓':''}</span></a>`).join('')}</div></details>`}).join('')}</div>
 <h2 style="margin-top:20px">דיבור מהיר</h2><p class="mut">ככה מילים נדבקות זו לזו בשיחה אמיתית. הקשב, נסה לזהות מה נאמר, ואז לחץ ״מה נאמר?״.</p>
 ${window.FAST.map((x,i)=>`<div class="ex">${playBtn(x.e)}<div class="t"><div class="e">${esc(x.r)}</div><div class="fastrev" id="fr${i}" hidden><div class="ltr">${esc(x.e)}</div><div class="ltr mut small">= ${esc(x.f)}</div><div class="h">${esc(x.h)}</div><div class="n">${fmt(x.n)}</div></div><button class="ghost small" style="margin-top:6px" data-act="frev" data-i="${i}">מה נאמר?</button></div></div>`).join('')}</section>`}
/* both speakers use the one voice that everything else uses, and the second one is lower. Another voice from the list may not be installed, and the list does not tell */
function sayLines(lines,slow){if(!HAS_TTS){toast('ההקראה לא זמינה בדפדפן הזה.');return}ttsPlay(lines.map(l=>({e:l.e,r:slow||rate<1?.75:1,p:l.w==='A'?1:.75})))}
function vListenItem(i){const x=window.LISTEN[i];if(!x)return vListen();if(!LST||LST.i!==i)LST={i,ans:null,opts:shuffle(x.o.slice())};const done=LST.ans!=null,ok=LST.ans===x.o[0];
 return `<section class="play1">${shead(done?100:0)}<div class="askh"><h1 class="ask">${esc(x.t)}</h1></div>
 <div class="lsnh">${trolley(done?ok?'joy':'happy':'happy',{cls:done?'hop':'idle',wear:earOn()})}<div class="bigp"><button class="bigplay" data-act="lplay" aria-label="להשמיע את השיחה">${IC.vol}</button><button class="ghost small" data-act="lslow">לאט</button></div></div>
 <div class="q">${esc(x.q)}</div><div class="opts" id="opts">${LST.opts.map(o=>`<button data-act="lans" data-v="${esc(o)}" ${done?'disabled':''} class="${HEB.test(o)?'':'ltr '}${done&&o===x.o[0]?'ok':done&&o===LST.ans?'no':''}">${esc(o)}</button>`).join('')}</div>
 ${done?`<div id="lsn" class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון!':'לא בדיוק. הנה מה שנאמר:'}</h3><p>${fmt(x.y)}</p></div><h2>מה נאמר</h2>${x.lines.map(l=>`<div class="bubble ${l.w==='A'?'them':'me'}"><div class="ltr">${esc(l.e)}</div><div class="small mut">${esc(l.h)}</div><div style="margin-top:4px">${playBtn(l.e)}</div></div>`).join('')}${finBtn()}`:'<p class="mut">אפשר להשמיע כמה פעמים שצריך. הטקסט מופיע אחרי התשובה.</p><button class="link" data-act="voice">לא שומע? בדיקת קול</button>'}</section>`}

/* ---------- continuous speech recognition, for 60 seconds ---------- */
let CSR=null;
function srStart(onText){if(!HAS_SR||navigator.onLine===false)return false;try{const r=new SR();r.lang='en-US';r.continuous=true;r.interimResults=true;let fin='';
 r.onresult=e=>{let inter='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal)fin+=x[0].transcript.trim()+' ';else inter+=x[0].transcript}onText((fin+inter).trim())};
 r.onend=()=>{if(CSR&&CSR.r===r&&CSR.on){try{r.start()}catch(e){}}};r.onerror=()=>{};r.start();CSR={r,on:true};return true}catch(e){return false}}
function srStop(){if(CSR){CSR.on=false;try{CSR.r.stop()}catch(e){}CSR=null}}
/* fluency numbers from a transcript and the time spoken */
function fluency(text,secs){const w=words(String(text||'').replace(/[,;:]/g,' ')).map(x=>x.toLowerCase().replace(/[’]/g,"'"));const n=w.length;const f=w.filter(x=>/^(um+|uh+|er+|erm|hmm+|ah+)$/.test(x)).length;
 const u=n?Math.round(100*new Set(w).size/n):0;return {w:n,wpm:secs>0?Math.round(n/(secs/60)):0,u,f,secs:Math.round(secs)}}
function fluHTML(m){return `<div class="grid2">${statBox(m.w,'מילים')}${statBox(m.wpm,'מילים בדקה')}${statBox(m.u+'%','מילים שונות')}${statBox(m.f,'״אממ״ ו״אה״')}</div><p class="mut small">דוברים שוטפים מדברים בשיחה רגילה בערך 120 עד 150 מילים בדקה. המטרה היא לא מהירות, אלא לא לעצור: מספר המילים בדקה עולה מעצמו כשהמבנים יוצאים לבד.</p>`}
const fluPrompt=(topic,text,lv)=>coachFor({world:lv,coach:'Free speaking for one minute on the topic: '+topic})+`\n\nTask: The learner spoke for about a minute. Here is the transcript (from speech recognition, so punctuation may be missing): ${JSON.stringify(text)}.\nGive feedback on fluency and grammar. Return JSON: {"summary": "Hebrew, 2-3 warm and honest sentences about how it went", "good": ["Hebrew: specific things done well, quoting the learner's English"], "fixes": [{"said": "what the learner said", "better": "natural version", "why": "Hebrew, detailed: what changed and why", "more": [{"en": "...", "he": "..."}]}], "next": "Hebrew: one concrete tip for the next minute"}. At most 3 fixes, the ones that matter most.`;

/* ---------- 60 seconds ---------- */
/* SXU: the unit whose station opened this screen */
let SX=null,SXT=null,SXU='';
function sixtyPool(){const w=curUnit().world;return window.SIXTY.map((x,i)=>[x,i]).filter(([x])=>x.w>=Math.max(0,w-1)&&x.w<=w+1).map(([,i])=>i)}
function vSixty(){if(!SX){const p=sixtyPool();SX={i:p[Math.floor(Math.random()*p.length)]||0,stage:'pick',txt:'',t0:0,secs:0,fb:null,busy:false}}const x=window.SIXTY[SX.i];
 const card=`<div class="card"><div class="ltr" style="font-size:20px;font-weight:500">${esc(x.e)}</div><p class="mut" style="margin:6px 0">${esc(x.h)}</p><p class="small" style="margin:0">רמז לפתיחה: <bdi dir="ltr">${esc(x.tip)}</bdi></p></div>`;
 if(SX.stage==='run')return `<section class="play1">${shead(0)}<div class="sxr">${trolley('joy',{cls:'idle'})}<div class="sxclock" id="sxc">60</div></div><div class="bar"><i id="sxb" style="width:100%"></i></div>${card}<textarea id="sxt" rows="5" dir="ltr" placeholder="Speak, or type here" style="margin-top:10px">${esc(SX.txt)}</textarea>${acts('<button class="btn wide" data-act="sxstop">סיימתי</button>')}</section>`;
 if(SX.stage==='done'){const m=fluency(SX.txt,SX.secs);return `<section class="play1">${shead(100)}<h1>${m.w?'דקה שלמה באנגלית':'לא נקלטו מילים'}</h1>${m.w?fluHTML(m):'<p class="mut">אפשר לנסות שוב, קרוב יותר לטלפון, או להקליד בקצרה מה אמרת.</p>'}<div class="card"><h3>מה אמרת</h3><div class="ltr">${esc(SX.txt||'—')}</div>${ckMini(SX.txt,{speech:1})}</div>
  ${SX.fb?missionFbHTML(SX.fb,null):SX.busy?'<p class="mut">המאמן קורא…</p>':m.w?'<button class="btn2 wide needai" data-act="sxfb">קבל משוב מהמאמן</button>':''}${m.w?finBtn():acts('<button class="btn wide" data-act="sxagain">לנסות שוב</button>')}</section>`}
 const hist=(P.flu||[]).filter(r=>r.k==='60').slice(-5);
 return `<section class="play1">${shead(0)}<h1>60 שניות</h1>${hostHTML('דבר דקה בלי לעצור. חסרה מילה? אמור את זה במילים אחרות.')}${card}<button class="ghost wide" data-act="sxnew">נושא אחר</button><p class="mut small" style="margin-top:12px">${HAS_SR?'המכשיר יכתוב את מה שאתה אומר (צריך אינטרנט). אפשר גם להקליד.':'אין כאן זיהוי דיבור: דבר בקול, והקלד בקצרה מה אמרת, או השתמש במיקרופון של המקלדת.'}</p>
 ${hist.length?`<h2 style="margin-top:20px">הדקות האחרונות שלך</h2>${hist.map(r=>{const d=new Date(r.t);return `<div class="row" style="justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line)"><span class="small">${d.getDate()}.${d.getMonth()+1}</span><span class="small">${r.w} מילים, ${r.wpm} בדקה</span></div>`}).join('')}`:''}${acts('<button class="btn wide" data-act="sxstart">להתחיל דקה</button>')}</section>`}
function sxStart(){SX.stage='run';SX.txt='';SX.t0=Date.now();SX.fb=null;render();const f=$('#sxt');
 srStart(t=>{SX.txt=t;const g=$('#sxt');if(g)g.value=t});
 if(f)f.addEventListener('input',()=>{SX.txt=f.value});
 clearInterval(SXT);SXT=setInterval(()=>{const left=Math.max(0,60-(Date.now()-SX.t0)/1000);const c=$('#sxc'),b=$('#sxb');if(c)c.textContent=Math.ceil(left);if(b)b.style.width=(100*left/60)+'%';if(left<=0)sxStop()},250)}
function sxStop(){if(!SX||SX.stage!=='run')return;clearInterval(SXT);SXT=null;srStop();const f=$('#sxt');if(f)SX.txt=f.value.trim();SX.secs=Math.min(60,(Date.now()-SX.t0)/1000);SX.stage='done';if(SXU&&words(SX.txt).length>=5)P.nd['s:'+SXU]=1;
 const m=fluency(SX.txt,SX.secs);if(m.w>0){P.flu=(P.flu||[]).concat([{t:Date.now(),k:'60',w:m.w,wpm:m.wpm,u:m.u,f:m.f}]).slice(-100);markDay();const x0=P.xp;addXP(30);gameAct('sixty');wrapUp({h:'דיברת דקה שלמה!',sub:window.SIXTY[SX.i].h,n:[[m.w,'מילים']],tix:m.w>=20?8:4,x0,mood:m.w>=40?'star':'joy',again:['עוד דקה','data-act="sixty"']})}render();window.scrollTo(0,0)}
async function sxFeedback(){const x=window.SIXTY[SX.i];SX.busy=true;render();try{SX.fb=await aiJSON(fluPrompt(x.e,SX.txt,curUnit().world))}catch(e){toast(aiErr(e))}SX.busy=false;render()}
function labStop(){if(SX&&SX.stage==='run')SX.stage='pick';if(SXT){clearInterval(SXT);SXT=null}srStop()}

/* ---------- the confidence ladder ---------- */
let LD=null;
const FEEL=['קשה מאוד','קשה','בסדר','די קל','קל'];
function vLadder(){const L=window.LADDER,n=L.filter(r=>P.ladder[r.id]).length;
 return `<section class="band"><div class="kicker"><a href="#practice">תרגול</a></div><h1>סולם הביטחון</h1>${hostHTML('12 אתגרים אמיתיים מחוץ לאפליקציה, מהקל לקשה. עשית אחד? סמן אותו, וקבל '+TIXO.rung+' כרטיסים.')}
 <div class="bar" role="img" aria-label="${n} מתוך ${L.length}"><i style="width:${Math.round(100*n/L.length)}%"></i></div><p class="mut small">${n} מתוך ${L.length} שלבים</p>
 ${[1,2,3,4].map(s=>`<h2 style="margin-top:18px">${s}. ${esc(window.LADDER_STAGES[s])}</h2>${L.filter(r=>r.s===s).map(r=>{const d=P.ladder[r.id],open=LD===r.id;return `<div class="card${d?' rung-done':''}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${d?'✓ ':''}${esc(r.t)}</h3></div><p style="margin:6px 0">${esc(r.d)}</p><p class="mut small" style="margin:0 0 6px">${esc(r.why)}</p>
  ${r.prep.map(p=>`<div class="row" style="flex-wrap:nowrap">${playBtn(p.e.replace(/…/g,''))}<span class="ltr" style="flex:1">${esc(p.e)}</span><span class="mut small">${esc(p.h)}</span></div>`).join('')}<p class="small" style="margin:6px 0 0"><b>טיפ:</b> ${fmt(r.tip)}</p>
  ${d?`<p class="mut small" style="margin:8px 0 0">עשית ב־${new Date(d.t).toLocaleDateString('he-IL')} · הרגשת: ${esc(FEEL[(d.f||3)-1])}${d.n?' · '+esc(d.n):''}</p>`:open?`<p style="margin:10px 0 4px">איך זה הרגיש?</p><div class="row" style="flex-wrap:wrap">${FEEL.map((f,i)=>`<button class="chip${LDF===i+1?' on':''}" data-act="ldfeel" data-v="${i+1}">${esc(f)}</button>`).join('')}</div><textarea id="ldn" rows="2" placeholder="מה למדת? (לא חובה)" style="margin-top:8px"></textarea><button class="btn wide" style="margin-top:8px" data-act="ldsave" data-id="${r.id}">שמור</button>`:`<button class="btn2 wide" style="margin-top:8px" data-act="ldopen" data-id="${r.id}">עשיתי את זה</button>`}</div>`}).join('')}`).join('')}</section>`}
let LDF=0;
function ldSave(id){const n=($('#ldn')&&$('#ldn').value||'').trim().slice(0,300);P.ladder[id]={t:Date.now(),f:LDF||3,n};LD=null;LDF=0;addXP(150);addTix(TIXO.rung);markDay();gameAct('ladder');render();celebrate({k:'quest',t:'עלית שלב בסולם!',d:'זה שווה יותר מעשרות תרגילים. +'+TIXO.rung+' כרטיסים',x:TIXO.rung});party(90)}
