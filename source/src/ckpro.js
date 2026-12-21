/* ---------- the checker, as a tool of its own (#check) ----------
   Any English text: a sentence, a message, an email. Typed, pasted or said.
   - The text with every mistake marked in place (red: a mistake, orange: spelling, blue: a tip). A tap on a mark opens its
     card: what to change, why (in Hebrew), and a button that changes only that. "Fix all" changes everything at once.
   - A score for the text, and the structure of every sentence that has no mistake (gpsEn, as in the X-ray).
   - Professional wording (optional): requests that sound like orders, I want, ASAP, very + a plain word… with a better way.
   - The learner's mistakes (P.ckd): every mistake the checker finds in the learner's own sentences, anywhere in the app
     (lessons, practice, Sam, the GPS, here), counted by its kind (the rule's c in check.js, refined by ckKind), with the
     learner's own examples. The kinds that come back are the ones to train.
   - A workout for one kind of mistake: the learner's own wrong sentences first, then real sentences of the course with that
     mistake put in (the injections of the X-ray, kept only when the checker fixes them back). The learner fixes each one. */
const CKK={
 forms:['צורות שלא קיימות','goed, childs, informations','pst'],s3:['ה־s של he / she / it','She work, I goes, She don\'t','ps'],bev:['am / is / are לפני פועל','I am live, I am agree','ps'],nobe:['חסר am / is / are','I working, I tired','pc'],
 state:['ing על פועל של מצב','I\'m knowing, I\'m needing','pcs'],past:['עבר עם מילת זמן','Yesterday I go','pst'],dodid:['do / did והפועל שאחריהם','Did you went, She doesn\'t works','pstq'],
 modal:['can, must, should ו־to','I can to swim, I must to go','can'],neg:['שלילה','I not agree, I don\'t have no time','psn'],q:['שאלות','Where you live? What I should do?','whq'],
 art:['a, an, the','I\'m teacher, a old car, the Israel','art'],adj:['השוואה ותיאור','more bigger, the most big','cmp'],adv:['איך עושים: -ly','She drives careful, He speaks good','adv'],
 qty:['much, many, a lot of','much people, a lot friends','mm'],prep:['מילות זמן ומקום','in Monday, go to home, since three years','tim'],obj:['תבניות של פעלים','said me, explain me, listen music, married with','obj'],
 to:['to + פועל, או ing','I want go, I enjoy to cook','vto'],agr:['התאמה בין מי לפועל','you was, people is, there is two','be1'],makedo:['make או do','do a mistake, make homework','col'],
 calque:['עברית בתחפושת','open the light, I have 34 years, It\'s depend','phr'],pass:['סביל ונולדתי','I born, The bug has fixed','pas'],if:['if + will, ואילו','If it will rain, I wish I have','if1'],
 perf:['הווה מושלם: since, for, yesterday','I live here since 2019, I\'ve seen him yesterday','dur'],conn:['מילות קישור','because of I, the app that I use it','conn'],
 open:['פתיחת משפט','Raining. Is a pool?','thr'],formal:['ניסוח רשמי','','frm'],caps:['אותיות גדולות','i, monday, english',''],spell:['כתיב','becuase, freind',''],misc:['עוד','','']};
/* for the second try in the path: the rule, without the word that fixes it */
const CKHINT={s3:'אחרי he, she, it (או אדם אחד, כמו my brother) הפועל בהווה מקבל s, וגם do הופך ל־does. אחרי I, you, we, they אין s.',
 bev:'בהווה פשוט אין am / is / are לפני פועל רגיל. הם באים לפני תיאור (I am happy), או לפני פועל עם ing.',nobe:'לפני פועל עם ing, או לפני תיאור, חייבים am / is / are.',
 state:'פעלים של מצב (know, want, need, like) לא מקבלים ing, גם כשמדברים על עכשיו.',past:'יש במשפט מילת זמן של עבר (yesterday, ago, last…), ולכן הפועל צריך להיות בעבר.',
 dodid:'אחרי do, does ו־did הפועל חוזר לצורה הבסיסית שלו.',modal:'אחרי can, must, should, will ו־might בא הפועל בצורה הבסיסית, בלי to ובלי s.',
 neg:'שלילה בונים עם don\'t / doesn\'t / didn\'t לפני הפועל, ובמשפט באנגלית יש מילת שלילה אחת בלבד.',q:'בשאלה, העוזר (do, does, did, is, can…) בא לפני מי שעושה.',
 art:'a לפני צליל של עיצור, an לפני צליל של תנועה. לפני מקצוע ולפני תיאור של דבר אחד צריך a, ולפני שם של מדינה או אחרי my אין the.',
 adj:'מילה שכבר אומרת ״יותר״ (bigger, better) לא מקבלת more. more ו־most באים רק לפני מילים ארוכות.',adv:'כשמתארים איך עושים משהו, מוסיפים ly, ו־good הופך ל־well.',
 qty:'many לדברים שסופרים, much לדברים שלא סופרים, ואחרי a lot בא of.',prep:'מילות הזמן והמקום שונות מעברית: at לשעה, on ליום, in לחודש, go home בלי to, for למשך ו־since לנקודת התחלה.',
 obj:'הפועל הזה בא באנגלית עם מילה קטנה אחרת מאשר בעברית, או בלי מילה בכלל. בדוק מה בא אחריו.',to:'אחרי want, need ו־decide בא to + פועל. אחרי enjoy, finish ו־mind בא פועל עם ing.',
 agr:'הפועל מתאים למי שעושה: you were (ולא was), is ליחיד ו־are לרבים (people are).',if:'אחרי if ו־when שמדברים על העתיד לא באה will.',
 perf:'משהו שהתחיל בעבר ועדיין נמשך: have + V3, עם for או since. משהו שנגמר בזמן מסוים בעבר (yesterday, last week): עבר פשוט.',pass:'כשמשהו נעשה למישהו או למשהו, צריך be + V3.',
 calque:'זה תרגום מילה במילה מעברית. באנגלית אומרים את זה אחרת.',forms:'הצורה הזו לא קיימת באנגלית: לפועל או למילה הזו יש צורה מיוחדת.',
 open:'משפט באנגלית צריך מי שעושה ופועל, גם כשבעברית אפשר בלי.',conn:'מילת הקישור לא מתאימה למה שבא אחריה.',makedo:'יש צירופים קבועים עם make ועם do, והם לא כמו בעברית.',
 caps:'באנגלית I, ימים, חודשים, שפות ומדינות כותבים באות גדולה.'};
/* The rule's own reason, which fits this mistake exactly, with the answer hidden: an example that holds the words of the
   fix (right after a colon, or of three words and more), and a form of the learner's own word that the fix makes
   (big → biggest, send → sent). Rule words (a / an, there are, have + V3) stay. When too little is left, the kind's rule. */
const ckTk=s=>(canon(s)[0]||'').split(' ').filter(Boolean);
function ckHint(x,said){const k=ckKind(x),SD=said?new Set(ckTk(said)):null,dflt=CKHINT[k]||'יש במילה המסומנת טעות שדוברי עברית עושים הרבה. נסה לשנות אותה.',w=String(x&&x.why||'');if(!w)return dflt;
 const FR=ckTk(x.from||''),to=ckTk(x.to||''),N=to.filter(a=>!FR.includes(a)),ph=' '+to.join(' ')+' ',own=a=>FR.some(f=>a!==f&&f.length>1&&a.length>=f.length&&a.slice(0,3)===f.slice(0,3));
 if(!N.length&&to.join(' ')===FR.join(' '))return w;
 let GAP='';if(said&&!N.length&&to.length<FR.length&&x.i>=0){const L=ckToks(said).map(t=>lc(t.w)),q=[L[x.i-1],...toks(x.to||''),L[x.i+(x.n||1)]].filter(Boolean);if(q.length>1)GAP=' '+q.join(' ')+' '}
 const re=/(?:(?:Yes|No|Well|Oh|OK|Sorry),\s+)?[A-Za-z0-9][A-Za-z0-9'’%\- ]*(?::\d+)?[A-Za-z0-9'’%]*(?:\s*\/\s*[A-Za-z][A-Za-z'’\- ]*[A-Za-z'’])*/g;let o='',last=0,m,hid=0;
 while((m=re.exec(w))){const s=m[0].trimEnd(),T=ckTk(s);if(!T.length||s.includes('/'))continue;
  const nw=T.filter(a=>N.includes(a)),has=nw.length>0||to.length>1&&(' '+T.join(' ')+' ').includes(ph),col=/:\s*$/.test(w.slice(0,m.index));
  /* an example later on is the answer when it is like the learner's sentence: two more of its words. When the fix only takes
     words away, an example with the words around the gap side by side (came for to help → came to) is the answer too */
  const like=SD?T.filter(a=>!nw.includes(a)&&SD.has(a)).length>=2:T.length>2,fixd=GAP&&(' '+toks(s).join(' ')+' ').includes(GAP.trimEnd());
  if(has&&(col||like||nw.some(own))||fixd){let e=m.index+s.length,c='\u0001';if(w[e]==='…')e++;if(/[?!.]/.test(w[e]||'')){c='\u0002';e++}o+=w.slice(last,m.index)+c;last=e;hid++}}
 o+=w.slice(last);if(!hid)return w;
 /* hidden examples right after a colon go with it (and an "או" between them); a hidden one later in a list goes with its comma */
 o=o.replace(/:\s*([\u0001\u0002](?:\s*,?\s*(?:או\s+)?[\u0001\u0002])*)(\s*,)?\s*(או\s+)?/g,(a,c,cm,ow,at,str)=>c.endsWith('\u0002')?'. '+(ow||''):ow?(/^[A-Za-z]/.test(str.slice(at+a.length))?': ':', '+ow):cm?(/^[A-Za-z' ]+…/.test(str.slice(at+a.length))?'\u0003':': '):' ')
  .replace(/\u0003[A-Za-z' ]+…\s*/g,'. ').replace(/^[\u0001\u0002]\s*,\s*/,'')
  .replace(/,\s*[\u0001\u0002]/g,a=>a.endsWith('\u0002')?'.':'').replace(/[\u0001\u0002]/g,'…').replace(/\(\s*(…\s*,?\s*)+\)/g,'')
  .replace(/([.?!])\s*…\.?(?=\s|$)/g,'$1').replace(/\s+([.,):?])/g,'$1').replace(/\.(\s*\.)+/g,'.').replace(/\s{2,}/g,' ').trim();
 return (o.match(/[\u0590-\u05FF]+/g)||[]).length<2||/…\s*,\s*…/.test(o)?dflt:o}
/* the kind of one mistake: the rule's kind, made sharper by what changed */
function ckKind(x){const f=String(x.from||'').toLowerCase(),t=String(x.to||'').toLowerCase(),c=x.c||'misc';
 if((/^(a|an|such a|such an) /.test(t)&&t.endsWith(f.replace(/^so /,'')))||/^(a|an|the)$/.test(f)&&(!t||/^(a|an|the)$/.test(t)))return 'art';
 if(c!=='misc'&&c!=='obj')return c;
 if(/^(until|of|in|on|at|from|to|with|for|since|during|before)$/.test(f)&&/^(by|in|on|at|for|to|with|ago|)$/.test(t)&&c==='misc')return 'prep';
 if(/^(do|does|did)$/.test(f)&&/^(are|is|were|was|am)$/.test(t)||/^(i|you|he|she|it|we|they) (should|can|must|will|was|is|are)$/.test(f)||/^(it|he|she) (was|is)$/.test(f)||/isn't it|don't you/.test(f+t))return 'q';
 if(/ly$/.test(t)&&t.startsWith(f.slice(0,3))||f==='good'&&t==='well')return 'adv';
 if(/^(to \w+|going|going to)$/.test(f)&&/(ing|^go)$/.test(t))return 'to';
 if(/been/.test(t)&&!/been/.test(f))return 'pass';
 return c==='obj'?'obj':'misc'}

/* every fix, to the end: a fix can show the next mistake (since three years → for → I've lived), so up to three rounds */
function ckFix(s){s=String(s||'').trim();for(let k=0;k<3;k++){const r=ckRun(s);if(!r.fixed||r.fixed===s)break;s=r.fixed}return s}
/* ---------- the learner's mistakes ---------- */
const ckdP=()=>{if(!P.ckd||typeof P.ckd!=='object')P.ckd={};const D=P.ckd;if(!D.k||typeof D.k!=='object')D.k={};if(!D.h||typeof D.h!=='object')D.h={};return D};
const CKSEEN=new Set();
/* r: a result of ckRun on the learner's own text. Counted once a day for the same text */
function ckLog(r){if(!r||!r.said||typeof P!=='object')return;const real=r.issues.filter(x=>!x.soft),sp=arr(r.spell);if(!real.length&&!sp.length)return;
 const d=today(),key=d+'|'+r.said;if(CKSEEN.has(key))return;CKSEEN.add(key);const D=ckdP();
 const ff=ckFix(r.said),add=(k,a,b)=>{const e=D.k[k]=D.k[k]||{n:0,fx:0,ex:[]};e.n++;e.d=d;e.ex=[{s:r.said,f:ff!==r.said?ff:'',a,b}].concat(arr(e.ex).filter(y=>y.s!==r.said)).slice(0,6)};
 real.forEach(x=>add(ckKind(x),x.from,x.to||''));sp.forEach(s=>add('spell',s.w,s.to));
 D.h[d]=(D.h[d]||0)+real.length+sp.length;const ks=Object.keys(D.h).sort();while(ks.length>40)delete D.h[ks.shift()];save()}
/* the kinds, the most frequent first */
function ckTop(){const D=ckdP();return Object.keys(D.k).filter(k=>CKK[k]&&D.k[k].n>0).sort((a,b)=>D.k[b].n-D.k[a].n||(D.k[b].d>D.k[a].d?1:-1))}
/* mistakes in the last 7 days, and in the 7 before */
function ckTrend(){const D=ckdP(),n=dayNum(today());let a=0,b=0;Object.keys(D.h).forEach(d=>{const k=n-dayNum(d);if(k<7)a+=D.h[d];else if(k<14)b+=D.h[d]});return [a,b]}

/* ---------- professional wording ---------- */
const CKVB={good:'excellent',bad:'poor',important:'essential',big:'huge',small:'tiny',happy:'delighted',tired:'exhausted',hard:'challenging',interesting:'fascinating',sure:'certain'};
const CKTONE=[
 [/^(Send|Give|Tell|Show|Call|Check|Fix|Update|Bring|Help|Email|Forward|Review|Explain|Write|Prepare|Book)\s+(.+?)[.!]*$/,(m,v,r)=>`Could you ${v.toLowerCase()} ${r}, please?`,'בקשה שמתחילה בפועל נשמעת באנגלית כמו פקודה, גם כשלא התכוונת. במייל מקצועי מבקשים: Could you …, please?'],
 [/^I need you to\s+(.+?)[.!]*$/i,(m,r)=>`Could you please ${r}?`,'I need you to נשמע כמו הוראה. Could you please מבקש את אותו דבר, בנימוס.'],
 [/\bI want\b/,"I'd like",'I want נשמע באנגלית ישיר מדי כשמבקשים משהו. I\'d like מנומס, ועדיין ברור.'],
 [/\bASAP\b/,'as soon as possible','ASAP נשמע לחוץ. במייל מקצועי כותבים as soon as possible, ועוד יותר טוב: תאריך (by Thursday).'],
 [/\b(gonna|wanna|gotta)\b/i,m=>({gonna:'going to',wanna:'want to',gotta:'have to'})[m.toLowerCase()],'צורה של דיבור. בכתיבה מקצועית כותבים את המילים המלאות.'],
 [/^Hey\b/,'Hi','Hey מתאים לחברים. במייל לעבודה פותחים ב־Hi או Hello.'],
 [/\byou must\b/i,'please make sure to','You must נשמע כמו פקודה. please make sure to מבקש את אותו דבר, ברכות.'],
 [/\byou(?:'re| are) wrong\b/i,'I see it a bit differently','You are wrong נשמע באנגלית תוקפני. I see it a bit differently אומר שאתה לא מסכים, בלי לפגוע.'],
 [/\bvery (good|bad|important|big|small|happy|tired|hard|interesting|sure)\b/i,(m,w)=>CKVB[w.toLowerCase()],'מילה חזקה אחת במקום very + מילה רגילה נשמעת עשירה ומקצועית יותר.'],
 [/^As I said\b/i,'As I mentioned','As I said יכול להישמע כמו ״כמו שכבר אמרתי לך״. As I mentioned רך יותר.'],
 [/\bthe late answer\b/i,'the late reply','על מייל עונים reply: Sorry for the late reply.']];
function ckTone(s){const out=[];CKTONE.forEach(([re,to,why])=>{const m=s.match(re);if(!m)return;const full=s.replace(re,to);if(full===s)return;const r=ckRun(full);if(r.issues.some(x=>!x.soft))return;out.push({from:m[0],to:typeof to==='string'?to:full.slice(m.index,m.index+full.length-s.length+m[0].length),full,why})});return out}

/* ---------- reading a text ---------- */
let CK=null;
function ckSplit(t){const L=xrSplit(t);return L.length?L:String(t||'').trim()?[String(t).trim().slice(0,600)]:[]}
function ckRead(t,o={}){const sents=ckSplit(t).slice(0,30);const R=sents.map(s=>{const r=ckRun(s,null,o);return {s,r,k:r.issues.some(x=>!x.soft)?[]:xrKinds(s),tone:ckTone(s)}});
 const real=R.reduce((a,x)=>a+x.r.issues.filter(i=>!i.soft).length,0),sp=R.reduce((a,x)=>a+x.r.spell.length,0),soft=R.reduce((a,x)=>a+x.r.issues.filter(i=>i.soft).length,0);
 return {R,real,sp,soft,score:Math.max(0,100-8*real-4*sp-soft)}}
/* one fix: the sentence with one issue (or one spelling) changed */
function ckApply(s,x){const T=ckToks(s),parts=[];for(let i=0;i<T.length;i++){if(i===x.i){const n=x.n||1,last=T[i+n-1]||T[i];if(x.to)parts.push(T[i].a+x.to+last.b);else if(last.b&&parts.length)parts[parts.length-1]+=last.b;i+=n-1}else parts.push(T[i].a+T[i].w+T[i].b)}
 return parts.join(' ').replace(/\s+([.,!?;:])/g,'$1').replace(/^\s*([a-z])/,(m,c)=>m.replace(c,c.toUpperCase()))}
const ckLabel=s=>s>=90?'מצוין':s>=75?'טוב':s>=50?'כמעט':'צריך תיקונים';
/* the sentence with its marks: buttons around the words of every issue and every spelling */
function ckMarked(x,si){const T=ckToks(x.s),M=[];x.r.issues.forEach((it,k)=>M.push({i:it.i,n:it.n||1,cls:it.soft?'soft':'real',k:'i'+k}));arr(x.r.spi).forEach((i,k)=>M.push({i,n:1,cls:'sp',k:'s'+k}));
 let h='';for(let i=0;i<T.length;i++){const m=M.find(z=>z.i===i);if(m){const w=T.slice(i,i+m.n).map((t,j)=>(j?t.a:'')+t.w+(j<m.n-1?t.b:'')).join(' ');const on=CK&&CK.pick===si+':'+m.k;
   h+=`${esc(T[i].a)}<button class="ckm ${m.cls}${on?' on':''}" data-act="ckpick" data-k="${si}:${m.k}">${esc(w)}</button>${esc(T[i+m.n-1].b)} `;i+=m.n-1}else h+=esc(T[i].a+T[i].w+T[i].b)+' '}
 return h.trim()}
function ckCardHTML(si,k){const x=CK.res.R[si];if(!x)return '';const isS=k[0]==='s',j=+k.slice(1);
 if(isS){const s=x.r.spell[j];if(!s)return '';return `<div class="ckcard sp"><div class="ckp"><bdi dir="ltr" class="ckf">${esc(s.w)}</bdi><span aria-hidden="true">←</span><bdi dir="ltr" class="ckt">${esc(s.to)}</bdi></div><p>את המילה הזו אני לא מכיר. אולי התכוונת ל־<bdi dir="ltr">${esc(s.to)}</bdi>? אם אתה בטוח במילה (שם, מונח מקצועי), הכול בסדר.</p><div class="grid2"><button class="btn" data-act="ckfix" data-k="${si}:${k}">להחליף</button><button class="btn2" data-act="ckpick" data-k="">להשאיר</button></div></div>`}
 const it=x.r.issues[j];if(!it)return '';const K=CKK[ckKind(it)]||CKK.misc;
 return `<div class="ckcard ${it.soft?'soft':'real'}"><span class="cht nowd">${esc(K[0])}</span><div class="ckp"><bdi dir="ltr" class="ckf">${esc(it.from)}</bdi><span aria-hidden="true">←</span><bdi dir="ltr" class="ckt">${it.to?esc(it.to):'<s>מוחקים</s>'}</bdi></div><p>${it.soft?'<b>טיפ: </b>':''}${fmt(it.why)}</p>${K[2]&&TM[K[2]]?`<a class="chlink" href="#tool-${K[2]}">לשיעור: ${fmt(TM[K[2]].name)}</a>`:''}
 <div class="grid2"><button class="btn" data-act="ckfix" data-k="${si}:${k}">להחליף</button><button class="btn2" data-act="ckpick" data-k="">${it.soft?'להשאיר':'לסגור'}</button></div></div>`}

/* ---------- a workout for one kind of mistake ---------- */
const CKX={s3:['s3','has','dont','does'],bev:['amv','isv'],state:['state'],past:['pastgo'],dodid:['didv2'],modal:['canto'],q:['nodo','does'],art:['an'],adj:['more'],prep:['since','home'],obj:['listen','depend','waitfor','agreew','marry','discuss','helpme','told'],to:['wantto'],agr:['ppl','was'],if:['ifwill'],perf:['ppps','ppy']};
function ckDrillItems(k,n=8){const D=ckdP(),out=[],seen=new Set();
 /* the learner's own sentences of this kind, when the checker still finds the mistake and fixes it to the same sentence */
 arr((D.k[k]||{}).ex).forEach(e=>{if(out.length>=4||seen.has(e.s)||!e.f||k==='spell')return;const r=ckRun(e.s);if(!r.issues.some(x=>!x.soft&&ckKind(x)===k)||!r.fixed)return;seen.add(e.s);out.push({bad:e.s,good:ckFix(e.s),own:1,why:(r.issues.find(x=>!x.soft&&ckKind(x)===k)||{}).why||''})});
 /* then sentences with this mistake put in: own sentences, the path so far, and then the rest of the course */
 const ids=CKX[k];if(ids){const ex=t=>t.examples.map(e=>e.e).filter(e=>typeof e==='string'&&!/[{}]/.test(e)&&words(e).length<=14),near=T.filter(t=>flReach(t.id)||passed(t.id));
  const src=shuffle(MINE.filter(m=>m&&m.en).map(m=>m.en)).concat(shuffle(near.flatMap(ex)),shuffle(T.filter(t=>!near.includes(t)).flatMap(ex)));
  for(const s of src){if(out.length>=n)break;if(seen.has(s))continue;const b=ckBreak(s,ids);if(!b)continue;seen.add(s);out.push({bad:b.bad,good:s,why:b.why,spot:xrSpot(b.bad,s)})}}
 return out.slice(0,n)}
/* one mistake of these kinds put into a sentence, kept when the checker fixes it back to the sentence */
function ckBreak(s,ids){const want=XRN(s);for(const [id,f] of XRRULES){if(!ids.includes(id))continue;const b=f(s);if(!b||b===s)continue;const r=ckRun(b),real=r.issues.filter(x=>!x.soft);
  if(real.length&&r.fixed&&XRN(r.fixed)===want&&!ckRun(s).issues.some(x=>!x.soft))return {id,bad:b,why:real[0].why}}return null}
const ckCan=k=>!!CKX[k]||arr((ckdP().k[k]||{}).ex).length>0;
/* The answer is the right sentence, or another fix of the same mistake: a sentence the checker finds no mistake in, that keeps
   every word of the right one but those the fix puts in (I watched for I saw), and that puts in words of its own where the fix
   does. Taking the wrong word out (He to the gym) or another word with it (He goes to gym) is no fix. */
function ckOk(v,it){const end=s=>String(s).trim().replace(/[.!?\s]+$/,'');if(XRN(it.good)===XRN(it.bad))return end(v)===end(it.good);if(XRN(v)===XRN(it.good))return true;
 const r=ckRun(v);if(r.issues.some(x=>!x.soft)||r.spell.length||XRN(v)===XRN(it.bad))return false;
 const B=ckTk(it.bad),G=ckTk(it.good),V=ckTk(v),bg=lcs(B,G),gv=lcs(G,V),need=G.filter((a,i)=>!bg.ub[i]);
 if(G.some((a,i)=>{if(gv.ua[i])return false;const k=need.indexOf(a);if(k<0)return true;need.splice(k,1);return false}))return false;
 return V.length-lcs(B,V).len>=G.length-bg.len&&gv.len/Math.max(G.length,V.length)>=.7}
const auNearW=(a,b)=>{const A=words(a).map(lc),B=words(b).map(lc);return A.length?lcs(A,B).len/Math.max(A.length,B.length):0};

/* ---------- the screen ---------- */
const CKSAMPLES=["Yesterday I go to the beach with my wife and we was very happy.","I live in Gedera since three years and I very like it.","Hey, send me the report ASAP. I want to check it before the meeting.","She don't know how to use the new app, so I explained her the main steps."];
function ckGo(t,o={}){const v=String(t||'').trim();if(!v)return false;const res=ckRead(v,{speech:!!CK&&CK.voice});CK=Object.assign(CK||{},{txt:v,res,pick:null,stage:'res',voice:false});if(!o.sample)res.R.forEach(x=>ckLog(x.r));
 P.stat.ck=(P.stat.ck||0)+1;save();return true}
function vCheck(){if(!CK)CK={stage:'in',txt:'',pro:false};const X=CK;
 if(X.stage==='drill'){const D=X.drill,it=D.L[D.i],done=it.a!=null;
  return `<section class="play1 ckdr">${shead(100*D.i/D.L.length,'ckdna')}<p class="kicker">${esc((CKK[D.k]||CKK.misc)[0])}</p><h2>${it.own?'משפט שלך מהעבר. תקן אותו:':'תקן את המשפט:'}</h2>
  <div class="ckbad ltr">${esc(it.bad)}</div>${it.hint&&!done&&it.spot?`<p class="small mut">הטעות במילה: <bdi dir="ltr"><b>${esc(it.bad.split(/\s+/)[it.spot[0]]||'')}</b></bdi></p>`:''}
  <div class="row" style="align-items:flex-start;flex-wrap:nowrap"><textarea id="ckA" rows="2" dir="ltr" spellcheck="false" aria-label="המשפט המתוקן" data-mrep="1"${done?' disabled':''}>${esc(it.a!=null?it.a:it.bad)}</textarea>${HAS_SR&&!done?micBtn('ckA'):''}</div><div id="err" class="small" style="color:var(--red)"></div>
  ${done?`<div class="fb ${it.ok?'ok':'no'}"><b>${it.ok?'תיקנת!':'כמעט. ככה זה נכון:'}</b><div class="row" style="margin-top:8px">${playBtn(it.good)}<div class="ltr" style="flex:1;font-weight:700;color:var(--teal)">${esc(it.good)}</div></div><p>${fmt(it.why)}</p></div>${acts(`<button class="btn wide" data-act="ckdnext">${D.i+1<D.L.length?'הבא':'סיום'}</button>`)}`
  :acts(`<button class="btn wide" data-act="ckdcheck">בדוק</button>${it.spot&&!it.hint?'<button class="ghost wide" data-act="ckdhint">איפה הטעות?</button>':''}`)}</section>`}
 if(X.stage==='dna'){const D=ckdP(),K=ckTop(),[a,b]=ckTrend(),mx=Math.max(1,...K.map(k=>D.k[k].n));
  return `<section class="band ckpg"><div class="kicker"><button class="linkb" data-act="ckback">הבודק</button></div><h1>הטעויות שלך</h1>${hostHTML(K.length?'כל טעות שהבודק מצא במשפטים שלך, בכל מקום באפליקציה, נספרת כאן לפי הסוג שלה. מה שחוזר הכי הרבה הוא מה ששווה לאמן.':'עוד לא מצאתי טעויות במשפטים שלך. כל משפט שתכתוב או תגיד באפליקציה ייבדק, והטעויות יופיעו כאן לפי סוג.',{mood:K.length?'happy':'star'})}
  ${K.length?`<div class="card ckt"><div><b>${a}</b><span>טעויות ב־7 הימים האחרונים</span></div><div><b>${b}</b><span>ב־7 הימים שלפני</span></div>${b?`<p class="small mut">${a<b?'פחות טעויות מאשר בשבוע שעבר. רואים את ההתקדמות!':a>b?'יותר טעויות מאשר בשבוע שעבר: כנראה כתבת ודיברת יותר. שווה לאמן את הסוג הראשון ברשימה.':'כמו בשבוע שעבר.'}</p>`:''}</div>
  ${K.map(k=>{const e=D.k[k],x=arr(e.ex)[0];return `<div class="card ckk"><div class="row" style="justify-content:space-between;align-items:baseline"><b>${esc(CKK[k][0])}</b><span class="mut small">${e.n} ${e.n===1?'פעם':'פעמים'}${e.fx?` · תיקנת ${e.fx}`:''}</span></div><div class="bar"><i style="width:${Math.round(100*e.n/mx)}%;background:var(--coral)"></i></div>
   ${x?`<div class="ckex">${x.a?`<div class="ckp"><bdi dir="ltr" class="ckf">${esc(x.a)}</bdi><span aria-hidden="true">←</span><bdi dir="ltr" class="ckt">${x.b?esc(x.b):'<s>מוחקים</s>'}</bdi></div>`:''}<div class="ltr mut"><s>${esc(x.s)}</s></div>${x.f?`<div class="ltr" style="color:var(--teal);font-weight:700">${esc(x.f)}</div>`:''}</div>`:''}${ckCan(k)?`<button class="btn2" data-act="ckdrill" data-k="${k}">לאמן את הטעות הזו</button>`:''}</div>`}).join('')}`:''}
  <button class="btn2 wide" data-act="ckback">לבודק</button></section>`}
 const R=X.res;
 const inp=`<textarea id="ckT" rows="5" dir="ltr" placeholder="Write, paste or say English here" aria-label="טקסט באנגלית" spellcheck="false">${esc(X.txt||'')}</textarea>`;
 const top=`<div class="kicker"><a href="#practice">תרגול</a></div><h1>הבודק</h1>`;
 if(X.stage==='res'&&R){const [si,k]=String(X.pick||'').split(':'),card=X.pick?ckCardHTML(+si,k):'',clean=!R.real&&!R.sp,K=ckTop();
  return `<section class="band ckpg">${top}<div class="card cks"><div class="ckscore ${R.score>=90?'a':R.score>=75?'b':R.score>=50?'c':'d'}"><b>${R.score}</b><small>${ckLabel(R.score)}</small></div><div class="cksum"><span><b>${R.real}</b>${R.real===1?'טעות':'טעויות'}</span><span><b>${R.sp}</b>כתיב</span><span><b>${R.soft}</b>טיפים</span></div></div>
  ${clean?`<p class="ckok">לא מצאתי טעויות שאני מכיר.${R.soft?' יש טיפ אחד או יותר בטקסט.':''}</p>`:`<p class="small mut">לחץ על מילה מסומנת כדי לראות מה לתקן ולמה.</p>`}
  ${!X.pro&&R.R.some(x=>x.tone.length)?`<p class="cknote">יש בטקסט ${R.R.reduce((a,x)=>a+x.tone.length,0)} הצעות לניסוח מקצועי יותר. אפשר להפעיל ״ניסוח מקצועי״ למטה.</p>`:''}
  <div class="ckout">${R.R.map((x,i)=>`<div class="ckline"><p class="ltr ckl">${ckMarked(x,i)}</p>${X.pick&&+si===i?card:''}${x.k.length?`<div class="xrrow">${x.k.map(kk=>`<span class="cht nowd ok"><bdi>${esc(xrName(kk))}</bdi></span>`).join('')}</div>`:''}
   ${X.pro&&x.tone.length?x.tone.map((tn,j)=>`<div class="cktone"><span class="cht nowd">ניסוח מקצועי</span><div class="ckp"><bdi dir="ltr" class="ckf">${esc(tn.from)}</bdi><span aria-hidden="true">←</span><bdi dir="ltr" class="ckt">${esc(tn.to)}</bdi></div><p class="small">${esc(tn.why)}</p><button class="btn2" data-act="cktone" data-k="${i}:${j}">להחליף</button></div>`).join(''):''}</div>`).join('')}</div>
  <div class="grid2">${R.real+R.sp?'<button class="btn" data-act="ckall">לתקן הכול</button>':`<button class="btn" data-act="cknew">טקסט חדש</button>`}<button class="btn2" data-act="ckedit">לערוך</button></div>
  <button class="chsw ckpro" data-act="ckpro" aria-pressed="${!!X.pro}"><i aria-hidden="true"></i><span><b>ניסוח מקצועי</b><small class="mut">למייל ולעבודה: בקשות מנומסות ומילים חזקות</small></span></button>
  ${clean?`<div class="row ckplay">${playBtn(R.R.map(x=>x.s).join(' '))}<span class="mut small">להקשיב, ולהגיד בקול אחרי</span></div>`:''}
  ${K.length?`<button class="card gpsin1 ckdnab" data-act="ckdna"><span class="gico">${uIcon('target')}</span><span><b>הטעויות שלך</b><span class="small mut">הכי הרבה: ${esc(CKK[K[0]][0])}. אפשר לאמן אותה.</span></span><span class="lgo">${uIcon('go')}</span></button>`:''}</section>`}
 const K=ckTop();
 return `<section class="band ckpg">${top}${hostHTML('כתוב, הדבק או אמור כל משפט באנגלית: הודעה, מייל, משפט שאתה רוצה להגיד. אסמן כל טעות במקום, אסביר למה, ואראה איך לתקן. בלי אינטרנט.',{mood:'happy'})}
 ${inp}${HAS_SR?`<div class="row" style="margin-top:6px">${micBtn('ckT')}<span class="small mut">או להגיד בקול</span></div>`:''}<div id="err" class="small" style="color:var(--red)"></div>
 <button class="btn wide" data-act="ckgo" style="margin-top:10px">לבדוק</button>
 <h2 class="ph">או נסה משפט עם טעויות</h2><div class="cksam">${CKSAMPLES.map((s,i)=>`<button class="card xrold" data-act="cksample" data-i="${i}"><span class="ltr">${esc(s)}</span></button>`).join('')}</div>
 <button class="card gpsin1 ckdnab" data-act="ckdna"><span class="gico">${uIcon('target')}</span><span><b>הטעויות שלך</b><span class="small mut">${K.length?'הכי הרבה: '+esc(CKK[K[0]][0])+'. אפשר לאמן אותה.':'כל טעות שהבודק מוצא באפליקציה נספרת כאן לפי סוג.'}</span></span><span class="lgo">${uIcon('go')}</span></button></section>`}
function ckAct(a,el){if(!CK)CK={stage:'in',txt:'',pro:false};const X=CK;
 const reread=()=>{const t=X.res.R.map(x=>x.s).join(' ');X.res=ckRead(t);X.txt=t;X.pick=null};
 switch(a){
 case 'ckgo':{const f=$('#ckT'),v=f?f.value:'';X.voice=!!MICUSED;MICUSED=false;if(!ckGo(v)){const e=$('#err');if(e)e.textContent='כתוב משפט באנגלית קודם.';return}break}
 case 'cksample':X.voice=false;ckGo(CKSAMPLES[+el.dataset.i],{sample:1});break;
 case 'ckpick':X.pick=el.dataset.k||null;break;
 case 'ckfix':{const [si,k]=el.dataset.k.split(':'),x=X.res.R[+si];if(!x)return;const isS=k[0]==='s',j=+k.slice(1);
  const s=isS?ckApply(x.s,{i:x.r.spi[j],n:1,to:x.r.spell[j].to}):ckApply(x.s,x.r.issues[j]);X.res.R[+si].s=s;reread();sfx('ok');break}
 case 'cktone':{const [si,j]=el.dataset.k.split(':'),x=X.res.R[+si];const tn=x&&x.tone[+j];if(!tn)return;x.s=tn.full;reread();sfx('ok');break}
 case 'ckall':X.res.R.forEach(x=>{x.s=ckFix(x.s)});reread();sfx('ok');break;
 case 'ckedit':X.stage='in';break;
 case 'cknew':CK={stage:'in',txt:'',pro:X.pro};break;
 case 'ckpro':X.pro=!X.pro;break;
 case 'ckdna':X.stage='dna';break;
 case 'ckback':X.stage=X.res?'res':'in';break;
 case 'ckdrill':{const k=el.dataset.k,L=ckDrillItems(k);if(!L.length){toast('אין כרגע משפטים לאמן את הטעות הזו.');return}X.drill={k,L:L.map(x=>Object.assign(x,{a:null,ok:false})),i:0,x0:P.xp};X.stage='drill';if(cur!=='check'){location.hash='#check';return}break}
 case 'ckdhint':X.drill.L[X.drill.i].hint=1;break;
 case 'ckdcheck':{const D=X.drill,it=D.L[D.i],f=$('#ckA'),v=(f&&f.value||'').trim();if(!v){const e=$('#err');if(e)e.textContent='כתוב את המשפט המתוקן.';return}
  it.a=v;it.ok=ckOk(v,it);if(it.ok){addXP(5);sfx('ok');const e=ckdP().k[D.k];if(e)e.fx=(e.fx||0)+1;save()}else sfx('no');break}
 case 'ckdnext':{const D=X.drill;if(D.i+1<D.L.length){D.i++;break}const ok=D.L.filter(x=>x.ok).length;markDay();gameAct('check');X.stage='dna';
  wrapUp({h:'אימנת טעות!',sub:(CKK[D.k]||CKK.misc)[0],n:[[ok,'תיקונים נכונים'],[D.L.length,'משפטים']],tix:3+ok,x0:D.x0,mood:ok===D.L.length?'star':'joy',again:['עוד אימון','data-act="ckdrill" data-k="'+D.k+'"']});location.hash='#end';return}}
 render();if(/^(ckgo|cksample|ckall|cknew|ckdna|ckback|ckdrill|ckdnext)$/.test(a))window.scrollTo(0,0)}

/* ---------- the checker inside the path ----------
   1. A wrong answer that has a typical mistake gets one more try before the answer is shown: the learner's sentence with
      the mistake marked and the reason, and "fix it and check again" (not in tests). Fixed on the second try = fixed alone.
   2. "Fix the mistake" (fixit): a sentence of the tool with the typical Hebrew-speaker mistake of that structure, which the
      learner fixes. In the lesson "להבחין" of every tool, in the warm-up (the learner's own mistakes that keep coming back)
      and in the coach's round. Its key is stable (fixit:tool:example, or fixit:own:the sentence), so it can come back. */
const TCK={ps:['s3','bev'],psn:['s3','neg'],be1:['agr','bev'],beq:['q','agr'],doq:['q','s3'],whq:['q'],hv:['s3'],thr:['agr'],pst:['past','dodid'],pstq:['dodid'],past:['perf','past'],
 pc:['nobe','state'],pcs:['state'],psc:['agr'],whn:['agr'],gt:['nobe'],wil:['modal','if'],can:['modal'],canr:['modal'],must:['modal'],shd:['modal'],mby:['modal'],
 vto:['to'],ving:['to'],wantto:['to'],letmake:['to'],cmp:['adj'],sup:['adj'],art:['art'],the:['art'],ever:['perf'],dur:['perf','prep'],just:['perf'],yet:['perf'],
 if1:['if'],if2:['if'],tim:['prep'],plc:['prep'],obj:['obj'],usd:['to'],sos:['adj'],qty:['agr']};
const CKTEST=/^(indep|check|gate|story)$/;
function ckSelf(it,v,fn){if(!it||it._ck2||!S||CKTEST.test(S.mode))return false;const r=ckRun(v,TM[it.t]?it.t:null,{speech:!!MICUSED});if(!r.issues.some(x=>!x.soft))return false;
 it._ck2=v;it._ck2r=r;it._ckfn=fn;ckLog(r);const fb=$('#fb');if(fb)fb.innerHTML=`<div class="ckself"><h3>רגע לפני התשובה: יש כאן טעות שדוברי עברית עושים</h3>${ckHTML(r,{note:false,mini:1,self:1})}<p><b>תקן במשפט שלך, ובדוק שוב.</b></p><button class="ghost small" data-act="ckgive">תראה לי את התשובה</button></div>`;
 sfx('tap');const b=document.querySelector(`#view [data-act=${fn}]`);if(b)b.textContent='בדוק שוב';const f=$('#sp');if(f){f.dataset.mrep='1';try{f.focus()}catch(e){}}return true}
/* fixed on the second try counts as not known yet: it comes back later in the round, or in the reviews */
const selfAgain=it=>`<p class="mut small" style="margin:0 0 6px">המשפט יחזור ${S&&S.items.slice(S.i+1).some(x=>x.key===it.key)?'עוד מעט':'בחזרות'}, כדי שתגיד אותו נכון כבר בפעם הראשונה.</p>`;
/* the second try was right: the kinds of the first mistake count as fixed */
function ckSelfOk(it){if(!it||!it._ck2r)return;const D=ckdP();it._ck2r.issues.filter(x=>!x.soft).forEach(x=>{const e=D.k[ckKind(x)];if(e)e.fx=(e.fx||0)+1});save()}
function fxMk(p,key){
 if(p[1]==='own'){let bad='';try{bad=decodeURIComponent(p.slice(2).join(':'))}catch(e){return null}if(!bad)return null;const r=ckRun(bad),x=r.issues.find(y=>!y.soft);if(!x)return null;const k=ckKind(x),tl=(CKK[k]||[])[2];
  const good=ckEnd(r);if(XRN(good)===XRN(bad))return null;return {type:'fixit',key,t:TM[tl]?tl:'other',src:{e:good,h:''},bad,good,why:x.why,kind:k,own:1,spot:xrSpot(bad,good)}}
 const id=p[1],i=+p[2],e=TM[id]&&TM[id].examples[i];if(!e||typeof e.e!=='string'||e.x)return null;const s=e.e.replace(/[{}]/g,'').replace(/\s+/g,' ').trim();if(words(s).length>16)return null;
 const ids=arr(TCK[id]).flatMap(k=>CKX[k]||[]);if(!ids.length)return null;const b=ckBreak(s,ids);if(!b)return null;const x=ckRun(b.bad).issues.find(y=>!y.soft);
 return {type:'fixit',key,t:id,src:{e:s,h:e.h||''},bad:b.bad,good:s,why:b.why,kind:x?ckKind(x):'misc',spot:xrSpot(b.bad,s)}}
/* the keys of a tool's sentences that can carry its typical mistake */
function fxKeys(id,n,skip){if(!TCK[id])return [];const t=TM[id],o=[];for(const i of shuffle(t.examples.map((e,i)=>i))){if(o.length>=n)break;if(skip&&skip.has(i))continue;const k='fixit:'+id+':'+i;if(mk(k))o.push(k)}return o}
/* for the warm-up: the learner's own sentences, of the kinds that came back in the last two weeks */
function fxWarm(n=2){const D=ckdP(),now=dayNum(today()),o=[];ckTop().filter(k=>k!=='spell'&&D.k[k].d&&now-dayNum(D.k[k].d)<=14).forEach(k=>{arr(D.k[k].ex).forEach(e=>{if(o.length>=n||!e.s)return;const key='fixit:own:'+encodeURIComponent(e.s);if(!o.includes(key)&&!RECENT.includes(key)&&mk(key))o.push(key)})});return o.slice(0,n)}
function fxHTML(it){const K=CKK[it.kind]||CKK.misc;it._done=false;
 return `${it.src.h?`<div class="q">${esc(it.src.h)}</div>`:''}<p class="fxk"><span class="cht nowd">${it.own?'משפט שלך מהעבר · ':''}${esc(K[0])}</span></p><div class="ckbad ltr">${esc(it.bad)}</div><div id="fxh" class="small"></div>
 <div class="row" style="align-items:flex-start;flex-wrap:nowrap;margin-top:10px"><textarea id="fxA" rows="2" dir="ltr" autocomplete="off" spellcheck="false" aria-label="המשפט המתוקן" data-mrep="1" data-g="${esc(it.good)}">${esc(it.bad)}</textarea>${micBtn('fxA')}</div>
 <div id="err" class="small" style="color:var(--red)"></div><div id="fb"></div>${acts('<button class="btn wide" data-act="fxcheck">בדוק</button>'+(it.spot&&it.spot.length?'<button class="ghost wide" data-act="fxhint">איפה הטעות?</button>':''))}`}
function fxCheck(){const it=S&&S.items[S.i];if(!it||it._done)return;const f=$('#fxA'),v=(f&&f.value||'').trim();if(!v){$('#err').textContent='כתוב את המשפט המתוקן.';return}$('#err').textContent='';
 const ok=ckOk(v,it);it._done=true;f.disabled=true;if(MICUSED)markSpoken(it);finish(it,ok);if(ok){const e=ckdP().k[it.kind];if(e){e.fx=(e.fx||0)+1;save()}}
 putSheet(sheet(ok,{t:ok?'תיקנת!':XRN(v)===XRN(it.bad)?'המשפט נשאר עם הטעות. ככה זה נכון:':'כמעט. ככה זה נכון:',en:it.good,pre:ok||XRN(v)===XRN(it.bad)?'':`<p class="mut small" style="margin:0 0 6px">כתבת: <bdi dir="ltr">${esc(v)}</bdi></p>`,full:`<p>${fmt(it.why)}</p>${bdHTML(it.good)}`}),it.good)}
function fxHint(){const it=S&&S.items[S.i];if(!it)return;const W=it.bad.split(/\s+/),h=$('#fxh');if(h)h.innerHTML=`הטעות ${it.spot.length>1?'באזור':'במילה'}: <bdi dir="ltr"><b>${esc(it.spot.map(i=>W[i]).filter(Boolean).join(' '))}</b></bdi>`}
