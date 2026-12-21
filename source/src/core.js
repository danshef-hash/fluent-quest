/* Units: every unit file pushes itself to window.UNITS, in world order. TM = tool by id, TU = the unit of a tool.
   The unit marked legacy (u3, the first one built) keeps card keys without a unit id; every later unit uses type:unit:index. */
const UNITS=window.UNITS.slice().sort((a,b)=>a.world-b.world||a.order-b.order);
const UM={},TM={},TU={};UNITS.forEach(u=>{UM[u.id]=u;u.tools.forEach(t=>{TM[t.id]=t;TU[t.id]=u.id})});
const T=UNITS.reduce((a,u)=>a.concat(u.tools),[]);
const V3=window.V3,GL=Object.assign({},window.GLOSS_W1||{},window.GLOSS||{},window.GLOSS_MORE||{}),MIS=window.MISSIONS||{};
const LEGACY=(UNITS.find(u=>u.legacy)||{}).id;
const CTX=Object.assign({},...UNITS.map(u=>u.ctx||{}));
const unitOf=id=>UM[TU[id]]||null;
const worldOf=n=>(window.WORLDS||[]).find(w=>w.n===n)||{n,t:'',lv:''};
const $=s=>document.querySelector(s);
const view=$('#view');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LAT=/[A-Za-z][A-Za-zÀ-ÖØ-öø-ÿ0-9'’\-+=\/,.?!… ]*[A-Za-zÀ-ÖØ-öø-ÿ0-9'’?!…]|[A-Za-z]/g;
/* Hebrew text with English inside: every English run becomes a left-to-right island. A run of a few English sentences
   stays one island (a list of examples reads best that way), but it is cut where a period really closes a Hebrew
   sentence: the next word starts small ("התשובה: went. yesterday הוא…"), the run starts right after a Hebrew word or
   its first sentence is one word ("ולכן Is. Does לא בא…", "התשובה: are. The kids…"), or the run goes straight on into
   Hebrew ("She's. She are שגוי…"). As one island, the words would show up next to the wrong Hebrew sentence. A period
   goes outside the island (the end of the Hebrew sentence); ? ! and … stay inside. A comma that ends a Hebrew clause
   carries U+200F in the content. */
const enI=m=>'<bdi class="en'+(m.length<=27?' nb':'')+'" dir="ltr">'+esc(m)+'</bdi>';/* a short English phrase stays whole on one line */
/* a structure formula: every part is its own piece, so Hebrew and English parts keep their order; a line like "מי: I, you" reads right to left */
function formulaHTML(s){const lb=s.match(/^([֐-׿ ()]+: )(.*)$/);
 if(lb)return `<div class="formula heb">${HEB.test(lb[2])?fmt(s):esc(lb[1])+'<bdi dir="ltr" class="en">'+lb[2].split(' / ').map(x=>'<span class="pb">'+esc(x)+'</span>').join(' / ')+'</bdi>'}</div>`;
 const NM={V3:'הצורה השלישית',V2:'הפועל בעבר','verb-ing':'פועל עם ing','verb\u2011ing':'פועל עם ing'};const he=x=>HEB.test(x),one=x=>{x=x.replace(/^(V3|V2|verb[-\u2011]ing)(?=$|[ ?])/,m=>NM[m]);const m=x.match(/^(.*?)([?!]*)$/);return `<bdi dir="${he(m[1])?'rtl':'ltr'}" class="fp">${he(m[1])?fmt(m[1]):esc(m[1])}</bdi>${m[2]?`<bdi dir="ltr">${m[2]}</bdi>`:''}`};
 const line=x=>x.split(' + ').map(p=>(he(p)||/^V[23],/.test(p))&&!/\([^)]*,/.test(p)&&p.includes(', ')?p.split(', ').map(one).join('<bdi dir="ltr">,</bdi> '):one(p)).join(' <span class="fo">+</span> ');
 if(/ · /.test(s)&&!he(s)&&!/ \+ /.test(s))return `<div class="formula">${s.split(' · ').map(x=>`<bdi dir="ltr" class="fp">${esc(x)}</bdi>`).join(' ')}</div>`;
 return `<div class="formula">${s.split(/\s*→\s*/).map(line).join(' <span class="fo">→</span> ')}</div>`}
/* "go ← went": the two sides stay together, each in its own direction. If the line is too short for both, "← went" moves
   down as one piece. A list with · is cut at the bullets, so a side can hold a comma ("get ← obtain, receive"). A quoted
   left side ("״I'm busy.״ ← She said she was busy.") keeps its quotes and its period. A period after a single word closes
   the Hebrew sentence, so it stays outside. */
const PAIRRX=/(״[^״]+״|[A-Za-z][A-Za-z'’ /]*(?: \([a-z ]+\))?[?!]?) ← ([A-Za-z][A-Za-z'’]*(?:(?: \/)? [A-Za-z'’]+)*)([?.!]?)/g;
const PAIRSEG=/^((?:.*[֐-׿][^A-Za-z]*: )?)([A-Za-z][^֐-׿←״]*) ← ([A-Za-z][^֐-׿←]*?)([?.!]?)$/;
const pairHTML=(a,b,p,pre='',post='')=>{const q=a.match(/^״(.*)״$/),sen=q||/^[A-Z].* /.test(b)||p&&p!=='.';
 return `<span class="pr">${pre}<span class="pb">${q?'״'+(HEB.test(q[1])?fmt(q[1]):enI(q[1]))+'״':enI(a)}</span> <span class="pb">← ${enI(b+(sen?p:''))}${post}</span></span>${sen?'':esc(p)}`};
function pairs(t){const sg=t.split(' · ');
 if(sg.length>1)return sg.map(x=>{const m=x.match(PAIRSEG);return m?fmt(m[1])+pairHTML(m[2],m[3],m[4]):x.includes(' ← ')?pairs(x):fmt(x)}).join(' · ');
 let o='',l=0;t.replace(PAIRRX,(m,a,b,p,off)=>{const z=off+m.length,br=t[off-1]==='('&&t[z]===')';/* brackets around a pair stay attached to it */
  o+=fmt(t.slice(l,br?off-1:off))+pairHTML(a,b,p,br?'(':'',br?')':'');l=br?z+1:z;return m});
 return l?o+fmt(t.slice(l)):null}
/* a paragraph of an explanation. Two or more examples in a row, each with its Hebrew in brackets ("I'm tired (אני עייף). It's big (זה גדול)."),
   become a list with a line for each one, because a run of mixed Hebrew and English is hard to follow. One example stays inside the text. */
const EXRX=/(?<![A-Za-z0-9'’־])([A-Za-z0-9…][^֐-׿()·←]*?) \(((?:[֐-׿״][^()]*))\)( ·|[.,;]?)(?: +|$)/g;
function exRuns(p){const ms=[...p.matchAll(EXRX)],out=[];let run=[];
 for(const m of ms){const pr=run[run.length-1];if(pr&&pr.index+pr[0].length===m.index)run.push(m);else{if(run.length>1)out.push(run);run=[m]}}
 if(run.length>1)out.push(run);/* words that flow on into the sentence ("milk (חלב), tea (תה) ו־coffee…") stay in it */
 return out.filter(r=>{const z=r[r.length-1];return z[3]===','?!/^[A-Za-z]/.test(p.slice(z.index+z[0].length)):z[3]||z.index+z[0].length>=p.length})}
function paraHTML(p){const rs=exRuns(p);if(!rs.length)return `<p>${fmt(p)}</p>`;let o='',l=0;
 for(const r of rs){let st=r[0].index,e0=r[0][1];const c=/[֐-׿]/.test(p.slice(Math.max(l,st-4),st))?e0.indexOf(': '):-1;if(c>=0){st+=c+2;e0=e0.slice(c+2)}
  const lead=p.slice(l,st).trim();if(lead)o+=`<p>${fmt(lead)}</p>`;
  o+='<ul class="exl">'+r.map((m,i)=>`<li>${enI(i?m[1]:e0)} <span>${fmt(m[2])}</span></li>`).join('')+'</ul>';
  const z=r[r.length-1];l=z.index+z[0].length}
 const rest=p.slice(l).trim();return o+(rest?`<p>${fmt(rest)}</p>`:'')}
const ABBR=/(?:^|[\s(])(?:Mr|Mrs|Ms|Dr|St|vs|etc|e\.g|i\.e|a\.m|p\.m)$/i;
const SOLO=/^(?:Yes|No|Sure|OK|Okay|Well|Oh|Hi|Hello|Hey|Thanks|Sorry|Right|Great|Really|Wow|Please|Exactly|Absolutely|Maybe|Fine|Perfect|Seriously|Congratulations)$/;
const HEB=/[\u0590-\u05FF]/;
function enSplit(m,pre,post){const re=/([.?!…]+) +(?=[A-Za-z])/g,bs=[];let x;
 while((x=re.exec(m)))if(!ABBR.test(m.slice(0,x.index)))bs.push([x.index,x[0],x[1]]);
 if(!bs.length)return enI(m);
 const heB=/[\u0590-\u05FF]\s*$/.test(pre),heA=/^\s*[\u0590-\u05FF]/.test(post);
 let out='',a=0;bs.forEach((b,i)=>{const nx=m[b[0]+b[1].length],w=m.slice(0,b[0]);
  const cut=/[a-z]/.test(nx)||(i===0&&(heB||(!/ /.test(w)&&!SOLO.test(w))))||(i===bs.length-1&&heA);if(!cut)return;
  const left=m.slice(a,b[0]);out+=/^\.+$/.test(b[2])?enI(left)+esc(b[1]):enI(left+b[2])+' ';a=b[0]+b[1].length});
 return out+enI(m.slice(a))}
function fmt(t){t=String(t??'');if(t.includes(' ← ')){const p=pairs(t);if(p)return p}const he=HEB.test(t);let out='',last=0;t.replace(LAT,(m,off)=>{out+=esc(t.slice(last,off))+(he?enSplit(m,t.slice(Math.max(0,off-3),off),t.slice(off+m.length,off+m.length+3)):enI(m));last=off+m.length;return m});return out+esc(t.slice(last))}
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
function rec(it,ok,o={}){const sb=starSnap(),l0=TM[it.t]?flLv(it.t):0;P.answers++;if(ok)P.correct++;P.recent.push(ok?1:0);if(P.recent.length>30)P.recent.shift();markDay();
 const tt=P.tools[it.t];
 if(ok&&tt){if(o.quick)tt.fast=(tt.fast||0)+1;if(o.speed)tt.fast=(tt.fast||0)+1;else if(it.type==='tiles'||it.type==='htiles'||it.type==='wag'||it.type==='fixit')tt.build++;else if(['speak','trans','say','chain','flow'].includes(it.type))tt.say++;else tt.rec++}
 rtNote(it,ok);if(!ok){P.err[it.t]=(P.err[it.t]||0)+1;P.err['type_'+it.type]=(P.err['type_'+it.type]||0)+1}
 it._prev=P.deck[it.key]?JSON.parse(JSON.stringify(P.deck[it.key])):null;
 deckUpdate(it.key,ok);if(TM[it.t])flWatch(it.t,l0);gameAnswer(it,ok,sb);save()}
function stars(id){const t=P.tools[id];if(!t)return 0;if(id==='v3')return (t.rec>=20?1:0)+(t.fast>=15?1:0);return (t.rec>=6?1:0)+(t.build>=6?1:0)+(t.say>=6?1:0)+(t.fast>=8?1:0)+(t.indep?1:0)}
/* The unit on the home screen: the one the learner opened last, or the first built unit of the world the placement chose. */
/* the unit on the home screen: the one opened last, if it is open; otherwise the first one that is not passed yet */
function curUnit(){if(P.cu&&UM[P.cu]&&unitOpen(UM[P.cu]))return UM[P.cu];return frontier()}
const nextUnit=u=>UNITS[UNITS.indexOf(u)+1]||null;
/* Practice draws on the current unit, plus every unit the learner has already started (interleaving keeps them alive). */
const started=u=>u.tools.some(t=>{const x=P.tools[t.id]||{};return x.rec||x.build||x.say||x.fast||x.indep||P.read[t.id]&&unitOpen(u)});
function activeTools(){const c=curUnit(),w={};
 UNITS.forEach(u=>{const on=u!==c&&started(u);u.tools.forEach(t=>{const s=stars(t.id);
  if(u===c)w[t.id]=Math.max(2,(6-s)*3);else if(on)w[t.id]=Math.max(1,6-s)})});
 return w}
/* Weak spots, for the weak-spot practice. First: the tools with the most mistakes relative to the correct answers
   (a tool with 3 mistakes out of 5 answers is weaker than one with 10 mistakes out of 120). Then, when there are
   not enough mistakes yet: the parts of the sentence the placement test found weak, mapped to the tools that teach
   them, only in worlds the learner has reached. Last: the tools with the fewest stars in the units in play. */
const PLACE_TOOLS={be:['be1','beq'],train:['ps','pst','pc','pcs','gt','wil','ever','past','dur','just','yet'],q:['beq','psn','doq','whq','pstq','repq'],frame:['svo','adjn'],starter:['thr'],noun:['art','the','qty','mm'],modal:['can','canr','must','shd','mh','mgh'],pattern:['wantto','letmake'],connect:['rel','conn'],prag:['canr','pol','sft','polite']};
function weakTools(n=3){const c=curUnit(),act=activeTools(),out=[],why={};
 const okAns=id=>{const t=P.tools[id]||{};return (t.rec||0)+(t.build||0)+(t.say||0)+(t.fast||0)};
 const reach=id=>{const u=unitOf(id);return !!u&&(act[id]||u.world<=c.world)};
 Object.keys(TM).filter(id=>reach(id)&&(P.err[id]||0)>0).map(id=>{const e=P.err[id];return [id,e*(e+1)/(e+okAns(id)+4)]}).sort((a,b)=>b[1]-a[1]).slice(0,n).forEach(([id])=>{out.push(id);why[id]='err'});
 const pa=P.place&&P.place.parts;
 if(out.length<n&&pa){const parts=Object.keys(pa).filter(p=>pa[p][0]<pa[p][1]&&PLACE_TOOLS[p]).sort((a,b)=>pa[a][0]/pa[a][1]-pa[b][0]/pa[b][1]);
  const lists=parts.map(p=>PLACE_TOOLS[p].filter(id=>TM[id]&&reach(id)&&!out.includes(id)).sort((a,b)=>stars(a)-stars(b)||unitOf(a).world-unitOf(b).world));
  for(let r=0;out.length<n&&r<12;r++)lists.forEach(l=>{const id=l.find(x=>!out.includes(x));if(id&&out.length<n){out.push(id);why[id]='place'}})}
 if(out.length<n)Object.keys(act).filter(id=>TM[id]&&!out.includes(id)).sort((a,b)=>stars(a)-stars(b)||act[b]-act[a]).slice(0,n-out.length).forEach(id=>{out.push(id);why[id]='stars'});
 return {ids:out,why,src:out.length?why[out[0]]:'stars'}}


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
/* common irregular verbs that the forms drill does not list */
[['get','got','gotten'],['pay','paid','paid'],['grow','grew','grown'],['hold','held','held'],['keep','kept','kept'],['sell','sold','sold'],['sit','sat','sat'],['stand','stood','stood'],['steal','stole','stolen'],['throw','threw','thrown'],['understand','understood','understood'],['wake','woke','woken'],['set','set','set'],['shut','shut','shut'],['show','showed','shown'],['draw','drew','drawn'],['hide','hid','hidden'],['fight','fought','fought'],['lead','led','led'],['feed','fed','fed'],['lend','lent','lent'],['mean','meant','meant'],['rise','rose','risen'],['blow','blew','blown'],['shake','shook','shaken'],['forgive','forgave','forgiven'],['deal','dealt','dealt']].forEach(([b,p,pp])=>{if(!PS[p])PS[p]=b;if(!PP[pp])PP[pp]=b});
['hurt','cut','put','hit','cost','quit','spread','got'].forEach(x=>{if(!PP[x])PP[x]=x==='got'?'get':x});
const AUXC={"i've":"I have","you've":"you have","we've":"we have","they've":"they have"};
const SKIP=new Set(['never','ever','already','just','not','only','always','really','you','he','she','it','we','they','i','anyone','your','my','the','kids','boss','his','her']);
const ADJ=new Set(['thrilled','amazed','shocked','stunned','pleased','delighted','disappointed','satisfied','concerned','convinced','tired','married','interested','bored','excited','worried','scared','surprised','confused','stressed','used','supposed','based','related','stuck']);
const NOTED=new Set(['speed','need','feed','seed','deed','bleed','breed','greed','weed','succeed','exceed','proceed','indeed','hundred','sacred','naked','wicked','shed','bed','red','sled','embed']);
const isV3=w=>w==='been'||PP[w]!==undefined||(/ed$/.test(w)&&w.length>3&&!ADJ.has(w)&&!NOTED.has(w));
const BEC={"i'm":"I am","you're":"you are","we're":"we are","they're":"they are"};
/* modal wagons: one form for every subject, then the base verb without to */
const MODALS={shall:'הצעה: Shall I…? Shall we…? (ש…?)',can:'יכול: מה שמישהו יודע לעשות, או מה שאפשר ומותר',"can't":'לא יכול, או ״אסור״ (הקיצור של cannot)',cannot:'לא יכול, או ״אסור״',could:'״יכולתי״ (העבר של can), או דרך מנומסת לבקש: ״תוכל…?״',"couldn't":'״לא יכולתי״, ״לא הצלחתי״ (העבר של can\'t)',should:'כדאי: עצה, ולא חובה',"shouldn't":'לא כדאי: עצה לא לעשות משהו',must:'חייב, או ״בטח״ כשמסיקים מסקנה (You must be tired)',"mustn't":'אסור (״לא חייב״ הוא don\'t have to)',will:'עתיד: החלטה של הרגע, הבטחה או תחזית',"won't":'הקיצור של will not: ״לא״ על העתיד',would:'״הייתי…״ או ״היה…״ כשמדמיינים, או דרך מנומסת להציע ולבקש',"wouldn't":'״לא הייתי…״ או ״לא היה…״, בדמיון',might:'אולי, יכול להיות',may:'אולי, או רשות רשמית'};
const MODC={"i'll":'I will',"you'll":'you will',"he'll":'he will',"she'll":'she will',"we'll":'we will',"they'll":'they will',"it'll":'it will',"that'll":'that will',"i'd":'I would',"you'd":'you would',"he'd":'he would',"she'd":'she would',"we'd":'we would',"they'd":'they would'};
const STATEV={know:'לדעת, להכיר',need:'להיות צריך',want:'לרצות',understand:'להבין',believe:'להאמין',remember:'לזכור',belong:'להיות שייך',seem:'להיראות כאילו',prefer:'להעדיף',mean:'להתכוון, פירושו',taste:'יש לו טעם',own:'להיות בעלים'};
const QW=new Set(['where','what','when','why','how','who','which']);
const NOTING=new Set(['thing','something','nothing','anything','everything','morning','evening','building','during','king','ring','spring','string','interesting','boring','amazing','exciting','ceiling','meeting','wedding','beginning','sing','bring','swing','wing','thing','ping','ding','sibling','darling','feeling']);
const BEW=/^(am|is|are|was|were|isn't|aren't|wasn't|weren't|i'm|you're|we're|they're|he's|she's|it's|that's|there's|who's|what's|where's)$/;
/* Ready-made chunks of every tool, for the breakdown: a sentence that uses one is told which one. */
let CHUNKX=null;
function chunkIndex(){if(CHUNKX)return CHUNKX;const nz=x=>String(x).toLowerCase().replace(/[’]/g,"'").replace(/[^a-z' …]+/g,' ').replace(/\s+/g,' ').trim();CHUNKX=[];
 T.forEach(t=>(t.chunks||[]).forEach(c=>{const segs=String(c.e).split(/…|\.\.\./).map(nz).filter(Boolean);const n=segs.join(' ').split(' ').length;if(n>=2&&!/\//.test(c.e))CHUNKX.push({segs,e:c.e,h:c.h})}));
 return CHUNKX}
const FREQ={always:'תמיד',usually:'בדרך כלל',often:'לעתים קרובות',sometimes:'לפעמים'};
/* comparisons: short adjectives and their -er / -est forms, so the breakdown can name them */
const CADJ='big small cheap fast slow old young tall short hot cold easy hard busy nice high low loud quiet close far early late healthy calm light heavy happy long warm large new strong safe clean quick smart funny kind thin bright dark rich poor great near deep wide cool fresh sad wet fat good bad'.split(' ');
const CIRR={good:['better','best'],bad:['worse','worst'],far:['farther','farthest']},CDBL=new Set(['big','hot','thin','sad','wet','fat']);
const CMPR={},SUPR={};CADJ.forEach(b=>{let c,u;if(CIRR[b]){[c,u]=CIRR[b]}else if(CDBL.has(b)){c=b+b.slice(-1)+'er';u=b+b.slice(-1)+'est'}else if(/[^aeiou]y$/.test(b)){c=b.slice(0,-1)+'ier';u=b.slice(0,-1)+'iest'}else if(/e$/.test(b)){c=b+'r';u=b+'st'}else{c=b+'er';u=b+'est'}CMPR[c]=b;SUPR[u]=b});
CMPR.further='far';SUPR.furthest='far';
const cmpHow=(b,f)=>CIRR[b]?'זו מילה חריגה: '+b+', '+CIRR[b][0]+', '+CIRR[b][1]+'.':CDBL.has(b)?'מילה קצרה ('+b+'), ולכן '+f+', ומכפילים את '+b.slice(-1)+'.':/[^aeiou]y$/.test(b)?'מילה שנגמרת ב־y ('+b+'): ה־y הופך ל־i, ואז '+f+'.':'מילה קצרה ('+b+'), ולכן '+f+'.';
const LONGADJ=/(ive|ful|ous|able|ible|ant|ent|ing|ed|al|ic|ar|ary|ish|less)$/;
const SOMEW={something:'משהו',someone:'מישהו',somebody:'מישהו',somewhere:'איפשהו, למקום כלשהו',anything:'״משהו״ בשאלה, ״כלום״ בשלילה',anyone:'״מישהו״ בשאלה, ״אף אחד״ בשלילה',anybody:'״מישהו״ בשאלה, ״אף אחד״ בשלילה',anywhere:'״איפשהו״ בשאלה, ״בשום מקום״ בשלילה, ״בכל מקום״ במשפט חיובי',nothing:'שום דבר, כלום',nobody:'אף אחד',nowhere:'לשום מקום'};
const POSS=new Set(['my','your','his','her','our','their','its']);
/* World 5: phrasal verbs, collocations and idioms for the breakdown */
const PV_IRR={put:'put puts putting',come:'come comes came coming',run:'run runs ran running',go:'go goes went going gone',bring:'bring brings brought bringing',find:'find finds found finding',think:'think thinks thought thinking',hang:'hang hangs hung hanging',cut:'cut cuts cutting',catch:'catch catches caught catching',break:'break breaks broke broken breaking',deal:'deal deals dealt dealing',give:'give gives gave given giving',set:'set sets setting',carry:'carry carries carried carrying'};
const pvForms=b=>new Set((PV_IRR[b]||(b+' '+b+'s '+b+(b.endsWith('e')?'d':'ed')+' '+(b.endsWith('e')?b.slice(0,-1):b)+'ing')).split(' '));
const PV=[['put','off','לדחות',1],['figure','out','להבין, לפתור',1],['come','up with','להמציא, להעלות (רעיון)',0],['run','out of','להיגמר ל… (נגמר לנו)',0],['look','into','לבדוק, לחקור',0],['call','off','לבטל',1],['set','up','להקים, לסדר',1],['go','over','לעבור על, לבדוק שוב',0],['bring','up','להעלות (נושא)',1],['sort','out','לסדר, לפתור',1],['find','out','לגלות, לברר',1],['turn','down','לסרב (להצעה), או להנמיך',1],['carry','on','להמשיך',0],['put','up with','לסבול, להשלים עם',0],['pick','up','לאסוף (מישהו), או לקלוט',1],['think','over','לחשוב על זה היטב',1],['fill','in','למלא (טופס)',1],['hang','on','רגע, לחכות',0],['run','into','להיתקל ב…',0],['cut','down on','להפחית',0],['cut','back on','לקצץ ב…',0],['catch','up','להתעדכן, להשלים',0],['break','down','להתקלקל',0],['hand','in','להגיש (עבודה)',1],['deal','with','לטפל ב…, להתמודד עם',0],['look','after','לשמור על',0],['add','up','להסתדר (מספרים), להיות הגיוני',0],['give','up','לוותר',1],['go','down','לרדת (מחיר, מספר), או ליפול (שרת)',0]].map(([b,p,h,sep])=>({f:pvForms(b),b,p:p.split(' '),h,sep}));
const COLV={make:'make makes made making',do:'do does did doing done',take:'take takes took taken taking',pay:'pay pays paid paying',meet:'meet meets met meeting',reach:'reach reaches reached',raise:'raise raises raised',set:'set sets',face:'face faces faced facing',keep:'keep keeps kept',draw:'draw draws drew drawn',place:'place places placed',run:'run runs ran',catch:'catch catches caught'};
const COLN={make:'decision decisions mistake mistakes progress effort money friends plan suggestion',do:'research business favor favour homework best',take:'risk risks break photo',pay:'attention visit',meet:'deadline deadlines',reach:'agreement',raise:'question issue',set:'goal goals',face:'challenge challenges',keep:'promise promises',draw:'conclusion',place:'order',run:'business',catch:'cold'};
const COLF={};Object.keys(COLV).forEach(v=>COLV[v].split(' ').forEach(f=>{(COLF[f]=COLF[f]||[]).push(v)}));
const ADJN={heavy:'traffic rain',strong:'coffee wind',tough:'decision',high:'price prices',close:'friend friends',closest:'friend friends',big:'mistake'};
const ADVA={highly:'likely recommended qualified',deeply:'sorry concerned grateful',fully:'aware',completely:'different',bitterly:'disappointed',strongly:'recommend believe',greatly:'appreciated'};
const IDM=[['on the same page','מסונכרנים, מבינים אותו דבר'],['the ball is in your court','הכדור אצלך: תורך להחליט או לפעול'],['back to square one','חזרה לנקודת ההתחלה'],['a piece of cake','קל מאוד'],['call|called|calling it a day','לסיים להיום'],['up in the air','עוד לא הוחלט, באוויר'],['in a nutshell','בקיצור, בשורה אחת'],['a long shot','סיכוי קלוש'],['under the weather','קצת חולה, לא מרגיש טוב'],['get|getting|got the hang of','להתרגל, לתפוס איך עושים'],['break|breaking|broke the ice','לשבור את הקרח'],['in the loop','מעודכן, בתמונה (keep me in the loop = תעדכן אותי)'],['touch base','לדבר בקצרה, ליצור קשר'],['ballpark figure','הערכה גסה'],['beat|beating around the bush','לדבר מסביב, לא להגיע לעניין'],['outside the box','מחוץ לקופסה, בצורה מקורית'],['hit the ground running','להתחיל במלוא המרץ, מהיום הראשון'],['the elephant in the room','הנושא שכולם נמנעים ממנו'],['cut|cutting corners','לעגל פינות, לעבוד ברישול כדי לחסוך'],['on the fence','מתלבט, לא החליט'],['over the moon','בעננים, מאושר מאוד'],['an arm and a leg','הון, המון כסף'],['get the ball rolling','להתחיל, להניע את הדבר'],['sleep on it','לחשוב על זה לילה לפני שמחליטים'],['as good as gold','מתנהגים יפה מאוד (ילדים)'],['better late than never','מוטב מאוחר מלעולם לא'],['the bigger picture','התמונה הרחבה, ההקשר הכללי'],['lose sight of','לאבד את (המטרה), לשכוח מה חשוב']].map(([p,h])=>({p:p.split(' ').map(x=>new Set(x.split('|'))),h,t:p.split(' ').map(x=>x.split('|')[0]).join(' ')}));
const FORMAL={unable:"can't",assist:'help',assistance:'help',obtain:'get',regarding:'about',concerning:'about',require:'need',requires:'need',required:'need',inform:'tell',inquire:'ask',purchase:'buy',purchased:'buy',sufficient:'enough',therefore:'so',furthermore:'also',kindly:'please',ensure:'make sure',receipt:'receiving'};
const INVO=['not only','never before','never in my life','never','rarely','seldom','only then','only when','only after','only by','only if','little','not once','not until','hardly','no sooner','under no circumstances'];
/* World 0: common adjectives, for short sentences */
const ADJ0=new Set('big small good bad new old nice great beautiful happy sad tired hungry hot cold easy hard long short busy quiet slow fast red blue green white black interesting expensive cheap young little quick funny kind'.split(' '));
/* World 6: fixed phrases of persuasion, evidence, storytelling, humor, debate and the keynote */
const PHR=[
['picture this','Picture this: …: ״תדמיינו…״. פותח סצנה בהווה, כאילו היא קורה עכשיו.'],
['how many of us','How many of us…?: שאלה רטורית לקהל, ״כמה מאיתנו…?״. לא מחכים לתשובה.'],
["it's not about","It's not about X, it's about Y: ניגוד, ״זה לא עניין של…, אלא של…״. המסר בא בחלק השני, בזרקור."],
["here's the thing","Here's the thing: …: ״העניין הוא כזה״. מכין את הקהל לנקודה החשובה."],
["it's time to|we","It's time to + פועל: ״הגיע הזמן ל…״. (It's time we + עבר: ״הגיע הזמן ש…״, עם ביקורת קלה.) בלי will."],
["we've all been there","״כולנו היינו שם״: משפט שמחבר את הדובר לקהל."],
['i invite you to','I invite you to + פועל: ״אני מזמין אתכם ל…״, קריאה לפעולה מנומסת.'],
['ask yourself|yourselves','ציווי שפונה ישר לקהל: ״תשאלו את עצמכם…״.'],
['according to','According to + המקור: ״לפי…״. תמיד עם to.'],
['research shows|suggests','Research shows that…: ״מחקרים מראים ש…״. research בלי s, והפועל ביחיד.'],
['studies show|suggest','Studies show that…: ״מחקרים מראים ש…״. study סופרים, ולכן ברבים: studies show.'],
['study|survey found','A study found that…: ״מחקר מצא ש…״. found בעבר, כי המחקר כבר נעשה.'],
['half of all','half of all + רבים: ״חצי מכל ה…״.'],
['the equivalent of',"That's the equivalent of…: ״זה שווה ערך ל…״. הופך מספר למשהו שאפשר לדמיין."],
['put this|it|that in perspective','״לשים בפרופורציה״: לפני השוואה למשהו שהקהל מכיר.'],
['for example|instance','For example, … / For instance, …: ״למשל״. בדרך כלל בתחילת המשפט, עם פסיק.'],
['in fact','In fact, …: ״למעשה״. מחזק את מה שנאמר ומוסיף משהו מפתיע יותר. לתיקון: Actually.'],
["what's more","What's more, …: ״ויותר מזה…״. מוסיף נקודה חזקה."],
['on top of that','On top of that, …: ״ובנוסף לזה…״.'],
['speak for themselves','״מדברים בעד עצמם״: כל כך ברורים, שלא צריך להסביר.'],
['tells a different story','״מספר סיפור אחר״: הנתונים מראים משהו אחר.'],
['so there i was','So there I was, …: ״אז הנה אני…״. פתיחה של סיפור, ישר לאמצע הפעולה.'],
["i'll never forget","I'll never forget…: ״לעולם לא אשכח…״. פתיחה של זיכרון חזק."],
["and that's when","And that's when…: ״ובדיוק אז…״. מסמן את רגע התפנית בסיפור."],
["that's when","That's when…: ״ובדיוק אז…״. רגע התפנית."],
['it turned out','It turned out that… / to be…: ״התברר ש…״. בלי to me.'],
['it hit me','it hit me: ״הבנתי פתאום״, זה הכה בי. רגע של הבנה.'],
['to cut a long story short','״כדי לקצר״: מדלגים על הפרטים, לקראת הסוף.'],
['long story short','Long story short, …: ״בקיצור״. מדלגים על הפרטים, לקראת סוף הסיפור.'],
['looking back','Looking back, …: ״במבט לאחור״. מסכם את הסיפור מנקודת המבט של היום.'],
['to my surprise','To my surprise, …: ״להפתעתי״.'],
['out of nowhere','Out of nowhere, …: ״משום מקום״, פתאום ובלי סימן מראש.'],
['just as','Just as + עבר: ״בדיוק כש…״. בונה מתח: משהו קרה ברגע הכי פחות מתאים.'],
['about to','be about to + בסיס: ״עמדתי ל…״, רגע לפני שזה קרה.'],
['fast forward','Fast forward…: ״קפיצה קדימה בזמן״, בסיפור.'],
['believe it or not','״תאמינו או לא״: לפני משהו מפתיע.'],
['the rest as they say is history','״והשאר, כמו שאומרים, היסטוריה״: הסוף ידוע, ולא צריך לספר אותו.'],
['by the time','By the time + עבר: ״עד ש…״. אחריו בדרך כלל had + V3, למה שקרה עוד קודם.'],
['well that went well','אירוניה: ״נו, זה הלך מצוין״ = זה הלך רע. הטון מגלה את הכוונה.'],
['just what i needed','אירוניה: ״בדיוק מה שהייתי צריך״ = בדיוק מה שלא הייתי צריך.'],
['perfect timing','אירוניה: ״תזמון מושלם״ = תזמון גרוע במיוחד.'],
['finest hour',"my finest hour: ״הרגע הכי גדול שלי״. It wasn't my finest hour = היה מביך. הקטנה עם הומור עצמי."],
['could have gone better','הקטנה: ״זה היה יכול ללכת טוב יותר״ = הלך רע.'],
['could have gone worse','״היה יכול להיות גרוע יותר״: מנחמים, או צוחקים על משהו שהלך רע.'],
['as|than planned','as planned / than planned: ״לפי התוכנית״, ״מהמתוכנן״. planned כאן צורה שלישית, בלי נושא.'],
['as you can imagine','As you can imagine, …: ״כמו שאתם יכולים לדמיין…״. לפעמים באירוניה.'],
['acquired taste','an acquired taste: ״טעם נרכש״, משהו שלוקח זמן לאהוב. (כאן בהומור: זה לא טעים.)'],
['a dollar for every time','If I had a dollar for every time…, I\'d be rich: בדיחה קבועה על משהו שקורה שוב ושוב. If + עבר, ואז I\'d.'],
["let's just say","Let's just say…: ״בוא נגיד ש…״. רמז, בלי לפרט, בדרך כלל על משהו מביך."],
['shall we say','shall we say: ״איך לומר״, באמצע המשפט, לפני מילה עדינה מדי.'],
["let's say a","let's say: ״בוא נגיד״, באמצע המשפט, לפני מילה עדינה."],
['a bit of a','a bit of a + שם: הקטנה בריטית (a bit of a disaster = אסון של ממש, בטון קליל).'],
['nothing like','Nothing like… to…: ״אין כמו… כדי ל…״, לעתים באירוניה.'],
['of all the days|people|places|things','Of all the…: ״מכל ה…״, דווקא. לעתים באירוניה (Of all the days to forget my laptop!).'],
['who knew','Who knew…?: ״מי ידע…?״. אירוניה: כולם ידעו.'],
['thanks a lot','Thanks a lot: ״תודה רבה״, ולפעמים באירוניה: בכלל לא תודה.'],
['what could possibly go wrong','אירוניה: ״מה כבר יכול להשתבש?״, כשברור שהרבה יכול.'],
['famous last words','״מילים אחרונות מפורסמות״: בדיחה על ביטחון מופרז שעוד יתפוצץ.'],
['no pressure','No pressure: ״בלי לחץ״, בדרך כלל באירוניה: יש המון לחץ.'],
['take that as a','take that as a…: ״לקבל את זה כ…״. I\'ll take that as a compliment = תשובה בחיוך לעקיצה.'],
['to be fair','To be fair, …: ״למען ההגינות…״. מודה בנקודה, לפעמים בחיוך.'],
['easier said than done','״קל להגיד, קשה לעשות״: ביטוי קבוע.'],
['jokes aside','Jokes aside, …: ״בלי צחוק״. חוזרים לרצינות אחרי בדיחה.'],
['but seriously','But seriously, …: ״אבל ברצינות״. חוזרים לנקודה החשובה.'],
['spoiler alert','Spoiler alert: …: ״ספוילר״. מקדימים הפתעה, בהומור.'],
['plot twist','Plot twist: …: ״טוויסט בעלילה״. מציגים הפתעה, בהומור.'],
['time flies','Time flies…: ״הזמן טס״.'],
['better safe than sorry','״עדיף להיזהר מאשר להצטער״: ביטוי קבוע.'],
['had one job','You had one job: ״הייתה לך משימה אחת״. הומור על פספוס של הדבר היחיד שהיה צריך לעשות.'],
['guilty as charged','״אשם, מודה״: מודה בהומור.'],
["don't quote me","Don't quote me on that: ״אל תתפוס אותי במילה״, אני לא בטוח."],
['that escalated quickly','״זה הסלים מהר״: הומור על מצב שיצא משליטה.'],
['been there done that','Been there, done that: ״הייתי שם, עשיתי את זה״. כבר מכיר.'],
['just kidding','Just kidding: ״סתם, צוחק״.'],
['no offense','No offense, but…: ״בלי להיעלב, אבל…״. מרכך הערה קשה.'],
['long time no see','״הרבה זמן לא התראינו״: ביטוי קבוע, בלי דקדוק רגיל.'],
['rocket science',"It's not rocket science: ״זה לא מסובך״, לא צריך להיות גאון."],
['speaking of','Speaking of…: ״אם כבר מדברים על…״. מעבר קליל לנושא קרוב.'],
['small steps','משפט קצר בלי פועל: נשמע כמו סיסמה, ומתאים לסוף של נקודה בנאום.'],
['keep it short','keep it short: ״לקצר״. I promise to keep it short = מבטיח לקצר.'],
['in short','In short: …: ״בקיצור״.'],
['first of all','First of all, …: ״קודם כול״. פותח את הנקודה הראשונה. אחריו Secondly, ולא second of all.'],
['secondly','Secondly, …: ״שנית״. הנקודה השנייה בטיעון.'],
['this means that','This means that…: ״פירוש הדבר ש…״. mean בלי ing.'],
['as a result','As a result, …: ״כתוצאה מכך״. מחבר סיבה לתוצאה.'],
['given that|the','Given that… / Given the…: ״בהתחשב ב…״. פותח הנחה ידועה.'],
['admittedly','Admittedly, …, but…: ״אני מודה ש…, אבל…״. מכיר בנקודה של הצד השני, וממשיך.'],
['granted','Granted, …: ״נכון ש…״. הודאה בנקודה, לפני but.'],
['on balance','On balance, …: ״בשקלול הכול״. סיכום שקול.'],
['all in all','All in all, …: ״בסך הכול״. סיכום.'],
['it follows that','It follows that…: ״מכאן נובע ש…״. מסקנה הגיונית.'],
['for these reasons','For these reasons, …: ״מהסיבות האלה״. סוגר טיעון.'],
['that may be true','That may be true, but…: ״ייתכן שזה נכון, אבל…״. מכירים, ואז הופכים.'],
['take the|your point','I take the point, but…: ״אני מקבל את הנקודה, אבל…״.'],
["i'd challenge|question that","I'd challenge / question that: ״הייתי חולק על זה / מטיל ספק בזה״. מחלוקת עניינית, על הטיעון ולא על האדם."],
['push back on','push back on: ״לחלוק על״, להתנגד בנימוס.'],
["doesn't hold up","doesn't hold up: ״לא עומד במבחן״. הפרכה ישירה של טיעון."],
['false choice',"a false choice: ״בחירה כוזבת״: מוצגות רק שתי אפשרויות, ויש עוד."],
["you're assuming","You're assuming that…: ״אתה מניח ש…״. חושף הנחה חלשה בטיעון."],
["correct me if i'm wrong","Correct me if I'm wrong, but…: ״תתקן אותי אם אני טועה, אבל…״. שאלה מנומסת שמפריכה."],
['with all due respect','With all due respect, …: ״בכל הכבוד״, ואחריו מחלוקת חזקה.'],
['apples and oranges','apples and oranges: ״דברים שאי אפשר להשוות״. ניב.'],
['in theory','in theory: ״בתיאוריה״. בדרך כלל אחריו: but not in practice.'],
['in practice','in practice: ״במציאות, בפועל״.'],
['not the whole picture',"not the whole picture: ״לא כל התמונה״: הטיעון נכון רק בחלקו."],
['the whole picture',"the whole picture: ״כל התמונה״."],
['left out','leave out: ״להשמיט״. You\'ve left out… = השמטת…'],
['thank you for having me','Thank you for having me: ״תודה שהזמנתם אותי״, כשאתה האורח. have כאן = לארח.'],
["it's a pleasure to be here","״זה תענוג להיות כאן״: פתיחה מנומסת וקצרה."],
['raise your hand if','Raise your hand if…: ״הרימו יד אם…״. אחרי if בדרך כלל have ever + V3.'],
['keep your hand up if','Keep your hand up if…: ״תשאירו את היד למעלה אם…״.'],
['show of hands','show of hands: ״הצבעה בהרמת ידיים״.'],
['by the end of this|the talk|session','By the end of this talk, …: ״עד סוף ההרצאה…״. נותן לקהל מפה.'],
["here's what i'll cover","Here's what I'll cover: ״הנה מה שאדבר עליו״. cover = לעבור על נושאים."],
["let's dive in","Let's dive in: ״בואו נצלול פנימה״, נתחיל בעניין עצמו."],
["let's get started","Let's get started: ״בואו נתחיל״."],
['at the back','at the back: ״מאחור״, באולם.'],
['take a few questions','take questions: ״לענות על שאלות מהקהל״.'],
['take questions','take questions: ״לענות על שאלות מהקהל״.'],
['take one more question','take questions: ״לענות על שאלות מהקהל״.'],
['to wrap up','To wrap up, …: ״לסיכום״. מסמן שמגיעים לסוף.'],
['let it be this','let it be this: ״שזה יהיה הדבר הזה״. אחריו המסר האחד שהקהל צריך לזכור.'],
['let me leave you with','Let me leave you with…: ״אשאיר אתכם עם…״. תמונה או שאלה אחרונה.'],
['my challenge to you','My challenge to you is…: ״האתגר שלי אליכם הוא…״. קריאה לפעולה.'],
["i'll be around","I'll be around: ״אהיה בסביבה״, זמין לשיחה."],
['out of time','out of time: ״נגמר הזמן״. almost out of time = כמעט נגמר.'],
['let me bring this together','״תנו לי לחבר את הכול״: מעבר לסיכום.'],
["that's all from me","That's all from me: ״זה הכול ממני״. סיום קליל, ואחריו תודה."],
["it's been an honor","It's been an honor to…: ״היה לי הכבוד ל…״."],
['in the end','In the end, …: ״בסוף״, בסוף הסיפור. לא in the end of (״בסוף של…״ הוא at the end of).'],
['connect with me','connect with me: ״להתחבר אליי״, ברשת או בלינקדאין.'],
['go home tonight','ציווי בסוף נאום: פועל בבסיס, בלי you. קריאה לפעולה שהקהל לוקח איתו הביתה.'],
['try it for','ציווי: Try it for one week = נסו את זה שבוע. פועל בבסיס בהתחלה, בלי you: קריאה לפעולה.']
].map(([p,h])=>({p:p.split(' ').map(x=>new Set(x.split('|'))),h}));
/* the part that the tool marked comes first (altn), and then the rules */
function bd(s){const K=KEYD[s],o=bdOf(s);return K&&K.n?[[K.k,K.n],...o.filter(x=>x[0].toLowerCase()!==K.k.toLowerCase())]:o}
function bdOf(s){const raw=words(s),L=raw.map(w=>w.toLowerCase().replace(/’/g,"'")),Lc=L.map(x=>x.replace(/[:;"]+$/,''));const out=[],seen=new Set();let perf=false;/* CM: the words that a comma follows */const CM=new Set();String(s).split(/\s+/).filter(x=>x.replace(/[.,!?]/g,'')).forEach((x,k)=>{if(/,$/.test(x))CM.add(k)});const cut=(a,b)=>{for(let k=a;k<b;k++)if(CM.has(k))return true;return false};
 const add=(k,t)=>{const kk=k.toLowerCase();if(!seen.has(kk)){seen.add(kk);out.push([k,t])}};
 const ahead=i=>{for(let j=i+1;j<Math.min(L.length,i+5);j++){if(isV3(L[j]))return true;if(!SKIP.has(L[j])&&!(isQ&&i<=1&&j<=i+3&&!BASEV.includes(L[j])&&!S3B[L[j]]&&!PS[L[j]]&&!/^(a|an|any|some|lunch|time)$/.test(L[j])))return false}return false};
 /* 's + V3: has (perfect) or is (passive)? */
 const sHas=i=>{if(/^(that|which|who)'s$/.test(L[i])&&i>0&&!SST.has(i)){const k=L.slice(i+1,i+4).findIndex(x=>isV3(x));if(k>=0&&i+1+k===L.length-1&&!/^(gone|been|left|happened|arrived|changed)$/.test(L[i+1+k]))return false}for(let j=i+1;j<Math.min(L.length,i+5);j++){const x=L[j];if(x==='used'&&L[j+1]==='to')return false;if(/^(just|already|never|ever|been|gone|recently|finally)$/.test(x))return true;if(isV3(x)){if(/^(left|gone|arrived|come|started|finished|stopped|changed|happened|become|got|had)$/.test(x))return true;if(/^(made|called|located|included|based|known|allowed|done|broken|closed)$/.test(x))return false;if(L.some(y=>/^(ever|never|before|yet|since|already|just|times|twice|once)$/.test(y)))return true;const nx=L[j+1]||'';return !!nx&&!/^(by|in|on|at|for|from|of|with|during|every|yesterday|last|this|now|today|here|there|again|online|and|as|after|before|into|later|soon)$/.test(nx)}if(!SKIP.has(x)&&x!=='not')return false}return false};
 const sinceBefore=i=>L[i-1]==='since';
 const isQ=/\?\s*$/.test(String(s));
 const shortEnd=i=>(SST.has(i+1)||i===L.length-1)&&/^(i|you|he|she|it|we|they)$/.test(L[i-1]||'')&&/^(yes|no)$/.test(L[i-2]||'')&&SST.has(i-2);
 const SST=new Set();{let k=0;String(s).split(/(?<=[.!?])\s+/).forEach(p=>{SST.add(k);k+=words(p).length})}raw.forEach((x,k)=>{if(/:$/.test(x)&&k<raw.length-1)SST.add(k+1)});
  /* going to + verb (a plan), not going to + a place */
  const VTO=j=>{const x=L[j]||'',r=raw[j]||'';return !!x&&(BASEV.includes(x)||x==='be'||!(/^(the|a|an|my|your|his|her|our|their|this|that|these|those|school|work|bed|church|class|town|hospital|university|college|prison|court|sea|it|him|them|me|us|there|here)$/.test(x)||/^[A-Z]/.test(r)))};
  const GT=j=>L[j]==='going'&&L[j+1]==='to'&&VTO(j+2);
  const gtAhead=i=>{for(let j=i+1;j<Math.min(L.length,i+4);j++){if(GT(j)||L[j]==='gonna')return true;if(!(SKIP.has(L[j])||L[j]==='not'))return false}return false};
  /* a future time word turns be + -ing into a fixed plan */
  const FUTT=/ (tomorrow|tonight|next|soon) | this (weekend|evening|afternoon) | on (monday|tuesday|wednesday|thursday|friday|saturday|sunday) | at (one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|\d+) | what time /.test(' '+L.join(' ')+' ')&&!L.some(x=>/^(asking|talking|saying|telling|wondering|thinking|listening|trying|writing)$/.test(x));
  const ALSOV=new Set(['meeting','feeling']);
  /* passive: be + V3 */
  const PASJ=new Set(),PSKIP=new Set(['not','being','also','still','just','already','never','always','usually','often','sometimes','really','all','both']);
  const pasAhead=i=>{for(let j=i+1;j<Math.min(L.length,i+5);j++){const x=L[j];if(isV3(x)&&x!=='been'&&!ADJ.has(x)&&!/^(born|used|gone|cost)$/.test(x))return j;if(j>i+1&&/^(i|you|he|she|we|they)$/.test(x))return -1;if(PSKIP.has(x)||(isQ&&j<=i+3&&!BASEV.includes(x)&&!S3B[x]&&!PS[x]&&!/ing$/.test(x)))continue;return -1}return -1};
  /* if / wish + past = imagining; will / 'll in the sentence = a real future */
  const IFI=L.findIndex((x,k)=>x==='if'&&!(/^(asked|ask|asks|wonder|wondered|wondering|check|sure|see|know|knew)$/.test(L[k-1]||'')&&!(L[k-2]==='me'&&L[k-3]==='let'))&&!(/^(me|you|him|her|us|them)$/.test(L[k-1]||'')&&/^(asked|ask)$/.test(L[k-2]||''))),WISHI=L.findIndex(x=>/^wish(es)?$/.test(x)),WOULDI=(()=>{const a=L.findIndex((x,k)=>x==='would'||x==="wouldn't"||(/^[a-z]+'d$/.test(x)&&(!isV3(L[k+1]||'')||['put','cut','hit','hurt','let','set','cost','quit','spread','shut','read','come','become','run'].includes(L[k+1]))&&L[k+1]!=='better'));if(a>=0)return a;const IF0=L.indexOf('if');if(IF0<0)return -1;const b=L.findIndex((x,k)=>k>IF0+2&&/^(could|might)$/.test(x));return b>0&&L.slice(IF0+1,b).some(x=>(PS[x]&&!BASEV.includes(x))||x==='were'||x==="didn't")?b:-1})();
  const UNREAL=(IFI>=0&&WOULDI>=0)||WISHI>=0;
  const IF3V=(()=>{const k=L.findIndex((x,k)=>IFI>=0&&k>IFI&&(x==='had'||x==="hadn't"||/^[a-z]+'d$/.test(x))&&isV3(L[k+1]||''));return k>=0?k+1:-1})();
  const unrealZone=i=>UNREAL&&!(IF3V>=0&&i>IF3V&&(WOULDI<IFI||i<WOULDI))&&((IFI>=0&&i>IFI&&(WOULDI<IFI||i<WOULDI))||(WISHI>=0&&i>WISHI));
  let IMAGIF=-1,WHATIFV=false,WHATIF=-1,INDQ=-1,INV=-1,NOTONLY=false,CLEFT=-1,CLEFTBE=-1,CLEFTDO=false;
  const clauseAhead=j=>{const x=L[j]||'';if(x==='that'||(QW.has(x)&&x!=='which'))return true;if(/^[a-z]+'(s|d|ll|re|m)$/.test(x))return true;if(!(SUBJ.has(x)||/^(the|this|my|your|his|her|our|their|everything|everyone|nothing|nobody|someone|it|there)$/.test(x)))return false;return L.slice(j+1,j+5).some(y=>/^(is|was|were|are|would|will|had|has|have|could|can|can't|cannot|should|shouldn't|must|might|may|don't|aren't|weren't|didn't|doesn't|wasn't|isn't|won't|couldn't|wouldn't|did|does|lives|loves|needs|wants|works|says|knows|likes)$/.test(y)||(S3B[y]&&!/^(is|was|has)$/.test(y))||(PS[y]&&!BASEV.includes(y))||(/ed$/.test(y)&&y.length>3&&!ADJ.has(y)))};
  const REPV=L.findIndex(x=>/^(said|told|asked|promised|thought|knew|explained|mentioned|warned|admitted|complained|wanted)$/.test(x));
  const FUTW=L.some(x=>x==='will'||x==="won't"||/'ll$/.test(x));
  const PASTS=L.some(x=>(PS[x]&&!BASEV.includes(x))||/^(was|were|did|didn't)$/.test(x)||(/ed$/.test(x)&&x.length>4&&!ADJ.has(x)));
 /* PERF: the sentence has the have wagon (have + V3). Time words like today or the first time mean something else without it. */
 const PERF=L.some((x,j)=>AUXC[x]||x==="haven't"||x==="hasn't"||(((x==='have'||x==='has')&&ahead(j))||(/^(he|she|it|that|there|what|who)'s$/.test(x)&&ahead(j)&&sHas(j))));
 const DOQ=L.some(x=>/^(do|does|don't|doesn't)$/.test(x));
 const qAux=i=>isQ&&i<=4&&SUBJ.has(L[i+1]||'');
 const short=/^(yes|no)$/.test(L[0]||'')&&L.length<=4;
 const ingAhead=i=>{for(let j=i+1;j<Math.min(L.length,i+4);j++){const x=L[j];if(GT(j))return false;if(/ing$/.test(x)&&x.length>4&&(!NOTING.has(x)||(j===i+1&&ALSOV.has(x))))return true;if(!(SKIP.has(x)||x==='not'||x==='still'||x==='also'))return false}return false};
 const ingBefore=i=>{for(let j=i-1;j>=Math.max(0,i-4);j--){const x=L[j];if(BEW.test(x))return x;if(!(SKIP.has(x)||x==='not'||x==='still'||x==='also'||(j===i-1&&false)))return null}return null};
 for(let i=0;i<L.length;i++){const w=L[i],W=raw[i];
  if((short&&i===L.length-1||shortEnd(i))&&/^(do|does|don't|doesn't|did|didn't|am|is|are|isn't|aren't|not)$/.test(w)){add(W,'תשובה קצרה: חוזרים על הקרון מהשאלה ('+(/^did/.test(w)?'did':/^do|^does|^don|^doesn/.test(w)?'do':'be')+'), בלי לחזור על הפועל.'+(/^(am|is|are)$/.test(w)?' בתשובה חיובית לא מקצרים: לא Yes, I\'m.':''));continue}
  if((short&&i===L.length-1||shortEnd(i))&&MODALS[w]){add(W,'תשובה קצרה: חוזרים על הקרון מהשאלה ('+W+'), בלי לחזור על הפועל.');continue}
  /* World 0: adjective before the noun, or after be (short sentences) */
  if(ADJ0.has(w)&&L.length<=7&&/^[a-z]+$/.test(L[i+1]||'')&&!ADJ0.has(L[i+1])&&!/^(and|or|to|than|for|with|at|in|on|today|now|too|enough|but|of|from|after|because|is|are)$/.test(L[i+1])&&!SST.has(i+1)&&/^(a|an|the|my|your|his|her|our|their|two|three|very|this|that|some)$/.test(L[i-1]||'')){add(W+' '+raw[i+1],'התיאור ('+w+') בא לפני השם ('+L[i+1]+'). בעברית הפוך. התיאור לא מקבל s, גם ברבים.');i++;continue}
  if(ADJ0.has(w)&&L.length<=7&&/^(is|are|am|was|were|i'm|it's|he's|she's|we're|they're|you're|that's)$/.test(L[i-1]||'')&&(i===L.length-1||SST.has(i+1)||/^(today|now|too|again)$/.test(L[i+1]||''))){{const be={"i'm":'am',"it's":'is',"he's":'is',"she's":'is',"that's":'is',"we're":'are',"they're":'are',"you're":'are'}[L[i-1]]||L[i-1];add(raw[i-1]+' '+W,raw[i-1]+' + תיאור ('+w+'): משפט שלם. בעברית אין מילה באמצע (״הבית גדול״, ״אני עייף״), ובאנגלית '+be+' חובה.')}continue}
  /* World 6: persuasion, evidence, story, humor, debate and keynote phrases */
  {const ph=PHR.find(d=>d.p.every((x,k)=>x.has(Lc[i+k]||''))&&!(d.p[0].has('who')&&!SST.has(i)));if(ph){add(raw.slice(i,i+ph.p.length).join(' ').replace(/[:;]$/,''),ph.h);i+=ph.p.length-1;continue}}
  if(BASEV.includes(w)&&i>0&&/^(is|was|are)$/.test(L[i-1]||'')&&(i===L.length-1||SST.has(i+1))){continue}
  if(BASEV.includes(w)&&i>0&&/^(is|was)$/.test(L[i+1]||'')&&!L.slice(Math.max(0,i-4),i).some(x=>/^(where|who|that|which|when)$/.test(x))&&!SUBJ.has(L[i-1])&&!/^(to|will|can|would|could|should|must|might|may|do|did|does|don't|didn't|let's)$/.test(L[i-1])){continue}
  if(/^(lovely|brilliant)$/.test(w)&&SST.has(i)&&(i===L.length-1||SST.has(i+1))&&L.length>2){add(W,'מילה אחת, אחרי (או לפני) משהו רע: אירוניה. ״'+(w==='lovely'?'נחמד':'מבריק')+'״ = ממש לא.');continue}
  if(isQ&&/^(did|didn't|does|doesn't|do|don't)$/.test(w)&&/^(your|my|his|her|our|their)$/.test(L[i+1]||'')&&L[i+3]&&(BASEV.includes(L[i+3])||(/^[a-z]+$/.test(L[i+3])&&!/(ed|ing|s|ly)$/.test(L[i+3])&&!/^(the|a|an|to|of|in|on)$/.test(L[i+3])))){add(W+' '+raw[i+1]+' '+raw[i+2],W+' קפץ לפני הנושא ('+raw[i+1]+' '+raw[i+2]+'), וכך נוצרת שאלה. '+(/^does/.test(w)?'does, כי הנושא אחד: הוא לוקח את ה־s, ולכן '+raw[i+3]+' בבסיס.':/^did/.test(w)?'did לוקח את העבר, ולכן '+raw[i+3]+' בבסיס.':'אין be במשפט, ולכן do, והפועל ('+raw[i+3]+') בבסיס.'));i+=2;continue}
  if(w==='thought'&&/^(a|one|this|that|final|last|my|your|first|second)$/.test(L[i-1]||'')){add(W,'thought כאן שם: ״מחשבה״, ולא העבר של think.');continue}
  if(w==='if'&&L[i-1]==='imagine'){add('Imagine if','Imagine if + עבר: ״דמיינו ש…״. דמיון, ולכן העבר כאן לא מדבר על העבר.');IMAGIF=i;continue}
  if(IMAGIF>=0&&i>IMAGIF&&i<=IMAGIF+4&&(PS[w]||w==='did'||(/ed$/.test(w)&&w.length>3))&&!SUBJ.has(w)){add(W,'צורה שנייה אחרי Imagine if: דמיון, לא עבר.'+(w==='did'?' did כאן הוא הפועל עצמו (עשה).':''));IMAGIF=-1;continue}
  if(w==='imagine'&&(SST.has(i)||i===0)&&L[i+1]!=='that'){add(W,'Imagine + תמונה (a classroom where…): פותח תמונה בראש הקהל. חזק וקצר יותר מ־Imagine that you…');continue}
  if(/^(one|two|three|four|nine|1|2|3)$/.test(w)&&(L[i+1]==='in'||(L[i+1]==='out'&&L[i+2]==='of'))&&/^(two|three|four|five|ten|\d+)$/.test(L[L[i+1]==='in'?i+2:i+3]||'')){const n=L[i+1]==='in'?3:4,HN={one:'אחד',two:'שניים',three:'שלושה',four:'ארבעה',five:'חמישה',nine:'תשעה',ten:'עשרה'},d=L[i+n-1];add(raw.slice(i,i+n).join(' '),'״'+(HN[w]||w)+(L[i+1]==='in'?' מכל ':' מתוך ')+(HN[d]||d)+'״: הופך אחוז למשהו שמרגישים. לא from. אחרי זה בא רבים, והפועל לפי '+w+(w==='one'?' (יחיד: feels).':'.'));i+=n-1;continue}
  if(w==='reasons'&&L[i+1]==='why'){add(raw[i-1]+' reasons why','״X סיבות ש…״: מכריז מראש על מבנה הטיעון, והקהל יודע כמה נקודות יבואו.');i++;continue}
  if(w==='even'&&L[i+1]==='if'&&/^(were|was)$/.test(L[i+3]||'')){add('Even if … '+L[i+3],'Even if + were: ״גם אם…״, דמיון. were גם עם that, it ו־I, והחלק השני עם would.');i+=3;continue}
  if(w==='would'&&!isQ&&!UNREAL&&L.slice(0,i).some(x=>/^(every|always|often|usually|sometimes)$/.test(x))&&BASEV.includes(L[i+1]||'')||w==='would'&&L[i+1]==='always'){add(W,'would להרגל בעבר: ״היה …״ (כל שבוע, תמיד). נשמע כמו זיכרון. אחריו הפועל בבסיס.');continue}
  /* World 5: emphasis, inversion, hedging, register, phrasal verbs, collocations, idioms, Q&A */
  if(SST.has(i)&&INV<0){const op=INVO.find(o=>{const p=o.split(' ');return p.every((x,k)=>L[i+k]===x)});if(op){const n=op.split(' ').length;let j=i+n;for(;j<L.length;j++){if(/^(have|has|had|do|does|did|is|are|was|were|can|could|will|would|should|must)$/.test(L[j])&&(SUBJ.has(L[j+1]||'')||/^(a|an|so|many)$/.test(L[j+1]||'')||/^[A-Z]/.test(raw[j+1]||'')))break}if(j<L.length){INV=j;if(op==='not only')NOTONLY=true;add(raw.slice(i,i+n).join(' '),raw.slice(i,i+n).join(' ')+' בהתחלה ← היפוך: '+L[j]+' קופץ לפני הנושא, כמו בשאלה. זו לא שאלה, אלא משפט חזק ורשמי.'+(op==='not only'?' אחרי but הסדר חוזר להיות רגיל.':op==='little'?' Little did I know = לא היה לי מושג.':''));i+=n-1;continue}}}
  if(i===INV){const sn=/^(the|a|an|my|your|our|their|his|her)$/.test(L[i+1])?2:L[i+1]==='so'?3:1;const sp=raw.slice(i+1,i+1+sn).join(' ');add(W+' '+sp,W+' קפץ לפני '+sp+' (היפוך).'+(/^(do|does|did)$/.test(w)?' אין קרון במשפט, ולכן מביאים '+w+', והפועל אחריו בבסיס.':''));if(/^(have|has|had)$/.test(w))perf=true;i+=sn;continue}
  if(w==='could'&&L[i+1]==='be'&&!(isQ&&(i===0||SST.has(i)))&&L[i+2]!=='done'){add('could be',L[i+2]==='better'||/er$/.test(L[i+2]||'')&&L[i+2]!=='over'?'could be + יותר: ״יכול להיות … יותר״. ביקורת עדינה: זה עוד לא שם.':'could be: ״ייתכן ש…״, ״יכול להיות…״. אפשרות, ולא עבר ולא בקשה.');i++;continue}
  if(/^(isn't|wasn't|weren't|aren't)$/.test(w)&&L[i+1]==='very'){add(W+' very','not very + תיאור: הקטנה מנומסת, ״לא ממש…״. דובר אנגלית מבין: זה לא טוב.');i++;continue}
  if(w==='might'&&L[i+1]==='want'&&L[i+2]==='to'){add('might want to','We might want to…: ״אולי כדאי ש…״. הצעה או ביקורת עדינה מאוד.');i+=2;continue}
  if(w==='could'&&L[i-1]==='we'&&/^(perhaps|maybe)$/.test(L[i-2]||'')){add(raw[i-2]+' we could','״אולי נוכל…״: הצעה רכה, במקום ״צריך…״.');continue}
  if(w==='to'&&BASEV.includes(L[i+1]||'')&&L.slice(0,i).some((x,k)=>x==='it'&&/^(costs|cost|took|takes|take)$/.test(L[k+1]||''))){add('to + '+raw[i+1],'It costs / It takes … to + פועל: כמה עולה או כמה זמן לוקח ל…. זו לא מטרה.');continue}
  if(w==='times'&&i>0&&((/^(more|less|as)$/.test(L[i+1]||'')||/^[a-z]+er$/.test(L[i+1]||''))&&!/^(after|over|under|never|ever)$/.test(L[i+1]||'')||/^(grow|grew|grown|growing|increase|increased|rose|risen)$/.test(L[i-2]||''))){add(raw[i-1]+' times','… times + השוואה: ״פי …״ (three times faster = מהר פי שלושה).');continue}
  if(w==='own'&&/^(my|your|our|their|his|her|its)$/.test(L[i-1]||'')){add(raw[i-1]+' own','own אחרי '+L[i-1]+': ״משלי״, ״משלנו״ ('+L[i-1]+' own …). כאן זה לא פועל.');continue}
  if(NOTONLY&&w==='but'){add(W,'but (also): החלק השני של Not only. כאן הסדר רגיל: נושא ואז פועל.');continue}
  if(SST.has(i)&&w==='had'&&(SUBJ.has(L[i+1]||'')||/^[A-Z]/.test(raw[i+1]||''))&&(isV3(L[i+2]||'')||L[i+2]==='not')){add(W+' '+raw[i+1],L[i+2]==='not'&&L[i+3]==='been'&&L[i+4]==='for'?'Had it not been for + שם = ״אלמלא…״, בלי if. רשמי.':'Had + נושא + צורה שלישית = If + had: דמיון על העבר, בלי if. רשמי. בחלק השני would have + צורה שלישית.');perf=true;i+=L[i+2]==='not'&&L[i+3]==='been'?3:1;continue}
  if(SST.has(i)&&w==='should'&&!isQ&&(SUBJ.has(L[i+1]||'')||/^(a|an)$/.test(L[i+1]||''))){add(W+' '+raw[i+1],'Should + נושא + פועל בבסיס = If + הווה, ברשמיות: ״אם…״. כאן should לא אומר ״כדאי״.');i++;continue}
  if(SST.has(i)&&w==='were'&&!isQ&&SUBJ.has(L[i+1]||'')&&L[i+2]==='to'){add(W+' '+raw[i+1]+' to','Were + נושא + to + בסיס = If + were to: דמיון רשמי על העתיד (״אילו היינו…״).');i+=2;continue}
  if(w==='what'&&(SST.has(i)||/^(but|and)$/.test(L[i-1]||''))&&!isQ&&(SUBJ.has(L[i+1]||'')||/^(i'd|we've|i've|we're|i'm|you're|they're|we'd|really|surprised|helped|makes|matters|happened)$/.test(L[i+1]||''))&&L.slice(i+2).some(x=>x==='is'||x==='was')){CLEFTBE=L.findIndex((x,k)=>k>i+1&&(x==='is'||x==='was'));CLEFTDO=L.slice(i+1,CLEFTBE).some(x=>/^(do|did|does)$/.test(x));add(W+' … '+L[CLEFTBE],"What + נושא + פועל + "+L[CLEFTBE]+": משפט זרקור. החלק עם What מכין את השומע, והדבר החשוב בא אחרי "+L[CLEFTBE]+", בסוף. אין it אחרי הפועל.");continue}
  if(w==="what's"&&SST.has(i)&&!isQ&&L.slice(i+2).includes('is')){add("What's … is","What's important is…: ״מה שחשוב זה…״, משפט זרקור. הדבר החשוב בא אחרי is.");continue}
  if(w==='all'&&SST.has(i)&&/^(i|we|you|they|he|she)$/.test(L[i+1]||'')&&L.slice(i+2,i+5).some(x=>x==='is'||x==='was')){CLEFTBE=L.findIndex((x,k)=>k>i+1&&(x==='is'||x==='was'));add('All '+raw[i+1]+' … '+L[CLEFTBE],"All + נושא + פועל + is: ״כל מה ש… זה…״, משפט זרקור. בלי that ובלי it.");continue}
  if((w==='it'&&/^(is|was|wasn't|isn't)$/.test(L[i+1]||''))||/^(it's)$/.test(w)){const k=w==="it's"?i+1:i+2,nx=L[k]||'';if((/^(the|my|your|his|her|our|their|not|only|in|at|me|you|him|us|them|this)$/.test(nx)||/^[A-Z]/.test(raw[k]||''))&&L.slice(k,k+7).some((x,m)=>(x==='who'||x==='that')&&m>0)){const c=L.slice(k).findIndex(x=>x==='who'||x==='that')+k;CLEFT=c;add(raw.slice(i,k).join(' ')+' … '+L[c],'משפט זרקור: '+raw.slice(i,k).join(' ')+' + הדבר המודגש + '+L[c]+' + שאר המשפט. ״דווקא…״.'+(nx==='not'?" It's not X that…, it's Y: מתקנים את מה שהשומע חשב.":''));i=k-1;continue}}
  if(i===CLEFT){add(W,SUBJ.has(L[i+1]||'')?W+' מחבר את החלק המודגש לשאר המשפט, שבא אחריו בסדר רגיל.':W+' + פועל: אחרי '+w+' בא ישר הפועל, בלי לחזור על הנושא ('+w+' found, ולא '+w+' she found).');continue}
  if(i===CLEFTBE){add(W,W+' של משפט הזרקור: מכאן מתחיל הדבר החשוב (״מה ש… זה…״).');continue}
  if(i===CLEFTBE+1&&CLEFTBE>0&&/ing$/.test(w)&&w.length>4){add(W,'ing אחרי '+L[CLEFTBE]+' של משפט זרקור: שם של פעולה ('+w+' = ה'+'פעולה עצמה), ולא ״בתהליך״.');continue}
  if(i===CLEFTBE+1&&CLEFTDO&&BASEV.includes(w)){add(W,'פועל בבסיס אחרי What … did '+L[CLEFTBE]+': ״מה שעשינו זה ל…״. בלי to.');continue}
  if(CLEFTBE>i&&CLEFTDO&&/^(do|did|does)$/.test(w)){add(W,W+' כאן הוא הפועל עצמו (לעשות), ולא קרון של שאלה.');continue}
  if(/^(thing|problem|point|question|truth)$/.test(w)&&/^(the|real|main|key)$/.test(L[i-1]||'')&&(/^(is|isn't|was)$/.test(L[i+1]||'')||(L[i+1]==='here'&&L[i+2]==='is'))){const lab=raw.slice(L[i-2]==='the'?i-2:i-1,i+(L[i+1]==='here'?3:2)).join(' ');add(lab,(w==='thing'?'The thing is, …: ״העניין הוא ש…״.':w==='problem'?'The problem is that…: ״הבעיה היא ש…״.':w==='question'?'The (real) question is…: ״השאלה (האמיתית) היא…״. אחרי is שאלה עקיפה, בסדר רגיל.':'The (key) point is…: ״העיקר הוא…״.')+' פותח את החלק החשוב, והשומע מחכה לו.');i+=L[i+1]==='here'?2:1;continue}
  if(/^(do|does|did)$/.test(w)&&i>0&&!isQ&&SUBJ.has(L[i-1])&&!SST.has(i)&&L[i+1]&&L[i+1]!=='not'&&(STATEV[L[i+1]]||BASEV.includes(L[i+1])||/^(care|understand|want|try|send|love|like|know|need|believe|appreciate|agree|think|hope|remember|mean|work|matter|exist|call|tell|ask|check|listen|warn)$/.test(L[i+1]))){add(W+' '+raw[i+1],W+' + פועל בבסיס במשפט חיובי: מדגיש, ״באמת…״, ״כן…״. עונה לספק של מישהו.'+(w==='did'?' did לוקח את העבר, ולכן '+L[i+1]+' בבסיס.':''));i++;continue}
  if(w==='if'&&L[i+1]==='i'&&/^(understand|understood)$/.test(L[i+2]||'')||w==='if'&&L[i+1]==="i've"&&L[i+2]==='understood'){add(raw.slice(i,i+3).join(' ')+(L[i+3]==='correctly'?' correctly':''),'״אם הבנתי נכון…״: מוודאים שהבנת את השאלה לפני שעונים. אחריו you\'re asking + שאלה בסדר רגיל.');i+=L[i+3]==='correctly'?3:2;continue}
  if(w==='i'&&L[i+1]==='am'&&L[i+2]==='writing'){add('I am writing','פתיחה רשמית של מכתב: I am writing to… / regarding…. בלי קיצור, כי זה מכתב רשמי.');i+=2;continue}
  if(w==='regret'&&L[i+1]==='to'&&L[i+2]==='inform'){add('regret to inform you','We regret to inform you that…: ״צר לנו להודיע לך ש…״, פתיחה רשמית לחדשות רעות. regret הוא פועל, בלי are.');i+=L[i+3]==='you'?3:2;continue}
  if(w==='be'&&L[i+1]==='advised'&&L[i-1]==='please'){add('Please be advised','״לידיעתך…״: הודעה רשמית על עובדה, בסביל. זו לא עצה.');i++;continue}
  if(w==='further'&&L[i+1]==='to'){add('Further to','Further to + שם: ״בהמשך ל…״, פתיחה רשמית של מכתב.');i++;continue}
  if(w==='further'&&/^(information|details|questions|help|assistance|changes|delays)$/.test(L[i+1]||'')){add('further '+raw[i+1],'further + שם: ״נוסף״, רשמי (further information = מידע נוסף).');i++;continue}
  if(w==='further'&&(i===L.length-1||SST.has(i+1))){add(W,'further בסוף המשפט: ״בהרחבה״, ״עוד״ (discuss this further).');continue}
  if(w==='unfortunately'){add(W,'Unfortunately, …: ״לצערנו…״. פותח חדשות רעות בנימוס.');continue}
  if(w==='in'&&L[i+1]==='addition'){add('In addition','In addition, …: ״בנוסף״, רשמי. ביומיום: also.');i++;continue}
  if(w==='further'&&L[i+1]==='notice'){add('until further notice','עד להודעה חדשה (רשמי).');i++;continue}
  if(w==='earliest'&&L[i+1]==='convenience'){add('at your earliest convenience','״בהקדם האפשרי״. רשמי, ובפועל פירושו: מהר.');i++;continue}
  if(w==='dear'&&i===0){add(W,'Dear + שם: פתיחה של מכתב או מייל רשמי. Mr. או Ms. באים עם שם המשפחה.');continue}
  if(w==='prior'&&L[i+1]==='to'){add('prior to','״לפני״, ברשמיות. תמיד עם to (prior to arrival). ביומיום: before.');i++;continue}
  if(FORMAL[w]&&!(w==='required'&&L[i+1]!=='to'&&!/^(is|are|was|were)$/.test(L[i-1]||''))){add(W,w==='required'&&L[i+1]==='to'?'be required to + בסיס: ״נדרשים ל…״, חובה ברשמיות.':W+': מילה רשמית ל־'+FORMAL[w]+'. מתאימה למכתב, פחות לשיחה.');continue}
  if(/^(seem|seems|seemed|appear|appears|appeared)$/.test(w)&&i>0){const nx=L[i+1]||'';add(W,nx==='that'?W.toLowerCase()+' that + משפט: ״נראה ש…״. טענה זהירה, לא עובדה.':nx==='to'&&L[i+2]==='me'?'It seems to me: ״נראה לי״, עם to.':nx==='to'?W.toLowerCase()+' to + פועל בבסיס: ״נראה ש…״ (The problem seems to be…). מגדר טענה.':'seem + תיאור: ״נראה…״ (She seems tired). מתאר רושם, לא עובדה.');continue}
  if(/^(tend|tends|tended)$/.test(w)&&L[i+1]==='to'){add(W+' to','tend to + פועל בבסיס: ״נוטים ל…״, בדרך כלל ולא תמיד. tend הוא פועל, ולכן בלי are.');i++;continue}
  if(/^(likely|unlikely)$/.test(w)){add(L[i-1]==='highly'?'highly likely':W+(L[i+1]==='to'||L[i+1]==='that'?' '+L[i+1]:''),L[i-1]==='highly'?'צירוף: ״סביר מאוד״. highly הולך עם likely, recommended ו־qualified.':L[i+1]==='that'?"It's "+w+' that + משפט: ״'+(w==='likely'?'סביר':'לא סביר')+' ש…״.':"be "+w+' to + בסיס: ״'+(w==='likely'?'סביר':'לא סביר')+' ש…״, תחזית זהירה. בלי will אחרי likely.');if(L[i+1]==='to')i++;continue}
  if(/^(suggest|suggests|indicate|indicates)$/.test(w)&&i>0&&(L[i+1]==='that'||/^(data|results|numbers|research|study|evidence)$/.test(L[i-1]))){add(W,'The data '+W.toLowerCase()+' (that)…: ״הנתונים מרמזים / מצביעים ש…״. טענה שנשענת על נתונים, ולא על תחושה.');continue}
  if(w==='to'&&/^(some|a)$/.test(L[i+1]||'')&&/^(extent|degree)$/.test(L[i+2]==='large'?L[i+3]:L[i+2])){const n=L[i+2]==='large'?4:3;add(raw.slice(i,i+n).join(' '),L[i+2]==='large'?'״במידה רבה״: הסכמה או הצלחה גדולה, אבל לא מלאה.':'״במידה מסוימת״: הסכמה חלקית, מגדר טענה.');i+=n-1;continue}
  if(w==='in'&&L[i+1]==='most'&&L[i+2]==='cases'){add('in most cases','״ברוב המקרים״: לא תמיד, ולכן טענה זהירה.');i+=2;continue}
  if(w==='as'&&L[i+1]==='far'&&L[i+2]==='as'){add('as far as '+raw[i+3]+' '+raw[i+4],'״ככל ש…״: as far as we know = ככל הידוע לנו. משאיר מקום לספק.');i+=4;continue}
  if(/^(arguably|generally)$/.test(w)){add(W+(L[i+1]==='speaking'?' speaking':''),w==='arguably'?'״אפשר לטעון ש…״: טענה חזקה, אבל עם מקום לוויכוח.':'״באופן כללי״: לא תמיד, ולכן טענה זהירה.');if(L[i+1]==='speaking')i++;continue}
  if(/^i'd$/.test(w)&&L[i+1]==='say'){add("I'd say","I'd say + משפט: ״הייתי אומר ש…״. דעה זהירה ולא מוחלטת.");i++;continue}
  if(/^[a-z]+'d$/.test(w)&&L[i+1]==='rather'){add(W+' rather',"'d rather + בסיס: ״מעדיף…״ ('d = would). I'd rather not = מעדיף שלא.");i++;continue}
  if(w==='worth'&&/ing$/.test(L[i+1]||'')){add('worth + ing','worth + ing: ״כדאי ל…״ (It might be worth trying).');i++;continue}
  if(w==='not'&&/^(entirely|exactly|ideal)$/.test(L[i+1]||'')||/^(isn't|wasn't|weren't|aren't)$/.test(w)&&/^(entirely|ideal|exactly)$/.test(L[i+1]||'')){add((w==='not'?'not ':W+' ')+raw[i+1],'הקטנה: ״לא '+(L[i+1]==='ideal'?'אידאלי':L[i+1]==='exactly'?'בדיוק':'לגמרי')+'״. דובר אנגלית מבין את המסר המלא (״זה בעייתי״), רק בטון רך.');i++;continue}
  if(w==='less'&&L[i+1]==='than'&&/^(perfect|ideal)$/.test(L[i+2]||'')){add('less than '+raw[i+2],'הקטנה: ״רחוק מלהיות מושלם״, כלומר לא טוב, בעדינות.');i+=2;continue}
  if(w==='room'&&L[i+1]==='for'&&L[i+2]==='improvement'){add('room for improvement','״מקום לשיפור״: ביקורת עדינה. room כאן = מרחב, לא חדר.');i+=L[i+2]==='improvement'?2:1;continue}
  if(w==='in'&&L[i+1]==='mind'&&L[i-1]==='had'){add('had in mind','what we had in mind: ״מה שתכננו, מה שחשבנו עליו״, ביטוי קבוע.');i++;continue}
  if(/^(shouldn't|isn't|wouldn't|aren't)$/.test(w)&&SST.has(i)&&isQ){add(W,W+' קפץ לפני הנושא: שאלה שלילית, שהיא בעצם הצעה עדינה (״לא כדאי ש…?״, ״זה לא קצת…?״). התשובה הצפויה: כן.');continue}
  if(/^(slightly|a)$/.test(w)&&(w==='slightly'||L[i+1]==='little')&&/^(is|was|were|are|be|been|seems|looks|could)$/.test(L[i-1]||'')){const k=w==='a'?2:1;add(raw.slice(i,i+k).join(' ')+' + תיאור','הקטנה: ״קצת…״, ״במקצת״. מרכך ביקורת.');i+=k-1;continue}
  if(w==='to'&&L[i+1]==='be'&&L[i+2]==='honest'){add('To be honest','״למען האמת״: פותח תשובה כנה. אחרי be בא תיאור (honest).');i+=2;continue}
  if(w==='outside'&&/^(my|our)$/.test(L[i+1]||'')&&L[i+2]==='area'){add('outside my area','״לא התחום שלי״. area כאן = תחום מקצועי.');i+=2;continue}
  if(/^(get|got)$/.test(w)&&L[i+1]==='back'&&L[i+2]==='to'){add('get back to','״לחזור אל מישהו״ עם תשובה, בטלפון או במייל. לא return.');i+=2;continue}
  if(/^(bring|brings|brought)$/.test(w)&&/^(me|us)$/.test(L[i+1]||'')&&L[i+2]==='back'&&L[i+3]==='to'){add(W+' '+raw[i+1]+' back to','״מחזיר אותי ל…״: גשר חזרה אל המסר שלך.');i+=3;continue}
  if(w==='put'&&/^(it|that)$/.test(L[i+1]||'')&&(/^(differently|simply|another)$/.test(L[i+2]||'')||/^(differently|simply)$/.test(L[i+3]||'')||(L[i+2]==='in'&&L[i+3]==='context'))){add('put '+raw[i+1]+(L[i+2]==='in'?' in context':' …'),L[i+2]==='in'?'״לשים בהקשר״: מוסיפים את התמונה שהשואל לא ראה. בלי a לפני context.':'put it + איך: ״לנסח״ (put it differently = לנסח אחרת, put it simply = בפשטות).');i+=L[i+2]==='in'?3:1;continue}
  if(w==='in'&&L[i+1]==='context'){add('In context','״בהקשר״: מסבירים מה המספר אומר באמת.');i++;continue}
  if(w==='with'&&L[i+1]==='respect'){add('With respect','״בכל הכבוד״, ואחריו מחלוקת מנומסת אבל ברורה.');i++;continue}
  {const id=IDM.find(d=>d.p.every((x,k)=>x.has(L[i+k]||'')));if(id){add(raw.slice(i,i+id.p.length).join(' '),'ניב: ״'+id.h+'״. לומדים אותו כגוש, ולא משנים בו מילים.');i+=id.p.length-1;continue}}
  {const pv=PV.find(v=>v.f.has(w)&&(v.p.every((x,k)=>L[i+1+k]===x)||(v.sep&&/^(it|them|him|her|me|you|us|that|this)$/.test(L[i+1]||'')&&v.p.every((x,k)=>L[i+2+k]===x))||(v.sep&&/^(the|a|my|your|his|her|our|their)$/.test(L[i+1]||'')&&v.p.every((x,k)=>L[i+3+k]===x))));if(pv){const mid=pv.p.every((x,k)=>L[i+1+k]===x)?0:/^(the|a|my|your|his|her|our|their)$/.test(L[i+1])?2:1;add(raw.slice(i,i+1+mid+pv.p.length).join(' '),pv.b+' '+pv.p.join(' ')+': ״'+pv.h+'״. פועל + מילה קטנה = משמעות חדשה.'+(mid===1?' '+L[i+1]+' נכנס באמצע (put it off, ולא put off it).':mid===2?' שם יכול לבוא באמצע או בסוף.':pv.sep?' עם it: '+pv.b+' it '+pv.p.join(' ')+'.':'')+(/^(be|is|was|were|been|are)$/.test(L[i-1]||'')?' כאן בסביל: be + '+W+' '+pv.p.join(' ')+'.':''));i+=mid+pv.p.length;continue}}
  if(COLF[w]){const vs=COLF[w];let hit=null;for(let k=i+1;k<Math.min(L.length,i+6)&&!hit;k++){for(const v of vs)if(COLN[v].split(' ').includes(L[k])){hit=[v,k];break}if(!/^(a|an|the|some|lot|of|good|big|tough|short|new|important|great|small|final|me|you|your|my|our|close|lots|more|real)$/.test(L[k]))break}
   if(hit){const [v,k]=hit;add(raw.slice(i,k+1).join(' '),'צירוף קבוע: '+v+' '+L.slice(i+1,k+1).join(' ')+'. '+L[k]+' הולך עם '+v+(v==='make'?' (לא do).':v==='do'?' (לא make).':'.')+' את הצירוף לא מנחשים: לומדים אותו כגוש.'+(/^(makes|takes|pays|meets|reaches|raises|sets|faces|keeps|draws|places|runs|catches)$/.test(w)?' '+W+' עם s, כי הנושא אחד (he, she, it, everybody).':''));i=k;continue}}
  if(ADJN[w]&&ADJN[w].split(' ').includes(L[i+1]||'')){add(W+' '+raw[i+1],'צירוף קבוע: '+w+' '+L[i+1]+'.'+(w==='heavy'?' לא strong.':w==='strong'?' לא heavy.':w==='high'?' מחיר הוא high, והדבר עצמו expensive.':''));i++;continue}
  if(ADVA[w]&&ADVA[w].split(' ').includes(L[i+1]||'')){add(W+' '+raw[i+1],'צירוף קבוע: '+w+' '+L[i+1]+'. מחזק בצורה מדויקת יותר מ־very.');i++;continue}
  /* World 4: modal + have + V3, had + V3, reported would / could */
  if(/^[a-z]+s$/.test(w)&&i>0&&!SUBJ.has(L[i-1])&&!/^(is|was|has|does|this|his|its|us|yes|always|perhaps|sometimes|as|less|unless|thus|plus|news|series|lots|thanks)$/.test(w)&&/^(have|has|are|were|will|can|could|should|must|might|would|had|may|won't|aren't|weren't|haven't)$/.test(L[i+1]||'')&&!(/^(the|a|this|that|my|your|his|her|our|their)$/.test(L[i+1]||''))){continue}
  if((w==="i'm"||w==="we're")&&L[i+1]==='writing'&&/^(to|about|regarding|because)$/.test(L[i+2]||'')){add(W+' writing',W+" writing to / about…: פתיחה קבועה של מייל, ״אני כותב כדי… / בנוגע ל…״. ing כי זה קורה עכשיו, בזמן הכתיבה.");i++;continue}
  if(w==='have'&&SST.has(i)&&L[i+1]==='a'&&/^(great|good|nice|wonderful|lovely|safe)$/.test(L[i+2]||'')){add('Have a '+L[i+2]+' …','איחול: ״שיהיה לך…״. have בתחילת המשפט, בלי you.');continue}
  if(w==='have'&&!SST.has(i)&&L[i-1]==='and'&&L[i+1]==='a'&&/^(great|good|nice|wonderful|lovely|safe)$/.test(L[i+2]||'')){add('have a '+L[i+2]+' …','איחול: ״שיהיה לך…״, בלי you.');continue}
  if(w==='have'&&i>1&&(MODALS[L[i-2]]||MODC[L[i-2]])&&SUBJ.has(L[i-1])&&isV3(L[i+1]||'')){add(W,raw[i-2]+' + מי + have + צורה שלישית: שאלה על העבר שלא קרה או שלא ידוע. have לא משתנה.');perf=true;continue}
  if(w==='have'&&i>0&&(MODALS[L[i-1]]||(L[i-1]==='not'&&MODALS[L[i-2]]))&&(i===L.length-1||SST.has(i+1))){add(raw[i-1]+' have!',raw[i-1]+' have! = קיצור של '+raw[i-1]+' have done (עשית). על מתנה: ״לא היית צריך!״, תודה מנומסת.');continue}
  if(MODALS[w]||MODC[w]||/^(should|could|would|must|might)'ve$/.test(w)){let k=i+1,neg=false;if(L[k]==='not'){neg=true;k++}const ve=/'ve$/.test(w);
   if(!ve&&L[k]==='have'&&(k===L.length-1||SST.has(k+1))){add(raw.slice(i,k+1).join(' ')+'!',raw.slice(i,k+1).join(' ')+'! = קיצור של '+raw.slice(i,k+1).join(' ')+' done (עשית). על מתנה או טובה: ״לא היית צריך!״, תודה מנומסת.');i=k;continue}
   if(ve||(L[k]==='have'&&(isV3(L[k+1]||'')||(/ly$/.test(L[k+1]||'')&&isV3(L[k+2]||''))))){const m=ve?w.replace(/'ve$/,''):MODC[w]?'would':w==="can't"||w==='cannot'?'can':w==="won't"?'will':w.replace(/n't$/,'');const isNeg=neg||/n't$/.test(w)||w==='cannot';
    const T={should:isNeg?'״לא הייתי צריך…״: עשיתי, וחבל.':'״הייתי צריך…״, ולא עשיתי: חרטה או ביקורת על העבר.',could:isNeg?'לא ייתכן ש…: בטוח שלא קרה.':'הייתה אפשרות, ולא קרתה. או: ״אולי קרה״.',would:isNeg?'״לא הייתי…״, בדמיון על העבר.':'״הייתי…״, בדמיון על העבר (אחרי If + had + V3).',must:'״בטח…״: מסקנה בטוחה על העבר, לפי סימנים.',can:'לא ייתכן ש…: בטוח שלא קרה.',might:isNeg?'״אולי לא…״, על העבר.':'״אולי…״, על העבר.',may:isNeg?'״אולי לא…״, על העבר.':'״ייתכן ש…״, על העבר.'}[m]||'מודאל + have + צורה שלישית: על העבר.';
    const key=ve?W:raw.slice(i,k+1).join(' ');add(key,(ve?W.replace(/'ve$/i,' have')+'. ':'')+key.replace(/'ve$/i,' have')+' + צורה שלישית: '+T+' have לא משתנה, גם עם he או she.');if(!ve)i=k;perf=true;continue}}
  if(((w==='had'||w==="hadn't")||(/^[a-z]+'d$/.test(w)&&L[i+1]!=='better'&&!(['put','cut','hit','hurt','let','set','cost','quit','spread','shut','read','come','become','run'].includes(L[i+1])&&!(IFI>=0&&i>IFI&&!cut(IFI,i))&&WISHI<0)))&&ahead(i)){const ifc=(IFI>=0&&i>IFI)||(WISHI>=0&&i>WISHI)||L[i-1]==='only';add(W,(/'d$/.test(w)?'קיצור של '+W.replace(/['’]d$/i,'')+' had. ':'')+'had + צורה שלישית: '+(ifc?'דמיון על העבר (״אילו…״). בחלק השני would have + צורה שלישית.':'משהו שקרה עוד לפני רגע אחר בעבר.'));perf=true;continue}
  if(REPV>=0&&REPV<i&&!unrealZone(i)&&!UNREAL&&!(IFI>=0&&IFI<REPV)&&L[i+1]!=='have'&&(/^(would|could|couldn't|wouldn't)$/.test(w)||(/^[a-z]+'d$/.test(w)&&!ahead(i)&&L[i+1]!=='better'))){add(W,(/could/.test(w)?'can':'will')+' שזז אחורה אחרי '+L[REPV]+': כך מוסרים מה שנאמר.'+(/^[a-z]+'d$/.test(w)?' (\'d = would)':'')+' אחריו הפועל בבסיס.');continue}
  if(w==='did'&&INDQ>=0&&i>INDQ&&!SUBJ.has(L[i+1]||'')){add(W,'did כאן הוא הפועל עצמו (עשה), בעבר. בשאלה עקיפה אין did של שאלה.');continue}
  if(w==='got'&&i>0&&/^(i've|you've|we've|they've|have|has|he's|she's|it's|haven't|hasn't)$/.test(L[i-1])&&!(i>1&&(MODALS[L[i-2]]||MODC[L[i-2]]))){add(W,L[i+1]==='to'?'have got to = have to: ״חייב״, בדיבור.':'have got = ״יש לי״, בדיבור (בעיקר באנגליה). got כאן הוא הצורה השלישית של get, אבל המשמעות היא בעלות, לא פעולה.');if(L[i+1]==='to')i++;continue}
  if(w==='was'&&L[i+1]==='wondering'){add('was wondering','I was wondering if…: עבר רך, לבקשה מנומסת על עכשיו.');i++;continue}
  /* World 3: passive, unreal if / wish, That's why */
  if(w==="that's"&&L[i+1]==='why'){add("That's why",'בגלל זה: מציג תוצאה של מה שנאמר קודם.');i++;continue}
  if(isV3(w)&&w!=='been'&&/^(get|gets|got|getting)$/.test(L[i-1]||'')&&!(L[i+1]==='to'&&w==='used')){add(W,'get + צורה שלישית: נהיה, נעשה (get lost = ללכת לאיבוד, get married = להתחתן).');continue}
  if(PASJ.has(i)){const b=PP[w];add(W,'הצורה השלישית'+(b?' של '+b:'')+': בסביל היא באה אחרי be, ולא משתנה לפי הזמן.');continue}
  if(/^(am|is|are|was|were|be|isn't|aren't|wasn't|weren't|i'm|you're|we're|they're)$/.test(w)&&!unrealZone(i)){const j=pasAhead(i);if(j>0&&!(/^(am|is|are|isn't|aren't|i'm|you're|we're|they're)$/.test(w)&&/^(closed|broken|tired|lost|done|finished|gone)$/.test(L[j]))){PASJ.add(j);add(W,(qAux(i)||(isQ&&i<=1)?W+' קפץ לפני מה שקרה לו, וכך נוצרת שאלה בסביל. ':'')+(w==='be'?'be + צורה שלישית: סביל. אחרי will, can, must ו־should בא be בבסיס.':'be + צורה שלישית: סביל. חשוב מה נעשה, ולא מי עשה. be לוקח את הזמן.'));continue}}
  if(unrealZone(i)&&(w==='were'||w==="weren't")){add(W,'were בדמיון: גם עם I, he, she, it (If I were you). זה לא עבר, אלא ״אילו…״.');continue}
  if(unrealZone(i)&&w==="didn't"){add(W,"didn't בדמיון: ״אילו לא…״. זה לא עבר אמיתי. אחריו הפועל בבסיס.");continue}
  if(unrealZone(i)&&w==='could'){add(W,'could בדמיון: ״הייתי יכול״, ״היה אפשר״. אחריו הפועל בבסיס.');continue}
  if(unrealZone(i)&&!perf&&((PS[w]&&!BASEV.includes(w))||(/ed$/.test(w)&&w.length>4&&!ADJ.has(w)))){add(W,'הצורה השנייה'+(PS[w]?' של '+PS[w]:'')+': כאן זה לא עבר, אלא דמיון (אחרי if או wish).');continue}
  if((/^[a-z]+'d$/.test(w)||w==='had')&&L[i+1]==='better'){add(W+' better',(w==='had'?'':'קיצור של '+W.replace(/['’]d$/i,'')+' had better. ')+'had better: כדאי מאוד, אחרת תהיה בעיה (אזהרה). ה־\'d כאן הוא had, לא would. אחריו הפועל בבסיס, בלי to'+(L[i+2]==='not'?', ובשלילה not בא מיד אחרי better.':'.'));i++;continue}
  if(BASEV.includes(w)&&(L[i-1]==='better'||(L[i-1]==='not'&&L[i-2]==='better'))){add(W,'צורת בסיס: אחרי had better הפועל בבסיס, בלי to.');continue}
  if(/^(don't|doesn't|didn't)$/.test(w)&&L[i+1]==='have'&&L[i+2]==='to'){add(W+' have to',(w==="didn't"?'לא הייתי חייב (בעבר)':'לא חייב')+': אין צורך, אבל מותר. זה לא mustn\'t, שפירושו ״אסור״.'+(w==="doesn't"?' עם he, she, it: doesn\'t, ו־have נשאר בבסיס.':''));i+=2;continue}
  if(w==='had'&&L[i+1]==='to'&&VTO(i+2)){add('had to','הייתי חייב: העבר של have to, וגם של must (ל־must אין עבר). אחריו הפועל בבסיס.');i++;continue}
  if(MODALS[w]&&!(w==='may'&&/^(in|on|of|since|until|by|next|last|early|late|mid)$/.test(L[i-1]||''))){add(W,(qAux(i)?W+' קפץ לפני מי שעושה, וכך נוצרת שאלה. ':'')+MODALS[w]+'. הצורה לא משתנה לפי מי שעושה (I '+w+', she '+w+'), ואחריה הפועל כמו במילון, בלי to.');continue}
  if(MODC[w]&&!(/'d$/.test(w)&&ahead(i))){add(W,'קיצור של '+MODC[w]+'. '+(/'ll$/.test(w)?'will: עתיד, החלטה או הבטחה.':'would: ״הייתי…״ כשמדמיינים, או דרך מנומסת לבקש (I\'d like).')+' אחריו הפועל כמו במילון.');continue}
  if((w==='have'||w==='has')&&L[i+1]==='to'){add(W+' to','חייב (חובה). אחריו הפועל בבסיס.'+(w==='has'?' has to עם he, she, it.':''));i++;continue}
  if(GT(i)){add('going to','תוכנית או כוונה שכבר החלטת עליה (או תחזית לפי מה שרואים עכשיו). אחריו הפועל בבסיס.');i++;continue}
  if(w==='gonna'){add(W,'gonna: going to בדיבור מהיר. כותבים going to. אחריו הפועל בבסיס.');continue}
  if(w==='used'&&L[i+1]==='to'&&/^(get|gets|got|getting|gotten)$/.test(L[i-1]||'')){add(raw[i-1]+' used to','get used to: להתרגל (תהליך). אחריו שם, או פועל עם ing.');i++;continue}
  if(w==='used'&&L[i+1]==='to'&&L.slice(Math.max(0,i-3),i).some(x=>/^(am|is|are|was|were|be|been|i'm|you're|we're|they're|he's|she's|it's|isn't|aren't|wasn't|weren't)$/.test(x))&&!L.slice(Math.max(0,i-3),i).some(x=>/^(did|didn't)$/.test(x))){add('used to','be used to: ״רגיל ל…״ (זה כבר מוכר). אחריו שם, או פועל עם ing, ולא בסיס.');i++;continue}
  if(w==='used'&&L[i+1]==='to'){add('used to','פעם: הרגל או מצב בעבר שכבר לא קיים. אחריו הפועל בבסיס.');i++;continue}
  if(w==='use'&&L[i+1]==='to'&&L.slice(0,i).some(x=>x==='did'||x==="didn't")){add('use to','used to בשאלה ובשלילה: did לוקח את העבר, ולכן use בלי d.');i++;continue}
  if(AUXC[w]){add(W,'קיצור של '+AUXC[w]+'. קרון have: מסתכלים על הזמן עד עכשיו, בלי רגע מסוים.');perf=true;continue}
  if(BEC[w]){add(W,'קיצור של '+BEC[w]+'. '+(ingAhead(i)?(FUTT?'be כקרון לפני ing, עם זמן בעתיד: תוכנית שכבר נקבעה (פגישה, טיסה).':'be כקרון: אחריו פועל עם ing, ויחד הם אומרים ״עכשיו, בתהליך״.'):gtAhead(i)?'be + going to: '+(w==="i'm"?'am עם I':'are עם you, we, they')+', ואחריו going to.':'be בהווה: '+(w==="i'm"?'am עם I.':'are עם you, we, they.')));continue}
  if(/^(he|she|it|that|who|what)'s$/.test(w)&&ingAhead(i)){add(W,'קיצור של '+W.replace(/['’]s$/i,'')+' is. '+(FUTT?'be כקרון לפני ing, עם זמן בעתיד: תוכנית שכבר נקבעה (פגישה, טיסה).':'be כקרון: אחריו פועל עם ing, ויחד הם אומרים ״עכשיו, בתהליך״.'));continue}
  if(/^(he|she|it|that|who|what)'s$/.test(w)&&gtAhead(i)){add(W,'קיצור של '+W.replace(/['’]s$/i,'')+' is. be + going to: is עם he, she, it, ואחריו going to.');continue}
  if(w==="there's"||(w==='there'&&/^(is|are|was|were|isn't|aren't|wasn't|weren't)$/.test(L[i+1]||''))||(/^(is|are|was|were)$/.test(w)&&L[i+1]==='there'&&isQ)){const k=w==='there'?'there '+raw[i+1]:/^(is|are|was|were)$/.test(w)?W+' there':W;add(k,/^(is|are|was|were)$/.test(w)?'שאלה: ״יש …?״. be קפץ לפני there.':'״יש״ (משהו קיים, נמצא במקום). there is לאחד, there are לרבים, ובעבר there was / there were.');if(w==='there')i++;else if(/^(is|are|was|were)$/.test(w))i++;continue}
  if(w==="it's"&&i===0&&!ahead(i)&&!/^(a|an|my|the|your|his|her|not)$/.test(L[i+1]||'')){add(W,'קיצור של It is. באנגלית משפט חייב נושא, גם כשבעברית אין (״קר״, ״מאוחר״, ״השעה חמש״).');continue}
  if(/^(he|she|it|that|there|what|who|where|how)'s$/.test(w)){const base=W.replace(/['’]s$/i,'');if(ahead(i)&&sHas(i)){add(W,'קיצור של '+base+' has. קרון have (עם he, she, it משתמשים ב־has).');perf=true}else if(ahead(i)&&pasAhead(i)>0){PASJ.add(pasAhead(i));add(W,'קיצור של '+base+' is. be + צורה שלישית: סביל. חשוב מה נעשה, ולא מי עשה.')}else add(W,'קיצור של '+base+' is.'+(/^(he|she|it)$/i.test(base)?' אחריו בא תיאור, שם או מקום, בלי פועל נוסף.':''));continue}
  if((w==='have'||w==='has')&&ahead(i)){const q=i===0||['long','what','when','where','who','how','why'].includes(L[i-1]);add(W,q?'הקרון הראשון קפץ לפני מי שעושה, וכך נוצרת שאלה. have אומר ״עד עכשיו״.':'קרון have: מחבר את העבר להווה.');perf=true;continue}
  if(w==="haven't"||w==="hasn't"){add(W,'קיצור של '+(w==="haven't"?'have':'has')+' not. בשלילה not נכנס מיד אחרי קרון have.');perf=true;continue}
  if(w==='never'){add(W,ahead(i)?'אף פעם. כבר שלילית, ולכן בלי not. נכנסת בין have לבין הצורה השלישית.':'אף פעם. כבר שלילית, ולכן בלי don\'t. באה לפני הפועל, ועם he או she הפועל שומר על ה־s.');continue}
  if(FREQ[w]){add(W,FREQ[w]+'. המקום שלו קבוע: לפני פועל רגיל (I '+w+' drink), אבל אחרי am, is, are (I\'m '+w+' tired).');continue}
  if(w==='ever'){add(W,isQ?'אי פעם, מתישהו. באה בשאלות על ניסיון, לפני הצורה השלישית.':L.slice(0,i).some(x=>SUPR[x]||x==='most'||x==='least')?'אי פעם: אחרי ״הכי״ (the best … I\'ve ever …), מכל מה שקרה עד עכשיו. באה לפני הצורה השלישית.':'אי פעם, מתישהו. באה לפני הצורה השלישית.');continue}
  if(w==='already'){add(W,'כבר: משהו שקרה לפני עכשיו.');continue}
  if(w==='been'&&perf){const k1=/ly$/.test(L[i+1]||'')&&isV3(L[i+2]||'')?i+2:i+1,nx=L[k1]||'';if(isV3(nx)&&!ADJ.has(nx)&&nx!=='been'){add(W,'been + צורה שלישית: סביל עם have (נעשה, והתוצאה חשובה עכשיו).');PASJ.add(k1)}else if(nx==='to')add('been to','הצורה השלישית של be. been to פירושו ״ביקרת שם וחזרת״.');else if(/ing$/.test(nx)&&nx.length>4){add(W,'הצורה השלישית של be. אחרי have חייבת לבוא צורה שלישית.');add(raw[i+1],L[i-1]==='have'&&(MODALS[L[i-2]]||(L[i-2]==='not'&&MODALS[L[i-3]]))?'ing אחרי '+raw[i-2]+' have been: באמצע פעולה באותו רגע בעבר (״אולי היה באמצע…״).':'הסיומת ing אומרת שהפעולה עדיין בתהליך ונמשכת עד עכשיו.');i++}else if(ADJ.has(nx)){add(W,'הצורה השלישית של be. אחרי have חייבת לבוא צורה שלישית.');add(raw[i+1],'תואר שמתאר מצב. מצב לא בא עם ing, ולכן been ואחריו המצב.');i++}else add(W,'הצורה השלישית של be. אחרי have חייבת לבוא צורה שלישית.');perf=false;continue}
  if(perf&&isV3(w)){add(W,(PP[w]?'הצורה השלישית של '+PP[w]+'.':'הצורה השלישית של פועל רגיל (מוסיפים ed).')+' אחרי have תמיד באה הצורה השלישית.'+(w==='gone'&&L[i+1]==='to'&&!/^(sleep|bed)$/.test(L[i+2]||'')?' gone to פירושו שנסע ועדיין שם.':'')+(w==='had'?' had היא הצורה השלישית של have, ולכן have had.':''));perf=false;continue}
  if(w==='did'||w==="didn't"){add(W,w==='did'?'did מסמן שהשאלה על העבר. הוא קפץ לפני מי שעושה, ולכן הפועל אחריו כמו במילון, ולא בעבר.':'קיצור של did not: ״לא״ על העבר. העבר כבר נמצא ב־did, ולכן הפועל אחריו כמו במילון.');continue}
  if(w==='was'||w==='were'){add(W,ingAhead(i)?'be בעבר, כקרון לפני ing: באמצע, בתהליך, ברגע מסוים בעבר.':L[i+1]==='born'?'be בעבר, כי ״להיוולד״ באנגלית הוא be born.':qAux(i)?W+' קפץ לפני מי שעושה: שאלה בעבר עם be, בלי did.':'be בעבר פשוט: '+(w==='was'?'was עם I, he, she, it.':'were עם you, we, they.'));continue}
  if(w==="wasn't"||w==="weren't"){add(W,'קיצור של '+(w==="wasn't"?'was':'were')+' not. שלילה עם be בעבר: not אחרי be, בלי did.');continue}
  if(w==='born'){add(W,'נולד. באנגלית be born, ולכן I was born ולא I born.');continue}
  if(/ing$/.test(w)&&w.length>4&&L[i-1]==='to'&&L[i-2]==='used'){add(W,'ing אחרי used to (״רגיל ל…״): to כאן היא מילת יחס, ולכן אחריה ing ולא בסיס.');continue}
  if(/ing$/.test(w)&&w.length>4&&(!NOTING.has(w)||(ALSOV.has(w)&&BEW.test(L[i-1]||'')))&&ingBefore(i)){const pb=/^(was|were|wasn't|weren't)$/.test(ingBefore(i));add(W,!pb&&FUTT?'הסיומת ing אחרי be, עם זמן בעתיד: תוכנית שכבר נקבעה.':'הסיומת ing אחרי be: הפעולה בתהליך'+(pb?' באותו רגע בעבר.':', עכשיו או בתקופה הזאת.'));continue}
  /* questions and negatives with do and be */
  if((w==='do'||w==='does')&&qAux(i)){add(W,w==='do'?'do קפץ לפני מי שעושה, וכך נוצרת שאלה. צריך אותו כי הפועל כאן הוא פועל רגיל, ולא am, is או are. הוא לא מתורגם לעברית, והפועל שאחריו נשאר כמו במילון.':'הצורה של do עם he, she, it. הוא קפץ לפני מי שעושה, וכך נוצרת שאלה. ה־s כבר נמצאת בתוכו, ולכן הפועל אחריו בלי s.');continue}
  if(w==='do'&&DOQ&&i>0&&L.slice(0,i).some(x=>x==='do'||x==='does')){add(raw[i-1]+' '+W,'כאן do הוא הפועל ״לעשות״ עצמו, בצורת בסיס. ה־do הראשון הוא הקרון.');continue}
  if(w==="don't"&&L[i+1]==='think'&&L[i-1]==='i'){add("I don't think","I don't think + משפט: ״אני לא חושב ש…״. השלילה עוברת ל־think, והמשפט שאחריו חיובי (I don't think he'll come).");i++;continue}
  if(w==="don't"||w==="doesn't"){if(w==="don't"&&L[i-1]==='why'&&isQ)add("Why don't you","״למה שלא…״: הצעה, או שאלה למה משהו לא קורה.");else add(W,w==="don't"?'קיצור של do not: ״לא״ לפני פועל רגיל, עם I, you, we, they. הפועל שאחריו נשאר כמו במילון.':'קיצור של does not: ״לא״ לפני פועל רגיל, עם he, she, it. ה־s כבר נמצאת ב־does, ולכן הפועל אחריו בלי s.');continue}
  if(/^(am|is|are)$/.test(w)&&ingAhead(i)){add(W,qAux(i)?'be קפץ לפני מי שעושה, וכך נוצרת שאלה. אחריו פועל עם ing: '+(FUTT?'תוכנית שכבר נקבעה.':'בתהליך, עכשיו.'):(FUTT?'be כקרון לפני ing, עם זמן בעתיד: תוכנית שכבר נקבעה (פגישה, טיסה).':'be כקרון: אחריו פועל עם ing, ויחד הם אומרים ״עכשיו, בתהליך״.'));continue}
  if(/^(am|is|are)$/.test(w)&&gtAhead(i)){add(W,(qAux(i)?'be קפץ לפני מי שעושה, וכך נוצרת שאלה. ':'')+'be + going to: am, is, are לפי מי שעושה.');continue}
  if(/^(am|is|are)$/.test(w)){add(W,qAux(i)?w+' קפץ לפני מי שעושה, וכך נוצרת שאלה. אין כאן פועל אחר, ולכן לא צריך do.':w==='am'?'הצורה של be (להיות) עם I. בעברית אין כאן מילה, ובאנגלית היא חובה.':w==='is'?'הצורה של be (להיות) עם he, she, it, או עם אדם אחד או דבר אחד. בעברית אין כאן מילה, ובאנגלית היא חובה.':'הצורה של be (להיות) עם you, we, they, או עם כמה אנשים או דברים. בעברית אין כאן מילה, ובאנגלית היא חובה.');continue}
  if(w==="isn't"||w==="aren't"){add(W,'קיצור של '+(w==="isn't"?'is':'are')+' not: ״לא״ לפני תיאור, מקום, או פועל עם ing. בלי do.');continue}
  if(w==='not'&&/^(am|is|are|i'm|you're|we're|they're|he's|she's|it's)$/.test(L[i-1]||'')){add('not','״לא״. אחרי am, is, are הוא בא מיד, בלי do (I\'m not tired).');continue}
  if(i===0&&w==='when'&&!isQ){add('When',FUTW?'When + הווה: ״כש…״ בעתיד. אחרי when בלי will; will בא בחלק השני.':'״כש…״, ״כאשר״: מחבר שני חלקים של משפט.');continue}
  if(i===0&&QW.has(w)&&isQ){const nx=L[i+1]||'';
   if(w==='how'&&nx==='long'){add('How long',PERF?'כמה זמן (משך). בתשובה באים for או since.':'כמה זמן (משך).');i++;continue}
   if(w==='how'&&/^(old|much|many|often)$/.test(nx)){add('How '+raw[i+1],{old:'בן כמה: שאלה על גיל, עם be.',much:'כמה: לדברים שלא סופרים (כסף, זמן).',many:'כמה: לדברים שסופרים (ילדים, שפות, שעות).',often:'כמה פעמים, באיזו תדירות.'}[nx]);i++;continue}
   if(w==='what'&&(nx==='time'||nx==='kind')){add(nx==='time'?'What time':'What kind of',nx==='time'?'באיזו שעה. אחריו הקרון שקופץ (do או be).':'איזה סוג.');i++;continue}
   if(w==='when'&&(PERF||/^(did|was|were)$/.test(nx))){add(W,'שאלה על נקודה בזמן, ולכן תמיד עבר פשוט.');continue}
   if(nx!=='did'&&nx!=='had'&&((w==='who'||w==='what')&&/ed$/.test(nx)||((w==='who'||w==='what')&&PS[nx]))){add(W,(w==='who'?'מי':'מה')+'. כאן מילת השאלה היא מי שעושה, ולכן בלי did, והפועל בעבר.');continue}
   if((w==='who'||w==='what')&&S3B[nx]&&nx!=='does'&&nx!=='has'){add(W,(w==='who'?'מי':'מה')+'. כאן מילת השאלה היא מי שעושה, ולכן בלי do, והפועל עם s.');continue}
   add(W,{where:'איפה, וגם לאן.',what:'מה.',when:'מתי.',why:'למה.',how:'איך.',who:'מי.',which:'איזה, מתוך כמה אפשרויות.'}[w]+' מילת השאלה פותחת את המשפט. אחריה המילה שקפצה קדימה (is, are, do, did, can…), ורק אז מי שעושה.');continue}
  /* quantities: some, any, no, much, many, a lot of, a few, a little, too, enough */
  if(w==='how'&&/^(much|many)$/.test(L[i+1]||'')){add('how '+raw[i+1],L[i+1]==='much'?'כמה: לדברים שלא סופרים (כסף, זמן), וגם מחיר.':'כמה: לדברים שסופרים, ואחריו רבים.');i++;continue}
  if(w==='some'){add(W,isQ?'some בשאלה: הצעה או בקשה, כשמצפים לתשובה ״כן״ (Would you like some…?).':'some: קצת, כמה, בלי מספר מדויק. במשפט חיובי. לפני רבים (some apples) או לפני דבר שלא סופרים (some water).');continue}
  if(w==='any'){const neg=L.some(x=>/n't$/.test(x)||x==='not'||x==='never'||x==='cannot');add(W,neg?'any בשלילה, במקום some: not + any = אין.':(isQ||(IFI>=0&&i>IFI))?'any בשאלה, במקום some: שואלים אם יש בכלל.':'any במשפט חיובי: כל … שהוא, מה שתרצה (any time).');continue}
  if(SOMEW[w]){const neg=L.some(x=>/n't$/.test(x)||x==='not'||x==='never'||x==='cannot');const k=w.slice(0,2);add(W,SOMEW[w]+'. '+(k==='so'?'some + thing, one, where: במשפט חיובי, ובהצעה או בבקשה.':k==='an'?(neg?'any + …: בשלילה, במקום some.':isQ?'any + …: בשאלה, במקום some.':(IFI>=0&&i>IFI)?'any + …: אחרי if, כמו בשאלה.':'any + …: במשפט חיובי, ״כל … שהוא״.'):'כבר שלילי, ולכן הפועל חיובי, בלי not.'+(S3B[L[i+1]||'']?' ומתנהג כמו he: הפועל אחריו עם s.':'')));continue}
  if(w==='no'&&i>0&&L[i+1]&&!/^(one|longer|problem|idea)$/.test(L[i+1])){add('no','no + שם: אין בכלל (כמו not any). הפועל נשאר חיובי, בלי not.');continue}
  if(w==='none'){add(W,'אף אחד, כלום: תשובה לבד, בלי שם אחריה.');continue}
  if(w==='a'&&L[i+1]==='lot'){if(L[i+2]==='of'){add('a lot of','הרבה, לשני הסוגים (a lot of people, a lot of time). הכי טבעי במשפט חיובי, ובלי of אי אפשר לפני שם.');i+=2}else{add('a lot',CMPR[L[i+2]||'']||L[i+2]==='more'?'a lot לפני השוואה: הרבה יותר.':'a lot לבד, בסוף המשפט: הרבה, מאוד (Thanks a lot).');i++}continue}
  if(w==='lots'&&L[i+1]==='of'){add('lots of','הרבה (כמו a lot of, יומיומי).');i++;continue}
  if(w==='a'&&L[i+1]==='few'){if(L[i+2]==='more'){add('a few more','עוד כמה (לדברים שסופרים).');i+=2}else{add('a few','כמה, מעט אבל יש. לפני רבים שסופרים (a few minutes).');i++}continue}
  if(w==='a'&&L[i+1]==='little'){if(L[i+2]==='more'){add('a little more','עוד קצת (לדברים שלא סופרים).');i+=2}else if(CMPR[L[i+2]||'']){add('a little','a little לפני השוואה: קצת יותר (a little louder).');i++}else{add('a little','קצת, מעט אבל יש. לדברים שלא סופרים (a little sugar, a little French).');i++}continue}
  if(w==='a'&&L[i+1]==='bit'){add('a bit',CMPR[L[i+2]||'']||L[i+2]==='more'?'a bit לפני השוואה: קצת יותר (a bit cheaper).':'קצת.');i++;continue}
  if(w==='few'){add(W,'few בלי a: מעט מדי, כמעט אין (נשמע שלילי). עם a (a few) המשמעות חיובית: כמה.');continue}
  if(w==='too'){if(/^(much|many)$/.test(L[i+1]||'')){add('too '+raw[i+1],'יותר מדי: too much לדברים שלא סופרים, too many לדברים שסופרים.'+(i+1===L.length-1?' כאן לבד, בסוף המשפט.':''));i++}else if(i===L.length-1)add(W,'too בסוף המשפט: גם (Me too).');else add(W,'too + תיאור: יותר מדי, ולכן יש בעיה (too expensive). לא too much expensive.');continue}
  if(w==='enough'){const pv=L[i-1]||'',nx=L[i+1];const verbish=/^(have|has|had|got|need|needs|not|is|are|was|were|there's|isn't|aren't|eat|sleep|know|do|don't|doesn't|get|enough)$/.test(pv);if(i>0&&!verbish&&(!nx||nx==='to'||nx==='for'))add(W,'enough אחרי תיאור: מספיק (big enough). בא אחרי התיאור, לא לפניו.');else if(!nx)add(W,'מספיק (לבד, בלי שם).');else add(W,'enough + שם: מספיק (enough time, enough chairs).');continue}
  if(w==='much'){if(L[i-1]==='very'||L[i-1]==='so')add(L[i-1]+' much',L[i-1]+' much: מאוד (בסוף משפט, או אחרי פועל).');else if(CMPR[L[i+1]||'']||/^(more|less)$/.test(L[i+1]||''))add(W,'much לפני השוואה: הרבה יותר (much better). לא very.');else add(W,'much: הרבה, לדברים שלא סופרים (time, money). בעיקר בשאלה ובשלילה; במשפט חיובי a lot of.');continue}
  if(w==='many'){add(W,i===0?'Many בתחילת משפט: הרבה, לדברים שסופרים. קצת רשמי; בדיבור גם A lot of.':'many: הרבה, לדברים שסופרים (ברבים). בעיקר בשאלה ובשלילה; במשפט חיובי גם a lot of.');continue}
  /* comparisons: than, -er, more, as … as, the -est, the most */
  if(w==='than'){add(W,'than: ״מ…״ בהשוואה (bigger than). לא from ולא then.');continue}
  if(w==='as'&&L[i+1]!=='soon'&&(L[i+2]==='as'||L[i+3]==='as')){add('as … as',(L[i-1]==='not'?'not as … as: פחות מ… (לא … כמו).':'as … as: כמו, שני הדברים שווים.')+' באמצע בא התיאור בצורה הרגילה, בלי er.');continue}
  if(w==='one'&&L[i+1]==='of'&&L[i+2]==='the'){add('one of the …','אחד מתוך כמה: אחריו בא שם ברבים (one of the best restaurants).');i+=2;continue}
  if(w==='later'&&L[i+1]!=='than'){add(W,'אחר כך, מאוחר יותר.');continue}
  if(w==="let's"){add("Let's","Let's = let us: בוא נ…, הצעה לעשות משהו יחד. אחריו הפועל בבסיס.");continue}
  if(CMPR[w]&&L[i-1]!=='the'){const b=CMPR[w];add(W,'״יותר '+'…״: צורת ההשוואה של '+b+'. '+cmpHow(b,'er'));continue}
  if(SUPR[w]&&(L[i-1]==='the'||POSS.has(L[i-1]||''))){const b=SUPR[w];add((L[i-1]==='the'?'the ':'')+W,'״הכי…״: הצורה של '+b+' כשאין יותר ממנו. '+cmpHow(b,'est')+(L[i-1]==='the'?' לפני ״הכי״ תמיד the.':' עם '+L[i-1]+' (״שלי״, ״שלך״) בלי the.'));continue}
  if(w==='more'){add(W,LONGADJ.test(L[i+1]||'')?'more + מילה ארוכה: יותר (more expensive). מילה קצרה מקבלת er במקום more.':'more: יותר, עוד (more water, more time), או לבד אחרי פועל (I like it more).');continue}
  if((w==='most'||w==='least')&&L[i-1]==='the'){add('the '+W,w==='least'?'the least: הכי פחות (ההפך של the most).':LONGADJ.test(L[i+1]||'')?'the most + מילה ארוכה: הכי (the most expensive). מילה קצרה מקבלת est.':'the most: הכי הרבה.');continue}
  if(w==='most'){add(W,'most בלי the: רוב (most people).');continue}
  if(w==='less'){add(W,'less: פחות (לדברים שלא סופרים, או לפני תיאור).');continue}
  /* World 4: reported speech, indirect questions, softeners, email and presentation phrases, data */
  if(w==='if'&&L[i-1]==='what'){add('What if','What if + עבר: ״מה אם…?״, הצעה רכה או שאלה של דמיון. העבר כאן לא עבר, אלא ריכוך. אפשר גם הווה: What if we wait?');WHATIF=i;continue}
  if(WHATIF>=0&&i>WHATIF+1&&i<=WHATIF+4&&!WHATIFV&&(PS[w]||(/ed$/.test(w)&&w.length>3)||w==='had')){WHATIFV=true;add(W,'צורה שנייה אחרי What if: מרככת את ההצעה, ולא מדברת על עבר.');continue}
  if(w==='if'&&L[i-1]==='wondering'){add(W,'if כאן = ״האם״. אחרי I was wondering if בא בדרך כלל could או would, לבקשה רכה.');continue}
  if(w==='if'&&L[i-1]==='know'&&L[i-2]==='me'&&L[i-3]==='let'){add(W,'Let me know if…: ״תעדכן אותי אם…״. אחרי if הווה (if you have).');continue}
  if(w==='if'&&/^(possible|necessary|needed|so|not)$/.test(L[i+1]||'')&&(i===L.length-2||SST.has(i+2))){add('if '+raw[i+1],'״אם '+({possible:'אפשר',necessary:'צריך',needed:'צריך',so:'כן',not:'לא'})[L[i+1]]+'״: קיצור מנומס, בלי נושא ופועל.');i++;continue}
  if(w==='sorry'&&L[i+1]==='to'){add('Sorry to + פועל','Sorry to bother you: ״סליחה שאני מטריד״. to + פועל בבסיס, על מה שאני עושה עכשיו.');continue}
  if((w==='sorry'||w==='apologies'||w==='apologize'||w==='apologise')&&L[i+1]==='for'){add(W+' for',W.toLowerCase()==='sorry'?'Sorry for + שם או ing: ״סליחה על…״ (Sorry for the delay, Sorry for missing your call).':'התנצלות רשמית: '+W+' for + שם או ing. במייל נשמע מקצועי יותר מ־sorry.');i++;continue}
  if(/ing$/.test(w)&&L[i-1]==='for'&&/^(sorry|thanks|thank|you|apologies|apologize)$/.test(L[i-2]||'')){add(W,'ing אחרי for: אחרי מילת יחס הפועל בא עם ing.');continue}
  if(w==='following'&&SST.has(i)&&!/^up$/.test(L[i+1]||'')){add('Following …','Following + שם: ״בהמשך ל…״, פתיחה מקצועית במייל (Following our conversation).');continue}
  if(w==='checking'&&L[i+1]==='in'){add('checking in','check in: ״רק בודק מה המצב״. בדרך כלל: Just checking in.');i++;continue}
  if(w==='hesitate'&&L[i+1]==='to'){add("don't hesitate to","Please don't hesitate to + פועל: ״אל תהסס ל…״, סיום מנומס במייל.");i++;continue}
  if(w==='please'&&/^[a-z]+$/.test(L[i+1]||'')&&BASEV.includes(L[i+1])&&!/^(do|don't)$/.test(L[i+1])&&!(L[i+1]==='find'&&L[i+2]==='attached')){add('Please + '+raw[i+1],'Please + פועל בבסיס: בקשה מנומסת, בלי you.');if(!COLF[L[i+1]]&&!PV.some(v=>v.f.has(L[i+1])&&L[i+2]===v.p[0]))i++;continue}
  if(w==='feel'&&L[i+1]==='free'&&L[i+2]==='to'){add('Feel free to','״אתם מוזמנים ל…״: הזמנה חופשית, בלי לחץ. אחריו הפועל בבסיס.');i+=2;continue}
  if(w==='in'&&L[i+1]==='other'&&L[i+2]==='words'){add('In other words','״במילים אחרות״: אומרים שוב את הרעיון, בפשטות.');i+=2;continue}
  if(w==='would'&&L[i+1]==='it'&&L[i+2]==='be'&&L[i+3]==='possible'){add('Would it be possible to…?','״יהיה אפשר…?״: בקשה רכה מאוד, בלי ״אתה״. אחרי to הפועל בבסיס.');i+=3;continue}
  if(w==='grateful'&&L[i+1]==='if'){add('grateful if',"I'd be grateful if you could…: ״אהיה אסיר תודה אם…״. רשמי ומנומס.");i++;continue}
  if(w==='possibly'){add(W,'possibly בבקשה: מרכך מאוד, ״יש סיכוי ש…?״. בא אחרי you או I.');continue}
  if(w==='quite'&&L.slice(0,i).some(x=>/^(not|don't|didn't|isn't|wasn't|doesn't|aren't|weren't|won't|can't)$/.test(x))&&!/^(not|don't|didn't|isn't|wasn't|doesn't)$/.test(L[i-1]||'')){add(W,'quite בשלילה: ״לא בדיוק…״. מרכך את המחלוקת.');continue}
  if(w==='quite'&&!/^(a|an)$/.test(L[i+1]||'')&&!/^(not|don't|didn't|isn't|wasn't|doesn't)$/.test(L[i-1]||'')){add(W,'quite + תיאור: ״די…״, ״למדי״ (quite urgent).');continue}
  if(w==='number'&&L[i+1]==='of'&&L[i-1]==='the'){add('the number of','״מספר ה…״: אחריו רבים (users), אבל הפועל ביחיד, כי מדובר במספר אחד (the number is).');i++;continue}
  if(/^(twice|three|four|half)$/.test(w)&&(L[i+1]==='as'||(L[i+1]==='times'&&L[i+2]==='as'))){add(W+(L[i+1]==='times'?' times':'')+' as … as','״פי '+({twice:'שניים',three:'שלושה',four:'ארבעה',half:'חצי'})[w]+'״: מכפיל את ההשוואה. באמצע תיאור או many / much.');if(L[i+1]==='times')i++;continue}
  if(/^(shows|show|showed)$/.test(w)&&/^(chart|graph|slide|table|data|map|survey|report|study)$/.test(L[i-1]||'')){add(W,w==='shows'?'shows: ״מראה…״. show עם s, כי הנושא אחד (the chart, the data).':'show: להראות, להציג.');continue}
  if(w==='to'&&i>1&&/^(great|nice|good|possible|hard|easy|important|better|difficult|impossible|lovely|fun)$/.test(L[i-1])&&BASEV.includes(L[i+1]||'')&&/^(is|was|be|it's|that's|would|will)$/.test(L[i-2]||'')){add(raw[i-1]+' to + פועל',"תיאור + to + פועל: ״"+({great:'נהדר',nice:'נעים',good:'טוב',possible:'אפשר',hard:'קשה',easy:'קל',important:'חשוב',better:'עדיף',difficult:'קשה',impossible:'אי אפשר',lovely:'נעים',fun:'כיף'})[L[i-1]]+" ל…״. זו לא מטרה, אלא חלק מהתיאור.");continue}
  if(w==='as'&&/^(we|you|i)$/.test(L[i+1]||'')&&/^(discussed|mentioned|know|agreed|said|requested|asked|promised)$/.test(L[i+2]||'')){add('As '+raw[i+1]+' '+raw[i+2],'״כפי ש…״: מפנה למה ששני הצדדים כבר יודעים. As you know = כפי שאתה יודע.');i+=2;continue}
  if(/^(said|says)$/.test(w)&&i>0&&(clauseAhead(i+1)||/^[A-Z]/.test(raw[i+1]||''))){add(W,w==='says'?'says + משפט: מוסרים מה מישהו אומר עכשיו. בהווה הזמן לא זז.':'said + משפט: מוסרים מה נאמר. אחרי said הזמן זז צעד אחורה (is ← was, will ← would), אלא אם זה עדיין נכון. say בלי מי.');continue}
  if(w==='that'&&i>0&&i<L.length-1&&!SST.has(i+1)&&(clauseAhead(i+1)||/^(the|a|an)$/.test(L[i+1]))&&(/^(said|explained|mentioned|admitted|complained|promised|agreed|realized|thought|knew|confirm|confirmed|think|know|hope|believe|reminder|sure|suggest|suggests|seem|seems|appear|appears|indicate|indicates|likely|unlikely|clear|true|show|shows|mean|means|feel|realize|understand|possible|obvious|noticed|found|learned|heard|says|aware|worried|afraid|out|agree|agrees|agreed|assuming|assume|believe|believes)$/.test(L[i-1])||(/^(me|you|him|her|us|them)$/.test(L[i-1])&&/^(told|warned|reminded|promised|showed)$/.test(L[i-2]||'')))){add(W,'that אחרי '+raw[i-1]+': ״ש…״, מחבר את מה שנאמר או נחשב. אפשר גם בלי that.');continue}
  if(/^(told|tell|tells)$/.test(w)&&i>0&&/^(me|you|him|her|us|them)$/.test(L[i+1]||'')&&clauseAhead(i+2)){add(W+' '+raw[i+1],'tell + מי + משפט: מוסרים מה נאמר למישהו. tell עם מי, say בלי מי.');i++;continue}
  if(i>0&&!SST.has(i)&&QW.has(w)&&w!=='which'&&(/^(asked|ask|asks|asking|wonder|wondered|know|knew|remember|sure|understand|explain|explained|idea|check|decide|decided|is)$/.test(L[i-1]||'')||(/^(me|you|him|her|us|them)$/.test(L[i-1]||'')&&/^(asked|ask|tell|told|show|showed)$/.test(L[i-2]||'')))){const k=w==='how'&&/^(much|many|long|old|often)$/.test(L[i+1]||'')?2:1;const kk=raw.slice(i,i+k).join(' ');add(kk,'שאלה עקיפה או מדווחת: אחרי '+kk+' בא סדר רגיל (נושא ואז פועל), בלי do ובלי היפוך.');INDQ=i;i+=k-1;continue}
  if((w==='if'||w==='whether')&&(/^(asked|ask|asks|asking|wonder|wondered|know|check|sure|see|is|isn't)$/.test(L[i-1]||'')||(/^(me|you|him|her|us|them)$/.test(L[i-1]||'')&&/^(asked|ask)$/.test(L[i-2]||'')))){add(W,W.toLowerCase()+' כאן = ״האם״: שאלה מדווחת או עקיפה. אחריו סדר רגיל, נושא ואז פועל.');continue}
  if(w==='mind'&&/ing$/.test(L[i+1]||'')){add('mind + ing','Would you mind + ing: ״אכפת לך…?״. אחרי mind בא ing, לא to. ״לא אכפת לי״ = Not at all.');i++;continue}
  if(w==='mind'&&L[i+1]==='if'){add('mind if','Would you mind if I + עבר (opened)? / Do you mind if I + הווה (open)?: ״אכפת לך אם…?״. העבר אחרי Would you mind if הוא נימוס, לא עבר אמיתי.');i++;continue}
  if(w==='afraid'&&i>0&&(SUBJ.has(L[i+1]||'')||/^[a-z]+'(s|re|m)$/.test(L[i+1]||'')||/^(there's|not)$/.test(L[i+1]||''))){add(W,"I'm afraid + משפט: ״לצערי…״, ולא פחד. מרכך סירוב או חדשות לא נעימות.");continue}
  if((w==='look'||w==='looking')&&L[i+1]==='forward'&&L[i+2]==='to'){add('look forward to','מחכה ל…, מצפה ל…. to כאן מילת יחס, ולכן אחריו שם או ing (to hearing).');i+=2;continue}
  if(/ing$/.test(w)&&L[i-1]==='to'&&L[i-2]==='forward'){add(W,'ing אחרי look forward to: to כאן מילת יחס.');continue}
  if(w==='appreciate'&&L[i+1]==='it'&&L[i+2]==='if'){add('appreciate it if',"I'd appreciate it if you could…: ״אודה לך אם…״. ה־it חובה, ואחרי if בא could או עבר, לנימוס.");i+=2;continue}
  if((w==='following'||w==='follow')&&L[i+1]==='up'){add(W+' up','follow up (on): מעקב, תזכורת מנומסת במייל.');i++;continue}
  if(w==='find'&&L[i+1]==='attached'){add('find attached','Please find attached: ״מצורף…״, ביטוי קבוע במייל.');i++;continue}
  if(w==='in'&&L[i+1]==='advance'){add('in advance','מראש: Thanks in advance = תודה מראש. בלי the.');i++;continue}
  if((w==='thanks'||w==='thank')&&(L[i+1]==='for'||(L[i+1]==='you'&&L[i+2]==='for'))){const k=L[i+1]==='for'?1:2;add(raw.slice(i,i+k+1).join(' '),'Thanks for / Thank you for + שם או ing: תודה על…. אחרי for בא ing (for helping).');i+=k;continue}
  if(w==='to'&&L[i+1]==='sum'&&L[i+2]==='up'){add('To sum up','לסיכום: פותח את הסיכום בסוף מצגת.');i+=2;continue}
  if(w==='move'&&L[i+1]==='on'&&L[i+2]==='to'){add('move on to','לעבור הלאה ל…: מעבר בין חלקים במצגת.');i+=2;continue}
  if(w==='get'&&L[i+1]==='back'&&L[i+2]==='to'){add('get back to','לחזור אל מישהו, עם תשובה.');i+=2;continue}
  if(w==='as'&&L[i+1]==='you'&&L[i+2]==='can'&&L[i+3]==='see'){add('As you can see','כפי שאפשר לראות: מפנה את הקהל לשקף או לגרף.');i+=3;continue}
  if(w==='as'&&/^(mentioned|discussed)$/.test(L[i+1]||'')){add('As '+raw[i+1],'״כפי ש…״: מפנה למה שכבר נאמר, בלי להאשים.');i++;continue}
  if(/^(agree|agrees|disagree)$/.test(w)){add(W,W.toLowerCase().replace(/s$/,'')+' הוא פועל: I agree, I don\'t agree (בלי am). agree with + מי.');continue}
  if(w==='quite'&&/^(not|don't|didn't|isn't|wasn't|doesn't)$/.test(L[i-1]||'')){add('not quite','לא ממש: מרכך מחלוקת.');continue}
  if(w==='by'&&(/^\d/.test(L[i+1]||'')||/^(half|a|an|ten|twenty|fifty)$/.test(L[i+1]||''))&&L.slice(Math.max(0,i-3),i).some(x=>/^(rose|fell|dropped|grew|increased|decreased|up|down|went|risen|fallen)$/.test(x))){add('by','by + מספר: בכמה השתנה (rose by 20%).');continue}
  if(w==='to'&&(/^\d/.test(L[i+1]||'')||/^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|twenty|thirty|fifty|hundred)$/.test(L[i+1]||''))&&L.slice(Math.max(0,i-4),i).some(x=>/^(rose|fell|dropped|grew|increased|decreased|up|down|went|from)$/.test(x))){add('to','to + מספר: לאן הגיע בסוף (fell to 500).');continue}
  if(/^(increase|rise|drop|decrease|fall|growth)$/.test(w)&&L[i+1]==='in'&&i>0&&/^(a|an|the|sharp|slight|steady|big|small|huge)$/.test(L[i-1])){add(W+' in','שם + in: עלייה ב… / ירידה ב… (לא of).');i++;continue}
  if(w==='slightly'&&(/ly$/.test(L[i+1]||'')||isV3(L[i+1]||''))){add(W,'slightly: ״קצת״. מרכך את המילה שאחריו (slightly differently = קצת אחרת).');continue}
  if(/^(sharply|slightly|steadily|gradually|dramatically|significantly|partly)$/.test(w)){add(W,'תואר פועל: איך או כמה, ובא אחרי הפועל. לפני שם בא תיאור (a sharp rise).');continue}
  /* World 3: just, still, conditions, asking others, let / make / help, relative clauses, connectors */
  if(w==='just'){const nx=L[i+1]||'';add(W,PERF&&!isQ?'just: הרגע. נכנס בין have לבין הצורה השלישית.':PERF?'just: הרגע.':(PS[nx]&&!BASEV.includes(nx))?'just + עבר פשוט: הרגע (נפוץ בדיבור אמריקאי).':'just: רק, פשוט.');continue}
  if(w==='still'){add(W,/^(haven't|hasn't)$/.test(L[i+1]||'')?'still haven\'t: עדיין לא, ומתחיל להיות מאוחר. still בא לפני haven\'t.':'still: עדיין, משהו שנמשך. בא לפני הפועל הרגיל, ואחרי be.');continue}
  if(w==='if'&&IFI===i&&L.slice(i+1,i+5).some((x,k)=>(x==='had'||x==="hadn't"||/^[a-z]+'d$/.test(x))&&isV3(L[i+2+k]||'')&&!cut(i,i+1+k))){add(W,'If + had + צורה שלישית: דמיון על העבר, שכבר לא ישתנה. בחלק השני would have + צורה שלישית.');continue}
  if(w==='if'){add(W,UNREAL?'If + עבר: דמיון, לא אמיתי עכשיו. בחלק השני would (\'d) + בסיס. אחרי if בלי would.':FUTW?'If + הווה: תנאי אמיתי. בחלק השני will (או ציווי). אחרי if בלי will, גם כשמדברים על העתיד.':'if: אם. אחרי if בא הווה, גם כשמדברים על העתיד.');continue}
  if(w==='unless'){add(W,'unless = if not: ״אלא אם כן״. אחריו הווה, בלי will ובלי not.');continue}
  if(w==='wish'||w==='wishes'){add(W,'wish: הלוואי. אחריו עבר (I wish I had…): משהו שלא קיים עכשיו. לתקווה אמיתית: hope.');continue}
  if(w==='as'&&L[i+1]==='soon'&&L[i+2]==='as'){add('as soon as','ברגע ש…: אחריו הווה, גם כשמדברים על העתיד (בלי will).');i+=2;continue}
  if(/^(until|after|before)$/.test(w)&&FUTW&&i>0&&SUBJ.has(L[i+1]||'')){add(W,W+' + הווה, בעתיד: כמו אחרי if ו־when, בלי will.');continue}
  if(/^(want|wants|wanted|need|needs|needed|like|expect|expects|ask|asks|asked|tell|tells|told|remind|reminded|invite|invited|advise|advised|allow|allows|allowed)$/.test(w)&&!(w==='like'&&/^(that's|it's|is|was|looks|sounds|feels|just)$/.test(L[i-1]||''))){let j=-1;for(let k=i+1;k<=Math.min(L.length-1,i+3);k++){if(L[k]==='to'){j=k;break}if(BASEV.includes(L[k])||S3B[L[k]]||(PS[L[k]]&&!/^(read)$/.test(L[k]))||(/ing$/.test(L[k])&&!NOTING.has(L[k])))break}
   if(j>i+1){const neg=L[j-1]==='not';const obj=raw.slice(i+1,neg?j-1:j).join(' ');const g=/^(ask|asks|asked)$/.test(w)?'ask + מי + to: לבקש ממישהו לעשות, בלי from.':/^(tell|tells|told)$/.test(w)?'tell + מי + to: להגיד למישהו לעשות (הוראה).':/^(want|wants|wanted|need|needs|needed|like|expect|expects)$/.test(w)?({wants:'want',wanted:'want',needs:'need',needed:'need',expects:'expect'}[w]||w)+' + מי + to: רוצה שמישהו אחר יעשה. בלי that, והפועל אחרי to בבסיס.':'הפועל + מי + to + פועל בבסיס.';add(W+' '+obj+(neg?' not':'')+' to',g+(neg?' בשלילה not בא לפני to.':''));i=j;continue}}
  if(w==='let'&&L[i+1]==='me'&&(i===0||SST.has(i)||/^(please|just|and|then|so|but)$/.test(L[i-1]))){add('Let me',L[i+2]==='know'?'Let me know: ״תעדכן אותי״, ״תגיד לי״.':'Let me + פועל בבסיס: ״תן לי…״, ״אני אעשה…״. הצעה, בלי to.');i++;continue}
  if(/^(let|lets|make|makes|made|making|help|helps|helped)$/.test(w)){const OBJ1=/^(me|you|him|her|us|them|it|everyone|people)$/,DET=/^(the|my|your|his|her|our|their|a)$/;let k=-1;if(OBJ1.test(L[i+1]||''))k=i+2;else if(DET.test(L[i+1]||'')&&L[i+2])k=i+3;const nx=k>0?(L[k]||''):'';const adj=CADJ.includes(nx)||/^(happy|sad|angry|nervous|tired|crazy|sick|hungry|awake|sleepy|possible|impossible|comfortable|proud|jealous|easier|harder|better|worse)$/.test(nx);
   if(k>0&&nx&&(BASEV.includes(nx)||adj||(!/^(to|the|a|an|in|at|on|for|from|of|with|by|and|but|so|up|down|out|back|this|that|my|your|his|her|our|their|last|next|yesterday|today|tonight|now|again|already|very|too|really|every|more|less|here|there|home|first|later|soon|before|after|yet|still|again)$/.test(nx)&&!/(ing|ed|ly)$/.test(nx)))){const obj=raw.slice(i+1,k).join(' ');const b=w.replace(/(s|ed|ing)$/,'').replace(/^mad$/,'make').replace(/^mak$/,'make');add(W+' '+obj,(b==='let'?'let + מי + פועל בבסיס, בלי to: מרשה, נותן.':b==='help'?'help + מי + פועל בבסיס (אפשר גם עם to): עוזר.':adj?'make + מי + תיאור: גורם להיות (makes me happy).':'make + מי + פועל בבסיס, בלי to: גורם, או מכריח.'));i=k-1;continue}}
  if(w==='whose'){add(W,'whose: ״ש… שלו / שלה״ (a friend whose wife is a doctor).');continue}
  if(i>0&&!SST.has(i)&&/^(who|which|where|that)$/.test(w)&&!(w==='that'&&/^(one|is|was|way|much|many|day|time)$/.test(L[i+1]||''))){const pv=L[i-1]||'',nx=L[i+1]||'';const bad=/^(think|thought|know|knew|sure|say|said|says|hope|so|like|is|was|are|were|all|than|believe|mean|realize|feel|felt|told|tell|guess|that|of|at|in|on|about|for|with|to|and|but|because|if|when|wonder|ask|asked|see|saw|remember|understand|do|does|did|me|you|him|her|us|them)$/.test(pv);const nounish=!bad&&!BASEV.includes(pv)&&!MODALS[pv]&&!PS[pv];const verbNext=S3B[nx]||(BASEV.includes(nx)&&!SUBJ.has(nx))||(PS[nx]&&!BASEV.includes(nx))||/^(is|are|was|were|can|will|has|have|had|always|never|helps|lives|works)$/.test(nx)||/ed$/.test(nx);
   if(nounish&&(w!=='that'||SUBJ.has(nx)||verbNext)){add(W,(w==='who'?'who: ״ש…״ על אדם':w==='which'?'which: ״ש…״ על דבר':w==='where'?'where: ״שבו״, ״שבה״ על מקום':'that: ״ש…״ על אדם או דבר')+'. מחבר תיאור לשם שלפניו'+(w!=='where'&&verbNext&&!SUBJ.has(nx)?', וכאן הוא גם מי שעושה, ולכן אי אפשר לוותר עליו.':', בלי לחזור על he, it או them.'));continue}}
  if(w==="that's"&&i>0&&!/^(think|know|said|sure|so|is|was)$/.test(L[i-1]||'')&&(/ing$/.test(L[i+1]||''))){add(W,"that's = that is: ״ש…״ + is.");continue}
  if(i>0&&/^(with|in|for|about|to|on|at|from)$/.test(w)&&!isQ&&!(w==='to'&&/^(make|have)$/.test(L[i+1]||''))&&(i===L.length-1||/^(is|are|was|were|makes|make|has|have)$/.test(L[i+1]||'')||S3B[L[i+1]||''])&&[L[i-2],L[i-3]].some(x=>/^(i|you|we|they|he|she)$/.test(x||''))){add(W,'מילת היחס נשארת בסוף, אחרי הפועל (the people I work with). בעברית היא באמצע (״איתם״, ״בו״).');continue}
  if(w==='what'&&i>0&&!isQ&&SUBJ.has(L[i+1]||'')){add(W,'what = ״מה ש…״. בא בלי שם לפניו (I need what you have).');continue}
  if(w==='why'&&i>0&&L[i-1]==='reason'){add(W,'the reason why: ״הסיבה ש…״.');continue}
  if(w==='to'&&i>1&&BASEV.includes(L[i+1]||'')&&!/^(go|goes|went|gone|come|comes|came|get|got|listen|talk|speak|say|said|belong|happen|happened|look|looking|want|wants|wanted|need|needs|needed|like|likes|love|have|has|had|going|used|use|try|tried|trying|able|ought|got|hope|plan|decide|decided|learn|learned|forget|remember|start|started|begin|seem|would|how|what|where|when|easy|hard|nice|time|way|something|anything|nothing|ready|happy|sorry|first|last|next|is|are|was|were|be|chance|enough|too|month|week|year|hour|hours|minutes|long|nowhere|somewhere)$/.test(L[i-1])&&!/'d$/.test(L[i-1])&&!L.some(x=>/^(took|take|takes|taking)$/.test(x))&&L.slice(0,i-1).some(x=>(PS[x]&&!BASEV.includes(x))||/ed$/.test(x)||BASEV.includes(x)||S3B[x])){add('to',L[i-1]==='enough'?'to + פועל: ״כדי ל…״.':'to + פועל: ״כדי ל…״ (מטרה). לא for to.');continue}
  if(w==='because'){if(L[i+1]==='of'){add('because of','בגלל + שם (because of the rain). לפני משפט שלם: because בלי of.');i++}else add(W,i===0?'Because בתחילת המשפט: הסיבה קודם, ואחריה פסיק והתוצאה.':'because: כי, בגלל ש… ואחריו משפט שלם (נושא + פועל).');continue}
  if(w==='so'&&i>0){const nx=L[i+1]||'';if(nx==='that'){add('so that','כדי ש… + משפט (בדרך כלל עם can, could או would).');i++;continue}if(SUBJ.has(nx)&&!/^(the|this|that|my|your|his|her|our|their|its)$/.test(nx)){add(W,L.slice(i+1,i+4).some(x=>/^(could|can|would)$/.test(x))?'so + can / could: ״כדי ש…״ (מטרה).':'so: ״אז״, ״ולכן״. מציג תוצאה, והסיבה באה לפניו.');continue}if(CADJ.includes(nx)||LONGADJ.test(nx)||/^(late|early|quickly|well|fast)$/.test(nx)){add(W,'so + תיאור: כל כך.');continue}}
  if(w==='even'&&L[i+1]==='though'){add('even though','למרות ש… (חזק יותר מ־although). אחריו משפט שלם, ובלי but אחריו.');i++;continue}
  if(w==='although'){add(W,'although: ״למרות ש…״. אחריו משפט שלם, ובחלק השני בלי but.');continue}
  if(w==='however'){add(W,'However, …: ״עם זאת״. מתחיל משפט חדש, עם פסיק אחריו. בתוך משפט אומרים but.');continue}
  if(w==='but'&&i>0){add(W,'but: ״אבל״. בא באמצע, בין שני חלקים.');continue}
  if(w==='while'&&L[i-1]!=='a'){add(W,'while: ״בזמן ש…״, או ״ואילו״ (ניגוד בין שני דברים).');continue}
  if(S3B[w]&&w!=='does'&&!['the','a','my','your','his','her','our','their','any','some','no','many','few','more','enough','of','these','those','two','three','on','in','about','from','at','into','energy','travel','labor','short','long','small','big','new','old','good','bad','great','young','little','free'].includes(L[i-1]||'')){add(W,w==='has'?'has: הצורה של have עם he, she, it (״יש לו״, ״יש לה״).':'הפועל '+S3B[w]+' עם s בסוף, כי מי שעושה הוא אחד (he, she, it, אדם אחד או דבר אחד).');continue}
  if(BASEV.includes(w)&&DOQ&&(()=>{let k=-1;for(let q=i-1;q>=Math.max(0,i-3);q--)if(L[q]==='does'||L[q]==="doesn't"){k=q;break}return k>=0&&!L.slice(k+1,i).some(x=>BASEV.includes(x))})()){add(W,'הפועל כמו במילון, בלי s. ה־s כבר נמצאת ב־does, ולא מוסיפים אותה פעמיים.');continue}
  if(BASEV.includes(w)&&L[i-1]!=='to'&&L.slice(Math.max(0,i-3),i).some(x=>MODALS[x]||MODC[x])){const m=L.slice(Math.max(0,i-3),i).reverse().find(x=>MODALS[x]||MODC[x]);add(W,'הפועל כמו במילון: אחרי '+(MODC[m]?MODC[m].split(' ')[1]:m)+' לא מוסיפים to ולא s.');continue}
  if(BASEV.includes(w)&&L.slice(Math.max(0,i-3),i).some(x=>x==='did'||x==="didn't")){add(W,'הפועל כמו במילון. did כבר אומר ״עבר״, ולכן לא משנים גם את הפועל.');continue}
  if(STATEV[w]||(S3B[w]&&STATEV[S3B[w]])){const b=STATEV[w]?w:S3B[w];add(W,b+' ('+STATEV[b]+'): מצב, ולא פעולה שרואים. לכן הוא בא בלי ing, גם כשמדברים על עכשיו'+(b!==w?', ועם he, she, it מקבל s.':'.'));continue}
  if(w==='have'&&!ahead(i)){add(W,'״יש ל…״: מי שיש לו בא לפני have (I have, we have). עם he, she, it אומרים has.');continue}
  if(BASEV.includes(w)&&(/^(i|you|we|they)$/.test(L[i-1]||'')||(/^(always|usually|never|often|sometimes|rarely|also|really)$/.test(L[i-1]||'')&&/^(i|you|we|they)$/.test(L[i-2]||'')))&&!DOQ){add(W,'הפועל של המשפט. עם I, you, we, they הוא נשאר בדיוק כמו במילון, בלי s.');continue}
  if(BASEV.includes(w)&&i>0&&/[^s']s$/.test(L[i-1])&&!['always','sometimes','perhaps','nowadays','besides','this','as','us','yes','plus'].includes(L[i-1])&&!S3B[L[i-1]]&&!DOQ){add(W,'הפועל של המשפט. מי שעושה הוא יותר מאחד (כמו they), ולכן הפועל בלי s.');continue}
  if(w==='left'&&L.slice(0,i).some(x=>/^(there|there's|no|any|much|many|nothing|some|little|few|anything)$/.test(x))){add(W,'left כאן: נשאר (There\'s no milk left = לא נשאר חלב).');continue}
  if(!perf&&!DOQ&&PS[w]&&!['read','put','cut','let','hit','set','shut','cost','hurt'].includes(w)&&!['to','did',"didn't",'will','can','the','a','an','my','your','his','her','our','their'].includes(L[i-1]||'')){const b=PS[w],rg=[b+'ed',b+'d',b.slice(0,-1)+'ied',b+b.slice(-1)+'ed'].includes(w);add(W,rg?'פועל רגיל בעבר: מוסיפים לו ed. מספר על משהו שקרה ונגמר.':'העבר של '+b+' (״הצורה השנייה״). פועל חריג, ולכן בלי ed. מספר על משהו שקרה ונגמר.');continue}
  if(!perf&&/ed$/.test(w)&&w.length>4&&!PS[w]&&!ADJ.has(w)&&!NOTED.has(w)&&!['need','feed','speed'].includes(w)&&i>0&&!['to','the','a','so','very','really','felt','feel','am','is','are','was','were','get','got'].includes(L[i-1])){add(W,'פועל רגיל בעבר: מוסיפים לו ed. מספר על משהו שקרה ונגמר.');continue}
  if(w==='for'){const nx=L.slice(i+1,i+4).join(' ');if(L[i+1]!=='the'&&!/^(next|this|last|that|every)$/.test(L[i+1]||'')&&/\b(years?|hours?|minutes?|days?|weeks?|months?|ages|while|time|decades?)\b/.test(nx))add('for','משך: כמה זמן זה נמשך.');continue}
  if(w==='since'){add('since','נקודת ההתחלה (״מאז״). המשך מגיע עד עכשיו, ולכן have.');continue}
  if(w==='ago'){add('ago','״לפני״, נמדד מעכשיו. בא אחרי משך הזמן, ותמיד עם עבר פשוט.');continue}
  if(w==='how'&&L[i+1]==='long'){add('How long','כמה זמן (משך). בתשובה באים for או since.');i++;continue}
  if(w==='when'){add(W,i===0?'שאלה על נקודה בזמן, ולכן תמיד עבר פשוט.':FUTW?'when + הווה, בעתיד: ״כש…״. בלי will אחרי when.':PASTS?'״כאשר״. מסמן זמן מוגדר בעבר, ולכן עבר פשוט.':'״כש…״, ״כאשר״.');continue}
  if(w==='yesterday'&&L[i-1]==='than'){add(W,'בהשוואה: than yesterday = מאשר אתמול.');continue}
  if(w==='yesterday'){add(W,sinceBefore(i)?'נקודת ההתחלה של since.':'זמן מוגדר שנגמר, ולכן עבר פשוט.');continue}
  if(w==='last'&&/^(week|year|month|summer|winter|night|weekend|saturday|sunday|friday|time)$/.test(L[i+1]||'')){const k='last '+raw[i+1];add(k,sinceBefore(i)?'נקודת ההתחלה של since: מאז ועד עכשיו.':'זמן מוגדר שנגמר, ולכן עבר פשוט.');i++;continue}
  if(w==='in'&&/^(19|20)\d\d$/.test(L[i+1]||'')){add('in '+raw[i+1],'שנה מוגדרת בעבר, ולכן עבר פשוט.');i++;continue}
  if(w==='times'&&L[i-1]==='many'&&!PERF)continue;
  if(w==='once'||w==='twice'||w==='times'){const hab=L[i+1]==='a'&&/^(day|week|month|year)$/.test(L[i+2]||'');add(w==='times'?'… times':W,hab?'כמה פעמים בתקופה (a week = בשבוע): הרגל, ולכן הפועל לבד. בסוף המשפט.':'כמה פעמים בחיים. המילים האלה באות בסוף המשפט.');continue}
  if(w==='every'&&/^(day|morning|evening|night|week|month|year|monday|tuesday|wednesday|thursday|friday|saturday|sunday|summer|winter)$/.test(L[i+1]||'')){add('every '+raw[i+1],SST.has(i)?'הרגל, משהו שחוזר. בתחילת המשפט, עם פסיק, זה פותח זיכרון או סיפור.':'הרגל, משהו שחוזר. בא בסוף המשפט.');i++;continue}
  if(w==='on'&&/^(mondays|tuesdays|wednesdays|thursdays|fridays|saturdays|sundays)$/.test(L[i+1]||'')){add('on '+raw[i+1],'יום ברבים: בכל שבוע. הרגל, ולכן הפועל לבד.');i++;continue}
  if((w==='today'||(w==='this'&&/^(week|year|month|morning)$/.test(L[i+1]||'')))&&PERF){const k=w==='today'?'today':'this '+raw[i+1];add(k,'תקופה שעוד לא נגמרה, ולכן אפשר have.');if(w==='this')i++;continue}
  if(w==='first'&&L[i+1]==='time'&&PERF){add('the first time','סופרים פעמים עד עכשיו, ולכן אחריו have.');continue}
  if(w==='abroad'){add(W,'חו״ל. באה בלי to.');continue}
  if(w==='before'&&i===L.length-1){add(W,'בסוף המשפט: ״בעבר״, כבר קרה לפני עכשיו.');continue}
  if(w==='yet'){add(W,isQ?'yet בשאלה: ״כבר?״. בא בסוף, ומצפים שזה יקרה.':'yet בשלילה: ״עוד לא״. בא בסוף המשפט.');continue}
  if(/^(from|with|for|about)$/.test(w)&&i===L.length-1&&isQ){add(W,W+' שייך למילת השאלה, אבל נשאר בסוף. בעברית הוא דבוק אליה בהתחלה (״מאיפה״, ״עם מי״).');continue}
  if(w==='an'){add('an','״אחד״ או ״אחת״, כמו a. אומרים an כשהמילה שאחריו ('+(raw[i+1]||'engineer').replace(/[^A-Za-z-]/g,'')+') מתחילה בצליל של תנועה, כי כך קל יותר להגות.');continue}
  if(w==='anymore'){add(W,'כבר לא. בא בסוף משפט שלילי.');continue}
  if(/^(first|then|finally)$/.test(w)&&(i===0||L[i-1]==='and')&&!isQ){add(W,{first:'קודם כול',then:'אחר כך',finally:'ולבסוף'}[w]+': מסדר את השלבים, בסיפור או בהסבר.');continue}
  if(w==='after'&&L[i+1]==='that'){add('After that','אחרי זה: האירוע הבא בסיפור.');i++;continue}
 }
 if(!out.length){const NS0=' '+L.join(' ')+' ';const ph=[['no problem','No problem','אין בעיה.'],['of course','Of course','כמובן.'],['go ahead','Go ahead','בבקשה, תעשה (רשות).'],['sure','Sure','בטח: הסכמה לבקשה.'],['no worries','No worries','אין בעיה, הכול בסדר.'],['thank you','Thank you','תודה.'],['excuse me','Excuse me','סליחה (כדי לפנות או לעבור).']].find(p=>NS0.includes(' '+p[0]+' '));if(ph)add(ph[1],ph[2])}
 if(!out.length){const j=L.findIndex(x=>x==='a'||x==='the');if(j>=0)add(raw[j],L[j]==='a'?'a: אחד, כלשהו, או לפני מקצוע ותיאור.':'the: מסוים, ששני הצדדים יודעים על מה מדובר.')}
 /* chunks used in the sentence, after the grammar notes */
 const NS=' '+L.join(' ')+' ';let ch=0;const INVQ=!isQ&&out.some(o=>/\(היפוך\)/.test(o[1]));
 for(const c of chunkIndex()){if(ch>=2)break;let pos=0,ok=true;for(const sg of c.segs){const k=NS.indexOf(' '+sg+' ',pos);if(k<0){ok=false;break}pos=k+sg.length}
  if(ok){const last=c.segs[c.segs.length-1],nw=(NS.slice(pos+1).trim().split(' ')[0]||'');if(/(have|has|had)$/.test(last)&&/(יש|היה) ל/.test(c.h)){/* She has just left: the adverb stands between have and the third form */const n2=NS.slice(pos+1).trim().split(' ').find(x=>!/^(just|already|never|ever|always|also|still|only|not|recently|finally|really|probably)$/.test(x))||'';if(nw==='to'||nw==='got'||isV3(n2)||/\b(can|could|may) (i|we|you) have\b/i.test(s))ok=false}if(/look$/.test(last)&&/נראה/.test(c.h)&&/^(at|for|after|forward|into|up)$/.test(nw))ok=false;if(INVQ&&/\?\s*$/.test(c.e))ok=false;if(/^as … as/.test(c.e)&&/ as (far|good) as /.test(NS))ok=false;if(/^a little/i.test(c.e)&&seen.has('a little + תיאור'))ok=false}
  if(ok&&!seen.has(c.e.toLowerCase())){seen.add(c.e.toLowerCase());out.push([c.e,'גוש מוכן: '+c.h]);ch++}}
 return out}
/* the pieces of a sentence, one by one. said: what is already on the screen above. A line that is there does not come again, a line that goes on
   from it says only the rest, and a line that says the same in almost the same words is left out */
const heW=s=>String(s).replace(/[^\u05d0-\u05ea]+/g,' ').split(' ').filter(x=>x.length>1);
function bdHTML(s,said){let b=bd(s);if(said){const N=new Set(heW(said)),f=short1(said);b=b.map(([k,t])=>{const z=[k+': '+t,t].find(x=>x.startsWith(f));return [k,z?z.slice(f.length).trim():t]}).filter(([k,t])=>{const W=heW(t);return t&&!said.includes(t)&&(W.length<4||W.filter(w=>N.has(w)).length<W.length*.7)})}if(!b.length)return '';return `<ul class="bd" aria-label="פירוק המשפט">${b.map(([k,t])=>`<li><b dir="ltr">${esc(k)}</b> ${fmt(t)}</li>`).join('')}</ul>`}
const HINT_OTHER=["חשוב קודם על המשמעות: מתי זה קרה? זה קבוע או עכשיו? זו שאלה או שלילה? יש פועל, או רק תיאור (be)? ואז בחר את הקרונות."];
const hintHTML=t=>`<ul class="bd" aria-label="איך לבחור מבנה">${((TM[t]&&TM[t].hint)||HINT_OTHER).map(x=>`<li>${fmt(x)}</li>`).join('')}</ul>`;
const DOUBLE=new Set(['admit','prefer','submit','regret','refer','commit','forget','hit','dig','shut','drop','clap','beg','spin','let','quit','chat','jog','stop','swim','run','begin','win','get','sit','put','cut','shop','plan','split','ship']);
const ing=b=>b==='be'?'being':DOUBLE.has(b)?b+b.slice(-1)+'ing':/[^e]e$/.test(b)?b.slice(0,-1)+'ing':b+'ing';
function v3opts(v){const p0=v.p.split(' / ')[0];const c=[v.pp,p0,v.b,ing(v.b),v.b+'ed'];const o=[];for(const x of c)if(!o.includes(x))o.push(x);return o.slice(0,3)}
function tileToks(s){return words(s)}
/* Other right ways to say a sentence, for an answer that is typed: kids = children, She said that she… = She said she…,
   I have to = I must, I've lost my keys = I lost my keys. Every rule turns a right sentence into another right sentence, so a
   mistake in the answer stays a mistake. */
const WSWAP='kids|children kid|child movie|film movies|films mom|mother|mum dad|father apartment|flat store|shop stores|shops vacation|holiday everyone|everybody nobody|no_one someone|somebody anyone|anybody maybe|perhaps phone|cellphone starts|begins bathroom|restroom|toilet football|soccer TV|television often|frequently fast|quickly a_lot_of|lots_of a_bit|a_little right_now|now|at_the_moment on_the_weekend|at_the_weekend gonna|going_to email|e-mail really|very talk_to|speak_to|talk_with|speak_with talking_to|speaking_to|talking_with|speaking_with'.split(' ').map(x=>x.replace(/_/g,' ').split('|'));
function rightWays(sent,h){const base=String(sent).replace(/[’]/g,"'").trim(),out=new Map([[base.toLowerCase(),base]]),past=/(תי|נו|ת|ה|ו)(?![א-ת])/.test(String(h||''))||!h;
 const one=s=>{const o=[],R=(re,...w)=>{if(re.test(s))w.forEach(x=>o.push(s.replace(re,x)))};
  WSWAP.forEach(g=>g.forEach((a,i)=>{const re=new RegExp('(^|[^\\w-])'+a+'(?![\\w-])','i');if(!re.test(s)||a==='very'&&/very much/i.test(s)||a==='really'&&!/really (good|bad|nice|big|cold|hot|tired|happy|expensive|useful|interesting|hard|easy|funny|sorry|quiet|important)/i.test(s)||a==='fast'&&!/fast[.?!]?$/i.test(s)||/^(often|frequently)$/.test(a)&&/how often/i.test(s)||a==='now'&&(!/now[.?!]?$/i.test(s)||/\b(right|by|until|for|are|is) now/i.test(s))||a==='going to'&&(x=>!WBASE.has(x)||/^(work|bed|school|sleep)$/.test(x))(((s.match(/going to ([a-z]+)/i)||[])[1]||'').toLowerCase())||/^(a little|a bit)$/.test(a)&&!/(a little|a bit) (more |too )?[a-z]+(er|y|ed|late|early|slow|slowly|tired|cold|hot|nervous|sad|different|differently)\b/i.test(s)||a==='a lot of'&&/quite/.test(s))return;g.forEach((b,j)=>{if(j!==i)o.push(s.replace(re,(m,p)=>p+b))})}));
  /* have to, must, need to */
  R(/\b(I|you|we|they) have to\b/i,'$1 must','$1 need to');R(/\b(he|she|it|the \w+|my \w+) has to\b/i,'$1 must','$1 needs to');R(/\b(don't|doesn't|didn't) have to\b/i,'$1 need to');R(/\b(do|does) (\w+) have to\b/i,'$1 $2 need to');R(/\bmust (?=(call|go|pay|leave|work|finish|tell|study|wait|eat|sleep)\b)/i,/\b(he|she|it|mom|dad|boss) must\b/i.test(s)?'has to ':'have to ');
  R(/(^|[,.] |\b(?:and|but|because) )(I|you|we|they) have (a|an|two|three|four|some|no) /i,"$1$2've got $3 ");R(/(^|[,.] |\b(?:and|but|because) )(he|she|it) has (a|an|two|three|four|some|no) /i,"$1$2's got $3 ");
  /* the word that, and who / that / which */
  R(/\b(said|say|says|think|thinks|thought|know|knew|sure|hope|believe|afraid|glad|realized|mentioned|admitted|told (?:me|you|him|her|us|them)) (?=((I|you|we|they|he|she|it) (?!over|out|through|here|well|for|to|about|at|in|on|by)[a-z]+|(I'm|I'll|I've|he's|she's|it's|you're|we're|they're|he'll|she'll|it'll|we'll|they'll) ))/i,'$1 that ');R(/\b(said|say|says|think|thinks|thought|know|knew|sure|hope|believe|afraid|glad|realized|mentioned|admitted|explained|told (?:me|you|him|her|us|them)) that (?=(I|you|we|they|he|she|it|I'm|I'll|I've|he's|she's|it's|you're|we're|they're|the|my|your)\b)/i,'$1 ');
  R(/\b(the|a|an) (\w+) who (?=[a-z]+)/i,'$1 $2 that ');R(/\b(the|a|an) (\w+) that (?=(I|you|we|they|he|she)\b)/i,'$1 $2 ','$1 $2 which ');R(/\b(the|a|an) (app|phone|book|movie|car|code|file|keys|idea|place|dish|house) (?=(I|you|we|they|he|she) [a-z]+)/i,'$1 $2 that ','$1 $2 which ');
  /* asking */
  R(/^(Can|Could) you\b/i,'Can you','Could you');R(/^(Can|Could|May) I\b/i,'Can I','Could I','May I');R(/^Shall I\b/i,'Should I');
  if(!/\b(to|that|who|which|today|outside|when|why|where)\b/i.test(s))R(/^(It's|That's|This is) (?=(a|an|the|my)\b)/i,"It's ","That's ",'This is ');
  R(/\bbig (?=(house|apartment|coffee|dogs?|table|family|company|room|car|enough)\b)/i,'large ');R(/\bif I were\b/i,'if I was');R(/\bin order to\b/i,'to');R(/\blearn (?=(English|Python|Spanish|French|Hebrew|math)\b)/i,'study ');R(/\blearning (?=(English|Python|Spanish|French|Hebrew|math)\b)/i,'studying ');R(/\blearned (?=(English|Python|Spanish|French|Hebrew|math)\b)/i,'studied ');
  R(/\b(work|works|worked|working) (at|in) (a|an) /i,'$1 at $3 ','$1 in $3 ');
  /* I've lost my keys, I lost my keys. Not with since, for, ever, and not for something that still goes on */
  const bOf=w=>{const x=String(w).toLowerCase();return PP[x]||(/ed$/.test(x)?[...WBASE].find(v=>v+'ed'===x||v+'d'===x||/y$/.test(v)&&v.slice(0,-1)+'ied'===x||v+v.slice(-1)+'ed'===x):'')||''};
  let m;if(past&&!/\b(since|for (ages|years|a|an|two|three|four|five|ten)|been|ever|never|always|times|twice|once|before|so far|this week|today|until now)\b/i.test(s)&&(m=s.match(/^(I|you|we|they|he|she|it|the \w+|my \w+|our \w+|someone)(?:'ve|'s| have| has) ((?:just|already) )?([a-z]+)\b/i))&&!/^(had|got|been|known|lived|used)$/i.test(m[3])){const b=bOf(m[3]),v=V3.verbs.find(x=>x.b===b);if(b)o.push(m[1]+' '+(m[2]||'')+(v?v.p.split(' / ')[0]:Object.keys(PS).find(k=>PS[k]===b)||m[3])+s.slice(m[0].length))}
  if((m=s.match(/^(?:Have|Has) (you|we|they|he|she|the \w+) (already )?([a-z]+)\b(.* yet\?| yet\?)$/i))&&bOf(m[3]))o.push('Did '+m[1]+' '+(m[2]||'')+bOf(m[3])+m[4]);
  return o};
 let last=[base];for(let d=0;d<3;d++){const nx=[];last.forEach(s=>one(s).forEach(x=>{const y=x.replace(/\s+/g,' ').trim(),k=y.toLowerCase();if(!out.has(k)&&out.size<160){out.set(k,y);nx.push(y)}}));last=nx}
 out.delete(base.toLowerCase());return [...out.values()]}
/* The same words in another order that is just as right: "Yesterday I worked from home", "We'll stay home if it rains",
   "Could you please help me", "Turn the lights off". Building and typing accept them. wOrders returns the other orders. */
const WO_UNIT="(?:minutes?|hours?|days?|weeks?|months?|years?|mornings?|afternoons?|evenings?|nights?|weekends?|summer|winter|spring|autumn|(?:mon|tues|wednes|thurs|fri|satur|sun)days?|january|february|march|april|may|june|july|august|september|october|november|december)",
 WO_CLOCK="(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight|night)(?: (?:thirty|fifteen|o'clock))?",
 WO_TIME="(?:right now|now|yesterday|today|tonight|tomorrow|these days|all (?:day|night|morning)|(?:yesterday|tomorrow) (?:morning|afternoon|evening)|(?:last|next|this|every) (?:(?:other|single|[a-z]+) )?"+WO_UNIT+"|(?:an?|[a-z0-9]+) "+WO_UNIT+" ago|on (?:the )?"+WO_UNIT+"|in (?:(?:the|an?|[a-z]+) )?(?:"+WO_UNIT+"|(?:19|20)\\d\\d)|at "+WO_CLOCK+"|(?:once|twice|[a-z]+ times) an? [a-z]+|after (?:work|lunch|dinner|school|the [a-z]+)|before (?:lunch|dinner|the [a-z]+))",
 WO_SUB="(?:if|when|while|as soon as|although|even though|because|unless|before|after|until|since|by the time)",
 WO_WHO="(?:i|you|we|they|he|she|it|there|i'm|you're|we're|they're|he's|she's|it's|there's|that's|i've|we've|you've|they've|i'll|you'll|we'll|they'll|he'll|she'll|it'll|i'd|the|my|your|our|his|her|their|this|that|these|everyone|everybody|someone|nobody|people|kids)",
 WO_ADV="(?:in fact|for example|of course|to be honest|honestly|actually|unfortunately|luckily|suddenly|in the end|in other words|by the way|as a result|jokes aside|to be fair|thanks|so far|in my opinion)";
function wOrders(sent){const raw=String(sent).trim();if(/[.?!…]\s+\S/.test(raw))return [];const ask=/\?$/.test(raw),norm=s=>s.replace(/[’]/g,"'").replace(/[.?!]+$/,'').replace(/\s+/g,' ').trim();
 const key=s=>norm(s).replace(/,/g,'').toLowerCase(),out=new Map([[key(raw),norm(raw)]]),R=s=>new RegExp(s,'i');
 /* a sentence with a second part inside it keeps its time where it is, and so does "This is…" */
 const flat=s=>!/[,:]/.test(s)&&!/\b(promised|writing|asked|wanted?|like|love) (\w+ )?to\b|\bused to \w+ing\b|^what\b/i.test(s)&&!/\b(but|and|that|because|if|when|while|who|which|where|whether|so|says?|said|think|thinks|know|told|hope|guess|believe|until|unless|although|before we|after i)\b/i.test(s)&&!/^(this is|that's|that is|it's the|these are|it turned)\b/i.test(s),loose=s=>/\b(as|from|of|to|in|on|for|about|than|with|since|by|until|at|my|the|a|an|your|how|why|every|last|next|be|is|are|was|were)$|'(s|m|re)$/i.test(s);
 const low=s=>R('^(?:'+WO_WHO+'|'+WO_SUB+'|'+WO_TIME+'|'+WO_ADV+'|what|where|would|could|can|will|let|please)\\b').test(s)&&!/^i\b/i.test(s)?s.charAt(0).toLowerCase()+s.slice(1):s;
 const one=s=>{const o=[],p=(...x)=>o.push(x.map((y,i)=>i?low(y):y).join(' '));let m;
  /* the time goes to the beginning, or comes back from it */
  if(!ask&&flat(s)&&R('^(?:'+WO_WHO+'|[A-Z][a-z]+) ').test(s)&&!/^(call|please|thanks|let|don't|send|try|raise|carry|close|turn|come|go)\b/i.test(s)){if((m=s.match(R('^(.+?) ('+WO_TIME+')$')))&&!loose(m[1]))p(m[2],m[1]);if((m=s.match(R('^(.+?) ('+WO_TIME+') ('+WO_TIME+')$')))&&!loose(m[1])){p(m[1],m[3],m[2]);p(m[2],m[3],m[1])}
   if((m=s.match(/^(.+?) (at (?:work|home|school|university))$/i))&&!/\b(am|is|are|was|were|be|been|feel|stay|stayed)\b|'(s|m|re)\b/i.test(m[1])&&!loose(m[1]))p(m[2],m[1])}
  if(!ask&&flat(s)&&(m=s.match(R('^('+WO_TIME+'),? ('+WO_WHO+' .+)$')))&&!R(' '+WO_TIME+'$').test(s)&&!loose(m[2]))p(m[2],m[1]);
  /* There's a pool in the hotel = In the hotel there's a pool */
  if(!ask&&(m=s.match(/^(there(?:'s| is| are| was| were| isn't| aren't) .+?) ((?:in|on|at|near|next to) (?:the|my|our|this) \w+)$/i)))p(m[2],m[1]);
  /* If it rains, we'll stay home = We'll stay home if it rains */
  if((m=s.match(R('^('+WO_SUB+' '+WO_WHO+' [^,]+), (.+)$')))&&!/,/.test(m[2])&&!/^then\b/i.test(m[2]))p(m[2],m[1]);
  if(!/,/.test(s)&&(m=s.match(R('^(.+?) ('+WO_SUB+' '+WO_WHO+' .+)$')))&&m[1].split(' ').length>1&&!/\b(know|ask|asked|wonder|wondering|see|check|mind|remember|tell|told|sure|care|that's|it's|is|was|time|hand|idea|imagine|and|but|so|that|the day|even|just|much|who|place|look|looking|love it|hate it|like it)$/i.test(m[1])&&!/^(is it|was it|what if|imagine|raise|do you|did you|that's|here's|in fact|not only|only|hardly|no sooner)\b/i.test(m[1])&&!/\b(and|but|so)\b/i.test(s))o.push(m[2]+', '+low(m[1]))
  /* please, thanks and the words about the whole sentence */
  if(/^please\b|,? please$|^(can|could|would|will|may) (i|you|we) please\b/i.test(s)&&!/find attached|be advised|hesitate|accept our/i.test(s)){const c=s.replace(/,? ?\bplease\b,? ?/i,' ').replace(/\s+/g,' ').trim();p(c,'please');p('please',c);if(m=c.match(/^(can|could|would|will|may) (i|you|we) (.+)$/i))p(m[1],m[2],'please',m[3])}
  if((m=s.match(R('^('+WO_ADV+'), (.+)$')))&&!/,/.test(m[2]))p(m[2],m[1]);if((m=s.match(R('^([^,]+), ('+WO_ADV+')$'))))p(m[2],m[1]);
  /* how often */
  if(!ask&&(m=s.match(R('^('+WO_WHO+'(?: \\w+)??) (usually|sometimes|often|suddenly|finally) (.+)$')))){p(m[2],m[1],m[3]);if(/sometimes|suddenly/i.test(m[2]))p(m[1],m[3],m[2])}
  if(!ask&&(m=s.match(R('^(usually|sometimes|often|suddenly|finally),? ('+WO_WHO+') (.+)$'))))/^(i|you|we|they|he|she|it)$/i.test(m[2])&&!/^(am|is|are|was|were|can|will|have|has|had|do|does|did)\b/i.test(m[3])&&p(m[2],m[1],m[3]);
  if(m=s.match(/^(.*\b(?:i've|we've|you've|they've|he's|she's|have|has)) already (\w+)$/i))p(m[1],m[2],'already');
  if((m=s.match(/^(i'm|we're|they're|he's|she's|it's) (\w+ing(?: .+?)?) now$/i))&&!/ right$/.test(m[2]))p(m[1],'now',m[2]);
  /* turn off the lights = turn the lights off */
  if(m=s.match(/^(.*\b(?:turn(?:ed)?|pick(?:ed)?|put|call(?:ed)?|bring|brought|figure(?:d)?|sort(?:ed)?|fill(?:ed)?|take|took|throw|write|wrote|wake|woke|look|cut|set|back(?:ed)?)) (on|off|up|down|out|in|away) ((?:the|my|your|our|his|her|their|this|a|an) \w+)( (?:a bit|at|by|in|on|for|to|please|tonight|tomorrow|today|now|from|with|really|again)\b.*)?$/i))p(m[1],m[3],m[2]+(m[4]||''));
  if(m=s.match(/^(.*\b(?:turn(?:ed)?|pick(?:ed)?|put|call(?:ed)?|bring|brought|figure(?:d)?|sort(?:ed)?|fill(?:ed)?|take|took|throw|write|wrote|wake|woke|look|cut|set|back(?:ed)?)) ((?:the|my|your|our|his|her|their|this|a|an) \w+) (off|up|down|out|away)( .+)?$/i))p(m[1],m[3],m[2]+(m[4]||''));
  return o};
 if(/^(it|that) turned out\b/i.test(raw))return [];let last=[norm(raw)];for(let d=0;d<2;d++){const nx=[];last.forEach(s=>one(s).forEach(x=>{const k=key(x);if(!out.has(k)&&out.size<24){out.set(k,norm(x));nx.push(norm(x))}}));last=nx}
 out.delete(key(raw));return [...out.values()].map(s=>s.charAt(0).toUpperCase()+s.slice(1)+(ask?'?':'.'))}
const BASEV='miss see save fix forget lose send tell move visit stay finish crash rain cook learn feel get happen like eat have work live teach go drink wake eat speak open leave cost have take play watch use send start boil rise cook love need feel get know want make study like do say mean rain hurt begin finish close call sleep help buy pay come think understand remember matter include stop drive answer complain mind turn happen sit learn include travel stay try'.split(' ');
V3.verbs.forEach(v=>{if(!BASEV.includes(v.b)&&v.b!=='be')BASEV.push(v.b)});
Object.keys(STATEV).forEach(b=>{if(!BASEV.includes(b))BASEV.push(b)});
const s3=b=>b==='have'?'has':b==='be'?'is':/(s|sh|ch|x|z|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
const S3B={};BASEV.forEach(b=>{S3B[s3(b)]=b});
const SUBJ=new Set(['i','you','he','she','it','we','they','this','that','the','your','my','his','her','our','their','its']);
const SWAP={is:'are',are:'is',am:'is',an:'a',"isn't":"doesn't","aren't":"don't","don't":"doesn't","doesn't":"don't",much:'many',many:'much'};
function distract(t,tk){const L=tk.map(w=>w.toLowerCase().replace(/[’]/g,"'"));const ds=[];const has=w=>L.includes(w);
 const afterDoes=()=>{for(let i=0;i<L.length;i++)if(L[i]==='does'||L[i]==="doesn't")for(let j=i+1;j<Math.min(L.length,i+4);j++)if(BASEV.includes(L[j])&&L[j]!=='do')return s3(L[j]);return null};
 const sVerb=()=>{const w=L.find(x=>S3B[x]&&x!=='does');return w?S3B[w]:null};
 if(t==='ever'){for(const w of L){if(PP[w]&&w!=='been'){const v=V3.verbs.find(x=>x.pp===w);const p=v&&v.p.split(' / ')[0];if(p&&p!==w){ds.push(p);break}}if(w==='been'){ds.push('was');break}}if(!ds.length)ds.push('did')}
 else if(t==='past'){for(const w of L){if(PS[w]){const v=V3.verbs.find(x=>x.p.split(' / ').includes(w));if(v&&v.pp!==w){ds.push(v.pp);break}}}if(!ds.length)ds.push('have')}
 else if(t==='dur'){if(L.includes('for'))ds.push('since');else if(L.includes('since'))ds.push('for');else if(L.includes('ago'))ds.push('before');else ds.push('did')}
 else if(t==='be1'){for(const w of L)if(SWAP[w]&&['is','are','am','an'].includes(w)){ds.push(SWAP[w]);break}if(!ds.length)ds.push(L.some(w=>/^(i'm|i)$/.test(w))?'have':'are')}
 else if(t==='beq'){if(has("isn't"))ds.push("doesn't");else if(has("aren't"))ds.push("don't");else if(has('not'))ds.push("don't");else if(/^(is|are|am)$/.test(L[0])||L.slice(0,3).some(w=>w==='is'))ds.push(L.includes('you')||L.includes('they')||L.includes('are')?'do':'does');else ds.push('do')}
 else if(t==='ps'){const b=sVerb();if(b)ds.push(b);else{const w=L.find((x,i)=>BASEV.includes(x)&&i>0);if(w)ds.push(s3(w))}if(!ds.length)ds.push('am')}
 else if(t==='psn'){const a=afterDoes();if(a)ds.push(a);else if(has("don't"))ds.push("doesn't");else if(has('never'))ds.push("don't");else if(has("doesn't"))ds.push("don't");if(!ds.length)ds.push('not')}
 else if(t==='doq'||t==='whq'){const a=afterDoes();if(a)ds.push(a);else if(/^(who|what)$/.test(L[0])&&S3B[L[1]])ds.push('does');else if(has('do'))ds.push('are');else if(has('much'))ds.push('many');else if(has('many'))ds.push('much');if(!ds.length)ds.push(has('are')||has('is')?'do':'is')}
 else{const tl=TM[t];const psv=L.find(x=>PS[x]&&!['read','put','cut','let','hit','set','shut','cost','hurt'].includes(x));
  if(t==='pst'&&psv)ds.push(PS[psv]);
  else if(t==='pstq'){const j=L.findIndex(x=>x==='did'||x==="didn't");const b=j>=0?L.slice(j+1,j+4).find(x=>BASEV.includes(x)):null;const v=b&&V3.verbs.find(x=>x.b===b);if(v)ds.push(v.p.split(' / ')[0]);else if(b)ds.push(b+(b.endsWith('e')?'d':'ed'));else if(L.some(x=>/^(was|were|wasn't|weren't)$/.test(x)))ds.push('did')}
  else if(t==='pc'||t==='pcs'){const g=L.find(x=>/ing$/.test(x)&&x.length>4&&!NOTING.has(x));if(g&&/^(i'm|you're|we're|they're|he's|she's|it's|am|is|are)$/.test(L.find(x=>BEW.test(x))||''))ds.push(L.includes('are')||L.includes('is')?'do':'am');else{const s=L.find(x=>S3B[x]&&x!=='does');if(s)ds.push(ing(S3B[s]))}}
  ds.push(...((tl&&tl.dis)||['did']))}
 let out=[...new Set(ds)].filter(d=>!L.includes(d.toLowerCase()));
 if(!out.length&&TM[t]&&TM[t].dis)out=TM[t].dis.filter(d=>!L.includes(d)).slice(0,1);
 return out}
