/* ---------- effects: sounds, confetti, streaks of right answers, full-screen moments ----------
   Everything here is feedback for something that was really done. Two switches in the settings: sounds (SET.snd) and
   effects (SET.fx). With "reduce motion" on the phone nothing flies and nothing covers the screen. */
const fxOn=()=>SET.fx!==false&&!calm();

/* ---------- sounds, made on the spot (no files) ---------- */
let AC=null,NOISE=null;
function sfx(k,up){if(SET.snd===false)return;try{const X=window.AudioContext||window.webkitAudioContext;if(!X)return;AC=AC||new X();if(AC.state==='suspended')AC.resume();const t=AC.currentTime;
 const note=(f,at,d,ty,g,to)=>{const o=AC.createOscillator(),v=AC.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t+at);if(to)o.frequency.exponentialRampToValueAtTime(to,t+at+d);v.gain.setValueAtTime(0,t+at);v.gain.linearRampToValueAtTime(g||.12,t+at+.01);v.gain.exponentialRampToValueAtTime(.0001,t+at+d);o.connect(v);v.connect(AC.destination);o.start(t+at);o.stop(t+at+d+.02)};
 const hiss=(at,d,f,g,ty,to)=>{if(!NOISE){NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const a=NOISE.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=AC.createBufferSource(),b=AC.createBiquadFilter(),v=AC.createGain();s.buffer=NOISE;b.type=ty||'bandpass';b.frequency.setValueAtTime(f,t+at);if(to)b.frequency.exponentialRampToValueAtTime(to,t+at+d);v.gain.setValueAtTime(g||.1,t+at);v.gain.exponentialRampToValueAtTime(.0001,t+at+d);s.connect(b);b.connect(v);v.connect(AC.destination);s.start(t+at,Math.random()*.5);s.stop(t+at+d+.02)};
 const s=Math.pow(2,[0,2,4,5,7,9,11,12][Math.min(up||0,7)]/12);
 if(k==='ok'){note(659*s,0,.16,'triangle',.13);note(988*s,.08,.3,'triangle',.13);note(1976*s,.08,.2,'sine',.03)}
 else if(k==='no'){note(233,0,.18,'triangle',.13);note(185,.11,.28,'triangle',.13)}
 else if(k==='tap')note(520,0,.05,'sine',.05);
 else if(k==='pop')note(380,0,.1,'sine',.12,760);
 else if(k==='clack'){hiss(0,.05,2600,.22);note(170,0,.09,'square',.05,90)}
 else if(k==='tick')note(1250+30*(up||0),0,.035,'square',.018);
 else if(k==='coin'){note(988,0,.07,'square',.035);note(1319,.06,.28,'square',.035)}
 else if(k==='whoosh')hiss(0,.32,500,.16,'bandpass',3200);
 else if(k==='stamp'){note(120,0,.2,'sine',.4,48);hiss(0,.09,700,.3,'lowpass')}
 else if(k==='chug')hiss(0,up?.1:.06,up?900:1500,up?.07:.04);
 else if(k==='whistle')[0,.26].forEach((a,i)=>[587,740,880].forEach(f=>note(f*(i?1:.98),a,i?.6:.2,'triangle',.045)));
 else if(k==='brake')hiss(0,.6,3600,.1,'bandpass',900);
 else if(k==='combo')[0,4,7,12].forEach((n,i)=>note(660*Math.pow(2,n/12),i*.055,.2,'triangle',.09));
 else if(k==='chest'){[0,3,7,10,12,15,19].forEach((n,i)=>note(392*Math.pow(2,n/12),i*.06,.3,'triangle',.07));hiss(.1,.6,5000,.04,'highpass')}
 else if(k==='end'){[523,659,784,1047].forEach((f,i)=>note(f,i*.1,.34,'triangle',.11));[523,659,784,1319].forEach(f=>note(f,.46,.9,'triangle',.05))}}catch(e){}}
function buzz(p){if(SET.snd===false)return;try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}}

/* ---------- confetti: one canvas, which is removed when the last piece lands ---------- */
const FXCOL=['#ffc42e','#ff8a34','#f76aa6','#8f6bf2','#3f93f5','#22c3a0'];let FXC=null;
function fxAdd(L){if(!fxOn())return;if(!FXC){const c=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1);c.className='fxc';c.setAttribute('aria-hidden','true');c.width=innerWidth*d;c.height=innerHeight*d;document.body.appendChild(c);const g=c.getContext('2d');if(!g){c.remove();return}g.scale(d,d);FXC={c,g,p:[],t:performance.now()};requestAnimationFrame(fxStep)}
 FXC.p.push(...L.map(x=>Object.assign({w:0,g:900,d:1.2,r:Math.random()*6,vr:Math.random()*12-6,s:6+Math.random()*5,k:Math.floor(Math.random()*3),c:FXCOL[Math.floor(Math.random()*FXCOL.length)],l:1},x)));if(FXC.p.length>260)FXC.p.splice(0,FXC.p.length-260)}
function fxStep(now){const F=FXC;if(!F)return;const dt=Math.min(.034,(now-F.t)/1000),g=F.g,H=innerHeight;F.t=now;g.clearRect(0,0,innerWidth,H);
 F.p=F.p.filter(p=>{if(p.w>0){p.w-=dt;return true}p.l-=dt;if(p.l<=0||p.y>H+30)return false;p.vy+=p.g*dt;p.vx*=1-p.d*dt;p.vy*=1-p.d*.7*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
  g.save();g.globalAlpha=Math.min(1,p.l*2.5);g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;const s=p.s;
  if(p.k===0){g.scale(1,Math.cos(p.r*1.7));g.fillRect(-s/2,-s*.35,s,s*.7)}else if(p.k===1){g.beginPath();g.arc(0,0,s*.4,0,7);g.fill()}else{g.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5,q=i%2?s*.28:s*.65;g.lineTo(Math.sin(a)*q,-Math.cos(a)*q)}g.fill()}
  g.restore();return true});
 if(F.p.length)requestAnimationFrame(fxStep);else{F.c.remove();FXC=null}}
const rnd=(a,b)=>a+Math.random()*(b-a);
/* sparks around a point, and around the middle of an element */
function spark(x,y,n=14,v=260){fxAdd(Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2+rnd(-.2,.2),q=rnd(.6,1.15)*v;return {x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-90,l:rnd(.4,.75),g:620,s:rnd(5,9)}}))}
function sparkEl(el,n,v){if(!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height/2,n,v)}
/* two cannons from the sides, and a little rain */
function party(n=110){const W=innerWidth,H=innerHeight;fxAdd(Array.from({length:n},(_,i)=>i%3===2?{x:rnd(0,W),y:rnd(-60,-10),vx:rnd(-40,40),vy:rnd(60,200),g:160,d:.5,l:rnd(1.6,2.6),w:rnd(.1,.9)}:{x:i%3?-8:W+8,y:H*rnd(.5,.72),vx:(i%3?1:-1)*rnd(160,620),vy:-rnd(380,900),l:rnd(1.2,2.2),w:rnd(0,.16)}))}

/* ---------- inside a round ---------- */
/* the train on the progress line moves as soon as the answer is in */
function railGo(){const r=document.querySelector('.srail');if(!r||!S)return;const p=Math.round(100*(S.i+1)/S.items.length),i=r.querySelector('i'),s=r.querySelector('span');if(i)i.style.width=p+'%';if(s)s.style.insetInlineStart=Math.max(9,Math.min(88,p))+'%';r.classList.remove('go');void r.offsetWidth;r.classList.add('go')}
const CBT={3:'שלוש ברצף!',5:'חמש ברצף!',8:'שמונה ברצף!',10:'עשר ברצף!',15:'חמש־עשרה!',20:'עשרים ברצף!'};
function comboShow(n){const t=CBT[n];if(!t||!fxOn())return;sfx('combo');document.querySelectorAll('.cbo').forEach(x=>x.remove());const d=document.createElement('div');d.className='cbo'+(n>=8?' hot':'');d.setAttribute('aria-hidden','true');d.innerHTML=`<span>${trolley(n>=8?'star':'joy',{cls:'hop'})}<b>${t}</b></span>`;document.body.appendChild(d);setTimeout(()=>d.remove(),1250);setTimeout(()=>{const r=d.getBoundingClientRect();spark(innerWidth/2,r.top+r.height/2,n>=8?30:18,380)},90)}
/* every graded answer comes here */
function fxAnswer(ok){railGo();if(ok){const el=document.querySelector('.opts .ok')||document.querySelector('#ansrow')||document.querySelector('.wagc');if(el)sparkEl(el,S.combo>=5?20:12,S.combo>=5?320:240);comboShow(S.combo)}}
/* a word that moved from one place to another flies there */
function flyFrom(r,el){if(!r||!el||!fxOn()||!el.animate)return;const q=el.getBoundingClientRect(),dx=r.left-q.left,dy=r.top-q.top;el.animate([{transform:`translate(${dx}px,${dy}px)`,zIndex:3},{transform:`translate(${dx*.15}px,${dy*.15-6}px)`,offset:.75},{transform:'none'}],{duration:230,easing:'cubic-bezier(.3,.7,.3,1)'})}
/* numbers that run up to their value */
function countUp(){document.querySelectorAll('[data-cu]').forEach(el=>{const to=+el.dataset.cu,pre=el.dataset.p||'',post=el.dataset.q||'';el.removeAttribute('data-cu');if(!fxOn()||!(to>0))return;const t0=performance.now(),D=750;let last=-1;const f=now=>{if(!el.isConnected)return;const k=Math.min(1,(now-t0)/D),v=Math.round(to*(1-Math.pow(1-k,3)));if(v!==last){el.textContent=pre+v+post;if(Math.floor(v/to*8)!==Math.floor(last/to*8))sfx('tick',Math.floor(k*12));last=v}if(k<1)requestAnimationFrame(f)};el.textContent=pre+'0'+post;requestAnimationFrame(f)})}

/* ---------- full-screen moments, one after the other ---------- */
let STQ=[],STEND=null;
function stage(list,then){STQ=list.slice();STEND=then||null;stageNext()}
function stageOff(){document.querySelectorAll('.bigm').forEach(x=>x.remove());STQ=[];STEND=null}
function stageNext(){document.querySelectorAll('.bigm').forEach(x=>x.remove());const o=STQ.shift();if(!o){const f=STEND;STEND=null;if(f)f();return}
 const d=document.createElement('div');d.className='bigm st-'+(o.k||'');d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=`<div class="rays" aria-hidden="true"></div><div class="stin">${o.html}</div><div class="stb"><button class="btn wide" data-act="stnext">${esc(o.btn||'להמשיך')}</button></div>`;document.body.appendChild(d);const b=d.querySelector('.btn');if(b)b.focus({preventScroll:true});if(o.run)setTimeout(()=>{if(d.isConnected)o.run(d)},60);countUp()}
/* the week of the streak: the last seven days, today is the last one */
const DAYL=['א׳','ב׳','ג׳','ד׳','ה׳','ו׳','ש׳'];
function weekRow(){const n=dayNum(today()),S1=new Set(P.days.concat(P.frozen||[]).map(dayNum));return `<div class="wkr">${[6,5,4,3,2,1,0].map(k=>{const d=new Date((n-k)*864e5).getUTCDay(),on=S1.has(n-k);return `<span class="${on?'on':''}${k===0?' td':''}"><i>${on?achIcon('check'):''}</i>${DAYL[d]}</span>`}).join('')}</div>`}
const stStreak=()=>{const s=streak();return {k:'streak',html:`<div class="bigf">${achIcon('flame')}<b data-cu="${s}">${s}</b></div><h1>${s===1?'יום ראשון ברצף':'ימים ברצף'}</h1>${weekRow()}<p>${s===1?'מחר ממשיכים. כל יום שומר על הלהבה.':'תחנה אחת ביום, והלהבה נשארת דולקת.'}</p>`,run:()=>{sfx('whoosh');spark(innerWidth/2,innerHeight*.3,26,360)}}};
const stGoal=()=>({k:'goal',html:`${trolley('star',{cls:'dance big'})}<h1>היעד היומי הושלם!</h1><p class="tixw">${tixIcon()}<b data-cu="10" data-p="+">+10</b></p><p>כל מה שתעשה עוד היום הוא בונוס.</p>`,run:()=>{sfx('whistle');party()}});
const stLevel=o=>({k:'level',html:`<div class="lvb">${levelOf(P.xp)}</div><h1>${esc(o.t)}</h1>${o.x?`<p class="tixw">${tixIcon()}<b data-cu="${o.x}" data-p="+">+${o.x}</b></p>`:`<p>${esc(o.d||'')}</p>`}${trolley('star',{cls:'dance'})}`,run:()=>{sfx('chest');party(80)}});
const stStamp=u=>({k:'stamp',html:`<h1>חותמת חדשה בדרכון</h1><div class="pasp">${stampHTML(u,true)}</div><p>היחידה ״${esc(u.title)}״ מאחוריך.</p><p class="tixw">${tixIcon()}<b data-cu="30" data-p="+">+30</b></p>`,run:d=>{setTimeout(()=>{sfx('stamp');buzz([0,60]);const s=d.querySelector('.stampx');sparkEl(s,34,420)},420)}});
