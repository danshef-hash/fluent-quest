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
/* One door to the phone's voice. A phone can get stuck without saying so: a sentence that comes right after a stop is dropped,
   the queue stays paused after the app was in the background, or one voice is silent. So: a stop only when something is being
   read, a short break after it, and if nothing starts, another try with another voice. Only when all three fail, TTSBAD is
   true: listening questions change to reading ones until something is heard again.
   L = [{e: text, v: voice, r: rate, p: pitch}], o.quiet = nobody asked for it, so a failure shows nothing, o.on(true or false) */
let TTSBAD=false,TTSN=0,TTST=0,TTSU=[],TTSB=null,TTSE=0;
/* what is heard is also seen: the speaker button blinks while the phone is trying, and beats while it reads. A button that
   beats in silence means that the volume is down; k = try, on or nothing */
function ttsShow(k){document.querySelectorAll('.tts-try,.tts-on').forEach(b=>b.classList.remove('tts-try','tts-on'));clearTimeout(TTSE);if(!k)return;const b=TTSB&&TTSB.isConnected?TTSB:document.querySelector('.bigplay');if(b)b.classList.add('tts-'+k)}
function ttsStop(){TTSN++;clearTimeout(TTST);TTSU=[];ttsShow();try{if(HAS_TTS)speechSynthesis.cancel()}catch(e){}}
function ttsPlay(L,o={}){if(!HAS_TTS||!L.length)return;const s=speechSynthesis,n=++TTSN;let t=0;clearTimeout(TTST);ttsShow('try');
 const fail=()=>{TTSN++;TTSBAD=true;ttsShow();if(o.on)o.on(false);else if(!o.quiet)toast('הטלפון לא מצליח להקריא באנגלית כרגע.',()=>voiceCheck(),'מה עושים?')};
 const again=a=>{if(n!==TTSN||a!==t)return;clearTimeout(TTST);if(++t>2){fail();return}try{s.cancel()}catch(e){}TTST=setTimeout(run,250)};
 function run(){if(n!==TTSN)return;const a=t;let on=false,t0=0;try{pickVoice();if(s.paused)s.resume();const loc=VOICES.find(v=>/^en/i.test(v.lang)&&v.localService);
   /* kept in TTSU: a sentence that nothing points to can disappear in the middle */
   TTSU=L.map((x,i)=>{const u=new SpeechSynthesisUtterance(x.e),v=a===0?x.v||VOICE:a===1?loc||VOICE:null;u.lang=v?v.lang:'en-US';if(v)u.voice=v;u.rate=x.r||.95;u.pitch=x.p||1;
    u.onstart=()=>{if(n!==TTSN||a!==t)return;/* the first line was skipped: its voice is silent */if(i&&!on){again(a);return}if(!i)t0=Date.now();on=true;TTSBAD=false;clearTimeout(TTST);ttsShow('on');TTSE=setTimeout(()=>ttsShow(),4000+x.e.length*130);if(!i&&o.on)o.on(true)};
    /* a sentence that ends the moment it starts was not read: the voice is listed, but it is not on the phone */
    u.onend=()=>{if(n!==TTSN||a!==t)return;if(!i&&t0&&x.e.length>8&&Date.now()-t0<90){on=false;again(a);return}on=true;if(i===L.length-1)ttsShow()};
    u.onerror=e=>{if(on||n!==TTSN)return;/* the browser waits for the first tap on the screen: not a fault of the voice */if(e&&e.error==='not-allowed'){clearTimeout(TTST);ttsShow();if(o.on)o.on(false);return}again(a)};return u});
   TTSU.forEach(u=>s.speak(u));if(s.paused)s.resume();clearTimeout(TTST);TTST=setTimeout(()=>{if(!on)again(a)},2500)}catch(e){again(a)}}
 if(s.speaking||s.pending){try{s.cancel()}catch(e){}TTST=setTimeout(run,150)}else run()}
const slowR=slow=>slow||rate<1?.8:.95;
function say(text,slow){if(!text)return;if(!HAS_TTS){toast('ההקראה לא זמינה בדפדפן הזה.');return}ttsPlay([{e:text,r:slowR(slow)}])}
addEventListener('online',()=>{TTSBAD=false});
/* back from the background: the queue of the phone starts clean */
const ttsWake=()=>{if(!HAS_TTS)return;ttsStop();if(document.visibilityState==='visible')try{speechSynthesis.resume();TTSBAD=false}catch(e){}};

/* ---------- "I can't hear": reads one sentence, and says what to do by what happened ---------- */
const VTIP={vol:['הטלפון מקריא, אבל הקול לא מגיע אליך',['הגבר את עוצמת **המדיה**. לוחצים על כפתור הווליום, ואם מופיע רק הצלצול, פותחים את התפריט שלידו.','בדוק שהטלפון לא מחובר ב־Bluetooth לאוזניות, לרמקול או לרכב.','אם יש אוזניות בחוט, הוצא אותן ונסה שוב.']],
 eng:['הטלפון לא הצליח להקריא',['סגור את האפליקציה לגמרי מרשימת האפליקציות האחרונות, ופתח אותה שוב.','בהגדרות הטלפון חפש **המרת טקסט לדיבור**. בחר במנוע של Google, והורד את הקול English (United States).','אם זה עדיין לא עובד, הפעל את הטלפון מחדש.']]};
function voiceTips(k){const [t,L]=VTIP[k];modal(`<div class="gsh">${trolley('think',{cls:'big peek',wear:Object.assign({},wearNow(),{h:'phones'})})}<h2>${t}</h2></div><ol class="vtip">${L.map(x=>`<li>${esc(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</li>`).join('')}</ol><button class="btn wide" data-act="voice">לבדוק שוב</button>`)}
function voiceCheck(){if(!HAS_TTS){voiceTips('eng');return}modal(`<div class="gsh">${trolley('happy',{cls:'big idle',wear:Object.assign({},wearNow(),{h:'phones'})})}<h2>בדיקת קול</h2><p id="vst" role="status">אני מנסה להקריא משפט…</p><div id="vbt"></div></div>`);
 ttsPlay([{e:'Hello! Can you hear me?'}],{on:ok=>{const a=$('#vst'),b=$('#vbt');if(!a||!b)return;if(!ok){voiceTips('eng');return}a.innerHTML='הטלפון הקריא: <bdi dir="ltr"><b>Hello! Can you hear me?</b></bdi>';b.innerHTML='<button class="btn wide" data-act="mclose">שמעתי</button><button class="btn2 wide" data-act="novoice">לא שמעתי</button>'}})}
let REC=null;
function toggleDict(id,btn){const f=document.getElementById(id);if(!SR||!f)return;
 if(REC){try{REC.stop()}catch(e){}return}
 if(navigator.onLine===false){toast('זיהוי דיבור צריך אינטרנט. בלי חיבור אפשר להקליד.');return}
 const base=f.value.trim()?f.value.trim()+' ':'';let fin='';
 let r;try{r=new SR()}catch(e){return}
 REC=r;r.lang='en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
 btn.classList.add('rec');btn.setAttribute('aria-pressed','true');
 r.onresult=e=>{let inter='';for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];if(x.isFinal){fin+=x[0].transcript.trim()+' ';MICUSED=true}else inter+=x[0].transcript}f.value=(base+fin+inter).trim()};
 r.onerror=e=>{const c=e&&e.error;if(c==='not-allowed'||c==='service-not-allowed')toast('המיקרופון לא אושר. אפשר לאשר בהגדרות האתר בדפדפן, או להקליד.');else if(c==='network')toast('זיהוי דיבור צריך אינטרנט. בלי חיבור אפשר להקליד.');else if(c==='no-speech')toast('לא שמעתי כלום. נסה שוב, קרוב יותר לטלפון.')};
 r.onend=()=>{REC=null;document.querySelectorAll('.mic').forEach(b=>{b.classList.remove('rec');b.setAttribute('aria-pressed','false')})};
 try{r.start()}catch(e){REC=null;btn.classList.remove('rec')}}
const micBtn=id=>`<button class="play mic" data-mic="${id}" aria-label="דבר במקום להקליד" aria-pressed="false">${IC.mic}</button>`;
const playBtn=s=>`<button class="play" data-say="${esc(s)}" aria-label="השמע">${IC.vol}</button>`;
