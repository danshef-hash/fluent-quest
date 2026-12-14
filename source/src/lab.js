/* ---------- extra game types inside practice sessions ----------
   time: where is this sentence on the timeline? · chunk: which ready-made chunk says this? · dict: write what you heard ·
   trans: the transformation machine (negative, question, another time) · real: what he really meant · word: the 100 words */
const toolTime=t=>t&&(t.time||TIME_DEFAULT[t.id])||null;
const isIngAfterBe=s=>{const L=words(s).map(w=>w.toLowerCase().replace(/[’]/g,"'"));return L.some((w,i)=>/ing$/.test(w)&&w.length>4&&!NOTING.has(w)&&L.slice(Math.max(0,i-3),i).some(x=>BEW.test(x)))};
const PERFRX=/(\bhave\b|\bhas\b|'ve\b|haven't|hasn't|'s (been|never|ever|just|already))/i;
/* a sentence joins the timeline game only when it clearly shows its tool's time */
const TLRX={habit:s=>!PERFRX.test(s)&&!isIngAfterBe(s)&&!/\b(will|did|didn't|was|were|ago|yesterday|last)\b|'ll\b|going to/i.test(s),
 now:s=>isIngAfterBe(s)&&!PERFRX.test(s),
 past:s=>!PERFRX.test(s)&&!/\bwill\b|'ll\b|going to/i.test(s)&&!isIngAfterBe(s),
 life:s=>PERFRX.test(s)&&!/\b(for|since|ago)\b/i.test(s),
 dur:s=>PERFRX.test(s)&&/\b(for|since)\b/i.test(s)};
function poolX(type,ok){const k=[];const single=e=>!e.x&&!/[.?!]\s+\S/.test(e.e);
 if(type==='time')T.forEach(t=>{const c=toolTime(t);if(!c||!ok(t.id))return;const f=TLRX[c]||(()=>true);t.examples.forEach((e,i)=>{if(single(e)&&words(e.e).length>=3&&!/^(yes|no)\b/i.test(e.e)&&f(e.e))k.push('time:'+t.id+':'+i)})});
 if(type==='chunk')T.forEach(t=>{if(ok(t.id))t.chunks.forEach((c,i)=>k.push('chunk:'+t.id+':'+i))});
 if(type==='dict'&&HAS_TTS)T.forEach(t=>{if(ok(t.id))t.examples.forEach((e,i)=>{const n=words(e.e).length;if(single(e)&&n>=3&&n<=14)k.push('dict:'+t.id+':'+i)})});
 if(type==='trans')T.forEach(t=>{if(ok(t.id))transKeys(t.id).forEach(x=>{if(!k.includes(x))k.push(x)})});
 if(type==='real'){const w=Math.max(1,curUnit().world);window.REAL.forEach((r,i)=>{if(r.lv<=w+1)k.push('real:'+i)})}
 if(type==='word')window.WORDS.forEach((x,i)=>k.push('word:'+i));
 return k}
const ENG_TOOL=st=>Object.keys(TOOL_ENG).find(id=>TM[id]&&TOOL_ENG[id]===st)||null;
function mkX(key){const p=String(key).split(':'),ty=p[0];
 if(ty==='time'||ty==='chunk'||ty==='dict'){const t=TM[p[1]];if(!t)return null;const src=ty==='chunk'?t.chunks[+p[2]]:t.examples[+p[2]];if(!src||(ty==='time'&&!toolTime(t)))return null;return {type:ty,key,t:p[1],src}}
 if(ty==='trans'){const x=transTask(key);if(!x)return null;return {type:'trans',key,t:ENG_TOOL(x.target)||ENG_TOOL(x.st)||'trans',src:x}}
 if(ty==='real'&&window.REAL[+p[1]])return {type:'real',key,t:'real',src:window.REAL[+p[1]]};
 if(ty==='word'&&window.WORDS[+p[1]])return {type:'word',key,t:'word',src:window.WORDS[+p[1]]};
 return null}
const hashS=s=>{let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)};
/* question, options ([value, label] or text) and right value of the new multiple-choice types */
function mcqX(it){const s=it.src;
 if(it.type==='time'){const c=toolTime(TM[it.t]);const pool=['habit','now','past','life','dur','future','pasthabit','unreal'].filter(x=>x!==c);const r=seeded(it.key);const o=[c];while(o.length<3){const x=pool[Math.floor(r()*pool.length)];if(!o.includes(x))o.push(x)}
  return {q:`<div class="row">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${esc(s.e)}</div></div><p class="mut" style="margin-top:10px">איפה המשפט הזה על ציר הזמן?</p>`,opts:o.map(x=>[x,TL[x]]),ans:c,ltr:false}}
 if(it.type==='chunk'){const u=unitOf(it.t);const all=(u?u.tools:T).reduce((a,t)=>a.concat(t.chunks),[]).filter(c=>c.e!==s.e);const r=seeded(it.key);const o=[s.e];let g=0;while(o.length<3&&g++<50){const x=all[Math.floor(r()*all.length)];if(x&&!o.includes(x.e))o.push(x.e)}
  return {q:`<p class="mut">איך אומרים את זה באנגלית?</p><div class="q">${esc(s.h)}</div>`,opts:o,ans:s.e,ltr:true}}
 if(it.type==='real')return {q:`<p class="mut">${esc(s.c)}</p><div class="row">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${esc(s.e)}</div></div><p class="mut" style="margin-top:10px">מה הוא באמת התכוון?</p>`,opts:s.o,ans:s.o[0],ltr:false};
 if(it.type==='word'){const W=window.WORDS,en=hashS(it.key+(S?S.i:''))%2===0;const same=W.filter(x=>x!==s&&x.g===s.g),other=W.filter(x=>x!==s);const r=seeded(it.key+'x');const o=[s];let g=0;while(o.length<3&&g++<50){const src=o.length===1&&same.length?same:other;const x=src[Math.floor(r()*src.length)];if(!o.includes(x))o.push(x)}
  return en?{q:`<div class="row">${playBtn(s.e)}<div class="q ltr" style="flex:1;margin:0">${esc(s.e)}</div></div><p class="mut">מה המילה אומרת?</p>`,opts:o.map(x=>x.h),ans:s.h,ltr:false}:{q:`<p class="mut">איך אומרים באנגלית?</p><div class="q">${esc(s.h)}</div>`,opts:o.map(x=>x.e),ans:s.e,ltr:true}}
 return null}
function fbX(it){const s=it.src;
 if(it.type==='time'){const c=toolTime(TM[it.t]);return `<p><b>${esc(TL[c])}</b></p><div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1">${esc(s.e)}</div></div><p class="mut small">${esc(s.h)}</p><p>${fmt(TM[it.t].name+': '+TM[it.t].goal)}</p>${bdHTML(s.e)}`}
 if(it.type==='chunk'){const t=TM[it.t];const ex=t.examples.find(e=>bd(e.e).some(([k])=>k===s.e));return `<div class="row">${playBtn(s.e.replace(/…/g,''))}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(s.e)}</div></div><p>${esc(s.h)}</p>${s.n?`<p class="mut">${fmt(s.n)}</p>`:''}${ex?`<p class="mut small">בתוך משפט:</p><div class="row">${playBtn(ex.e)}<div class="ltr" style="flex:1">${esc(ex.e)}</div></div><p class="mut small">${esc(ex.h)}</p>`:''}`}
 if(it.type==='real')return `<p>${fmt(s.y)}</p>`;
 if(it.type==='word')return `<div class="row">${playBtn(s.e)}<div class="ltr" style="flex:1;font-size:18px">${esc(s.e)}</div></div><p>${esc(s.h)}</p>${s.n?`<p class="mut">${fmt(s.n)}</p>`:''}`;
 return ''}
function dictHTML(it){const s=it.src;it._done=false;setTimeout(()=>{if(S&&S.items[S.i]===it)say(s.e)},350);
 return `<p class="mut">הקשב, וכתוב בדיוק מה שמעת:</p><div class="row"><button class="btn" data-say="${esc(s.e)}">השמע שוב</button><button class="btn2" data-act="slow" data-s="${esc(s.e)}">לאט</button></div>
 <textarea id="sp" rows="2" dir="ltr" placeholder="Type what you heard" autocomplete="off" autocapitalize="sentences" spellcheck="false" style="margin-top:10px"></textarea><div id="err" class="small" style="color:var(--red)"></div><button class="btn" data-act="dcheck">בדוק</button><div id="fb"></div>`}
function dcheck(){const it=S.items[S.i];if(it._done)return;const f=$('#sp'),v=(f.value||'').trim();if(!v){$('#err').textContent='כתוב מה שמעת קודם.';return}
 const acc=[it.src.e].concat(arr(it.src.a));const ok=acc.some(a=>same(a,v));it._done=true;f.disabled=true;finish(it,ok);
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון! שמעת כל מילה.':'כמעט. הנה מה שנאמר:'}</h3>${ok?'':diffHTML(v,acc)}<div class="row" style="margin-top:10px">${playBtn(it.src.e)}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(it.src.e)}</div></div><p class="mut">${esc(it.src.h)}</p>${bdHTML(it.src.e)}${nextBtn}</div>`}
function transHTML(it){const x=it.src;it._done=false;
 return `<p class="mut">${esc(x.how)}:</p><div class="row">${playBtn(x.from.text)}<div class="q ltr" style="flex:1;margin:0">${esc(x.from.text)}</div></div>${carsHTML(x.from.cars)}
 <div class="row" style="align-items:flex-start;margin-top:10px;flex-wrap:nowrap"><textarea id="sp" rows="2" dir="ltr" placeholder="Your sentence" autocomplete="off" autocapitalize="sentences" spellcheck="false"></textarea>${micBtn('sp')}</div><div id="err" class="small" style="color:var(--red)"></div><button class="btn" data-act="trcheck">בדוק</button><div id="fb"></div>`}
function trcheck(){const it=S.items[S.i];if(it._done)return;const f=$('#sp'),v=(f.value||'').trim();if(!v){$('#err').textContent='כתוב או הכתב את המשפט קודם.';return}
 if(MICUSED)markSpoken(it);const x=it.src,ok=same(x.to.text,v);it._done=true;f.disabled=true;finish(it,ok);const E=ESTR[x.target];
 $('#fb').innerHTML=`<div class="fb ${ok?'ok':'no'}"><h3>${ok?'נכון!':'כמעט. הנה המשפט וההסבר:'}</h3>${ok?'':diffHTML(v,[x.to.text])}<div class="row" style="margin-top:10px">${playBtn(x.to.text)}<div class="ltr" style="flex:1;font-size:18px;color:var(--teal)">${esc(x.to.text)}</div></div>${carsHTML(x.to.cars)}
 <h3 style="margin-top:10px">מה השתנה</h3><p>${fmt((x.task==='neg'||x.task==='q'?'':'המבנה: '+E.n+' ('+E.s+'). ')+x.to.rule)}</p>${bdHTML(x.to.text)}<button class="btn2 wide" data-act="spoke1">אמרתי את המשפט הנכון בקול</button>${nextBtn}</div>`}

/* ---------- the lab: a hub for the tools and games ---------- */
const labCard=(h,t,d)=>`<a href="#${h}" class="card labc" style="display:block;text-decoration:none;color:var(--ink)"><h3 style="margin:0">${t}</h3><p class="mut small" style="margin:4px 0 0">${d}</p></a>`;
const labMode=(m,t,d)=>`<button class="card labc" style="text-align:right;width:100%" data-act="start" data-mode="${m}" data-title="${esc(t)}"><b>${esc(t)}</b><br><span class="mut small">${esc(d)}</span></button>`;
function vLab(){return `<section class="band"><h1>המעבדה</h1><p class="mut">משחקים וכלים שמשלימים את היחידות: לבנות משפטים בעצמך, לשמוע אנגלית אמיתית, ולדבר בחופשיות. הכול מותאם ליחידות שאתה עובד עליהן.</p>
 <h2>לחשוב ולבנות</h2><div class="labg">${labCard('compass','מצפן הדקדוק','מה רוצים להגיד? המצפן בונה את הרכבת, ומסביר כל קרון.')}${labMode('trans','מכונת ההמרה','הפוך משפט לשלילה, לשאלה או לזמן אחר.')}${labMode('timeline','ציר הזמן','איפה המשפט על ציר הזמן? הבנה של זמנים בלי מונחים.')}${labMode('chunks','צייד הגושים','איזה גוש מוכן אומר את מה שרצית?')}</div>
 <h2 style="margin-top:18px">לשמוע</h2><div class="labg">${labCard('listen','האזנה','שיחות קצרות בקצב טבעי, ודיבור מהיר: gonna, wanna, didja.')}${HAS_TTS?labMode('dict','הכתבה','שומעים משפט וכותבים אותו בדיוק.'):''}${labCard('sounds','צלילים והגייה','th, w, ship מול sheep, הדגשה, can מול can\'t.')}${labMode('real','מה הוא באמת התכוון','ביטויים שהמשמעות שלהם שונה מהמילים.')}</div>
 <h2 style="margin-top:18px">לדבר חופשי</h2><div class="labg">${labCard('sixty','60 שניות','נושא אחד, דקה אחת, בלי לעצור. ובסוף מדדים של שטף.')}${labCard('debate','דיבייט','טוענים בעד או נגד, והמאמן טוען הפוך.')}${labCard('record','ההקלטה החודשית','דקה אחת בחודש, כדי לשמוע איך הדיבור שלך משתנה.')}${labCard('ladder','סולם הביטחון','12 אתגרים אמיתיים, מדיבור לבד ועד ראיון באנגלית.')}</div>
 <h2 style="margin-top:18px">מילים</h2><div class="labg">${labCard('words','100 המילים','המילים הכי שימושיות באנגלית, עם תרגול.')}</div></section>`}

/* ---------- the grammar compass ---------- */
let CMP={st:'ps',f:'+',si:1,vi:0};
function vCompass(){if(CMP.st==='ppc'&&!DURV.includes(CMP.vi))CMP.vi=0;const r=conj(CMP.st,CMP.f,CMP.si,CMP.vi),E=ESTR[CMP.st],u=UM[E.u];const tl=ENG_TOOL(CMP.st);
 const chips=(k,list)=>`<div class="filters" role="group" style="flex-wrap:wrap">${list.map(([v,l])=>`<button data-act="cmp" data-k="${k}" data-v="${v}" aria-pressed="${String(CMP[k])===String(v)}">${fmt(l)}</button>`).join('')}</div>`;
 return `<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>מצפן הדקדוק</h1><p class="mut">לא מתחילים מהדקדוק. מתחילים ממה שרוצים להגיד, והמצפן אומר אילו קרונות צריך ולמה.</p>
 <h3>1. מה אתה רוצה להגיד?</h3>${chips('st',ESTR_ORDER.map(k=>[k,ESTR[k].n]))}
 <h3>2. איך?</h3>${chips('f',[['+','חיוב'],['-','שלילה'],['?','שאלה']])}
 <h3>3. מי?</h3>${chips('si',ESUBJ.map((s,i)=>[i,s.w]))}
 <h3>4. איזה פועל?</h3>${chips('vi',EVERB.map((v,i)=>[i,v.b+' · '+v.h]).filter(([i])=>CMP.st!=='ppc'||DURV.includes(i)))}
 <div class="card" style="border-color:var(--teal)"><div class="mut small"><bdi dir="ltr">${esc(E.s)}</bdi> · ${esc(EFORM[CMP.f])}</div>${carsHTML(r.cars)}
 <div class="row">${playBtn(r.text)}<div class="ltr" style="flex:1;font-size:20px;color:var(--teal)">${esc(r.text)}</div></div>
 <p style="margin-top:10px">${fmt(r.rule)}</p>${bdHTML(r.text)}
 ${u?`<a href="#unit-${u.id}" style="color:var(--sky)">היחידה שמלמדת את זה: ${esc(u.title)}</a>`:'<p class="mut small">היחידה שמלמדת את זה עוד בבנייה.</p>'}
 ${tl?`<button class="btn2 wide" style="margin-top:10px" data-act="start" data-mode="trans" data-tool="${tl}" data-title="מכונת ההמרה">תרגל את המבנה הזה במכונת ההמרה</button>`:''}</div></section>`}

/* ---------- pronunciation ---------- */
let SND=null;
function vSounds(){return `<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>צלילים והגייה</h1><p class="mut">הצלילים והדפוסים שהכי קשים לדוברי עברית. בכל נושא: מה קורה, איך עושים את זה עם הפה, זוגות מילים להשוואה, ותרגיל ״איזו מילה שמעת?״.</p>
 ${window.SOUNDS.map(s=>`<a href="#sound-${s.id}" class="card" style="display:block;text-decoration:none;color:var(--ink)"><div class="row" style="justify-content:space-between"><h2 style="margin:0">${fmt(s.t)}</h2><span class="chip en">${esc(s.s)}</span></div>${P.snd[s.id]!=null?`<p class="mut small" style="margin:4px 0 0">השיא שלך בתרגיל: ${P.snd[s.id]}/10</p>`:''}</a>`).join('')}</section>`}
function soundRound(s){const r=Math.random;if(s.pairs){const p=s.pairs[Math.floor(r()*s.pairs.length)];const w=p[Math.floor(r()*2)];return {w,opts:p.slice(),ans:w}}
 const ks=Object.keys(s.groups);const k=ks[Math.floor(r()*ks.length)];const g=s.groups[k];const w=g[Math.floor(r()*g.length)];return {w,opts:ks,ans:k}}
function vSound(id){const s=window.SOUNDS.find(x=>x.id===id);if(!s)return vSounds();if(!SND||SND.id!==id)SND={id,n:0,ok:0,cur:null,done:false};
 const GL={t:'t',d:'d',id:'״איד״',s:'s',z:'z',iz:'״איז״'};
 let drill='';
 if(SND.done)drill=`<div class="card"><h3>${SND.ok}/10</h3><p>${SND.ok>=9?'מצוין: האוזן שלך כבר מבחינה בין הצלילים.':SND.ok>=7?'טוב מאוד. עוד סבב או שניים, והאוזן תתרגל לגמרי.':'זה בדיוק הצליל שכדאי לתרגל. הקשב שוב לזוגות למעלה, ונסה סבב נוסף.'}</p><button class="btn wide" data-act="sdrill">סבב חדש</button></div>`;
 else if(SND.cur){const c=SND.cur;drill=`<div class="card"><p class="mut">שאלה ${SND.n+1} מתוך 10 · ${s.pairs?'איזו מילה שמעת?':'איך נשמעת הסיומת?'}</p><button class="btn" data-act="splay">השמע שוב</button><div class="opts" id="opts">${c.opts.map(o=>`<button class="${s.pairs?'ltr':''}" data-act="sans" data-v="${esc(o)}">${s.pairs?esc(o):esc(GL[o]||o)}</button>`).join('')}</div><div id="fb"></div></div>`}
 else drill=`<button class="btn wide" data-act="sdrill">התחל תרגיל: 10 שאלות</button>`;
 return `<section class="band"><div class="kicker"><a href="#sounds" style="color:var(--sky)">צלילים והגייה</a></div><h1>${fmt(s.t)}</h1>
 ${s.d.map(p=>`<p>${fmt(p)}</p>`).join('')}<div class="card"><h3>איך עושים את זה</h3><p style="margin:0">${fmt(s.tip)}</p></div>
 ${s.pairs?`<h2>זוגות להשוואה</h2>${s.pairs.map(p=>`<div class="pair2"><div class="row">${playBtn(p[0])}<span class="ltr">${esc(p[0])}</span></div><div class="row">${playBtn(p[1])}<span class="ltr">${esc(p[1])}</span></div></div>`).join('')}`:`<h2>לפי הצליל</h2>${Object.keys(s.groups).map(k=>`<div class="card"><h3 style="margin:0 0 6px">${esc(GL[k]||k)}</h3><div class="row" style="flex-wrap:wrap">${s.groups[k].map(w=>`<button class="chip" data-say="${esc(w)}"><bdi dir="ltr">${esc(w)}</bdi></button>`).join('')}</div></div>`).join('')}`}
 <h2 style="margin-top:18px">תרגיל: איזו מילה שמעת?</h2>${drill}
 <h2 style="margin-top:18px">אמור בקול</h2><p class="mut small">הקשב, ואמור אחרי. עם מיקרופון וחיבור לאינטרנט, המכשיר כותב מה הוא שמע.</p>
 ${s.say.map((w,i)=>`<div class="ex">${playBtn(w)}<div class="t"><div class="e">${esc(w)}</div><div class="row" style="flex-wrap:nowrap;margin-top:4px"><input id="sy${i}" dir="ltr" placeholder="…" style="flex:1" autocomplete="off">${micBtn('sy'+i)}<button class="ghost small" data-act="scheck2" data-i="${i}" data-w="${esc(w)}">בדוק</button></div><div class="small" id="syr${i}"></div></div></div>`).join('')}
 <div class="card"><h3>משפט לתרגול</h3><div class="row">${playBtn(s.tw)}<button class="btn2" data-act="slow" data-s="${esc(s.tw)}">לאט</button><div class="ltr" style="flex:1">${esc(s.tw)}</div></div></div></section>`}
function soundAns(v){const c=SND&&SND.cur;if(!c||c.done)return;c.done=true;const ok=v===c.ans;if(ok)SND.ok++;SND.n++;
 document.querySelectorAll('#opts button').forEach(b=>{b.disabled=true;if(b.dataset.v===c.ans)b.classList.add('ok');else if(b.dataset.v===v)b.classList.add('no')});
 const s=window.SOUNDS.find(x=>x.id===SND.id);
 $('#fb').innerHTML=`<p style="margin-top:8px">${ok?'נכון!':'לא בדיוק.'} נאמר: <bdi dir="ltr"><b>${esc(c.w)}</b></bdi> ${playBtn(c.w)}</p><button class="btn wide" data-act="snext">${SND.n>=10?'לתוצאה':'הבא'}</button>`;
 if(SND.n>=10){P.snd[s.id]=Math.max(P.snd[s.id]||0,SND.ok);markDay();addXP(SND.ok*3);gameAct('sounds')}}

/* ---------- listening ---------- */
let LST=null;
function vListen(){const w=Math.max(1,curUnit().world);const L=window.LISTEN;
 return `<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>האזנה</h1><p class="mut">אנגלית בקצב טבעי. קודם מקשיבים בלי טקסט, עונים, ורק אז רואים מה נאמר. ההקראה של המכשיר לא מושלמת, אבל היא מתרגלת את האוזן לקצב ולחיבורים בין מילים.</p>
 <h2>שיחות קצרות</h2>${[1,2,3,4,5,6].map(lv=>{const items=L.map((x,i)=>[x,i]).filter(([x])=>x.lv===lv);return `<h3 style="margin:14px 0 4px">עולם ${lv}${lv>w+1?' <span class="mut small">· מתקדם בשבילך כרגע</span>':''}</h3>`+items.map(([x,i])=>`<a href="#listen-${i}" class="unit${P.lst[i]?' ready':''}" style="text-decoration:none"><span>${esc(x.t)}</span><span class="small mut">${P.lst[i]?'✓':''}</span></a>`).join('')}).join('')}
 <h2 style="margin-top:20px">דיבור מהיר</h2><p class="mut">ככה מילים נדבקות זו לזו בשיחה אמיתית. הקשב, נסה לזהות מה נאמר, ואז לחץ ״מה נאמר?״.</p>
 ${window.FAST.map((x,i)=>`<div class="ex">${playBtn(x.e)}<div class="t"><div class="e">${esc(x.r)}</div><div class="fastrev" id="fr${i}" hidden><div class="ltr">${esc(x.e)}</div><div class="ltr mut small">= ${esc(x.f)}</div><div class="h">${esc(x.h)}</div><div class="n">${fmt(x.n)}</div></div><button class="ghost small" style="min-height:36px;padding:2px 10px;margin-top:4px" data-act="frev" data-i="${i}">מה נאמר?</button></div></div>`).join('')}</section>`}
function engVoices(){if(!HAS_TTS)return [];let v=[];try{v=speechSynthesis.getVoices()||[]}catch(e){}const on=navigator.onLine!==false;const en=v.filter(x=>/^en/i.test(x.lang)&&(on||x.localService));const us=en.filter(x=>/^en[-_]US/i.test(x.lang));const o=us.concat(en.filter(x=>!us.includes(x)));return o}
function sayLines(lines,slow){if(!HAS_TTS){toast('ההקראה לא זמינה בדפדפן הזה.');return}try{speechSynthesis.cancel();const vs=engVoices();lines.forEach(l=>{const u=new SpeechSynthesisUtterance(l.e);u.lang='en-US';const v=vs.length?vs[l.w==='A'?0:Math.min(1,vs.length-1)]:null;if(v)u.voice=v;u.rate=slow||rate<1?0.75:1;if(l.w!=='A'&&vs.length<2)u.pitch=0.75;speechSynthesis.speak(u)})}catch(e){toast('ההקראה לא זמינה כאן.')}}
function vListenItem(i){const x=window.LISTEN[i];if(!x)return vListen();if(!LST||LST.i!==i)LST={i,ans:null,opts:shuffle(x.o.slice())};const done=LST.ans!=null;
 return `<section class="band"><div class="kicker"><a href="#listen" style="color:var(--sky)">האזנה</a> · עולם ${x.lv}</div><h1>${esc(x.t)}</h1>
 <div class="row"><button class="btn" data-act="lplay">השמע את השיחה</button><button class="btn2" data-act="lslow">לאט</button></div>
 <div class="card"><p><b>${esc(x.q)}</b></p><div class="opts" id="opts">${LST.opts.map(o=>`<button data-act="lans" data-v="${esc(o)}" ${done?'disabled':''} class="${done&&o===x.o[0]?'ok':done&&o===LST.ans?'no':''}">${esc(o)}</button>`).join('')}</div>
 ${done?`<div class="fb ${LST.ans===x.o[0]?'ok':'no'}"><h3>${LST.ans===x.o[0]?'נכון!':'לא בדיוק. הנה מה שנאמר:'}</h3><p>${fmt(x.y)}</p></div><h3 style="margin-top:12px">מה נאמר</h3>${x.lines.map(l=>`<div class="bubble ${l.w==='A'?'them':'me'}"><div class="ltr">${esc(l.e)}</div><div class="small mut">${esc(l.h)}</div><div style="margin-top:4px">${playBtn(l.e)}</div></div>`).join('')}
 ${(()=>{const L=window.LISTEN,ord=L.map((x,j)=>j).sort((a,b)=>L[a].lv-L[b].lv||a-b),nx=ord[ord.indexOf(i)+1];return nx!=null?`<a href="#listen-${nx}" class="btn" style="display:block;text-align:center;padding:12px;border-radius:12px;text-decoration:none;margin-top:12px">לשיחה הבאה</a>`:''})()}`:'<p class="mut small">אפשר להשמיע כמה פעמים שצריך. הטקסט יופיע אחרי שתענה.</p>'}</div></section>`}

/* ---------- 100 words ---------- */
function vWords(){const G=[...new Set(window.WORDS.map(w=>w.g))];
 return `<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>100 המילים</h1><p class="mut">המילים שמופיעות הכי הרבה בשיחה. עם המילים האלה, ועם הרכבת, כבר אפשר להגיד הרבה מאוד.</p>
 <button class="btn wide" data-act="start" data-mode="words" data-title="100 המילים">תרגל 15 מילים</button>
 ${G.map(g=>`<h2 style="margin-top:18px">${esc(g)}</h2>${window.WORDS.filter(w=>w.g===g).map(w=>`<div class="ex">${playBtn(w.e)}<div class="t"><div class="e">${esc(w.e)}</div><div class="h">${esc(w.h)}</div>${w.n?`<div class="n">${fmt(w.n)}</div>`:''}</div></div>`).join('')}`).join('')}</section>`}

/* ---------- continuous speech recognition, for 60 seconds and the monthly recording ---------- */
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
let SX=null,SXT=null;
function sixtyPool(){const w=curUnit().world;return window.SIXTY.map((x,i)=>[x,i]).filter(([x])=>x.w>=Math.max(0,w-1)&&x.w<=w+1).map(([,i])=>i)}
function vSixty(){if(!SX){const p=sixtyPool();SX={i:p[Math.floor(Math.random()*p.length)]||0,stage:'pick',txt:'',t0:0,secs:0,fb:null,busy:false}}const x=window.SIXTY[SX.i];
 let h=`<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>60 שניות</h1><p class="mut">נושא אחד, דקה אחת. המטרה: לא לעצור. אם חסרה מילה, אמור את זה במילים אחרות והמשך. בסוף רואים כמה מילים אמרת, ועם המאמן AI גם משוב.</p>
 <div class="card"><div class="ltr" style="font-size:19px">${esc(x.e)}</div><p class="mut" style="margin:6px 0">${esc(x.h)}</p><p class="small" style="margin:0">רמז לפתיחה: <bdi dir="ltr">${esc(x.tip)}</bdi></p></div>`;
 if(SX.stage==='pick')h+=`<div class="grid2"><button class="btn" data-act="sxstart">התחל דקה</button><button class="btn2" data-act="sxnew">נושא אחר</button></div><p class="mut small" style="margin-top:8px">${HAS_SR?'המכשיר יכתוב את מה שאתה אומר (צריך אינטרנט). אפשר גם להקליד.':'אין כאן זיהוי דיבור: דבר בקול, והקלד בקצרה מה אמרת, או השתמש במיקרופון של המקלדת.'}</p>`;
 if(SX.stage==='run')h+=`<div class="sxclock" id="sxc">60</div><div class="bar"><i id="sxb" style="width:100%"></i></div><textarea id="sxt" rows="6" dir="ltr" placeholder="Speak, or type here" style="margin-top:10px">${esc(SX.txt)}</textarea><button class="btn wide" style="margin-top:8px" data-act="sxstop">סיימתי</button>`;
 if(SX.stage==='done'){const m=fluency(SX.txt,SX.secs);h+=`<h2>התוצאה</h2>${fluHTML(m)}<div class="card"><h3>מה אמרת</h3><div class="ltr">${esc(SX.txt||'—')}</div></div>
  ${SX.fb?missionFbHTML(SX.fb,null):SX.busy?'<p class="mut">המאמן קורא…</p>':`<button class="btn wide needai" data-act="sxfb">קבל משוב מהמאמן</button><p class="mut small noai">עם מאמן AI פעיל תקבל כאן משוב על השטף והדקדוק.</p>`}
  <div class="grid2" style="margin-top:10px"><button class="btn" data-act="sxagain">עוד דקה</button><button class="btn2" data-act="sxnew">נושא אחר</button></div>`}
 const hist=(P.flu||[]).filter(r=>r.k==='60').slice(-5);
 if(hist.length)h+=`<h2 style="margin-top:20px">הדקות האחרונות שלך</h2>${hist.map(r=>{const d=new Date(r.t);return `<div class="row" style="justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--line)"><span class="small">${d.getDate()}.${d.getMonth()+1}</span><span class="small">${r.w} מילים · ${r.wpm} בדקה</span></div>`}).join('')}`;
 return h+'</section>'}
function sxStart(){SX.stage='run';SX.txt='';SX.t0=Date.now();SX.fb=null;render();const f=$('#sxt');
 srStart(t=>{SX.txt=t;const g=$('#sxt');if(g)g.value=t});
 if(f)f.addEventListener('input',()=>{SX.txt=f.value});
 clearInterval(SXT);SXT=setInterval(()=>{const left=Math.max(0,60-(Date.now()-SX.t0)/1000);const c=$('#sxc'),b=$('#sxb');if(c)c.textContent=Math.ceil(left);if(b)b.style.width=(100*left/60)+'%';if(left<=0)sxStop()},250)}
function sxStop(){if(!SX||SX.stage!=='run')return;clearInterval(SXT);SXT=null;srStop();const f=$('#sxt');if(f)SX.txt=f.value.trim();SX.secs=Math.min(60,(Date.now()-SX.t0)/1000);SX.stage='done';
 const m=fluency(SX.txt,SX.secs);if(m.w>0){P.flu=(P.flu||[]).concat([{t:Date.now(),k:'60',w:m.w,wpm:m.wpm,u:m.u,f:m.f}]).slice(-100);markDay();addXP(30);gameAct('sixty')}render()}
async function sxFeedback(){const x=window.SIXTY[SX.i];SX.busy=true;render();try{SX.fb=await aiJSON(fluPrompt(x.e,SX.txt,curUnit().world))}catch(e){toast(aiErr(e))}SX.busy=false;render()}
function labStop(){if(SX&&SX.stage==='run')SX.stage='pick';if(RC&&RC.stage==='run')RC.stage='idle';if(SXT){clearInterval(SXT);SXT=null}srStop();if(RC&&RC.mr&&RC.mr.state==='recording'){try{RC.mr.stop()}catch(e){}}if(RC&&RC.tm){clearInterval(RC.tm);RC.tm=null}}

/* ---------- the monthly recording ---------- */
const RECP={e:"Talk for one minute about yourself: who you are, what you do, what you did this week, and what you're planning next.",h:"דבר דקה על עצמך: מי אתה, במה אתה עוסק, מה עשית השבוע, ומה אתה מתכנן להמשך."};
const AUD_DB='fluent-quest-audio';
function audDB(){return new Promise(res=>{try{const r=indexedDB.open(AUD_DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('rec');r.onsuccess=()=>res(r.result);r.onerror=r.onblocked=()=>res(null)}catch(e){res(null)}})}
async function audPut(k,v){const d=await audDB();if(!d)return false;return new Promise(res=>{try{const tx=d.transaction('rec','readwrite');tx.objectStore('rec').put(v,k);tx.oncomplete=()=>res(true);tx.onerror=tx.onabort=()=>res(false)}catch(e){res(false)}})}
async function audGet(k){const d=await audDB();if(!d)return null;return new Promise(res=>{try{const q=d.transaction('rec').objectStore('rec').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
const monthKey=()=>today().slice(0,7);
const MONTHS=['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];
const monthName=m=>MONTHS[(+m.slice(5,7))-1]+' '+m.slice(0,4);
let RC=null;
const CAN_REC=!!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
function vRecord(){if(!RC)RC={stage:'idle',txt:'',secs:0,url:null,blob:null,type:'',t0:0};const m=monthKey(),has=(P.recs||[]).find(r=>r.m===m);
 let h=`<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>ההקלטה החודשית</h1><p class="mut">פעם בחודש, דקה אחת, על אותו נושא. כך שומעים ורואים איך הדיבור שלך משתנה: יותר מילים, פחות עצירות, יותר מבנים.</p>
 <div class="card"><div class="ltr" style="font-size:18px">${esc(RECP.e)}</div><p class="mut" style="margin:6px 0 0">${esc(RECP.h)}</p></div>`;
 if(RC.stage==='idle')h+=`<p>${has?'כבר הקלטת החודש. אפשר להקליט שוב, וההקלטה החדשה תחליף את הקודמת.':'ההקלטה של '+monthName(m)+' עוד לא נעשתה.'}</p><button class="btn wide" data-act="rcstart">${has?'הקלט שוב':'התחל להקליט'}</button>${CAN_REC?'':'<p class="mut small" style="margin-top:8px">הדפדפן הזה לא מקליט קול. אפשר לדבר ולהקליד את מה שאמרת, והמדדים יישמרו.</p>'}`;
 if(RC.stage==='run')h+=`<div class="sxclock" id="rcc">60</div><div class="bar"><i id="rcb" style="width:100%"></i></div><p class="mut small">${CAN_REC?'מקליט…':''} ${HAS_SR?'המכשיר כותב את מה שאתה אומר.':''}</p><textarea id="rct" rows="5" dir="ltr" placeholder="Transcript (you can type)">${esc(RC.txt)}</textarea><button class="btn wide" style="margin-top:8px" data-act="rcstop">סיימתי</button>`;
 if(RC.stage==='review'){const mm=fluency(RC.txt,RC.secs);h+=`${RC.url?`<audio controls src="${RC.url}" style="width:100%;margin:8px 0"></audio>`:''}<label for="rct" class="mut small">מה אמרת (אפשר לתקן את מה שהמכשיר כתב, כדי שהמדדים יהיו מדויקים)</label><textarea id="rct" rows="5" dir="ltr">${esc(RC.txt)}</textarea>${fluHTML(mm)}<div class="grid2"><button class="btn" data-act="rcsave">שמור את ההקלטה</button><button class="btn2" data-act="rcdrop">בטל</button></div>`}
 const list=(P.recs||[]).slice().sort((a,b)=>a.m<b.m?-1:1);
 if(list.length){const mx=Math.max(1,...list.map(r=>r.wpm));h+=`<h2 style="margin-top:20px">לאורך החודשים</h2>${list.map(r=>`<div class="card"><div class="row" style="justify-content:space-between"><b>${esc(monthName(r.m))}</b><button class="ghost small" data-act="rcplay" data-m="${r.m}">השמע</button></div><div class="mut small">${r.w} מילים · ${r.wpm} בדקה · ${r.u}% מילים שונות · ${r.f} ״אממ״</div><div class="bar" style="margin-top:6px"><i style="width:${Math.round(100*r.wpm/mx)}%"></i></div><div id="rca-${r.m}"></div></div>`).join('')}
  ${list.length>1?`<p>מהחודש הראשון לאחרון: ${list[list.length-1].wpm-list[0].wpm>=0?'+':''}${list[list.length-1].wpm-list[0].wpm} מילים בדקה.</p>`:''}<p class="mut small">ההקלטות נשמרות רק בטלפון הזה, ולא נכנסות לקובץ הגיבוי. המדדים כן נשמרים בהתקדמות.</p>`}
 return h+'</section>'}
async function rcStart(){RC={stage:'run',txt:'',secs:0,url:null,blob:null,type:'',t0:Date.now(),chunks:[]};
 if(CAN_REC){try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);RC.mr=mr;RC.st=st;mr.ondataavailable=e=>{if(e.data&&e.data.size)RC.chunks.push(e.data)};mr.onstop=()=>{try{st.getTracks().forEach(t=>t.stop())}catch(e){}if(RC.chunks.length){RC.blob=new Blob(RC.chunks,{type:mr.mimeType||'audio/webm'});RC.type=RC.blob.type;RC.url=URL.createObjectURL(RC.blob)}if(RC.stage==='review')render()};mr.start()}catch(e){toast('לא הצלחתי להקליט. אפשר לאשר את המיקרופון בהגדרות האתר, או להקליד.')}}
 render();srStart(t=>{RC.txt=t;const g=$('#rct');if(g)g.value=t});const f=$('#rct');if(f)f.addEventListener('input',()=>{RC.txt=f.value});
 RC.tm=setInterval(()=>{const left=Math.max(0,60-(Date.now()-RC.t0)/1000);const c=$('#rcc'),b=$('#rcb');if(c)c.textContent=Math.ceil(left);if(b)b.style.width=(100*left/60)+'%';if(left<=0)rcStop()},250)}
function rcStop(){if(!RC||RC.stage!=='run')return;clearInterval(RC.tm);RC.tm=null;srStop();const f=$('#rct');if(f)RC.txt=f.value.trim();RC.secs=Math.min(60,(Date.now()-RC.t0)/1000);RC.stage='review';if(RC.mr&&RC.mr.state==='recording'){try{RC.mr.stop()}catch(e){}}render()}
async function rcSave(){const f=$('#rct');if(f)RC.txt=f.value.trim();const m=monthKey(),mm=fluency(RC.txt,RC.secs);if(!mm.w&&!RC.blob){$('#rct').focus();toast('אין מה לשמור: לא נקלט דיבור ולא נכתב טקסט.');return}
 const first=!(P.recs||[]).some(r=>r.m===m);if(RC.blob)await audPut(m,{blob:RC.blob,type:RC.type,t:Date.now()});
 P.recs=(P.recs||[]).filter(r=>r.m!==m).concat([{m,t:Date.now(),w:mm.w,wpm:mm.wpm,u:mm.u,f:mm.f,txt:RC.txt.slice(0,2000)}]);markDay();if(first)addXP(100);gameAct('record');RC={stage:'idle',txt:''};render();toast('ההקלטה של '+monthName(m)+' נשמרה.')}
async function rcPlay(m,el){const box=document.getElementById('rca-'+m);const a=await audGet(m);if(!box)return;if(!a||!a.blob){box.innerHTML='<p class="mut small">אין הקלטת קול לחודש הזה בטלפון הזה (נשמרו רק המדדים).</p>';return}box.innerHTML=`<audio controls autoplay src="${URL.createObjectURL(a.blob)}" style="width:100%;margin-top:6px"></audio>`}

/* ---------- debate ---------- */
let DB=null;
function vDebate(){const w=curUnit().world;const D=window.DEBATE;
 if(!DB||DB.stage==='pick')return `<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>דיבייט</h1><p class="mut">בוחרים נושא וצד. עם המאמן AI הוא טוען את הצד השני, שלושה סבבים, ובסוף משוב. בלי המאמן: בונים טיעון בעצמך ומשווים לטיעונים לדוגמה.</p>
  ${D.map((d,i)=>[d,i]).filter(([d])=>d.w<=w+2).map(([d,i])=>`<button class="card" style="width:100%;text-align:right" data-act="dbpick" data-i="${i}"><div class="ltr">${esc(d.e)}</div><div class="mut small">${esc(d.h)}</div></button>`).join('')}
  <h2 style="margin-top:18px">ביטויים לדיבייט</h2>${window.DEBATE_PHRASES.map(p=>`<div class="ex">${playBtn(p.e.replace(/…/g,''))}<div class="t"><div class="e">${esc(p.e)}</div><div class="h">${esc(p.h)}</div></div></div>`).join('')}</section>`;
 const d=D[DB.i];let h=`<section class="band"><div class="kicker"><a href="#debate" data-act="dbback" style="color:var(--sky)">דיבייט</a></div><h1 class="ltr" style="font-size:22px">${esc(d.e)}</h1><p class="mut">${esc(d.h)}</p>`;
 if(DB.stage==='side')return h+`<p>באיזה צד אתה?</p><div class="grid2"><button class="btn" data-act="dbside" data-v="pro">בעד</button><button class="btn2" data-act="dbside" data-v="con">נגד</button></div></section>`;
 const mine=DB.side==='pro'?d.pro:d.con,theirs=DB.side==='pro'?d.con:d.pro;
 if(DB.offline){h+=`<p>אתה <b>${DB.side==='pro'?'בעד':'נגד'}</b>. בנה טיעון בשלושה חלקים, בקול או בכתב:</p>
  ${[['טענה וסיבה','In my opinion, … The main reason is that …'],['דוגמה','For example, …'],['תשובה לצד השני','I see your point, but …']].map(([l,ph],k)=>`<label class="mut small" for="db${k}">${esc(l)}</label><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea id="db${k}" rows="2" dir="ltr" placeholder="${esc(ph)}">${esc(DB.mine[k]||'')}</textarea>${micBtn('db'+k)}</div>`).join('')}
  ${DB.shown?`<div class="card"><h3>טיעונים לדוגמה בעד הצד שלך</h3>${mine.map(a=>`<div class="row">${playBtn(a)}<div class="ltr" style="flex:1">${esc(a)}</div></div>`).join('')}<h3 style="margin-top:10px">מה הצד השני יגיד</h3>${theirs.map(a=>`<div class="row">${playBtn(a)}<div class="ltr" style="flex:1">${esc(a)}</div></div>`).join('')}<p class="mut small">נסה לענות בקול על כל טיעון של הצד השני עם I see your point, but…</p></div><button class="btn2 wide" data-act="dbback">נושא אחר</button>`:`<button class="btn wide" style="margin-top:8px" data-act="dbsave">סיימתי, הראה טיעונים לדוגמה</button>`}</section>`;return h}
 h+=`<div id="chat">${DB.log.map(m=>`<div class="bubble ${m.r==='them'?'them':'me'}">${esc(m.t)}${m.r==='them'?`<div style="margin-top:4px">${playBtn(m.t)}</div>`:''}</div>`).join('')}${DB.busy?'<p class="mut small">המאמן מנסח תשובה…</p>':''}</div>`;
 if(DB.n<3&&!DB.busy&&DB.log.length)h+=`<div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea id="dbA" rows="3" dir="ltr" placeholder="Your argument"></textarea>${micBtn('dbA')}</div><div id="err" class="small" style="color:var(--red)"></div><button class="btn wide" style="margin-top:8px" data-act="dbsend">שלח</button><p class="mut small">סבב ${DB.n+1} מתוך 3. ${esc(window.DEBATE_PHRASES[DB.n%8].e)}</p>`;
 if(DB.n>=3&&!DB.fb&&!DB.busy)h+=`<button class="btn wide" data-act="dbfb">קבל משוב מפורט</button>`;
 if(DB.fb)h+=missionFbHTML(DB.fb,null)+`<button class="btn2 wide" style="margin-top:10px" data-act="dbback">נושא אחר</button>`;
 return h+'</section>'}
function dbInstr(){const d=window.DEBATE[DB.i];const lv=worldOf(Math.max(1,curUnit().world)).lv||'B1';return `Debate practice. Motion: "${d.e}". The learner argues ${DB.side==='pro'?'FOR':'AGAINST'} the motion, and you argue ${DB.side==='pro'?'AGAINST':'FOR'} it. The learner is an Israeli English learner at about ${lv} level. Keep each turn to two or three short sentences in clear, natural English at that level. Respond to the learner's last point, make one counter-point, and ask one challenging question. Be friendly. Do not correct their English. Plain text only.`}
async function dbStartAI(){DB.busy=true;render();try{DB.msgs=[{role:'user',content:'(Start the debate: state your position in two sentences, then ask for mine.)'}];const t=String(await aiChat(DB.msgs,dbInstr())||'').trim();DB.msgs.push({role:'assistant',content:t});DB.log.push({r:'them',t})}catch(e){toast(aiErr(e)+' עוברים לתרגול בלי המאמן.');DB.offline=true}DB.busy=false;render()}
async function dbSend(){const f=$('#dbA');const v=(f&&f.value||'').trim();if(!v){$('#err').textContent='כתוב או הכתב טיעון קודם.';return}if(MICUSED)addSpoken();MICUSED=false;DB.log.push({r:'me',t:v});DB.n++;
 DB.msgs.push({role:'user',content:DB.n>=3?v+"\n\n(This was the learner's last turn. Respond briefly and end the debate politely. Do not ask a question.)":v});DB.busy=true;render();
 try{const t=String(await aiChat(DB.msgs,dbInstr())||'').trim();DB.msgs.push({role:'assistant',content:t});DB.log.push({r:'them',t})}catch(e){toast(aiErr(e))}DB.busy=false;render()}
async function dbFeedback(){const d=window.DEBATE[DB.i];DB.busy=true;render();const tr=DB.log.map(m=>(m.r==='them'?'Coach: ':'Learner: ')+m.t).join('\n');
 const prompt=coachFor({world:curUnit().world,coach:'Debate practice: arguing a position, giving reasons and examples, and answering the other side politely'})+`\n\nTask: Here is a debate. Motion: ${JSON.stringify(d.e)}. The learner argued ${DB.side==='pro'?'for':'against'} it.\n${tr}\n\nGive feedback on the learner's English and on how they argued (claim, reason, example, answer to the other side). Return JSON: {"summary": "Hebrew, 2-3 warm and honest sentences, including one sentence about the argument structure", "good": ["Hebrew: specific things done well, quoting the learner"], "fixes": [{"said": "...", "better": "...", "why": "Hebrew, detailed", "more": [{"en": "...", "he": "..."}]}], "next": "Hebrew: one concrete tip for the next debate"}. At most 3 fixes.`;
 try{DB.fb=await aiJSON(prompt);P.deb=(P.deb||0)+1;addXP(100);markDay();gameAct('debate')}catch(e){toast(aiErr(e))}DB.busy=false;render()}

/* ---------- the confidence ladder ---------- */
let LD=null;
const FEEL=['קשה מאוד','קשה','בסדר','די קל','קל'];
function vLadder(){const L=window.LADDER,n=L.filter(r=>P.ladder[r.id]).length;
 return `<section class="band"><div class="kicker"><a href="#lab" style="color:var(--sky)">המעבדה</a></div><h1>סולם הביטחון</h1><p class="mut">ביטחון בדיבור נבנה בצעדים קטנים, מהבטוח לפחות בטוח. כל שלב הוא אתגר אמיתי מחוץ לאפליקציה. עשית אותו? סמן, ורשום איך הרגשת.</p>
 <div class="bar" role="img" aria-label="${n} מתוך ${L.length}"><i style="width:${Math.round(100*n/L.length)}%"></i></div><p class="mut small">${n} מתוך ${L.length} שלבים</p>
 ${[1,2,3,4].map(s=>`<h2 style="margin-top:18px">${s}. ${esc(window.LADDER_STAGES[s])}</h2>${L.filter(r=>r.s===s).map(r=>{const d=P.ladder[r.id],open=LD===r.id;return `<div class="card${d?' rung-done':''}"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${d?'✓ ':''}${esc(r.t)}</h3></div><p style="margin:6px 0">${esc(r.d)}</p><p class="mut small" style="margin:0 0 6px">${esc(r.why)}</p>
  ${r.prep.map(p=>`<div class="row" style="flex-wrap:nowrap">${playBtn(p.e.replace(/…/g,''))}<span class="ltr" style="flex:1">${esc(p.e)}</span><span class="mut small">${esc(p.h)}</span></div>`).join('')}<p class="small" style="margin:6px 0 0"><b>טיפ:</b> ${fmt(r.tip)}</p>
  ${d?`<p class="mut small" style="margin:8px 0 0">עשית ב־${new Date(d.t).toLocaleDateString('he-IL')} · הרגשת: ${esc(FEEL[(d.f||3)-1])}${d.n?' · '+esc(d.n):''}</p>`:open?`<p style="margin:10px 0 4px">איך זה הרגיש?</p><div class="row" style="flex-wrap:wrap">${FEEL.map((f,i)=>`<button class="chip${LDF===i+1?' on':''}" data-act="ldfeel" data-v="${i+1}">${esc(f)}</button>`).join('')}</div><textarea id="ldn" rows="2" placeholder="מה למדת? (לא חובה)" style="margin-top:8px"></textarea><button class="btn wide" style="margin-top:8px" data-act="ldsave" data-id="${r.id}">שמור</button>`:`<button class="btn2 wide" style="margin-top:8px" data-act="ldopen" data-id="${r.id}">עשיתי את זה</button>`}</div>`}).join('')}`).join('')}</section>`}
let LDF=0;
function ldSave(id){const n=($('#ldn')&&$('#ldn').value||'').trim().slice(0,300);P.ladder[id]={t:Date.now(),f:LDF||3,n};LD=null;LDF=0;addXP(150);markDay();gameAct('ladder');render();celebrate({k:'quest',t:'עלית שלב בסולם',d:'+150 נקודות. כל שלב כזה שווה יותר מעשרות תרגילים.'})}
