/* ---------- Grammar X-ray: any English text becomes a lesson ----------
   The learner pastes or shares a text (an email, a page, a post, a message). On an installed app on Android, any app's
   Share → Fluent Quest sends the text here (share_target in the manifest; main.js reads ?text= when the app opens).
   Every sentence gets its structure (gpsEn, for each part of a long sentence), its words in the colors of the train's cars
   (gpsTrain), and on a tap the train and the reason for every part (bd). The text's "fingerprint" counts its structures.
   Then a practice made of the text itself:
   - which structure: the sentence, and three names that are easy to confuse with each other;
   - find the mistake: a typical mistake of a Hebrew speaker, put into a real sentence of the text. It is kept only when the
     checker finds it and fixes it back to exactly the original sentence, so the mistake is a real one and the reason is ready;
   - put it in order: a short sentence in pieces.
   fq:xr keeps the last texts (not progress, so it is not in the transfer code). XR = the screen. */
let XR=null;
const XRMAX=6000;
/* ---------- the sentences of a text ---------- */
function xrClean(t){return String(t||'').replace(/\r/g,'').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/https?:\/\/\S+/g,' ').replace(/[ \t\u00a0]+/g,' ').trim().slice(0,XRMAX)}
const XRABBR=/\b(mr|mrs|ms|dr|prof|st|vs|etc|e\.g|i\.e|inc|ltd|jr|sr|no|fig|approx)\.$/i;
function xrSplit(t){const out=[];xrClean(t).replace(/[\u0590-\u05FF][\u0590-\u05FF\s,.:;!?"'״׳-]*/g,'\n').split(/\n+/).forEach(line=>{line=line.replace(/^[\s\-•*>#\d.)]+(?=[A-Za-z"'(])/,'').trim();if(!line)return;
  const P=line.split(/(?<=[.!?]["')]?)\s+(?=["'(]?[A-Z0-9])/);let cur='';
  P.forEach(p=>{cur=cur?cur+' '+p:p;if(XRABBR.test(cur.replace(/["')]+$/,'')))return;out.push(cur);cur=''});if(cur)out.push(cur)});
 return out.map(s=>s.trim()).filter(s=>/[A-Za-z]/.test(s)&&s.split(/\s+/).length>=3&&!/[א-ת]/.test(s)).slice(0,40)}
/* the parts of a long sentence: before and, but, so, because… with someone new who does */
const XRCL=/(?:,\s*|;\s*|\s+)(?=(?:(?:and|but|so|because|while|although)\s+(?:I|you|he|she|it|we|they|the|this|that|these|those|there|my|our|your|his|her|their|a|an|most|some|many|all)|(?:when|until|before|after|once)\s+(?:I|you|he|she|it|we|they|there))\b)/i;
/* a part counts when it has a verb */
const xrHasV=c=>/\b(I|you|he|she|it|we|they|there)\s+\w+/i.test(c)||gpsTrain(c).some(x=>/^(v|v2|v3|ing|be|have|do)$/.test(x[1]))||/\b(is|are|was|were|has|have|had|will|can|could|should|would|must|might)\b/i.test(c);
function xrKinds(s){const main=gpsEn(s),K=[main];if(/^(thanks|thank you|hi|hello|dear|best|regards|cheers|see you)\b/i.test(s)&&s.split(/\s+/).length<5)return [];
 /* a part that opens the sentence (When we arrived, …) is a part of its own */
 const lead=s.match(/^(when|after|before|while|because|although|as soon as|once|until)\s+([^,]{6,}),\s*(.+)$/i);if(lead&&!/\b(if|unless|wish)\b/i.test(s)){const k=gpsEn(lead[2]);if(xrHasV(lead[2])&&!K.includes(k))K.push(k)}
 if(!/\b(if|unless|wish)\b/i.test(s))(lead?lead[3]:s).split(XRCL).forEach(c=>{if(c.split(/\s+/).length<3||!xrHasV(c))return;const k=gpsEn(c.replace(/^(and|but|so|because|while|although|when|until|before|after)\s+/i,''));if(!K.includes(k))K.push(k)});return K}
function xrWords(s){const end=(s.match(/[.!?]+["')]*$/)||[''])[0],tr=gpsTrain(s);
 return tr.map(([w,k])=>/^(be|have|do|v|v2|v3|ing|time|q)$/.test(k)?`<span class="xw ${k}">${esc(w)}</span>`:esc(w)).join(' ')+esc(end)}
function xrRead(t){const S=xrSplit(t).map(s=>({s,k:xrKinds(s)}));const F={};S.forEach(x=>x.k.forEach(k=>F[k]=(F[k]||0)+1));return {S,F}}
const xrTool=k=>{const K=gpsK(k);return K&&TM[K.tool]?K.tool:''};

/* ---------- a typical mistake, put into a real sentence ----------
   Each rule changes one place. xrBreak keeps a change only when the checker finds a mistake there and its fix gives back the
   sentence exactly (apart from capitals and the last mark). */
const xrB3=w=>w?WS[w]||S3B[w]||null:null;
const XRCT={"i'm":'i am',"you're":'you are',"we're":'we are',"they're":'they are',"i've":'i have',"you've":'you have',"we've":'we have',"they've":'they have',"i'll":'i will',"you'll":'you will',"we'll":'we will',"they'll":'they will',"he'll":'he will',"she'll":'she will',"it'll":'it will',"i'd":'i would',"don't":'do not',"doesn't":'does not',"didn't":'did not',"can't":'cannot',"won't":'will not',"isn't":'is not',"aren't":'are not'};
const XRN=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?]+$/,'').replace(/[a-z]+'[a-z]+/g,w=>XRCT[w]||w).replace(/\s+/g,' ').trim();
const xrCase=(m,r)=>/^[A-Z]/.test(m)?r[0].toUpperCase()+r.slice(1):r;
const XRRULES=[
 /* he / she / it + a verb without s: She work */
 ['s3',s=>s.replace(/\b(he|she|it)\s+(\w+s)\b/i,(m,a,v)=>{const b=xrB3(v.toLowerCase());return b&&b!==v.toLowerCase()&&WBASE.has(b)?a+' '+b:m})],
 /* am / are before a verb: I am work */
 ['amv',s=>s.replace(/\b(I|we|they|you)\s+(work|live|like|want|need|know|think|go|use|love|study|play|feel|hope|believe|agree|understand)\b/,(m,a,v)=>a+(a==='I'?' am ':' are ')+v)],
 /* did + the past: did you went */
 ['didv2',s=>s.replace(/\b(did|didn't)\s+(I|you|he|she|it|we|they)?\s*(\w+)\b/i,(m,d,w,v)=>{const p=ckPast(v.toLowerCase());return WBASE.has(v.toLowerCase())&&p&&p!==v.toLowerCase()?d+' '+(w?w+' ':'')+p:m})],
 /* since + how long: since three years */
 ['since',s=>s.replace(/\bfor\s+((?:two|three|four|five|six|seven|eight|nine|ten|many|several|\d+)\s+(?:years|months|weeks|days|hours|minutes))\b/i,'since $1')],
 /* can + to: can to swim */
 ['canto',s=>s.replace(/\b(can|can't|should|must|could|will|might)\s+(\w+)\b/i,(m,c,v)=>WBASE.has(v.toLowerCase())&&!/^(be|have)$/.test(v.toLowerCase())?c+' to '+v:m)],
 /* want + a verb without to: I want go */
 ['wantto',s=>s.replace(/\b(want|wants|wanted|need|needs|needed|decided|plan|plans|planned|try|tries|tried)\s+to\s+(\w+)\b/i,(m,w,v)=>WBASE.has(v.toLowerCase())?w+' '+v:m)],
 /* if + will: If it will rain */
 ['ifwill',s=>s.replace(/\b(if|when)\s+(I|you|he|she|it|we|they)\s+(\w+)\b/i,(m,i,w,v)=>{const l=v.toLowerCase(),b=/^(he|she|it)$/i.test(w)?xrB3(l):l;return b&&WBASE.has(b)&&!/^(will|would|can|could|should|must|might|do|does|did|have|has|had|am|is|are|was|were)$/.test(l)&&(b===l||xrB3(l)!==l||/^(he|she|it)$/i.test(w))&&!CKPB[l]?i+' '+w+' will '+b:m})],
 /* do / does in a question with a question word, left out: Where you live? */
 ['nodo',s=>s.replace(/^(Where|What|When|Why|How|Which)\s+(do|does)\s+(I|you|he|she|it|we|they)\b/,'$1 $3')],
 /* has → have after he / she / it */
 ['has',s=>s.replace(/\b(he|she|it)\s+has\b(?!\s+to\b)/i,'$1 have')],
 /* doesn't → don't after he / she / it */
 ['dont',s=>s.replace(/\b(he|she|it)\s+doesn't\b/i,"$1 don't")],
 /* people is */
 ['ppl',s=>s.replace(/\bpeople\s+are\b/i,m=>xrCase(m,'people is'))],
 /* more + a word that is already "more": more better */
 ['more',s=>s.replace(/\b(better|worse|bigger|smaller|easier|faster|cheaper|older|newer|longer|shorter|higher|lower|harder)\b/i,'more $1')],
 /* was / were: they was */
 ['was',s=>s.replace(/\b(we|they|you)\s+were\b/i,'$1 was')],
 /* the small word after a verb, word for word from Hebrew: depends from, wait to, agree to, married with, discuss about, help to me, said me */
 ['depend',s=>s.replace(/\b(depends|depend|depended) on\b/i,'$1 from')],
 ['waitfor',s=>s.replace(/\b(wait|waits|waited|waiting) for\b/i,'$1 to')],
 ['agreew',s=>s.replace(/\b(agree|agrees|agreed) with\b/i,'$1 to')],
 ['marry',s=>s.replace(/\bmarried to\b/i,'married with')],
 ['discuss',s=>s.replace(/\b(discuss|discussed|discussing) (the|it|this|our|my|your|a)\b/i,'$1 about $2')],
 ['helpme',s=>s.replace(/\b(help|helps|helped) (me|him|her|us|them)\b/i,'$1 to $2')],
 ['told',s=>s.replace(/\btold (me|him|her|us|them) that\b/i,'said $1 that')],
 /* a past time word, and the verb back in the present: Yesterday I go */
 ['pastgo',s=>/\b(yesterday|ago|last (night|week|month|year|summer|weekend))\b/i.test(s)&&!/\b(every|usually|always|since|for|will|going)\b/i.test(s)?s.replace(/\b(I|we|they|you)\s+(\w+)\b/,(m,w,v)=>{const l=v.toLowerCase(),b=CKPB[l]&&CKPB[l]!==l?CKPB[l]:ckEdB(l);return b&&WBASE.has(b)&&!/^(be|have|do)$/.test(b)?w+' '+b:m}):s],
 /* Do she…? */
 ['does',s=>s.replace(/^Does\s+(he|she|it)\b/,'Do $1')],
 /* the present with since / for: I live here since 2019 */
 ['ppps',s=>/\b(since|for)\b/i.test(s)?s.replace(/\b(I|we|they|you)\s+(?:have|'ve)\s+(been\s+)?(\w+)\b/i,(m,w,bn,v)=>{const l=v.toLowerCase();if(bn)return /ing$/.test(l)?w+(w==='I'?' am ':' are ')+v:m;const b=CKPPB[l]||ckEdB(l);return b&&WBASE.has(b)&&b!=='be'?w+' '+b:m}):s],
 /* a / an */
 ['an',s=>s.replace(/\b(a|an)\s+([a-z]+)\b/i,(m,a,w)=>/^(an)$/i.test(a)?(/^[aeiou]/.test(w)&&!/^(u[nsr]i|eu|one|once)/.test(w)?xrCase(a,'a')+' '+w:m):(/^[bcdfgjklmnpqrstvwxyz]/.test(w)&&!/^(h|uni|eu|one)/.test(w)?xrCase(a,'an')+' '+w:m))],
 /* go to home */
 ['home',s=>s.replace(/\b(go|went|come|came|get|got|going|coming)\s+home\b/i,'$1 to home')],
 /* listen music */
 ['listen',s=>s.replace(/\b(listen|listened|listening|listens)\s+to\b/i,'$1')],
 /* the present perfect with a finished time: I have seen him yesterday */
 ['ppy',s=>/\b(yesterday|ago|last (night|week|month|year|summer|weekend))\b/i.test(s)?s.replace(/\b(I|we|they|you)\s+(\w+)\b/,(m,w,v)=>{const l=v.toLowerCase(),b=CKPB[l]&&CKPB[l]!==l?CKPB[l]:ckEdB(l);if(!b||!WBASE.has(b)||b==='be'||b==='have')return m;const pp=CKIRR[b]&&CKIRR[b].pp||l;return w+' have '+pp}):s],
 /* -ing on a verb of a state: I am knowing */
 ['state',s=>s.replace(/\b(I|we|they|you)\s+(know|like|love|want|need|understand|believe|mean|prefer|hate|remember)\b/,(m,w,v)=>w+(w==='I'?' am ':' are ')+ing(v))],
 /* is + a verb: He is work */
 ['isv',s=>s.replace(/\b(he|she|it)\s+(\w+s)\b/i,(m,w,v)=>{const b=xrB3(v.toLowerCase());return b&&b!==v.toLowerCase()&&WBASE.has(b)&&b!=='be'&&b!=='have'&&b!=='do'?w+' is '+b:m})]
];
function xrBreak(s){const want=XRN(s),out=[];if(ckRun(s).issues.some(x=>!x.soft))return out;
 for(const [id,f] of XRRULES){const b=f(s);if(!b||b===s)continue;const r=ckRun(b),real=r.issues.filter(x=>!x.soft);if(real.length&&r.fixed&&XRN(r.fixed)===want)out.push({id,bad:b,why:real[0].why,from:real[0].from,to:real[0].to})}
 return out}
/* the words that changed: what the learner should tap. A word that was left out: the words around the place */
function xrSpot(bad,good){const A=bad.split(/\s+/),B=good.split(/\s+/),a=A.map(XRN),b=B.map(XRN),n=a.length,m=b.length;
 const L=Array.from({length:n+1},()=>new Array(m+1).fill(0));for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const keep=new Array(n).fill(false);let i=0,j=0,gap=-1;while(i<n&&j<m){if(a[i]===b[j]){keep[i]=true;i++;j++}else if(L[i+1][j]>=L[i][j+1])i++;else{if(gap<0)gap=i;j++}}if(j<m&&gap<0)gap=n;
 const S=new Set();keep.forEach((k,x)=>{if(!k)S.add(x)});if(!S.size&&gap>=0){if(gap>0)S.add(gap-1);if(gap<n)S.add(gap)}return [...S]}

/* ---------- the practice of a text ---------- */
const XRCONF={ppf:['past','pp'],ps:['pc','past'],pc:['ps','ppc'],past:['pp','pastc'],pp:['past','ppc'],ppc:['pp','pc'],was:['past','be'],pastc:['past','pc'],going:['will','pc'],will:['going','ps'],pas:['past','pp'],if1:['if2','will'],if2:['if1','if3'],if3:['if2','past'],can:['could','must'],could:['can','might'],should:['must','can'],must:['should','can'],might:['will','could'],used:['past','ps'],be:['ps','pc'],thr:['be','ps'],would:['will','if2'],shh:['should','if3'],had:['must','past'],want:['ps','will'],deduce:['must','might'],mustnt:['must','should'],wish:['if2','past'],born:['pas','past']};
function xrShuf(a,seed){const r=a.slice();let x=seed||1;for(let i=r.length-1;i>0;i--){x=(x*9301+49297)%233280;const j=Math.floor(x/233280*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
/* pieces of a short sentence: two words each, with to, a, the and the like kept with the word after them */
function xrPieces(s){const W=s.replace(/[.!?]+$/,'').split(/\s+/),P=[];for(let i=0;i<W.length;i++){let w=W[i];while(/^(to|a|an|the|my|your|his|her|our|their|of|in|on|at|for|with|very|not)$/i.test(w.replace(/,$/,''))&&i+1<W.length&&!/,$/.test(w))w+=' '+W[++i];P.push(w)}
 const Q=[];for(let i=0;i<P.length;i+=2)Q.push(P.slice(i,i+2).join(' '));return Q}
/* the mistakes that matter most to a Hebrew speaker first; a / an only when there is nothing else */
const XRPRI=['ppy','ppps','pastgo','since','ifwill','didv2','s3','dont','does','amv','state','isv','canto','wantto','nodo','home','listen','depend','waitfor','agreew','marry','discuss','helpme','told','has','was','ppl','more','an'];
function xrDrill(S){const items=[],seed=S.reduce((a,x)=>a+x.s.length,7);
 const ok=S.filter(x=>{const n=x.s.split(/\s+/).length;return n>=4&&n<=30&&!/[:"]/.test(x.s)});
 /* find the mistake */
 xrShuf(ok,seed).forEach(x=>{if(items.filter(i=>i.t==='fix').length>=4)return;const B=xrBreak(x.s);if(!B.length)return;const used=new Set(items.map(i=>i.id));B.sort((a,b)=>XRPRI.indexOf(a.id)-XRPRI.indexOf(b.id));const b=B.find(b=>!used.has(b.id))||B[0];if(b.id==='an'&&items.filter(i=>i.t==='fix').length>=1)return;
  items.push({t:'fix',id:b.id,s:x.s,bad:b.bad,spot:xrSpot(b.bad,x.s),why:b.why,from:b.from,to:b.to})});
 /* put it in order */
 xrShuf(ok,seed+2).forEach(x=>{if(items.filter(i=>i.t==='ord').length>=2)return;const n=x.s.split(/\s+/).length,Q=xrPieces(x.s);if(n<5||n>13||Q.length<3||Q.length>7||items.some(i=>i.s===x.s))return;
  let sh=xrShuf(Q.map((q,i)=>i),seed+n);if(sh.every((v,i)=>v===i))sh=sh.slice(1).concat(sh[0]);items.push({t:'ord',s:x.s,Q,sh,pick:[]})});
 /* which structure */
 const kinds=new Set();xrShuf(ok,seed+1).forEach(x=>{if(items.filter(i=>i.t==='kind').length>=4)return;const k=x.k[0];if(!XRCONF[k]||kinds.has(k)&&kinds.size<3||items.some(i=>i.s===x.s))return;
  if(k==='ps'&&!gpsTrain(x.s).some(c=>c[1]==='v'))return;kinds.add(k);items.push({t:'kind',s:x.s,k,opts:xrShuf([k,...XRCONF[k]],seed+x.s.length)})});
 return xrShuf(items,seed+3)}

/* ---------- texts to try, written for the app ---------- */
const XRSAMPLES=[
 {t:'מייל מעמית',e:"Hi Dan,\nI hope you're doing well. We've been testing the new version since Monday, and most of the bugs have already been fixed. The client asked us to add one more feature before the launch. If we finish it by Thursday, we'll be able to release on Sunday. Could you check the last changes when you have a minute?\nThanks a lot,\nMaya"},
 {t:'תיעוד של כלי',e:"This tool helps you build simple automations without writing code. Each workflow starts with a trigger, such as a new email or a form. When the trigger runs, the data is sent to the next step. You can add as many steps as you need. If a step fails, the workflow stops and you get a message. Old runs are saved for thirty days, so you can always check what happened."},
 {t:'סיפור קצר',e:"Last summer we were driving to Eilat when the car suddenly stopped. My wife had told me to check the oil before the trip, but I hadn't done it. We waited for an hour in the heat. Finally, a truck driver stopped and helped us. He said that the engine was fine. Since then, I always check the car before a long trip. I should have listened to her!"},
 {t:'פוסט על לימוד',e:"I started learning English seriously three months ago. At first, I couldn't say a full sentence without stopping. Now I'm practicing every day, and it's getting easier. I used to translate everything in my head. These days, I try to think in English. If you want to improve, don't wait for the perfect moment. Start today, even with small steps."}];

/* ---------- the texts kept on the phone ---------- */
const xrStore=()=>{try{const a=JSON.parse(localStorage.getItem('fq:xr')||'[]');return Array.isArray(a)?a.filter(x=>x&&typeof x.t==='string'):[]}catch(e){return []}};
function xrKeep(t){try{const a=xrStore().filter(x=>x.t!==t);a.unshift({t,d:Date.now()});localStorage.setItem('fq:xr',JSON.stringify(a.slice(0,8)))}catch(e){}}
/* a text that came from Share in another app: ?text=…&title=…&url=… (the manifest's share_target) */
function xrShared(){let q;try{q=new URLSearchParams(location.search)}catch(e){return}if(!q.has('text')&&!q.has('url')&&!q.has('title'))return;
 const t=[q.get('title'),q.get('text')].filter(Boolean).join('\n').trim(),u=(q.get('url')||'').trim();
 try{history.replaceState(null,'',location.pathname+'#xray')}catch(e){location.hash='#xray'}
 if(t&&xrSplit(t).length)xrStart(t);else XR={stage:'in',txt:t,note:u||/^https?:/.test(t)?'שיתפת קישור, ואת הטקסט שבעמוד אין לי דרך לקרוא. סמן בעמוד את הטקסט עצמו, ושתף אותו.':'לא מצאתי בטקסט ששיתפת משפטים באנגלית.'}}

/* ---------- the screen ---------- */
function xrStart(t){const txt=xrClean(t),R=xrRead(txt);XR={stage:'see',txt,S:R.S,F:R.F,f:'',open:-1};xrKeep(txt);P.stat.xr=(P.stat.xr||0)+1;save()}
const xrName=k=>GPSNAME[k]||k;
const xrLegend=`<p class="xrleg small mut">הצבעים כמו בקרונות: <span class="xw be">be / have / do</span> <span class="xw v">פועל</span> <span class="xw v2">עבר</span> <span class="xw v3">צורה שלישית</span> <span class="xw ing">ing</span> <span class="xw time">זמן</span></p>`;
function xrSentHTML(x,i){const on=XR.open===i,hide=XR.f&&!x.k.includes(XR.f);
 return `<li class="xrsn${on?' on':''}"${hide?' hidden':''}><div class="xrl ltr">${xrWords(x.s)}</div><div class="xrrow">${x.k.map(k=>`<span class="cht nowd${k===XR.f?' ok':''}"><bdi>${esc(xrName(k))}</bdi></span>`).join('')}<span class="xrsp"></span>${playBtn(x.s)}<button class="ghost xrwhy" data-act="xropen" data-i="${i}" aria-expanded="${on}">${on?'סגור':'למה?'}</button></div>
 ${on?`<div class="xrx">${carsHTML(gpsTrain(x.s))}${bdHTML(x.s)}${x.k.map(k=>{const K=gpsK(k),tl=xrTool(k);return K?`<p class="xrkn"><b><bdi>${esc(xrName(k))}</bdi></b>: ${esc(K.n)}. <span class="mut">${esc(K.s)}</span>${tl?` <a href="#tool-${tl}">לשיעור</a>`:''}</p>`:''}).join('')}</div>`:''}</li>`}
function xrItemHTML(it){
 if(it.t==='kind'){const done=it.a!=null;return `<p class="kicker">איזה מבנה?</p><h2>באיזה מבנה המשפט הזה?</h2><div class="row xrq">${playBtn(it.s)}<div class="ltr" style="flex:1">${enW(it.s)}</div></div>
  <div class="opts">${it.opts.map(k=>`<button class="${done?k===it.k?'ok':k===it.a?'no':'':''}" data-act="xrans" data-k="${k}"${done?' disabled':''}><bdi>${esc(xrName(k))}</bdi><small class="mut">${esc((gpsK(k)||{}).n||'')}</small></button>`).join('')}</div>
  ${done?`<div class="fb ${it.a===it.k?'ok':'no'}"><b>${it.a===it.k?'נכון!':'לא בדיוק.'}</b> המבנה הוא <bdi>${esc(xrName(it.k))}</bdi>: ${esc((gpsK(it.k)||{}).n||'')}.</div>${carsHTML(gpsTrain(it.s))}${bdHTML(it.s)}`:''}`}
 if(it.t==='fix'){const done=it.a!=null,W=it.bad.split(/\s+/),good=done&&it.spot.includes(it.a);
  return `<p class="kicker">מצא את הטעות</p><h2>יש כאן טעות אחת שדוברי עברית עושים. לחץ על המילה שלא נכונה.</h2>
  <div class="xrtap ltr">${W.map((w,i)=>`<button class="xrw${done&&it.spot.includes(i)?' bad':''}${done&&i===it.a&&!good?' miss':''}" data-act="xrtap" data-i="${i}"${done?' disabled':''}>${esc(w)}</button>`).join('')}</div>
  ${done?`<div class="fb ${good?'ok':'no'}"><b>${good?'מצאת!':'הטעות הייתה במקום אחר.'}</b> <bdi dir="ltr">${esc(it.from)}</bdi> ← <bdi dir="ltr">${esc(it.to)}</bdi></div><p>${fmt(it.why)}</p><p class="mut small">ככה זה כתוב בטקסט:</p><div class="row">${playBtn(it.s)}<div class="ltr" style="flex:1;font-weight:700;color:var(--teal)">${esc(it.s)}</div></div>`:''}`}
 const done=it.a!=null,Q=it.Q;
 return `<p class="kicker">סדר את המשפט</p><h2>סדר את החלקים, כמו שהם בטקסט.</h2>${playBtn(it.s)}
  <div class="xrans ltr" aria-label="המשפט שבנית">${it.pick.map((q,i)=>`<button class="xrw on" data-act="xrun" data-i="${i}"${done?' disabled':''}>${esc(Q[q])}</button>`).join('')||'<span class="mut small">לחץ על החלקים לפי הסדר</span>'}</div>
  <div class="xrtap ltr">${it.sh.map(q=>it.pick.includes(q)?'':`<button class="xrw" data-act="xrput" data-q="${q}"${done?' disabled':''}>${esc(Q[q])}</button>`).join('')}</div>
  ${done?`<div class="fb ${it.a?'ok':'no'}"><b>${it.a?'בדיוק!':'בטקסט הסדר הוא:'}</b>${it.a?'':`<div class="row" style="margin-top:8px">${playBtn(it.s)}<div class="ltr" style="flex:1;font-weight:700;color:var(--teal)">${esc(it.s)}</div></div>`}</div>`:''}`}
function vXray(){if(!XR)XR={stage:'in',txt:''};const X=XR;
 if(X.stage==='drill'){const it=X.D[X.i],done=it.a!=null;return `<section class="play1 xr">${shead(100*X.i/X.D.length,'xrsee')}${xrItemHTML(it)}${done?acts(`<button class="btn wide" data-act="xrnext">${X.i+1<X.D.length?'הבא':'סיום'}</button>`):''}</section>`}
 if(X.stage==='done'){const ok=X.D.filter(i=>i.ok).length;return `<section class="band xr"><h1>תרגלת את הטקסט</h1>${hostHTML(ok===X.D.length?'הכול נכון! הטקסט הזה כבר שלך.':`${ok} מתוך ${X.D.length} נכונים. כל תרגיל נבנה מהטקסט שלך, אז שווה לעבור עליו שוב.`,{mood:ok===X.D.length?'star':'happy'})}
  <div class="grid2"><button class="btn2" data-act="xrdrill">עוד פעם</button><button class="btn2" data-act="xrsee">חזרה לטקסט</button></div>${finBtn()}</section>`}
 if(X.stage==='see'){const n=X.S.length,D=X.D||(X.D=xrDrill(X.S)),ks=Object.keys(X.F).sort((a,b)=>X.F[b]-X.F[a]);
  return `<section class="band xr"><div class="kicker"><a href="#practice">תרגול</a></div><h1>רנטגן דקדוק</h1>
  <div class="card xrfp"><h2>הדקדוק של הטקסט</h2><p class="mut small">${n} ${n===1?'משפט':'משפטים'}. לחץ על מבנה כדי לראות רק את המשפטים שבהם הוא מופיע.</p>
  <div class="xrchips">${ks.map(k=>`<button class="xrc" data-act="xrf" data-k="${k}" aria-pressed="${X.f===k}"><bdi>${esc(xrName(k))}</bdi><b>${X.F[k]}</b></button>`).join('')}</div>${xrLegend}</div>
  ${D.length>=3?`<button class="btn cta" data-act="xrdrill"><span><small>${D.length} תרגילים מהטקסט שלך</small><b>תרגל את הטקסט</b></span>${uIcon('go')}</button>`:''}
  <ol class="xrs">${X.S.map(xrSentHTML).join('')}</ol>
  <button class="btn2 wide" data-act="xrnew">טקסט אחר</button></section>`}
 const R=xrStore(),clip=!!(navigator.clipboard&&navigator.clipboard.readText);
 return `<section class="band xr"><div class="kicker"><a href="#practice">תרגול</a></div><h1>רנטגן דקדוק</h1>${hostHTML('כל טקסט באנגלית יכול להיות שיעור: מייל, הודעה, פוסט, עמוד באתר. אראה לך את הדקדוק של כל משפט ולמה הוא בנוי ככה, ואז נתרגל אותו.',{mood:'happy'})}
  ${X.note?`<p class="xrnote">${esc(X.note)}</p>`:''}
  <textarea id="xrT" rows="7" dir="ltr" placeholder="Paste English text here" aria-label="טקסט באנגלית" spellcheck="false">${esc(X.txt||'')}</textarea><div id="err" class="small" style="color:var(--red)"></div>
  <div class="grid2"><button class="btn" data-act="xrgo">נתח את הטקסט</button>${clip?'<button class="btn2" data-act="xrpaste">הדבק מהלוח</button>':''}</div>
  <h2 class="ph">או נסה טקסט לדוגמה</h2><div class="xrchips">${XRSAMPLES.map((x,i)=>`<button class="xrc" data-act="xrsample" data-i="${i}">${esc(x.t)}</button>`).join('')}</div>
  <p class="mut small xrtip">באנדרואיד, באפליקציה המותקנת: מסמנים טקסט בכל אפליקציה (כרום, וואטסאפ, ג׳ימייל), לוחצים ״שיתוף״ ובוחרים ב־Fluent Quest. הטקסט מגיע לכאן ישר.</p>
  ${R.length?`<h2 class="ph">טקסטים אחרונים</h2><div class="xrrec">${R.map((x,i)=>`<button class="card xrold" data-act="xrold" data-i="${i}"><span class="ltr">${esc(x.t.slice(0,90))}${x.t.length>90?'…':''}</span></button>`).join('')}</div>`:''}</section>`}
function xrAct(a,el){const X=XR||(XR={stage:'in',txt:''});
 switch(a){
 case 'xrgo':{const f=$('#xrT'),t=f?f.value:'';if(!xrSplit(t).length){const e=$('#err');if(e)e.textContent='לא מצאתי משפטים באנגלית. הדבק טקסט עם משפט אחד לפחות (שלוש מילים או יותר).';return}xrStart(t);break}
 case 'xrpaste':navigator.clipboard.readText().then(t=>{const f=$('#xrT');if(f){f.value=xrClean(t);X.txt=f.value}}).catch(()=>toast('לא הצלחתי לקרוא מהלוח. אפשר להדביק בלחיצה ארוכה בתיבה.'));return;
 case 'xrsample':xrStart(XRSAMPLES[+el.dataset.i].e);break;
 case 'xrold':{const R=xrStore()[+el.dataset.i];if(R)xrStart(R.t);break}
 case 'xrnew':XR={stage:'in',txt:''};break;
 case 'xrf':X.f=X.f===el.dataset.k?'':el.dataset.k;X.open=-1;break;
 case 'xropen':{const i=+el.dataset.i;X.open=X.open===i?-1:i;render();const li=document.querySelectorAll('.xrsn')[i];if(li&&X.open===i)try{li.scrollIntoView({block:'nearest',behavior:calm()?'auto':'smooth'})}catch(e){}return}
 case 'xrdrill':X.D=xrDrill(X.S).map(it=>Object.assign({},it,{a:null,ok:false,pick:[]}));if(!X.D.length)return;X.i=0;X.x0=P.xp;X.stage='drill';break;
 case 'xrsee':ttsStop();X.stage='see';break;
 case 'xrans':{const it=X.D[X.i];if(it.a!=null)return;it.a=el.dataset.k;it.ok=it.a===it.k;xrMark(it.ok);if(it.ok&&xrTool(it.k))flBump(xrTool(it.k),'rec');break}
 case 'xrtap':{const it=X.D[X.i];if(it.a!=null)return;it.a=+el.dataset.i;it.ok=it.spot.includes(it.a);xrMark(it.ok);break}
 case 'xrput':{const it=X.D[X.i];if(it.a!=null)return;it.pick.push(+el.dataset.q);if(it.pick.length===it.Q.length){it.ok=it.a=it.pick.every((q,i)=>it.Q[q]===it.Q[i]);xrMark(it.ok)}break}
 case 'xrun':{const it=X.D[X.i];if(it.a!=null)return;it.pick.splice(+el.dataset.i,1);break}
 case 'xrnext':if(X.i+1<X.D.length){X.i++}else{xrDone();return}break}
 render();if(/^(xrgo|xrsample|xrold|xrnew|xrdrill|xrnext)$/.test(a))window.scrollTo(0,0)}
function xrMark(ok){if(ok){addXP(5);sfx('ok')}else sfx('no');save()}
function xrDone(){const X=XR,ok=X.D.filter(i=>i.ok).length;X.stage='done';markDay();gameAct('xray');
 wrapUp({h:'תרגלת טקסט אמיתי!',sub:'רנטגן דקדוק',n:[[ok,'נכונות'],[X.D.length,'תרגילים']],tix:3+ok,x0:X.x0,mood:ok===X.D.length?'star':'joy',again:['תרגל שוב','data-act="xrdrill"']});render();window.scrollTo(0,0)}
/* the card on the home screen, until the X-ray has been used once (then the card of the GPS comes back) */
const xrHome=()=>`<a class="card gpsin1" href="#xray"><span class="gico">${uIcon('scan')}</span><span><b>רנטגן דקדוק</b><span class="small mut">הדבק או שתף כל טקסט באנגלית, וראה את הדקדוק של כל משפט. ואז תרגל אותו.</span></span><span class="lgo">${uIcon('go')}</span></a>`;
