/* ---------- speech ----------
   Listening: the device's own voices (speechSynthesis). With internet the first American English voice is used; without
   it only a voice installed on the device (localService), because a network voice is silent offline.
   Speaking: the browser's speech recognition (Chrome on Android). It needs internet; offline the learner types, or uses
   the keyboard's own microphone. */
let rate=P.rate||1;
let VOICES=[],VOICE=null,MICUSED=false;
const HAS_TTS='speechSynthesis' in window;
const SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
const HAS_SR=!!SR;
function pickVoice(){if(!HAS_TTS)return;try{VOICES=speechSynthesis.getVoices()||[]}catch(e){VOICES=[]}
 const us=VOICES.filter(v=>/^en[-_]US/i.test(v.lang)),en=VOICES.filter(v=>/^en/i.test(v.lang));
 const on=navigator.onLine!==false;const pool=on?us.concat(en):us.filter(v=>v.localService).concat(en.filter(v=>v.localService));
 VOICE=pool[0]||null}
if(HAS_TTS){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}}
/* One door to the phone's voice. A phone can get stuck without saying so: a sentence that comes too soon after a stop is dropped,
   the queue stays paused after the app was in the background, or one voice is silent. So: a stop only when something is being
   read, a break after it, and if nothing starts, another try after a longer break. Only when all three fail, TTSBAD is true:
   listening questions change to reading ones until something is heard again.
   L = [{e: text, r: rate, p: pitch}], o.quiet = nobody asked for it, so a failure shows nothing, o.on(true or false) */
let TTSBAD=false,TTSN=0,TTST=0,TTSU=[],TTSB=null,TTSE=0;
/* TGAP: the break after a stop, by try. TTSC = when the last stop was, TTSG = the break that worked on this phone, TTSJ = the
   job that is being read or is on its way */
const TGAP=[500,900,1500];let TTSC=0,TTSG=0,TTSJ=null;
/* what is heard is also seen: the speaker button blinks while the phone is trying, and beats while it reads. A button that
   beats in silence means that the volume is down; k = try, on or nothing */
function ttsShow(k){document.querySelectorAll('.tts-try,.tts-on').forEach(b=>b.classList.remove('tts-try','tts-on'));clearTimeout(TTSE);if(!k)return;const b=TTSB&&TTSB.isConnected?TTSB:document.querySelector('.bigplay');if(b)b.classList.add('tts-'+k)}
function ttsCut(){TTSC=Date.now();try{speechSynthesis.cancel()}catch(e){}}
function ttsStop(){TTSN++;clearTimeout(TTST);TTSU=[];ttsShow();if(HAS_TTS&&(speechSynthesis.speaking||speechSynthesis.pending))ttsCut()}
function ttsPlay(L,o={}){if(!HAS_TTS||!L.length)return;const s=speechSynthesis,k=JSON.stringify(L),J=TTSJ;
 /* the same sentence is on its way, or has just begun: starting it over is how it gets lost. A tap lets it come, and a tap on
    a sentence that is late moves on to the next try */
 if(J&&J.n===TTSN&&J.k===k&&!o.on){const d=Date.now()-J.at;if(!o.quiet)J.o=o;if(J.on?d<800:!J.at||d<1500){if(!J.on)ttsShow('try');return}if(!J.on){J.again();return}}
 const j=TTSJ={n:++TTSN,k,o,on:false,at:0};let t=0,bad=false;const live=a=>j.n===TTSN&&a===t;ttsShow('try');
 const fail=()=>{TTSN++;TTSBAD=true;ttsShow();if(j.o.on)j.o.on(false);else if(!j.o.quiet)toast('הטלפון לא מצליח להקריא באנגלית כרגע.',()=>voiceCheck(),'מה עושים?')};
 const wait=()=>{clearTimeout(TTST);const g=TTSC+Math.max(TTSG,TGAP[t])-Date.now();if(g>0)TTST=setTimeout(run,g);else run()};
 /* b = the phone answered that this voice does not work, and not only silence */
 const again=(a,b)=>{if(!live(a))return;clearTimeout(TTST);bad=!!b;if(++t>2){fail();return}j.on=false;j.at=0;ttsCut();wait()};j.again=()=>again(t);
 function run(){if(j.n!==TTSN)return;const a=t;let t0=0;try{pickVoice();if(s.paused)s.resume();
   /* Chrome on Android marks every voice as local, also one that is not installed, so the same American voice comes first in every try */
   const en=VOICES.filter(v=>/^en/i.test(v.lang)),us=v=>/^en[-_]US/i.test(v.lang),v=a===0?VOICE:a===1?en.find(x=>us(x)&&x.localService)||en.find(x=>x.localService)||VOICE:bad&&en.find(x=>!us(x))||null;
   /* kept in TTSU: a sentence that nothing points to can disappear in the middle */
   TTSU=L.map((x,i)=>{const u=new SpeechSynthesisUtterance(x.e);u.lang=v?v.lang:'en-US';if(v)u.voice=v;u.rate=x.r||.95;u.pitch=x.p||1;
    u.onstart=()=>{if(!live(a))return;/* the first line was skipped: its voice is silent */if(i&&!j.on){again(a,true);return}if(!i){j.at=t0=Date.now();if(!bad)TTSG=Math.max(TTSG,TGAP[a])}j.on=true;TTSBAD=false;clearTimeout(TTST);ttsShow('on');TTSE=setTimeout(()=>ttsShow(),4000+x.e.length*130);if(!i&&j.o.on)j.o.on(true)};
    /* a sentence that ends the moment it starts was not read: the voice is listed, but it is not on the phone */
    u.onend=()=>{if(!live(a))return;if(!i&&t0&&x.e.length>8&&Date.now()-t0<90){again(a,true);return}j.on=true;if(i===L.length-1){TTSJ=null;ttsShow();if(j.o.end)j.o.end()}};
    u.onerror=e=>{if(j.on||!live(a))return;const c=e&&e.error;/* the browser waits for the first tap on the screen: not a fault of the voice */if(c==='not-allowed'){clearTimeout(TTST);TTSJ=null;ttsShow();if(j.o.on)j.o.on(false);return}again(a,c!=='interrupted'&&c!=='canceled')};return u});
   TTSU.forEach(u=>s.speak(u));if(s.paused)s.resume();j.at=Date.now();clearTimeout(TTST);TTST=setTimeout(()=>{if(!j.on)again(a)},2500)}catch(e){again(a)}}
 if(s.speaking||s.pending)ttsCut();wait()}
/* a screen that reads by itself: only if the learner did not tap first */
function ttsSoon(it,ms,f){const n=TTSN;setTimeout(()=>{if(n===TTSN&&S&&S.items[S.i]===it&&!it._done)f()},ms)}
const slowR=slow=>slow||rate<1?.8:.95;
function say(text,slow){if(!text)return;if(!HAS_TTS){toast('ההקראה לא זמינה בדפדפן הזה.');return}ttsPlay([{e:text,r:slowR(slow)}])}
addEventListener('online',()=>{TTSBAD=false});
/* back from the background: the queue of the phone starts clean */
const ttsWake=()=>{if(!HAS_TTS)return;ttsStop();if(document.visibilityState==='visible'){ttsCut();try{speechSynthesis.resume();TTSBAD=false}catch(e){}}};

/* ---------- "I can't hear": reads one sentence, and says what to do by what happened ---------- */
const VTIP={vol:['הטלפון מקריא, אבל הקול לא מגיע אליך',['הגבר את עוצמת **המדיה**. לוחצים על כפתור הווליום, ואם מופיע רק הצלצול, פותחים את התפריט שלידו.','בדוק שהטלפון לא מחובר ב־Bluetooth לאוזניות, לרמקול או לרכב.','אם יש אוזניות בחוט, הוצא אותן ונסה שוב.']],
 eng:['הטלפון לא הצליח להקריא',['סגור את האפליקציה לגמרי מרשימת האפליקציות האחרונות, ופתח אותה שוב.','בהגדרות הטלפון חפש **המרת טקסט לדיבור**. בחר במנוע של Google, והורד את הקול English (United States).','אם זה עדיין לא עובד, הפעל את הטלפון מחדש.']]};
function voiceTips(k){const [t,L]=VTIP[k];modal(`<div class="gsh">${trolley('think',{cls:'big peek',wear:Object.assign({},wearNow(),{h:'phones'})})}<h2>${t}</h2></div><ol class="vtip">${L.map(x=>`<li>${esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</li>`).join('')}</ol><button class="btn wide" data-act="voice">לבדוק שוב</button>`)}
function voiceCheck(){if(!HAS_TTS){voiceTips('eng');return}modal(`<div class="gsh">${trolley('happy',{cls:'big idle',wear:Object.assign({},wearNow(),{h:'phones'})})}<h2>בדיקת קול</h2><p id="vst" role="status">אני מנסה להקריא משפט…</p><div id="vbt"></div></div>`);
 ttsPlay([{e:'Hello! Can you hear me?'}],{on:ok=>{const a=$('#vst'),b=$('#vbt');if(!a||!b)return;if(!ok){voiceTips('eng');return}a.innerHTML='הטלפון הקריא: <bdi dir="ltr"><b>Hello! Can you hear me?</b></bdi>';b.innerHTML='<button class="btn wide" data-act="mclose">שמעתי</button><button class="btn2 wide" data-act="novoice">לא שמעתי</button>'}})}
let REC=null;
function toggleDict(id,btn,o={}){const f=document.getElementById(id);if(!SR||!f)return;
 if(REC){try{REC.stop()}catch(e){}return}
 if(navigator.onLine===false){toast('זיהוי דיבור צריך אינטרנט. בלי חיבור אפשר להקליד.');return}
 const base=f.dataset.mrep||!f.value.trim()?'':f.value.trim()+' ';let fin='';
 let r;try{r=new SR()}catch(e){return}
 REC=r;const he=btn.dataset.lang==='he-IL';r.lang=he?'he-IL':'en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 btn.classList.add('rec');btn.setAttribute('aria-pressed','true');
 r.onresult=e=>{if(o.first){o.first();o.first=null}let inter='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){fin+=x[0].transcript.trim()+' ';if(!he)MICUSED=true}else inter+=x[0].transcript}f.value=(base+fin+inter).trim()};
 r.onerror=e=>{const c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed')toast('המיקרופון לא אושר. אפשר לאשר בהגדרות האתר בדפדפן, או להקליד.');else if(c==='network')toast('זיהוי דיבור צריך אינטרנט. בלי חיבור אפשר להקליד.');else if(c==='no-speech')toast('לא שמעתי כלום. נסה שוב, קרוב יותר לטלפון.')};
 r.onend=()=>{REC=null;document.querySelectorAll('.mic').forEach(b=>{b.classList.remove('rec');b.setAttribute('aria-pressed','false')});if(o.end)o.end(fin.trim())};
 try{r.start()}catch(e){REC=null;btn.classList.remove('rec')}}
const micBtn=(id,lang)=>`<button class="play mic" data-mic="${id}"${lang?` data-lang="${lang}"`:''} aria-label="${lang==='he-IL'?'אמור בעברית במקום להקליד':'דבר במקום להקליד'}" aria-pressed="false">${IC.mic}</button>`;
const playBtn=s=>`<button class="play" data-say="${esc(s)}" aria-label="השמע">${IC.vol}</button>`;
