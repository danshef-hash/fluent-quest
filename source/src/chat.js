/* ---------- a conversation with Sam: about the learner's own life, on the phone, with no AI ----------
   Sam asks (content_chat.js), the learner answers aloud or in writing, and Sam answers the way a friend who is also a good
   teacher would: a short reaction, and the answer said back in his words, already fixed by the checker, with the fix marked.
   Every question has a structure that a good answer uses. gpsEn reads the answer, and when it is another structure, a short
   tip under the answer says why and gives an example. A short answer gets one more try as a full sentence.
   A plan the learner told Sam comes back next time ("So, how did it go?"), and is answered in the past.
   Hands-free: Sam's line is read aloud, the microphone opens when it ends, and the answer goes when the learner stops.
   P.chat = {name, plan:{e,d}, n: answers, hf: hands-free, read: Sam reads aloud, done:{topic: times}}. CH = the conversation. */
let CH=null;
const chatP=()=>{if(!P.chat||typeof P.chat!=='object'||Array.isArray(P.chat))P.chat={};const c=P.chat;if(!c.done||typeof c.done!=='object')c.done={};if(c.read===undefined)c.read=1;return c};
/* what else is a good answer to a question of this structure, on top of GPSOK */
const CHX={if2:['would','wish'],would:['if2','want'],wish:['if2']};
const chatAcc=q=>new Set([q.k,...(GPSOK[q.k]||[]),...(CHX[q.k]||[]),...(q.ok||[])]);
const chatReach=t=>!TU[t]||uIdx(TU[t])<=reach();
/* the questions of a topic that the path has reached; with fewer than four, all of them, as a challenge */
function chatQs(c){const known=chatP().name;const all=c.q.filter(q=>!(q.nm&&known)),r=all.filter(q=>chatReach(q.t));return r.length>=4?{q:r,hard:false}:{q:all,hard:true}}
const chatPlanDue=()=>{const p=chatP().plan;return !!(p&&p.e&&Date.now()-(p.d||0)>=8*36e5)};

/* why this structure, in Hebrew: by the tool first, then by the structure */
const CHWHY={dur:'השאלה היא **How long have you…**: משהו שהתחיל בעבר ועדיין נמשך. עונים ב־**I\'ve been** + פועל עם ing, או ב־**I\'ve** + V3, ואחר כך **for** (כמה זמן) או **since** (ממתי).',
 ever:'השאלה היא **Have you (ever)…**: ניסיון בחיים, עד היום, בלי זמן מסוים. עונים ב־**I\'ve** + V3 (I\'ve been, I\'ve never tried). כשמוסיפים מתי זה היה, עוברים לעבר: I went there in 2019.',
 just:'השאלה היא על משהו חדש שקרה לאחרונה (lately, recently). עונים ב־**I\'ve (just)** + V3, ואם אומרים מתי, בעבר: We bought it last week.',
 ps:'השאלה היא על הרגל או על מה שנכון תמיד (usually, every, do you…). עונים ב־**present simple**: I + הפועל עצמו (I work, I live), בלי am ובלי ing.',
 pc:'השאלה היא על עכשיו או על התקופה הזו (now, these days, are you …ing). עונים ב־**I\'m** + פועל עם ing.',
 past:'השאלה היא על משהו שנגמר (did, yesterday, last, ago, when). עונים ב־**past simple**: הצורה השנייה של הפועל (went, worked), בלי did.',
 was:'השאלה היא על איך משהו היה, או מה היית, בעבר. עונים ב־**was / were**: I was, it was, they were.',
 pastc:'השאלה היא באמצע מה היית ברגע מסוים בעבר (What were you doing at…). עונים ב־**I was** + פועל עם ing.',
 going:'השאלה היא על תוכנית (going to). עונים ב־**I\'m going to** + פועל.',
 will:'השאלה היא על מה שאתה חושב שיקרה (will, do you think). עונים ב־**will** + פועל: I think I\'ll…, I don\'t think it will…',
 used:'השאלה היא על מה שהיה פעם ונגמר (used to). עונים ב־**I used to** + פועל.',
 can:'השאלה היא **Can you…**. עונים ב־**I can / I can\'t** + פועל, בלי to.',
 must:'השאלה היא על חובה (have to). עונים ב־**I have to / I don\'t have to** + פועל.',
 should:'מבקשים עצה (should). עונים ב־**You should / They should** + פועל, בלי to.',
 might:'השאלה היא על מה שאולי יקרה. עונים ב־**I might** + פועל.',
 if1:'השאלה היא מה יקרה אם: **If** + הווה, ואחר כך **will**: If it rains, I\'ll stay home.',
 if2:'השאלה היא דמיון (would, if you could). עונים ב־**I would (I\'d)** + פועל.',
 if3:'השאלה היא על עבר שלא קרה (would have). עונים ב־**I would have** + V3.',
 shh:'השאלה היא על חרטה (should have). עונים ב־**I should have** + V3.',
 wish:'זו משאלה על ההווה. עונים ב־**I wish** + עבר: I wish I had more time.',
 deduce:'מבקשים ניחוש בטוח (must be). עונים ב־**It must be** + תיאור.',
 be:'השאלה היא ב־is / are: מה משהו, או איך הוא. עונים ב־**am / is / are**: My favorite… is…, I\'m from…',
 thr:'השאלה היא **Is there / Are there**: מה יש. עונים ב־**There is / There are**.',
 would:'השאלה היא **Would you like…**: מה היית רוצה. עונים ב־**I\'d like to** + פועל.'};
const chatWhy=q=>CHWHY[q.t]||CHWHY[q.k]||'';

/* ---------- reading an answer ---------- */
const chW=w=>String(w).toLowerCase().replace(/[’‘]/g,"'").replace(/^[("'“]+|[.,!?;:)"'”…]+$/g,'');
const chToks=s=>String(s).replace(/[’‘]/g,"'").trim().split(/\s+/).filter(Boolean);
const CHLEAD=/^(yes|no|yeah|yep|nope|well|um|uh|hmm|actually|ok|okay|sure|oh|so)$/;
function chatJudge(q,said){const r=ckRun(said),real=r.issues.filter(x=>!x.soft),fixed=real.length&&r.fixed?r.fixed:said;
 const T=chToks(fixed).map(chW).filter(Boolean);let k=0;while(k<T.length-1&&CHLEAD.test(T[k]))k++;if(T[k]==='of'&&T[k+1]==='course')k+=2;
 const short=!q.nm&&T.length-k<3,kind=gpsEn(fixed),fit=q.nm||short?null:q.any?true:chatAcc(q).has(kind);
 return {said,fixed,ck:r,real:real.length,spell:r.spell.length,kind,fit,short}}
/* a name: "My name is Dan", "I'm Dan", or only "Dan" */
function chatName(s){s=String(s).trim().replace(/[.!]+$/,'');const m=s.match(/(?:my name is|my name's|i'm|i am|call me|it's|it is|name is)\s+([A-Za-z][A-Za-z'-]{1,15})/i)||(/^[A-Za-z][A-Za-z'-]{1,15}$/.test(s)?[0,s]:null);
 if(!m)return '';const n=m[1];if(/^(a|an|the|from|not|fine|good|ok|okay|here|happy|sam|very|so|really|just|called|named)$/i.test(n))return '';return n[0].toUpperCase()+n.slice(1).toLowerCase()}
/* the first sentence of an answer */
const chatFirst=s=>{const m=String(s).trim().match(/^.*?[.!?](?=\s|$)/);return (m?m[0]:String(s).trim()).replace(/[.!?]+$/,'')};

/* ---------- Sam says it back: I → you, and the words the checker fixed are marked ----------
   Only the first sentence, up to 12 words (or its first part), and not when it speaks about "you" (it would turn around). */
const CHSW={i:'you',me:'you',my:'your',mine:'yours',myself:'yourself',we:'you',us:'you',our:'your',ours:'yours',ourselves:'yourselves',"i'm":"you're","i've":"you've","i'll":"you'll","i'd":"you'd","we're":"you're","we've":"you've","we'll":"you'll","we'd":"you'd"};
function chatEcho(said,fixed){const A=chToks(said).map(chW),B=chToks(fixed||said),b=B.map(chW),n=A.length,m=b.length;
 const L=Array.from({length:n+1},()=>new Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=A[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const ch=new Array(m).fill(true);{let i=0,j=0;while(i<n&&j<m){if(A[i]===b[j]){ch[j]=false;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else j++}}
 const end=B.findIndex(w=>/[.!?]["”]?$/.test(w));let T=B.slice(0,end<0?m:end+1).map((w,k)=>({w,c:ch[k]}));
 while(T.length>1&&(CHLEAD.test(chW(T[0].w))||/,$/.test(T[0].w)&&/^(maybe|honestly|basically|hmm|um)$/.test(chW(T[0].w))))T.shift();if(T.length>2&&chW(T[0].w)==='of'&&chW(T[1].w)==='course')T=T.slice(2);
 if(T.length>12){const k=T.findIndex((x,k)=>k>=3&&k<=12&&(/,$/.test(T[k-1].w)||/^(and|but|because|so)$/.test(chW(x.w))));if(k<0)return null;T=T.slice(0,k)}
 if(T.length<3||T.some(x=>/[:"“”]/.test(x.w)))return null;const low=T.map(x=>chW(x.w));if(low.some(w=>/^(you|your|yours|yourself|you're|you've|you'll|you'd|sam)$/.test(w)))return null;
 const out=T.map((x,k)=>{const p=x.w.match(/^([("'“]*)(.*?)([.,!?;:)"'”…]*)$/),l=chW(x.w),prev=k?low[k-1]:'';let r=CHSW[l];
  if(!r&&prev==='i'){r=l==='am'?'are':l==='was'?'were':l==="wasn't"?"weren't":null}
  let w=r||p[2];if(r&&k===0&&/^[A-Z]/.test(p[2])&&l!=='i')w=r;return {w:p[1]+w+p[3],c:x.c}});
 /* the first word starts low, unless it is a name, a language or a place */
 const f=out[0],fl=chW(f.w),fb=fl.split("'")[0];if(/^[A-Z][a-z']*$/.test(f.w.replace(/[^A-Za-z']/g,''))&&!CKCAP[fb]&&!CKPLACE.has(fb)&&(CHSW[low[0]]||/^you/.test(fl)||ckKnown(fb)))f.w=f.w[0].toLowerCase()+f.w.slice(1);
 const last=out[out.length-1];last.w=last.w.replace(/[.!?,;:]+$/,'');
 return {t:out.map(x=>x.w).join(' '),h:out.map(x=>x.c?`<mark class="chfx">${esc(x.w)}</mark>`:enW(x.w)).join(' '),fix:out.some(x=>x.c)}}

/* how Sam reacts to what the answer says */
const CHBAD=/\b(sick|tired|sad|terrible|awful|hate|lost|broke|broken|worried|stressed|lonely|died|hurt|exhausted|boring|bored)\b/i;
const CHGOOD=/\b(love|loved|like|liked|enjoy|enjoyed|great|fun|amazing|happy|beautiful|favorite|best|nice|wonderful|cool|delicious|relaxing|exciting|excited)\b/i;
function chatReact(j,q,n){const R=window.CHAT_RE,s=j.fixed,pick=a=>a[n%a.length];
 const pool=/\bnever\b/i.test(s)?R.never:/^\s*no\b/i.test(s)?R.no:CHBAD.test(s)?R.bad:CHGOOD.test(s)?R.good:R.plain;
 if(j.fit===false||j.short){const t=pick(R.plain);return {t,h:esc(t)}}
 const r=pick(pool),e=chatEcho(j.said,j.fixed);/* Sam never says back a sentence that the checker would fix */if(!e||ckRun(e.t).issues.some(x=>!x.soft)||j.ck.spell.some(s=>/^[a-z]/.test(s.w)))return {t:r,h:esc(r)};
 const ask=n%2&&pool!==R.never&&pool!==R.no;
 return ask?{t:`Oh, ${e.t}? ${r}`,h:`Oh, ${e.h}? ${esc(r)}`,fix:e.fix}:{t:`${r} So ${e.t}.`,h:`${esc(r)} So ${e.h}.`,fix:e.fix}}

/* ---------- a plan, back in the past: "I'm going to visit my parents" → "I visited my parents" ---------- */
function chatBase(w){const c=[w.slice(0,-3),w.slice(0,-3)+'e',w.slice(0,-4),w.replace(/ying$/,'ie')];return c.find(b=>b.length>1&&WBASE.has(b))||null}
function chatPast(s){const fall="It was great! I had a lot of fun.";let t=chatFirst(s).replace(/\b(tomorrow|tonight|this (evening|morning|afternoon|weekend|summer|week|month|year)|next (week|weekend|month|year|summer|time|vacation)|on the weekend|soon|later)\b/gi,'').replace(/\s+([,.])/g,'$1').replace(/\s+/g,' ').trim();
 const m=t.match(/^(I|We)\s*(?:'m|'re| am| are) going to (\w+)(.*)$/i)||t.match(/^(I|We)\s*(?:'ll| will) (?:probably )?(\w+)(.*)$/i)||t.match(/^(I|We)\s*(?:'m|'re| am| are) (\w+ing)(.*)$/i);
 if(!m)return fall;let v=m[2].toLowerCase();if(/ing$/.test(v)&&!WBASE.has(v))v=chatBase(v);if(!v||!WBASE.has(v)&&v!=='be')return fall;
 const who=m[1].toLowerCase()==='we'?'We':'I',p=v==='be'?(who==='We'?'were':'was'):ckPast(v),rest=m[3].replace(/[,\s]+$/,'');
 return `It was great! ${who} ${p}${rest}.`}

/* ---------- the conversation ---------- */
const chatSam=(re,q,add)=>({r:'them',re:re||{t:'',h:''},e:q?q.e:'',h:q?q.h:'',say:[re&&re.t,q&&q.e].filter(Boolean).join(' '),add:add||''});
function chatBegin(id){const c=window.CHATS.find(x=>x.id===id)||window.CHATS[0],PC=chatP(),{q,hard}=chatQs(c),qs=q.slice();let cb=null;
 if(chatPlanDue()){const pl=PC.plan;cb={e:`Last time you told me: "${pl.e}." So, how did it go?`,h:'בפעם הקודמת סיפרת לי על תוכנית. איך היה? ספר על זה בעבר.',k:'past',t:'pst',ok:['was','pastc','pp','ps'],m:chatPast(pl.e),cb:1};qs.unshift(cb);PC.plan=null}
 CH={id:c.id,c,q:qs,hard,i:0,log:[],tries:0,hint:0,said:-1,stage:'talk',x0:P.xp,t0:0,lat:0,voice:false,tok:0,draft:''};
 const hi=`Hi${PC.name?' '+PC.name:''}!`;CH.log.push(chatSam({t:cb?hi:`${hi} ${c.open}`,h:esc(cb?hi:`${hi} ${c.open}`)},qs[0]));save()}
const chatLead=q=>chToks(q.m).slice(0,/^(yes|no),?$/i.test(chToks(q.m)[0])?4:3).join(' ').replace(/[.,!?]+$/,'')+'…';
function chatSend(){const f=$('#chA');if(!CH||CH.stage!=='talk'||!f)return;const v=f.value.trim();
 if(!v){const e=$('#err');if(e)e.textContent='כתוב או אמור תשובה. אם קשה, ״תן לי התחלה״.';return}
 CH.tok++;chatStopMic();const PC=chatP(),q=CH.q[CH.i],j=chatJudge(q,v);ckLog(j.ck);const voice=!!CH.voice,n=PC.n=(PC.n||0)+1;
 CH.log.push({r:'me',said:v,j,q,voice,lat:voice?CH.lat:0,open:j.fit===false||!!j.real||!!j.spell});CH.draft='';f.value='';CH.voice=false;CH.lat=0;
 if(voice)addSpoken();
 if(q.nm){const nm=chatName(v);if(nm)PC.name=nm}
 /* a short answer: once more, as a whole sentence */
 if(j.short&&!CH.tries){CH.tries=1;CH.hint=Math.max(CH.hint,1);const r=chatReact(j,q,n),t=`${r.t} Can you say that in a full sentence?`;CH.log.push(chatSam({t,h:esc(t)},null));save();chatRender();return}
 if(j.fit&&!j.short&&!j.real&&!q.nm)flBump(q.t,voice?'say':'build');
 if(q.fu&&j.fit&&!j.short)PC.plan={e:chatFirst(j.fixed),d:Date.now()};
 CH.i++;CH.tries=0;CH.hint=0;
 const re=q.nm&&PC.name?{t:`Nice to meet you, ${PC.name}!`,h:esc(`Nice to meet you, ${PC.name}!`)}:chatReact(j,q,n),nx=CH.q[CH.i];
 if(q.cb&&nx){re.t+=' '+CH.c.open;re.h+=' '+esc(CH.c.open)}
 if(nx)CH.log.push(chatSam(re,nx));else chatClose(re);save();chatRender()}
function chatSkip(){if(!CH||CH.stage!=='talk')return;CH.tok++;chatStopMic();const f=$('#chA');if(f)f.value='';const q=CH.q[CH.i];CH.log.push({r:'me',skip:1,q});CH.i++;CH.tries=0;CH.hint=0;CH.draft='';
 const nx=CH.q[CH.i],re={t:'No problem.',h:'No problem.'};if(nx)CH.log.push(chatSam(re,nx));else chatClose(re);chatRender()}
function chatClose(re){const PC=chatP(),bye=`Thanks${PC.name?', '+PC.name:''}! I really enjoyed talking with you. See you next time!`;
 CH.log.push(chatSam({t:re.t+' '+bye,h:re.h+' '+esc(bye)},null));CH.stage='end';
 const A=CH.log.filter(m=>m.r==='me'&&!m.skip),last={};A.forEach(m=>last[m.q.e]=m);const fin=Object.values(last),n=fin.length,ok=fin.filter(m=>m.j.fit||m.q.nm).length;
 PC.done[CH.id]=(PC.done[CH.id]||0)+1;if(n)coachMark('talk');
 if(n){addXP(8*n+4*ok);markDay();gameAct('chat');wrapUp({h:'דיברת עם Sam!',sub:CH.c.t,n:[[n,'תשובות'],[ok,'במבנה של השאלה']],tix:4+n,x0:CH.x0,mood:ok===n?'star':'joy',again:['עוד שיחה','data-act="chnew"']})}else save()}
function chatSave(i){const m=CH&&CH.log[i];if(!m||m.r!=='me'||m.saved)return;const en=m.j.fixed,K=m.q.t;
 storeMine('בשיחה עם Sam: '+m.q.h,{english:en,alternatives:[],parts:bd(en).map(([k,t])=>({part:k,why:t})),explanation:`תשובה בשיחה עם Sam. המבנה: ${GPSNAME[m.j.kind]||m.j.kind}. ${chatWhy(m.q).replace(/\*\*/g,'')}`,more:[],tool:TM[K]?K:'other'});m.saved=1;chatRender()}

/* ---------- the microphone ---------- */
function chatStopMic(){if(REC){try{REC.stop()}catch(e){}}}
function chatMic(btn){if(!CH||!btn)return;const tok=CH.tok;
 toggleDict('chA',btn,{first:()=>{if(CH&&CH.t0&&!CH.lat)CH.lat=Date.now()-CH.t0},end:txt=>{if(!CH||CH.tok!==tok||CH.stage!=='talk')return;if(txt)CH.voice=true;
  if(txt&&chatP().hf){CH.tok++;const t2=CH.tok;setTimeout(()=>{if(CH&&CH.tok===t2&&CH.stage==='talk'&&cur==='chat')chatSend()},700)}}})}
function chatListen(){const b=$('#chMic');if(!b||REC||!CH||CH.stage!=='talk'||navigator.onLine===false||document.visibilityState==='hidden')return;chatMic(b)}
function chatOff(){if(CH){CH.tok++;chatStopMic()}ttsStop()}

/* ---------- the screen ---------- */
function chatRender(){const f=$('#chA');if(f&&CH&&CH.stage==='talk')CH.draft=f.value;render();chatAfter()}
function chatAfter(){if(!CH||cur!=='chat'||CH.stage==='pick')return;const box=$('.chbox')||$('.chsum'),log=$('#chat');
 if(log&&log.lastElementChild){const t=CH.stage==='end'?log.lastElementChild:(box||log.lastElementChild);try{t.scrollIntoView({block:CH.stage==='end'?'start':'end',behavior:calm()?'auto':'smooth'})}catch(e){}}
 const k=CH.log.length-1;if(CH.said===k)return;CH.said=k;const m=CH.log[k],PC=chatP();if(!m||m.r!=='them')return;CH.t0=Date.now();
 const hf=()=>{if(CH&&CH.stage==='talk'&&chatP().hf)chatListen()};
 if(PC.read&&HAS_TTS)ttsPlay([{e:m.say,r:slowR()}],{quiet:true,end:()=>{if(!CH)return;CH.t0=Date.now();hf()},on:ok=>{if(!ok)hf()}});else hf()}
const SAMH=200;
/* the Hebrew of what Sam said: hidden until it is asked for */
const strans=b=>{const p=b.closest('.bubble').querySelector('.strh');p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden);b.textContent=p.hidden?'תרגום':'להסתיר'};
const chatSamHTML=m=>`<div class="sline chs" style="--h:${SAMH}"><span class="sav nowd" aria-hidden="true">S</span><div class="bubble them"><div class="swho"><b>Sam</b>${m.h?'<button data-act="strans" class="strb" aria-expanded="false">תרגום</button>':''}${playBtn(m.say)}</div>${m.re.h?`<span class="chre">${m.re.h}</span>${m.e?' ':''}`:''}${m.e?`<span class="chq">${enW(m.e)}</span>`:''}${m.h?`<p class="strh" hidden>${esc(m.h)}</p>`:''}</div></div>`;
const chatModel=q=>`<div class="row chmd">${playBtn(q.m)}<div class="ltr" style="flex:1">${enW(q.m)}</div></div>`;
function chatTip(m){const q=m.q,j=m.j;let h='';
 if(j.short&&!q.nm)h+=`<p>בשיחה אמיתית תשובה קצרה זה טבעי, אבל כאן מתאמנים על משפט מלא, כדי שהמבנה ייצא לך מעצמו. למשל:</p>${chatModel(q)}`;
 else if(j.fit===false)h+=`<p>${fmt(chatWhy(q)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</p><p class="mut small">אם התכוונת למשהו אחר, ייתכן שזה בסדר. ככה עונים במבנה של השאלה:</p>${chatModel(q)}${TM[q.t]?`<a class="chlink" href="#tool-${q.t}">לשיעור: ${fmt(TM[q.t].name)}</a>`:''}`;
 if(j.real||j.spell)h+=ckHTML(j.ck,{note:false,mini:1});return h}
function chatMeHTML(m,i){if(m.skip)return `<div class="chme"><div class="bubble me chskip">דילגתי</div></div>`;const j=m.j,tg=[];
 if(j.short&&!m.q.nm)tg.push(['short','תשובה קצרה']);else if(j.fit===true)tg.push(['ok',GPSNAME[j.kind]||j.kind]);else if(j.fit===false)tg.push(['no','מבנה אחר']);
 if(j.real)tg.push(['fx',j.real===1?'תיקון אחד':j.real+' תיקונים']);if(m.voice)tg.push(['mic','בקול']);const tip=chatTip(m);
 return `<div class="chme"><div class="bubble me">${esc(m.said)}</div>${tg.length?`<div class="chtags">${tg.map(([k,t])=>`<span class="cht nowd ${k}">${k==='ok'?'✓ ':''}<bdi>${esc(t)}</bdi></span>`).join('')}</div>`:''}${tip?`<details class="chtip"${m.open?' open':''}><summary>טיפ מהמאמן</summary>${tip}</details>`:''}</div>`}
function chatInHTML(){const q=CH.q[CH.i],PC=chatP();
 return `<div class="chbox"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea id="chA" rows="2" dir="ltr" placeholder="Your answer" autocomplete="off" spellcheck="false" aria-label="התשובה שלך">${esc(CH.draft||'')}</textarea>${HAS_SR?`<button class="play mic" id="chMic" data-act="chmic" aria-label="דבר במקום להקליד" aria-pressed="false">${IC.mic}</button>`:''}</div><div id="err" class="small" style="color:var(--red)"></div>
 ${CH.hint?`<div class="chhint">${CH.hint>1?`<p class="mut small">תשובה לדוגמה (אפשר להתאים לחיים שלך):</p>${chatModel(q)}`:`<p class="mut small">המבנה: <bdi>${esc(GPSNAME[q.k]||q.k)}</bdi>. אפשר להתחיל ככה:</p><div class="ltr chst">${esc(chatLead(q))}</div>`}</div>`:''}
 <div class="chbtn"><button class="btn" data-act="chsend">שלח</button>${CH.hint<2?`<button class="ghost" data-act="chhint">${CH.hint?'תשובה לדוגמה':'תן לי התחלה'}</button>`:''}<button class="ghost" data-act="chskip">דלג</button></div>
 ${PC.hf?`<p class="mut small chhf">בלי ידיים: כש־Sam מסיים, המיקרופון נפתח, והתשובה נשלחת כשאתה מסיים לדבר.</p>`:''}</div>`}
function chatSumHTML(){const A=CH.log.map((m,i)=>[m,i]).filter(([m])=>m.r==='me'&&!m.skip),last={};A.forEach(x=>last[x[0].q.e]=x);const fin=Object.values(last),n=fin.length;
 if(!n)return `<div class="card chsum"><h2>השיחה נגמרה</h2><p>לא נשלחו תשובות הפעם. בפעם הבאה נסה לענות, אפילו במשפט קצר.</p>${acts('<button class="btn wide" data-act="chnew">שיחה אחרת</button>')}</div>`;
 const ok=fin.filter(([m])=>m.j.fit||m.q.nm).length,fx=fin.filter(([m])=>m.j.real),miss=fin.filter(([m])=>m.j.fit===false),L=fin.filter(([m])=>m.lat>0),lat=L.length?(L.reduce((a,[m])=>a+m.lat,0)/L.length/1000).toFixed(1):'';
 return `<div class="card chsum"><h2>השיחה שלך עם Sam</h2><div class="chstat"><span><b>${n}</b>תשובות</span><span><b>${ok}</b>במבנה של השאלה</span><span><b>${fx.length}</b>עם תיקון</span>${lat?`<span><b>${lat}</b>שניות עד שהתחלת לדבר</span>`:''}</div>
 ${fx.length?`<h3>ככה זה נשמע נכון</h3><p class="mut small">אפשר לשמור משפט, והוא יחזור אליך בחימום.</p>${fx.map(([m,i])=>`<div class="chfxr"><div class="ltr mut"><s>${esc(m.said)}</s></div><div class="row">${playBtn(m.j.fixed)}<div class="ltr" style="flex:1;font-weight:700;color:var(--teal)">${esc(m.j.fixed)}</div></div>${m.saved?'<p class="mut small">נשמר ב״המשפטים שלך״</p>':`<button class="btn2" data-act="chsave" data-i="${i}">לשמור למשפטים שלי</button>`}</div>`).join('')}`:''}
 ${miss.length?`<h3>מבנה לנסות בפעם הבאה</h3>${miss.map(([m])=>`<div class="chfxr"><div class="ltr">${enW(m.q.e)}</div><p class="mut small">${esc(GPSNAME[m.q.k]||m.q.k)}</p>${chatModel(m.q)}</div>`).join('')}`:''}
 ${!fx.length&&!miss.length?`<p>כל התשובות במבנה הנכון ובלי טעויות שהבודק מכיר. ככה מדברים!</p>`:''}
 ${chatP().plan?`<p class="mut small">Sam זוכר את התוכנית שסיפרת לו, ובשיחה הבאה ישאל איך היה.</p>`:''}
 <div class="grid2"><button class="btn2" data-act="chnew">עוד שיחה</button><button class="btn" data-act="go" data-h="end">לסיום</button></div></div>`}
function vChat(){const PC=chatP(),C=window.CHATS;setTimeout(chatAfter,30);
 const sw=(act,on,t)=>`<button class="chsw" data-act="${act}" aria-pressed="${!!on}"><i aria-hidden="true"></i>${t}</button>`;
 const bar=`<div class="chset">${HAS_TTS?sw('chread',PC.read,'Sam מקריא'):''}${HAS_TTS&&HAS_SR?sw('chhf',PC.hf,'בלי ידיים'):''}</div>`;
 if(!CH||CH.stage==='pick'){const due=chatPlanDue();
  return `<section class="band"><div class="kicker"><a href="#practice">תרגול</a></div><h1>שיחה עם Sam</h1>${hostHTML(due?'Sam זוכר שסיפרת לו על תוכנית. בחר נושא, והוא ישאל קודם איך היה.':'Sam שואל על החיים שלך, ואתה עונה בקול או בכתב. הוא מגיב, אומר את המשפט שלך בחזרה כשהוא כבר מתוקן, ושואל עוד.',{mood:due?'joy':'happy'})}
  ${bar}<p class="mut small">${HAS_SR?'בלי ידיים: Sam מקריא, המיקרופון נפתח לבד, והתשובה נשלחת כשאתה מסיים. כמו שיחת טלפון.':'אפשר לענות בכתב, או במיקרופון של המקלדת.'}</p>
  <div class="chtops">${C.map(c=>{const {q,hard}=chatQs(c),d=PC.done[c.id]||0;return `<button class="card chtop" data-act="chgo" data-k="${c.id}"><span class="chtt"><b>${esc(c.t)}</b><span class="ltr mut small">${esc(c.e)}</span></span><span class="small mut">${esc(c.d)}</span><span class="chlv${hard?' hard':''}">${hard?'אתגר: מבנים שעוד לא הגעת אליהם':q.length+' שאלות ברמה שלך'}${d?` · שוחחתם ${d===1?'פעם אחת':d+' פעמים'}`:''}</span></button>`}).join('')}</div>
  <button class="btn wide" data-act="chgo" data-k="">הפתעה: נושא אקראי</button></section>`}
 const pct=CH.stage==='end'?100:100*CH.i/CH.q.length;
 return `<section class="play1 chat">${shead(pct,'chleave')}<div class="chhead"><span class="sav nowd" style="--h:${SAMH}" aria-hidden="true">S</span><span><b>Sam</b><span class="mut small"> · ${esc(CH.c.t)}${CH.hard?' · אתגר':''}</span></span></div>${bar}
 <div id="chat" class="chlog" aria-live="polite">${CH.log.map((m,i)=>m.r==='them'?chatSamHTML(m):chatMeHTML(m,i)).join('')}</div>
 ${CH.stage==='talk'?chatInHTML():chatSumHTML()}</section>`}
function chatGo(id){const C=window.CHATS,PC=chatP();if(!id){const o=C.filter(c=>!chatQs(c).hard);const pool=(o.length?o:C).slice().sort((a,b)=>(PC.done[a.id]||0)-(PC.done[b.id]||0));const lo=PC.done[pool[0].id]||0;const L=pool.filter(c=>(PC.done[c.id]||0)===lo);id=L[Math.floor(Math.random()*L.length)].id}
 chatBegin(id);if(cur!=='chat')location.hash='#chat';else chatRender();window.scrollTo(0,0)}
function chatAct(a,el){switch(a){
 case 'chgo':chatGo(el.dataset.k);break;
 case 'chsend':chatSend();break;
 case 'chskip':chatSkip();break;
 case 'chhint':if(CH&&CH.stage==='talk'){CH.hint=Math.min(2,CH.hint+1);chatRender()}break;
 case 'chmic':chatMic(el);break;
 case 'chsave':chatSave(+el.dataset.i);break;
 case 'chnew':chatOff();CH=null;if(cur!=='chat')location.hash='#chat';else{render();window.scrollTo(0,0)}break;
 case 'chleave':chatOff();CH=null;location.hash='#'+(inPath()?'home':BACK);break;
 case 'chread':{const PC=chatP();PC.read=PC.read?0:1;if(!PC.read){PC.hf=0;chatOff()}save();chatRender();break}
 case 'chhf':{const PC=chatP();PC.hf=PC.hf?0:1;if(PC.hf)PC.read=1;else chatOff();save();chatRender();if(PC.hf&&CH&&CH.stage==='talk'&&!(HAS_TTS&&speechSynthesis.speaking))chatListen();break}}}
/* the card on the home screen: Sam asks how a plan went, or offers a conversation */
function chatHome(){const due=chatPlanDue();return `<a class="card gpsin1 chhome${due?' due':''}" href="#chat"><span class="gico">${uIcon('duo')}</span><span><b>${due?'Sam רוצה לשמוע איך היה':'שיחה עם Sam'}</b><span class="small mut">${due?'סיפרת לו על תוכנית. ספר לו בעבר איך היה.':'על החיים שלך, בקול. הוא מגיב, מתקן בעדינות ושואל עוד.'}</span></span><span class="lgo">${uIcon('go')}</span></a>`}
