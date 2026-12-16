/* ---------- tickets, gifts, the souvenir shop and the passport ----------
   Tickets come only from learning: a station, a perfect round, the daily goal, a gift on the path, a finished unit. They buy
   only looks for Trolley: nothing that is needed for learning costs anything.
   P.tix = tickets, P.own = {'c:mint': 1}, P.wear = {c, h, g, n, a, b}, P.stp = {unit: the day of its stamp}, P.nd['c:<tool>'] = a gift. */
const tixIcon=()=>'<svg class="tixi" viewBox="0 0 28 20" aria-hidden="true"><path d="M3 1h22a2 2 0 0 1 2 2v4a3 3 0 0 0 0 6v4a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2v-4a3 3 0 0 0 0-6V3a2 2 0 0 1 2-2z" fill="#ffc42e" stroke="#c48808" stroke-width="1.500"/><path d="M10 4v12" stroke="#c48808" stroke-width="1.800" stroke-dasharray="2.200 2.200"/><path d="M18.500 5.500l1.400 2.900 3.200.4-2.300 2.200.6 3.200-2.900-1.600-2.900 1.600.6-3.200-2.300-2.200 3.200-.4z" fill="#c48808"/></svg>';
const addTix=n=>{P.tix=Math.max(0,Math.round((P.tix||0)+n));return n};
const GOODS={c:['צבעים',TCOL,2],h:['כובעים',THAT,0],g:['משקפיים',TGLA,0],n:['לצוואר',TNEK,0],a:['ביד',THAND,0],b:['על הגב',TBACK,0]};
/* three stations a day bring about 65 tickets, and the whole path about 13,000. So: a small thing is two days of learning, a nice
   one is a week, and every shelf has one or two that are worth saving for. An item that was bought stays, whatever its price is now. */
const PRICE={'c:mint':90,'c:sky':90,'c:pink':90,'c:lime':100,'c:choc':100,'c:purple':120,'c:red':120,'c:night':180,'c:dots':220,'c:stripes':240,'c:bee':280,'c:jeans':300,'c:melon':350,'c:travel':450,'c:gold':900,'c:rainbow':1200,'c:galaxy':1600,
 'h:ears':120,'h:beanie':140,'h:beret':140,'h:straw':150,'h:cap':160,'h:party':180,'h:phones':240,'h:cowboy':260,'h:flower':280,'h:chef':290,'h:grad':320,'h:top':350,'h:pirate':380,'h:viking':500,'h:wizard':650,'h:halo':800,'h:crown':1500,'h:space':1800,
 'g:round':130,'g:three':160,'g:swim':190,'g:patch':220,'g:sun':260,'g:heart':300,'g:mono':350,'g:star':400,'g:pixel':600,
 'n:bow':110,'n:tie':120,'n:whistle':140,'n:scarf':160,'n:bell':190,'n:lei':250,'n:camera':280,'n:medal':420,'n:gem':1000,
 'a:balloon':100,'a:ice':130,'a:coffee':140,'a:flag':160,'a:book':190,'a:umbrella':220,'a:lens':260,'a:guitar':480,'a:wand':750,
 'b:tail':320,'b:cape':500,'b:fly':650,'b:wings':950,'b:glow':1400,'b:jet':2000};
const tnum=n=>Math.round(n||0).toLocaleString('en-US'),shelf=a=>Object.keys(GOODS[a][1]).sort((x,y)=>(PRICE[a+':'+x]||0)-(PRICE[a+':'+y]||0));
const owned=k=>k==='c:orange'||!!P.own[k];
let SHT='c';
const wearing=k=>{const [a,b]=k.split(':');return (wearNow()[a]||(a==='c'?'orange':''))===b};
const goodName=k=>{const [a,b]=k.split(':'),G=GOODS[a];return G&&G[1][b]?G[1][b][G[2]]:''};
/* what is already owned goes on or off with one tap. Something new opens a sheet first: Trolley tries it on, and only the button there buys */
function shopTap(k){const [a,b]=k.split(':');if(!goodName(k))return;if(!owned(k)){goodSheet(k);return}
 P.wear=Object.assign({},wearNow());if(wearing(k)&&a!=='c')delete P.wear[a];else P.wear[a]=b;sfx('pop');save();render();const t=document.querySelector('.shst .trol');if(t)t.classList.add('hop')}
function goodSheet(k){const [a,b]=k.split(':'),c=PRICE[k]||90,h=P.tix||0,can=h>=c;sfx('tap');
 modal(`<div class="gsh">${trolley('happy',{cls:'big hop',wear:Object.assign({},wearNow(),{[a]:b})})}<h2>${esc(goodName(k))}</h2><p class="tixw">${tixIcon()}<b>${tnum(c)}</b></p>${can?`<button class="btn wide" data-act="pay" data-k="${k}">לקנות</button><p class="mut">אחרי הקנייה יישארו לך ${tnum(h-c)} כרטיסים.</p>`:`<div class="bar" aria-hidden="true"><i style="width:${Math.floor(100*h/c)}%"></i></div><p>יש לך ${tnum(h)}. חסרים עוד <b>${tnum(c-h)}</b>.</p><button class="btn2 wide" data-act="mclose">להמשיך לחסוך</button>`}</div>`)}
function shopPay(k){const [a,b]=k.split(':'),c=PRICE[k]||90;if(!goodName(k)||owned(k))return;if((P.tix||0)<c){goodSheet(k);return}
 addTix(-c);P.own[k]=1;P.wear=Object.assign({},wearNow(),{[a]:b});achCheck();save();render();sfx('coin');buzz([20,40,20]);
 modal(`<div class="gsh">${trolley(wearNow().g==='star'?'happy':'joy',{cls:'big dance'})}<h2>${esc(goodName(k))}</h2><p>זה שלך, וטרולי כבר איתו.</p><button class="btn wide" data-act="mclose">יופי</button></div>`);
 setTimeout(()=>{const t=document.querySelector('.gsh .trol');if(t)sparkEl(t,30,380)},60)}
function vShop(){const [,G,ni]=GOODS[SHT],w=wearNow();
 return `<section class="shst scene" data-w="${curUnit().world}">${horizonHTML(curUnit().world)}<div class="shtix">${tixIcon()}<b>${tnum(P.tix)}</b></div><button class="trbtn" data-act="trol" aria-label="טרולי"><span class="tsay" hidden></span>${trolley('happy',{cls:'big'})}</button></section>
 <section class="band"><h1>חנות המזכרות</h1><p class="mut">כרטיסים מרוויחים רק על לימוד: תחנות, משחקים, משימות יומיות, הישגים ומתנות במסלול. יש לך ${items(Object.keys(PRICE).filter(owned).length)} מתוך ${Object.keys(PRICE).length}.</p>
 <div class="shtabs" role="group" aria-label="מדפים">${Object.keys(GOODS).map(k=>`<button data-act="shtab" data-k="${k}" aria-pressed="${k===SHT}">${GOODS[k][0]}</button>`).join('')}</div>
 <div class="goods">${shelf(SHT).map(b=>{const k=SHT+':'+b,o=owned(k),on=wearing(k),c=PRICE[k]||0;const show=Object.assign({},SHT==='c'?{}:{c:w.c},{[SHT]:b});return `<button class="good${on?' on':o?' own':(P.tix||0)>=c?' can':''}" data-act="buy" data-k="${k}">${trolley('happy',{wear:show})}<b>${esc(G[b][ni])}</b><span>${on?'עליו עכשיו':o?({c:'לצבוע',a:'לתת לו'}[SHT]||'להלביש'):`${tixIcon()}${tnum(c)}`}</span></button>`}).join('')}</div>
 <h2 class="sect" id="pass">הדרכון שלי</h2><p class="mut">חותמת על כל יחידה שסיימת. ${UNITS.filter(u=>stamped(u)).length} מתוך ${UNITS.length}.</p><div class="pgrid">${UNITS.map((u,i)=>stamped(u)?stampHTML(u):`<div class="stempty" data-w="${u.world}"><b>${i+1}</b></div>`).join('')}</div></section>`}

/* ---------- the passport ---------- */
const stamped=u=>!!P.nd['g:'+u.id];
function stampHTML(u,big){const d=P.stp[u.id],x=d?new Date(d*864e5):null,i=uIdx(u.id);return `<div class="stampx s${i%3}${big?' bigs':''}" data-w="${u.world}" style="--r:${[-9,6,-4,9,-7][i%5]}deg"><div><small>${esc(worldOf(u.world).t)}</small><b>${esc(u.title)}</b><small>${x?x.getUTCDate()+'.'+(x.getUTCMonth()+1)+'.'+x.getUTCFullYear():'Fluent Quest'}</small></div></div>`}

/* ---------- gifts on the path: one after the test of every tool ---------- */
function chestGift(id){const r=seeded('gift'+id);if(!owned('h:cap'))return {own:'h:cap',t:'כובע של כרטיסן!'};const i=tIdx(id);if(i%4===3&&(P.freeze||0)<2)return {fz:1,t:'הקפאה לרצף!',d:'אם תפספס יום אחד, הרצף שלך יישמר.'};return {tix:15+5*Math.floor(r()*4)}}
const TRUNK='<svg class="trunk" viewBox="0 0 160 140" aria-hidden="true"><g class="tkl"><path d="M14 62V44q0-30 34-30h64q34 0 34 30v18z" fill="#b5651d"/><path d="M14 62V50h132v12z" fill="#8a4a12"/><path d="M36 16v46M124 16v46" stroke="#ffc42e" stroke-width="9"/></g><path class="tkg" d="M20 62h120l-12-46H32z" fill="#fff3c4"/><path d="M14 62h132v54q0 12-12 12H26q-12 0-12-12z" fill="#c9752a"/><path d="M14 62h132v10H14z" fill="#8a4a12"/><path d="M36 62v66M124 62v66" stroke="#ffc42e" stroke-width="9"/><rect x="66" y="56" width="28" height="26" rx="5" fill="#ffc42e" stroke="#c48808" stroke-width="3"/><circle cx="80" cy="67" r="4" fill="#8a4a12"/><path d="M80 69v7" stroke="#8a4a12" stroke-width="3.500"/></svg>';
function openChest(id){const t=TM[id],k='c:'+id;if(!t)return;if(!passed(id)){toast('המתנה נפתחת אחרי מבחן התחנה.');return}if(P.nd[k]){toast('את המתנה הזאת כבר פתחת.');return}
 const g=chestGift(id);P.nd[k]=1;if(g.own){P.own[g.own]=1;P.wear=Object.assign({},wearNow(),{h:g.own.split(':')[1]})}if(g.fz)P.freeze=(P.freeze||0)+1;if(g.tix)addTix(g.tix);save();modalOff();
 const inside=g.own?trolley('joy',{cls:'hop'}):g.fz?`<span class="fzb">${achIcon('snow')}</span>`:`<p class="tixw">${tixIcon()}<b>+${g.tix}</b></p>`;
 stage([{k:'chest',btn:g.own?'איזה יופי':'לקחת',html:`<div class="chb">${TRUNK}<div class="chin">${inside}</div></div><h1 class="chh">${esc(g.t||'כרטיסים לחנות!')}</h1><p class="chh">${g.own?'טרולי כבר לובש אותו. בחנות המזכרות יש עוד.':g.fz?esc(g.d):'יש לך '+tnum(P.tix)+' כרטיסים.'}</p>`,run:d=>{sfx('tick');setTimeout(()=>{if(!d.isConnected)return;d.classList.add('open');sfx('chest');buzz([20,40,60]);const r=d.querySelector('.trunk').getBoundingClientRect();spark(r.left+r.width/2,r.top+r.height*.4,40,480)},fxOn()?750:0)}}],()=>{if(cur==='home'||cur.startsWith('unit')){render();pathScroll()}else location.hash='#home'})}

/* ---------- the first meeting, once ---------- */
function meetTrolley(){if(P.hi)return;P.hi=1;const n=learnedTools().length?20+Math.min(180,Math.floor((P.xp||0)/10)):0;if(n)addTix(n);save();if(!n)return;
 stage([{k:'hello',btn:'נעים להכיר',html:`${trolley('joy',{cls:'dance big'})}<h1>היי, אני טרולי</h1><p>אני המזוודה שלך למסע הזה. אני שמח איתך, ומתעודד איתך.</p><p class="tixw">${tixIcon()}<b data-cu="${n}" data-p="+">+${n}</b></p><p>אלה כרטיסים על מה שכבר למדת. אפשר לקנות לי איתם כובעים, משקפיים ועוד.</p>`,run:()=>{sfx('whistle');party(90)}}])}
