/* ---------- quick exercises: one small thing on every screen ----------
   tip    one idea, one example                     tip:<tool>:<n>
   gap    the missing wagon of a sentence           gap:<tool>:<example>:<wagon>
   best   which sentence says it right              best:<tool>:<example>
   hear   what did you hear                         hear:<tool>:<example>:<1 other sentences, 2 almost the same>
   htiles build what you heard                      htiles:<tool>:<example>
   match  four pairs                                match:<tool>:<seed>
   pq     two close sentences, which one fits       pq:<tool>:<pair>:<0|1>
   rep    listen and repeat aloud                   rep:<tool>:<example>
   The wrong answers come from wagons.js, so each of them has its own reason. */
const QT=new Set(['tip','gap','best','hear','htiles','match','pq','rep']);

/* "cannot listen now" is only for the round where it was pressed */
const muted=()=>cur==='session'&&!!S&&!!S.mute;
/* tapSay: the learner tapped a word or Trolley. autoSay: the app reads by itself, and the settings can turn it off. Quiet: when the phone has no English voice, nothing happens. */
function tapSay(s){if(!HAS_TTS||!s||muted())return;ttsPlay([{e:String(s).replace(/…/g,''),r:slowR()}],{quiet:true})}
function autoSay(s){if(SET.auto!==false)tapSay(s)}

/* ---------- words: the list of every unit, and the Hebrew of a word that is tapped ---------- */
const VOC={},VOCU={};
(function(){for(const u in window.VOCAB||{}){VOCU[u]=[];window.VOCAB[u].split('|').forEach(x=>{const [w,h]=x.split('=');VOCU[u].push(w);if(!VOC[w])VOC[w]={w,h,u}})}})();
const vocOf=u=>VOCU[u]||[];
/* ---------- two words that say the same in Hebrew ----------
   sure and certain are both "בטוח". Such words are never offered one against the other, and joining them is not a mistake.
   A remark in brackets tells two words apart only when both of them have one: "ב… (יום)", "ב… (שעה)". */
const VSYN='now|currently manage|lead publish|announce agreement|contract increase|growth look into|inquire avoid|prevent scared|nervous argument|viewpoint talk|speak'.replace('look into|inquire','look_into|inquire').split(' ').map(x=>x.replace(/_/g,' ').split('|'));
const heTk=h=>String(h).replace(/\([^)]*\)/g,m=>m.replace(/[,;\/]/g,'·')).split(/[,;\/]/).map(x=>x.trim()).filter(Boolean),heBase=x=>x.replace(/\([^)]*\)/g,'').replace(/…| את זה|[.!״"]/g,'').trim();
function heSame(a,b){const B=heTk(b);return heTk(a).some(x=>B.some(y=>x===y||heBase(x)!==''&&heBase(x)===heBase(y)&&(!/\(/.test(x)||!/\(/.test(y))))}
const vSame=(x,y)=>heSame(x.h,y.h)||VSYN.some(p=>p.includes(x.w||x.e)&&p.includes(y.w||y.e));
/* the same form for another word: books, bought, waiting */
const PASTX={let:'let',cut:'cut',put:'put',get:'got',lead:'led',understand:'understood',admit:'admitted',refer:'referred',regret:'regretted',cancel:'cancelled',wake:'woke woken'};
const pastOf=(a,pp)=>{const L=PASTX[a]?PASTX[a].split(' '):IRR[a];return L?L[pp?L.length-1:0]:/e$/.test(a)?a+'d':/[^aeiou]y$/.test(a)?a.slice(0,-1)+'ied':DOUBLE.has(a)?a+a.slice(-1)+'ed':a+'ed'};
function toForm(w,k){const p=w.split(' '),a=p[0];p[0]=k==='ing'?ing(a):k==='s'||k==='pl'?s3(a):k==='past'||k==='pp'?pastOf(a,k==='pp'):a;return p.join(' ')}
const IRR={};V3.verbs.forEach(v=>{IRR[v.b]=[...v.p.split(' / '),...String(v.pp).split(' / ')]});
Object.entries({get:'got gotten',bring:'brought',meet:'met',run:'ran',grow:'grew grown',hide:'hid hidden',steal:'stole stolen',lend:'lent',quit:'quit',win:'won',mean:'meant',deal:'dealt',rise:'rose risen'}).forEach(([b,f])=>{if(!IRR[b])IRR[b]=f.split(' ')});
/* ---------- every English word on the screen can be tapped, and says what it means ----------
   DX: a word and its Hebrew, from content_dict.js, the list of common words, the words of the units and the verbs. dxFind also knows the
   forms: went, works, calling, bigger, Dana's. A test fails when a word of the content has no Hebrew. */
let DXM=null,DXN=null,DXP=null;
const dxList=(s,f)=>String(s||'').trim().split(/[|\n]/).forEach(x=>{const i=x.indexOf('=');if(i>0)f(x.slice(0,i).trim(),x.slice(i+1).trim())});
function DX(){if(DXM)return DXM;DXM=Object.create(null);DXN=Object.create(null);DXP=Object.create(null);const put=(f,b,h)=>{f=f.toLowerCase();if(!DXM[f])DXM[f]=[b,h]};
 dxList(window.DICT,(w,h)=>put(w,w,h));dxList(window.DICT_NAMES,(w,h)=>{DXN[w]=h});dxList(window.DICT_BAD,(w,r)=>put(w,w,'צורה שגויה. אומרים '+r));dxList(window.DICT_PHR,(w,h)=>{DXP[w]=h});
 window.WORDS.forEach(w=>put(w.e,w.e,w.h));Object.keys(VOC).forEach(w=>{if(w.includes(' ')){if(!DXP[w.toLowerCase()])DXP[w.toLowerCase()]=VOC[w].h}else put(w,w,VOC[w].h)});
 V3.verbs.forEach(v=>put(v.b,v.b,v.h));Object.keys(IRR).forEach(b=>{const x=DXM[b];if(x)IRR[b].forEach(f=>put(f,b,x[1]))});return DXM}
const wKey=t=>{if(/^V[23]$/.test(t))return t.toLowerCase();const k=String(t).toLowerCase().replace(/’/g,"'").replace(/^[^a-zà-ÿ']+|[^a-zà-ÿ']+$/g,'');return /^'(s|m|re|ve|ll|d|t)$/.test(k)?k:k.replace(/^'+|'+$/g,(m,i)=>i&&/s'$/.test(k)?m:'')};
/* the words that get er and est: "bigger" is found through "big" */
const DXER=new Set('big cheap fast slow quiet happy busy healthy easy old young tall short long near close clear clean calm strong weak smart loud low high hot cold warm fresh kind nice large small thin light dark deep hard soft simple cozy noisy safe late early bright fair funny sharp tough wide great rich slight'.split(' '));
function dxBase(k){const c=[],e=s=>{c.push(s,s+'e');if(/(.)\1$/.test(s))c.push(s.slice(0,-1));if(/i$/.test(s))c.push(s.slice(0,-1)+'y')};if(/ies$/.test(k))c.push(k.slice(0,-3)+'y');if(/es$/.test(k))c.push(k.slice(0,-1),k.slice(0,-2));if(/[^s]s$/.test(k))c.push(k.slice(0,-1));if(/ed$/.test(k))e(k.slice(0,-2));if(/ing$/.test(k))e(k.slice(0,-3));return c}
/* [the basic word, its Hebrew], or null */
function dxFind(t){const D=DX(),k=wKey(t);if(!k)return null;if(DXN[k]&&(/^[A-Z]/.test(t)||!D[k]))return [t,DXN[k]];if(D[k])return D[k];
 const b=PS[k]||PP[k];if(b&&D[b])return [b,D[b][1]];
 let m=k.match(/^(.+)'s$/)||k.match(/^(.+s)'$/);if(m){const x=dxFind(/^[A-Z]/.test(t)?t.slice(0,m[1].length):m[1]);return x&&[x[0],x[1]+(/s'$/.test(k)?' (של)':' (עם ’s: של, או is)')]}
 for(const y of dxBase(k)){if(D[y])return [D[y][0],D[y][1]]}
 m=k.match(/^(.+?)(er|est)$/);if(m){const s=m[1],y=[s,s+'e',s.slice(0,-1),s.slice(0,-1)+'y'].find(x=>DXER.has(x)&&D[x]);if(y)return [y,(m[2]==='er'?'יותר ':'הכי ')+D[y][1]]}
 if(k.includes('-')){const L=k.split('-').filter(Boolean).map(x=>dxFind(x));if(L.length>1&&L.every(Boolean))return [k,L.map(x=>x[1].split(',')[0]).join(' + ')]}
 return /^[a-z]$/.test(k)?[t,'האות '+k.toUpperCase()]:null}
/* a word is marked with its own element, so no style of the page takes it for something else */
const WDX=/['’]?(?:V[23](?![A-Za-z0-9])|[A-Za-zÀ-åç-ïñ-ý][A-Za-zÀ-åç-ïñ-ý'’-]*(?![0-9]))/g;
const enW=s=>{s=String(s);let o='',l=0;s.replace(WDX,(w,i)=>{o+=esc(s.slice(l,i))+(dxFind(w)?`<w-d class="wd" data-act="wd">${esc(w)}</w-d>`:esc(w));l=i+w.length;return w});return o+esc(s.slice(l))};
/* every text that enters the page passes here. Inside a button or a link a tap already has a job: there a long press shows
   the word. nowd: places where the meaning of the word is the question */
const WDNO='button,a,summary,input,textarea,select,option,svg,script,style,.wd,.wpop,.nowd,[data-act],[data-say]';
function tapWords(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),L=[];while(w.nextNode()){const n=w.currentNode,p=n.parentElement;if(p&&/[A-Za-z]/.test(n.data)&&!p.closest(WDNO))L.push(n)}
 L.forEach(n=>{const h=enW(n.data);if(!h.includes('<w-d'))return;const t=document.createElement('template');t.innerHTML=h;let f=t.content;
  /* in a flex row every word would become an item of its own, and a table drops the spaces */
  if(/flex|grid|table$/.test(getComputedStyle(n.parentElement).display)){const x=document.createElement('w-s');x.append(f);f=x}n.replaceWith(f)})}
if(typeof MutationObserver!=='undefined'){const mo=new MutationObserver(R=>{const S1=new Set();R.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)S1.add(n);else if(n.nodeType===3&&n.parentElement)S1.add(n.parentElement)}));S1.forEach(n=>{if(n.isConnected&&!n.closest(WDNO))tapWords(n)});mo.takeRecords()});mo.observe(document.body,{childList:true,subtree:true})}
/* words that say something else together: "look into", "put it off". A = the words around the one that was tapped, i = its place */
const WDPRO=/^(it|them|him|her|me|you|us|this|that)$/,WDBE=/^(am|is|are|was|were|be|been|being|i'm|you're|he's|she's|it's|we're|they're)$/;
function dxPhrase(A,i){DX();for(let n=Math.min(6,A.length);n>1;n--)for(let s=Math.max(0,i-n+1);s<=i&&s+n<=A.length;s++){const w=A.slice(s,s+n).map(wKey),L=[w],b=dxFind(w[0]);if(b&&b[0]!==w[0])L.push([b[0].toLowerCase(),...w.slice(1)]);if(WDBE.test(w[0]))L.push(['be',...w.slice(1)]);
  L.slice().forEach(x=>{if(x.length>2&&WDPRO.test(x[1]))L.push([x[0],...x.slice(2)])});for(const x of L){const k=x.join(' ');if(DXP[k])return [k,DXP[k]]}}return null}
function wdRow(el){const box=el.closest('.ltr,.bubble,.en,.fp,bdi,p,li,td,h1,h2,h3')||el.parentElement,W=[...box.querySelectorAll('.wd')],i=W.indexOf(el),near=(a,b)=>{const r=document.createRange();r.setStartAfter(a);r.setEndBefore(b);return /^\s*$/.test(r.toString())};let a=i,z=i;while(a>0&&i-a<5&&near(W[a-1],W[a]))a--;while(z<W.length-1&&z-i<5&&near(W[z],W[z+1]))z++;return [W.slice(a,z+1).map(x=>x.textContent),i-a]}
/* t = the word, A and i = the words around it, r = where it is on the screen */
function wordShow(t,A,i,r){document.querySelectorAll('.wpop').forEach(x=>x.remove());const x=dxFind(t);if(!x)return;const ph=dxPhrase(A,i),d=document.createElement('div');d.className='wpop';d.setAttribute('role','status');const base=x[0].toLowerCase()!==wKey(t)&&!/^'/.test(x[0]);
 d.innerHTML=(ph?`<div class="wph"><b dir="ltr">${esc(ph[0])}</b><span>${esc(ph[1])}</span></div>`:'')+`<b dir="ltr">${esc(t)}${base?` <i>← ${esc(x[0])}</i>`:''}</b><span>${esc(x[1])}</span>`;document.body.appendChild(d);
 const w=d.offsetWidth;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=(r.top>d.offsetHeight+12?r.top-d.offsetHeight-8:r.bottom+8)+'px';clearTimeout(wordShow.t);wordShow.t=setTimeout(()=>d.remove(),ph?6000:4500);if(!/^['’]/.test(t))tapSay(t)}
function wordPop(el){const [A,i]=wdRow(el);wordShow(el.textContent,A,i,el.getBoundingClientRect())}
/* the long press: the word under the finger, inside a button or a link. In a word quiz it would be the answer */
const WDHOLD=450;let WDH=null;
function wordAt(x,y,b){const r=document.caretRangeFromPoint?document.caretRangeFromPoint(x,y):null,n=r&&r.startContainer;if(!n||n.nodeType!==3||!b.contains(n))return null;const T=[...n.data.matchAll(WDX)],i=T.findIndex(m=>m.index<=r.startOffset&&r.startOffset<=m.index+m[0].length);if(i<0)return null;const q=document.createRange();q.setStart(n,T[i].index);q.setEnd(n,T[i].index+T[i][0].length);return [T[i][0],T.map(m=>m[0]),i,q.getBoundingClientRect()]}
const wdQuiz=()=>cur==='session'&&S&&S.items[S.i]&&/^(vh|ve|vs|vm|match)$/.test(S.items[S.i].type)&&!S.items[S.i]._done;
const wdDrop=()=>{if(WDH){clearTimeout(WDH.t);if(!WDH.on)WDH=null}};
addEventListener('pointerdown',e=>{if(WDH)clearTimeout(WDH.t);WDH=null;const b=e.target.closest&&e.target.closest('button,a,summary');if(!b||b.closest('.nowd')||wdQuiz())return;const h=WDH={x:e.clientX,y:e.clientY,on:false};h.t=setTimeout(()=>{const w=wordAt(h.x,h.y,b);if(WDH===h&&w&&dxFind(w[0])){h.on=true;buzz(12);wordShow(...w)}},WDHOLD)},{passive:true});
addEventListener('pointermove',e=>{if(WDH&&Math.hypot(e.clientX-WDH.x,e.clientY-WDH.y)>10)wdDrop()},{passive:true});
['pointerup','pointercancel','scroll'].forEach(k=>addEventListener(k,wdDrop,{passive:true,capture:true}));
/* after a long press the button does nothing */
addEventListener('click',e=>{if(WDH&&WDH.on){e.preventDefault();e.stopPropagation()}WDH=null},true);
addEventListener('contextmenu',e=>{if(WDH&&e.target.closest&&e.target.closest('button,a,summary'))e.preventDefault()});

/* ---------- the items ---------- */
const gramK=x=>x.o&&x.k!=='subj'&&x.k!=='rest';
const sentOf=(W,k,alt)=>W.map((x,j)=>(j===k?(alt==='(בלי מילה)'?'':alt):x.w)+(x.p||'')).filter(Boolean).join(' ').replace(/ ([.,?!])/g,'$1').replace(/^./,c=>c.toUpperCase());
/* the wagon worth asking about: the grammar first */
function gapAt(id,i){const W=wagOf(id,i);if(!W)return -1;const ky=W.findIndex(x=>x.key);if(ky>=0)return ky;const g=W.findIndex(gramK);return g>=0?g:W.findIndex(x=>x.o)}
const gapKeys=id=>wagEx(id).flatMap(x=>wagOf(id,x.i).map((w,k,W)=>gramK(w)&&(w.key||!W.some(z=>z.key))?'gap:'+id+':'+x.i+':'+k:null)).filter(Boolean);
const bestKeys=id=>wagEx(id).filter(x=>wagOf(id,x.i).some(gramK)).map(x=>'best:'+id+':'+x.i);
/* two wrong versions of a sentence, each with one wrong wagon and its reason; from two different wagons when there are */
function variants(W,key){const D=W.map((x,k)=>[x,k]).filter(([x],_,a)=>gramK(x)&&(x.key||!W.some(z=>z.key)));if(!D.length)return null;const r=seeded(key),out=[],right=sentOf(W,-1);
 const add=(d,j)=>{const [x,k]=d,o=x.o[j],s=sentOf(W,k,o[0]);if(s!==right&&!out.some(y=>y[0]===s))out.push([s,o[1]])};
 if(D.length>1){const a=Math.floor(r()*D.length),b=(a+1+Math.floor(r()*(D.length-1)))%D.length;add(D[a],Math.floor(r()*2));add(D[b],Math.floor(r()*2))}
 for(const d of D)for(const j of [0,1])if(out.length<2)add(d,j);return out.length===2?out:null}
/* Which of two close sentences to ask about. A sentence that is there only to show a mistake has no Hebrew of its own, just a
   remark in brackets, and then the question is always about the right one. same: both say the same thing, so there is no question. */
const pqBad=x=>!String(x[1]).replace(/\([^)]*\)/g,'').replace(/[…\s.,!?״"]/g,'');
function pqSide(x,s){if(!x||x.same||x.a[1]===x.b[1])return null;const a=pqBad(x.a),b=pqBad(x.b);return a&&b?null:a?'b':b?'a':s}
/* the n-th pair of a tool that can be asked, for its lessons */
function pqKey(id,n){const L=TM[id].pairs.map((x,i)=>[i,pqSide(x,n?'b':'a')]).filter(x=>x[1]),x=L[n]||L[0];return x?'pq:'+id+':'+x[0]+':'+(x[1]==='b'?1:0):null}
/* What the ear cannot tell apart is not a question of "what did you hear": should have and should of, used to and use to, asked to and ask to */
function sameSound(a,b){const N=s=>' '+words(s).map(w=>lc(w)).join(' ')+' ',f=s=>N(s).replace(/ have /g,' of ').replace(/ used? to /g,' use to ').replace(/(\w)e?d (t|d)/g,'$1 $2').replace(/e (t|d)/g,' $1');return f(a)===f(b)}
/* short sentences whose two sides fit on a half-screen button */
const MPL={};
function matchPool(id){if(MPL[id])return MPL[id];const t=TM[id],o=[];const add=(e,h)=>{e=e.replace(/…/g,'').trim();h=String(h).replace(/\([^)]*\)/g,'').replace(/…/g,'').trim();if(e&&h&&e.length<=30&&h.length<=30&&!o.some(x=>x[0].toLowerCase()===e.toLowerCase()||x[1]===h))o.push([e,h])};
 easyEx(id).forEach(x=>add(x.e.e,x.e.h));t.chunks.forEach(c=>add(c.e,c.h));if(o.length<4)t.examples.slice().sort((a,b)=>a.e.length-b.e.length).slice(0,8).forEach(e=>{if(o.length<6&&!o.some(x=>x[0]===e.e))o.push([e.e,e.h])});return MPL[id]=o}
function mkQ(p,key){const ty=p[0];if(!QT.has(ty))return undefined;
 const id=p[1],t=TM[id],i=+p[2];if(!t)return null;const e=t.examples[i];
 if(ty==='tip'){const x=(window.TIPS[id]||[])[i];return x?{type:ty,key,t:id,src:{s:x[0],t:x[1],e:x[2].replace(/\*/g,''),m:x[2],h:x[3]}}:null}
 if(ty==='match'){const L=matchPool(id);if(L.length<4)return null;const r=seeded(key),n=+p[2];const from=L.slice(0,Math.max(8,4*(n+1)));return {type:ty,key,t:id,src:{e:''},pairs:from.map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).slice(0,4).map(x=>x[0])}}
 if(ty==='pq'){const x=t.pairs[i],s=pqSide(x,+p[3]?'b':'a');return s?{type:ty,key,t:id,src:{e:x[s][0],h:x[s][1],y:x.w},o:[x[s][0],x[s==='a'?'b':'a'][0]]}:null}
 if(!e)return null;
 if(ty==='rep')return {type:ty,key,t:id,src:e};
 if(ty==='htiles')return {type:ty,key,t:id,src:e,aud:true};
 const W=wagOf(id,i);
 if(ty==='gap'){const k=+p[3];return W&&W[k]&&W[k].o?{type:ty,key,t:id,src:e,w:W,k}:null}
 if(ty==='best'){const v=W&&variants(W,key);return v?{type:ty,key,t:id,src:e,w:W,o:v}:null}
 if(ty==='hear'){let o=+p[3]===2&&W?(variants(W,key)||[]).map(x=>x[0]):[];if(o.some(x=>sameSound(x,e.e))){const all=[];W.forEach((x,k)=>{if(gramK(x))x.o.forEach(y=>{const s=sentOf(W,k,y[0]);if(!sameSound(s,e.e)&&!all.some(z=>sameSound(z,s)))all.push(s)})});o=all.slice(0,2)}
  if(o.length<2){const r=seeded(key),n=words(e.e).length;o=easyEx(id).filter(x=>x.i!==i&&x.e.e!==e.e).map(x=>[x.e.e,Math.abs(words(x.e.e).length-n)+r()]).sort((a,b)=>a[1]-b[1]).slice(0,2).map(x=>x[0])}
  return o.length===2?{type:ty,key,t:id,src:e,o}:null}
 return null}
/* the keys of one type, for the practice rounds */
function poolQ(type,ok){const k=[];const each=f=>T.forEach(t=>{if(ok(t.id))k.push(...f(t.id))});
 if(type==='gap')each(gapKeys);if(type==='best')each(bestKeys);if(type==='match')each(id=>[0,1,2].map(n=>'match:'+id+':'+n));
 if(type==='hear'||type==='htiles')if(HAS_TTS)each(id=>easyEx(id).filter(x=>words(x.e.e).length>=(type==='hear'?2:3)&&words(x.e.e).length<=9).map(x=>type+':'+id+':'+x.i+(type==='hear'?':2':'')));
 if(type==='pq')each(id=>TM[id].pairs.flatMap((x,i)=>['a','b'].map((s,k)=>pqSide(x,s)===s?'pq:'+id+':'+i+':'+k:null)).filter(Boolean));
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
 return null}

/* ---------- drawing ---------- */
const hiEx=m=>esc(m).replace(/\*(.+?)\*/g,'<mark>$1</mark>');
/* what is said about an idea (TIP_BOOK): the open paragraphs, why this way and not another, and the rest of the explanation by sections.
   Nothing comes twice: a paragraph is open, or it is inside, in one idea of the four. */
const bookRefs=(T,r)=>r.trim().split(/\s+/).filter(Boolean).flatMap(x=>{const [s,p]=x.split('.');return p===undefined?T.sections[parseInt(x)].p.map((_,j)=>[parseInt(x),j]):[[+s,+p]]});
function tipParts(id,i){const T=TM[id],w=window.TIP_BOOK[id][i],P=([s,p])=>T.sections[s].p[p],[r,own]=w.b.split('|'),more=[];
 bookRefs(T,w.m).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).forEach(z=>{const l=more[more.length-1];if(l&&l.s===z[0])l.p.push(P(z));else more.push({s:z[0],h:T.sections[z[0]].h,p:[P(z)]})});
 return {body:bookRefs(T,r).map(P).concat(own?[own.trim()]:[]),x:w.x,more}}
/* a wrong sentence next to the right one, or two right sentences that mean different things, and the reason */
const cvRow=(e,k,h)=>`<div class="cv ${k}">${k==='df'?'':`<span class="fi" role="img" aria-label="${k==='ok'?'נכון':'לא נכון'}">${k==='ok'?ICOK:ICNO}</span>`}<div class="cvt"><div class="ltr">${esc(e)}</div>${h?`<p class="mut">${fmt(h)}</p>`:''}</div>${k==='no'?'':playBtn(e.replace(/…/g,''))}</div>`;
const vsHTML=c=>`<div class="cvs">${c.length===3?cvRow(c[0],'no')+cvRow(c[1],'ok'):cvRow(c[0],'df',c[1])+cvRow(c[2],'df',c[3])}${paraHTML(c[c.length-1])}</div>`;
const whyNot=id=>window.TIP_BOOK[id].flatMap(w=>w.x);
function tipHTML(it){const s=it.src,w=tipParts(it.t,+it.key.split(':')[2]);const H=p=>p.startsWith('§')?formulaHTML(p.slice(1)):paraHTML(p);ttsSoon(it,450,()=>autoSay(s.e));
 return `<div class="tip"><div class="tiptr">${trolley('happy',{cls:'peek'})}<span class="tipi">${uIcon('bulb')}</span></div><p class="tipt">${fmt(s.t)}</p><div class="tipx"><div class="row" style="flex-wrap:nowrap">${playBtn(s.e)}<div class="ltr tipe">${hiEx(s.m)}</div></div><p class="heb0">${esc(s.h)}</p></div><div class="secs tipw">${w.body.map(H).join('')}</div><details class="moreb"><summary>למה ככה, ולא אחרת?</summary><div class="secs">${w.x.map(vsHTML).join('')}${w.more.map(g=>`<h3>${fmt(g.h)}</h3>${g.p.map(H).join('')}`).join('')}</div></details></div>${acts('<button class="btn wide" data-act="next">הבנתי</button>')}`}
const acts=b=>`<div class="acts">${b}</div>`;
/* four pairs: tap one on each side */
function matchHTML(it){it._done=false;it._err=0;it._left=4;it._sel=null;const r=seeded(it.key+'r'),mix=a=>a.map(x=>[x,r()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);const I=[0,1,2,3];
 const col=(k,c)=>`<div class="mcol">${mix(I).map(i=>`<button class="${c}" data-act="mt" data-k="${k}" data-i="${i}">${esc(it.pairs[i][k])}</button>`).join('')}</div>`;
 return `<div class="match">${col(1,'')}${col(0,'ltr')}</div><div id="fb"></div>`}
function matchTap(b){const it=S.items[S.i];if(!it||it._done)return;const k=b.dataset.k,i=b.dataset.i,s=it._sel;if(k==='0')tapSay(it.pairs[+i][0]);
 if(!s||s.dataset.k===k){if(s)s.classList.remove('on');if(s===b){it._sel=null;return}b.classList.add('on');it._sel=b;sfx('tap');return}
 it._sel=null;s.classList.remove('on');if(s.dataset.i===i){[s,b].forEach(x=>{x.classList.add('ok');x.disabled=true;sparkEl(x,8,180)});it._left--;if(it._left)sfx('tap');else{it._done=true;const ok=it._err<=1;finish(it,ok);putSheet(sheet(ok,{t:ok?null:'סיימת. הזוגות יחזרו עוד פעם.'}))}}
 else{it._err++;[s,b].forEach(x=>{x.classList.remove('no');void x.offsetWidth;x.classList.add('no');setTimeout(()=>x.classList.remove('no'),450)});buzz(40)}}

/* ---------- speaking: the phone listens, compares, and shows which words it caught ---------- */
const canTalk=()=>HAS_SR&&navigator.onLine!==false&&!(S&&S.notalk);
function cover(heard,list){let best={r:0,A:[],hit:new Set()};for(const e of list)for(const a of canon(e))for(const b of canon(heard)){const A=a.split(' '),B=b.split(' ');const l=lcs(A,B).len,r=l/Math.max(A.length,B.length);if(r>best.r)best={r}}return best.r}
let EAR=null;
function earStop(){if(EAR){try{EAR.abort()}catch(e){}EAR=null}}
function earStart(btn,done){if(EAR){try{EAR.stop()}catch(e){}return}if(!SR)return;let r;ttsStop();try{r=new SR()}catch(e){return}
 EAR=r;r.lang='en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=4;let fin=null;const lab=btn.querySelector('b');btn.classList.add('rec');if(lab)lab.textContent='מקשיב…';
 r.onresult=e=>{const x=e.results[e.results.length-1];const h=$('#heard');if(h)h.textContent=x[0].transcript;if(x.isFinal){fin=[];for(let i=0;i<x.length;i++)fin.push(x[i].transcript)}};
 r.onerror=e=>{const c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed'){toast('המיקרופון לא אושר. אפשר לאשר בהגדרות האתר בדפדפן. בינתיים אמור בקול ולחץ ״אמרתי״.');if(S)S.nomic=true}else if(c==='network')toast('זיהוי דיבור צריך אינטרנט. אמור בקול ולחץ ״אמרתי״.');else if(c==='no-speech')toast('לא שמעתי כלום. נסה שוב, קרוב יותר לטלפון.')};
 r.onend=()=>{if(EAR===r)EAR=null;if(btn.isConnected){btn.classList.remove('rec');if(lab)lab.textContent='לחץ ודבר'}if(fin&&fin.length)done(fin)};
 try{r.start()}catch(e){EAR=null;btn.classList.remove('rec')}}
const micMain=a=>`<button class="btn wide micb" data-act="${a}">${IC.mic}<b>לחץ ודבר</b></button><div id="heard" class="ltr mut small" aria-live="polite"></div>`;
function repHTML(it){const s=it.src;it._done=false;ttsSoon(it,400,()=>autoSay(s.e));
 return `<div class="seen"><div class="q ltr">${enW(s.e)}</div><p class="heb0">${esc(s.h)}</p></div>${bigPlay(s.e)}<div id="fb"></div>${acts((canTalk()&&!S.nomic?micMain('repmic')+'<button class="ghost wide" data-act="repdone">אמרתי בלי מיקרופון</button>':'<button class="btn wide" data-act="repdone">אמרתי בקול</button>')+noTalk())}`}
const noTalk=()=>S&&(S.mode==='check'||S.mode==='gate')?'':'<button class="link" data-act="notalk">לא יכול לדבר עכשיו</button>';
function repMic(btn){const it=S.items[S.i];earStart(btn,h=>{if(!S||S.items[S.i]!==it||it._done)return;const r=Math.max(...h.map(x=>cover(x,[it.src.e].concat(arr(it.src.a)))));MICUSED=true;if(r>=.6){repDone(it,r);return}
  it._tries=(it._tries||0)+1;putSheet(sheet(null,{t:'כמעט. נסה שוב, לאט יותר',pre:`<p class="mut small" style="margin:0">שמעתי: <bdi dir="ltr">${esc(h[0])}</bdi></p>`,btn:`<div class="nextbar"><button class="btn wide" data-act="reptry">לנסות שוב</button><button class="ghost wide" data-act="repdone">להמשיך</button></div>`}))})}
function repDone(it,r){if(!it||it._done)return;it._done=true;earStop();addSpoken();S.ok++;S.done++;S.log.push(1);if(r===undefined){next();return}S.combo=(S.combo||0)+1;sfx('ok',S.combo-1);comboChip();putSheet(sheet(true,{t:r>=.9?'נשמע מצוין!':'יפה, זה ברור!'}))}
/* the learner cannot speak, or cannot listen, right now: the rest of the round changes to building and choosing */
function swapItems(map){if(!S)return;const L=S.items.slice(0,S.i);S.items.slice(S.i).forEach(x=>{const k=map(x);if(k===undefined)L.push(x);else if(k){const y=mk(k);if(y){if(x._re)y._re=true;if(x._m)y._m=x._m;L.push(y)}else L.push(x)}});S.items=L;renderSession()}
function noTalkNow(){S.notalk=true;if(S.mode==='flow'){const k=[...new Set(S.items.slice(S.i).filter(x=>x.type==='flow').map(x=>x.key.split(':').slice(1,3).join(':')))];S.items=S.items.slice(0,S.i).concat(k.map(x=>mk('tiles:'+x)||mk('best:'+x)).filter(Boolean));S.quiet=true;renderSession();return}
 swapItems(x=>{const p=x.key.split(':');if(p[0]==='ts')return p.slice(0,3).join(':')+':t';if(x.type==='say')return mk('best:'+p[1]+':'+p[2])?'best:'+p[1]+':'+p[2]:'tiles:'+p[1]+':'+p[2];if(x.type==='chain'||x.type==='rep'||x.type==='shadow')return null;return undefined})}
function muteNow(){S.mute=true;hearOff()}
function hearOff(){swapItems(x=>{const p=x.key.split(':');if(x.type==='hear'){const b='best:'+p[1]+':'+p[2];return mk(b)?b:'tiles:'+p[1]+':'+p[2]}if(x.type==='htiles')return 'tiles:'+p[1]+':'+p[2];return undefined})}

/* ---------- the answer sheet at the bottom ---------- */
const PRAISE=['נכון!','מעולה!','בדיוק!','יפה מאוד!','מצוין!'];
const ICOK=SV+'<path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',ICNO=SV+'<path d="M6 6l12 12M18 6L6 18"/></svg>';
/* the first sentence of an explanation: enough for now, the rest is one tap away */
function short1(y){y=String(y||'');const m=y.match(/^[\s\S]{24,}?[.?!](?=\s|$)/);return m?m[0]:y}
/* what is left to say after short1, for the full explanation */
const rest1=y=>{const r=String(y||'').slice(short1(y).length).trim();return r?`<p>${fmt(r)}</p>`:''};
function sheet(ok,o={}){const t=o.t||(ok?PRAISE[(S?S.i:0)%PRAISE.length]:'התשובה הנכונה:');
 return `<div class="fb sheet ${ok===null?'':ok?'ok':'no'}"><span class="shtr">${trolley(ok===null?'think':ok?(S&&S.combo>=5?'star':'joy'):'sad',{cls:ok===null?'peek':ok?'hop':'nod'})}</span><h3>${ok===null?'':`<span class="fi">${ok?ICOK:ICNO}</span>`}${esc(t)}</h3><div class="fbin">${o.pre||''}${o.en?`<div class="row fben">${playBtn(o.en)}<div class="ltr">${enW(o.en)}</div></div>`:''}${o.he?`<p class="heb0">${esc(o.he)}</p>`:''}${o.short?`<p class="why1">${fmt(o.short)}</p>`:''}${o.full?`<details class="moreb"${o.open===undefined?ok===false?' open':'':o.open?' open':''}><summary>${o.sum||'הסבר מלא'}</summary><div class="full">${o.full}</div></details>`:''}${o.post||''}</div>${o.btn===undefined?nextBtn:o.btn}</div>`}
function putSheet(h,en){const f=$('#fb');if(!f)return;f.innerHTML=h;padSheet();if(en)autoSay(en)}
/* the question stays reachable above the sheet */
function padSheet(){const b=document.querySelector('#fb .sheet,#chn .sheet');view.style.paddingBottom=b?b.offsetHeight+20+'px':'';if(!b)return;const a=document.querySelector('.opts .ok,#ansrow,.sess .q');if(!a)return;const d=a.getBoundingClientRect().bottom+30-(innerHeight-b.offsetHeight);if(d>0)scrollBy({top:d,behavior:'auto'})}
const comboChip=()=>{const c=$('#combo');if(c){const n=S.combo||0;c.innerHTML=n>=3?achIcon('flame')+'<b>'+n+'</b>':'';c.classList.toggle('on',n>=3);if(n>=3&&n%5===0){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}}};

