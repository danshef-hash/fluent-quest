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
function utter(text,voice,slow){const u=new SpeechSynthesisUtterance(text);u.lang=voice?voice.lang:'en-US';if(voice)u.voice=voice;u.rate=(slow||rate<1)?0.8:0.95;return u}
function say(text,slow){if(!text)return;if(!HAS_TTS){toast('ההקראה לא זמינה בדפדפן הזה.');return}
 try{pickVoice();const u=utter(text,VOICE,slow);
  u.onerror=e=>{if(e&&(e.error==='interrupted'||e.error==='canceled'))return;
   const local=VOICES.find(v=>/^en/i.test(v.lang)&&v.localService);
   if(local&&local!==VOICE){try{speechSynthesis.speak(utter(text,local,slow))}catch(x){}}
   else if(!TTSBAD){TTSBAD=true;toast('אין במכשיר קול באנגלית שעובד בלי אינטרנט. אפשר להוריד אחד בהגדרות ההקראה (Text-to-speech) של הטלפון.')}};
  speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){toast('ההקראה לא זמינה כאן.')}}
/* true after the phone failed to read aloud: listening questions then change to reading ones */
let TTSBAD=false;
addEventListener('online',()=>{TTSBAD=false});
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
