/* ---------- an arcade game that teaches ----------
   bridge  the bridge: a train is coming, and every right word puts down one more board. The sentence has to be ready before
           the train gets to the gap. Three misses end the ride.
   It uses only what was already met: the sentences of the tools that were learned. */
let ARC=null;
function arcStop(){if(ARC){ARC.over=true;if(ARC.raf)cancelAnimationFrame(ARC.raf);clearInterval(ARC.beat);ARC=null}}
const starRow=n=>`<div class="arst" role="img" aria-label="${n} מתוך 3 כוכבים">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}" style="--d:${i*.18}s">${achIcon('star')}</i>`).join('')}</div>`;
const arcHead=r=>`<div class="shead"><button class="x" data-act="arcq" aria-label="יציאה">${uIcon('close')}</button>${r}</div>`;
/* clock of a game: dt is capped, so time stands still while the phone is locked */
function arcLoop(f){const A=ARC;let t=performance.now();const g=n=>{if(ARC!==A||A.over)return;const dt=Math.min(.1,(n-t)/1000);t=n;f(dt);if(ARC===A&&!A.over&&A.st==='run')A.raf=requestAnimationFrame(g)};A.raf=requestAnimationFrame(g)}
const arcIntro=(k,h,p,best)=>`<section class="play1 arc">${arcHead('')}<div class="arin">${trolley('happy',{cls:'big peek'})}<h1>${h}</h1><p>${p}</p>${best?`<p><b>השיא שלך: ${best}</b></p>`:''}</div>${acts(`<button class="btn wide" data-act="arcgo" data-k="${k}">יאללה</button>`)}</section>`;

/* ---------- the bridge ---------- */
const BMAX=12;
function bridgeItems(){const L=nearTools();if(!L.length)return [];const w=UM[TU[L[L.length-1]]].world;const it=[];let g=0;const last=new Set(curUnit().tools.map(t=>t.id).filter(x=>L.includes(x))),by=[...last,...last,...L];
 while(it.length<BMAX+3&&g++<300){const id=by[Math.floor(Math.random()*by.length)],E=easyEx(id).filter(x=>{const n=words(x.e.e).length;return n>=3&&n<=(w>=3?10:8)}).slice(0,22),x=E[Math.floor(Math.random()*E.length)];if(!x)continue;const k='tiles:'+id+':'+x.i;if(!it.some(y=>y.key===k))it.push(mk(k))}
 return it.sort((a,b)=>words(a.src.e).length-words(b.src.e).length).slice(0,BMAX)}
function vBridge(){const u=ARC&&ARC.k==='bridge'?ARC.u:curUnit().id;if(!ARC||ARC.k!=='bridge')ARC={k:'bridge',u,st:'in'};
 if(ARC.st==='in')return arcIntro('bridge','הגשר','הרכבת בדרך, ובגשר חסרים קרשים. כל מילה נכונה מוסיפה קרש. תשלים את המשפט לפני שהיא מגיעה.',P.stat.bridgeBest?P.stat.bridgeBest+' משפטים':'');
 if(ARC.st==='end')return arcEnd();const A=ARC,it=A.it[A.i],w=UM[A.u].world;
 return `<section class="play1 arc">${arcHead(`<div class="hearts" role="img" aria-label="${A.hp} לבבות">${[1,2,3].map(i=>`<i class="${i<=A.hp?'on':''}"><svg viewBox="0 0 24 24"><path d="M12 20.500C5 15.500 2.500 12 2.500 8.500a5 5 0 0 1 9.500-2 5 5 0 0 1 9.500 2c0 3.500-2.500 7-9.500 12z"/></svg></i>`).join('')}</div><b class="rsc" id="rsc">${A.n}</b>`)}
 <div class="bsc scene" data-w="${w}">${horizonHTML(w)}<div class="bwat"></div><div class="bcl l"></div><div class="bcl r"></div><div class="bpl">${A.tk.map(()=>'<i></i>').join('')}</div><div class="btr" id="btr"><span class="bst"></span>${LOCO}</div></div>
 <div class="q bq">${esc(it.src.h)}</div><div class="tiles" id="ansrow" aria-label="המשפט שלך"></div><div class="tiles" id="bank" aria-label="המילים">${A.bank.map((x,i)=>`<button data-act="brt" data-i="${i}">${esc(x)}</button>`).join('')}</div></section>`}
function bridgeGo(){const A=ARC;A.it=bridgeItems();if(!A.it.length){toast('קודם שיעור אחד, ואז משחקים.');arcQuit();return}Object.assign(A,{st:'run',hold:true,i:0,n:0,hp:3,w:[]});sfx('whistle');A.beat=setInterval(()=>{if(ARC===A&&A.go&&!document.hidden)sfx('chug',A.bt=(A.bt||0)+1&1)},260);bridgeNext();arcLoop(dt=>bridgeTick(dt))}
function bridgeNext(){const A=ARC,it=A.it[A.i];A.tk=tileToks(it.src.e);A.ord=[it.src.e,...arr(it.src.a),...wOrders(it.src.e)].map(tileToks).filter(x=>x.length===A.tk.length&&x.map(lc).sort().join()===A.tk.map(lc).sort().join());A.got=[];A.bank=shuffle(A.tk.concat(distract(it.t,A.tk).slice(0,A.i>3?2:1)));A.p=0;A.x=0;A.er=0;A.go=true;A.T=(5+A.tk.length*2.1)*Math.max(.62,1-A.i*.035);render()}
/* the train: x is 0 when it comes in and 1 at the edge of the gap */
function bridgeTick(dt){const A=ARC;if(!A.go)return;A.x+=dt/A.T;const b=$('#btr');if(b){b.style.left=`calc(${(A.x*24).toFixed(2)}% - ${(A.x*8+66*(1-A.x)).toFixed(1)}px)`;b.classList.toggle('near',A.x>.72)}if(A.x>=1)bridgeMiss()}
function bridgeTap(b){const A=ARC;if(!A||A.st!=='run'||!A.go||b.disabled)return;const v=b.textContent;
 /* every order that is right may be built, for example with the time first */
 const ok=A.ord.filter(x=>A.got.every((w,i)=>lc(x[i])===w)&&lc(x[A.p])===lc(v));
 if(!ok.length){A.er++;A.x=Math.min(.99,A.x+.09);b.classList.remove('no');void b.offsetWidth;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);sfx('no');buzz(40);return}
 const r=b.getBoundingClientRect(),row=$('#ansrow'),n=document.createElement('button');n.textContent=v;n.disabled=true;row.appendChild(n);b.style.visibility='hidden';b.disabled=true;flyFrom(r,n);sfx('clack');buzz(8);const pl=document.querySelectorAll('.bpl i')[A.p];if(pl)pl.classList.add('on');A.got.push(lc(v));A.p++;
 if(A.p>=A.tk.length){A.go=false;A.n++;const it=A.it[A.i];rec(it,A.er===0);sfx('ok',A.n-1);const c=$('#rsc');if(c){c.textContent=A.n;c.classList.add('pop')}const t=$('#btr');if(t){t.classList.remove('near');t.classList.add('cross')}autoSay(it.src.e);setTimeout(()=>{if(ARC===A){const s=document.querySelector('.bsc');if(s)sparkEl(s,20,320)}},500);setTimeout(()=>{if(ARC===A)bridgeStep()},1500)}}
function bridgeMiss(){const A=ARC,it=A.it[A.i];A.go=false;A.hp--;A.w.push(it);rec(it,false);sfx('brake');buzz([60,40,60]);const t=$('#btr');if(t)t.classList.add('stop');const h=document.querySelectorAll('.hearts i')[A.hp];if(h)h.classList.remove('on');const row=$('#ansrow');if(row)row.innerHTML=A.tk.map((w,i)=>`<button disabled class="${i>=A.p?'mis':''}">${esc(w)}</button>`).join('');const bk=$('#bank');if(bk)bk.innerHTML='';autoSay(it.src.e);setTimeout(()=>{if(ARC===A)bridgeStep()},2600)}
function bridgeStep(){const A=ARC;A.i++;if(A.hp<=0||A.i>=A.it.length)bridgeEnd();else bridgeNext()}
function bridgeEnd(){const A=ARC;clearInterval(A.beat);cancelAnimationFrame(A.raf);A.st='end';A.stars=A.n>=A.it.length?3:A.n>=8?2:A.n>=4?1:0;A.rec=A.n>(P.stat.bridgeBest||0)&&A.n>0;P.stat.bridgeBest=Math.max(P.stat.bridgeBest||0,A.n);arcDone('bridge','i:'+A.u,A.stars,A.n>=3);render();arcParty()}

/* ---------- the end of a game ---------- */
function arcDone(k,nd,stars,ok){const A=ARC;A.ok=ok;A.tix=addTix(ok?3+stars*3:1);if(ok){if(!P.nd[nd])addXP(XP.lesson);P.nd[nd]=(P.nd[nd]||0)+1}markDay();gameAct(k);A.hold=false;POST=posts(CEL.splice(0))}
function arcParty(){const A=ARC;sfx(A.stars?'end':'pop');if(A.stars>=2)party(A.stars===3?130:70);countUp()}
function arcEnd(){const A=ARC,nx=nextUp(),bad=A.w.slice(0,3).map(x=>[x.src.e,x.src.h]);
 return `<section class="band fin arce">${trolley(A.stars===3?'star':A.stars?'joy':'happy',{cls:'dance big'})}${starRow(A.stars)}<h1><span data-cu="${A.n}">${A.n}</span> משפטים</h1><p class="mut">${A.rec?'שיא חדש!':'השיא שלך: '+P.stat.bridgeBest}</p><p class="tixw">${tixIcon()}<b data-cu="${A.tix}" data-p="+">+${A.tix}</b></p>
 ${bad.length?`<div class="card" style="text-align:start"><h3>שווה עוד מבט</h3>${bad.map(([e,h])=>`<div class="row" style="flex-wrap:nowrap;padding:5px 0">${playBtn(e)}<div style="flex:1"><div class="ltr" style="font-weight:700">${esc(e)}</div><div class="mut small">${esc(h)}</div></div></div>`).join('')}</div>`:''}
 <div class="finb">${A.ok?`<button class="btn cta" ${nx.attr}><span><small>${esc(nx.s)}</small><b>${fmt(nx.t)}</b></span>${uIcon('go')}</button><button class="btn2 wide" data-act="arcre">עוד משחק</button>`:`<button class="btn wide" data-act="arcre">לנסות שוב</button>`}<button class="ghost wide" data-act="go" data-h="home">למסלול</button></div></section>`}
function arcQuit(){const p=ARC&&ARC.from;arcStop();location.hash=p==='practice'?'#practice':'#home'}
function arcOpen(k,u){if(!nearTools().length){toast('קודם שיעור אחד, ואז משחקים.');return}arcStop();ARC={k,u:UM[u]?u:curUnit().id,st:'in',from:cur};if(location.hash==='#'+k)render();else location.hash='#'+k}
