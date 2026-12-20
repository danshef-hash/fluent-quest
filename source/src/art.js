/* ---------- the look: themes, the train, the skyline of every world, icons ----------
   Every world is a railway line with a color (data-w="0".."6" sets it in style.css) and a skyline. Every unit is a
   station on the line, and every sentence is a train whose wagons are painted by what they do in the sentence. */

/* ---------- theme: auto (follows the phone), light or dark; kept in fq:settings ---------- */
const THEMES={auto:'לפי הטלפון',light:'בהירה',dark:'כהה'};
const themeNow=()=>{const t=SET.theme;if(t==='light'||t==='dark')return t;try{return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){return 'dark'}};
function applyTheme(){document.documentElement.dataset.theme=themeNow();barColor()}
/* the phone's status bar takes the color of the app's top bar */
function barColor(){const m=document.querySelector('meta[name=theme-color]'),t=$('#top');if(m&&t){const f=document.body.classList.contains('focus')?document.body:t;m.content=getComputedStyle(f).backgroundColor}}

/* ---------- the train ---------- */
const cars=tr=>tr.map(([w,k,l])=>`<div class="car ${k}"><b>${esc(w)}</b><small>${esc(l)}</small></div>`).join('');
/* A train stays on one rail when it can: the letters shrink down to a readable size, and only then it continues on a second rail. */
function fitTrains(){document.querySelectorAll('.train:not([data-fit])').forEach(t=>{const c=[...t.children];if(!c.length||!t.clientWidth)return;t.dataset.fit='1';
 const one=()=>c.every(x=>Math.abs(x.offsetTop+x.offsetHeight-c[0].offsetTop-c[0].offsetHeight)<4);
 const sizes=t.classList.contains('big')?[27,24,21,19,17]:[20,18,16];for(const s of sizes){t.style.setProperty('--fs',s+'px');if(one())return}
 t.style.setProperty('--fs',sizes[sizes.length-2]+'px')})}

/* ---------- the skylines ---------- */
const HZ=(()=>{const r=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}z`;const to=(x,y,w)=>r(x,y,w,120-y);
 const win=(x,y,nx,ny,dx,dy,skip)=>{let s='';for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)if(((i*7+j*5+(skip||0))%4)!==0)s+=r(x+i*dx,y+j*dy,3,4);return s};
 const house=(x,w,y,p)=>`M${x} 120V${y}l${w/2} ${-p} ${w/2} ${p}V120z`;
 return [
 /* 0: home, before the trip */ ['M0 120V84c40-26 84-30 126-10 34-24 82-28 124-4 46-26 104-22 150 8v42z',house(62,44,88,20)+r(94,66,7,16)+'M286 120v-20a13 17 0 1 1 8 0v20zM322 120v-15a10 13 0 1 1 6 0v15zM214 120v-13a9 12 0 1 1 5 0v13z',r(74,94,7,8)+r(88,94,7,8)],
 /* 1: the airport */ ['M0 120V98h400v22z'+to(212,80,150)+'M212 80q75-26 150 0z','M78 120l5-62h16l5 62zM68 58l5-18h36l5 18zM86 40v-16h3v16zM250 52l62-13c9-2 15 0 17 4-2 5-8 8-15 9l-19 4-25 22h-8l11-19-18 3-9 8h-6l5-14z',win(222,92,16,1,8,8,1)+r(78,46,26,5)],
 /* 2: a street of houses */ [house(0,60,74,22)+house(96,56,66,24)+house(196,70,72,24)+house(316,84,68,26),house(40,62,84,24)+house(146,56,88,22)+house(258,64,82,24)+house(352,60,90,20)+r(84,62,8,18)+r(302,60,8,18),win(56,92,3,2,12,11,1)+win(160,96,2,2,14,11,2)+win(274,92,3,2,13,11,3)+win(368,98,2,1,12,10,1)],
 /* 3: the office park */ [to(10,62,52)+to(118,50,44)+to(230,58,60)+to(340,46,48),to(48,78,78)+to(150,70,54)+to(268,80,82)+r(172,56,3,14)+r(290,70,20,10),win(56,86,8,3,9,10,1)+win(158,78,5,4,9,10,2)+win(277,88,8,3,9,10,3)],
 /* 4: towers going up */ [to(22,44,34)+to(104,30,30)+to(206,40,40)+to(338,28,36),to(60,64,48)+to(140,52,40)+to(250,70,62)+'M316 120V22h4v98zM286 26h74v4h-74zM318 14l-30 12h60zM294 30v18h2V30z',win(68,72,4,4,10,11,1)+win(148,60,3,5,11,11,2)+win(259,78,6,3,9,11,3)],
 /* 5: the big city */ [to(6,50,28)+to(60,34,26)+to(120,44,32)+to(250,36,28)+to(304,24,24)+to(366,42,34),to(30,58,36)+'M92 120V40l14-26 14 26v80z'+to(146,62,46)+'M212 120V30h30v90zM225 30V8h3v22z'+to(268,54,42)+to(330,60,40),win(37,66,3,4,10,12,1)+win(99,48,2,6,10,11,2)+win(154,70,4,4,10,11,3)+win(217,38,2,7,12,11,1)+win(275,62,3,4,12,12,2)+win(337,68,3,4,11,11,3)],
 /* 6: the stage */ ['M60 0L10 120h110zM200 0l-70 120h140zM340 0l-60 120h110z',Array.from({length:15},(_,i)=>{const x=6+i*28,y=106+(i%3)*3;return `M${x-13} 120q0-${120-y} 13-${120-y}t13 ${120-y}zM${x-6} ${y-4}a6 7 0 1 0 12 0a6 7 0 1 0-12 0`}).join(''),'']];
})();
const horizonHTML=n=>{const h=HZ[n]||HZ[1];return `<svg class="hz" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="h1p${n===6?' beam':''}" d="${h[0]}"/><path class="h2p" d="${h[1]}"/>${h[2]?`<path class="h3p" d="${h[2]}"/>`:''}</svg>`};
/* the colored scene at the top of the home, unit and tool screens */
const sceneTrack=(n,tr)=>`<div class="track">${horizonHTML(n)}<div class="train big">${cars(tr)}</div></div>`;
const LOCO='<svg class="loco" viewBox="0 0 52 22" aria-hidden="true"><path d="M11 3h14v14H2c0-8 3-14 9-14z" fill="var(--amber)"/><path d="M29 3h19a2 2 0 0 1 2 2v12H29z" fill="var(--sky)"/><path d="M25 13h4v2h-4z" fill="var(--rail)"/><path d="M11 6h4v5H6c1-3 2.5-5 5-5zM18 6h4v5h-4z" fill="#14213d"/><path d="M32 6h6v5h-6zM41 6h6v5h-6z" fill="#fff"/><circle cx="8" cy="18.5" r="3" /><circle cx="20" cy="18.5" r="3"/><circle cx="34" cy="18.5" r="3"/><circle cx="45" cy="18.5" r="3"/></svg>';

/* ---------- icons of the tools and games ---------- */
const UIC={lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',scan:'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 9h8M8 12h5M8 15h7"/>',duo:'<path d="M4 4h10a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M19 9a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2v3l-4-3h-3a2 2 0 0 1-2-2"/>',gift:'<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13"/><path d="M12 7c-5 0-6-4-3.500-4.500S12 7 12 7zM12 7c5 0 6-4 3.500-4.500S12 7 12 7z"/>',pairs:'<rect x="3" y="4" width="8" height="6" rx="1.500"/><rect x="13" y="14" width="8" height="6" rx="1.500"/><path d="M11 7h3v10"/>',bridge:'<path d="M2 9c3 0 4 5 10 5s7-5 10-5M2 14h20M6 14v6M18 14v6M12 14v3"/>',case:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.500 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>',blocks:'<rect x="3" y="13" width="8" height="8" rx="1.500"/><rect x="13" y="13" width="8" height="8" rx="1.500"/><rect x="8" y="3" width="8" height="8" rx="1.500"/>',scales:'<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',flag:'<path d="M6 21V4M6 4h12l-3 4 3 4H6"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6M9 12h4"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.500l-2 5-5 2 2-5z"/>',swap:'<path d="M4 8h14l-4-4M20 16H6l4 4"/>',line:'<path d="M2 12h20"/><circle cx="7" cy="12" r="2.5"/><circle cx="16" cy="12" r="2.5"/><path d="M7 5v3M16 16v3"/>',chunk:'<path d="M3 8h8v8H3zM13 8h8v8h-8zM11 12h2"/>',ear:'<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-5 2"/><path d="M10 10a2 2 0 0 1 4 0"/>',write:'<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>',wave:'<path d="M3 12h2M7 8v8M11 4v16M15 8v8M19 10v4"/>',mask:'<path d="M4 5c5 2 11 2 16 0v7c0 5-4 8-8 8s-8-3-8-8z"/><path d="M8 11h2M14 11h2M9 15c2 1.5 4 1.5 6 0"/>',clock:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',talk:'<path d="M3 4h12v8H8l-5 4zM18 9h3v11l-4-3h-7v-2"/>',rec:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/>',ladder:'<path d="M7 3v18M17 3v18M7 7h10M7 12h10M7 17h10"/>',words:'<path d="M4 6h16M4 12h10M4 18h13"/>',repeat:'<path d="M4 11a8 8 0 0 1 14-4l2 2M20 4v5h-5M20 13a8 8 0 0 1-14 4l-2-2M4 20v-5h5"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9"/>',forms:'<path d="M4 5h6v6H4zM14 5h6v6h-6zM9 14h6v6H9z"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',go:'<path d="M15 5l-7 7 7 7"/>'};
const uIcon=k=>SV+(UIC[k]||ACH_IC[k]||UIC.go)+'</svg>';
const jumpTabs=(list,label)=>`<div class="tabs" role="group" aria-label="${label}">${list.map(([id,l,c])=>`<button data-act="jump" data-i="${id}" class="${c||''}">${l}</button>`).join('')}</div>`;

/* ---------- what runs after the screen changes ---------- */
const calm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
/* after an answer: bring the result into view, without hiding the question */
function showFb(){const f=$('#fb');if(!f||f.dataset.seen||!f.firstElementChild||f.querySelector('.sheet'))return;f.dataset.seen='1';const y=f.getBoundingClientRect().top,lim=innerHeight*.5;if(y>lim)scrollBy({top:y-innerHeight*.34,behavior:calm()?'auto':'smooth'})}
/* a conversation: after every turn, bring the answer box (or the next button) into view */
function chatEnd(){const e=$('#mA')||$('#dbA')||document.querySelector('[data-act=mfb],[data-act=dbfb]');if(e)e.scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'})}
function tabSpy(){const t=document.querySelector('.tabs');if(!t)return;const bs=[...t.querySelectorAll('button')],lim=t.getBoundingClientRect().bottom+40;let on=null;bs.forEach(b=>{const s=document.getElementById(b.dataset.i);if(s&&s.getBoundingClientRect().top<=lim)on=b});
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-4&&scrollY>0)on=bs[bs.length-1];
 bs.forEach(b=>{const is=b===on;if((b.getAttribute('aria-current')==='true')!==is){if(is){b.setAttribute('aria-current','true');t.scrollTo({left:b.offsetLeft-(t.clientWidth-b.offsetWidth)/2,behavior:calm()?'auto':'smooth'})}else b.removeAttribute('aria-current')}})}
function lookInit(){applyTheme();try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',applyTheme)}catch(e){}
 new MutationObserver(()=>{fitTrains();showFb()}).observe(view,{childList:true,subtree:true});
 let w=innerWidth;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;document.querySelectorAll('.train[data-fit]').forEach(t=>delete t.dataset.fit);fitTrains()});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{document.querySelectorAll('.train[data-fit]').forEach(t=>delete t.dataset.fit);fitTrains()});
 let q=false;addEventListener('scroll',()=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;tabSpy()})},{passive:true})}
/* the top bar: the streak, and the color of the world while a scene is at the top of the screen */
function topBar(){const s=$('#stk');if(s){const n=streak();s.innerHTML=`${achIcon('flame')}<b>${n}</b><span class="vh"> ימים ברצף</span>`;s.classList.toggle('on',P.days.includes(today()))}
 const g=$('#gol');if(g){const x=goalNow();g.innerHTML=goalRing()+`<b>${Math.min(x.n,x.of)}/${x.of}</b>`}
 const tx=$('#tix');if(tx)tx.innerHTML=tixIcon()+`<b>${tnum(P.tix)}</b>`;
 const sc=view.querySelector('.scene'),b=document.body;b.classList.toggle('inscene',!!sc);b.classList.toggle('focus',!!view.querySelector('.shead,.fin'));if(sc)b.dataset.w=sc.dataset.w;else delete b.dataset.w;barColor()}
