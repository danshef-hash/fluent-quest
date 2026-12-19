/* ---------- one ending for everything, and Trolley as the host ----------
   Every activity ends in the same way: Trolley, three numbers, the daily goal and the yellow button to the next station.
   A guided round and a free round draw it themselves (practice.js). The other activities (a conversation, a boss mission,
   listening, a minute of speaking, a debate, the monthly recording, a sound drill) call wrapUp() once, when they are done,
   show their feedback, and their last button (finBtn) opens #end. */
let FIN=null;
/* the last screen that is not an activity: where the X and the last button go back to */
let BACK='home';
const BACKRX=/^(home|unit|learn|map|practice|progress|story|listen|sounds|sound-.*|words|tool-.*|forms|mine|ladder|record|compass|glossary|debate)$|^unit-/;
/* nothing that was earned covers one of these screens: it waits for the end */
const BUSYRX=/^#(end$|scene|mission|sixty|debate|listen-|sound-|chat$|xray$|check$)/;
const inPath=()=>/^(home|unit|learn|map)/.test(BACK);

/* Trolley says one thing at the top of a screen */
const hostHTML=(t,o={})=>`<div class="host${o.cls?' '+o.cls:''}"><button class="trbtn" data-act="trol" aria-label="טרולי"><span class="tsay" hidden></span>${trolley(o.mood||'happy',{cls:'idle',wear:o.wear})}</button><div class="hbub">${fmt(t)}</div></div>`;
/* the head of an activity: a way out, and how far it is */
const shead=(pct,act='leave')=>`<div class="shead"><button class="x" data-act="${act}" aria-label="יציאה">${uIcon('close')}</button><div class="srail" role="img" aria-label="${Math.round(pct)}%"><i style="width:${pct}%"></i><span style="position:absolute;bottom:0;inset-inline-start:${Math.max(9,Math.min(88,pct))}%;width:0;height:22px">${LOCO}</span></div></div>`;
const finBtn=()=>acts('<button class="btn wide" data-act="go" data-h="end">לסיום</button>');

/* o: h = title, sub = a line under it, n = [[number, label, sign]] (two of them), tix = tickets, x0 = points before it,
   body = html, again = [label, attributes], mood, big = more confetti */
function wrapUp(o){FIN=Object.assign({},o,{tix:addTix(o.tix||0),xp:P.xp-(o.x0??P.xp),seen:false});save();return FIN}
const goalLine=()=>{const g=goalNow();return `<div class="goalr">${goalRing()}<span>${g.n>=g.of?'<b>היעד היומי הושלם!</b>':`<b>${g.n} מתוך ${g.of}</b> ביעד היומי`}</span></div>`};
const wonHTML=L=>L.length?`<div class="won">${L.slice(0,3).map(o=>`<div class="memr"><span class="wi">${achIcon(o.k==='freeze'?'snow':o.k==='quest'?'target':o.k==='flup'?'bolt':'trophy')}</span><b style="flex:1">${esc(o.t)}</b>${o.x?`<span class="tixs">${tixIcon()}+${o.x}</span>`:''}</div>`).join('')}</div>`:'';
const num3=L=>`<div class="fin3">${L.map(([v,l,q,tk])=>{const pre=q==='+'?'+':'',post=q&&q!=='+'?q:'';return `<div>${tk?`<b class="tn"><span data-cu="${v}" data-p="+">+${v}</span>${tixIcon()}</b>`:`<b data-cu="${v}" data-p="${pre}" data-q="${post}">${pre}${v}${post}</b>`}<span>${l}</span></div>`}).join('')}</div>`;
const items=n=>n===1?'פריט אחד':n+' פריטים';
const ctaHTML=nx=>`<button class="btn cta" ${nx.attr}><span><small>${esc(nx.s)}</small><b>${fmt(nx.t)}</b></span>${uIcon('go')}</button>`;
const backBtn=()=>inPath()?'<button class="ghost wide" data-act="go" data-h="home">למסלול</button>':'<button class="ghost wide" data-act="go" data-h="practice">לתרגול</button>';
function vEnd(){const F=FIN,first=!F.seen;if(first){F.seen=true;F.won=CEL.splice(0);POST=posts(F.won);save();sfx('end');buzz([30,60,30]);setTimeout(()=>{if(cur==='end'){countUp();if(F.mood!=='happy')party(F.big?150:90)}},30)}
 return `<section class="band fin">${trolley(F.mood||'joy',{cls:'big dance'})}<h1>${F.h}</h1>${F.sub?`<p class="mut">${fmt(F.sub)}</p>`:''}${num3([[F.xp,'נקודות','+'],...(F.n||[]).slice(0,1),[F.tix,'כרטיסים','+',1]])}${F.body||''}${goalLine()}${wonHTML(F.won)}
 <div class="finb">${ctaHTML(nextUp())}${F.again?`<button class="btn2 wide" ${F.again[1]}>${F.again[0]}</button>`:''}${backBtn()}</div></section>`}
