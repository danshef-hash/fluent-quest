/* ---------- router & events ---------- */
let cur='home';
const NAV=[['home','בית',IC.home],['map','מפה',IC.map],['practice','אימון',IC.target],['mine','המשפט שלי',IC.chat],['progress','התקדמות',IC.chart]];
function nav(){const base=cur.split('-')[0];const sec={home:'home',map:'map',unit:'map',learn:'map',forms:'map',glossary:'map',scene:'map',place:'map',tool:'map',practice:'practice',session:'practice',mission:'practice',mine:'mine',progress:'progress'}[base]||'home';
 $('#nav').innerHTML=NAV.map(([h,l,i])=>`<a href="#${h}" class="${sec===h?'cur':''}" ${sec===h?'aria-current="page"':''}>${i}<span>${l}</span></a>`).join('')}
/* Routes: unit-<id>, tool-<id>, scene-<unit id>, mission-<mission id>. unit, learn, scene and mission alone mean the current unit. */
function render(){const h=cur,[base,arg]=[h.split('-')[0],h.slice(h.indexOf('-')+1)],has=h.includes('-');
 if(h==='session'){if(!S){location.hash='#practice';return}nav();renderSession();return}
 let html;
 if(base==='learn'||base==='unit')html=vUnit(has?arg:curUnit().id);else if(h==='map')html=vMap();else if(h==='place')html=vPlace();else if(base==='tool'&&TM[arg])html=vTool(arg);else if(h==='forms')html=vForms();else if(h==='practice')html=vPractice();else if(h==='mine')html=vMine();else if(h==='progress')html=vProgress();else if(h==='glossary')html=vGloss();else if(base==='scene')html=vScene(has?arg:curUnit().id);else if(base==='mission')html=vMission(has?arg:curUnit().mission);else html=vHome();
 view.innerHTML=html;nav();aiChip()}
function route(){const h=(location.hash||'#home').slice(1)||'home';const changed=h!==cur;cur=h;const base=h.split('-')[0],arg=h.slice(h.indexOf('-')+1);
 if(base==='scene'&&changed)SCN={uid:h.includes('-')?arg:curUnit().id,i:0,ans:[]};
 /* opening a unit makes it the one on the home screen */
 if(base==='unit'&&h.includes('-')&&UM[arg]&&P.cu!==arg){P.cu=arg;save()}
 if(h==='place'&&changed&&(!PL||PL.stage==='res')){placeNew();if(P.place)PL.stage='res'}clearTimer();if(h!=='session'&&S&&changed&&S.i>=S.items.length)S=null;render();if(changed)window.scrollTo(0,0)}
window.addEventListener('hashchange',route);
let undo=null;
function toast(msg,undoFn,label){const old=document.querySelector('.toast');if(old)old.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');const s=document.createElement('span');s.textContent=msg;d.appendChild(s);if(undoFn){const b=document.createElement('button');b.textContent=label||'בטל';b.className='btn2';b.onclick=()=>{undoFn();d.remove()};d.appendChild(b)}document.body.appendChild(d);setTimeout(()=>d.remove(),undoFn?6000:4500)}
function act(a,el){const it=S&&S.items[S.i];
 switch(a){
 case 'go':location.hash='#'+el.dataset.h;break;
 case 'start':startSession(el.dataset.mode,el.dataset.tool||null,el.dataset.title);break;
 case 'quit':clearTimer();if(S&&S.done)summary();else{S=null;location.hash='#practice'}break;
 case 'again':if(S)startSession(S.mode,S.tool,S.title);break;
 case 'next':next();break;
 case 'opt':answerMCQ(el);break;
 case 'tile':if(it&&!it._done){const i=+el.dataset.i;const k=it._sel.indexOf(i);if(k>=0)it._sel.splice(k,1);else it._sel.push(i);const e=$('#err');if(e)e.textContent='';drawTiles(it)}break;
 case 'treset':if(it&&!it._done){it._sel=[];drawTiles(it)}break;
 case 'tcheck':tcheck();break;
 case 'scheck':scheck();break;
 case 'hint1':{const hb=$('#hint');if(hb)hb.innerHTML=hintHTML(it.t)}break;
 case 'hint2':{const hb=$('#hint');if(hb)hb.innerHTML=`<p class="ltr" style="margin:0;font-size:18px;letter-spacing:1px">${esc(words(it.src.e).map(w=>w[0]+w.slice(1).replace(/[A-Za-z]/g,'_')).join(' '))}</p>`}break;
 case 'spoke':markSpoken(it);el.textContent='נספר ✓';el.disabled=true;break;
 case 'spoke1':addSpoken();el.textContent='נספר ✓';el.disabled=true;break;
 case 'selfok':if(it&&!it._flipped){flip(it);el.remove()}break;
 case 'slow':say(el.dataset.s,true);break;
 case 'shdone':if(it){addSpoken();S.ok++;S.done++}next();break;
 case 'bd':{const slot=el.nextElementSibling;if(slot)slot.innerHTML=slot.innerHTML?'':bdHTML(el.dataset.s)}break;
 case 'filter':FIL[el.dataset.id]=el.dataset.c;$('#exlist').innerHTML=exList(el.dataset.id);document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el?'true':'false'));break;
 case 'more':moreEx(el);break;
 case 'scnext':case 'scskip':{const f=$('#scA');const v=(f&&f.value||'').trim();if(a==='scnext'&&!v){$('#err').textContent='כתוב או הכתב תשובה, או לחץ ״דלג״.';return}if(MICUSED&&v)addSpoken();MICUSED=false;SCN.ans[SCN.i]=v;SCN.i++;view.innerHTML=vScene(SCN.uid);window.scrollTo(0,0)}break;
 case 'mstart':mStart();break;
 case 'msend':mSend();break;
 case 'mfb':mFeedback();break;
 case 'mreset':MS=null;render();break;
 case 'mlast':{const M=curM();MS.fb=missionOf(M.id).fb;MS.n=M.turns;render()}break;
 case 'mbuild':{const v=($('#mHe').value||'').trim();if(!v){$('#err').textContent='כתוב משפט בעברית קודם.';return}mBuild(v)}break;
 case 'msave':{const v=($('#mHe').value||'').trim();if(!v){$('#err').textContent='כתוב משפט בעברית קודם.';return}const x={id:'m'+Date.now().toString(36),he:v,en:'',ts:Date.now(),pending:true};MINE.unshift(x);saveMine();render();toast('המשפט נשמר. הוא יעובד כשהמאמן יהיה זמין.')}break;
 case 'mproc':{const m=MINE.find(x=>x.id===el.dataset.id);if(m){window.scrollTo(0,0);mBuild(m.he,m.id)}}break;
 case 'mhint':if(MB){MB.hn++;$('#mbox').innerHTML=mbHTML()}break;
 case 'mskel':if(MB){MB.sk=true;$('#mbox').innerHTML=mbHTML()}break;
 case 'mtry':mTry();break;
 case 'mrev':mReveal();break;
 case 'mdet':{const m=MINE.find(x=>x.id===el.dataset.id);const slot=el.closest('.t').querySelector('.detslot');if(m&&slot)slot.innerHTML=slot.innerHTML?'':mAnswerHTML({english:m.en,spoken:m.en,alternatives:m.alts,parts:m.parts,explanation:m.explanation,more:m.more})}break;
 case 'mdel':{const i=MINE.findIndex(x=>x.id===el.dataset.id);if(i<0)break;const [x]=MINE.splice(i,1);const dk=P.deck['mine:'+x.id];delete P.deck['mine:'+x.id];saveMine();save();render();toast('המשפט נמחק.',()=>{MINE.splice(i,0,x);if(dk)P.deck['mine:'+x.id]=dk;saveMine();save();render()})}break;
 case 'rate':rate=+el.dataset.v;P.rate=rate;save();render();break;
 case 'plstart':PL.stage='q';placeBlock();render();window.scrollTo(0,0);break;
 case 'plans':{if(!PL||PL.stage!=='q')break;const i=PL.block[PL.bi],v=el.dataset.v;PL.ans.push({i,a:v,ok:v===PLB[i].o[0]});PL.bi++;if(PL.bi>=PL.block.length)placeNext();render();window.scrollTo(0,0)}break;
 case 'plcando':PL.cando[+el.dataset.i]=+el.dataset.v;el.parentNode.querySelectorAll('button').forEach(b=>{const on=b===el;b.classList.toggle('btn',on);b.setAttribute('aria-pressed',on)});{const er=$('#err');if(er)er.textContent=''}break;
 case 'plfinish':if(CANDO.some((c,i)=>PL.cando[i]==null)){$('#err').textContent='ענה על כל חמש השאלות קודם.';return}placeFinish();render();window.scrollTo(0,0);break;
 case 'plres':PL.stage='res';render();break;
 case 'plnew':placeNew();location.hash='#place';break;
 case 'plagain':placeNew();render();window.scrollTo(0,0);break;
 case 'tcopy':{const data=transferCode();const box=$('#rst');try{navigator.clipboard.writeText(data).then(()=>toast('קוד ההעברה הועתק. הדבק אותו בגרסה השנייה.'),()=>{if(box)box.value=data;toast('לא הצלחתי להעתיק. הקוד מופיע בתיבה, העתק אותו ידנית.')})}catch(e){if(box)box.value=data}}break;
 case 'tload':{const t=($('#rst').value||'').trim();if(!t){$('#err2').textContent='הדבק קוד העברה קודם.';return}if(!loadTransfer(t)){$('#err2').textContent='זה לא נראה כמו קוד העברה של Fluent Quest.';return}rate=P.rate||1;render();toast('ההתקדמות נטענה ומוזגה.')}break;
 case 'aisave':{const v=($('#akey').value||'').trim().replace(/\s+/g,'');const msg=$('#aimsg');if(!/^sk-ant-[A-Za-z0-9_\-]{20,}$/.test(v)){msg.style.color='var(--red)';msg.textContent='זה לא נראה כמו מפתח API של Anthropic. הוא מתחיל ב־sk-ant-.';return}
  el.disabled=true;msg.style.color='';msg.textContent='שומר ובודק…';secretPut('apikey',v).then(ok=>{if(!ok){msg.style.color='var(--red)';msg.textContent='לא הצלחתי לשמור את המפתח בטלפון.';el.disabled=false;return}AIKEY=v;aiChip();testKey()})}break;
 case 'aitest':testKey();break;
 case 'aidel':if(el.dataset.armed!=='1'){el.dataset.armed='1';el.textContent='לחץ שוב כדי למחוק';setTimeout(()=>{if(el.isConnected){el.dataset.armed='';el.textContent='מחק מפתח'}},5000)}else{secretPut('apikey',null).then(()=>{AIKEY=null;aiChip();render();toast('המפתח נמחק מהטלפון.')})}break;
 case 'model':SET.model=el.dataset.v;saveSet();render();break;
 }}
function boot(){const mig=!!P._mig;rollDay();const had=Object.keys(P.ach).length;achCheck(true);streakTick();
 if(mig){const n=Object.keys(P.ach).length-had;celebrate({k:'level',t:'ברוכים הבאים לגרסה החדשה',d:'ההתקדמות שלך נספרה: '+P.xp+' נקודות'+(n?' ו־'+n+' הישגים':'')+'.'});delete P._mig}
 save()}
async function testKey(){const msg=$('#aimsg');if(msg){msg.style.color='';msg.textContent='בודק את החיבור…'}
 try{await callClaude([{role:'user',content:'Reply with the single word OK.'}],{max:16});if(cur==='progress')render();const m2=$('#aimsg');if(m2){m2.style.color='var(--teal)';m2.textContent='המפתח עובד. המאמן פעיל.'}}
 catch(e){if(e&&e.code==='auth'){await secretPut('apikey',null);AIKEY=null;aiChip();if(cur==='progress')render()}const m2=$('#aimsg');if(m2){m2.style.color='var(--red)';m2.textContent=aiErr(e)+(e&&e.code==='auth'?' המפתח לא נשמר.':'')}}}
function regSW(){if(!('serviceWorker' in navigator)||location.protocol==='file:')return;const had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('גרסה חדשה של האפליקציה מוכנה. ההתקדמות נשמרת.',()=>location.reload(),'טען עכשיו')});
 addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})})}
async function moreEx(el){const id=el.dataset.id,t=TM[id],u=unitOf(id),box=$('#morebox');const c=FIL[id]&&FIL[id]!=='all'?CTX[FIL[id]]:'';el.disabled=true;box.innerHTML='<p class="mut small">המאמן כותב דוגמאות…</p>';
 try{const r=await aiJSON(coachFor(u)+`\n\nTask: Write 5 new, varied, natural example sentences for this structure: ${t.tag} (${t.goal}). Context: ${c?'Hebrew topic '+JSON.stringify(c):'mixed everyday situations'}. Vary the subject (I, you, he, she, we, they) and the length${/[?]|n't|not/.test(t.tag)?'':', and the form (statement, question, negative)'}. ${worldOf(u.world).lv||'B1'} level, American English. Return JSON: {"examples": [{"en": "...", "he": "natural Hebrew translation", "note": "Hebrew, one short sentence on what to notice"}]}`);
  box.innerHTML='<h3 style="margin-top:12px">דוגמאות חדשות מהמאמן</h3>'+exRows(r.examples)}catch(e){box.innerHTML=`<p class="mut small">${esc(aiErr(e))}</p>`}el.disabled=false}
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){say(s.dataset.say);return}const m=e.target.closest('[data-mic]');if(m){toggleDict(m.dataset.mic,m);return}const a=e.target.closest('[data-act]');if(a&&!a.disabled)act(a.dataset.act,a)});
document.addEventListener('input',e=>{if(e.target&&e.target.id){const er=$('#err');if(er)er.textContent='';const er2=$('#err2');if(er2)er2.textContent=''}});
boot();route();aiChip();loadKey();regSW();
