const U=window.UNIT,T=window.TOOLS,V3=window.V3,TR=window.TRAPS,CH=window.CHOOSE,ME=window.MEANING,SC=window.SCENE,GL=window.GLOSS;
const TM={};T.forEach(t=>TM[t.id]=t);
const $=s=>document.querySelector(s);
const view=$('#view');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LAT=/[A-Za-z][A-Za-z0-9'’\-+=\/,.?!… ]*[A-Za-z0-9'’?!…]|[A-Za-z]/g;
function fmt(t){t=String(t??'');let out='',last=0;t.replace(LAT,(m,off)=>{out+=esc(t.slice(last,off))+'<bdi class="en" dir="ltr">'+esc(m)+'</bdi>';last=off+m.length;return m});return out+esc(t.slice(last))}
const SV='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
const IC={home:SV+'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',map:SV+'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/></svg>',book:SV+'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',target:SV+'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>',chat:SV+'<path d="M4 5h16v11H9l-5 4z"/></svg>',chart:SV+'<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/></svg>',vol:SV+'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9a4 4 0 0 1 0 6"/></svg>',mic:SV+'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};


/* ---------- days, streak, deck ---------- */
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayNum=s=>{const [y,m,d]=String(s).split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
function markDay(){const t=today();if(!P.days.includes(t)){P.days.push(t);P.days=P.days.slice(-200)}}
function streak(){const set=new Set(P.days.concat(P.frozen||[]).map(dayNum));let n=dayNum(today());if(!set.has(n))n--;let c=0;while(set.has(n)){c++;n--}return c}
const INT=[0,1,3,7,16,35];
function deckUpdate(key,ok){if(!key)return;const d=P.deck[key],now=dayNum(today());
 if(!ok)P.deck[key]={b:0,d:now+1,u:Date.now(),w:((d&&d.w)||0)+1};
 else if(d){const b=Math.min((d.b||0)+1,5);P.deck[key]={b,d:now+INT[b],u:Date.now(),w:d.w||0}}}
const dueKeys=()=>{const now=dayNum(today());return Object.keys(P.deck).filter(k=>P.deck[k].d<=now)};
const accuracy=()=>{const r=P.recent.slice(-20);return r.length<5?0.75:r.reduce((a,b)=>a+b,0)/r.length};
const accPct=()=>P.answers?Math.round(100*P.correct/P.answers)+'%':'—';
function rec(it,ok,o={}){const sb=starSnap();P.answers++;if(ok)P.correct++;P.recent.push(ok?1:0);if(P.recent.length>30)P.recent.shift();markDay();
 const tt=P.tools[it.t];
 if(ok&&tt){if(o.speed)tt.fast=(tt.fast||0)+1;else if(it.type==='tiles')tt.build++;else if(it.type==='speak')tt.say++;else tt.rec++}
 if(!ok){P.err[it.t]=(P.err[it.t]||0)+1;P.err['type_'+it.type]=(P.err['type_'+it.type]||0)+1}
 it._prev=P.deck[it.key]?JSON.parse(JSON.stringify(P.deck[it.key])):null;
 deckUpdate(it.key,ok);gameAnswer(it,ok,sb);save()}
function stars(id){const t=P.tools[id];if(!t)return 0;if(id==='v3')return (t.rec>=20?1:0)+(t.fast>=15?1:0);return (t.rec>=6?1:0)+(t.build>=6?1:0)+(t.say>=6?1:0)+(t.fast>=8?1:0)+(t.indep?1:0)}
function starsHTML(id){const n=id==='v3'?2:5,s=stars(id);return `<span class="stars" role="img" aria-label="${s} מתוך ${n} כוכבים">${'<i>★</i>'.repeat(s)}${'☆'.repeat(n-s)}</span>`}
const totalStars=()=>T.reduce((a,t)=>a+stars(t.id),0);


/* ---------- language helpers ---------- */
const CON={"i'm":["i am"],"you're":["you are"],"we're":["we are"],"they're":["they are"],"i've":["i have"],"you've":["you have"],"we've":["we have"],"they've":["they have"],"i'll":["i will"],"you'll":["you will"],"he'll":["he will"],"she'll":["she will"],"we'll":["we will"],"they'll":["they will"],"i'd":["i would","i had"],"you'd":["you would","you had"],"he'd":["he would","he had"],"she'd":["she would","she had"],"haven't":["have not"],"hasn't":["has not"],"hadn't":["had not"],"didn't":["did not"],"don't":["do not"],"doesn't":["does not"],"isn't":["is not"],"aren't":["are not"],"wasn't":["was not"],"weren't":["were not"],"won't":["will not"],"can't":["can not"],"cannot":["can not"],"couldn't":["could not"],"wouldn't":["would not"],"shouldn't":["should not"],"let's":["let us"],"he's":["he is","he has"],"she's":["she is","she has"],"it's":["it is","it has"],"that's":["that is","that has"],"there's":["there is","there has"],"what's":["what is","what has"],"who's":["who is","who has"],"where's":["where is"],"how's":["how is"]};
const NUM={"1":"one","2":"two","3":"three","4":"four","5":"five","6":"six","7":"seven","8":"eight","9":"nine","10":"ten","11":"eleven","12":"twelve","20":"twenty","30":"thirty","50":"fifty"};
const toks=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z0-9' ]+/g,' ').split(/\s+/).filter(Boolean).map(w=>NUM[w]||w);
function canon(s){let outs=[[]];const tk=toks(s);for(let i=0;i<tk.length;i++){const w=tk[i];let ex=CON[w]||[w];if(ex.length===2&&/'s$/.test(w)){const nx=tk[i+1]||'';if(nx==='been'||nx==='never'||nx==='ever'||nx==='already'||(typeof PP!=='undefined'&&PP[nx])||/ed$/.test(nx))ex=[ex[1],ex[0]]}const nx=[];for(const o of outs)for(const e of ex)nx.push(o.concat(e.split(' ')));outs=nx.slice(0,32)}return outs.map(a=>a.join(' '))}
function same(a,b){const A=new Set(canon(a));return canon(b).some(x=>A.has(x))}
function lcs(a,b){const m=a.length,n=b.length,d=Array.from({length:m+1},()=>new Array(n+1).fill(0));for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);const ua=new Array(m).fill(false),ub=new Array(n).fill(false);let i=0,j=0;while(i<m&&j<n){if(a[i]===b[j]){ua[i]=ub[j]=true;i++;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++}return {len:d[0][0],ua,ub}}
function diffHTML(user,accList,raw){let best=null;const cv=x=>raw?[words(x).join(' ').toLowerCase()]:canon(x);const uc=cv(user);for(const a of accList)for(const ac of cv(a))for(const u of uc){const A=u.split(' '),B=ac.split(' '),r=lcs(A,B);if(!best||r.len-Math.abs(A.length-B.length)*0.1>best.score)best={A,B,r,score:r.len-Math.abs(A.length-B.length)*0.1}}
 if(!best)return '';const cap=w=>w;
 return `<p class="mut small" style="margin-top:8px">מה כתבת (באדום: מילים שלא צריכות להיות או שבמקום הלא נכון):</p><div class="ltr" style="font-size:17px">${best.A.map((w,i)=>best.r.ua[i]?esc(cap(w)):`<span class="wrong">${esc(w)}</span>`).join(' ')}</div>
 <p class="mut small" style="margin-top:8px">הגרסה הנכונה (בקו תחתון: מה שהיה חסר אצלך):</p><div class="ltr" style="font-size:17px">${best.B.map((w,i)=>best.r.ub[i]?esc(w):`<span class="miss">${esc(w)}</span>`).join(' ')}</div>`}
const words=s=>String(s).replace(/[.,!?]/g,'').split(/\s+/).filter(Boolean);
const PP={},PS={};V3.verbs.forEach(v=>{PP[v.pp]=v.b;v.p.split(' / ').forEach(x=>{PS[x]=v.b})});
const AUXC={"i've":"I have","you've":"you have","we've":"we have","they've":"they have"};
const SKIP=new Set(['never','ever','already','just','not','only','always','really','you','he','she','it','we','they','i','anyone','your','my','the','kids','boss','his','her']);
const ADJ=new Set(['tired','married','interested','bored','excited','worried','scared','surprised','confused','stressed','used','supposed','based','related','stuck']);
const isV3=w=>w==='been'||PP[w]!==undefined||(/ed$/.test(w)&&w.length>3&&!ADJ.has(w));
function bd(s){const raw=words(s),L=raw.map(w=>w.toLowerCase().replace(/’/g,"'"));const out=[],seen=new Set();let perf=false;
 const add=(k,t)=>{const kk=k.toLowerCase();if(!seen.has(kk)){seen.add(kk);out.push([k,t])}};
 const ahead=i=>{for(let j=i+1;j<Math.min(L.length,i+5);j++){if(isV3(L[j]))return true;if(!SKIP.has(L[j]))return false}return false};
 const sinceBefore=i=>L[i-1]==='since';
 for(let i=0;i<L.length;i++){const w=L[i],W=raw[i];
  if(AUXC[w]){add(W,'קיצור של '+AUXC[w]+'. קרון have: מסתכלים על הזמן עד עכשיו, בלי רגע מסוים.');perf=true;continue}
  if(/^(he|she|it|that|there|what|who)'s$/.test(w)){const base=W.replace(/['’]s$/i,'');if(ahead(i)){add(W,'קיצור של '+base+' has. קרון have (עם he, she, it משתמשים ב־has).');perf=true}else add(W,'קיצור של '+base+' is.');continue}
  if((w==='have'||w==='has')&&ahead(i)){const q=i===0||['long','what','when','where','who','how','why'].includes(L[i-1]);add(W,q?'הקרון הראשון קפץ לפני מי שעושה, וכך נוצרת שאלה. have אומר ״עד עכשיו״.':'קרון have: מחבר את העבר להווה.');perf=true;continue}
  if(w==="haven't"||w==="hasn't"){add(W,'קיצור של '+(w==="haven't"?'have':'has')+' not. בשלילה not נכנס מיד אחרי קרון have.');perf=true;continue}
  if(w==='never'){add(W,'אף פעם. כבר שלילית, ולכן בלי not. נכנסת בין have לבין הצורה השלישית.');continue}
  if(w==='ever'){add(W,'אי פעם, מתישהו. באה בשאלות על ניסיון, לפני הצורה השלישית.');continue}
  if(w==='already'){add(W,'כבר: משהו שקרה לפני עכשיו.');continue}
  if(w==='been'&&perf){const nx=L[i+1]||'';if(nx==='to')add('been to','הצורה השלישית של be. been to פירושו ״ביקרת שם וחזרת״.');else if(/ing$/.test(nx)&&nx.length>4){add(W,'הצורה השלישית של be. אחרי have חייבת לבוא צורה שלישית.');add(raw[i+1],'הסיומת ing אומרת שהפעולה עדיין בתהליך ונמשכת עד עכשיו.');i++}else if(ADJ.has(nx)){add(W,'הצורה השלישית של be. אחרי have חייבת לבוא צורה שלישית.');add(raw[i+1],'תואר שמתאר מצב. מצב לא בא עם ing, ולכן been ואחריו המצב.');i++}else add(W,'הצורה השלישית של be. אחרי have חייבת לבוא צורה שלישית.');perf=false;continue}
  if(perf&&isV3(w)){add(W,(PP[w]?'הצורה השלישית של '+PP[w]+'.':'הצורה השלישית של פועל רגיל (מוסיפים ed).')+' אחרי have תמיד באה הצורה השלישית.'+(w==='gone'?' gone to פירושו שנסע ועדיין שם.':'')+(w==='had'?' had היא הצורה השלישית של have, ולכן have had.':''));perf=false;continue}
  if(w==='did'||w==="didn't"){add(W,w==='did'?'עבר פשוט בשאלה. אחריו הפועל חוזר לצורת הבסיס.':'קיצור של did not. שלילה בעבר פשוט. אחריו הפועל בצורת בסיס.');continue}
  if(w==='was'||w==='were'){add(W,'be בעבר פשוט (הייתי, היה, היו).');continue}
  if(!perf&&PS[w]&&!['read','put','cut','let','hit'].includes(w)&&!['to','did',"didn't",'will','can'].includes(L[i-1]||'')){add(W,'הצורה השנייה של '+PS[w]+'. עבר פשוט: אירוע מסוים שקרה ונגמר.');continue}
  if(!perf&&/ed$/.test(w)&&w.length>4&&!PS[w]&&!ADJ.has(w)&&!['need','feed','speed'].includes(w)&&i>0&&!['to','the','a','so','very','really','felt','feel','am','is','are','was','were','get','got'].includes(L[i-1])){add(W,'עבר פשוט (הצורה השנייה) של פועל רגיל: מוסיפים ed.');continue}
  if(w==='for'){const nx=L.slice(i+1,i+4).join(' ');if(L[i+1]!=='the'&&/\b(years?|hours?|minutes?|days?|weeks?|months?|ages|while|time|decades?)\b/.test(nx))add('for','משך: כמה זמן זה נמשך.');continue}
  if(w==='since'){add('since','נקודת ההתחלה (״מאז״). המשך מגיע עד עכשיו, ולכן have.');continue}
  if(w==='ago'){add('ago','״לפני״, נמדד מעכשיו. בא אחרי משך הזמן, ותמיד עם עבר פשוט.');continue}
  if(w==='how'&&L[i+1]==='long'){add('How long','כמה זמן (משך). בתשובה באים for או since.');i++;continue}
  if(w==='when'){add(W,i===0?'שאלה על נקודה בזמן, ולכן תמיד עבר פשוט.':'״כאשר״. מסמן זמן מוגדר בעבר, ולכן עבר פשוט.');continue}
  if(w==='yesterday'){add(W,sinceBefore(i)?'נקודת ההתחלה של since.':'זמן מוגדר שנגמר, ולכן עבר פשוט.');continue}
  if(w==='last'&&/^(week|year|month|summer|winter|night|weekend|saturday|sunday|friday|time)$/.test(L[i+1]||'')){const k='last '+raw[i+1];add(k,sinceBefore(i)?'נקודת ההתחלה של since: מאז ועד עכשיו.':'זמן מוגדר שנגמר, ולכן עבר פשוט.');i++;continue}
  if(w==='in'&&/^(19|20)\d\d$/.test(L[i+1]||'')){add('in '+raw[i+1],'שנה מוגדרת בעבר, ולכן עבר פשוט.');i++;continue}
  if(w==='once'||w==='twice'||w==='times'){add(w==='times'?'… times':W,'כמה פעמים בחיים. המילים האלה באות בסוף המשפט.');continue}
  if(w==='today'||(w==='this'&&/^(week|year|month|morning)$/.test(L[i+1]||''))){const k=w==='today'?'today':'this '+raw[i+1];add(k,'תקופה שעוד לא נגמרה, ולכן אפשר have.');if(w==='this')i++;continue}
  if(w==='first'&&L[i+1]==='time'){add('the first time','סופרים פעמים עד עכשיו, ולכן אחריו have.');continue}
  if(w==='abroad'){add(W,'חו״ל. באה בלי to.');continue}
  if(w==='before'&&i===L.length-1){add(W,'בסוף המשפט: ״בעבר״, כבר קרה לפני עכשיו.');continue}
  if(w==='yet'){add(W,'עדיין, עוד (בשאלה ובשלילה).');continue}
 }
 return out}
function bdHTML(s){const b=bd(s);if(!b.length)return '';return `<ul class="bd" aria-label="פירוק המשפט">${b.map(([k,t])=>`<li><b dir="ltr">${esc(k)}</b> · ${fmt(t)}</li>`).join('')}</ul>`}
const HINT={ever:["ניסיון בחיים, בלי זמן מוגדר? have + הצורה השלישית","שאלה: Have you ever + הצורה השלישית?","אף פעם: I've never + הצורה השלישית, בלי not"],past:["יש זמן מוגדר בעבר (yesterday, last week, in 2019, ago) או שאלה עם When? עבר פשוט, כלומר הצורה השנייה","שאלה או שלילה בעבר פשוט: did + צורת בסיס","אין זמן, ומדובר על מתישהו עד היום? have + הצורה השלישית"],dur:["התחיל בעבר ועדיין נמשך? have been + ing","פועל מצב (know, have, be, want)? have + הצורה השלישית, בלי ing","משך זמן: for. נקודת התחלה: since","״לפני״ מעכשיו: ago, עם עבר פשוט"],other:["חשוב קודם על המשמעות: מתי זה קרה? זה עדיין נמשך? זו שאלה או שלילה? ואז בחר את הקרונות."]};
const hintHTML=t=>`<ul class="bd" aria-label="איך לבחור מבנה">${(HINT[t]||HINT.other).map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>`;
const DOUBLE=new Set(['stop','swim','run','begin','win','get','sit','put','cut','shop','plan']);
const ing=b=>b==='be'?'being':DOUBLE.has(b)?b+b.slice(-1)+'ing':/[^e]e$/.test(b)?b.slice(0,-1)+'ing':b+'ing';
function v3opts(v){const p0=v.p.split(' / ')[0];const c=[v.pp,p0,v.b,ing(v.b),v.b+'ed'];const o=[];for(const x of c)if(!o.includes(x))o.push(x);return o.slice(0,3)}
function tileToks(s){return words(s)}
function distract(t,tk){const L=tk.map(w=>w.toLowerCase());const ds=[];
 if(t==='ever'){for(const w of L){if(PP[w]&&w!=='been'){const v=V3.verbs.find(x=>x.pp===w);const p=v&&v.p.split(' / ')[0];if(p&&p!==w){ds.push(p);break}}if(w==='been'){ds.push('was');break}}if(!ds.length)ds.push('did')}
 else if(t==='past'){for(const w of L){if(PS[w]){const v=V3.verbs.find(x=>x.p.split(' / ').includes(w));if(v&&v.pp!==w){ds.push(v.pp);break}}}if(!ds.length)ds.push('have')}
 else if(t==='dur'){if(L.includes('for'))ds.push('since');else if(L.includes('since'))ds.push('for');else if(L.includes('ago'))ds.push('before');else ds.push('did')}
 else ds.push('did');
 return ds.filter(d=>!L.includes(d.toLowerCase()))}

