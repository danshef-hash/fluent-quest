/* ---------- router & events ---------- */
let cur='home';
const NAV=[['home','המסלול',IC.map],['practice','תרגול',IC.target],['progress','אני',IC.chart]];
function nav(){const base=cur.split('-')[0];const sec={home:'home',map:'home',unit:'home',learn:'home',forms:'home',glossary:'practice',scene:'home',place:'home',tool:'home',practice:'practice',session:'practice',mission:'practice',lab:'practice',compass:'practice',sounds:'practice',sound:'practice',listen:'practice',words:'practice',sixty:'practice',story:'practice',race:'practice',bridge:'practice',shop:'progress',end:'home',record:'practice',debate:'practice',ladder:'practice',mine:'practice',chat:'practice',xray:'practice',check:'practice',fluency:'progress',progress:'progress'}[base]||'home';
 $('#nav').innerHTML=NAV.map(([h,l,i])=>`<a href="#${h}" class="${sec===h?'cur':''}" ${sec===h?'aria-current="page"':''}>${i}<span>${l}</span></a>`).join('')}
/* Routes: unit-<id>, tool-<id>, scene-<unit id>, mission-<mission id>. unit, learn, scene and mission alone mean the current unit. */
function render(){const h=cur,[base,arg]=[h.split('-')[0],h.slice(h.indexOf('-')+1)],has=h.includes('-');
 if(h==='session'){if(!S){location.hash='#practice';return}nav();renderSession();topBar();return}
 /* the old lab is part of the practice screen now; #end without an activity has nothing to show */
 if(h==='lab'){location.replace('#practice');return}if(h==='end'&&!FIN){location.replace('#home');return}
 let html;
 if(base==='learn'||base==='unit')html=vHome();else if(h==='map')html=vMap();else if(h==='place')html=vPlace();else if(base==='tool'&&TM[arg])html=vTool(arg);else if(h==='forms')html=vForms();else if(h==='practice')html=vPractice();else if(h==='mine')html=vMine();else if(h==='chat')html=vChat();else if(h==='xray')html=vXray();else if(h==='fluency')html=vFluency();else if(h==='check')html=vCheck();else if(h==='progress')html=vProgress();else if(h==='glossary')html=vGloss();else if(base==='scene')html=vScene(has?arg:curUnit().id);else if(base==='mission')html=vMission(has?arg:curUnit().mission);else if(h==='end')html=vEnd();else if(h==='compass')html=vCompass();else if(h==='sounds')html=vSounds();else if(base==='sound')html=vSound(arg);else if(h==='listen')html=vListen();else if(base==='listen')html=vListenItem(+arg);else if(h==='words')html=vWords();else if(h==='sixty')html=vSixty();else if(h==='story')html=vStory();else if(h==='shop')html=vShop();else if(h==='race')html=vRace();else if(h==='bridge')html=vBridge();else if(h==='record')html=vRecord();else if(h==='debate')html=vDebate();else if(h==='ladder')html=vLadder();else html=vHome();
 view.style.paddingBottom='';view.innerHTML=html;nav();topBar();aiChip();tabSpy();if(html&&view.querySelector('.line'))homeRide()}
/* the train rolls in once, when a screen opens, and not when the same screen is drawn again */
let ENTER=0,ROUTED=false;
function route(){let h=(location.hash||'#home').slice(1)||'home';
 /* a locked unit, its conversation or its boss mission: stay where you were, and say why */
 const lk=routeLock(h);if(lk){h=cur&&cur!==h&&!routeLock(cur)?cur:'home';history.replaceState(null,'','#'+h)}
 const changed=h!==cur;if(changed){if(BACKRX.test(cur))BACK=cur;labStop();if(cur==='chat')chatOff();stageOff();POST=[];if(ARC&&h!==ARC.k)arcStop();setTimeout(celFlush,0)}cur=h;const base=h.split('-')[0],arg=h.slice(h.indexOf('-')+1);
 if(base==='scene'&&changed)SCN={uid:h.includes('-')?arg:curUnit().id,i:0,ans:[]};
 /* opening a unit makes it the one on the home screen */
 if(base==='unit'&&h.includes('-')&&UM[arg]&&P.cu!==arg){P.cu=arg;save()}
 if(h==='place'&&changed&&(!PL||PL.stage==='res')){placeNew();if(P.place)PL.stage='res'}clearTimer();if(h!=='session'&&S&&changed&&S.i>=S.items.length)S=null;modalOff();document.querySelectorAll('.wpop').forEach(x=>x.remove());if(changed||!ROUTED){view.classList.remove('enter');void view.offsetWidth;view.classList.add('enter');clearTimeout(ENTER);ENTER=setTimeout(()=>view.classList.remove('enter'),1000)}ROUTED=true;const first=!ROUTED0;ROUTED0=true;render();if(changed)window.scrollTo(0,0);if((changed||first)&&(base==='home'||base==='unit'||base==='learn'))pathScroll();if(lk)unitLock(lk)}
let ROUTED0=false;
window.addEventListener('hashchange',route);
let undo=null;
function toast(msg,undoFn,label){const old=document.querySelector('.toast');if(old)old.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');const s=document.createElement('span');s.textContent=msg;d.appendChild(s);if(undoFn){const b=document.createElement('button');b.textContent=label||'בטל';b.className='btn2';b.onclick=()=>{undoFn();d.remove()};d.appendChild(b)}document.body.appendChild(d);setTimeout(()=>d.remove(),undoFn?6000:4500)}
/* A button must never die. When its action breaks, the error is kept (fq:errs, the last 8, with the version and the screen),
   the learner is told in one line, and a round can always go on. */
function errKeep(e,where){try{const L=JSON.parse(localStorage.getItem('fq:errs')||'[]');L.push({t:Date.now(),v:APP_VERSION,h:location.hash,w:where||'',m:String(e&&e.message||e).slice(0,200),s:String(e&&e.stack||'').split('\n').slice(0,4).join(' | ').slice(0,500)});localStorage.setItem('fq:errs',JSON.stringify(L.slice(-8)))}catch(x){}}
addEventListener('error',e=>errKeep(e.error||e.message,'page'));addEventListener('unhandledrejection',e=>errKeep(e.reason,'promise'));
function act(a,el){try{act0(a,el)}catch(e){errKeep(e,a);const it=S&&S.items[S.i];
 const why=' ('+String(e&&e.message||e).slice(0,60)+')';if(cur==='session'&&it&&it._done)toast('משהו השתבש, אבל ממשיכים.'+why,()=>next(),'המשך');else toast('משהו השתבש בכפתור הזה. נסה שוב.'+why)}}
function act0(a,el){const it=S&&S.items[S.i];
 if(POST.length&&el.closest&&el.closest('.finb')){const L=POST;POST=[];stage(L,()=>act(a,el));return}
 /* what is ahead on the path is locked: say why, and do nothing */
 if(el&&el.dataset&&lockGuard(a,el.dataset))return;
 switch(a){
 case 'go':location.hash='#'+el.dataset.h;break;
 case 'chgo':case 'chsend':case 'chskip':case 'chhint':case 'chmic':case 'chsave':case 'chnew':case 'chleave':case 'chread':case 'chhf':chatAct(a,el);break;
 case 'xrgo':case 'xrpaste':case 'xrsample':case 'xrold':case 'xrnew':case 'xrf':case 'xropen':case 'xrdrill':case 'xrsee':case 'xrans':case 'xrtap':case 'xrput':case 'xrun':case 'xrnext':xrAct(a,el);break;
 case 'start':startSession(el.dataset.mode,el.dataset.tool||null,el.dataset.title);break;
 case 'quit':clearTimer();if(S&&GUIDED.has(S.mode)){if(S.i>0&&S.i<S.items.length&&S.mode!=='flow')toast('נשמר. הכפתור הצהוב יחזיר אותך לאותו מקום.');else if(S.mode!=='flow')P.res=null;save();S=null;location.hash='#home';break}if(S&&S.done)summary();else{S=null;location.hash='#'+(inPath()?'home':BACK)}break;
 case 'leave':if(SND)SND.cur=null;location.hash='#'+(inPath()?'home':BACK);break;
 case 'again':if(S&&S.mode==='coach')coachClimb(S.coach?null:S.ids,S.title);else if(S)startSession(S.mode,S.tool,S.title);break;
 case 'coach':modalOff();coachAct(a,el);break;
 case 'coachopen':case 'flab':case 'flclimb':coachAct(a,el);break;
 case 'fxcheck':fxCheck();break;
 case 'mefocus':{const f=$('#meT');if(f){f.focus();const n=f.value.length;try{f.setSelectionRange(n,n)}catch(e){}}break}
 case 'fxhint':fxHint();break;
 case 'ckgive':{const it=S&&S.items[S.i];if(it&&it._ckfn){it._give=1;if(it._ckfn==='scheck')scheck();else trcheck()}break}
 case 'ckgo':case 'cksample':case 'ckpick':case 'ckfix':case 'cktone':case 'ckall':case 'ckedit':case 'cknew':case 'ckpro':case 'ckdna':case 'ckback':case 'ckdrill':case 'ckdhint':case 'ckdcheck':case 'ckdnext':ckAct(a,el);break;
 case 'next':next();break;
 case 'lesson':startGuided('lesson',el.dataset.tool,+el.dataset.n);break;
 case 'warm':startGuided('warm');break;
 case 'talk':if(nearTools().length)startGuided('talk',null,0,el.dataset.u||'');else toast('קודם שיעור אחד, ואז מדברים.');break;
 case 'story':startGuided('story',null,0,el.dataset.u);break;
 case 'trip':if(el.dataset.u||tripFree())startGuided('trip',null,0,el.dataset.u||'');else toast('קודם שיעור אחד, ואז יוצאים למסע.');break;
 case 'flow':if(nearTools().length||el.dataset.tool)startGuided('flow',el.dataset.tool||null);else toast('קודם שיעור אחד, ואז הרכבת יוצאת.');break;
 case 'boost':startGuided('boost',el.dataset.tool);break;
 case 'sfork':forkPick(+el.dataset.i);break;
 case 'strans':strans(el);break;
 case 'tellrev':tellRev();break;
 case 'words':startGuided('vocab',null,+el.dataset.n,el.dataset.u);break;
 case 'sixty':SXU=el.dataset.u||'';SX=null;location.hash='#sixty';break;
 case 'gate':startGuided('gate',null,0,el.dataset.u);break;
 case 'node':nodeSheet(+el.dataset.i);break;
 case 'ulock':{const u=UM[el.dataset.u];if(u)unitLock(u);break}
 case 'lkgo':modalOff();if(cur!=='home')location.hash='#home';break;
 case 'mclose':modalOff();break;
 case 'wd':wordPop(el);break;
 case 'mt':matchTap(el);break;
 case 'repmic':repMic(el);break;
 case 'reptry':$('#fb').innerHTML='';padSheet();break;
 case 'repdone':repDone(it);break;
 case 'saymic':flowLat(it);sayMic(el);break;
 case 'notalk':noTalkNow();break;
 case 'mute':muteNow();break;
 case 'goal':P.goal=+el.dataset.v;save();render();break;
 case 'bklater':P.bks=Date.now()+7*864e5;save();render();break;
 case 'setb':SET[el.dataset.k]=SET[el.dataset.k]===false;saveSet();render();if(el.dataset.k==='snd')sfx('ok');if(el.dataset.k==='fx'&&SET.fx)party(60);break;
 case 'resume':if(!resumeSession()){toast('לא הצלחתי לשחזר את השיעור. אפשר להתחיל אותו מחדש.');render()}break;
 case 'wag':wagTap(el);break;
 case 'srev':{const b=$('#revb');if(b)b.hidden=false;el.remove();keepSeen('#revb .stepbar')}break;
 case 'sayrev':flowLat(it,1);sayReveal();break;
 case 'sayself':saySelf(el.dataset.v==='1');break;
 case 'chrev':if(it&&!it._done){addSpoken();drawChain(it,true)}break;
 case 'chself':chainSelf(el.dataset.v==='1');break;
 case 'sprev':if(it&&!it._done){const f=$('#sp');if(f)f.disabled=true;it._said=true;sayReveal()}break;
 case 'mesave':meCheck();break;
 case 'mefix':meFix();break;
 case 'opt':answerMCQ(el);break;
 case 'tile':if(it&&!it._done)tileTap(it,+el.dataset.i,el);break;
 case 'stnext':stageNext();break;
 case 'trol':trolTap(el);break;
 case 'chest':openChest(el.dataset.c);break;
 case 'shtab':SHT=el.dataset.k;sfx('tap');render();break;
 case 'ptab':PTAB=el.dataset.k;sfx('tap');render();break;
 case 'buy':shopTap(el.dataset.k);break;
 case 'pay':shopPay(el.dataset.k);break;
 case 'race':case 'bridge':arcOpen(a,el.dataset.u||'');break;
 case 'arcgo':if(el.dataset.k==='race')raceGo();else bridgeGo();break;
 case 'arcre':if(ARC){const k=ARC.k,u=ARC.u,f=ARC.from;arcStop();ARC={k,u,st:'in',from:f};if(k==='race')raceGo();else bridgeGo()}break;
 case 'arcq':arcQuit();break;
 case 'rct':raceTap(el);break;
 case 'brt':bridgeTap(el);break;
 case 'tcheck':tcheck();break;
 case 'scheck':scheck();break;
 case 'hint2':{const hb=$('#hint');if(hb)hb.innerHTML=`<p class="ltr" style="margin:0;font-size:18px;letter-spacing:1px">${esc(words(it.src.e).map(w=>w[0]+w.slice(1).replace(/[A-Za-z]/g,'_')).join(' '))}</p>`}break;
 case 'spoke1':addSpoken();el.textContent='נספר ✓';el.disabled=true;break;
 case 'selfok':if(it&&!it._flipped){flip(it);el.remove()}break;
 case 'voice':voiceCheck();break;
 case 'novoice':voiceTips('vol');break;
 case 'slow':say(el.dataset.s,true);break;
 case 'bd':{const slot=el.nextElementSibling;if(slot)slot.innerHTML=slot.innerHTML?'':bdHTML(el.dataset.s)}break;
 case 'filter':FIL[el.dataset.id]=el.dataset.c;$('#exlist').innerHTML=exList(el.dataset.id);document.querySelectorAll('.filters button').forEach(b=>b.setAttribute('aria-pressed',b===el?'true':'false'));break;
 case 'more':moreEx(el);break;
 case 'jump':{const g=document.getElementById(el.dataset.i);if(g){if(g.tagName==='DETAILS')g.open=true;g.scrollIntoView({behavior:calm()?'auto':'smooth',block:'start'})}}break;
 case 'goai':{const g=()=>{const s=$('#aiset');if(s)s.scrollIntoView({block:'start'})};if(cur==='progress')g();else{location.hash='#progress';setTimeout(g,80)}}break;
 case 'theme':SET.theme=el.dataset.v;saveSet();applyTheme();render();break;
 case 'scnext':case 'scskip':{const f=$('#scA');const v=(f&&f.value||'').trim();if(a==='scnext'&&!v){$('#err').textContent='כתוב או הכתב תשובה, או לחץ ״דלג״.';return}if(MICUSED&&v)addSpoken();MICUSED=false;SCN.ans[SCN.i]=v;SCN.i++;view.innerHTML=vScene(SCN.uid);window.scrollTo(0,0)}break;
 case 'mstart':mStart();break;
 case 'msend':mSend();break;
 case 'mfb':mFeedback();break;
 case 'mreset':MS=null;location.hash='#mission-'+el.dataset.m;break;
 case 'mlast':{const M=curM();MS.fb=missionOf(M.id).fb;MS.n=M.turns;render()}break;
 case 'mbuild':{const v=($('#mHe').value||'').trim();if(!v){$('#err').textContent='כתוב משפט בעברית קודם.';return}GP=null;mBuild(v)}break;
 case 'gps':case 'gpsex':{if(a==='gpsex'){const f=$('#mHe');if(f)f.value=el.dataset.v}const v=($('#mHe').value||'').trim();if(!v){$('#err').textContent='כתוב משפט בעברית קודם.';return}$('#err').textContent='';MB=null;gpsStart(v);renderGps();const c=$('#gpsc');if(c)c.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})}break;
 case 'gpsgo':{const m=MINE.find(x=>x.id===el.dataset.id);if(m){MB=null;gpsStart(m.he);GP.pid=m.id;render();window.scrollTo(0,0)}}break;
 case 'gpsk':if(GP){gpsPick(el.dataset.k);renderGps()}break;
 case 'gpsre':if(GP){GP.k=null;GP.r=null;renderGps()}break;
 case 'gpss':if(GP){gpsSync();const v=el.dataset.v;if(v==='s'){GP.sub=GP.a.sub;GP.si=null}else{GP.si=+v;GP.sub=null}renderGps()}break;
 case 'gpsv':if(GP){gpsSync();GP.v=el.dataset.v;renderGps()}break;
 case 'gpscheck':if(GP){gpsSync();gpsCheck()}break;
 case 'gpssave':gpsSave();break;
 case 'gpsnew':{GP=null;render();const f=$('#mHe');if(f){f.value='';f.focus()}window.scrollTo(0,0)}break;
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
 case 'dcheck':dcheck();break;
 case 'trcheck':trcheck();break;
 case 'cmp':{const k=el.dataset.k;CMP[k]=k==='st'||k==='f'?el.dataset.v:+el.dataset.v;render()}break;
 case 'sdrill':{const s=window.SOUNDS.find(x=>x.id===(el.dataset.id||SND&&SND.id));SND={id:s.id,n:0,ok:0,cur:soundRound(s),done:false};if(cur==='sound-'+s.id)render();else location.hash='#sound-'+s.id;window.scrollTo(0,0);say(SND.cur.w)}break;
 case 'sdquit':SND.cur=null;render();break;
 case 'splay':if(SND&&SND.cur)say(SND.cur.w);break;
 case 'sans':soundAns(el.dataset.v);break;
 case 'snext':{const s=window.SOUNDS.find(x=>x.id===SND.id);if(SND.n>=10){SND.cur=null;location.hash='#end'}else{SND.cur=soundRound(s);render();say(SND.cur.w)}}break;
 case 'scheck2':{const i=el.dataset.i,w=el.dataset.w,v=(($('#sy'+i)||{}).value||'').trim(),box=$('#syr'+i);if(!box)break;if(!v){box.textContent='אמור את המילה (עם המיקרופון) או כתוב מה שמעת.';break}const ok=same(w,v)||words(v).map(x=>x.toLowerCase()).includes(w.toLowerCase());box.style.color=ok?'var(--teal)':'var(--coral)';box.textContent=ok?'המכשיר שמע בדיוק את המילה. מצוין!':'המכשיר שמע: '+v+'. הקשב שוב ונסה עוד פעם.';if(ok){addSpoken()}}break;
 case 'lplay':case 'lslow':if(LST)sayLines(window.LISTEN[LST.i].lines,a==='lslow');break;
 case 'lans':if(LST&&LST.ans==null){const x=window.LISTEN[LST.i];LST.ans=el.dataset.v;const ok=LST.ans===x.o[0],x0=P.xp,was=P.lst[LST.i],nx=nextTalk(LST.i);if(ok)addXP(10);if(!was)addXP(XP.lesson/2);P.lst[LST.i]=1;sfx(ok?'ok':'no');buzz(ok?15:[40,40,40]);markDay();gameAct('listen');const n=Object.keys(P.lst).length;wrapUp({h:ok?'הבנת את השיחה!':'עכשיו האוזן מכירה אותה',sub:x.t,n:[[n,'שיחות ששמעת']],tix:was?1:ok?5:3,x0,mood:ok?'joy':'happy',again:['לעוד שיחה',`data-act="go" data-h="listen-${nx}"`]});render();if(ok)sparkEl(document.querySelector('.opts .ok'),14,260);const f=$('#lsn');if(f)f.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})}break;
 case 'frev':{const b=$('#fr'+el.dataset.i);if(b){b.hidden=!b.hidden;el.textContent=b.hidden?'מה נאמר?':'הסתר'}}break;
 case 'sxstart':sxStart();break;
 case 'sxstop':sxStop();break;
 case 'sxnew':SX=null;render();break;
 case 'sxagain':SX.stage='pick';SX.fb=null;if(cur==='sixty')render();else location.hash='#sixty';break;
 case 'sxfb':sxFeedback();break;
 case 'rcstart':rcStart();break;
 case 'rcstop':rcStop();break;
 case 'rcsave':rcSave();break;
 case 'rcdrop':RC={stage:'idle',txt:''};render();break;
 case 'rcplay':rcPlay(el.dataset.m,el);break;
 case 'dbpick':DB={i:+el.dataset.i,stage:'side',log:[],msgs:[],n:0,mine:[],shown:false,offline:false,busy:false,fb:null};render();window.scrollTo(0,0);break;
 case 'dbside':DB.side=el.dataset.v;DB.stage='run';if(hasAI())dbStartAI();else{DB.offline=true;render()}break;
 case 'dbback':DB=null;if(cur==='debate')render();else location.hash='#debate';break;
 case 'dbsend':dbSend();break;
 case 'dbfb':dbFeedback();break;
 case 'dbsave':DB.mine=[0,1,2].map(k=>(($('#db'+k)||{}).value||'').trim());if(!DB.mine.some(Boolean)){toast('כתוב או אמור לפחות חלק אחד של הטיעון.');break}DB.shown=true;{const x0=P.xp;P.deb=(P.deb||0)+1;addXP(60);markDay();gameAct('debate');dbWrap(x0)}render();break;
 case 'ldopen':LD=el.dataset.id;LDF=0;render();break;
 case 'ldfeel':LDF=+el.dataset.v;document.querySelectorAll('[data-act=ldfeel]').forEach(b=>b.classList.toggle('on',b===el));break;
 case 'ldsave':if(!LDF){toast('בחר איך זה הרגיש.');break}ldSave(el.dataset.id);break;
 }}
function boot(){const mig=!!P._mig;rollDay();const had=Object.keys(P.ach).length;achCheck(true);streakTick();
 /* the home unit is passed already (from before the home screen moved on by itself): on to the next one */
 {const u=curUnit();if(unitPassed(u))unitOn(u)}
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
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){TTSB=s;say(s.dataset.say);return}const m=e.target.closest('[data-mic]');if(m){toggleDict(m.dataset.mic,m);return}const a=e.target.closest('[data-act]');if(a&&!a.disabled){TTSB=a.classList.contains('bigplay')?a:null;act(a.dataset.act,a)}});
document.addEventListener('input',e=>{if(e.target&&e.target.id){const er=$('#err');if(er)er.textContent='';const er2=$('#err2');if(er2)er2.textContent=''}});
document.addEventListener('change',e=>{if(GP&&e.target&&/^gpsV2?$/.test(e.target.id)){gpsSync();renderGps()}});
document.addEventListener('visibilitychange',ttsWake);
try{history.scrollRestoration='manual'}catch(e){}
if(window.DG_APP)window.DG_APP.backedUp=()=>{if(cur==='home')render()};
lookInit();boot();xrShared();route();meetTrolley();aiChip();loadKey();regSW();
