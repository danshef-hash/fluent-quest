/* ---------- the guided builder: a sentence, wagon by wagon ----------
   wagonsOf(sentence) cuts an example into wagons. A wagon where a Hebrew speaker really has to decide (which form of be,
   do or does, work or works, the -ing, the past form…) gets two wrong options that are typical mistakes, and a reason for
   each one. Every other wagon is coupled by itself. The sentence is read from left to right with a small set of rules:
   who does it, the helper that comes before or after, and the form of the verb that the helper asks for. */
const WBASE=new Set(('work live like love want need eat drink go come see watch play read write speak talk call text meet buy sell pay cost make cook bake clean wash open close start finish stop help teach learn study know think feel look listen hear sleep wake get give take bring send show tell ask answer use try wait walk run drive ride fly travel stay visit leave arrive move rent park turn check fix break build design plan join invite celebrate sing dance paint draw swim train exercise rest relax enjoy hate prefer remember forget understand believe hope wish mean matter happen seem sound smell taste belong keep lose find win save spend borrow lend charge print copy sign fill order share post download upload update install test launch present hire quit retire apply promise agree refuse offer decide choose change grow rise fall rain snow wear put set sit stand say cry laugh smile worry miss hurt let have do explain complain book cancel reserve carry hold throw catch cut add mix serve treat touch follow lead manage support suggest recommend require accept reject discuss argue improve practice repeat translate pronounce spell count measure weigh fit suit depend include contain offer own rain close hurry care recycle jog hike camp surf act perform record film edit publish explore discover imagine create develop solve handle deliver pick drop push pull lock knock ring shout whisper breathe cough sneeze die kill bite bark bloom shine burn freeze melt boil fry cater vote attend graduate enroll skip pass fail review prepare organize pack unpack land board declare approve guess notice realize recognize admit deny apologize thank greet hug kiss marry date argue fight yell blame trust doubt respect admire support bother annoy surprise scare shock impress inspire motivate encourage mind wonder allow remind expect invite book happen crash attract confuse waste confront specialize renovate adapt submit justify obey reveal consult prioritize negotiate expand postpone deserve involve respond regret affect rely ignore mention refund behave struggle process consider extend resist limit register underestimate challenge raise operate depart split ship provide').split(' '));
V3.verbs.forEach(v=>WBASE.add(v.b));Object.values(PS).forEach(b=>WBASE.add(b));
const WS={};WBASE.forEach(b=>{WS[s3(b)]=b});
const WPRON={i:'i',you:'you',we:'pl',they:'pl',he:'he3',she:'he3',it:'he3'};
const WADV=new Set(['always','usually','often','sometimes','never','really','just','already','still','also','ever','rarely','probably','finally','not','only','almost']);
const WOBJ=new Set(['me','you','him','her','it','us','them','everyone']),WTO=new Set(['want','ask','tell','need','allow','teach','remind','invite','expect','advise']),WBARE=new Set(['let','make','help']);
const WNAME=new Set('if when as look maybe yes no sorry then first but and so or because although even though however after before while since until unless by in on at to for from with without please thanks well let let\'s don\'t not only never rarely why what where who how which shall given according imagine take speaking one two three some any there here now today just also really actually'.split(' '));
const WDET=new Set(['my','your','his','her','our','their','the','this','that','these','those','a','an','every','some','two','three','all']);
const WCB={"i'm":['I','am'],"you're":['you','are'],"we're":['we','are'],"they're":['they','are'],"he's":['he','is'],"she's":['she','is'],"it's":['it','is'],"that's":['that','is'],"there's":['there','is']};
const WQ=['What','Where','When','Why','How','Who'];
const WMOD={can:['am','do'],could:['can to','did'],should:['am','have'],will:['am','do'],would:['will','did'],must:['must to','am'],may:['am','do'],might:['am','will']};
const WNEG={"don't":["doesn't","not"],"doesn't":["don't","isn't"],"didn't":["don't","wasn't"],"can't":["don't can","not can"],"couldn't":["didn't could","can't"],"won't":["don't will","not will"],"shouldn't":["don't should","should to not"],"isn't":["aren't","doesn't"],"aren't":["isn't","don't"],"wasn't":["weren't","didn't"],"weren't":["wasn't","didn't"],"haven't":["hasn't","don't"],"hasn't":["haven't","doesn't"],"wouldn't":["don't would","won't"],"mustn't":["don't must","must to not"]};
const lc=w=>String(w).toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9'’-]+/g,'');
const tailP=w=>(String(w).match(/[.,!?;:…]+$/)||[''])[0];
const capLike=(w,o)=>/^[A-Z]/.test(w)&&!/^I\b|^I'/.test(w)?o.charAt(0).toUpperCase()+o.slice(1):o;
/* a decision: the right text, its kind (for the color and the label) and the wrong options with their reasons */
const dec=(w,k,l,o)=>({w,k,l,o});
function verbForm(w,L,i,ctx){/* ctx: what the helper before asks for */
 const x=lc(w);
 if(ctx.need==='base'){if(!WBASE.has(x))return null;const st=s3(x);return dec(w,'v','הפועל',[[st,`ה־s (או העבר) כבר נמצאת בקרון שלפני: ${ctx.by}. אחריו הפועל חוזר לצורה שבמילון: ${x}.`],ctx.mod?['to '+x,`אחרי ${ctx.by} הפועל בא מיד, בלי to: ${ctx.by} ${x}.`]:[ing(x),`ing בא רק אחרי am, is או are. אחרי ${ctx.by} הפועל כמו במילון: ${x}.`]])}
 if(ctx.need==='ing'){if(!/ing$/.test(x)||NOTING.has(x))return null;const b=[...WBASE].find(v=>ing(v)===x);if(!b)return null;return dec(w,'ing','הפועל, בתהליך',[[b,`הקרון ${ctx.by} אומר ״באמצע״, ולכן הפועל צריך ing: ${x}.`],[s3(b),`ה־s לא באה אחרי ${ctx.by}. מה שמראה תהליך הוא ing: ${x}.`]])}
 if(ctx.need==='v3'){if(!isV3(x))return null;const b=PP[x]||([...WBASE].find(v=>v+'ed'===x||v+'d'===x||(/y$/.test(v)&&v.slice(0,-1)+'ied'===x)));if(!b||b===x)return null;const p=Object.keys(PS).find(k=>PS[k]===b&&k!==x);return dec(w,'v3','הצורה השלישית',[[b,`אחרי ${ctx.by} בא הפועל בצורה השלישית, לא כמו במילון: ${x}.`],p?[p,`${p} היא צורת העבר, והיא באה לבד. אחרי ${ctx.by} צריך את הצורה השלישית: ${x}.`]:[ing(b),`ing צריך be לפניו. אחרי ${ctx.by} באה הצורה השלישית: ${x}.`]])}
 return null}
function mainVerb(w,subj,who,irr){const x=lc(w),he=who==='he3';
 const beF=who==='i'?'am':he?'is':'are';
 if(PS[x]&&!WBASE.has(x)||(/ed$/.test(x)&&!ADJ.has(x)&&!NOTED.has(x)&&!WBASE.has(x))){const b=PS[x]||[...WBASE].find(v=>v+'ed'===x||v+'d'===x||(/y$/.test(v)&&v.slice(0,-1)+'ied'===x)||(v+v.slice(-1)+'ed'===x));if(!b)return null;
  if(irr)return dec(w,'v2','הפועל, בדמיון',[[he?s3(b):b,`${he?s3(b):b} מתאים לדבר אמיתי. כאן מדמיינים, ובאנגלית דמיון מסמנים בצורת העבר: ${x}.`],['would '+b,`would בא רק בחלק של התוצאה. אחרי if ואחרי wish הפועל בצורת העבר: ${x}.`]]);
  return dec(w,'v2','הפועל, בעבר',[[he?s3(b):b,`${he?s3(b):b} היא צורת ההווה. זה כבר קרה, ולכן הפועל בצורת העבר: ${x}.`],['was '+b,`was לא בא לפני פועל רגיל. העבר נמצא בפועל עצמו: ${x}.`]])}
 if(he&&WS[x]){const b=WS[x];if(b==='have')return dec(w,'v','הפועל',[['have',`עם ${subj} הפועל have הופך ל־has.`],['is have',`have הוא פועל בפני עצמו, ולכן is מיותר: ${subj} has.`]]);return dec(w,'v','הפועל',[[b,`עם he, she, it (או אדם אחד, או דבר אחד) הפועל מקבל s: ${x}.`],['is '+b,`is לא בא לפני פועל רגיל. מה שמסמן ״היא״ או ״הוא״ הוא ה־s: ${x}.`]])}
 if(!he&&WBASE.has(x))return dec(w,'v','הפועל',[[s3(x),`s באה רק עם he, she, it. עם ${subj} הפועל נשאר כמו במילון: ${x}.`],[beF+' '+x,`${beF} לא בא לפני פועל רגיל. ״${subj} ${beF}״ מתאים רק לתיאור, למקום או למקצוע.`]]);
 return null}
/* A tool can mark the decision by itself: {him} in an example, and in alt the two typical mistakes of every marked part with their reasons.
   There the marked part is the question, whatever the rules below would have chosen. altn says what the part does, for the breakdown. */
const KEYD={};{/* alt and altn: a list by the marked part, or a rule (part, sentence) */const of=(m,e)=>typeof m==='function'?m(e.k,e.e):m&&(m[e.k]||m[e.k.toLowerCase()]);
 UNITS.forEach(u=>u.tools.forEach(t=>t.alt&&t.examples.forEach(e=>{const o=e.k&&of(t.alt,e);if(o)KEYD[e.e]={k:e.k,o,l:t.altl||'',n:of(t.altn,e)}})))}
function keyed(m,sent){const K=KEYD[sent];if(!K)return m;const T=String(sent).split(/\s+/),kw=K.k.split(' '),n=kw.length,bare=x=>x.slice(0,x.length-tailP(x).length);
 const at=T.findIndex((_,i)=>T.slice(i,i+n).map((x,j)=>j===n-1?bare(x):x).join(' ')===K.k);if(at<0)return m;
 const out=[];let p=0,put=false;const key=()=>{const last=T[at+n-1],tail=tailP(last);out.push({w:K.k,k:'adv',l:K.l,key:1,p:tail||undefined,o:K.o.map(([a,y])=>[capLike(K.k,a),y])});put=true};
 m.forEach(x=>{const len=(x.w+(x.p||'')).split(' ').length,a=p,b=p+len;p=b;if(b<=at||a>=at+n){out.push(x);return}
  const L=T.slice(a,b),pre=L.slice(0,Math.max(0,at-a)).join(' '),post=L.slice(Math.max(0,at+n-a)).join(' ');if(pre)out.push({w:pre,k:x.k==='subj'?'subj':'rest',l:''});if(!put)key();if(post)out.push({w:post,k:'rest',l:''})});
 return out}
function wagonsOf(sent,h){return keyed(wagonsIn(sent,h),sent)}
function wagonsIn(sent,h){const W=String(sent).split(/\s+/).filter(Boolean),L=W.map(lc),out=[];const IRR=/\b(would|wouldn't|wish|could)\b|'d\b/i.test(sent)&&/\b(if|wish)\b/i.test(sent)&&!/'d have|would have|had [a-z]+(ed|en|wn|t)\b.*(would|could)/i.test(sent);let irr=false,lastV='';let ctx={need:'subj',by:''},subj='',who='',rest=[];
 const flush=()=>{if(rest.length){out.push({w:rest.join(' '),k:'rest',l:''});rest=[]}};
 const push=d=>{flush();const p=tailP(d.w);if(p&&d.w.length>p.length){d.p=p;d.w=d.w.slice(0,-p.length)}d.o=d.o.map(([a,y])=>[capLike(d.w,a),y]);out.push(d)};
 const isV=j=>L[j]&&(BEW.test(L[j])&&!WCB[L[j]]||WS[L[j]]||PS[L[j]]&&!WBASE.has(L[j])||/^(do|does|did|don't|doesn't|didn't|can|can't|could|couldn't|will|won't|should|shouldn't|must|mustn't|might|may|would|wouldn't|has|have|had|hasn't|haven't)$/.test(L[j])||/ed$/.test(L[j])&&[...WBASE].some(v=>v+'ed'===L[j]||v+'d'===L[j])||WBASE.has(L[j])&&/s$|^(kids|people|children|parents)$/.test(L[j-1])&&!/^(this|his|its|is|was|has|does|always)$/.test(L[j-1]));
 /* who does it: a pronoun, a name, or my / the + one or two words. Returns the number of words, or 0. ask = right after a helper that jumped ahead */
 const isSubj=(i,ask)=>{const x=L[i];if(!x)return 0;if(/[.,!;:]$/.test(W[i])&&!ask)return 0;
  if(WPRON[x])return 1;
  const start=i===0||/[.?!]$/.test(W[i-1]||'');
  if(/^[A-Z]/.test(W[i])&&!WDET.has(x)&&!WCB[x]&&!/^I\b/.test(W[i])&&!/'/.test(x)&&!WNAME.has(x)){if(/^[A-Z]/.test(W[i+1]||'')&&isV(i+2)&&!/[.,!?]$/.test(W[i+1]))return 2;if(isV(i+1)||!start||ask)return isV(i+1)||ask?1:0;return 0}
  if(start&&isV(i+1)&&/^(everybody|everyone|nobody|someone|water|english)$/.test(x))return 1;
  if(WDET.has(x)){if(/^(this|that)$/.test(x)){if(/^(a|an|the|your|my)$/.test(L[i+1]||''))return isV(i+1)||ask?1:0;if(isV(i+1)||/^(what|who|where|when|why|how|for|in|on|at)$/.test(L[i+1]||''))return 1;if(ask&&WBASE.has(L[i+1])&&!WBASE.has(L[i+2]))return 1}
   for(const n of [2,3])if(isV(i+n)&&!/[,.?!]$/.test(W[i+n-1])&&!W.slice(i,i+n-1).some(z=>/[,.?!]$/.test(z)))return n;if(ask){for(const n of [2,3])if(WBASE.has(L[i+n])&&!WDET.has(L[i+n-1]))return n;return Math.min(2,W.length-i)}}
  return 0};
 const whoOf=(i,n)=>n===1&&WPRON[L[i]]?WPRON[L[i]]:/^(are|were|have|don't|aren't|weren't|haven't)$/.test(L[i+n]||'')?'pl':/^(is|was|has|doesn't|isn't|wasn't|hasn't)$/.test(L[i+n]||'')?'he3':n===1?'he3':/^(these|those|two|three|all)$/.test(L[i])||(/s$/.test(L[i+n-1])&&!/(ss|us|is)$/.test(L[i+n-1]))||/^(kids|people|children|parents|men|women)$/.test(L[i+n-1])?'pl':'he3';
 /* inversion after a limiting word at the start (Never have I…, Seldom do we…, Not only is it…): the helper jumps before who */
 const INVO=/^(never|seldom|rarely|little|hardly|scarcely|barely|only|not|under|at|in|nowhere|no)$/,AUX=/^(do|does|did|have|has|had|is|are|was|were|can|could|should|will|would|must|might|may)$/;
 const clauseAt=i=>{let c=i;while(c>0&&!/[.?!;]$/.test(W[c-1]))c--;return c};
 const opClean=(c,i)=>{for(let k=c;k<i;k++)if(/,$/.test(W[k])||isV(k)||WPRON[L[k]]||/^(that|which|who|when|if|because|whether|how|what|where)$/.test(L[k]))return false;return true};
 const invOpen=i=>{const c=clauseAt(i);return c<i&&INVO.test(L[c])&&opClean(c,i)&&!/[?]/.test(W.slice(c).join(' ').replace(/[.!;].*$/,''))?W.slice(c,i).join(' '):''};
 const invAt=(i,n)=>{const c=clauseAt(i);return INVO.test(L[c])&&opClean(c,i)&&!/[?]/.test(W.slice(c).join(' ').replace(/[.!;].*$/,''))&&AUX.test(L[i+n]||'')&&isSubj(i+n+1,true)>0};
 /* who agrees with the verb: "The end of the movie is…" is about the end, but "Most of our clients are…" is about the clients */
 const PREP=/^(of|in|to|at|on|for|with|by|from|about|near|behind|under|like|next|between|after|before|without)$/,QNT=/^(most|half|all|some|none|many|several|both|lots|plenty|the majority|the rest|a lot|a third|a quarter|two thirds|one third|\d+%|\d+ percent)$/;
 const headOf=i=>{if(!i||!PREP.test(L[i-1]))return '';let j=i-1;while(j>0&&!/[,.?!;:]$/.test(W[j-1])&&!isV(j-1)&&!WBASE.has(L[j-1])&&!WPRON[L[j-1]]&&!/^(that|which|who|because|if|when|and|but|so|than|while|where)$/.test(L[j-1]))j--;
  {const c=clauseAt(i);if(L[c]==='what'&&c<j)j=c}
  if(j>=i-1)return '';const h=[];for(let k=j;k<i&&!PREP.test(L[k]);k++)h.push(W[k]);if(!h.length)return '';
  if(L[i-1]==='of'&&QNT.test(h.join(' ').toLowerCase().replace(/^(about|almost|nearly|over|more than|less than) /,'')))return '';
  const low=WDET.has(L[j])||/^(what|one|each|every)$/.test(L[j]);if(!low&&!/^[A-Z]/.test(W[j]))return '';const t=h.join(' ').replace(/[,.?!]+$/,'');return low?t.charAt(0).toLowerCase()+t.slice(1):t};
 for(let i=0;i<W.length;i++){const w=W[i],x=L[i],nx=L[i+1]||'',end=/[.?!;]$/.test(w);
  const done=()=>{if(end||/,$/.test(w)){if(end){ctx={need:'subj',by:''};subj='';who=''}}};
  /* there is, there are */
  if(x==='there'&&/^(is|are|was|were)$/.test(nx)){const pl=nx==='are'||nx==='were',past=/^w/.test(nx);push(dec(w+' '+W[i+1],'be','יש',pl?[[w+' '+(past?'was':'is'),`אחריו בא יותר מדבר אחד, ולכן ${nx}.`],[past?'they were':'it is','״יש״ שמציג דבר חדש במקום מסוים הוא there, לא it או they.']]:[[w+' '+(past?'were':'are'),`אחריו בא דבר אחד, ולכן ${nx}.`],['it '+nx,'it מדבר על דבר שכבר הוזכר. ״יש״ שמציג דבר חדש הוא there.']]));ctx={need:'',by:''};i++;done();continue}
  if(x==="there's"){push(dec(w,'be','יש',[["it's","it's אומר ״זה…״. ״יש״ שמציג דבר חדש הוא there's."],['have','have מתאים רק כשיש מי שמחזיק: I have, she has. כאן אף אחד לא מחזיק, הדבר פשוט נמצא.']]));ctx={need:'',by:''};done();continue}
  /* a question word at the start, or a helper that jumped ahead */
  if(ctx.need==='subj'&&!subj){
   if(x==='which'&&/[?]/.test(sent)){rest.push(w);ctx={need:'subj',by:'q'};continue}
   if(WQ.map(q=>q.toLowerCase()).includes(x)&&(i===0||/[.?!,]$/.test(W[i-1]))&&/[?]/.test(W.slice(i).join(' ').replace(/[.!].*$/,''))&&nx&&!/[,]$/.test(w)){const how=x==='how'&&/^(much|many|long|often|old|far|big|late|early)$/.test(nx);if(how&&/^(much|many)$/.test(nx)){const ot=nx==='much'?'many':'much';push(dec(w+' '+W[i+1],'q','מילת השאלה',[[w+' '+ot,nx==='many'?'הדבר ששואלים עליו נספר אחד־אחד, ולכן many.':'הדבר ששואלים עליו לא נספר אחד־אחד, ולכן much.'],['What '+nx,'״כמה״ מתחיל תמיד ב־How.']]));i++;ctx={need:'subj',by:'q'};continue}
    if(how){rest.push(w,W[i+1]);i++;ctx={need:'subj',by:'q'};continue}
    const QH={what:'מה',where:'איפה, או לאן',when:'מתי',why:'למה',how:'איך',who:'מי'};const ds=WQ.filter(q=>q.toLowerCase()!==x);const a=ds[(W.length+x.length)%ds.length],c=ds[(W.length+x.length+2)%ds.length];push(dec(w,'q','מילת השאלה',[[a,`${a} הוא ״${QH[a.toLowerCase()]}״. כאן שואלים ״${QH[x]}״, ולכן ${capLike('A',x)}.`],[c,`${c} הוא ״${QH[c.toLowerCase()]}״. כאן שואלים ״${QH[x]}״, ולכן ${capLike('A',x)}.`]]));
    /* Who lives here? the question word is the one who does it */
    if(!/^(do|does|did|is|are|am|was|were|has|have|had)$/.test(nx)&&(WS[nx]||PS[nx]&&!WBASE.has(nx)||/ed$/.test(nx))){subj=w;who='he3'}ctx={need:'subj',by:'q'};continue}
   {const op=AUX.test(x)?invOpen(i):'';const n=op?isSubj(i+1,true):0;if(n){const sw=W.slice(i+1,i+1+n).join(' ').replace(/[,.?!]+$/,''),wh=whoOf(i+1,n),he=wh==='he3',dof=/^(do|does|did)$/.test(x),M=/^(can|could|should|will|would|must|might|may)$/.test(x);
    const flipW=[sw+' '+x,`אחרי ${op} בהתחלה הסדר מתהפך, כמו בשאלה: קודם ${x}, ואז ${sw}.`];
    const o2=dof?[sw,`אחרי ${op} בהתחלה צריך קרון לפני מי, כמו בשאלה. כשאין קרון אחר במשפט, ${x} קופץ קדימה.`]:M?[x+' '+sw+' to',`אחרי ${x} הפועל בא מיד, בלי to.`]
     :/^(have|has)$/.test(x)?[(x==='have'?'has':'have')+' '+sw,`עם ${sw} אומרים ${x}.`]:x==='had'?[(he?'have':'has')+' '+sw,`${he?'have':'has'} מדבר על עד עכשיו. כאן מדובר על משהו שקרה לפני רגע אחר, ולכן had.`]
     :/^(am|is|are)$/.test(x)?[(he?'are':'is')+' '+sw,`עם ${sw} אומרים ${x}.`]:[(x==='was'?'were':'was')+' '+sw,`עם ${sw} אומרים ${x}.`];
    flush();push(dec(W.slice(i,i+1+n).join(' '),'have','הקרון קפץ קדימה',[flipW,o2]));subj=sw;who=wh;i+=n;
    ctx=dof||M?{need:'base',by:x,mod:M}:/^(have|has|had)$/.test(x)?{need:'v3',by:x}:{need:'ing?',by:x};if(/[.?!;]$/.test(W[i]))ctx={need:'subj',by:''};continue}}
   const q=/[?]/.test(W.slice(i).join(' '));
   if(WNEG[x]&&q&&(i===0||ctx.by==='q')){const n=isSubj(i+1,true);if(n){rest.push(w);flush();const sw=W.slice(i+1,i+1+n).join(' ');out.push({w:sw,k:'subj',l:'מי'});subj=sw;who=whoOf(i+1,n);i+=n;ctx=/^(isn't|aren't|wasn't|weren't)$/.test(x)?{need:'ing?',by:x}:{need:'base',by:x,mod:!/^(don't|doesn't|didn't)$/.test(x)};continue}}
   if(/^(do|does|did|am|is|are|was|were|have|has|can|could|should|will|would|shall)$/.test(x)&&q&&(i===0||ctx.by==='q'||/,$/.test(W[i-1]||'')||/[.?!]$/.test(W[i-1]||''))){const n=isSubj(i+1,true);if(n){const wh=whoOf(i+1,n),sw=W.slice(i+1,i+1+n).join(' '),he=wh==='he3',be=wh==='i'?'am':he?'is':'are';
     if(x==='do'||x==='does')push(dec(w,'do','הקרון של השאלה',[[x==='do'?'does':'do',x==='do'?`does בא רק עם he, she, it. עם ${sw} אומרים do.`:`עם ${sw} אומרים does, כי זה he, she או it.`],[be,`${be} פותח שאלה על תיאור, מקום או מקצוע. כאן יש פועל רגיל, ולכן ${x}.`]]));
     else if(x==='did')push(dec(w,'do','הקרון של השאלה',[[he?'does':'do',`${he?'does':'do'} שואל על הווה. השאלה כאן על משהו שכבר קרה, ולכן did.`],[he||wh==='i'?'was':'were','was ו־were שואלים על תיאור או על מקום. כאן יש פועל רגיל, ולכן did.']]));
     else if(/^(am|is|are)$/.test(x))push(dec(w,'be','הקרון של השאלה',[[he?'are':'is',`עם ${sw} אומרים ${x}.`],[he?'does':'do',`${he?'does':'do'} בא לפני פועל רגיל. כאן ${/ing[.?!]?$/.test(W.slice(i+1+n).find(z=>/ing/.test(z))||'')?'הפועל עם ing, והוא צריך':'אין פועל רגיל, יש תיאור או מקום, ולכן'} ${x}.`]]));
     else if(/^(was|were)$/.test(x))push(dec(w,'be','הקרון של השאלה',[[x==='was'?'were':'was',`עם ${sw} אומרים ${x}.`],['did',`did בא לפני פועל רגיל. כאן ${/ing[.?!]?$/.test(W.slice(i+1+n).find(z=>/ing/.test(z))||'')?'הפועל עם ing, והוא צריך':'שואלים על תיאור או על מקום, ולכן'} ${x}.`]]));
     else if(/^(have|has)$/.test(x)){if(isV3(L[i+1+n])||/^(ever|been|you|already|just)$/.test(L[i+1+n]||''))push(dec(w,'have','הקרון של השאלה',[[x==='have'?'has':'have',`עם ${sw} אומרים ${x}.`],['did','did שואל על רגע מסוים בעבר. כאן שואלים על ״עד עכשיו״, ולכן '+x+'.']]));else rest.push(w)}
     else{const alt=WMOD[x]||['do','am'];push(dec(w,'have','הקרון של השאלה',[['do '+sw+' '+x,`${x} הוא קרון שקופץ לבד. do מיותר.`],[be,`${be} מתאים לתיאור או למקום. כאן צריך ${x}.`]]));}
     flush();out.push({w:sw,k:'subj',l:'מי'});subj=sw;who=wh;i+=n;
     const M=/^(can|could|should|will|would|shall)$/.test(x);ctx=x==='do'||x==='does'||x==='did'||M?{need:'base',by:capLike('A',x),mod:M}:/^(have|has)$/.test(x)?{need:'v3',by:capLike('A',x)}:{need:'ing?',by:x};if(/[.?!;]$/.test(W[i]))ctx={need:'subj',by:''},subj='';continue}}
   /* a contraction: I'm, she's, I've, I'll, I'd */
   if(WCB[x]&&x!=="there's"){const [s,b]=WCB[x];const pf=/'s$/.test(x)&&(nx==='been'||WADV.has(nx)&&isV3(L[i+2])&&nx!=='not'||/^(he|she)'s$/.test(x)&&isV3(nx)&&!WBASE.has(nx));if(pf){push(dec(w,'have','מי + has',[[s,`בלי has השומע חושב על רגע מסוים בעבר. ה־'s כאן היא has, והיא אומרת ״עד עכשיו״.`],[s+' have',`עם ${s} אומרים has, ובקיצור ${x}.`]]));subj=s;who='he3';ctx={need:'v3',by:x};done();continue}
     {const wr=s==='I'?"I is":s+' '+(b==='is'?'are':'is');push(dec(w,'be','מי + be',[[s,`בלי ${b} המשפט חסר. בעברית אין כאן מילה, ובאנגלית היא חובה: ${x.replace(/^i/,'I')}.`],[wr,`עם ${s} אומרים ${b}, ולכן ${x.replace(/^i/,'I')}.`]]));subj=s;who=WPRON[lc(s)]||'he3';ctx={need:'ing?',by:x.replace(/^i/,'I')};done();continue}}
   {const m=x.match(/^(i|you|we|they|he|she|it)'(ve|ll|d)$/);if(m){const s=m[1]==='i'?'I':m[1],be=s==='I'?"I'm":/^(he|she|it)$/.test(s)?s+"'s":s+"'re";const k=m[2];
     if(k==='ve'){push(dec(w,'have','מי + have',[[s,`בלי have השומע חושב על רגע מסוים בעבר. הקרון 've אומר ״עד עכשיו״.`],[be,`${be} אומר תיאור, או פעולה שקורית עכשיו. כאן צריך את have: ${x.replace(/^i/,'I')}.`]]));ctx={need:'v3',by:x.replace(/^i/,'I')}}
     else if(k==='ll'){push(dec(w,'have','מי + will',[[s,`בלי will זה נשמע כמו הרגל קבוע. 'll מסמן את העתיד.`],[be,`${be} לא בא לפני פועל רגיל. החלטה או הבטחה לעתיד באה עם 'll.`]]));ctx={need:'base',by:x.replace(/^i/,'I'),mod:true}}
     else{rest.push(w);ctx={need:'base',by:x.replace(/^i/,'I'),mod:true}}
     subj=s;who=WPRON[lc(s)];done();continue}}
   /* a subject before its verb */
   {let n=isSubj(i);if(n&&x==='that'&&!BEW.test(nx))n=0;if(n&&invAt(i,n))n=0;if(n){const sw=W.slice(i,i+n).join(' ').replace(/[,.?!]+$/,'');flush();out.push({w:W.slice(i,i+n).join(' '),k:'subj',l:'מי'});subj=headOf(i)||(/^[A-Z]/.test(sw)&&!/^I$/.test(sw)&&WDET.has(lc(sw.split(' ')[0]))?sw.charAt(0).toLowerCase()+sw.slice(1):WPRON[lc(sw)]&&sw!=='I'?sw.toLowerCase():sw);who=whoOf(i,n);i+=n-1;ctx={need:'verb',by:''};continue}}
   if(IRR&&(x==='if'||x==='wish'))irr=true;rest.push(w);if(end)ctx={need:'subj',by:''};continue}
  if(WADV.has(x)&&!end){rest.push(w);continue}
  if(ctx.need==='subj'&&subj){ctx={need:'verb',by:''}}
  if(ctx.need==='verb'){const he=who==='he3',be=who==='i'?'am':he?'is':'are';
   if(/^(am|is|are)$/.test(x)){push(dec(w,'be','be',[[who==='i'?'is':he?'are':'is',`עם ${subj} אומרים ${x}.`],['(בלי מילה)',`בעברית אין כאן מילה, אבל באנגלית ${x} הוא חובה.`]]));ctx={need:'ing?',by:x};done();continue}
   if(/^(was|were)$/.test(x)&&irr){irr=false;push(dec(w,'be','be, בדמיון',[[be,`${be} מתאים לדבר אמיתי. כאן מדמיינים, ולכן ${x}.`],['would be',`would בא רק בחלק של התוצאה. אחרי if ואחרי wish אומרים ${x}.`]]));ctx={need:'ing?',by:x};done();continue}
   if(/^(was|were)$/.test(x)){push(dec(w,'be','be, בעבר',[[x==='was'?'were':'was',`עם ${subj} אומרים ${x}.`],[be,`${be} אומר הווה. כאן מדובר על משהו שהיה, ולכן ${x}.`]]));ctx={need:'ing?',by:x};done();continue}
   if(irr&&x==="weren't"){irr=false;push(dec(w,'be','be, בדמיון',[["isn't","isn't מתאים לדבר אמיתי. כאן מדמיינים, ולכן weren't."],["didn't","didn't בא לפני פועל רגיל. כאן יש תיאור, ולכן weren't."]]));ctx={need:'ing?',by:x};done();continue}
   /* had + the third form: before another moment in the past, or an if about the past */
   if(x==='had'&&isV3(nx)&&!WBASE.has(nx)||x==='had'&&(nx==='been'||WADV.has(nx)&&isV3(L[i+2]))){const c=/\b(if|wish)$/i.test(W.slice(0,i-1).join(' '))||irr;push(dec(w,'have','הקרון had',c?[['would have',`would have בא רק בחלק של התוצאה. אחרי if ואחרי wish אומרים had, ואחריו הצורה השלישית.`],['have','have מגיע עד עכשיו. כאן מדמיינים עבר אחר, ולכן had.']]:[[he?'has':'have',`${he?'has':'have'} מגיע עד עכשיו. כאן זה קרה לפני רגע אחר בעבר, ולכן had.`],[who==='pl'||who==='you'?'were':'was','was ו־were לא באים לפני הצורה השלישית של פעולה כזאת. ״כבר קודם״ הוא had.']]));irr=false;ctx={need:'v3',by:'had'};continue}
   if(WNEG[x]){push(dec(w,/^(do|did)/.test(x)?'do':/^(is|are|was|were)/.test(x)?'be':'have','הקרון של השלילה',WNEG[x].map(o=>x==="didn't"&&o==="wasn't"&&who!=='he3'&&who!=='i'?"weren't":o).map(o=>[o,o==="doesn't"&&x==="don't"?`doesn't בא רק עם he, she, it. עם ${subj} אומרים don't.`:o==="don't"&&x==="doesn't"?`עם ${subj} אומרים doesn't, כי זה he, she או it.`:o==="isn't"&&x==="aren't"||o==="aren't"&&x==="isn't"||o==="weren't"&&x==="wasn't"||o==="wasn't"&&x==="weren't"||o==="hasn't"&&x==="haven't"||o==="haven't"&&x==="hasn't"?`עם ${subj} אומרים ${x}.`:x==="didn't"?(o==="don't"?"don't אומר שזה לא קורה באופן קבוע. כאן זה כבר עבר, ולכן didn't.":o+" שולל תיאור או מקום. לפני פועל רגיל אומרים didn't."):/^(isn't|aren't|wasn't|weren't)$/.test(o)?`${o} שולל תיאור או מקום. לפני פועל רגיל אומרים ${x}.`:/^(doesn't|don't|didn't)$/.test(o)&&/^(isn't|aren't|wasn't|weren't)$/.test(x)?`${o} בא רק לפני פועל רגיל בצורה שבמילון. כאן השלילה היא ${x}.`:/^(doesn't|don't)$/.test(o)?`${o} מדבר על הרגל. כאן מדובר על ״עד עכשיו״, ולכן ${x}.`:o==='not'?"not לא יכול לבוא לבדו לפני פועל. הוא צריך קרון שיחזיק אותו: don't.":`הקרון שולל את עצמו, בלי תוספות: ${x}.`])));
    ctx=/^(isn't|aren't|wasn't|weren't)$/.test(x)?{need:'ing?',by:x}:/^ha(ve|s)n't$/.test(x)?{need:'v3',by:x}:{need:'base',by:x,mod:!/^(don't|doesn't|didn't)$/.test(x)};done();continue}
   if(/^(have|has)$/.test(x)&&(isV3(nx)||WADV.has(nx)&&isV3(L[i+2]))&&nx!=='to'){push(dec(w,'have','הקרון have',[[x==='have'?'has':'have',`עם ${subj} אומרים ${x}.`],[be,`${be} אומר תיאור או פעולה של עכשיו. ״עד עכשיו״ נבנה עם ${x}.`]]));ctx={need:'v3',by:x};continue}
   if(/^(have|has)$/.test(x)&&nx==='to'){push(dec(w+' '+W[i+1],'have','חובה',[[x==='have'?'has to':'have to',`עם ${subj} אומרים ${x} to.`],[be+' need to','הקרון '+be+' מיותר. חובה היא '+x+' to.']]));ctx={need:'base',by:x+' to'};i++;continue}
   if(WMOD[x]){push(dec(w,'have','הקרון '+x,[[x+' to',`אחרי ${x} הפועל בא מיד, בלי to.`],[be+' '+x,`${x} הוא קרון בפני עצמו, ולכן ${be} מיותר.`]]));ctx={need:'base',by:x,mod:true};done();continue}
   if(x==='used'&&nx==='to'){push(dec(w+' '+W[i+1],'v2','פעם, וכבר לא',[['use to','במשפט חיובי כותבים used, עם d. רק אחרי did הוא חוזר ל־use.'],[he||who==='i'?'was':'were','was לא בא לפני פועל כזה. ״פעם הייתי…״ הוא used to.']]));ctx={need:'base',by:'used to',mod:true,nos:true};i++;continue}
   const v=mainVerb(w,subj,who,irr);if(v){irr=false;lastV=WBASE.has(x)?x:WS[x]||PS[x]||[...WBASE].find(b=>b+'ed'===x||b+'d'===x)||'';if(IRR&&lastV==='wish')irr=true;push(v);if(lastV==='wish'){ctx={need:'subj',by:''};subj='';continue}ctx={need:'',by:''};done();if(end){ctx={need:'subj',by:''};subj=''}continue}
   rest.push(w);if(x!=='and')ctx={need:'',by:''};if(end){ctx={need:'subj',by:''};subj=''}continue}
  if(ctx.need==='base'||ctx.need==='v3'||ctx.need==='ing?'){
   if(x==='have'&&ctx.need==='base'&&ctx.mod&&(isV3(nx)&&nx!=='to'&&!WBASE.has(nx)||nx==='been')){push(dec(w,'have','have',[['of',`בדיבור have נשמע כמעט כמו of, אבל זה תמיד have: ${ctx.by} have.`],['has',`אחרי ${ctx.by} המילה have לא משתנה, גם עם he ו־she.`]]));ctx={need:'v3',by:ctx.by+' have'};continue}
   if(ctx.need==='ing?'&&x==='used'&&nx==='to'||ctx.need==='ing?'&&/^getting$/.test(x)&&nx==='used'){if(x==='getting'){rest.push(w);ctx={need:'ing?',by:'getting'};continue}push(dec(w+' '+W[i+1],'v2','רגיל ל…',[['use to',`אחרי ${ctx.by} באה תמיד הצורה used to, עם d.`],['using to','using הוא ״משתמש״. ״רגיל ל…״ הוא used to.']]));ctx={need:'usedto',by:'used to'};i++;continue}
   if(x==='be'&&ctx.need==='base'){push(dec(w,'be','be',[['is',`אחרי ${ctx.by} הפועל כמו במילון, והצורה שבמילון היא be.`],['(בלי מילה)','בעברית אין כאן מילה, אבל באנגלית be הוא חובה.']]));ctx={need:'ing?',by:'be'};done();continue}
   if(ctx.need==='ing?'&&x==='going'&&nx==='to'&&WBASE.has(L[i+2])){push(dec(w+' '+W[i+1],'ing','תוכנית',[['go to',`אחרי ${ctx.by} צריך ing: going to.`],['will',`${ctx.by} כבר פתח את המבנה של תוכנית, ואחריו going to. will בא בלי be.`]]));ctx={need:'base',by:'going to',mod:true,nos:true};i++;continue}
   if(x==='been'&&ctx.need==='v3'){push(dec(w,'v3','be, בצורה השלישית',[['be',`אחרי ${ctx.by} באה הצורה השלישית, ושל be היא been.`],['was',`was היא צורת העבר, והיא באה לבד. אחרי ${ctx.by} אומרים been.`]]));ctx={need:'ing?',by:'been'};done();continue}
   let v=verbForm(w,L,i,ctx.need==='ing?'?{need:'ing',by:ctx.by}:ctx);
   if(!v&&ctx.need==='ing?'&&isV3(x)&&!WBASE.has(x)&&x!=='been'){const b=PP[x]||[...WBASE].find(y=>y+'ed'===x||y+'d'===x||(/y$/.test(y)&&y.slice(0,-1)+'ied'===x));if(b&&b!==x)v=dec(w,'v3','הצורה השלישית',[[b,`אחרי ${ctx.by} הפועל לא נשאר כמו במילון. כאן אומרים מה נעשה לדבר, ולכן הצורה השלישית: ${x}.`],[ing(b),`${ing(b)} אומר שהדבר עצמו עושה את הפעולה. כאן עשו לו אותה, ולכן ${x}.`]])}
   if(v){if(v.k==='v'||v.k==='v3')lastV=WBASE.has(lc(w))?lc(w):PP[lc(w)]||'';if(ctx.nos)v.o[0][1]=`אחרי ${ctx.by} הפועל תמיד כמו במילון, גם עם he ו־she: ${lc(w)}.`;else if(ctx.mod&&v.k==='v')v.o[0][1]=`אחרי ${ctx.by} הפועל לא משתנה, גם עם he ו־she: ${lc(w)}.`;push(v);ctx={need:'',by:''};if(end){ctx={need:'subj',by:''};subj=''}continue}
   rest.push(w);if(!(ctx.need==='base'&&isSubj(i)))ctx={need:'',by:''};if(end){ctx={need:'subj',by:''};subj=''}continue}
  if(ctx.need==='usedto'){const b=/ing$/.test(x)&&[...WBASE].find(v=>ing(v)===x);ctx={need:'',by:''};if(b){push(dec(w,'ing','הפועל עם ing',[[b,`אחרי used to של ״רגיל ל…״ הפועל מקבל ing: ${x}. ${b} מתאים ל״פעם הייתי…״.`],[s3(b),`אחרי used to של ״רגיל ל…״ הפועל מקבל ing: ${x}.`]]));if(end){ctx={need:'subj',by:''};subj=''}continue}}
  if(WOBJ.has(x)&&WTO.has(lastV)&&(nx==='to'||nx==='not'&&L[i+2]==='to')){const sb={me:'I',him:'he',her:'she',us:'we',them:'they'}[x];if(sb){const neg=nx==='not',tx=w+(neg?' not to':' to');push(dec(tx,'have','מי שאמור לעשות',[['that '+sb,`״ש…״ לא מתורגם כאן ל־that. אחרי ${lastV} באים האדם ואז to: ${tx}.`],[sb+(neg?' not to':' to'),`מי שמבקשים ממנו בא בצורה של ״אותי, אותו״: ${x}, ולא ${sb}.`]]));i+=neg?2:1;lastV='';ctx={need:'base',by:'to',mod:false,nos:true};continue}}
  if(WOBJ.has(x)&&WBARE.has(lastV)&&WBASE.has(nx)&&!end){rest.push(w);const v=W[i+1],b=nx,hp=lastV==='help';push(dec(v,'v','הפועל',[hp?[ing(b),`אחרי help הפועל כמו במילון: ${b}.`]:['to '+b,`אחרי ${lastV} הפועל בא בלי to: ${lastV} ${x} ${b}.`],[s3(b),`אחרי ${lastV} הפועל לא משתנה: ${b}.`]]));i++;lastV='';if(/[.?!]$/.test(v)){ctx={need:'subj',by:''};subj=''}continue}
  /* comparisons */
  if(CMPR[x]&&nx==='than'){const b=CMPR[x];push(dec(w,'adv','השוואה',[['more '+b,`${b} היא מילה קצרה, ולכן מוסיפים לה er: ${x}. more בא לפני מילים ארוכות.`],[SUPR_OF(b),`${SUPR_OF(b)} הוא ״הכי״. כשמשווים בין שניים אומרים ${x}.`]]));continue}
  if(x==='than'){push(dec(w,'rest','מ… (בהשוואה)',[['from','״מ…״ בהשוואה הוא than. from הוא ״מ…״ של מקום: from Israel.'],['that','that הוא ״ש…״ או ״ההוא״. בהשוואה אומרים than.']]));continue}
  if(/^(a|an)$/.test(x)&&nx&&!/^(lot|few|little|change)$/.test(nx)&&!/^(coffee|tea|beer)$/.test(nx)&&!/^(coffee|tea|beer)$/.test(L[i+2]||'')){push(dec(w,'rest',x,[[x==='a'?'an':'a',x==='a'?`${W[i+1].replace(/[.,!?]+$/,'')} מתחילה בצליל של עיצור, ולכן a.`:`${W[i+1].replace(/[.,!?]+$/,'')} מתחילה בצליל של תנועה, ולכן an.`],['(בלי מילה)',`לפני דבר אחד שאפשר לספור חייבים לשים ${x}, גם אם בעברית אין כאן מילה.`]]));if(end)ctx={need:'subj',by:''};continue}
  rest.push(w);
  if(end){ctx={need:'subj',by:''};subj=''}
  else if(/^(and|but|because|so|if|when|that)$/.test(x)&&(WPRON[nx]||WCB[nx]||/^(i|you|we|they|he|she|it)'(ve|ll)$/.test(nx))){ctx={need:'subj',by:''};subj=''}}
 flush();
 /* wagons without a decision that stand next to each other become one */
 const m=[];out.forEach(x=>{const p=m[m.length-1];if(!x.o&&p&&!p.o&&p.k===x.k&&x.k==='rest')p.w+=' '+x.w;else m.push(x)});
 /* a wrong wagon is never the same as the right one */
 m.forEach(x=>{if(x.o)x.o=x.o.map(([o,y])=>o.toLowerCase()===x.w.toLowerCase()&&/^(is|are|was|were)$/i.test(o)?[{is:'are',are:'is',was:'were',were:'was'}[o.toLowerCase()],'is ו־was מתאימים לאחד או לדבר אחד. are ו־were מתאימים ל־you וליותר מאחד.']:[o,y])});
 return trulyWrong(m,h)}
const SUPR_OF=b=>Object.keys(SUPR).find(k=>SUPR[k]===b)||('most '+b);
/* ---------- a wrong option has to be wrong ----------
   The rules above make the typical mistakes. In some sentences the same mistake gives correct English that says the same as the
   Hebrew: "I lost my keys" for "I've lost my keys", "It's Dana who found it" for "It was Dana…", "The data suggest", "When is the
   store open?". A learner who picks one of these is right, so there the option is replaced by one that is wrong in any reading.
   h = the Hebrew of the sentence. */
const HBPAST=/הי(ה|ו|ית|יתי|יתה|ינו|יתם)(?![א-ת])/,
 TIMEPAST=/\b(yesterday|ago|last (night|week|weekend|month|year|summer|winter|time|[a-z]+day)|(in|from) (19|20)\d\d|when|while|by the time|at the time)\b|\b(just )?as (i|we|he|she|they) (was|were)\b/i,
 SAYV=/\b(said|told|asked|mentioned|explained|admitted|claimed|knew|know|realized|thought)\b/i,
 GROUPN=/\b(team|family|company|staff|data|audience|group|government|band|crew|police|committee|majority)$/i,
 /* a verb in the dictionary form that is also a description: The store is open, The room is clean */
 BOTHV=/^(open|close|clean|clear|dry|warm|cool|empty|free|hurt|separate|complete)$/;
function trulyWrong(m,h){const all=m.map(x=>x.w+(x.p||'')).join(' '),hb=String(h||''),hWas=HBPAST.test(hb);
 m.forEach((x,j)=>{if(!x.o)return;const w=lc(x.w),A=m.slice(0,j).map(y=>y.w+(y.p||'')).join(' '),B=m.slice(j+1).map(y=>y.w+(y.p||'')).join(' '),al=A.toLowerCase(),bw=B.split(/\s+/).map(lc).filter(Boolean),v=bw.find(y=>!WADV.has(y))||'',sj=lc((m[j-1]&&m[j-1].k==='subj'?m[j-1].w:'').split(' ').pop());
  const subj=m[j-1]&&m[j-1].k==='subj'?m[j-1].w:(m[j+1]&&m[j+1].k==='subj'?m[j+1].w:''),one=!/^(you|we|they)$/.test(sj)&&!(/s$/.test(sj)&&!/(ss|us|is)$/.test(sj)),cond=/\b(if|wish|whether|though)\b/.test(al),isPast=y=>!!y&&y!=='been'&&y!=='used'&&(!!PS[y]||/^(cut|put|hit|hurt|set|let|read|shut|cost|quit)$/.test(y)||/ed$/.test(y)&&!WBASE.has(y)),cap=A?(a=>a):(a=>a.charAt(0).toUpperCase()+a.slice(1));
  const sw=(k,o,y)=>{x.o[k]=[/^i('|\b)/i.test(o)&&/^i/i.test(x.w)?o:cap(o),y]};
  x.o.forEach(([o0],k)=>{const o=lc(o0);
   /* I've lost = I lost, He's just called = He just called */
   if(/^(i|you|we|they)'ve$/.test(w)&&o===w.split("'")[0]&&isPast(v)&&!/\bsince\b/i.test(B))return sw(k,o0+' has',`has בא רק עם he, she, it. עם ${o0} אומרים have, ובקיצור ${x.w}.`);
   if(/^(he|she|it)'s$/.test(w)&&o===w.split("'")[0]&&x.l==='מי + has'&&isPast(v)&&!/\bsince\b/i.test(B))return sw(k,o0+"'ve",`'ve הוא have, והוא בא עם I, you, we, they. עם ${o0} אומרים has, ובקיצור ${x.w}.`);
   if(/^(i'm|you're|we're|they're|he's|she's|it's)$/.test(w)&&o===w.split("'")[0]&&x.l==='מי + be'&&isPast(v)&&v!=='tired'&&!ADJ.has(v))return sw(k,o0+' be',`be הוא הצורה שבמילון. במשפט הוא משתנה לפי מי: ${x.w}.`);
   /* Did the new version come out yet? */
   if(/^(have|has)$/.test(w)&&o==='did'&&WBASE.has(bw.slice(subj.split(' ').length).find(y=>!WADV.has(y))||''))return sw(k,w==='has'?'is':'are',`be לא בא לפני הצורה השלישית כששואלים מה קרה עד עכשיו. כאן צריך ${w}.`);
   /* was and were: the present says the same when the Hebrew has no היה, and after said or asked */
   if(/^(was|were)$/.test(w)&&/^(is|are|am)$/.test(o)&&x.l!=='be, בדמיון'&&!cond&&v!=='born'&&(!(hWas||TIMEPAST.test(all))||SAYV.test(A)&&!hWas)||/^(was|were)$/.test(w)&&/^(is|are|am)$/.test(o)&&/\b(asked|wondered)\b.* (if|whether)\b/.test(al))return sw(k,'did',`did בא לפני פועל כמו במילון. כאן יש תיאור, פעולה עם ing, או מה שנעשה לדבר, ולכן ${w}.`);
   /* If I was you, She asked if I were free */
   if(w==='were'&&o==='was'&&cond&&one&&sj)return sw(k,'would be','would בא רק בחלק של התוצאה. אחרי if ואחרי wish אומרים were.');
   if(w==='was'&&o==='were'&&cond&&one&&sj)return sw(k,'been','been בא רק אחרי have, has או had. כאן be לבדו, בעבר: was.');
   /* had spoken and has spoken: the Hebrew is the same */
   if(w==='had'&&/^(have|has)$/.test(o)&&x.l==='הקרון had'&&!cond&&!/\b(by then|hardly|no sooner|by the time)\b/.test(al)&&!/\b(when|before (i|we|he|she|they))\b/i.test(B))return sw(k,'having','having לא יכול להחזיק משפט. לפני הצורה השלישית, כשמדובר בעבר, בא had.');
   if(w==='had'&&/^(have|has)$/.test(o)&&/\b(asked|wondered)\b/.test(al))return sw(k,'having','having לא יכול להחזיק משפט. לפני הצורה השלישית, כשמדובר בעבר, בא had.');
   if(w==="couldn't"&&o==="can't"&&(bw[0]==='have'||SAYV.test(A)))return sw(k,'not could',"not לא בא לפני could. הוא מתחבר אליו מאחור: couldn't.");
   if(w==="wouldn't"&&o==="won't"&&(/so that/.test(al)||SAYV.test(A)))return sw(k,'not would',"not לא בא לפני would. הוא מתחבר אליו מאחור: wouldn't.");
   /* I take that as a compliment, We have to figure it out: without a word about the future both are fine */
   if(/'ll$/.test(w)&&o===w.split("'")[0]&&/^(have to|soon|get used|get the hang|take that|take questions|say yes|start with|pass)\b/i.test(B))return sw(k,x.w+' to',`אחרי 'll הפועל בא מיד, בלי to: ${x.w} ${bw[0]}.`);
   if(w==="there's"&&o==="it's"&&bw[0]==='been')return sw(k,'there','there לבדו לא אומר ״יש״. צריך אחריו גם is או has.');
   /* a group is one or many: The team is, The team are */
   if(GROUPN.test(subj)&&(/^(is|has|was|does)$/.test(w)&&/^(are|have|were|do)$/.test(o)||WS[w]===o)){if(w==='is'||w==='was')return sw(k,'be',`be הוא הצורה שבמילון. במשפט הוא משתנה לפי מי: ${w}.`);if(w==='does')return sw(k,'has','has בא לפני הצורה השלישית. כאן יש פועל רגיל, ולכן does.');const b=WS[w]||'have';return sw(k,ing(b),`ing לא עומד בלי be לפניו. עם ${subj.replace(/^The /,'the ')} אומרים ${w}.`)}
   /* open, close, clean: The store doesn't open = The store isn't open */
   if(BOTHV.test(v)||BOTHV.test(w)||BOTHV.test(PP[w]||w.replace(/ed$/,''))||BOTHV.test(w.replace(/d$/,''))||BOTHV.test(bw[subj.split(' ').length]||'')){const q=BOTHV.test(bw[subj.split(' ').length]||'');
    if(w==="isn't"&&o==="doesn't"&&BOTHV.test(v)||w==="doesn't"&&o==="isn't"&&BOTHV.test(v))return sw(k,'not','not לא יכול לבוא לבדו. הוא צריך קרון שיחזיק אותו: '+x.w+'.');
    if(w==='does'&&o==='is'&&q)return sw(k,'are','are הולך עם you, we, they. כאן שואלים על דבר אחד, ועל פועל רגיל, ולכן does.');
    if(w==='is'&&o==='does'&&q)return sw(k,'do','do הולך עם you, we, they, ובא לפני פועל רגיל. כאן שואלים על תיאור של דבר אחד, ולכן is.');
    const b=[w.replace(/ed$/,''),w.replace(/d$/,'')].find(y=>BOTHV.test(y));
    const aft=/\b(is|are|was|were|be|been|being)( (just|already|still|always|now))?$/.test(al);if(x.k==='v3'&&aft&&b&&o===b&&b!=='close')return sw(k,s3(b),`ה־s באה כשהפועל לבדו בהווה. כאן אומרים מה נעשה לדבר, ולכן ${x.w}.`);
    if(x.k==='v3'&&aft&&b&&b!=='clean'&&o===ing(b))return sw(k,b==='close'?'closes':'to '+w,b==='close'?'ה־s באה כשהפועל לבדו בהווה. אחרי be בא כאן התיאור closed.':`to בא רק לפני הצורה שבמילון. כאן ${x.w} בא מיד אחרי be.`)}
   if(/^(is|are)$/.test(w)&&o0==='(בלי מילה)'&&/^(opened|closed|started|changed|increased|finished)$/.test(v))return sw(k,'be',`be הוא הצורה שבמילון. במשפט הוא משתנה לפי מי: ${w}.`);
   /* I wonder if she's come */
   if(x.k==='ing'&&/^(come|become|run|gone)$/.test(o)&&/'s$/.test(al))return sw(k,ing(o)+'s',`ה־s לא באה אחרי ing. הצורה היא ${x.w}.`);
   /* What if we wait? Would you mind if I open? It turns out, A study finds */
   if(x.k==='v2'&&(/\bwhat if (i|we|you|they)$/.test(al)||/\bmind if (i|we)$/.test(al))&&WBASE.has(o)&&!hWas)return sw(k,'to '+o,`אחרי ${al.includes('mind')?'mind if':'What if'} בא מי שעושה, ואחריו הפועל, בלי to.`);
   if(w==='turned'&&o==='turns'&&bw[0]==='out')return sw(k,'turn','turn בלי סיומת לא הולך עם it. זה כבר קרה, ולכן turned.');
   if(w==='found'&&o==='finds'&&/\b(study|survey|report)$/.test(al))return sw(k,'find','find בלי סיומת לא הולך עם דבר אחד. זה כבר קרה, ולכן found.');
   /* She asked that I wait: correct, and formal */
   if(/^that /i.test(o0)&&/\bask(ed|s)?$/.test(al))return sw(k,'from '+x.w,`״ביקשה ממני״ לא מתורגם כאן ל־from. אחרי ask בא האדם מיד: ${x.w}.`)})});
 return m}
