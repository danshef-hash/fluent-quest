/* ---------- quick exercises: one small thing on every screen ----------
   tip    one idea, one example                     tip:<tool>:<n>
   gap    the missing wagon of a sentence           gap:<tool>:<example>:<wagon>
   best   which sentence says it right              best:<tool>:<example>
   hear   what did you hear                         hear:<tool>:<example>:<1 other sentences, 2 almost the same>
   htiles build what you heard                      htiles:<tool>:<example>
   match  four pairs                                match:<tool>:<seed>
   pq     two close sentences, which one fits       pq:<tool>:<pair>:<0|1>
   rep    listen and repeat aloud                   rep:<tool>:<example>
   Words: vf meet, vh its Hebrew, ve its English, vs inside a sentence (v?:<word>), vm four pairs (vm:<unit>:<four>).
   The wrong answers come from wagons.js, so each of them has its own reason. */
const QT=new Set(['tip','gap','best','hear','htiles','match','pq','rep','vf','vh','ve','vs','vm']);

/* ---------- sounds and vibration (Settings can turn them off) ---------- */
let AC=null;
function sfx(k,up){if(SET.snd===false)return;try{const X=window.AudioContext||window.webkitAudioContext;if(!X)return;AC=AC||new X();if(AC.state==='suspended')AC.resume();const t=AC.currentTime;
 const note=(f,at,d,ty,g)=>{const o=AC.createOscillator(),v=AC.createGain();o.type=ty||'sine';o.frequency.value=f;v.gain.setValueAtTime(0,t+at);v.gain.linearRampToValueAtTime(g||.12,t+at+.012);v.gain.exponentialRampToValueAtTime(.0001,t+at+d);o.connect(v);v.connect(AC.destination);o.start(t+at);o.stop(t+at+d+.02)};
 const s=Math.pow(2,Math.min(up||0,5)*2/12);
 if(k==='ok'){note(659*s,0,.16);note(988*s,.09,.26)}else if(k==='no'){note(220,0,.16,'triangle',.14);note(175,.1,.24,'triangle',.14)}else if(k==='tap')note(520,0,.05,'sine',.05);else if(k==='end')[523,659,784,1047].forEach((f,i)=>note(f,i*.1,.34))}catch(e){}}
function buzz(p){if(SET.snd===false)return;try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}
/* reads the right sentence after an answer. Quiet: when the phone has no English voice, nothing happens. */
function autoSay(s){if(SET.auto===false||!HAS_TTS||!s||(S&&S.mute))return;try{pickVoice();if(!VOICES.length&&TTSBAD)return;speechSynthesis.cancel();speechSynthesis.speak(utter(String(s).replace(/…/g,''),VOICE,false))}catch(e){}}

/* ---------- words: the list of every unit, and the Hebrew of a word that is tapped ---------- */
const VOC={},VOCU={};
(function(){for(const u in window.VOCAB||{}){VOCU[u]=[];window.VOCAB[u].split('|').forEach(x=>{const [w,h]=x.split('=');VOCU[u].push(w);if(!VOC[w])VOC[w]={w,h,u}})}})();
const vocOf=u=>VOCU[u]||[];
const WROUNDS=2,WPR8=8;/* two word lessons in a unit, eight words in each */
const vocPart=(u,r)=>vocOf(u).slice(r*WPR8,r*WPR8+WPR8);
const IRR={};V3.verbs.forEach(v=>{IRR[v.b]=[...v.p.split(' / '),...String(v.pp).split(' / ')]});
Object.entries({get:'got gotten',bring:'brought',meet:'met',run:'ran',grow:'grew grown',hide:'hid hidden',steal:'stole stolen',lend:'lent',quit:'quit',win:'won',mean:'meant',deal:'dealt',rise:'rose risen'}).forEach(([b,f])=>{if(!IRR[b])IRR[b]=f.split(' ')});
/* the forms of a word or of a phrase that starts with a verb: call, calls, called, calling */
function wForms(w){const p=w.split(' '),a=p[0],r=p.slice(1).join(' '),cy=/[^aeiou]y$/.test(a),e=/e$/.test(a),o=[a,a+'s',a+'es',a+'ed',a+'ing',...(cy?[a.slice(0,-1)+'ies',a.slice(0,-1)+'ied']:[]),...(e?[a+'d',a.slice(0,-1)+'ing']:[]),...(/[aeiou][bdglmnprt]$/.test(a)?[a+a.slice(-1)+'ed',a+a.slice(-1)+'ing']:[]),...(IRR[a]||[])];return [...new Set(o)].map(x=>x+(r?' '+r:''))}
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const VEX={};
/* a sentence with the word: its own example, else the shortest one of its unit, else of any unit. f = the word as it appears there. */
function vocEx(w){if(VEX[w]!==undefined)return VEX[w];const x=VOC[w];if(!x)return VEX[w]=null;const re=new RegExp('(^|[^A-Za-z\'’-])('+wForms(w).sort((a,b)=>b.length-a.length).map(reEsc).join('|')+')(?![A-Za-z\'’-])','i');
 const hit=(e,h)=>{const m=e.match(re);return m?{e,h,f:m[2],at:m.index+m[1].length}:null};const own=(window.VOCAB_EX||{})[w];if(own){const r=hit(own[0],own[1]);if(r)return VEX[w]=r}
 const look=ts=>{let b=null;ts.forEach(t=>t.examples.forEach(e=>{if(e.x||words(e.e).length<3)return;const r=hit(e.e,e.h);if(r&&(!b||r.e.length<b.e.length))b=r}));return b};
 return VEX[w]=look(UM[x.u].tools)||look(T)}
/* small words, so that (almost) every word in a sentence can be tapped */
const MINI="a=אחד, לא מסוים|an=אחד, לא מסוים|the=ה (הידיעה)|to=ל, אל|in=ב, בתוך|on=על, ב|at=ב, אצל|of=של|for=בשביל, למשך|from=מ, מאז|with=עם|without=בלי|by=על ידי, עד|about=על, בערך|into=לתוך|up=למעלה|down=למטה|out=החוצה|off=מ, כבוי|over=מעל, נגמר|before=לפני|after=אחרי|until=עד|than=מ (בהשוואה)|as=כמו, בתור|like=כמו, לאהוב|and=ו, וגם|or=או|but=אבל|if=אם|so=אז, לכן, כל כך|when=מתי, כש|while=בזמן ש|that=ש, ההוא|this=זה, הזה|these=אלה|those=ההם|who=מי, ש|what=מה|where=איפה|why=למה|how=איך|which=איזה, ש|my=שלי|your=שלך|his=שלו|her=שלה, אותה|our=שלנו|their=שלהם|its=שלו (של דבר)|me=אותי, לי|him=אותו, לו|us=אותנו, לנו|them=אותם, להם|it=זה|not=לא|no=לא, אין|yes=כן|very=מאוד|too=גם, יותר מדי|also=גם|just=רק, הרגע|only=רק|really=באמת, מאוד|here=פה, כאן|there=שם|today=היום|all=כל|both=שניהם|some=קצת, כמה|any=איזשהו, שום|much=הרבה (שלא סופרים)|many=הרבה (שסופרים)|more=יותר|most=הכי, רוב|less=פחות|few=מעט|little=קטן, מעט|other=אחר|another=עוד אחד, אחר|same=אותו דבר|first=ראשון|last=אחרון, שעבר|next=הבא|am=(אני) הוא, מחבר אותי לתיאור|is=הוא, היא, זה (מחבר לתיאור)|are=הם, אתה (מחבר לתיאור)|was=היה, הייתה|were=היו, היית|be=להיות|been=היה (צורה שלישית)|do=קרון עזר לשאלה, לעשות|does=קרון עזר לשאלה|did=קרון עזר לעבר, עשה|have=יש ל, קרון עזר|has=יש לו, קרון עזר|had=היה ל, קרון עזר|will=סימן לעתיד|would=היה (דמיון), בנימוס|can=יכול, יודע ל|could=יכול היה, תוכל|should=כדאי, צריך|must=חייב, בטח|might=אולי|may=אולי, מותר|i'm=אני|you're=אתה, אתם|he's=הוא|she's=היא|it's=זה|we're=אנחנו|they're=הם|i've=אני (have)|you've=אתה (have)|we've=אנחנו (have)|they've=הם (have)|i'll=אני (בעתיד)|you'll=אתה (בעתיד)|he'll=הוא (בעתיד)|she'll=היא (בעתיד)|we'll=אנחנו (בעתיד)|they'll=הם (בעתיד)|it'll=זה (בעתיד)|i'd=אני (would או had)|you'd=אתה (would או had)|don't=לא (בהווה)|doesn't=לא (הוא, היא)|didn't=לא (בעבר)|isn't=לא (הוא, היא, זה)|aren't=לא (הם, אתה)|wasn't=לא היה|weren't=לא היו|can't=לא יכול|couldn't=לא יכול היה|won't=לא (בעתיד)|wouldn't=לא היה (דמיון)|shouldn't=לא כדאי|haven't=לא (עם have)|hasn't=לא (עם has)|that's=זה|there's=יש|what's=מה (is)|let's=בוא, בואו|everyone=כולם|everything=הכול|someone=מישהו|anything=משהו, כלום|thing=דבר|way=דרך|lot=הרבה|day=יום|week=שבוע|month=חודש|year=שנה|night=לילה|home=הביתה, בית|two=שתיים, שני|three=שלוש|four=ארבע|five=חמש|ten=עשר|please=בבקשה|thanks=תודה|sorry=סליחה|hi=היי|hello=שלום|okay=בסדר|around=מסביב, בערך|back=בחזרה, גב|again=שוב|together=ביחד|already=כבר|english=אנגלית|hebrew=עברית|israel=ישראל|phone=טלפון|office=משרד|city=עיר|country=מדינה, ארץ|student=סטודנט, תלמיד|manager=מנהל|mother=אמא|father=אבא|sister=אחות|son=בן|daughter=בת|wife=אישה (בת זוג)|husband=בעל|parents=הורים|lunch=ארוחת צהריים|tea=תה|food=אוכל|restaurant=מסעדה|store=חנות|computer=מחשב|app=אפליקציה|monday=יום שני|friday=יום שישי|saturday=שבת|sunday=יום ראשון|maybe=אולי|because=כי|right=נכון, ימין|long=ארוך|short=קצר|old=ישן, זקן|young=צעיר|great=נהדר|nice=נחמד|bad=רע|best=הכי טוב|full=מלא|happy=שמח|sad=עצוב|sick=חולה|beautiful=יפה|interesting=מעניין|different=שונה|real=אמיתי|every=כל|each=כל אחד";
let DXM=null;
function DX(){if(DXM)return DXM;DXM={};const put=(f,b,h)=>{f=f.toLowerCase();if(!DXM[f])DXM[f]=[b,h]};
 MINI.split('|').forEach(x=>{const i=x.indexOf('=');put(x.slice(0,i),x.slice(0,i),x.slice(i+1))});
 window.WORDS.forEach(w=>{put(w.e,w.e,w.h);if(w.g==='פעלים')wForms(w.e).forEach(f=>put(f,w.e,w.h))});
 Object.keys(VOC).filter(w=>!w.includes(' ')).forEach(w=>wForms(w).forEach(f=>put(f,w,VOC[w].h)));
 V3.verbs.forEach(v=>wForms(v.b).concat(ing(v.b)).forEach(f=>put(f,v.b,v.h)));return DXM}
const wKey=t=>t.toLowerCase().replace(/’/g,"'").replace(/^[^a-z']+|[^a-z']+$/g,'');
/* an English sentence whose words can be tapped */
function enW(s){const D=DX();return String(s).split(/(\s+)/).map(t=>/^\s*$/.test(t)?t:D[wKey(t)]?`<span class="wd" data-act="wd" data-w="${esc(wKey(t))}">${esc(t)}</span>`:esc(t)).join('')}
function wordPop(el){document.querySelectorAll('.wpop').forEach(x=>x.remove());const x=DX()[el.dataset.w];if(!x)return;const d=document.createElement('div');d.className='wpop';d.setAttribute('role','status');d.innerHTML=`<b dir="ltr">${esc(x[0])}</b><span>${esc(x[1])}</span>`;document.body.appendChild(d);
 const r=el.getBoundingClientRect(),w=d.offsetWidth;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=(r.top>64?r.top-d.offsetHeight-8:r.bottom+8)+'px';clearTimeout(wordPop.t);wordPop.t=setTimeout(()=>d.remove(),3500);autoSay(el.dataset.w)}

/* ---------- the items ---------- */
const gramK=x=>x.o&&x.k!=='subj'&&x.k!=='rest';
const sentOf=(W,k,alt)=>W.map((x,j)=>(j===k?(alt==='(בלי מילה)'?'':alt):x.w)+(x.p||'')).filter(Boolean).join(' ').replace(/ ([.,?!])/g,'$1').replace(/^./,c=>c.toUpperCase());
/* the wagon worth asking about: the grammar first */
function gapAt(id,i){const W=wagOf(id,i);if(!W)return -1;const g=W.findIndex(gramK);return g>=0?g:W.findIndex(x=>x.o)}
const gapKeys=id=>wagEx(id).flatMap(x=>wagOf(id,x.i).map((w,k)=>gramK(w)?'gap:'+id+':'+x.i+':'+k:null)).filter(Boolean);
const bestKeys=id=>wagEx(id).filter(x=>wagOf(id,x.i).some(gramK)).map(x=>'best:'+id+':'+x.i);
/* two wrong versions of a sentence, each with one wrong wagon and its reason; from two different wagons when there are */
function variants(W,key){const D=W.map((x,k)=>[x,k]).filter(([x])=>gramK(x));if(!D.length)return null;const r=seeded(key),out=[],right=sentOf(W,-1);
 const add=(d,j)=>{const [x,k]=d,o=x.o[j],s=sentOf(W,k,o[0]);if(s!==right&&!out.some(y=>y[0]===s))out.push([s,o[1]])};
 if(D.length>1){const a=Math.floor(r()*D.length),b=(a+1+Math.floor(r()*(D.length-1)))%D.length;add(D[a],Math.floor(r()*2));add(D[b],Math.floor(r()*2))}
 for(const d of D)for(const j of [0,1])if(out.length<2)add(d,j);return out.length===2?out:null}
/* short sentences whose two sides fit on a half-screen button */
const MPL={};
function matchPool(id){if(MPL[id])return MPL[id];const t=TM[id],o=[];const add=(e,h)=>{e=e.replace(/…/g,'').trim();h=String(h).replace(/\([^)]*\)/g,'').replace(/…/g,'').trim();if(e&&h&&e.length<=30&&h.length<=30&&!o.some(x=>x[0].toLowerCase()===e.toLowerCase()||x[1]===h))o.push([e,h])};
 easyEx(id).forEach(x=>add(x.e.e,x.e.h));t.chunks.forEach(c=>add(c.e,c.h));if(o.length<4)t.examples.slice().sort((a,b)=>a.e.length-b.e.length).slice(0,8).forEach(e=>{if(o.length<6&&!o.some(x=>x[0]===e.e))o.push([e.e,e.h])});return MPL[id]=o}
function mkQ(p,key){const ty=p[0];if(!QT.has(ty))return undefined;
 if(ty==='vm'){const g=vocOf(p[1]).slice(+p[2]*4,+p[2]*4+4);return g.length===4?{type:ty,key,t:'voc',src:{e:g.join(', ')},pairs:g.map(w=>[w,VOC[w].h])}:null}
 if(ty[0]==='v'){const x=VOC[p.slice(1).join(':')];if(!x)return null;const ex=vocEx(x.w);if(ty==='vs'&&!ex)return null;return {type:ty,key,t:'voc',src:x,ex}}
 const id=p[1],t=TM[id],i=+p[2];if(!t)return null;const e=t.examples[i];
 if(ty==='tip'){const x=(window.TIPS[id]||[])[i];return x?{type:ty,key,t:id,src:{s:x[0],t:x[1],e:x[2].replace(/\*/g,''),m:x[2],h:x[3]}}:null}
 if(ty==='match'){const L=matchPool(id);if(L.length<4)return null;const r=seeded(key),n=+p[2];const from=L.slice(0,Math.max(8,4*(n+1)));return {type:ty,key,t:id,src:{e:''},pairs:from.map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(x=>x[0])}}
 if(ty==='pq'){const x=t.pairs[i],s=+p[3]?'b':'a';return x&&x.a[1]!==x.b[1]?{type:ty,key,t:id,src:{e:x[s][0],h:x[s][1],y:x.w},o:[x[s][0],x[s==='a'?'b':'a'][0]]}:null}
 if(!e)return null;
 if(ty==='rep')return {type:ty,key,t:id,src:e};
 if(ty==='htiles')return {type:ty,key,t:id,src:e,aud:true};
 const W=wagOf(id,i);
 if(ty==='gap'){const k=+p[3];return W&&W[k]&&W[k].o?{type:ty,key,t:id,src:e,w:W,k}:null}
 if(ty==='best'){const v=W&&variants(W,key);return v?{type:ty,key,t:id,src:e,w:W,o:v}:null}
 if(ty==='hear'){let o=+p[3]===2&&W?(variants(W,key)||[]).map(x=>x[0]):[];
  if(o.length<2){const r=seeded(key),n=words(e.e).length;o=easyEx(id).filter(x=>x.i!==i&&x.e.e!==e.e).map(x=>[x.e.e,Math.abs(words(x.e.e).length-n)+r()]).sort((a,b)=>a[1]-b[1]).slice(0,2).map(x=>x[0])}
  return o.length===2?{type:ty,key,t:id,src:e,o}:null}
 return null}
/* the keys of one type, for the practice rounds */
function poolQ(type,ok){const k=[];const each=f=>T.forEach(t=>{if(ok(t.id))k.push(...f(t.id))});
 if(type==='gap')each(gapKeys);if(type==='best')each(bestKeys);if(type==='match')each(id=>[0,1,2].map(n=>'match:'+id+':'+n));
 if(type==='hear'||type==='htiles')if(HAS_TTS)each(id=>easyEx(id).filter(x=>words(x.e.e).length>=(type==='hear'?2:3)&&words(x.e.e).length<=9).map(x=>type+':'+id+':'+x.i+(type==='hear'?':2':'')));
 if(type==='pq')each(id=>TM[id].pairs.flatMap((_,i)=>['pq:'+id+':'+i+':0','pq:'+id+':'+i+':1']));
 return k.filter(x=>type==='gap'||type==='best'||mk(x))}

/* question, options and the reason of each wrong one */
const bigPlay=s=>`<div class="bigp"><button class="bigplay" data-say="${esc(s)}" aria-label="השמע שוב">${IC.vol}</button><button class="ghost small" data-act="slow" data-s="${esc(s)}">לאט</button></div>`;
const heQ=h=>`<div class="q">${esc(h)}</div>`;
function mcqQ(it){const s=it.src;it._why={};
 if(it.type==='gap'){const x=it.w[it.k];x.o.forEach(([v,y])=>it._why[v]=y);const he=HEB.test(x.o[0][0]);
  return {q:`<p class="heb0">${esc(s.h)}</p><div class="q ltr">${it.w.map((y,j)=>j===it.k?`<span class="blank">${'&nbsp;'.repeat(6)}</span>${esc(y.p||'')}`:enW(y.w+(y.p||''))).join(' ')}</div>`,opts:[x.w,...x.o.map(o=>o[0])],ans:x.w,ltr:!he,row:true}}
 if(it.type==='best'){it.o.forEach(([v,y])=>it._why[v]=y);return {q:heQ(s.h),opts:[sentOf(it.w,-1),...it.o.map(o=>o[0])],ans:sentOf(it.w,-1),ltr:true}}
 if(it.type==='hear')return {q:bigPlay(s.e),opts:[s.e,...it.o],ans:s.e,ltr:true};
 if(it.type==='pq')return {q:heQ(s.h),opts:it.o,ans:it.o[0],ltr:true};
 const W=vocOf(s.u),o=[s],r=seeded(it.key+(S?S.i:''));let g=0;while(o.length<3&&g++<60){const x=VOC[W[Math.floor(r()*W.length)]];if(x&&!o.includes(x)&&x.h!==s.h)o.push(x)}
 if(it.type==='vh')return {q:`<div class="row" style="flex-wrap:nowrap">${playBtn(s.w)}<div class="q ltr" style="flex:1;margin:0">${esc(s.w)}</div></div>`,opts:o.map(x=>x.h),ans:s.h,ltr:false};
 if(it.type==='ve')return {q:heQ(s.h),opts:o.map(x=>x.w),ans:s.w,ltr:true};
 if(it.type==='vs'){const x=it.ex;return {q:`<p class="heb0">${esc(x.h)}</p><div class="q ltr">${esc(x.e.slice(0,x.at))}<span class="blank">${'&nbsp;'.repeat(6)}</span>${esc(x.e.slice(x.at+x.f.length))}</div>`,opts:o.map(y=>y.w),ans:s.w,ltr:true}}
 return null}

/* ---------- drawing ---------- */
const hiEx=m=>esc(m).replace(/\*(.+?)\*/g,'<mark>$1</mark>');
function tipHTML(it){const s=it.src,sec=TM[it.t].sections[s.s];const H=p=>p.startsWith('§')?formulaHTML(p.slice(1)):paraHTML(p);setTimeout(()=>{if(S&&S.items[S.i]===it)autoSay(s.e)},450);
 return `<div class="tip"><span class="tipi">${uIcon('bulb')}</span><p class="tipt">${fmt(s.t)}</p><div class="tipx"><div class="row" style="flex-wrap:nowrap">${playBtn(s.e)}<div class="ltr tipe">${hiEx(s.m)}</div></div><p class="heb0">${esc(s.h)}</p></div>${sec?`<details class="moreb"><summary>להסבר המלא</summary><h3>${fmt(sec.h)}</h3><div class="secs">${sec.p.map(H).join('')}</div></details>`:''}</div>${acts('<button class="btn wide" data-act="next">הבנתי</button>')}`}
const acts=b=>`<div class="acts">${b}</div>`;
function vfHTML(it){const s=it.src,x=it.ex;setTimeout(()=>{if(S&&S.items[S.i]===it)autoSay(s.w)},350);
 return `<div class="tip"><div class="row" style="flex-wrap:nowrap">${playBtn(s.w)}<div class="ltr vw">${esc(s.w)}</div></div><p class="vhe">${esc(s.h)}</p>${x?`<div class="tipx"><div class="row" style="flex-wrap:nowrap">${playBtn(x.e)}<div class="ltr tipe">${esc(x.e.slice(0,x.at))}<mark>${esc(x.f)}</mark>${esc(x.e.slice(x.at+x.f.length))}</div></div><p class="heb0">${esc(x.h)}</p></div>`:''}</div>${acts('<button class="btn wide" data-act="next">הבנתי</button>')}`}
/* four pairs: tap one on each side */
function matchHTML(it){it._done=false;it._err=0;it._left=4;it._sel=null;const r=seeded(it.key+'r'),mix=a=>a.map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);const I=[0,1,2,3];
 const col=(k,c)=>`<div class="mcol">${mix(I).map(i=>`<button class="${c}" data-act="mt" data-k="${k}" data-i="${i}">${esc(it.pairs[i][k])}</button>`).join('')}</div>`;
 return `<div class="match">${col(1,'')}${col(0,'ltr')}</div><div id="fb"></div>`}
function matchTap(b){const it=S.items[S.i];if(!it||it._done)return;const k=b.dataset.k,i=b.dataset.i,s=it._sel;if(k==='0')autoSay(it.pairs[+i][0]);
 if(!s||s.dataset.k===k){if(s)s.classList.remove('on');if(s===b){it._sel=null;return}b.classList.add('on');it._sel=b;sfx('tap');return}
 it._sel=null;s.classList.remove('on');if(s.dataset.i===i){[s,b].forEach(x=>{x.classList.add('ok');x.disabled=true});it._left--;if(it._left)sfx('tap');else{it._done=true;const ok=it._err<=1;finish(it,ok);putSheet(sheet(ok,{t:ok?null:'סיימת. הזוגות יחזרו עוד פעם.'}))}}
 else{it._err++;[s,b].forEach(x=>{x.classList.remove('no');void x.offsetWidth;x.classList.add('no');setTimeout(()=>x.classList.remove('no'),450)});buzz(40)}}

/* ---------- speaking: the phone listens, compares, and shows which words it caught ---------- */
const canTalk=()=>HAS_SR&&navigator.onLine!==false&&!(S&&S.notalk);
function cover(heard,list){let best={r:0,A:[],hit:new Set()};for(const e of list)for(const a of canon(e))for(const b of canon(heard)){const A=a.split(' '),B=b.split(' ');const l=lcs(A,B).len,r=l/Math.max(A.length,B.length);if(r>best.r)best={r}}return best.r}
let EAR=null;
function earStop(){if(EAR){try{EAR.abort()}catch(e){}EAR=null}}
function earStart(btn,done){if(EAR){try{EAR.stop()}catch(e){}return}if(!SR)return;let r;try{r=new SR();speechSynthesis&&speechSynthesis.cancel()}catch(e){if(!r)return}
 EAR=r;r.lang='en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=4;let fin=null;const lab=btn.querySelector('b');btn.classList.add('rec');if(lab)lab.textContent='מקשיב…';
 r.onresult=e=>{const x=e.results[e.results.length-1];const h=$('#heard');if(h)h.textContent=x[0].transcript;if(x.isFinal){fin=[];for(let i=0;i<x.length;i++)fin.push(x[i].transcript)}};
 r.onerror=e=>{const c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed'){toast('המיקרופון לא אושר. אפשר לאשר בהגדרות האתר בדפדפן. בינתיים אמור בקול ולחץ ״אמרתי״.');if(S)S.nomic=true}else if(c==='network')toast('זיהוי דיבור צריך אינטרנט. אמור בקול ולחץ ״אמרתי״.');else if(c==='no-speech')toast('לא שמעתי כלום. נסה שוב, קרוב יותר לטלפון.')};
 r.onend=()=>{if(EAR===r)EAR=null;if(btn.isConnected){btn.classList.remove('rec');if(lab)lab.textContent='לחץ ודבר'}if(fin&&fin.length)done(fin)};
 try{r.start()}catch(e){EAR=null;btn.classList.remove('rec')}}
const micMain=a=>`<button class="btn wide micb" data-act="${a}">${IC.mic}<b>לחץ ודבר</b></button><div id="heard" class="ltr mut small" aria-live="polite"></div>`;
function repHTML(it){const s=it.src;it._done=false;setTimeout(()=>{if(S&&S.items[S.i]===it)autoSay(s.e)},400);
 return `<div class="seen"><div class="q ltr">${enW(s.e)}</div><p class="heb0">${esc(s.h)}</p></div>${bigPlay(s.e)}<div id="fb"></div>${acts((canTalk()&&!S.nomic?micMain('repmic')+'<button class="ghost wide" data-act="repdone">אמרתי בלי מיקרופון</button>':'<button class="btn wide" data-act="repdone">אמרתי בקול</button>')+noTalk())}`}
const noTalk=()=>S&&(S.mode==='check'||S.mode==='gate')?'':'<button class="link" data-act="notalk">לא יכול לדבר עכשיו</button>';
function repMic(btn){const it=S.items[S.i];earStart(btn,h=>{if(!S||S.items[S.i]!==it||it._done)return;const r=Math.max(...h.map(x=>cover(x,[it.src.e].concat(arr(it.src.a)))));MICUSED=true;if(r>=.6){repDone(it,r);return}
  it._tries=(it._tries||0)+1;putSheet(sheet(null,{t:'כמעט. נסה שוב, לאט יותר',pre:`<p class="mut small" style="margin:0">שמעתי: <bdi dir="ltr">${esc(h[0])}</bdi></p>`,btn:`<div class="nextbar"><button class="btn wide" data-act="reptry">לנסות שוב</button><button class="ghost wide" data-act="repdone">להמשיך</button></div>`}))})}
function repDone(it,r){if(!it||it._done)return;it._done=true;earStop();addSpoken();S.ok++;S.done++;S.log.push(1);if(r===undefined){next();return}S.combo=(S.combo||0)+1;sfx('ok',S.combo-1);comboChip();putSheet(sheet(true,{t:r>=.9?'נשמע מצוין!':'יפה, זה ברור!'}))}
/* the learner cannot speak, or cannot listen, right now: the rest of the round changes to building and choosing */
function swapItems(map){if(!S)return;const L=S.items.slice(0,S.i);S.items.slice(S.i).forEach(x=>{const k=map(x);if(k===undefined)L.push(x);else if(k){const y=mk(k);if(y){if(x._re)y._re=true;if(x._m)y._m=x._m;L.push(y)}else L.push(x)}});S.items=L;renderSession()}
function noTalkNow(){S.notalk=true;if(S.mode==='flow'){const k=[...new Set(S.items.slice(S.i).filter(x=>x.type==='flow').map(x=>x.key.split(':').slice(1,3).join(':')))];S.items=S.items.slice(0,S.i).concat(k.map(x=>mk('tiles:'+x)||mk('best:'+x)).filter(Boolean));S.quiet=true;renderSession();return}
 swapItems(x=>{const p=x.key.split(':');if(p[0]==='st')return x.type!=='say'?undefined:['t','b'].map(m=>p.slice(0,3).join(':')+':'+m).find(k=>mk(k))||undefined;if(p[0]==='ts')return p.slice(0,3).join(':')+':t';if(x.type==='stell')return null;if(x.type==='say')return mk('best:'+p[1]+':'+p[2])?'best:'+p[1]+':'+p[2]:'tiles:'+p[1]+':'+p[2];if(x.type==='chain'||x.type==='rep'||x.type==='shadow')return null;return undefined})}
function muteNow(){S.mute=true;swapItems(x=>{const p=x.key.split(':');if(x.type==='hear'){const b='best:'+p[1]+':'+p[2];return mk(b)?b:'tiles:'+p[1]+':'+p[2]}if(x.type==='htiles')return 'tiles:'+p[1]+':'+p[2];return undefined})}

/* ---------- the answer sheet at the bottom ---------- */
const PRAISE=['נכון!','מעולה!','בדיוק!','יפה מאוד!','מצוין!'];
const ICOK=SV+'<path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',ICNO=SV+'<path d="M6 6l12 12M18 6L6 18"/></svg>';
/* the first sentence of an explanation: enough for now, the rest is one tap away */
function short1(y){y=String(y||'');const m=y.match(/^[\s\S]{24,}?[.?!](?=\s|$)/);return m?m[0]:y}
function sheet(ok,o={}){const t=o.t||(ok?PRAISE[(S?S.i:0)%PRAISE.length]:'התשובה הנכונה:');
 return `<div class="fb sheet ${ok===null?'':ok?'ok':'no'}"><h3>${ok===null?'':`<span class="fi">${ok?ICOK:ICNO}</span>`}${esc(t)}</h3><div class="fbin">${o.pre||''}${o.en?`<div class="row fben">${playBtn(o.en)}<div class="ltr">${enW(o.en)}</div></div>`:''}${o.he?`<p class="heb0">${esc(o.he)}</p>`:''}${o.short?`<p class="why1">${fmt(o.short)}</p>`:''}${o.full?`<details class="moreb"><summary>${o.sum||(ok?'למה?':'הסבר מלא')}</summary><div class="full">${o.full}</div></details>`:''}${o.post||''}</div>${o.btn===undefined?nextBtn:o.btn}</div>`}
function putSheet(h,en){const f=$('#fb');if(!f)return;f.innerHTML=h;padSheet();if(en)autoSay(en)}
/* the question stays reachable above the sheet */
function padSheet(){const b=document.querySelector('#fb .sheet,#chn .sheet');view.style.paddingBottom=b?b.offsetHeight+20+'px':'';if(!b)return;const a=document.querySelector('.opts .ok,#ansrow,.sess .q');if(!a)return;const d=a.getBoundingClientRect().bottom+12-(innerHeight-b.offsetHeight);if(d>0)scrollBy({top:d,behavior:calm()?'auto':'smooth'})}
const comboChip=()=>{const c=$('#combo');if(c){const n=S.combo||0;c.innerHTML=n>=3?achIcon('flame')+'<b>'+n+'</b>':'';c.classList.toggle('on',n>=3);if(n>=3&&n%5===0){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}}};

/* ---------- words over time: the same steps as the tools (1, 3, 7, 16, 35 days) ---------- */
const vocDue=()=>{const n=dayNum(today());return Object.keys(P.voc).filter(w=>VOC[w]&&P.voc[w].d<=n).sort((a,b)=>P.voc[a].d-P.voc[b].d)};
const vocKnown=()=>Object.keys(P.voc).filter(w=>VOC[w]).length;
function vocPass(w,ok){const n=dayNum(today()),m=P.voc[w];if(!m){P.voc[w]={b:0,d:n+1,u:Date.now()};return}if(m.d>n&&ok)return;if(ok)m.b=Math.min(m.b+1,MEMI.length-1);else m.b=Math.max(0,m.b-1);m.d=n+(ok?MEMI[m.b]:1);m.u=Date.now()}
/* eight words: meet two, use them, and so on; at the end all of them again, inside sentences */
function wordItems(u,r){const w=vocPart(u,r),k=[];[0,1].forEach(g=>{const a=w.slice(g*4,g*4+4);k.push('vf:'+a[0],'vf:'+a[1],'vh:'+a[0],'ve:'+a[1],'vf:'+a[2],'vh:'+a[2],'vf:'+a[3],'ve:'+a[3],'vm:'+u+':'+(r*2+g))});
 w.slice().sort((a,b)=>hashS(a)-hashS(b)).slice(0,5).forEach(x=>k.push((mk('vs:'+x)?'vs:':'ve:')+x));return k.map(mk).filter(Boolean)}
/* a review of words: the harder way to ask for a word that is known better */
const wordQ=w=>{const b=(P.voc[w]||{}).b||0;const k=b>=1&&vocEx(w)?'vs:'+w:b%2?'ve:'+w:'vh:'+w;return mk(k)?k:'vh:'+w};
