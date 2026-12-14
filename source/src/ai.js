/* ---------- AI coach: the Claude API with the learner's own key ----------
   The key is kept only on this device, in its own IndexedDB store (not in localStorage), so it never goes into the
   DataGuard backup file or the transfer code. Requests go straight from the phone to api.anthropic.com. */
const AI_DB='fluent-quest-secret',AI_API='https://api.anthropic.com/v1/messages',AI_VER='2026-10-21';
const MODELS={'claude-sonnet-5-5':'Sonnet 5.5','claude-haiku-5-5':'Haiku 5.5'};
let AIKEY=null;
function secretDB(){return new Promise(res=>{try{const r=indexedDB.open(AI_DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=r.onblocked=()=>res(null)}catch(e){res(null)}})}
async function secretGet(k){const d=await secretDB();if(!d)return null;return new Promise(res=>{try{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result||null);q.onerror=()=>res(null)}catch(e){res(null)}})}
async function secretPut(k,v){const d=await secretDB();if(!d)return false;return new Promise(res=>{try{const tx=d.transaction('kv','readwrite');const st=tx.objectStore('kv');if(v==null)st.delete(k);else st.put(v,k);tx.oncomplete=()=>res(true);tx.onerror=tx.onabort=()=>res(false)}catch(e){res(false)}})}
async function loadKey(){AIKEY=await secretGet('apikey');aiChip()}
const hasAI=()=>!!AIKEY&&navigator.onLine!==false;
function aiModel(){const m=SET.model;return MODELS[m]?m:'claude-sonnet-5-5'}
async function callClaude(messages,o={}){if(!AIKEY)throw {code:'none'};if(navigator.onLine===false)throw {code:'offline'};
 const body={model:o.model||aiModel(),max_tokens:o.max||3000,messages,output_config:{effort:'low'}};if(o.system)body.system=o.system;
 let r;try{r=await fetch(AI_API,{method:'POST',headers:{'content-type':'application/json','x-api-key':AIKEY,'anthropic-version':AI_VER,'anthropic-dangerous-direct-browser-access':'true'},body:JSON.stringify(body)})}catch(e){throw {code:'network'}}
 let j=null;try{j=await r.json()}catch(e){}
 if(!r.ok){const t=j&&j.error&&j.error.type;throw {code:r.status===401||r.status===403?'auth':r.status===429?'rate_limited':r.status===529||t==='overloaded_error'?'overloaded':r.status===400&&/credit|billing|balance/i.test(String(j&&j.error&&j.error.message))?'billing':'http',status:r.status,message:j&&j.error&&j.error.message}}
 return arr(j&&j.content).filter(b=>b&&b.type==='text').map(b=>b.text).join('').trim()}
async function aiJSON(prompt){const t=await callClaude([{role:'user',content:prompt}]);const v=parseJ(t);if(!v||typeof v!=='object')throw {code:'parse'};return v}
const aiChat=(msgs,system)=>callClaude(msgs,{system,max:700});
const aiErr=e=>{const c=e&&e.code;return c==='none'?'המאמן AI לא מוגדר. אפשר להוסיף מפתח API במסך ההתקדמות.':c==='offline'||c==='network'?'אין חיבור לאינטרנט. המאמן AI חוזר כשיש חיבור, וכל השאר עובד גם בלי.':c==='auth'?'המפתח לא התקבל. בדוק אותו במסך ההתקדמות.':c==='billing'?'בחשבון ה־API אין כרגע יתרה. אפשר להוסיף בחשבון Anthropic.':c==='rate_limited'?'יותר מדי בקשות כרגע. נסה שוב בעוד דקה.':c==='overloaded'?'השרת עמוס כרגע. נסה שוב בעוד רגע.':'המאמן לא הצליח לענות הפעם. נסה שוב.'};
function aiChip(){const c=$('#aiChip');if(c){if(!AIKEY){c.textContent='מאמן AI: לא מוגדר';c.classList.remove('on')}else if(navigator.onLine===false){c.textContent='מאמן AI: אין חיבור';c.classList.remove('on')}else{c.textContent='מאמן AI: פעיל';c.classList.add('on')}}
 document.body.classList.toggle('has-ai',hasAI());document.body.classList.toggle('has-dict',HAS_SR)}
addEventListener('online',aiChip);addEventListener('offline',aiChip);
/* The coach prompt: the same rules for every unit, plus what the unit is about (unit.coach) and its level. */
function coachFor(u){u=u||{};return "You are an expert English speaking coach for Israeli Hebrew speakers. The learner has good vocabulary but struggles to choose grammar structures when speaking. Current focus: "+(u.coach||'')+(u.world!=null&&u.world<=1?" The learner is a beginner here: keep your English examples short and simple (A1-A2), with common words.":"")+" Default to natural American English. Write all explanations in clear, simple Hebrew, detailed and explicit, never cryptic: say exactly what changed, why (by meaning), why Hebrew speakers tend to make this mistake, and how a native speaker hears the wrong version. Explain any grammar term you use in plain Hebrew. Informal American usages (like 'Did you ever try…?' or 'You speak English?' with rising intonation) are acceptable in speech: accept them and mention the more standard form. Return only valid JSON, no markdown."}
function parseJ(t){if(t&&typeof t==='object')return t;try{return JSON.parse(t)}catch(e){const m=String(t||'').match(/\{[\s\S]*\}/);if(m){try{return JSON.parse(m[0])}catch(e2){}}}return null}
const arr=x=>Array.isArray(x)?x:[];
function exRows(list){return arr(list).map(x=>x&&x.en?`<div class="ex">${playBtn(x.en)}<div class="t"><div class="e">${esc(x.en)}</div>${x.he?`<div class="h">${esc(x.he)}</div>`:''}${x.note?`<div class="n">${fmt(x.note)}</div>`:''}</div></div>`:'').join('')}
function checkPrompt(he,acc,user,u){return coachFor(u)+`\n\nTask: The learner was asked to say this in English (given in Hebrew): ${JSON.stringify(he)}. Reference answers: ${JSON.stringify(acc)}. The learner said: ${JSON.stringify(user)}.\nDecide whether the learner's sentence is correct, natural English with the same meaning. It does not need to match the reference word for word.\nReturn JSON: {"correct": true or false, "natural": "the best natural version (keep the learner's wording if it was already correct)", "spoken": "the same with natural contractions", "changes": [{"from": "learner's words", "to": "corrected words", "why": "Hebrew, 2-4 sentences"}], "explanation": "Hebrew paragraph with the key point in detail", "native": "Hebrew: how a native speaker hears the learner's version (empty string if correct)", "more": [{"en": "...", "he": "..."}, {"en": "...", "he": "..."}, {"en": "...", "he": "..."}]}\nThe 3 'more' examples use the same structure in different everyday contexts.`}
function aiCheckHTML(r){const ch=arr(r.changes).filter(c=>c&&(c.from||c.to));
 return `<div class="ai"><h3>הסבר אישי מהמאמן</h3>${r.correct?'<p style="color:var(--teal)">המאמן בדק: המשפט שלך נכון וטבעי.</p>':''}
 <h4>הגרסה הטבעית</h4><div class="row">${playBtn(r.spoken||r.natural)}<div class="ltr" style="flex:1;font-size:18px">${esc(r.spoken||r.natural||'')}</div></div>
 ${ch.map(c=>`<h4>מה השתנה: <bdi dir="ltr">${esc(c.from||'—')}</bdi> ← <bdi dir="ltr">${esc(c.to||'—')}</bdi></h4><p>${fmt(c.why)}</p>`).join('')}
 ${r.explanation?`<h4>הנקודה החשובה</h4><p>${fmt(r.explanation)}</p>`:''}${r.native?`<h4>מה דובר אנגלית שומע</h4><p>${fmt(r.native)}</p>`:''}
 ${arr(r.more).length?`<h4>עוד דוגמאות לאותו מבנה</h4>${exRows(r.more)}`:''}</div>`}

