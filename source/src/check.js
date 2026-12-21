/* ---------- the sentence checker: on the phone, with no AI ----------
   ckRun(text, tool) → {said, fixed, issues:[{i,n,from,to,why,soft}], spell:[{w,to}], uses: true / false / null}.
   It knows the mistakes Hebrew speakers make most often (the coach brief of every unit lists them), and it stays quiet
   when it is not sure: no sentence of the course may get a remark (test_logic checks all of them), so a rule that could
   fire on a correct sentence is narrowed or left out. It checks form, not meaning: "I live in the moon" passes. */

/* irregular verbs: base, past, V3. The course's own list (V3) is added on top */
const CKIRR={};('arise arose arisen|awake awoke awoken|bear bore born|beat beat beaten|become became become|begin began begun|bend bent bent|bet bet bet|bite bit bitten|bleed bled bled|blow blew blown|break broke broken|breed bred bred|bring brought brought|build built built|burst burst burst|buy bought bought|catch caught caught|choose chose chosen|come came come|cost cost cost|creep crept crept|cut cut cut|deal dealt dealt|dig dug dug|do did done|draw drew drawn|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feed fed fed|feel felt felt|fight fought fought|find found found|flee fled fled|fly flew flown|forbid forbade forbidden|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got gotten|give gave given|go went gone|grow grew grown|have had had|hear heard heard|hide hid hidden|hit hit hit|hold held held|hurt hurt hurt|keep kept kept|know knew known|lay laid laid|lead led led|leave left left|lend lent lent|let let let|lose lost lost|make made made|mean meant meant|meet met met|overcome overcame overcome|pay paid paid|put put put|quit quit quit|read read read|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|seek sought sought|sell sold sold|send sent sent|set set set|shake shook shaken|shoot shot shot|show showed shown|shrink shrank shrunk|shut shut shut|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|slide slid slid|speak spoke spoken|spend spent spent|spin spun spun|split split split|spread spread spread|stand stood stood|steal stole stolen|stick stuck stuck|sting stung stung|strike struck struck|swear swore sworn|sweep swept swept|swim swam swum|swing swung swung|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|upset upset upset|wake woke woken|wear wore worn|weep wept wept|win won won|withdraw withdrew withdrawn|write wrote written').split('|').forEach(x=>{const [b,p,pp]=x.split(' ');CKIRR[b]={p,pp}});
V3.verbs.forEach(v=>{if(!CKIRR[v.b])CKIRR[v.b]={p:v.p.split(' / ')[0],pp:String(v.pp).split(' / ')[0]}});
const CKPB={},CKPPB={};Object.keys(CKIRR).forEach(b=>{CKPB[CKIRR[b].p]=b;CKPPB[CKIRR[b].pp]=b});CKPB.were=CKPB.was='be';
const ckEd=b=>/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':DOUBLE.has(b)?b+b.slice(-1)+'ed':b+'ed';
const ckPast=b=>b==='be'?'was':CKIRR[b]?CKIRR[b].p:ckEd(b);
const ckPP=b=>b==='be'?'been':CKIRR[b]?CKIRR[b].pp:ckEd(b);
/* a regular past or V3 (worked, studied, stopped) back to its verb */
function ckEdB(w){if(!w)return null;if(CKPB[w])return CKPB[w];if(!/ed$/.test(w))return null;const c=[w.slice(0,-1),w.slice(0,-2),w.slice(0,-3)+'y',w.slice(0,-3)];return c.find(b=>WBASE.has(b)&&ckEd(b)===w)||null}
/* goed, buyed, teached: a regular ending on an irregular verb */
const CKREG={};Object.keys(CKIRR).forEach(b=>{if(/^(be|lie|hang|light|shine|sing|ring|put|quit|cost|see|speed|wake|bet|set|cut|hit|let|hurt|read|shut|burst|split|spread|upset|bear|fit|dig|spin|lead|feed|breed|bleed|flee|weep|creep|sweep|deal)$/.test(b))return;const p=CKIRR[b].p;[ckEd(b),b+b.slice(-1)+'ed',b.replace(/y$/,'ied')].forEach(f=>{if(f!==p&&f!==CKIRR[b].pp&&/ed$/.test(f))CKREG[f]=p})});

const CKSUB={i:1,you:2,we:2,they:2,he:3,she:3,it:3};
const CKOBJ={i:'me',he:'him',she:'her',we:'us',they:'them'};
const CKCON={"i'm":['i','am'],"you're":['you','are'],"we're":['we','are'],"they're":['they','are'],"he's":['he','is'],"she's":['she','is'],"it's":['it','is'],"i've":['i','have'],"you've":['you','have'],"we've":['we','have'],"they've":['they','have'],"i'll":['i','will'],"you'll":['you','will'],"he'll":['he','will'],"she'll":['she','will'],"we'll":['we','will'],"they'll":['they','will'],"it'll":['it','will']};
const CKBEV={am:1,is:3,are:2,"'m":1,"'s":3,"'re":2},CKBEP={was:1,were:2};
const CKMOD=new Set(['can','could','will','would','should','must','might','may','shall',"can't","couldn't","won't","wouldn't","shouldn't","mustn't","'ll"]);
const CKAUX=new Set([...CKMOD,'do','does','did',"don't","doesn't","didn't",'am','is','are','was','were',"isn't","aren't","wasn't","weren't",'have','has','had',"haven't","hasn't","hadn't",'to','not','let','lets','make','makes','made','help','helps','watch','see','saw','hear','heard','would','i','you','we','they','he','she','it']);
const CKADV=new Set(['always','usually','often','sometimes','never','really','also','just','still','only','rarely','seldom','normally','generally','already','even','actually','probably','definitely','almost','hardly','mostly']);
const CKCONJ=new Set(['and','but','or','so','because','when','if','that','while','although','though','since','until','before','after','where','who','which','unless','whether']);
/* words that are verbs but also a description after be (I'm free, I'm back, You're welcome): be + these is right */
const CKNOTV=new Set('like welcome free open close clean clear dry wet warm cool calm empty light dark right wrong fine quiet slow ready busy sure well mean kind fit last present content better best even double short long still fast hard near late early low high round alone level tidy tight total true idle narrow perfect separate slim smooth sharp square equal complete correct direct absent alert average black blue brown green white yellow gray grey red pink orange single bottom top cross ok okay done over out up down in on off through away set upset hurt cut shut quit cost home back part head worth due used born gone lost left broke broken lead sound own mind matter rest safe secure fair firm flat free poor rich sick slight still steady tough wide bright cold hot as about'.split(' '));
/* a feeling: I'm worry → I'm worried. A job: I'm cook → I'm a cook */
const CKFEEL=new Set('worry interest excite tire marry confuse surprise scare shock disappoint relax stress embarrass satisfy annoy impress bore amaze frighten frustrate exhaust overwhelm finish involve convince concern divorce engage injure retire motivate inspire prepare organize offend thrill delight please'.split(' '));
const CKJOB=new Set('cook guide coach judge nurse host model design'.split(' '));
/* verbs that are not also a common noun: safe after want, have, never */
const CKVS=new Set('go come eat buy see know learn speak say tell make be get take find visit stay leave live read write understand become meet sit give bring send think hear listen sing swim drive fly wait pay ask try sleep begin choose forget lose sell spend steal throw wear win teach catch feel keep hold grow fall break steal'.split(' '));
const CKSTATE=new Set('know need want understand believe remember belong prefer own recognize realize'.split(' '));
const CKDAY=new Set('monday tuesday wednesday thursday friday saturday sunday'.split(' ')),CKMON=new Set('january february april june july september october november december'.split(' '));
const CKNUM=new Set('one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred a few several many'.split(' '));
const CKUNC={informations:'information',advices:'advice',furnitures:'furniture',homeworks:'homework',researches:'research',equipments:'equipment',knowledges:'knowledge',luggages:'luggage',feedbacks:'feedback',softwares:'software',evidences:'evidence',progresses:'progress',traffics:'traffic'};
const CKCAP={english:'English',hebrew:'Hebrew',arabic:'Arabic',french:'French',spanish:'Spanish',russian:'Russian',german:'German',italian:'Italian',chinese:'Chinese',japanese:'Japanese',israeli:'Israeli',american:'American',british:'British',israel:'Israel',america:'America',europe:'Europe',london:'London',paris:'Paris',jerusalem:'Jerusalem',monday:'Monday',tuesday:'Tuesday',wednesday:'Wednesday',thursday:'Thursday',friday:'Friday',saturday:'Saturday',sunday:'Sunday',january:'January',february:'February',april:'April',june:'June',july:'July',september:'September',october:'October',november:'November',december:'December'};
const CKPLACE=new Set('israel america france england italy spain germany china japan canada russia egypt greece turkey india brazil mexico europe africa asia london paris jerusalem berlin rome madrid tokyo haifa eilat'.split(' '));
const CKJOBN=new Set('teacher student doctor nurse engineer programmer developer lawyer manager designer writer driver chef waiter waitress soldier pilot artist actor singer dancer accountant architect scientist researcher journalist photographer farmer officer beginner vegetarian vegan carpenter electrician plumber mechanic consultant freelancer entrepreneur psychologist therapist dentist pharmacist professor lecturer librarian cashier coach trainer athlete musician director producer editor analyst secretary assistant clerk guard firefighter judge tourist parent mother father teenager kid child baby'.split(' '));
const CKPRED=new Set('tired hungry thirsty happy sad busy sick ready late sure afraid sorry wrong angry cold hot nice beautiful good bad fine ok okay married single new old young tall short rich poor smart funny bored excited interested worried scared nervous lucky hungry fine great home here there right'.split(' '));
const CKNOUNA='idea place day question point plan movie book song city car job game story answer problem restaurant hotel house apartment team person man woman friend price deal choice decision trip thing chance opportunity way example reason feeling experience meeting party weekend week year month show series app phone computer course lesson test joke view word name gift dream solution option start time';
const CKADJA='good great nice bad big small long short beautiful interesting new old important easy hard difficult funny strange smart terrible wonderful amazing excellent perfect cool crazy serious real fair huge tiny simple quick fast slow';
const CKMORE=new Set('big small cheap fast slow old young tall short hot cold hard nice high low loud close far late long new good bad great rich poor warm cool strong weak clean dark quick safe sad kind smart wide deep thick thin near easy busy early heavy funny lazy dirty noisy happy'.split(' '));
const ckCmp=a=>CMPR[a]||(a==='good'?'better':a==='bad'?'worse':/e$/.test(a)?a+'r':/[^aeiou]y$/.test(a)?a.slice(0,-1)+'ier':CDBL.has(a)?a+a.slice(-1)+'er':a+'er');
const ckSup=a=>SUPR[a]||(a==='good'?'best':a==='bad'?'worst':/e$/.test(a)?a+'st':/[^aeiou]y$/.test(a)?a.slice(0,-1)+'iest':CDBL.has(a)?a+a.slice(-1)+'est':a+'est');
const CKVOW=/^(?:[aeio]|u(?!ni|s[eiu]|ser|tens|tili|ro|ku|ni)|hour|honest|honor|honour|heir)/;
const CKCONS=/^(?:uni|use|usu|user|euro|one|once|u\b|ufo|uk\b|us\b|uber)/;

function ckToks(s){const T=[];String(s).replace(/[’‘`]/g,"'").replace(/[“”]/g,'"').split(/\s+/).filter(Boolean).forEach(r=>{const m=r.match(/^([("«\[]*)(.*?)([.,!?;:)"»\]…]*)$/);const w=m[2];
 if(!w&&T.length){T[T.length-1].b+=r;return}T.push({a:m[1],w,b:m[3],l:w.toLowerCase()})});return T}

function ckRun(text,tool,o={}){const T=ckToks(text),L=T.map(x=>x.l),n=T.length,out=[],taken=new Set();
 const brk=i=>i>=0&&i<n&&/[.,!?;:…]/.test(T[i].b),stop=i=>i>=0&&/[.!?]/.test(T[i].b);
 const st=i=>i===0||stop(i-1),cst=i=>i===0||brk(i-1)||CKCONJ.has(L[i-1]);
 const ends=i=>i>=n-1||brk(i),span=(i,j)=>{for(let k=i;k<j;k++)if(brk(k))return false;return true};
 const M=(x,p)=>x!==undefined&&(typeof p==='function'?p(x):p instanceof Set?p.has(x):('|'+p+'|').includes('|'+x+'|'));
 const at=(i,...ps)=>{for(let k=0;k<ps.length;k++){const j=i+k;if(j<0||j>=n||!M(L[j],ps[k]))return false;if(k<ps.length-1&&brk(j))return false}return true};
 const W=(i,k)=>T.slice(i,i+k).map(x=>x.w).join(' ');
 /* the fix keeps the capital of the first word and the punctuation around the words it replaces */
 const fix=(i,k,to,why,o={})=>{for(let j=i;j<i+k;j++)if(taken.has(j))return false;for(let j=i;j<i+k;j++)taken.add(j);if(to&&/^[A-Z]/.test(T[i].w)&&!/^i\b/.test(L[i]))to=to[0].toUpperCase()+to.slice(1);if(to&&i>0&&!/^(I|I'm|I've|I'll|I'd)\b/.test(to)&&/^[A-Z]/.test(to)&&!/^[A-Z]/.test(T[i].w)&&!CKCAP[to.toLowerCase().split(' ')[0]]&&!CKPLACE.has(to.toLowerCase().split(' ')[0]))to=to[0].toLowerCase()+to.slice(1);
  out.push({i,n:k,from:W(i,k),to,why,soft:!!o.soft,c:o.c||CKC});return true};
 const isV=w=>!!w&&WBASE.has(w),b3=w=>w?WS[w]||S3B[w]||null:null,bP=w=>w?CKPB[w]||ckEdB(w):null;
 const subjAt=i=>{const c=CKCON[L[i]];return c?{p:CKSUB[c[0]],w:c[0],v:c[1],k:1}:CKSUB[L[i]]?{p:CKSUB[L[i]],w:L[i],v:null,k:0}:null};
 const pron=w=>w==='i'?'I':w;
 const s3x=(p,b)=>p===3?s3(b):b;
 const dont=(p,past)=>past?"didn't":p===3?"doesn't":"don't";
 const pastCtx=/\b(yesterday|ago|last (night|week|month|year|summer|winter|time|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b/i.test(text);
 /* every rule has a kind of mistake (c): the learner's map of mistakes counts by it */
 const R=[];let CKC='';R.c=c=>{CKC=c};const rpush=R.push.bind(R);R.push=f=>{f.c=CKC;return rpush(f)};

 /* irregular forms that do not exist: goed, buyed, childs, informations, cans */
 R.c('forms');
 R.push(()=>{for(let i=0;i<n;i++){const w=L[i];if(CKREG[w])fix(i,1,CKREG[w],`${bP(CKREG[w])||'הפועל'} הוא פועל חריג: העבר שלו ${CKREG[w]}, לא ${w}. בפעלים החריגים העבר לא נבנה עם ed, ולכן לומדים אותם בעל פה.`);
  else if(CKUNC[w]&&/^(show|are|were|have|suggest|indicate|prove|say)$/.test(L[i+1]||'')&&!brk(i))fix(i,2,CKUNC[w]+' '+({are:'is',were:'was',have:'has'}[L[i+1]]||L[i+1]+'s'),`${CKUNC[w]} היא מילה שלא סופרים באנגלית, ולכן אין לה s, והיא הולכת עם פועל של אחד: ${CKUNC[w]} ${({are:'is',were:'was',have:'has'}[L[i+1]]||L[i+1]+'s')}.`);
  else if(CKUNC[w])fix(i,1,CKUNC[w],`${CKUNC[w]} היא מילה שלא סופרים באנגלית (כמו ״מים״), ולכן אין לה s ואין לפניה a. אומרים some ${CKUNC[w]}, או a piece of ${CKUNC[w]} כשרוצים אחד.`);
  else if(/^(childs|peoples|mans|womans|persons|foots|tooths|mouses)$/.test(w)){const p={childs:'children',peoples:'people',mans:'men',womans:'women',persons:'people',foots:'feet',tooths:'teeth',mouses:'mice'}[w];fix(i,1,p,`הרבים של ${w.slice(0,-1)} חריג: ${p}. ${p==='people'?'people כבר רבים, ולכן אין לו s.':'לא מוסיפים לו s.'}`)}
  else if(/^(cans|musts|shoulds|wills|coulds|woulds|mights)$/.test(w))fix(i,1,w.slice(0,-1),`${w.slice(0,-1)} לא מקבל s, גם אחרי he / she / it: She can, He should. מילים כמו can ו־must לא משתנות אף פעם.`);
  else if(!o.speech&&/^(dont|doesnt|didnt|cant|wont|isnt|arent|wasnt|werent|havent|hasnt|couldnt|shouldnt|wouldnt|im)$/.test(w)&&!(w==='wont'||w==='cant'&&!cst(i))){const p=w==='im'?"I'm":w.replace(/nt$/,"n't");fix(i,1,p,`בקיצור יש גרש במקום האות שנפלה: ${p}.`,{soft:1})}
  else if(w==='hisself'||w==='theirselves'||w==='ourself'){const p={hisself:'himself',theirselves:'themselves',ourself:'ourselves'}[w];fix(i,1,p,`הצורה הנכונה היא ${p}.`)}}});

 /* be + a plain verb: I am live, She is work, I'm not understand, I was sleep */
 R.c('bev');
 R.push(()=>{for(let i=0;i<n-1;i++){const s=subjAt(i);if(!s||s.w==='it'||!cst(i))continue;let j=i+1,be=s.v;if(!be){if(CKBEV[L[j]]===undefined&&CKBEP[L[j]]===undefined)continue;be=L[j];j++}
  if(!(be in CKBEV||be in CKBEP))continue;if(s.v&&be==='is'&&!/'s$/.test(L[i]))continue;let neg=false,adv='';if(L[j]==='not'){neg=true;j++}else if(/n't$/.test(be))neg=true;if(CKADV.has(L[j])&&L[j]!=='just'){adv=L[j];j++}
  const v=L[j];if(j>=n||brk(j-1))continue;if(CKFEEL.has(v)&&!(v in CKIRR)){fix(j,1,ckPP(v),`${v} הוא פועל או שם. כדי לתאר איך מישהו מרגיש או מה המצב שלו, משתמשים בצורה עם ed אחרי am / is / are: I'm worried, I'm tired, She's interested.`);continue}if(!isV(v)||CKNOTV.has(v)||v==='like'&&/^(a|an|the|my|your|his|her|him|them|me|us|that|this)$/.test(L[j+1]||''))continue;if(L[j+1]==='to'&&!CKVS.has(v))continue;if(s.v&&/'s$/.test(L[i])&&CKPPB[v])continue;
  const past=be in CKBEP,S=pron(s.w),k=j-i+1;
  if(CKFEEL.has(v)){fix(j,1,ckPP(v),`${v} הוא פועל. כדי לתאר איך מישהו מרגיש או מה המצב שלו, משתמשים בצורה עם ed אחרי am / is / are: I'm worried, I'm tired, She's interested.`);continue}
  if(CKJOB.has(v)&&!neg&&!past){fix(j,1,'a '+v,`כשמספרים מה מישהו עושה בחיים (מקצוע), צריך a לפני המקצוע: I'm a ${v}. אם התכוונת לפעולה, הפועל עומד בלי am / is: I ${v}.`);continue}
  if(past){const p=ckPast(v),wb=s.p===1||s.p===3?'was':'were';if(!neg&&/\b(when|while)\b/.test(L.join(' '))&&!CKSTATE.has(v)){fix(i,k,`${S} ${wb} ${adv?adv+' ':''}${ing(v)}`,`was / were לא באים לפני פועל רגיל. כשמספרים מה היה באמצע ברגע שמשהו אחר קרה (when / while), מוסיפים ing: I was sleeping when you called.`);continue}fix(i,k,`${S} ${neg?"didn't "+(adv?adv+' ':'')+v:(adv?adv+' ':'')+p}`,`was / were לא באים לפני פועל רגיל. אם הפעולה קרתה ונגמרה, משתמשים בעבר: ${S} ${neg?"didn't "+v:p}. אם היא הייתה באמצע ברגע מסוים, מוסיפים ing: ${S} ${s.p===1||s.p===3?'was':'were'}${neg?"n't":''} ${ing(v)}.`);continue}
  if(neg){fix(i,k,`${S} ${dont(s.p)} ${adv?adv+' ':''}${v}`,`בשלילה של פועל רגיל משתמשים ב־don't / doesn't, לא ב־am not / isn't. ${S==='I'?"I'm not":S+(s.p===3?' is':' are')+' not'} בא לפני תיאור (${S==='I'?"I'm":S+(s.p===3?"'s":"'re")} not tired), ו־${dont(s.p)} לפני פועל: ${S} ${dont(s.p)} ${v}.`);continue}
  fix(i,k,`${S} ${adv?adv+' ':''}${s3x(s.p,v)}`,`am / is / are לא באים לפני פועל רגיל. בעברית אין ״להיות״ בהווה, ולכן קל להוסיף אותו מתוך הרגל. באנגלית am / is / are באים לפני תיאור (I'm tired) או לפני פועל עם ing (I'm working), ופועל רגיל עומד לבד: ${S} ${s3x(s.p,v)}.${s.p===3?' אחרי he / she / it הפועל מקבל s.':''}${CKSTATE.has(v)||/^(like|love|hate|have|agree|mean|cost|seem|belong)$/.test(v)?'':` ואם התכוונת למשהו שקורה עכשיו, מוסיפים ing: ${S==='I'?"I'm":S+(s.p===3?"'s":"'re")} ${ing(v)}.`}`)}});

 /* he / she / it + a plain verb: She work → She works */
 R.c('s3');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i];if(CKSUB[w]!==3||!cst(i))continue;if(i>0&&(CKAUX.has(L[i-1])||/^(let|make|made|help|watch|saw|see|hear|heard|have|had|get|got)$/.test(L[i-1])))continue;
  let j=i+1;if(CKADV.has(L[j]))j++;const v=L[j];if(j>=n||brk(j-1)||!isV(v)||CKNOTV.has(v)&&!/^(live|like)$/.test(v)||CKIRR[v]&&CKIRR[v].p===v||v==='be')continue;
  if(w==='it'&&!/^(work|works|cost|take|look|sound|seem|mean|matter|happen|depend|rain|snow|help|start|begin|open|close|smell|taste|feel|make)$/.test(v))continue;
  if(L[j+1]==='to'&&!/^(want|need|have|like|love|try|go|come|walk|drive|move|talk|listen|belong|travel|fly|run|return|speak|write|send|explain|agree)$/.test(v))continue;
  if(pastCtx){fix(j,1,ckPast(v),`יש במשפט מילת זמן של עבר (yesterday, ago, last), ולכן הפועל בעבר: ${ckPast(v)}.`);continue}
  fix(j,1,s3(v),`אחרי he / she / it בהווה הפועל מקבל s: She works, He likes, It costs. זה הסימן באנגלית שמדובר באחד (לא אני ולא אתה). בעברית הפועל משתנה לפי מי עושה בכל מצב, ובאנגלית רק כאן, ולכן קל לשכוח.`)}});

 /* I / you / we / they + a verb with s: I works → I work. The s belongs only to he / she / it */
 const CKNSUB=i=>i>0&&(CKAUX.has(L[i-1])||/^(let|make|made|help|helps|watch|saw|see|hear|heard|have|had|get|got|than|as|like|thank|with|for|to|from|about|at|of)$/.test(L[i-1]));
 R.c('s3');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],p=CKSUB[w];if(!(p===1||p===2)||!cst(i)||CKNSUB(i))continue;
  let j=i+1;if(CKADV.has(L[j]))j++;const v=L[j];if(j>=n||brk(j-1)||!v)continue;const b=v==='has'?'have':v==='does'?'do':v==='goes'?'go':b3(v);
  if(!b||b===v||b==='be'||!(CKVS.has(b)||/^(have|do|go|work|live|like|love|want|need|play|use|watch|take|make|cook|drive|study|teach|eat|drink|sleep|read|write|speak|know|think)$/.test(b)))continue;
  fix(j,1,b,`s בסוף הפועל באה רק אחרי he / she / it (She works). אחרי I / you / we / they הפועל עומד בלי s: ${w==='i'?'I':w[0].toUpperCase()+w.slice(1)} ${b}.`)}});
/* verbs of thinking and feeling: I know what happened yesterday is right, the past is in the other verb */
 const CKTHINK=/^(know|think|believe|remember|understand|hope|guess|mean|wonder|wish|suppose|doubt|realize|imagine|bet|feel|like|love|hate|miss|say|hear|agree|forget|see)$/;
 /* he / she / it with don't, and Do he…? : the s of he / she / it goes to do (doesn't, Does) */
 R.c('s3');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i];if(!/^(he|she|it)$/.test(w)||!cst(i)||CKNSUB(i))continue;if(L[i+1]==="don't")fix(i+1,1,"doesn't",`אחרי ${w} בא doesn't ולא don't: ה־s של he / she / it עוברת ל־do (${w} doesn't know).`)}
  if(L[0]==='do'&&/^(he|she|it)$/.test(L[1]||'')&&isV(L[2]||''))fix(0,1,'does',`בשאלה על ${L[1]} בא Does ולא Do: ה־s של he / she / it עוברת ל־do (Does ${L[1]} like it?).`)});
 /* a past time word, and an action verb that stayed in the present: Yesterday I go → I went */
 R.c('past');
 R.push(()=>{if(!pastCtx||/\b(every|usually|always|often|sometimes|never|now|today|tomorrow|tonight|next|will|since|for)\b/i.test(text))return;
  for(let i=0;i<n-1;i++){const w=L[i],p=CKSUB[w];if(!(p===1||p===2)||!(cst(i)||/^(yesterday|ago|night|week|month|year|weekend|summer|winter|time|then)$/.test(L[i-1]||''))||CKNSUB(i))continue;let j=i+1;if(CKADV.has(L[j])&&L[j]!=='never')j++;const v=L[j];if(j>=n||brk(j-1))continue;
   if(!/^(go|come|eat|buy|visit|watch|play|work|meet|cook|walk|call|stay|start|finish|travel|move|drive|fly|leave|arrive|sleep|swim|write|sell|send|spend|pay|bring|lose|win|find|give|run|sit|talk|study|learn|open|close|help|ask|wait|cry|laugh|dance|sing|drink|fall|break|build|wake|see|take|make|do|decide|get|begin)$/.test(v))continue;
   if(/^(get|do|make|take|see)$/.test(v)&&/^(it|that|this|what|why|how)$/.test(L[j+1]||''))continue;
   fix(j,1,ckPast(v),`יש במשפט מילת זמן של עבר (yesterday, ago, last), ולכן הפועל בעבר: ${w==='i'?'I':w[0].toUpperCase()+w.slice(1)} ${ckPast(v)}.`)}});

 /* do / does / did carry the s and the past: Does she works? She doesn't works. Did you went? I didn't saw. */
 R.c('dodid');
 R.push(()=>{for(let i=0;i<n-1;i++){const a=L[i];if(!/^(does|doesn't|did|didn't|do|don't)$/.test(a)||brk(i))continue;if(/^(did|didn't)$/.test(a)&&PASV.has(L[i+1])&&thing(i)){fix(i,2,(a==="didn't"?"wasn't ":'was ')+L[i+1],`המייל לא שלח משהו, אלא שלחו אותו, ולכן סביל: The email wasn't sent. אם התכוונת שמישהו לא שלח: I didn't send the email.`);continue}let j=i+1;
  if(/^(does|did|do)$/.test(a)){if(CKSUB[L[j]])j++;else if(/^(the|my|your|his|her|our|their|this|that)$/.test(L[j])&&!brk(j)&&!isV(L[j+1]))j+=2;else continue;if(L[j]==='not')j++}
  if(CKADV.has(L[j]))j++;if(j>=n||!span(i,j))continue;const v=L[j];let b=null,kind='';
  if(/^(does|doesn't)$/.test(a)&&b3(v)&&v!=='is'&&v!=='was'&&!CKNOTV.has(b3(v))){b=b3(v);kind='s'}else if(/^(did|didn't)$/.test(a)&&bP(v)&&bP(v)!==v&&!/^(was|were)$/.test(v)){b=bP(v);kind='p'}else if(/^(do|don't)$/.test(a)&&b3(v)&&CKSUB[L[i+1]]!==3&&/^(does|doesn't)$/.test(a)===false&&v!=='is'&&!CKNOTV.has(b3(v))&&L[j-1]!=='to'){b=b3(v);kind='s'}
  if(!b)continue;fix(j,1,b,kind==='p'?`did / didn't כבר אומרים שזה עבר, ולכן הפועל שאחריהם חוזר לצורה הבסיסית: Did you go? I didn't see. העבר לא נכתב פעמיים.`:`does / doesn't כבר נושאים את ה־s, ולכן הפועל שאחריהם בלי s: Does she work? She doesn't work. ה־s לא נכתבת פעמיים.`)}});

 /* can / must / should / will + to, s, ing or past */
 R.c('modal');
 R.push(()=>{for(let i=0;i<n-1;i++){const m=L[i];if(!CKMOD.has(m)&&!/'ll$/.test(m))continue;if(m==='would'&&/^(like|love|rather|prefer)$/.test(L[i+1]))continue;let j=i+1;if(CKSUB[L[j]]&&/^(can|could|will|would|should|must|might|may|shall)$/.test(m)&&i===0||CKSUB[L[j]]&&st(i))j++;if(L[j]==='not')j++;if(CKADV.has(L[j]))j++;if(j>=n||brk(j-1))continue;const v=L[j],M0=m.replace(/^.*'ll$/,'will');
  if(v==='to'&&isV(L[j+1])&&!brk(j)&&!/^(ought|have|used)$/.test(m)){fix(j,1,'',`אחרי ${M0} בא פועל בסיסי בלי to: I can swim, You should rest. בעברית אומרים ״יכול לשחות״, וה־ל׳ נשמעת כמו to, אבל באנגלית היא מיותרת. (have to ו־need to הם יוצאי הדופן: I have to go.)`);continue}
  if(b3(v)&&!CKNOTV.has(b3(v))&&v!=='is'&&v!=='has'){fix(j,1,b3(v),`אחרי ${M0} בא תמיד הפועל הבסיסי, בלי s, גם אחרי he / she / it: She can swim, He will call.`);continue}
  if(v==='has'&&!/^(should|could|would|must|might|may)$/.test(M0)){fix(j,1,'have',`אחרי ${M0} בא הפועל הבסיסי: have, גם אחרי he / she / it.`);continue}
  if(/ing$/.test(v)&&isV(v.replace(/ing$/,''))||/ing$/.test(v)&&isV(v.replace(/ing$/,'e'))||/ing$/.test(v)&&isV(v.replace(/(.)\1ing$/,'$1'))){if(L[j-1]==='be'||/^(be)$/.test(L[j-1]))continue;const b=[v.replace(/ing$/,''),v.replace(/ing$/,'e'),v.replace(/(.)\1ing$/,'$1')].find(x=>isV(x)&&ing(x)===v);if(!b)continue;
   fix(j,1,b,`אחרי ${M0} בא הפועל הבסיסי, בלי ing: I will call, She can come.${M0==='will'?' (I\'m going to ו־I\'ll be calling הם מבנים אחרים.)':''}`);continue}
  if(v==='used'&&L[j+1]==='to'&&/^(will|won't)$/.test(M0)){fix(j,1,'get used',`״תתרגל לזה״ באנגלית: You'll get used to it. אחרי will בא get used to.`);continue}
  if(v==='being'&&isV(L[j+1]||'')&&!brk(j)){fix(j,2,'be '+ing(L[j+1]),`אחרי ${M0} בא be, ואחריו פועל עם ing: We'll be eating. being לא בא אחרי ${M0}.`);continue}
  const pb=bP(v);const qst=j>i+1&&CKSUB[L[i+1]];if(pb&&pb!==v&&!/^(was|were|had)$/.test(v)&&!(CKIRR[pb]&&CKIRR[pb].pp===v&&L[j-1]==='have')){const sen0=L.join(' ');if(!qst&&M0==='will'&&/\bby\b/.test(sen0)){fix(j,1,'have '+ckPP(pb),`״עד אז אסיים״ באנגלית: I'll have finished by then. will have + V3 מספר מה יהיה גמור עד זמן מסוים.`);continue}
   if(!qst&&(/^(should|could|must|might|may|shouldn't|mustn't)$/.test(M0)||/^(would|wouldn't)$/.test(M0)&&/\b(if|wish|yesterday|ago)\b/.test(sen0))){fix(j,1,'have '+ckPP(pb),`כשמדברים על העבר אחרי ${M0}, מוסיפים have ואז V3: I should have called (הייתי צריך להתקשר). ${M0} + עבר לבד לא קיים באנגלית.`)}else fix(j,1,pb,`אחרי ${M0} בא הפועל הבסיסי, לא עבר: I can go, I couldn't sleep.${/^(would|wouldn't)$/.test(M0)?' (על משהו שהיה יכול לקרות בעבר אומרים would have + V3.)':''}`)}}});

 /* the modal itself: She cans, Do you can, I didn't can, will can */
 R.c('modal');
 R.push(()=>{for(let i=0;i<n-1;i++){if(/^(do|does|did)$/.test(L[i])&&CKSUB[L[i+1]]&&at(i+2,'can|must|should')){const s=L[i+1];fix(i,3,(L[i+2]==='can'&&L[i]==='did'?'could':L[i+2])+' '+pron(s),`${L[i+2]} לא צריך do: הופכים את הסדר: ${L[i+2]==='can'?'Can you swim?':'Should I go?'} כמו בשאלה עם be.`)}
  else if(/^(didn't|don't|doesn't)$/.test(L[i])&&L[i+1]==='can')fix(i,2,L[i]==="didn't"?"couldn't":"can't",`can לא צריך do. השלילה של can היא can't, ובעבר couldn't: I couldn't come.`);
  else if(/^(will|'ll|won't)$/.test(L[i])&&L[i+1]==='can')fix(i,2,(L[i]==="won't"?"won't":'will')+' be able to',`אחרי will לא בא can. בעתיד אומרים will be able to: I'll be able to help.`);
  else if(L[i]==='no'&&at(i+1,'can|must|should|will')&&i>0&&CKSUB[L[i-1]])fix(i,2,L[i+1]==='will'?"won't":L[i+1]==='can'?"can't":L[i+1]+"n't",`השלילה נבנית עם not אחרי ${L[i+1]}: ${L[i+1]==='can'?"can't":L[i+1]+"n't"}. no לפני פועל זה תרגום של ״לא״ מילה במילה.`)}});

 /* I not like → I don't like; I no have → I don't have */
 R.c('neg');
 R.push(()=>{for(let i=0;i<n-2;i++){const s=CKSUB[L[i]];if(!s||!cst(i)||!/^(not|no)$/.test(L[i+1]))continue;const v=L[i+2];if(!isV(v)||CKNOTV.has(v)&&!/^(like|live|mind)$/.test(v)||CKMOD.has(v))continue;const b=b3(v)||v;
  fix(i,3,`${pron(L[i])} ${pastCtx?"didn't":dont(s)} ${b}`,`שלילה של פועל רגיל בונים עם ${pastCtx?"didn't":"don't / doesn't"}: I don't like, She doesn't work. ${L[i+1]} לבד לפני פועל זה ״לא״ בתרגום מילה במילה, ובאנגלית צריך את העוזר.`)}});

 /* double negatives: I don't have no time, I don't never, Nobody doesn't know */
 R.c('neg');
 R.push(()=>{const NEGW={never:'ever',nothing:'anything',nobody:'anybody','no':'any',nowhere:'anywhere',none:'any'};for(let i=0;i<n;i++){if(!/n't$/.test(L[i])&&L[i]!=='not')continue;for(let j=i+1;j<Math.min(n,i+4);j++){if(brk(j-1))break;const w=L[j];if(NEGW[w]&&!(w==='no'&&(L[j+1]==='one'||ends(j)||/^(longer|more|matter|way|problem)$/.test(L[j+1])))){fix(j,1,NEGW[w],`באנגלית שלילה אחת מספיקה. אחרי ${T[i].w} באים any, ever, anything, anyone: I don't have any time. I didn't see anyone. בעברית ״אין לי שום זמן״ עם שתי שלילות, ובאנגלית זה נשמע כמו שלילה כפולה.`);break}}}
  for(let i=0;i<n-2;i++)if(/^(nobody|nothing|no one)$/.test(L[i])&&/^(doesn't|don't|didn't)$/.test(L[i+1])&&isV(L[i+2])&&cst(i))fix(i+1,2,L[i+1]==="didn't"?ckPast(L[i+2]):s3(L[i+2]),`${L[i]} כבר שלילה, ולכן הפועל בחיוב: Nobody knows. Nothing happened. עם doesn't זה נשמע כמו שלילה כפולה.`)});

 /* questions: Where you live? What means this word? Who does live here? Are you like…? Do you are…? */
 R.c('q');
 R.push(()=>{for(let i=0;i<n-2;i++){if(!st(i))continue;const q=L[i];const qq=/[?]/.test((T.slice(i).find(x=>/[.!?]/.test(x.b))||{b:''}).b);
  if(QW.has(q)&&q!=='who'){const s=CKSUB[L[i+1]];const v=L[i+2];if(s&&s!==undefined&&!brk(i+1)&&qq){let b=null,aux='';if(isV(v)&&!CKNOTV.has(v)&&!CKMOD.has(v)){b=v;aux=s===3?'does':'do'}else if(b3(v)&&!CKNOTV.has(b3(v))&&v!=='is'){b=b3(v);aux='does'}else if(bP(v)&&bP(v)!==v&&!/^(was|were)$/.test(v)){b=bP(v);aux='did'}
    if(b&&!/^(be)$/.test(b)){fix(i,3,`${q} ${aux} ${pron(L[i+1])} ${b}`,`שאלה באנגלית צריכה עוזר לפני מי שעושה: Where do you live? What does she do? Where did you go? בעברית שואלים רק בטון (״איפה אתה גר?״), ולכן קל לשכוח את do / does / did.`);continue}}
   if(q==='what'&&/^(means|mean)$/.test(L[i+1])&&qq){let e=i+2;while(e<n&&!/[?]/.test(T[e].b))e++;if(e<n&&e>i+1){fix(i,e-i+1,`What does ${W(i+2,e-i-1).replace(/[?]$/,'')} mean`,`גם כאן צריך does, והפועל mean עובר לסוף: What does this word mean? (מה ״זה אומר״ בעברית בא באותו סדר כמו משפט רגיל.)`);continue}}}
  if(q==='who'&&/^(does|do|did)$/.test(L[i+1])&&isV(L[i+2])&&!CKSUB[L[i+2]]&&!/^(the|a|my|your|his|her)$/.test(L[i+2])){fix(i+1,2,L[i+1]==='did'?ckPast(L[i+2]):s3(L[i+2]),`כש־who הוא מי שעושה את הפעולה, לא מוסיפים do / does / did: Who lives here? Who called? (does בא רק כששואלים על מי שהפעולה נעשית לו: Who does she like?)`);continue}
  if(/^(are|is|am)$/.test(q)&&CKSUB[L[i+1]]&&L[i+1]!=='it'&&qq){const v=L[i+2];if(isV(v)&&(!CKNOTV.has(v)||v==='like'&&!/^(a|an|the|my|your|his|her|their|our|him|them|me|us|that|this|everyone|other|each)$/.test(L[i+3]||''))&&!CKFEEL.has(v)&&!/ing$/.test(v)){const s=CKSUB[L[i+1]];fix(i,3,`${s===3?'Does':'Do'} ${pron(L[i+1])} ${v}`,`${v} הוא פועל, ולכן השאלה מתחילה ב־${s===3?'Does':'Do'}: ${s===3?'Does she':'Do you'} ${v}…? Are / Is באים לפני תיאור או לפני פועל עם ing: Are you tired? Are you working?`);continue}}
  if(/^(do|does)$/.test(q)&&CKSUB[L[i+1]]&&/^(are|is|am)$/.test(L[i+2]))fix(i,3,`${L[i+2][0].toUpperCase()+L[i+2].slice(1)} ${pron(L[i+1])}`,`עם be לא צריך do: הופכים את הסדר: Are you ready? Is she here?`)}});

 /* a question by tone only: You speak English? (fine in speech) */
 R.c('q');
 R.push(()=>{for(let i=0;i<n-1;i++){if(!st(i))continue;const s=CKSUB[L[i]];if(!s||s===1||L[i]==='it')continue;let e=i;while(e<n&&!/[.!?]/.test(T[e].b))e++;if(e>=n||!/\?/.test(T[e].b)||e-i>8||!span(i,e))continue;const v=L[i+1];let b=null,aux='';
  if(isV(v)&&!CKNOTV.has(v)&&!CKMOD.has(v)){b=v;aux=s===3?'does':'do'}else if(s===3&&b3(v)&&!CKNOTV.has(b3(v))&&!/^(is|has)$/.test(v)){b=b3(v);aux='does'}if(!b||b==='be')continue;
  fix(i,2,`${aux} ${pron(L[i])} ${b}`,`בדיבור אמריקאי מבינים את זה עם טון של שאלה, אבל השאלה הרגילה מתחילה בעוזר: ${aux==='do'?'Do you':'Does she'} ${b}…? כדאי להתרגל לצורה הזאת, כי היא זו שתצטרך בכל שאלה עם מילת שאלה.`,{soft:1})}});

 /* short answers: Yes, I'm. Yes, I like. */
 R.c('q');
 R.push(()=>{for(let i=0;i<n;i++){const c=CKCON[L[i]];if(c&&/^(am|is|are|have|will)$/.test(c[1])&&ends(i)&&i>0&&/^(yes|no)$/.test(L[i-1]))fix(i,1,`${pron(c[0])} ${c[1]}`,`בתשובה קצרה, כשהעוזר בסוף, לא מקצרים: Yes, I am. Yes, she is. הקיצור I'm בא רק כשיש משהו אחריו (I'm tired).`);
  else if(i>1&&/^(yes|no)$/.test(L[i-2])&&CKSUB[L[i-1]]&&/^(like|love|want|need|enjoy|prefer|hate|likes|loves|wants|needs)$/.test(L[i])&&ends(i)){const s=CKSUB[L[i-1]],neg=L[i-2]==='no';fix(i,1,neg?dont(s):s===3?'does':'do',`בתשובה קצרה עונים עם העוזר של השאלה: Do you like it? ${neg?"No, I don't.":'Yes, I do.'} ${L[i]} בלי מה אוהבים או רוצים נשאר תלוי באוויר.`)}}});

 /* a / an by the sound */
 R.c('art');
 R.push(()=>{for(let i=0;i<n-1;i++){const a=L[i],w=L[i+1];if(!/^(a|an)$/.test(a)||brk(i)||/^[A-Z0-9]{2,}$/.test(T[i+1].w)||/^\d/.test(w)||!/^[a-z]/.test(w))continue;if(i>0&&/^(vitamin|plan|type|grade|class|section|part|letter)$/.test(L[i-1]))continue;
  const vow=CKVOW.test(w)&&!CKCONS.test(w);if(a==='a'&&vow)fix(i,1,'an',`לפני מילה שמתחילה בצליל של תנועה (a, e, i, o, u כמו ב־apple, hour) אומרים an: an ${w}. הכלל הולך לפי הצליל, לא לפי האות.`);
  else if(a==='an'&&!vow&&!/^h/.test(w))fix(i,1,'a',`an בא רק לפני צליל של תנועה (an apple, an hour). לפני צליל של עיצור אומרים a: a ${w}${/^u|^eu|^one/.test(w)?' (המילה מתחילה בצליל ״יו״ או ״וו״, שהוא עיצור)':''}.`)}});

 /* adjectives: bigs houses, more bigger, more big, the most big, more good, then / from after a comparison, very better */
 R.c('adj');
 R.push(()=>{for(let i=0;i<n;i++){const w=L[i];
  if(/s$/.test(w)&&(ADJ0.has(w.slice(0,-1))||CKMORE.has(w.slice(0,-1)))&&!/^(goods|news|olds|lows|highs|greats|finals|fasts)$/.test(w)&&/s$/.test(L[i+1]||'')&&!brk(i)){fix(i,1,w.slice(0,-1),`תיאור באנגלית לא מקבל s, גם לפני רבים: big houses, good friends. רק השם מקבל s.`);continue}
  if(w==='more'&&i<n-1&&!brk(i)){const a=L[i+1];if(/er$/.test(a)&&(CMPR&&Object.values(CMPR).includes(a)||/^(better|worse|bigger|easier|cheaper|faster)$/.test(a))){fix(i,1,'',`${a} כבר אומר ״יותר״, ולכן more מיותר. תיאור קצר מקבל er, ארוך מקבל more, ולא את שניהם.`);continue}
   if(CKMORE.has(a)&&!/^(of|and)$/.test(L[i+2]||'')&&L[i-1]!=='no'&&L[i-1]!=='any'&&!(a==='close'&&L[i+2]==='to')){const fr=L[i+2]==='from'&&!brk(i+1);fix(i,fr?3:2,ckCmp(a)+(fr?' than':''),`${a} היא מילה קצרה, ולכן ״יותר ${a}״ זה ${ckCmp(a)}: מוסיפים er. more בא לפני מילים ארוכות: more expensive, more interesting.`);continue}}
  if(w==='most'&&i<n-1&&!brk(i)&&CKMORE.has(L[i+1])&&!/^(of)$/.test(L[i+2]||'')){fix(i,2,ckSup(L[i+1]),`${L[i+1]} היא מילה קצרה, ולכן ״הכי ${L[i+1]}״ זה the ${ckSup(L[i+1])}: מוסיפים est. the most בא לפני מילים ארוכות: the most expensive.`);continue}
  if(w==='most'&&i<n-1&&/est$/.test(L[i+1])){fix(i,1,'',`${L[i+1]} כבר אומר ״הכי״, ולכן most מיותר.`);continue}
  if((/er$/.test(w)&&(Object.values(CMPR||{}).includes(w)||/^(better|worse|more|less)$/.test(w))||w==='more'||w==='less')&&i<n-1&&L[i+1]==='then'){fix(i+1,1,'than',`אחרי השוואה בא than, עם a: bigger than, more than. then עם e זה ״אז״.`);continue}
  if(/er$/.test(w)&&Object.values(CMPR||{}).includes(w)&&L[i+1]==='from'&&!brk(i)){fix(i+1,1,'than',`״יותר … מ…״ באנגלית: ${w} than. from לא בא אחרי השוואה.`);continue}
  if(w==='very'&&/^(better|worse|bigger|smaller|cheaper|faster|easier|harder|more|less|older|younger)$/.test(L[i+1]||'')){fix(i,1,'much',`לפני השוואה מחזקים עם much או a lot, לא very: much better, a lot cheaper.`);continue}
  if(/^(expensiver|expensivest|interestinger|beautifuler|importanter|difficulter)$/.test(w)){const b=w.replace(/(er|est)$/,'');fix(i,1,(/est$/.test(w)?'the most ':'more ')+b,`${b} היא מילה ארוכה, ולכן לא מוסיפים לה ${/est$/.test(w)?'est':'er'}. אומרים ${(/est$/.test(w)?'the most ':'more ')+b}.`)}}});

 /* much / many, a lot of, too much + adjective, enough + adjective */
 R.c('qty');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];if(brk(i))continue;
  if(w==='much'&&(/^(people|children|men|women|friends|things|books|cars|problems|questions|years|days|hours|times|ideas|languages|countries|places|kids|students|users|words|mistakes|emails|messages|apps|games|movies|songs)$/.test(x))&&!/^(very|so|as|too|how)$/.test(L[i-1]||'')||w==='much'&&x&&/^(people|children)$/.test(x)){fix(i,1,'many',`much הולך עם מה שלא סופרים (much time, much money), ו־many עם מה שסופרים, ברבים: many ${x}.`);continue}
  if(w==='much'&&/^(how|so|too)$/.test(L[i-1]||'')&&/^(people|children|friends|things|books|cars|problems|questions|years|days|hours|times|ideas|languages|countries|kids|students|words|mistakes|emails|messages)$/.test(x)){fix(i,1,'many',`${x} זה משהו שסופרים, ולכן ${L[i-1]} many ${x}. much בא עם מה שלא סופרים: ${L[i-1]} much time.`);continue}
  if(w==='lot'&&L[i-1]==='a'&&/^(people|of)$/.test(x)===false&&/^(people|friends|things|time|money|work|problems|questions|ideas|fun)$/.test(x)){fix(i,1,'lot of',`a lot צריך of לפני מה שבא אחריו: a lot of ${x}. בלי מה שבא אחריו, a lot עומד לבד: I like it a lot.`);continue}
  if(w==='too'&&x==='much'&&(CKMORE.has(L[i+2])||/^(expensive|difficult|complicated|crowded|busy|tired|late|early|hot|cold|small|big)$/.test(L[i+2]||''))&&!brk(i+1)){fix(i,2,'too',`לפני תיאור אומרים too לבד: too ${L[i+2]}. too much בא לפני דבר: too much money, too much noise.`);continue}
  if(w==='enough'&&(CKMORE.has(x)||/^(good|old|big|strong|fast|tall|smart|experienced|ready|warm|cheap)$/.test(x))&&!/^(of)$/.test(L[i+2]||'')&&!/^(a|an|the)$/.test(L[i-1]||'')){fix(i,2,x+' enough',`enough בא אחרי תיאור: ${x} enough. לפני דבר הוא בא לפניו: enough time, enough money.`);continue}
  if(w==='this'&&/^(people|kids|children|days|things|guys|men|women|ones|books|shoes|clothes|students|questions|words)$/.test(x)){fix(i,1,'these',`${x} זה רבים, ולכן these (קרוב) או those (רחוק): these ${x}. this ו־that באים רק לפני אחד.`);continue}
  if(w==='an'&&/^(advice|information|homework|furniture|news|research)$/.test(x)){fix(i,2,(x==='advice'?'some advice':'some '+x),`${x} היא מילה שלא סופרים, ולכן אין לפניה a / an. אומרים some ${x}, או a piece of ${x}.`);continue}}});

 /* very + verb, like very much X */
 R.c('adj');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];if(w==='very'&&/^(like|love|enjoy|want|hate|miss|need|appreciate|agree|liked|loved|enjoyed|wanted|hated|missed|likes|loves|enjoys|wants)$/.test(x)&&!brk(i))fix(i,1,'really',`very בא לפני תיאור (very good), לא לפני פועל. כדי לחזק פועל אומרים really: I really ${x} it, או בסוף: I ${x} it very much.`);
  else if(/^(like|love|enjoy|likes|loves|enjoys|liked|loved|enjoyed)$/.test(w)&&at(i+1,'very','much')&&i+3<n&&!brk(i+2)){let e=i+3;while(e<n-1&&!brk(e))e++;fix(i+1,e-i,W(i+3,e-i-2).replace(/[.,!?]$/,'')+' very much',`very much בא בסוף, אחרי מה שאוהבים: I ${w} music very much. באנגלית לא שמים כלום בין הפועל לבין מה שהוא עושה בו.`)}}});

 /* time and place: in Monday, go to home, in home, in next week, at the morning, arrive to, since two years, before two years */
 R.c('prep');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];if(brk(i))continue;
  if((w==='in'||w==='at')&&CKDAY.has(x.replace(/s$/,''))){fix(i,1,'on',`לפני יום בשבוע ולפני תאריך אומרים on: on ${T[i+1].w}. in בא לפני חודש ושנה (in May, in 2020), ו־at לפני שעה (at five).`);continue}
  if(w==='on'&&CKMON.has(x)&&!/^\d/.test(L[i+2]||'')&&!/^(the)$/.test(L[i+2]||'')){fix(i,1,'in',`לפני חודש בלי תאריך אומרים in: in ${T[i+1].w}. on בא רק כשיש יום: on ${T[i+1].w} 5th.`);continue}
  if(w==='in'&&(/^\d{1,2}(:\d\d)?$/.test(x)&&/^(o'clock|am|pm|a\.m|p\.m)/.test(L[i+2]||'')||/^(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)$/.test(x)&&/^(o'clock|thirty|fifteen|am|pm)$/.test(L[i+2]||'')||/^\d{1,2}:\d\d$/.test(x)||x==='noon'||x==='midnight')){fix(i,1,'at',`לפני שעה אומרים at: at five, at 7:30. in בא לפני חלק של היום (in the morning), חודש ושנה.`);continue}
  if(/^(go|goes|went|going|gone|come|comes|came|coming|get|gets|got|getting|arrive|arrived|drive|drove|walk|walked|run|ran|fly|flew|return|returned|head|headed)$/.test(w)&&x==='to'&&L[i+2]==='home'&&(ends(i+2)||!/^(of|page|screen)$/.test(L[i+3]||''))){fix(i+1,2,'home',`home אחרי פועל של תנועה בא בלי to: go home, come home, get home. (אבל to work, to school.)`);continue}
  if(w==='in'&&x==='home'&&(ends(i+1)||/^(and|with|now|today|tonight|all|on|at|because|but|so|right|alone)$/.test(L[i+2]||''))&&!/^(the|my|your|a)$/.test(L[i-1]||'')){fix(i,2,'at home',`״בבית״ באנגלית: at home. in בא עם בית מסוים: in my home, in the house.`);continue}
  if((w==='in'||w==='on'||w==='at')&&!(i>0&&(isV(L[i-1])||b3(L[i-1])||/(ing|ed)$/.test(L[i-1])))&&/^(next|last|this)$/.test(x)&&/^(week|month|year|weekend|time|summer|winter|spring|fall|monday|tuesday|wednesday|thursday|friday|saturday|sunday|morning|night)$/.test(L[i+2]||'')&&!(L[i+2]==='time'&&w==='at')&&!/^(the)$/.test(L[i-1]||'')){fix(i,1,'',`לפני next / last / this לא שמים in, on או at: ${x} ${L[i+2]}.`);continue}
  if(w==='at'&&x==='the'&&/^(morning|afternoon|evening)$/.test(L[i+2]||'')){fix(i,1,'in',`in the morning, in the afternoon, in the evening, אבל at night.`);continue}
  if(w==='in'&&x==='night'){fix(i,1,'at',`״בלילה״ באנגלית: at night. (in the morning, in the evening, אבל at night.)`);continue}
  if(/^(arrive|arrives|arrived|arriving)$/.test(w)&&x==='to'){fix(i+1,1,CKPLACE.has(L[i+2])||/^[A-Z]/.test((T[i+2]||{w:''}).w)?'in':'at',`arrive לא הולך עם to: arrive at (מקום כמו תחנה, משרד, מסיבה) או arrive in (עיר, ארץ). get to ו־go to כן הולכים עם to.`);continue}
  if(w==='since'&&(CKNUM.has(x)||/^\d+$/.test(x)&&+x<100)&&/^(years?|months?|weeks?|days?|hours?|minutes?)$/.test(L[i+2]||'')){fix(i,1,'for',`for בא לפני משך זמן (for two years, for a week), ו־since לפני נקודת ההתחלה (since 2019, since Monday).`);continue}
  if(w==='before'&&(CKNUM.has(x)||/^\d+$/.test(x))&&x!=='many'&&/^(years?|months?|weeks?|days?|hours?|minutes?)$/.test(L[i+2]||'')&&ends(i+2)){fix(i,3,`${T[i+1].w} ${T[i+2].w} ago`,`״לפני שנתיים״ באנגלית: two years ago. ago בא אחרי הזמן. before בא לפני אירוע: before the meeting.`);continue}
  if(w==='in'&&x==='the'&&L[i+2]==='end'&&L[i+3]==='of'){fix(i,1,'at',`״בסוף של…״ באנגלית: at the end of. in the end לבד, בלי of, אומר ״בסופו של דבר״.`);continue}
  if(/^(one|two|three|four|five|six|seven|eight|nine)$/.test(w)&&x==='from'&&(CKNUM.has(L[i+2])||/^\d+$/.test(L[i+2]||''))&&/^(one|two|three|four|five|six|seven|eight|nine|ten|\d+)$/.test(L[i+2])){fix(i+1,1,'in',`״אחד מכל חמישה״ באנגלית: one in five, או one out of five. from לא בא כאן.`);continue}}});

 /* the my phone, the Israel */
 R.c('art');
 R.push(()=>{for(let i=0;i<n-1;i++){if(L[i]!=='the'||brk(i))continue;const x=L[i+1];if(POSS.has(x))fix(i,1,'',`${x} כבר אומר של מי זה, ולכן לא מוסיפים the: ${x} phone.`);else if(CKPLACE.has(x)&&!/^(of)$/.test(L[i+2]||''))fix(i,1,'',`לפני שם של ארץ או עיר לא שמים the: ${T[i+1].w}. (יוצאי הדופן: the US, the UK.)`)}});

 /* me / him / her after a verb or a preposition: I know he. with she. */
 R.c('obj');
 R.push(()=>{const VT=/^(know|knows|knew|like|likes|liked|love|loves|loved|see|saw|seen|help|helps|helped|call|calls|called|meet|met|miss|missed|thank|ask|asked|visit|visited|invite|invited|tell|told|need|hate|understand|understood|trust|remember|follow|follows|followed)$/,PR=/^(with|for|to|from|about|without|like|behind|near|after|before|between|against)$/,ADVT=/^(yesterday|today|tomorrow|well|very|every|last|now|again|too|so|a|at|in|on|there|here)$/;
  for(let i=0;i<n-1;i++){const x=L[i+1];if(!CKOBJ[x]||x==='i'&&L[i]!=='with'&&L[i]!=='for'&&L[i]!=='to')continue;if(brk(i))continue;const w=L[i];const after=L[i+2];
   if(VT.test(w)&&(ends(i+1)||ADVT.test(after||''))&&!(x==='you'))fix(i+1,1,CKOBJ[x],`אחרי פועל באים me / him / her / us / them: I know ${CKOBJ[x]}. he / she / we / they באים רק לפני הפועל, כמי שעושה את הפעולה.`);
   else if(PR.test(w)&&(ends(i+1)||!after||!(isV(after)||b3(after)||bP(after)||/^(is|are|was|were|has|had|will|would|can|could|'s|'re)$/.test(after)))&&!(w==='like'&&L[i-1]&&/^(look|looks|looked|sound|sounds|seem|seems|feel|feels)$/.test(L[i-1])===false&&false))fix(i+1,1,CKOBJ[x],`אחרי מילת יחס (with, for, to, about) באים me / him / her / us / them: with ${CKOBJ[x]}, for ${CKOBJ[x]}.`)}});

 /* help to me, explain me, said me, asked from him, call to him */
 R.c('obj');
 R.push(()=>{const OB=/^(me|him|her|us|them)$/;for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];if(brk(i))continue;
  if(/^(help|helps|helped|call|calls|called|ask|asks|asked|thank|thanks|thanked|meet|meets|met|tell|tells|told|answer|answered|phone|text|texted|invite|invited|love|loves|hug|kiss|marry|married|remind|reminded|contact|contacted)$/.test(w)&&x==='to'&&OB.test(L[i+2]||'')&&!(w==='married'&&false)){fix(i+1,1,'',`${w} בא ישר עם מי, בלי to: ${w} ${L[i+2]}. בעברית ״עוזרת לי״ או ״מתקשר אליו״ עם מילת יחס, ובאנגלית אין כאן מילת יחס.`);continue}
  if(/^(say|says|said|saying)$/.test(w)&&OB.test(x)&&L[i-1]!=='to'){const t={say:'tell',says:'tells',said:'told',saying:'telling'}[w];fix(i,1,t,`say לא בא ישר עם מי. כשאומרים למישהו, משתמשים ב־tell: He ${t==='told'?'told':'tells'} me to wait. או: He said to me.`);continue}
  if(/^(explain|explains|explained|describe|describes|described)$/.test(w)&&OB.test(x)){let e=i+2;while(e<n-1&&!brk(e)&&e<i+5)e++;if(/^(the|a|an|my|your|his|her|our|their|this|that)$/.test(L[i+2]||'')&&ends(e)&&e>i+2&&span(i+1,e)){fix(i+1,e-i,`${W(i+2,e-i-1).replace(/[.,!?]$/,'')} to ${x}`,`אחרי ${w} באה to לפני מי, ובסוף: ${w} the problem to ${x}. (רק tell בא ישר עם מי: tell me.)`)}else if(/^(it|this|that)$/.test(L[i+2]||'')&&!brk(i+1)){fix(i+1,2,`${L[i+2]} to ${x}`,`אחרי ${w} באה to לפני מי: ${w} ${L[i+2]} to ${x}. (רק tell בא ישר עם מי: tell me.)`)}else fix(i+1,1,'to '+x,`אחרי ${w} באה to לפני מי: ${w} to ${x}. (רק tell בא ישר עם מי: tell me.)`);continue}
  if(/^(ask|asks|asked|asking)$/.test(w)&&x==='from'&&OB.test(L[i+2]||'')){fix(i+1,1,'',`ask בא ישר עם מי, בלי from: I asked ${L[i+2]}. בעברית ״ביקשתי ממנו״, ובאנגלית אין כאן מילת יחס.`);continue}
  if(/^(listen|listens|listened|listening)$/.test(w)&&(/^(music|the|a|my|your|his|her|me|him|us|them|this|it|podcasts?|songs?)$/.test(x))){fix(i,1,w+' to',`listen צריך to לפני מה או מי ששומעים: listen to music, listen to me.`);continue}
  if(/^(wait|waits|waited|waiting)$/.test(w)&&(OB.test(x)||x==='to'&&/^(the|a|my|your|him|her|you|them)$/.test(L[i+2]||''))&&!(x==='to'&&isV(L[i+2]))){fix(i+1,x==='to'?1:0,x==='to'?'for':'for '+x,`wait צריך for לפני מה או מי שמחכים לו: I'm waiting for the bus. wait for me.`);continue}
  if(/^(married)$/.test(w)&&x==='with'){fix(i+1,1,'to',`״נשוי ל…״ באנגלית: married to. with לא בא כאן.`);continue}
  if(/^(depend|depends|depended|depending)$/.test(w)&&/^(from|in|of)$/.test(x)){fix(i+1,1,'on',`depend הולך עם on: It depends on the weather.`);continue}
  if(/^(interested)$/.test(w)&&x==='to'&&isV(L[i+2]||'')){fix(i+1,2,'in '+ing(L[i+2]),`interested הולך עם in, ואחריו פועל עם ing: I'm interested in learning.`);continue}
  if(/^(good|bad|great|better|best)$/.test(w)&&x==='in'&&(/ing$/.test(L[i+2]||'')||/^(math|english|sports?|languages|science|computers|cooking|drawing|music)$/.test(L[i+2]||''))){fix(i+1,1,'at',`״טוב ב…״ באנגלית: good at: She's good at drawing. in לא בא כאן.`);continue}
  if(/^(afraid|scared)$/.test(w)&&x==='from'||w==='proud'&&/^(in|on|from)$/.test(x)||w==='jealous'&&/^(from|on)$/.test(x)||w==='full'&&x==='with'){fix(i+1,1,'of',`${w} הולך עם of: ${w} of.`);continue}
  if(/^(agree|agrees|agreed)$/.test(w)&&x==='to'&&OB.test(L[i+2]||'')||/^(agree|agrees|agreed)$/.test(w)&&x==='to'&&L[i+2]==='you'){fix(i+1,1,'with',`מסכימים עם מישהו: agree with you. agree to בא לפני הצעה או תנאי (agree to the terms).`);continue}
  if(/^(discuss|discussed|discussing)$/.test(w)&&x==='about'){fix(i+1,1,'',`discuss בא ישר עם הנושא, בלי about: discuss the plan. (talk about כן הולך עם about.)`);continue}
  if(/^(enter|entered|entering)$/.test(w)&&x==='to'){fix(i+1,1,'',`enter בא ישר עם המקום, בלי to: enter the room.`);continue}
  if(/^(angry|mad)$/.test(w)&&x==='on'&&!CKDAY.has(L[i+2]||'')&&!/^(the|weekends|holidays)$/.test(L[i+2]||'')){fix(i+1,1,'at',`כועסים על מישהו: angry at him (או angry with him). on לא בא כאן.`);continue}
  if(/^(seem|seems|seemed)$/.test(w)&&OB.test(x)){fix(i+1,1,'to '+x,`״נראה לי״ באנגלית: It seems to me. אחרי seem באה to לפני מי.`);continue}
  if(/^(look|looking|looks)$/.test(w)&&x==='forward'&&L[i+2]==='to'&&isV(L[i+3]||'')&&!/ing$/.test(L[i+3])){fix(i+3,1,ing(L[i+3]),`ב־look forward to ה־to היא מילת יחס, ולכן אחריה פועל עם ing: I look forward to hearing from you.`);continue}
  if(/^(sorry|thanks|thank)$/.test(w)&&(x==='for'||x==='you'&&L[i+2]==='for')){const j=x==='for'?i+2:i+3;if(isV(L[j]||'')&&!/ing$/.test(L[j])&&!CKNOTV.has(L[j])){fix(j,1,ing(L[j]),`אחרי for בא פועל עם ing: Sorry for missing your call. Thank you for coming.`);continue}}
  if(w==='thank'&&x==='you'&&L[i+2]==='that'&&CKSUB[L[i+3]]&&(bP(L[i+4])||isV(L[i+4]))){const b=bP(L[i+4])&&bP(L[i+4])!==L[i+4]?bP(L[i+4]):L[i+4];fix(i+2,3,'for '+ing(b),`״תודה שבאת״ באנגלית: Thank you for coming. אחרי thank you בא for ופועל עם ing, לא that.`,{soft:1});continue}}});

 /* to + verb or verb + ing: enjoy to cook, want go, know to swim, used to work, let me to, made me to, decided to don't */
 R.c('to');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];if(brk(i))continue;
  if(/^(enjoy|enjoys|enjoyed|finish|finished|finishes|avoid|avoided|mind|keep|kept|suggest|suggested|practice|practiced|miss|missed|consider|considered|imagine|recommend|recommended|admit|admitted|deny|denied|quit)$/.test(w)&&x==='to'&&isV(L[i+2]||'')&&!(w==='miss'||w==='missed')&&!/^(the|a|my)$/.test(L[i+2])){fix(i+1,2,ing(L[i+2]),`אחרי ${w} בא פועל עם ing, לא to: I enjoy cooking. She finished eating. אלו פעלים שאחריהם תמיד ing, ולומדים אותם כרשימה.`);continue}
  if(/^(want|wants|wanted|hope|hopes|hoped|decide|decided|try|tried|forgot|learned)$/.test(w)&&CKVS.has(x)&&x!=='sleep'){if(L[i-1]==='to'||L[i-1]==='the'||L[i-1]==='a')continue;fix(i,2,`${w} to ${x}`,`אחרי ${w} בא to לפני הפועל: I want to go. בעברית ״רוצה ללכת״, וה־ל׳ של ״ללכת״ היא ה־to.`);continue}
  if(/^(want|wants|wanted)$/.test(w)&&x==='that'&&CKSUB[L[i+2]]){let j=i+3;if(/^(will|would|'ll)$/.test(L[j]))j++;const v=L[j];const b=b3(v)||bP(v)||(isV(v)?v:null);if(b){const same=CKSUB[L[i-1]]&&L[i-1]===L[i+2]||L[i-1]==='i'&&L[i+2]==='i';fix(i+1,j-i,same?`to ${b}`:`${CKOBJ[L[i+2]]||L[i+2]} to ${b}`,`״אני רוצה שתבוא״ באנגלית: I want you to come. אחרי want לא באה that עם משפט שלם, אלא מי + to + פועל.`);continue}}
  if(/^(know|knows|knew)$/.test(w)&&x==='to'&&CKVS.has(L[i+2]||'')){fix(i+1,1,'how to',`״אני יודע לשחות״ באנגלית: I can swim, או I know how to swim. know to לא אומרים.`);continue}
  if(/^(let|lets|make|makes|made)$/.test(w)&&OB2(x)&&L[i+2]==='to'&&isV(L[i+3]||'')){fix(i+2,1,'',`אחרי ${w} + מי בא פועל בלי to: Let me help. It made me cry.`);continue}
  if(/^(make|makes|made)$/.test(w)&&OB2(x)&&/ing$/.test(L[i+2]||'')&&isV(L[i+2].replace(/ing$/,''))){fix(i+2,1,L[i+2].replace(/ing$/,''),`אחרי make + מי בא פועל בסיסי: They made us wait.`);continue}
  if(/^(allow|allows|allowed|ask|asks|asked|tell|tells|told|want|wants|wanted|need|needs|expect|expects|invite|invited|remind|reminded|encourage|encouraged)$/.test(w)&&OB2(x)&&(CKVS.has(L[i+2]||'')||/^(park|smoke|enter|use|stay|leave|wait|work)$/.test(L[i+2]||'')&&!/^(need|needs|want|wants|wanted)$/.test(w))&&!brk(i+1)){fix(i+2,1,'to '+L[i+2],`אחרי ${w} + מי בא to לפני הפועל: They allow us to park here. She told me to wait.`);continue}
  if(/^(tell|tells|told)$/.test(w)&&OB2(x)&&/^(don't|not)$/.test(L[i+2]||'')&&isV(L[i+3]||'')){fix(i+2,2,'not to '+L[i+3],`״אמר לי לא לדאוג״ באנגלית: He told me not to worry. אחרי told me באים not to + פועל, לא don't.`);continue}
  if(w==='to'&&/^(don't|doesn't|didn't)$/.test(x)&&isV(L[i+2]||'')){fix(i,3,'not to '+L[i+2],`השלילה של to + פועל היא not to: I decided not to go. don't לא בא אחרי to.`);continue}
  if(/^(rather|better)$/.test(w)&&x==='to'&&isV(L[i+2]||'')&&(w==='rather'?/^(would|had)$|'d$/.test(L[i-1]||''):/^(had|you|we|they|i|he|she)$|'d$/.test(L[i-1]||'')&&!/^(it'd)$/.test(L[i-1]))){fix(i+1,1,'',`אחרי would rather ו־had better בא פועל בלי to: I'd rather stay. You'd better hurry.`);continue}
  if(w==='going'&&x==='to'&&/ing$/.test(L[i+2]||'')&&isV(L[i+2].replace(/ing$/,'')||'')||w==='going'&&x==='to'&&/ing$/.test(L[i+2]||'')&&isV(L[i+2].replace(/ing$/,'e'))){const b=[L[i+2].replace(/ing$/,''),L[i+2].replace(/ing$/,'e'),L[i+2].replace(/(.)\1ing$/,'$1')].find(y=>isV(y)&&ing(y)===L[i+2]);if(b){fix(i+2,1,b,`אחרי going to בא פועל בסיסי: I'm going to visit. ה־ing כבר נמצא ב־going.`);continue}}
  if(w==='used'&&x==='to'&&isV(L[i+2]||'')&&/^(was|were)$/.test(L[i-1]||'')&&CKSUB[L[i-2]]){fix(i-1,1,'',`״פעם הייתי גר…״ באנגלית: I used to live, בלי was. used to + פועל בסיסי מספר על מה שהיה פעם ונגמר. was used to (עם ing) זה ״הייתי רגיל ל…״: I was used to living alone.`);continue}
  if(/^(used)$/.test(w)&&x==='to'&&isV(L[i+2]||'')&&/^(am|is|are|'m|'s|'re|get|got|getting|be|been)$/.test(L[i-1]||'')||/^(i'm|you're|we're|they're|he's|she's)$/.test(L[i-1]||'')&&w==='used'&&x==='to'&&isV(L[i+2]||'')){fix(i+2,1,ing(L[i+2]),`be used to זה ״רגיל ל…״, ואחרי ה־to בא פועל עם ing או דבר: I'm used to working late. (used to + פועל בסיסי בלי be זה ״פעם הייתי…״: I used to work late.)`);continue}
  if(w==='use'&&x==='to'&&isV(L[i+2]||'')&&CKSUB[L[i-1]]&&!/^(did|didn't)$/.test(L[i-2]||'')){fix(i,3,`usually ${L[i+2]}`,`use to לבד לא אומרים. על הרגל בהווה: I usually ${L[i+2]}. על הרגל שהיה ונגמר: I used to ${L[i+2]}.`);continue}
  if(w==='used'&&x==='to'&&/^(did|didn't)$/.test(L[i-2]||'')&&CKSUB[L[i-1]]&&span(i-2,i)){fix(i,1,'use',`did כבר אומר שזה עבר, ולכן אחריו use to, בלי d: Did you use to…? I didn't use to.`);continue}
  if(w==='for'&&x==='to'&&isV(L[i+2]||'')){fix(i,1,'',`כדי לומר ״בשביל ל…״ מספיק to: I came to help. for to לא אומרים.`);continue}}});
 function OB2(x){return /^(me|him|her|us|them|you|people|everyone)$/.test(x||'')}

 /* missing be: I tired, She very busy, I going to, I working */
 R.c('nobe');
 R.push(()=>{for(let i=0;i<n-1;i++){const s=CKSUB[L[i]];if(!s||!cst(i)||i>0&&/^(that|which|who)$/.test(L[i-1])&&false)continue;let j=i+1;const adv=/^(very|so|really|too|not)$/.test(L[j])?L[j++]:'';const x=L[j];if(j>=n||brk(j-1))continue;const be=s===1?'am':s===3?'is':'are',S=pron(L[i]),SB=S==='I'?"I'm":S+(s===3?"'s":"'re");
  if(CKPRED.has(x)&&!/^(here|there|home|right|fine|good|bad|great|ok|okay)$/.test(x)&&!(L[i]==='it'&&!/^(cold|hot|late|nice|good|bad|ok|great|fine)$/.test(x))&&!(isV(x))){if(i>0&&isV(L[i-1])&&!CKCONJ.has(L[i-1]))continue;fix(i,1,SB,`חסר ${be}. בעברית אומרים ״אני עייף״ בלי פועל, ובאנגלית תמיד יש פועל: ${S==='I'?"I'm":S+' '+be} ${adv?adv+' ':''}${x}. כשאין פועל אחר במשפט, am / is / are הם הפועל.`);continue}
  if(x==='going'&&L[j+1]==='to'&&!adv){fix(i,1,SB,`לפני going to צריך am / is / are: ${S==='I'?"I'm":S+' '+be} going to. בלעדיהם חסר החלק שמחבר את מי לפעולה.`);continue}
  if(/ing$/.test(x)&&!NOTING.has(x)&&!adv&&L[i]!=='it'){const b=[x.replace(/ing$/,''),x.replace(/ing$/,'e'),x.replace(/(.)\1ing$/,'$1')].find(y=>isV(y)&&ing(y)===x);if(!b||i>0&&!CKCONJ.has(L[i-1])&&!cst(i))continue;if(i>0&&/^(saw|see|heard|hear|watch|watched|found|imagine|left|keep|kept|felt|feel|noticed|caught)$/.test(L[i-2]||''))continue;{let e=j;while(e<n-1&&!brk(e))e++;if(/,/.test(T[e].b)&&CKSUB[L[e+1]])continue}fix(i,1,SB,`פעולה שקורה עכשיו בונים עם am / is / are + ing: ${S==='I'?"I'm":S+' '+be} ${x}. בלי ${be} חסר החלק שאומר מי ומתי.`)}}});

 /* am / is / are + know-ing: I'm knowing, She is needing */
 R.c('state');
 R.push(()=>{for(let i=0;i<n-1;i++){const s=subjAt(i);if(!s)continue;let j=i+1,be=s.v;if(!be){be=L[j];j++}if(!(be in CKBEV||be in CKBEP))continue;const x=L[j];if(!x||!/ing$/.test(x))continue;const b=[x.replace(/ing$/,''),x.replace(/ing$/,'e')].find(y=>CKSTATE.has(y)&&ing(y)===x);if(!b)continue;
  const past=be in CKBEP,S=pron(s.w);fix(i,j-i+1,`${S} ${past?ckPast(b):s3x(s.p,b)}`,`${b} הוא פועל של מצב (מה שיודעים, צריכים, רוצים), ולא בא עם ing גם כשמדברים על עכשיו: ${S} ${past?ckPast(b):s3x(s.p,b)}. ing מתאים לפעולה שקורה וזזה: I'm working.`)}});

 /* agreement: you was, people is, everyone are, there is two, he are, I is */
 R.c('agr');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];if(brk(i))continue;if(i>0&&/^(if|wish|as|though)$/.test(L[i-1]))continue;
  if(/^(you|we|they)$/.test(w)&&x==='was'&&cst(i)){fix(i+1,1,'were',`עם you / we / they בעבר בא were. רק I / he / she / it הולכים עם was.`);continue}
  if(/^(he|she|it|i)$/.test(w)&&x==='were'&&cst(i)&&!(i>0&&/^(if|wish|as|though)$/.test(L[i-1]))&&!/\b(if|wish)\b/.test(L.slice(Math.max(0,i-4),i).join(' '))){fix(i+1,1,'was',`עם ${pron(w)} בעבר בא was. were הולך עם you / we / they (ואחרי if: If I were you).`);continue}
  if(/^(he|she|it)$/.test(w)&&x==='are'&&cst(i)){fix(i+1,1,'is',`עם he / she / it בא is: ${w} is.`);continue}
  if(w==='i'&&/^(is|are)$/.test(x)&&cst(i)){fix(i+1,1,'am',`עם I בא תמיד am: I am, I'm.`);continue}
  if(/^(you|we|they)$/.test(w)&&x==='is'&&cst(i)){fix(i+1,1,'are',`עם ${w} בא are: ${w} are.`);continue}
  if(/^(people|children|kids|men|women|police)$/.test(w)&&/^(is|was|has)$/.test(x)&&(cst(i)||/^(the|these|those|my|our|your|their|his|her|some|most|many|all)$/.test(L[i-1]||''))){fix(i+1,1,{is:'are',was:'were',has:'have'}[x],`${w} זה רבים באנגלית, ולכן ${ {is:'are',was:'were',has:'have'}[x]}: ${w} ${ {is:'are',was:'were',has:'have'}[x]}.`);continue}
  if(/^(everyone|everybody|nobody|someone|somebody|anyone|anybody|everything|nothing|something)$/.test(w)&&/^(are|were|have|don't)$/.test(x)&&cst(i)){const t={are:'is',were:'was',have:'has',"don't":"doesn't"}[x];fix(i+1,1,t,`${w} הוא יחיד באנגלית, למרות שהמשמעות היא הרבה אנשים או דברים: ${w} ${t}.`);continue}
  if(/^(there)$/.test(w)&&/^(is|was|'s)$/.test(x)&&(/^(two|three|four|five|six|seven|eight|nine|ten|many|several|some|lots|\d+)$/.test(L[i+2]||'')&&!/^(of)$/.test(L[i+3]||'')||at(i+2,'a','lot','of')&&/s$/.test(L[i+5]||''))){fix(i+1,1,x==='was'?'were':'are',`לפני רבים אומרים there ${x==='was'?'were':'are'}: There are two beds. there is בא לפני אחד.`);continue}
  if(w==="there's"&&/^(two|three|four|five|six|seven|eight|nine|ten|many|several|\d+)$/.test(x)){fix(i,1,'there are',`לפני רבים אומרים there are: There are two beds. there's בא לפני אחד.`);continue}}});

 /* make / do */
 R.c('makedo');
 R.push(()=>{const MK=new Set('decision decisions mistake mistakes progress effort money friends plan plans suggestion suggestions noise difference choice choices'.split(' ')),DO=new Set('homework research business favor favour exercise dishes laundry shopping job work test'.split(' '));
  for(let i=0;i<n-1;i++){const w=L[i];const isDo=COLF[w]&&COLF[w].includes('do'),isMk=COLF[w]&&COLF[w].includes('make');if(!isDo&&!isMk)continue;let j=i+1;if(/^(a|an|the|my|your|his|her|our|their|some|no|any|many|big|lot|lots|of|this|that|good|bad|great|huge|important)$/.test(L[j]))j++;if(/^(a|an|the|my|of|lot|lots|big|good|important)$/.test(L[j]))j++;if(j>i+3||j>=n||!span(i,j)||isV(L[j+1]||'')&&!brk(j)||CKADV.has(L[j+1])&&isV(L[j+2]||'')&&!brk(j))continue;const x=L[j];
   if(isDo&&MK.has(x)&&!(x==='money'&&false)&&!/^(work)$/.test(x)){const f=COLV.make.split(' ')[COLV.do.split(' ').indexOf(w)]||'make';fix(i,1,f,`עם ${x} אומרים make, לא do: make a decision, make a mistake, make progress. אלו צירופים קבועים: אין כלל, לומדים אותם כיחידה.`)}
   else if(isMk&&DO.has(x)&&!/^(work|job|test)$/.test(x)){const f=COLV.do.split(' ')[COLV.make.split(' ').indexOf(w)]||'do';fix(i,1,f,`עם ${x} אומרים do, לא make: do homework, do research, do a favor. אלו צירופים קבועים שלומדים כיחידה.`)}}});

 /* word for word from Hebrew: open the light, lose the bus, I feel myself good, How do you call, It's depend, I have 34 years, It's cold to me, There is to me */
 R.c('calque');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];
  if(/^(open|opened|opens|close|closed|closes)$/.test(w)&&(x==='the'||POSS.has(x))&&/^(light|lights|tv|television|computer|ac|air|radio|phone)$/.test(L[i+2]||'')&&!(L[i+2]==='phone'||L[i+2]==='computer'&&/^open/.test(w))){const on=/^open/.test(w),t=(/ed$/.test(w)?'turned':/s$/.test(w)?'turns':'turn')+(on?' on':' off');fix(i,1,t,`מכשירים ואור מדליקים ומכבים עם turn on / turn off: ${t} the ${L[i+2]}. open ו־close הם לדלת, לחלון ולקובץ.`);continue}
  if(/^(lose|lost|losing|loses)$/.test(w)&&(x==='the'||x==='my')&&/^(bus|train|flight|plane|meeting|class|lesson|show)$/.test(L[i+2]||'')){const t={lose:'miss',lost:'missed',losing:'missing',loses:'misses'}[w];fix(i,1,t,`״לפספס״ אוטובוס, רכבת, טיסה או פגישה: ${t}. lose זה לאבד משהו (I lost my keys).`);continue}
  if(/^(feel|feels|felt|feeling)$/.test(w)&&/^(myself|yourself|himself|herself|ourselves|themselves)$/.test(x)&&(CKPRED.has(L[i+2]||'')||/^(better|worse|well)$/.test(L[i+2]||''))){fix(i+1,1,'',`feel בא ישר עם התחושה, בלי myself: I feel good, I feel tired.`);continue}
  if(w==='how'&&/^(do|does|did)$/.test(x)&&CKSUB[L[i+2]]&&/^(call|calls)$/.test(L[i+3]||'')){fix(i,1,'what',`״איך קוראים לזה?״ באנגלית: What do you call this? או What's this called? עם what, לא how.`);continue}
  if(/^(it's|that's)$/.test(w)&&/^(depend|depends)$/.test(x)){fix(i,2,w==="it's"?'it depends':'that depends',`depend הוא פועל, ולכן It depends, עם s. is לא בא לפני פועל.`);continue}
  if(/^(have|has|had)$/.test(w)&&(/^\d+$/.test(x)&&+x<120||CKNUM.has(x)&&x!=='a')&&/^(years?)$/.test(L[i+2]||'')&&(ends(i+2)||L[i+3]==='old'&&ends(i+3))&&CKSUB[L[i-1]]){const s=CKSUB[L[i-1]],k=L[i+3]==='old'?4:3;fix(i-1,k+1,w==='had'?`${pron(L[i-1])} ${s===2?'were':'was'} ${T[i+1].w}`:`${pron(L[i-1])==='I'?"I'm":pron(L[i-1])+(s===3?"'s":"'re")} ${T[i+1].w}`,`את הגיל אומרים עם be, לא עם have: I'm ${T[i+1].w} (years old). ״יש לי ${T[i+1].w} שנים״ נשמע לדובר אנגלית כמו ${T[i+1].w} שנים שמחזיקים ביד.`);continue}
  if(/^(it's|it)$/.test(w)&&(w==="it's"?/^(cold|hot|warm|boring|hard|easy|difficult|important|interesting|strange|clear|new)$/.test(x):x==='is'&&/^(cold|hot|warm|boring|hard|easy|difficult|important|interesting|strange|clear|new)$/.test(L[i+2]||''))){const k=w==="it's"?1:2,a=L[i+k];if(L[i+k+1]==='to'&&/^(me|us|him|her|them)$/.test(L[i+k+2]||'')){if(/^(cold|hot|warm)$/.test(a)&&L[i+k+2]==='me'&&ends(i+k+2)){fix(i,k+3,`I'm ${a}`,`באנגלית האדם עצמו ״קר לו״: I'm ${a}. ״קר לי״ בתרגום מילה במילה (It's ${a} to me) לא אומרים.`)}else if(/^(hard|easy|difficult)$/.test(a))fix(i+k+1,1,'for',`״קשה לי״ באנגלית: It's hard for me. אחרי hard, easy ו־difficult בא for לפני האדם, לא to.`);continue}}
  if(/^(there|there's)$/.test(w)){const j=w==='there'?i+2:i+1;if(w==='there'&&!/^(is|are|was)$/.test(x))continue;if(L[j]==='to'&&/^(me|us|him|her|them)$/.test(L[j+1]||'')){const who={me:'I',us:'we',him:'he',her:'she',them:'they'}[L[j+1]];let e=j+2;while(e<n-1&&!brk(e))e++;const rest=W(j+2,e-j-1).replace(/[.,!?]$/,'');if(rest){fix(i,e-i+1,`${who[0].toUpperCase()+who.slice(1)} ${who==='he'||who==='she'?'has':'have'} ${rest}`,`״יש לי״ באנגלית זה I have, לא There is to me. there is מספר שמשהו קיים במקום (There's a pool in the hotel), ו־have מספר מה שיש למישהו.`);continue}}
   let k=j;while(k<n-1&&!brk(k)&&!(L[k]==='to'&&/^(me|us)$/.test(L[k+1]||'')))k++;if(k<n-1&&L[k]==='to'&&/^(me|us)$/.test(L[k+1])&&ends(k+1)&&k>j){const who=L[k+1]==='me'?'I':'We';const no=L[j]==='no';const obj=W(no?j+1:j,k-(no?j+1:j));fix(i,k+2-i,`${who} ${no?"don't have":'have'} ${obj}`,`״אין לי זמן״ באנגלית: I don't have time. ״יש לי״ זה I have. there is מספר שמשהו קיים במקום, לא מה שיש למישהו.`);continue}}}});

 /* born, passive with a plain verb: I born in, Where did you born, was build */
 R.c('pass');
 R.push(()=>{for(let i=0;i<n;i++){const w=L[i];if(w==='born'&&i>0){const p=L[i-1];if(CKSUB[p]&&p!=='it'&&cst(i-1)){fix(i-1,2,`${pron(p)} ${CKSUB[p]===2?'were':'was'} born`,`״נולדתי״ באנגלית: I was born. born היא צורה סבילה (נעשה לי), ולכן צריך לפניה was / were.`);continue}
   if(CKSUB[p]&&/^(did|do|does)$/.test(L[i-2]||'')){fix(i-2,3,`${CKSUB[p]===2?'were':'was'} ${pron(p)} born`,`״איפה נולדת?״ באנגלית: Where were you born? born בא עם was / were, לא עם did.`);continue}}
  if(/^(was|were|been|be|is|are)$/.test(w)&&i>0&&!CKSUB[L[i-1]]&&!/^(i'm|it's|he's|she's|you're|we're|they're|there|it|this|that|what|which|who|here|how|where)$/.test(L[i-1])&&!/'s$/.test(L[i-1])){const x=L[i+1];if(x&&CKIRR[x]&&CKIRR[x].pp!==x&&!CKNOTV.has(x)&&CKVS.has(x)&&!brk(i)&&!/^(to)$/.test(L[i+2]||'')&&L[i+2]!=='you'){const who=(()=>{for(let k=i-1;k>=Math.max(0,i-4);k--){if(CKSUB[L[k]])return L[k];if(brk(k))break}return ''})();
    if(/^(me|him|her|us|them|the|a|an|my|your|his|our|their)$/.test(L[i+2]||'')&&w==='be'){fix(i,1,'',`be לא בא לפני פועל רגיל: He must know her. be + V3 זה סביל (She must be known), ו־be + ing זה באמצע פעולה.`);continue}
    if(w==='be'&&/^(i|you|we|they|he|she)$/.test(who)&&/^(will|won't)$|'ll$/.test(L[i-1]||'')){fix(i+1,1,ing(x),`אחרי will be בא פועל עם ing כשמדברים על מה שיהיה באמצע ברגע מסוים בעתיד: This time tomorrow I'll be flying.`);continue}
    fix(i+1,1,CKIRR[x].pp,`בסביל (הבית נבנה, המייל נשלח) בא V3 אחרי was / is / been: was built, is written, has been sent. ${x} היא הצורה הבסיסית, ו־V3 שלה ${CKIRR[x].pp}.`)}}}});

 /* if / when + will at the start: If it will rain, When I will get home. If I would have, I wish I have */
 R.c('if');
 R.push(()=>{for(let i=0;i<n-2;i++){if(!st(i))continue;const w=L[i];let j=i+1;if(w==='as'&&L[i+1]==='soon'&&L[i+2]==='as')j=i+3;else if(!/^(if|when|unless|once|after|before|until)$/.test(w))continue;
  const s=subjAt(j);let k,mod;if(s&&s.v){k=j+1;mod=s.v}else if(s||/^(the|my|your|it|we|you)$/.test(L[j])){k=s?j+1:j+2;mod=L[k];k++}else continue;
  if(mod==='will'&&s&&s.v||mod==='will'){const v=L[k];if(!v||!isV(v))continue;const S=s?pron(s.w):W(j,2);const p=s?s.p:3;fix(j,k-j+1,`${S} ${s3x(p,v)}`,`אחרי ${w==='as'?'as soon as':w} מדברים על העתיד בהווה: ${w==='as'?'As soon as I know':w==='if'?'If it rains':'When I get home'}, I'll… ה־will בא רק בחלק השני של המשפט.`);continue}
  if(w==='if'&&(mod==='would'||mod==="'d")&&s){if(L[k]==='have'&&L[k+1]){const v=L[k+1];fix(j,k-j+2,`${pron(s.w)} had ${v}`,`בחלק של if לא באה would. על העבר: If I had known, I would have come. ה־would בא רק בחלק השני.`)}else if(isV(L[k]||'')){const v=L[k];fix(j,k-j+1,`${pron(s.w)} ${v==='be'?'were':ckPast(v)}`,`בחלק של if לא באה would. במצב דמיוני: If I had money, I would buy it. ה־would בא רק בחלק השני.`)}}}
  for(let i=0;i<n-2;i++){if(/^(wish|wishes|wished)$/.test(L[i])&&CKSUB[L[i+1]]){const x=L[i+2];const t={have:'had',has:'had',am:'were',is:'were',are:'were',can:'could',will:'would',know:'knew'}[x];if(t&&!(x==='have'&&/ed$|en$|wn$/.test(L[i+3]||''))){fix(i+2,1,t,`אחרי wish מדברים על ההווה בעבר, כי זה לא המצב האמיתי: I wish I had more time. I wish I were taller.`)}}}});

 /* the perfect: have just send, has went, I've lost it yesterday, I live here since 2019 */
 R.c('perf');
 R.push(()=>{for(let i=0;i<n-1;i++){const c=CKCON[L[i]];const isH=/^(have|has|had|haven't|hasn't|hadn't)$/.test(L[i])||c&&c[1]==='have';if(!isH)continue;let j=i+1;if(CKSUB[L[j]]&&/^(have|has|had)$/.test(L[i]))j++;if(/^(just|already|never|ever|not|recently|finally|also)$/.test(L[j]))j++;if(j>=n||brk(j-1))continue;const v=L[j];
  if(CKPB[v]&&CKIRR[CKPB[v]]&&CKIRR[CKPB[v]].pp!==v&&!/^(was|were|had|got)$/.test(v)&&!(CKPPB[v])){fix(j,1,CKIRR[CKPB[v]].pp,`אחרי have / has / had בא V3, לא עבר: has gone, have seen, had written. ${v} הוא העבר הפשוט, ו־V3 של ${CKPB[v]} הוא ${CKIRR[CKPB[v]].pp}.`);continue}
  if(CKVS.has(v)&&CKIRR[v]&&CKIRR[v].pp!==v&&(j>i+1||/^(have|has|had)$/.test(L[i])&&!/^(to)$/.test(L[j+1]||'')&&!['have','has','had'].includes(L[i])===false)&&!/^(to)$/.test(L[j+1]||'')&&(j>i+1||!/^(have|has|had)$/.test(L[i])||/^(just|already|never|ever)$/.test(L[j-1]))){if(j===i+1&&/^(have|has|had)$/.test(L[i]))continue;fix(j,1,CKIRR[v].pp,`אחרי have / has בא V3: I've just sent it, Have you seen it? ${v} היא הצורה הבסיסית, ו־V3 שלה ${CKIRR[v].pp}.`);continue}}
  const sen=i=>{let a=i,b=i;while(a>0&&!stop(a-1))a--;while(b<n-1&&!stop(b))b++;return L.slice(a,b+1).join(' ')};for(let i=0;i<n-1;i++){if(!/\b(yesterday|ago|last (night|week|month|year|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|in (19|20)\d\d)\b/.test(sen(i))||/\b(if|wish)\b/.test(sen(i)))continue;const c=CKCON[L[i]];let S,j;if(c&&c[1]==='have'){S=pron(c[0]);j=i+1}else if(CKSUB[L[i]]&&/^(have|has)$/.test(L[i+1]||'')){S=pron(L[i]);j=i+2}else continue;if(/^(just|already|never|ever)$/.test(L[j]))continue;const v=L[j];const b=CKPPB[v]||ckEdB(v);if(!b||v===b)continue;if(/\b(since|for|before|already)\b/.test(sen(i))||!span(i,j))continue;fix(i,j-i+1,`${S} ${ckPast(b)}`,`כשיש זמן שנגמר (yesterday, ago, last week), משתמשים בעבר פשוט: I lost my keys yesterday. have + V3 בא כשהזמן לא נאמר, או כשמה שחשוב זה התוצאה עכשיו: I've lost my keys!`)}
  for(let i=0;i<n-2;i++){const s=subjAt(i);if(!s||!cst(i))continue;const sinceAt=L.indexOf('since',i+1);if(sinceAt<0||sinceAt>i+7)continue;const y=L[sinceAt+1];if(!(/^(19|20)\d\d$/.test(y)||CKDAY.has(y)||CKMON.has(y)||/^(last|yesterday|then|childhood|morning|this|i|we|the)$/.test(y)))continue;
   let j=i+1;let S=pron(s.w),to=null,k=0;if(s.v==='is'||s.v==='are'||s.v==='am'){to=`${S} ${s.p===3?"'s":"'ve"} been`.replace(/^(\w+) '/,"$1'");k=1}else if(!s.v&&(CKBEV[L[j]])){to=`${S} ${s.p===3?'has':'have'} been`;k=2}else if(!s.v&&(isV(L[j])||b3(L[j]))&&!CKNOTV.has(b3(L[j])||L[j])&&!/^(be|have|has|had|was|were)$/.test(L[j])){const b=b3(L[j])||L[j];if(b==='have')continue;to=`${S} ${s.p===3?'has':'have'} ${ckPP(b)}`;k=2}if(!to||brk(i+k-1))continue;if(/^(i'm|you're)$/.test(L[i])&&false)continue;
   if(L.slice(i,sinceAt).some(x=>/^(have|has|had|'ve|been|was|were|did|will)$/.test(x)||/'ve$/.test(x)))continue;fix(i,k,to,`כשמשהו התחיל בעבר ועדיין נמשך, עם since או for, משתמשים ב־have + V3: I've lived here since 2019. I've been here since Monday. בעברית אומרים ״אני גר כאן מ־2019״ בהווה, ובאנגלית ההווה לבד אומר שזה לא קשור לעבר.`)}});

 /* I live here for three years → I've lived here for three years */
 R.c('perf');
 R.push(()=>{for(let i=0;i<n-3;i++){const s=CKSUB[L[i]];if(!s||!cst(i)||L[i]==='it')continue;let j=i+1;if(CKADV.has(L[j])&&L[j]!=='still')j++;const v=L[j];const b=/^(live|lives|work|works|study|studies|know|knows|teach|teaches)$/.test(v||'')?(b3(v)||v):null;if(!b||brk(j-1))continue;
  let f=-1;for(let k=j+1;k<Math.min(n,j+8);k++){if(L[k]==='for'&&/^(\d+|a|an|two|three|four|five|six|seven|eight|nine|ten|many|several|almost|over|about)$/.test(L[k+1]||'')&&/^(years?|months?|weeks?|days?|hours?|long|a)$/.test(L[k+2]||'')){f=k;break}if(brk(k))break}if(f<0||!span(i,f))continue;
  let e=f;while(e<n-1&&!brk(e))e++;const cl=L.slice(i,e+1).join(' ');if(/\b(every|each|per|usually|always|often|sometimes|next|more|another|will|going|until|a (day|week|month|year)|during)\b/.test(cl.replace(/^.*?\bfor\b/,m=>m.slice(0,-3)+'for'))&&/\b(every|each|per|usually|always|often|sometimes|next|more|another|will|going|until|during)\b|for \S+ \S+ a (day|week|month|year)/.test(cl))continue;
  const S=pron(L[i]);fix(i,j-i+1,`${S}${s===3?"'s":"'ve"}${j>i+1?' '+L[i+1]:''} ${ckPP(b)}`,`כשמשהו התחיל בעבר ועדיין נמשך, עם for ומשך זמן, משתמשים ב־have + V3: I've lived here for three years. בעברית אומרים בהווה (״אני גר פה שלוש שנים״), ובאנגלית ההווה לבד אומר שזה הרגל, ולא כמה זמן זה כבר נמשך.`)}});
 /* who for people, that after thing, the app that I use it, although…, but, because the rain, because of I */
 R.c('conn');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];
  if(x==='which'&&/^(friend|friends|man|woman|person|people|guy|girl|boy|teacher|doctor|mother|father|brother|sister|kid|kids|children|student|students|colleague|colleagues|neighbor|neighbors|boss|manager|customer|customers|client|clients|user|users)$/.test(w)&&!brk(i)&&!/,/.test(T[i].b)){fix(i+1,1,'who',`על אנשים אומרים who (או that), לא which: a friend who lives in Haifa. which בא על דברים ובעלי חיים.`);continue}
  if(x==='what'&&/^(thing|something|everything|anything|all|nothing)$/.test(w)&&!brk(i)&&CKSUB[L[i+2]]){fix(i+1,1,'that',`אחרי ${w} אומרים that (או כלום), לא what: the thing that I need, everything (that) I know. what עומד לבד, בלי מילה לפניו: What I need is time.`);continue}
  if(/^(that|which|who)$/.test(w)&&i>0&&!CKSUB[L[i-1]]&&!/^(is|was|say|said|think|know|so|now)$/.test(L[i-1])&&CKSUB[x]&&x!=='it'){let j=i+2;if(isV(L[j])||b3(L[j])||bP(L[j])){j++;if(/^(it|him|her|them)$/.test(L[j]||'')&&ends(j)&&L[j]==='it'&&!/^(made|make|find|found|call|called|keep|leave|left|consider)$/.test(L[j-1])){fix(j,1,'',`במשפט עם that / which המילה that כבר מחליפה את הדבר, ולכן לא חוזרים עליו עם it: the app that I use. בעברית ״האפליקציה שאני משתמש בה״ חוזרים, ובאנגלית לא.`)}}}
  if(w==='because'&&x==='of'&&CKSUB[L[i+2]]&&L[i+2]!=='it'&&L[i+2]!=='you'){fix(i,2,'because',`because of בא לפני דבר (because of the rain). לפני משפט עם מי ופועל בא because לבד: because I want to.`);continue}
  if(w==='because'&&/^(the|a|my|your|his|her|this|that|our|their)$/.test(x)){let e=i+2,verb=false;if(!brk(i+2)){e=i+3;while(e<n&&e<i+6){const y=L[e];if(isV(y)||b3(y)||bP(y)||BEW.test(y)||CKMOD.has(y)||/^(has|had|have|did|does|do|doesn't|didn't|don't)$/.test(y)||/(ed|ing)$/.test(y)){verb=true;break}if(brk(e))break;e++}}if(!verb&&e<n&&brk(e)){fix(i,1,'because of',`לפני דבר (בלי פועל אחריו) אומרים because of: because of the rain. because לבד בא לפני משפט שלם: because it was raining.`);continue}}}
  if(st(0)&&/^(although|though)$/.test(L[0])||/^(even)$/.test(L[0])&&L[1]==='though'){for(let i=1;i<n;i++)if(L[i]==='but'&&brk(i-1)){fix(i,1,'',`although כבר אומר ״למרות ש…״, ולכן לא מוסיפים but בחלק השני. בעברית ״למרות ש…, אבל…״, ובאנגלית אחד מהם מספיק.`);break}}});

 /* the opening of a sentence: Raining. / Is cold. / Possible to…? / Have questions? / Is a pool? / In the hotel have a pool / Never I have seen / What I need it is */
 R.c('open');
 R.push(()=>{for(let i=0;i<n;i++){if(!st(i))continue;const w=L[i],x=L[i+1];let e=i;while(e<n-1&&!/[.!?]/.test(T[e].b))e++;const q=/\?/.test(T[e].b);
  if(/^(raining|snowing)$/.test(w)&&(ends(i)||/^(again|today|now|outside|hard)$/.test(x||''))){fix(i,1,"it's "+w,`במזג אוויר צריך מי שעושה, גם כשאין כזה: It's raining. It's cold. ה־it לא מצביע על משהו, הוא שם רק כי באנגלית כל משפט צריך אותו.`);continue}
  if(w==='is'&&/^(raining|snowing|cold|hot|late|early|possible|important|nice|true|ok|okay|good|bad|fine|interesting|hard|easy|sunny|windy|warm|dark|boring)$/.test(x||'')&&(ends(i+1)||/^(to|that|today|now|here|outside|in|for)$/.test(L[i+2]||''))&&!q){fix(i,1,"it's",`צריך it בהתחלה: It's ${x}. באנגלית אין משפט בלי מי, גם כשבעברית אומרים רק ״קר״ או ״חשוב״.`);continue}
  if(w==='possible'&&(x==='to'||x==='that')){fix(i,1,'is it possible',`״אפשר…?״ באנגלית: Is it possible to…? או בקיצור: Can I…? possible לבד בהתחלה חסר מי ופועל.`);continue}
  if(w==='have'&&q&&x&&!CKSUB[x]&&!/^(been|got|you|we|they|i|to|a|fun|a)$/.test(x)&&/s$/.test(x)){fix(i,1,'do you have',`שאלה עם have צריכה do ומי: Do you have any questions? Have לבד בהתחלה נשמע כמו פקודה.`);continue}
  if(/^(is|are)$/.test(w)&&q&&/^(a|an|any|some|two|three)$/.test(x||'')&&(e===i+2||/^(here|there|in|near|at|on|nearby|around)$/.test(L[i+3]||''))){fix(i,1,w+' there',`״יש…?״ באנגלית: Is there a pool? Are there any towels? there מספר שמשהו קיים, וצריך אותו גם בשאלה.`);continue}
  if(w==='in'&&n>i+3&&/^(the|a|my|our|your|this|that|his|her|their)$/.test(x||'')){let k=i+2;if(!/^(have|has)$/.test(L[k+1]||''))k++;k++;if(k<n&&/^(have|has)$/.test(L[k])&&span(i,k)&&!CKSUB[L[k-1]]&&!isV(L[k-1])){const place=W(i,k-i),rest=W(k+1,e-k).replace(/[.!?]$/,'');if(rest){fix(i,e-i+1,`There is ${rest} ${place.toLowerCase()}`,`״במלון יש בריכה״ באנגלית: There's a pool in the hotel, או The hotel has a pool. have צריך מי שיש לו, ו־there is מספר שמשהו קיים במקום.`);continue}}}
  if(/^(never|rarely|seldom|little)$/.test(w)&&CKSUB[x]&&/^(have|has|had|will|can|could|would|am|is|are|was|were)$/.test(L[i+2]||'')){fix(i+1,2,`${L[i+2]} ${pron(x)}`,`כש־${w} בא בהתחלה, הסדר מתהפך כמו בשאלה: ${w[0].toUpperCase()+w.slice(1)} have I seen… (או בלי היפוך: I have never seen…, שזה הרגיל בדיבור).`);continue}
  if(/^(never|rarely|seldom|little)$/.test(w)&&CKSUB[x]&&(bP(L[i+2]||'')||b3(L[i+2]||''))&&L[i+2]!==undefined){const v=L[i+2],b=bP(v)&&bP(v)!==v?bP(v):b3(v);const aux=bP(v)&&bP(v)!==v?'did':CKSUB[x]===3?'does':'do';if(b&&!/^(be|have)$/.test(b)){fix(i+1,2,`${aux} ${pron(x)} ${b}`,`כש־${w} בא בהתחלה, הסדר מתהפך כמו בשאלה, עם ${aux}: ${w[0].toUpperCase()+w.slice(1)} ${aux} ${pron(x)} ${b}… (או בלי היפוך, שזה הרגיל בדיבור: ${pron(x)} ${w} ${v}).`);continue}}
  if(w==='only'&&x==='then'&&CKSUB[L[i+2]]&&/^(did|could|would|was|were|had|have|can)$/.test(L[i+3]||'')){fix(i+2,2,`${L[i+3]} ${pron(L[i+2])}`,`אחרי Only then בהתחלה העוזר בא לפני מי: Only then did I understand.`);continue}
  if(w==='only'&&x==='then'&&CKSUB[L[i+2]]&&bP(L[i+3]||'')&&bP(L[i+3])!==L[i+3]){fix(i+2,2,`did ${pron(L[i+2])} ${bP(L[i+3])}`,`אחרי Only then בהתחלה הסדר מתהפך: Only then did I understand.`);continue}
  if(w==='not'&&x==='only'&&CKSUB[L[i+2]]&&(bP(L[i+3]||'')||b3(L[i+3]||''))){const v=L[i+3],b=bP(v)&&bP(v)!==v?bP(v):b3(v),aux=bP(v)&&bP(v)!==v?'did':'do';if(b){fix(i+2,2,`${aux} ${pron(L[i+2])} ${b}`,`אחרי Not only בהתחלה הסדר מתהפך כמו בשאלה: Not only did we grow, but…`);continue}}
  if(w==='what'&&CKSUB[x]){for(let k=i+2;k<Math.min(e,i+7);k++){if(/^(is|was|are|were)$/.test(L[k]))break;if(L[k]==='it'&&L[k+1]==='is'||L[k]==="it's"){fix(k,L[k]==="it's"?1:2,'is',`במשפט שמתחיל ב־What I need, ה־what כבר הנושא, ולכן אחריו is בלי it: What I need is time.`);break}}}
  if(/^(like)$/.test(w)&&x==='you'&&/^(see|can)$/.test(L[i+2]||'')){fix(i,1,'as',`״כמו שאתם רואים״ באנגלית: As you can see. like לפני משפט שלם נשמע לא רשמי, ו־as נשמע טבעי במצגת.`,{soft:1});continue}}});

 /* reported and indirect questions: Do you know where is the station? He asked where do I live */
 R.c('q');
 R.push(()=>{for(let i=0;i<n-3;i++){if(brk(i)||brk(i+1)&&/^(me|him|her|us|them|you)$/.test(L[i+1]))continue;if(!/^(know|tell|wonder|wondering|idea|remember|asked|ask|understand|sure|explain|show|find)$/.test(L[i])&&!(L[i]==='me'&&/^(tell|show|ask)$/.test(L[i-1]||'')))continue;let j=i+1;if(/^(me|him|her|us|them|you)$/.test(L[j]))j++;const qw=L[j];if(!QW.has(qw)&&qw!=='if')continue;
  const a=L[j+1];if(/^(is|are|was|were)$/.test(a)&&!/^(the|a)$/.test(L[j+2]||'zz')===false){let e=j+2;while(e<n-1&&!brk(e))e++;if(e-j<=5&&!QW.has(L[j+2])){const np=W(j+2,e-j-1).replace(/[.,!?]$/,'');fix(j+1,e-j,`${np} ${a}`,`בתוך משפט (Do you know where…?) השאלה הופכת לסדר של משפט רגיל: מי, ואז הפועל: Do you know where the station is? הסדר של שאלה (where is) בא רק בשאלה ישירה.`);continue}}
  if(/^(do|does|did)$/.test(a)&&CKSUB[L[j+2]]&&(isV(L[j+3]||'')||b3(L[j+3]||''))){const s=CKSUB[L[j+2]],v=L[j+3];const t=a==='did'?ckPast(v):s===3?s3(v):v;fix(j+1,3,`${pron(L[j+2])} ${t}`,`בתוך משפט (He asked where…) השאלה בסדר של משפט רגיל, בלי do / does / did: He asked where I lived. Do you know what she wants?`)}}});

 /* formal and presentation phrases */
 R.c('formal');
 R.push(()=>{for(let i=0;i<n-1;i++){const w=L[i],x=L[i+1];
  if(/^(rose|rise|rises|increased|decreased|fell|grew|dropped|went)$/.test(w)&&x==='in'&&/%$|^\d+(\.\d+)?$/.test(L[i+2]||'')){fix(i+1,1,'by',`את גודל השינוי אומרים עם by: Sales rose by 20%. in בא לפני מה שהשתנה: an increase in sales.`);continue}
  if(/^(increase|decrease|rise|drop|growth|fall|decline|improvement)$/.test(w)&&x==='of'&&/^(the|sales|prices|revenue|users|costs|profits|traffic|demand|income|numbers)$/.test(L[i+2]||'')&&!/^\d/.test(L[i-1]||'')){fix(i+1,1,'in',`אחרי increase / decrease / rise באה in לפני מה שהשתנה: an increase in sales. of בא לפני הגודל: an increase of 20%.`);continue}
  if(/^(they|we|he|she|i|you)$/.test(w)&&x==='rose'&&/^(the|our|their|its|prices|salaries|taxes)$/.test(L[i+2]||'')){fix(i+1,1,'raised',`rise זה ״לעלות״ בעצמו (Prices rose). כשמישהו מעלה משהו, אומרים raise: They raised the prices.`);continue}
  if(/^(rose|fell|grew|dropped|increased|decreased|declined|improved|changed)$/.test(w)&&/^(slight|sharp|steady|significant|dramatic|gradual|quick|slow|rapid)$/.test(x)&&ends(i+1)){fix(i+1,1,x+'ly',`אחרי פועל בא תיאור עם ly: rose sharply, fell slightly. ${x} בלי ly בא לפני שם: a sharp rise.`);continue}
  if(w==='grateful'&&x==='if'&&/^(you|he|she|they)$/.test(L[i+2]||'')&&L[i+3]==='can'){fix(i+3,1,'could',`אחרי I would be grateful if בא could, לא can: I'd be grateful if you could send it. הכול במשפט רשמי עובר צעד אחד ״אחורה״.`);continue}
  if(/^(attach|attached)$/.test(w)&&x==='you'){fix(i,2,"I've attached",`attach לא בא עם מי ששולחים לו. אומרים I've attached the file, או Please find the file attached.`,{soft:1});continue}
  if(/^(return|returning)$/.test(w)&&(x==='you'||x==='to'&&L[i+2]==='you')&&!/^(the|it)$/.test(L[i-1]||'')){fix(i,x==='you'?2:3,'get back to you',`״אחזור אליך״ באנגלית: I'll get back to you. return you זה ״להחזיר אותך״, כמו חפץ.`);continue}
  if(w==='can'&&x==='you'&&L[i+2]==='help'&&L[i+3]==='you'){fix(i+1,1,'I',`״אפשר לעזור לך?״ באנגלית: Can I help you? מי שעוזר הוא I.`);continue}}});

 /* capitals: i, days, months, languages, countries */
 R.c('caps');
 R.push(()=>{if(o.speech)return;for(let i=0;i<n;i++){const w=T[i].w;if(w==='i'||/^i'(m|ve|ll|d)$/.test(w))fix(i,1,'I'+w.slice(1),`I (״אני״) נכתב תמיד באות גדולה, גם באמצע המשפט.`,{soft:1});else if(CKCAP[w]&&w===w.toLowerCase()&&!(w==='english'&&false))fix(i,1,CKCAP[w],`${CKDAY.has(w)?'ימים בשבוע':CKMON.has(w)?'חודשים':/^(english|hebrew|arabic|french|spanish|russian|german|italian|chinese|japanese)$/.test(w)?'שפות':'שמות של מקומות ואנשים מכל מקום'} נכתבים באנגלית באות גדולה: ${CKCAP[w]}.`,{soft:1})}});


 /* more from the coach briefs */
 const ACTV=/^(eat|cook|sleep|watch|read|write|play|talk|run|walk|drive|study|wait|rain|snow|drink|sit|stand|listen|dance|sing|swim|shower|clean|wash|do|make)$/;
 const PASV=new Set('sent made built written signed fixed delivered approved paid done taken given sold bought found stolen cancelled canceled booked printed installed checked tested repaired shipped received published translated invited hired told asked informed updated solved'.split(' '));
 const thing=i=>{const a=L[i-1],b=L[i-2];if(/^(it|this|that)$/.test(a||''))return true;if(a&&/^(the|my|your|his|her|our|their|this|that|a|an)$/.test(b||'')&&!CKJOBN.has(a)&&!/^(man|woman|guy|boy|girl|people|kids|children|team|boss|client|customer|friend|user|manager|teacher)$/.test(a)&&!CKSUB[a])return true;return false};
 R.c('misc');
 R.push(()=>{for(let i=0;i<n;i++){const w=L[i],x=L[i+1];
  /* I go yesterday → I went yesterday; I eat now → I'm eating now */
  if(CKSUB[w]&&x==='have'&&L[i-1]==='if'&&(CKPPB[L[i+2]]||ckEdB(L[i+2]))&&!brk(i+1)){fix(i+1,1,'had',`על משהו שלא קרה בעבר: If I had slept, I wouldn't be tired. אחרי if על העבר בא had + V3.`);continue}
  if(CKSUB[w]&&cst(i)&&w!=='it'&&isV(x)&&!CKNOTV.has(x)&&!CKMOD.has(x)&&!brk(i)&&!(CKIRR[x]&&CKIRR[x].p===x)&&x!=='be'){if(x==='have'&&(CKPPB[L[i+2]]||ckEdB(L[i+2])))continue;let e=i+1;while(e<n-1&&!brk(e)&&!CKCONJ.has(L[e+1]))e++;const cl=L.slice(i,e+1).join(' ');const s=CKSUB[w];
   if(!CKTHINK.test(x)&&/\b(yesterday|ago|last (night|week|month|year|summer|monday|tuesday|wednesday|thursday|friday|saturday|sunday))\b/.test(cl)&&!/\b(will|going|every|usually|always|since|than|like|as|was|were|is|it's|if)\b/.test(cl)){fix(i+1,1,ckPast(x),`יש כאן זמן שכבר עבר (yesterday, ago, last), ולכן הפועל בעבר: ${ckPast(x)}. בעברית העבר ברור מהפועל, ובאנגלית צריך לשנות אותו בעצמו.`);continue}
   if(ACTV.test(x)&&(/\b(right now|at the moment)\b/.test(cl)||L[e]==='now'&&e<=i+4)&&!/\b(every|usually|always|never|often)\b/.test(cl)){fix(i,2,`${pron(w)==='I'?"I'm":pron(w)+(s===3?"'s":"'re")} ${ing(x)}`,`משהו שקורה עכשיו, ברגע הזה, בונים עם am / is / are + ing: I'm eating now. ${x} לבד (I ${x}) מספר על הרגל, מה שעושים בדרך כלל.`);continue}}
  /* My brother live in Haifa → lives */
  if(/^(my|your|his|her|our|their|the)$/.test(w)&&/^(mother|father|mom|dad|brother|sister|son|daughter|wife|husband|friend|boss|teacher|neighbor|neighbour|partner|dog|cat|grandmother|grandfather|grandma|grandpa|uncle|aunt|cousin|baby|manager|doctor|girlfriend|boyfriend|family|company)$/.test(x||'')&&cst(i)&&!brk(i+1)){let j=i+2;if(CKADV.has(L[j]))j++;const v=L[j];if(v&&!brk(j-1)&&isV(v)&&!CKNOTV.has(v)&&!CKMOD.has(v)&&!(CKIRR[v]&&CKIRR[v].p===v)&&v!=='be'&&L[j-1]!=='and'){fix(j,1,pastCtx?ckPast(v):s3(v),pastCtx?`יש במשפט זמן של עבר, ולכן הפועל בעבר: ${ckPast(v)}.`:`${x} זה אחד (כמו he / she), ולכן בהווה הפועל מקבל s: My ${x} ${s3(v)}.`);continue}}
  /* Do you working? What did you doing? */
  if(/^(do|does|did)$/.test(w)&&CKSUB[x]&&/ing$/.test(L[i+2]||'')&&!NOTING.has(L[i+2])&&!brk(i+1)){const s=CKSUB[x];const be=w==='did'?(s===1||s===3?'was':'were'):(s===1?'am':s===3?'is':'are');fix(i,1,be,`עם פועל עם ing השאלה מתחילה ב־${be}, לא ב־${w}: ${be[0].toUpperCase()+be.slice(1)} you working? ${w} בא רק לפני פועל בסיסי.`);continue}
  /* before to leave → before leaving */
  if(/^(before|after|without|instead|about|of|in|at)$/.test(w)&&x==='to'&&isV(L[i+2]||'')&&!brk(i+1)&&!(w==='in'&&L[i-1]==='order')&&!/^(the|a)$/.test(L[i+2])&&!(/^(about)$/.test(w)&&/^(is|are|was|were|am)$/.test(L[i-1]||''))&&!(w==='of'||w==='in'||w==='at')){fix(i+1,2,ing(L[i+2]),`אחרי מילת יחס (before, after, without) בא פועל עם ing: before leaving, after eating. to לא בא אחרי מילת יחס.`);continue}
  /* the best of the world */
  if(/^(best|worst|biggest|largest|smallest|tallest|oldest|richest|highest|most)$/.test(w)&&(x==='of'?2:L[i+2]==='of'&&!brk(i+1)?3:0)){const o=x==='of'?i+1:i+2;if(!(L[o+1]==='the'&&/^(world|country|city|class|team|company|family|town)$/.test(L[o+2]||'')))continue;fix(o,1,'in',`אחרי ״הכי…״ לפני מקום או קבוצה אומרים in: the best in the world, the oldest in the family. of בא לפני רבים: the best of all.`);continue}
  /* one of the best restaurant */
  if(w==='one'&&x==='of'&&L[i+2]==='the'){let k=i+3;if(/(est)$|^(best|worst|most|biggest)$/.test(L[k]||''))k++;if(L[k]==='most')k++;if(L[k]&&ADJ0.has(L[k]))k++;const nn=L[k];if(nn&&(CKNOUNA.split(' ').includes(nn)||CKJOBN.has(nn))&&ends(k)&&!/s$/.test(nn)){fix(k,1,nn==='person'?'people':nn==='man'?'men':nn==='woman'?'women':nn==='city'?'cities':nn==='country'?'countries':nn+'s',`אחרי one of the בא רבים: one of the best restaurants. כי בוחרים אחד מתוך הרבה.`);continue}}
  /* have to going, need to going */
  if(/^(have|has|had|need|needs|want|wants|decided|try|tried|plan|hope)$/.test(w)&&x==='to'&&/ing$/.test(L[i+2]||'')&&!brk(i+1)){const g=L[i+2];const b=[g.replace(/ing$/,''),g.replace(/ing$/,'e'),g.replace(/(.)\1ing$/,'$1')].find(y=>isV(y)&&ing(y)===g);if(b){fix(i+2,1,b,`אחרי ${w} to בא פועל בסיסי: I have to go. ing לא בא אחרי to כאן.`);continue}}
  /* What I should do? → What should I do? Where you are going? → Where are you going? */
  if(QW.has(w)&&st(i)&&CKSUB[x]&&/^(should|can|could|will|would|must|am|is|are|was|were|have|has)$/.test(L[i+2]||'')&&!brk(i+1)){let e=i;while(e<n-1&&!/[.!?]/.test(T[e].b))e++;if(/\?/.test(T[e].b)&&!(w==='who'||w==='what'&&false)){fix(i+1,2,`${L[i+2]} ${pron(x)}`,`בשאלה העוזר (${L[i+2]}) בא לפני מי: ${w[0].toUpperCase()+w.slice(1)} ${L[i+2]} ${pron(x)}…? הסדר של משפט רגיל בא רק בתוך משפט אחר (I don't know what I should do).`);continue}}
  /* I already have paid → I have already paid */
  if(CKSUB[w]&&/^(already|just|never|ever|also)$/.test(x)&&/^(have|has|had)$/.test(L[i+2]||'')&&(CKPPB[L[i+3]]||ckEdB(L[i+3])||L[i+3]==='been')&&span(i,i+3)){fix(i+1,2,`${L[i+2]} ${x}`,`${x} בא בין have / has לבין הפועל: I have ${x} paid. She has ${x} left.`);continue}
  /* musted */
  if(/^(musted|shoulded|canned)$/.test(w)&&CKSUB[L[i-1]]){fix(i,1,w==='musted'?'had to':w==='shoulded'?'should have':'could',`ל־${w.replace(/(ed|ned)$/,'')} אין צורת עבר עם ed. בעבר אומרים ${w==='musted'?'had to: I had to go.':w==='canned'?'could: I could swim.':'should have + V3.'}`);continue}
  /* He maybe is sick → He may be sick */
  if(CKSUB[w]&&x==='maybe'&&/^(is|are|am|was|were|will|has|have)$/.test(L[i+2]||'')&&!brk(i+1)){fix(i,3,/^(is|are|am)$/.test(L[i+2])?`${pron(w)} may be`:/^(have|has)$/.test(L[i+2])?`${pron(w)} may have`:`maybe ${pron(w)} ${L[i+2]}`,`maybe היא מילה אחת שבאה בהתחלה: Maybe he's sick. אפשר גם: He may be sick (שתי מילים, may + be).`);continue}
  if(w==='it'&&x==='can'&&L[i+2]==='be'&&L[i+3]==='that'){fix(i,4,'maybe',`״יכול להיות ש…״ באנגלית: Maybe he's sick, או He might be sick. It can be that נשמע כמו תרגום מילה במילה.`,{soft:1});continue}
  /* are tend to, are likely grow */
  if(/^(is|are|was|were)$/.test(w)&&x==='tend'&&L[i+2]==='to'){fix(i,1,'',`tend הוא פועל, ולכן לא בא לפניו are: Users tend to… (בעברית ״נוטים״ נשמע כמו תיאור.)`);continue}
  if(w==='likely'&&isV(x)&&!CKNOTV.has(x)&&!brk(i)&&/^(is|are|was|were|be)$/.test(L[i-1]||'')){fix(i,2,'likely to '+x,`אחרי likely בא to לפני הפועל: Sales are likely to grow.`);continue}
  /* The bug has fixed → has been fixed; The road is repairing → is being repaired */
  if(/^(has|have)$/.test(w)&&PASV.has(x)&&thing(i)&&ends(i+1)){fix(i,2,`${w} been ${x}`,`הבאג לא תיקן משהו, אלא תיקנו אותו, ולכן סביל: has been fixed. בלי been זה נשמע כאילו הבאג עצמו תיקן משהו.`);continue}
  if(/^(is|are)$/.test(w)&&/ing$/.test(x||'')&&thing(i)&&ends(i+1)){const b=[x.replace(/ing$/,''),x.replace(/ing$/,'e'),x.replace(/(.)\1ing$/,'$1')].find(y=>isV(y)&&ing(y)===x);if(b&&/^(repair|fix|build|clean|paint|renovate|check|test|update|install|prepare|review|print|wash|deliver|translate)$/.test(b)){fix(i+1,1,'being '+ckPP(b),`הכביש לא מתקן משהו, אלא מתקנים אותו עכשיו: is being repaired. סביל בתהליך בונים עם is being + V3.`);continue}}
  /* didn't sent → wasn't sent; will sent → will be sent (a thing that something is done to) */
  if(/^(didn't|did)$/.test(w)&&PASV.has(x)&&thing(i)&&!brk(i)){fix(i,2,(w==="didn't"?"wasn't ":'was ')+x,`המייל לא שלח משהו, אלא שלחו אותו, ולכן סביל: The email wasn't sent. אם התכוונת שמישהו לא שלח: I didn't send the email.`);continue}
  if(/^(will|can|must|should)$/.test(w)&&(PASV.has(x)||/^(send|fix|deliver|sign|pay|approve|print|ship|publish|update|install|cancel|repair|translate|build|finish|do)$/.test(x)&&(ends(i+1)||/^(tomorrow|today|soon|later|next|by|on|at|tonight|this|online)$/.test(L[i+2]||'')))&&thing(i)&&!brk(i)&&!/^(the|a|it|them|my|your|me|him|her|us)$/.test(L[i+2]||'')){fix(i,2,`${w} be ${PASV.has(x)?x:ckPP(x)}`,`הדבר לא עושה את הפעולה, אלא עושים אותה בו, ולכן סביל: It will be sent tomorrow. אחרי ${w} בא be + V3.`);continue}
  /* My bike stole → was stolen */
  if(/^(stole|broke)$/.test(x)&&POSS.has(L[i-1]||'')&&ends(i+1)&&/^(bike|car|phone|wallet|bag|laptop|computer|watch|money)$/.test(w)&&x==='stole'){fix(i+1,1,'was stolen',`האופניים לא גנבו, אלא גנבו אותם, ולכן סביל: My bike was stolen.`);continue}
  /* Where it was taken? */
  /* You live here, isn't it? */
  if(w==="isn't"&&x==='it'&&i>1&&/,/.test(T[i-1].b)&&/\?/.test(T[i+1].b)){let a=i-1;while(a>0&&!stop(a-1))a--;const sb=L[a],v=L[a+1];if(CKSUB[sb]&&sb!=='it'){const s=CKSUB[sb];let t=null;if(/^(is|are|am)$/.test(v)||/'(s|re|m)$/.test(sb))t=(s===1?"aren't":s===3?"isn't":"aren't")+' '+(s===1?'I':pron(sb));else if(CKMOD.has(v))t=v+"n't "+pron(sb);else if(isV(v)||b3(v))t=(s===3?"doesn't":"don't")+' '+pron(sb);else if(bP(v))t="didn't "+pron(sb);if(t){fix(i,2,t,`השאלה הקטנה בסוף (tag) חוזרת על מי ועל העוזר של המשפט: You live here, don't you? She's tired, isn't she? isn't it מתאים רק כשהמשפט עצמו על it: It's cold, isn't it?`);continue}}}
  /* Also me → Me too */
  if(w==='also'&&x==='me'&&st(i)&&ends(i+1)){fix(i,2,'me too',`״גם אני״ באנגלית: Me too, או So do I. also לא בא לבד לפני me.`);continue}
  /* so / such: so good idea, such good idea */
  if(/^(so|such)$/.test(w)&&CKADJA.split(' ').includes(x)&&CKNOUNA.split(' ').includes(L[i+2]||'')&&!brk(i+1)&&!/^(a|an)$/.test(L[i-1]||'')){fix(i,2,`such ${/^[aeiou]/.test(x)?'an':'a'} ${x}`,`לפני תיאור עם דבר אחד אומרים such a: such a good idea. so בא לפני תיאור לבד: The idea is so good.`);continue}
  /* It's good idea → a good idea; I'm teacher → a teacher; It's best place → the best place */
  if(/^(it's|that's|this|it|that|is|was|he's|she's|i'm|you're)$/.test(w)&&(w!=='this'&&w!=='it'&&w!=='that'||false)){let j=i+1;if(/^(is|was)$/.test(w)){if(!/^(it|this|that|he|she)$/.test(L[i-1]||''))continue}
   if(CKADJA.split(' ').includes(L[j])&&CKNOUNA.split(' ').includes(L[j+1]||'')&&!brk(j)&&!/s$/.test(L[j+1])&&!/^(time|money|work|news|advice|information|fun)$/.test(L[j+1])){fix(j,1,`${CKVOW.test(L[j])?'an':'a'} ${L[j]}`,`לפני תיאור + דבר אחד צריך a / an: It's a good idea. בעברית אין ״אחד״ כזה לפני המילה, ולכן קל לשכוח.`);continue}
   if(/^(best|worst|biggest|smallest|cheapest|nicest|oldest|newest|easiest|hardest|fastest|most)$/.test(L[j])&&!/^(the|my|your|our|his|her|their)$/.test(L[i]||'')&&j<n-1&&!brk(j)&&!/^(of|in|at|to|for)$/.test(L[j+1])){fix(j,1,'the '+L[j],`לפני ״הכי…״ (best, biggest, the most) בא the: It's the best place.`);continue}
   if(/^(i'm|you're|he's|she's)$/.test(w)&&CKJOBN.has(L[j])&&(ends(j)||/^(in|at|from|and|for)$/.test(L[j+1]||''))){fix(j,1,`${CKVOW.test(L[j])?'an':'a'} ${L[j]}`,`לפני מקצוע (מה מישהו בחיים) צריך a / an: I'm a ${L[j]}. בעברית ״אני מורה״ בלי כלום לפני.`);continue}}
  if(CKSUB[w]&&/^(am|is|are)$/.test(x)&&CKJOBN.has(L[i+2]||'')&&(ends(i+2)||/^(in|at|from|and|for)$/.test(L[i+3]||''))&&cst(i)){fix(i+2,1,`${CKVOW.test(L[i+2])?'an':'a'} ${L[i+2]}`,`לפני מקצוע צריך a / an: She is a ${L[i+2]}. בעברית ״היא אחות״ בלי כלום לפני.`);continue}
  /* The house big. → The house is big. */
  if(/^(the|my|your|his|her|our|this|that)$/.test(w)&&st(i)&&x&&!isV(x)&&!BEW.test(x)&&!CKAUX.has(x)&&!b3(x)&&!bP(x)&&!brk(i)){const a=L[i+2]==='very'?i+3:i+2;if(CKPRED.has(L[a]||'')&&!/^(here|there|home|right|fine)$/.test(L[a])&&ends(a)&&span(i,a)&&!CKSUB[x]){fix(i+1,1,`${T[i+1].w} ${/s$/.test(x)&&!/ss$/.test(x)?'are':'is'}`,`חסר is. בעברית ״הבית גדול״ בלי פועל, ובאנגלית תמיד יש פועל: The house is big.`);continue}}
  /* finish until Friday → by Friday */
  if(w==='until'&&(CKDAY.has(x)||/^(tomorrow|tonight|the|next|noon|monday|\d)/.test(x||''))&&/\b(finish|finished|send|sent|submit|ready|done|deliver|complete|return|pay|decide)\b/.test(L.slice(Math.max(0,i-6),i).join(' '))){fix(i,1,'by',`by זה ״לא יאוחר מ…״: I'll finish by Friday. until זה ״עד אז, כל הזמן״: I'll wait until Friday.`);continue}
  /* speaks well English, drives careful, speaks English good */
  if(/^(speak|speaks|spoke|speaking)$/.test(w)&&x==='well'&&/^(english|hebrew|french|arabic|spanish|russian|german)$/.test(L[i+2]||'')){fix(i+1,2,`${CKCAP[L[i+2]]||T[i+2].w} well`,`באנגלית לא שמים כלום בין הפועל לבין מה שהוא עושה בו: She speaks English well.`);continue}
  if(/^(drive|drives|drove|speak|speaks|spoke|work|works|worked|sing|sings|sang|talk|talks|talked|write|writes|wrote|play|plays|played|walk|walks|walked|cook|cooks|cooked|answer|answered|explain|explains|explained|dance|dances|danced|swim|swims|swam|type|types|typed|move|moves|moved|run|runs|ran|learn|learns|learned)$/.test(w)){let k=i+1;if(/^(english|hebrew|french|it|the|this|that)$/.test(L[k]||'')&&!brk(i))k++;if(L[k-1]==='the')k++;const a=L[k];const AD={careful:'carefully',quick:'quickly',slow:'slowly',quiet:'quietly',bad:'badly',good:'well',easy:'easily',loud:'loudly',clear:'clearly',nice:'nicely',beautiful:'beautifully',perfect:'perfectly',terrible:'terribly',polite:'politely',safe:'safely',serious:'seriously',fluent:'fluently',correct:'correctly',careless:'carelessly',calm:'calmly',fluently:null};if(AD[a]&&ends(k)&&span(i,k)){fix(k,1,AD[a],`תיאור של איך עושים פעולה מקבל ly: She drives carefully. ${a==='good'?'good הוא חריג: ״טוב״ על פעולה זה well: He speaks English well.':`${a} בלי ly מתאר דבר או אדם: a ${a} driver.`}`);continue}}}});
 R.forEach(f=>{CKC=f.c||'';f()});
 out.sort((a,b)=>a.i-b.i);
 /* words the dictionary does not know, and one close word that it knows */
 const spell=[];if(!o.speech)T.forEach((t,i)=>{const w=t.l;if(taken.has(i)||w.length<3&&!CKMIS[w]||!/^[a-z]+$/.test(w)||/^[A-Z]/.test(t.w))return;if(CKMIS[w]){spell.push({w:t.w,to:CKMIS[w],i});return}if(ckKnown(w))return;const c=ckNear(w);if(c)spell.push({w:t.w,to:c,i})});
 /* the sentence again, with the fixes */
 let fixed=null;if(out.length||spell.length){const parts=[];for(let i=0;i<n;i++){const f=out.find(x=>x.i===i);if(f){const last=T[i+f.n-1];const tw=f.to;if(tw)parts.push(T[i].a+tw+last.b);else if(last.b&&parts.length)parts[parts.length-1]+=last.b;i+=f.n-1}else{const sp=spell.find(x=>x.i===i);parts.push(T[i].a+(sp?sp.to:T[i].w)+T[i].b)}}
  fixed=parts.join(' ').replace(/\s+([.,!?;:])/g,'$1').replace(/^\s*([a-z])/,(m,c)=>m.replace(c,c.toUpperCase()));}
 return {said:String(text).trim(),fixed,issues:out,spell:spell.map(x=>({w:x.w,to:x.to})),spi:spell.map(x=>x.i),speech:!!o.speech,uses:tool?ckUses(String(text),tool):null}}

/* is it a word? The tap dictionary, the irregular verbs and the common-words list (content_lex.js), and their endings,
   built the right way (shop → shopping, study → studying, so "shoping" and "studing" are not words) */
let CKLEX=null,CKSET=null,CKCORE=null;
/* rude and sexual words are real words (no spelling remark on them), but they are never offered as the fix of a misspelling */
const CKRUDE=new Set('shit shitty fuck fucking fucked fuckin fucker motherfucker bullshit bitch bitches dick cock pussy cunt asshole ass arse bastard whore slut crap piss pissed goddamn porn porno xxx nsfw sexy horny orgasm erotic fetish penis vagina sperm semen anal cum nude nigga nigger fag faggot retard retarded lmao lmfao wtf badass dumbass dildo milf blowjob clit hentai bdsm twat wank wanker shite boob boobs tits nipple nipples kinky douche hoe thot'.split(' '));
const CKMIS={alot:'a lot',ofcourse:'of course',infront:'in front',eachother:'each other',everytime:'every time',thankyou:'thank you',aswell:'as well',incase:'in case',noone:'no one'};
'realy really|finaly finally|untill until|wich which|thier their|teh the|beleive believe|recieve receive|wierd weird|seperate separate|occured occurred|begining beginning|comming coming|writting writing|tomorow tomorrow|tommorow tomorrow|togheter together|becouse because|beacuse because|becuase because|wiht with|waht what|taht that|hte the|adn and|yuo you|freind friend|frend friend|peaple people|pepole people|poeple people|diffrent different|intrested interested|intresting interesting|familly family|hapy happy|beautifull beautiful|sucess success|succesful successful|buisness business|enviroment environment|goverment government|knowlege knowledge|langauge language|languge language|exemple example|adress address|profesional professional|oportunity opportunity|responsability responsibility|neccessary necessary|necesary necessary|posible possible|mabye maybe|maby maybe|thanx thanks|dont don\'t|didnt didn\'t|doesnt doesn\'t|cant can\'t|isnt isn\'t|wasnt wasn\'t|im I\'m|ive I\'ve|youre you\'re|thats that\'s'.split('|').forEach(x=>{const [a,b]=x.split(' ');CKMIS[a]=x.slice(a.length+1)});
const ckCVC=b=>/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(b)||DOUBLE.has(b);
function ckInfl(b){const o=new Set(),dbl=ckCVC(b),multi=!dbl&&/[^aeiou][aeiou][^aeiouwxy]$/.test(b)&&b.length>4;
 const add=(suf)=>{if(/^[ei]/.test(suf)){if(/[^aeiou]y$/.test(b)&&suf!=='ing')o.add(b.slice(0,-1)+'i'+suf);else if(/ie$/.test(b)&&suf==='ing')o.add(b.slice(0,-2)+'ying');else if(/[^e]e$|ue$/.test(b)&&!/ee$/.test(b)&&!(suf==='ing'&&/(ye|oe)$/.test(b)))o.add(b.slice(0,-1)+suf);else{if(dbl||multi)o.add(b+b.slice(-1)+suf);if(!dbl)o.add(b+suf)}if(/ee$/.test(b))o.add(b+suf.slice(1))}else o.add(b+suf)};
 ['ed','ing','er','est'].forEach(add);o.add(s3(b));o.add(b+'s');if(/o$/.test(b))o.add(b+'es');if(/[^aeiou]y$/.test(b))o.add(b.slice(0,-1)+'ies');
 if(b.length>=4){o.add(/[^aeiou]le$/.test(b)?b.slice(0,-1)+'y':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ily':/ic$/.test(b)?b+'ally':b+'ly');if(/e$/.test(b))o.add(b+'ly')}if(/f$/.test(b))o.add(b.slice(0,-1)+'ves');if(/fe$/.test(b))o.add(b.slice(0,-2)+'ves');return o}
function ckLex(){if(CKSET)return;DX();CKSET=new Set(String(window.LEX||'').split(' '));Object.keys(CKIRR).forEach(b=>{CKSET.add(b);CKSET.add(CKIRR[b].p);CKSET.add(CKIRR[b].pp)});
 const core=Object.keys(DXM).filter(k=>/^[a-z]+$/.test(k)&&k.length>2&&!DXM[k][1].startsWith('צורה שגויה'));core.forEach(k=>CKSET.add(k));
 CKLEX=core.slice();CKCORE=new Set(core);WBASE.forEach(b=>ckInfl(b).forEach(f=>CKCORE.add(f)));String(window.LEX||'').split(' ').slice(0,6000).forEach(k=>{if(!CKRUDE.has(k))CKLEX.push(k)});Object.keys(CKIRR).forEach(b=>CKLEX.push(CKIRR[b].p,CKIRR[b].pp));WBASE.forEach(b=>ckInfl(b).forEach(f=>{if(CKIRR[b]?/(ing|s)$/.test(f):/(ed|ing|s)$/.test(f))CKLEX.push(f)}))}
function ckKnown(w){ckLex();if(CKSET.has(w))return true;const c=new Set();for(let k=1;k<=5;k++){const st=w.slice(0,-k);if(st.length<2)break;c.add(st);c.add(st+'e');c.add(st+'y');if(/(.)\1$/.test(st))c.add(st.slice(0,-1))}if(/^(un|re|dis|pre|over|under|out|mis|non|im|in)/.test(w)){const r=w.replace(/^(un|re|dis|pre|over|under|out|mis|non|im|in)/,'');if(r.length>2&&CKSET.has(r))return true}
 for(const b of c)if(b.length>1&&CKSET.has(b)&&ckInfl(b).has(w))return true;return false}
/* the closest known word: a swap of two letters is the cheapest, a missing or extra letter next, a wrong letter last */
function ckNear(w){ckLex();/* usualy, realy, finaly: the ly of these words has two l */if(/[^l]aly$/.test(w)&&CKSET.has(w.slice(0,-1)+'ly'))return w.slice(0,-1)+'ly';const lim=w.length>=7?2:1;let best=null,bd=9;const f=w[0];
 for(const k of CKLEX){if(Math.abs(k.length-w.length)>lim)continue;let d=ckDist(w,k,lim+0.3);if(d>lim+0.3)continue;if(k[0]!==f)d+=0.2;if(!CKCORE.has(k))d+=0.3;if(d<bd){bd=d;best=k}}return bd<=lim+0.3?best:null}
function ckDist(a,b,lim){const m=a.length,n=b.length;let p2=null,p=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){const c=[i];let mn=i;for(let j=1;j<=n;j++){let v=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1.25));if(p2&&i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,p2[j-2]+0.75);c[j]=v;if(v<mn)mn=v}if(mn>lim)return 9;p2=p;p=c}return p[n]}

/* does the sentence use the structure of the tool? null when the checker cannot tell */
const CKPP='(?:\\w+ed|built|made|written|taken|given|sold|sent|found|known|seen|done|told|paid|held|born|stolen|broken|chosen|eaten|spoken|kept|left|lost|bought|grown|called|cut|put|set|shown|thrown|worn|won|drawn|driven|forgotten|hidden|hit|hurt|led|read|said|shut|sung|taught|thought|understood|woken)';
const CKUSE={
 svo:s=>/\b(i|you|we|they|he|she)\s+\w+/i.test(s),be1:s=>/\b(am|is|are|i'm|you're|we're|they're|he's|she's|it's|that's|there's|what's)\b/i.test(s),beq:s=>/\b(am|is|are)\b.*\?|^(what's|where's|how's|who's)\b|\b(i'm not|isn't|aren't|is not|are not|am not)\b/i.test(s.trim()),
 ps:s=>TLRX.habit(s)&&!/\b(am|is|are)\b|'m\b|'re\b/i.test(s.replace(/\b(it's|that's|there's)\b/gi,'')),psn:s=>/\b(don't|doesn't|do not|does not|never)\b/i.test(s),
 obj:s=>/\b(me|him|her|us|them|it)\b/i.test(s),own:s=>/\b(my|your|his|her|our|their|its|mine|yours|hers|ours|theirs)\b|\w's\b/i.test(s),ths:s=>/\b(this|that|these|those)\b/i.test(s),
 doq:s=>/\b(do|does|don't|doesn't)\b/i.test(s),whq:s=>/^(what|where|when|why|who|how|which)\b.*\?/i.test(s.trim()),
 plc:s=>/\b(in|on|at)\s+\w+|\b(home|to school|to work)\b/i.test(s),tim:s=>/\b(in|on|at|by|until|every|next|last)\s+\w+/i.test(s),
 thr:s=>/\bthere\s*('s|is|are|was|were|isn't|aren't|wasn't|weren't)\b|\b(is|are|was|were)\s+there\b/i.test(s),hv:s=>/\b(have|has|had)\b|'ve\b/i.test(s),can:s=>/\b(can|can't|cannot|could|couldn't)\b/i.test(s),canr:s=>/\b(can|could|may|can't)\b/i.test(s),
 art:s=>/\b(a|an)\s+\w/i.test(s),pst:s=>TLRX.past?TLRX.past(s):null,pstq:s=>/\b(did|didn't|did not|was|were|wasn't|weren't)\b/i.test(s),
 pc:s=>isIngAfterBe(s)||/('re|'s|'m|\bam|\bis|\bare|isn't|aren't)\s+(not\s+)?(still\s+)?\w+ing\b/i.test(s),pcs:s=>CKUSE.pc(s)||TLRX.habit(s),psc:s=>/\b(was|were|wasn't|weren't)\s+(\w+\s+)?\w+ing\b/i.test(s),whn:s=>/\b(when|while|during)\b/i.test(s),
 gt:s=>/\bgoing to\b/i.test(s)||CKUSE.pc(s),wil:s=>/\b(will|won't|shall)\b|'ll\b/i.test(s),vto:s=>/\b\w+\s+to\s+\w+/i.test(s),ving:s=>/\b\w+ing\b/i.test(s),
 cmp:s=>/\bthan\b|\bmore\b|\bless\b|\bas \w+ as\b|\b(better|worse)\b/i.test(s)||Object.values(CMPR).some(c=>new RegExp('\\b'+c+'\\b','i').test(s)),sup:s=>/\b(best|worst|most|least|\w{3,}est)\b/i.test(s),
 qty:s=>/\b(some|any|no|none|something|anything|nothing|someone|anyone|no one|nobody|somewhere|anywhere|few|little|much|many)\b/i.test(s),mm:s=>/\b(much|many|a lot|lots of|a few|a little|too|enough|few|little)\b/i.test(s),
 adv:s=>/\b\w+ly\b|\b(well|hard|fast|late|early)\b/i.test(s),sos:s=>/\b(so|such|too|enough)\b/i.test(s),must:s=>/\b(must|have to|has to|had to|don't have to|doesn't have to|mustn't|can't)\b/i.test(s),shd:s=>/\b(should|shouldn't|had better|ought to|why don't you)\b|'d better\b/i.test(s),
 ever:s=>PERFRX.test(s),dur:s=>PERFRX.test(s)||/\b(for|since|how long|ago)\b/i.test(s),just:s=>PERFRX.test(s),yet:s=>/\b(yet|still)\b/i.test(s),
 tag:s=>/,\s*(isn't|aren't|don't|doesn't|didn't|wasn't|weren't|won't|can't|haven't|hasn't|shouldn't|wouldn't|couldn't|is|are|do|does|did|was|were|will|can|have|has|shall|should)\s+\w+\s*\?\s*$/i.test(s.trim()),sod:s=>/\b(so|neither|nor)\s+(do|does|did|am|is|are|was|were|have|has|can|will)\b|\bme (too|neither|either)\b/i.test(s),
 usd:s=>/\b(used to|use to)\b/i.test(s),beus:s=>/\b(am|is|are|was|were|get|got|getting|'m|'re|'s|be)\s+(not\s+)?used to\b|\bused to\s+(\w+ing|it|this|that|the)\b/i.test(s),if1:s=>/\b(if|when|unless|as soon as)\b/i.test(s),if2:s=>/\b(if|wish)\b/i.test(s)&&/\b(would|could|were|had|wouldn't|couldn't)\b|'d\b/i.test(s)||/\b(would|wouldn't)\b|'d\b/i.test(s),
 mby:s=>/\b(might|may|maybe|perhaps|could)\b/i.test(s),bet:s=>/\b(must|can't|cannot|couldn't)\b/i.test(s),wantto:s=>/\b\w+\s+(me|you|him|her|us|them|\w+)\s+(not\s+)?to\s+\w+/i.test(s),letmake:s=>/\b(let|lets|make|makes|made|help|helps|helped)\s+(me|you|him|her|us|them|\w+)\s+\w+/i.test(s),
 pas:s=>new RegExp('\\b(am|is|are|was|were|be|been|being|isn\'t|aren\'t|wasn\'t|weren\'t)\\b(\\s+\\w+){0,2}\\s+'+CKPP+'\\b','i').test(s),pasm:s=>/\b(will|can|must|should|could|might|may|has|have|had|'ll|is|are|was|were|won't|can't)\s+(not\s+)?(be|been|being)\s+\w+/i.test(s),
 slf:s=>/\b(myself|yourself|himself|herself|itself|ourselves|yourselves|themselves|each other|one another)\b|\bon (my|your|his|her|our|their) own\b/i.test(s),hsd:s=>new RegExp('\\b(have|has|had|get|got|getting|having|gets)\\s+(my|your|his|her|our|their|the|a|an|its)\\s+(\\w+\\s+){1,3}'+CKPP+'\\b','i').test(s),
 rel:s=>/\b(who|which|that|where|whose)\b/i.test(s),conn:s=>/\b(because|so|but|although|however|though|so that|even though|while|since|as|that's why|in order to)\b/i.test(s),hdd:s=>/\b(had|hadn't)\s+\w+/i.test(s)||/'d\s+(been|\w+ed|\w+en)\b/i.test(s),hbn:s=>/\b(had|hadn't)\s+been\s+\w+ing\b|'d been\s+\w+ing\b/i.test(s),
 shh:s=>/\b(should|shouldn't|could|couldn't|would|wouldn't)\s+(\w+\s+)?have\b|\b(should've|could've|would've)\b/i.test(s),if3:s=>/\b(would|wouldn't|could|might)\s+(\w+\s+)?have\b|'d have\b|\bif\b.*\b(had|'d)\b|\bwish\b.*\bhad\b/i.test(s),mh:s=>/\b(must|can't|cannot|couldn't)\b/i.test(s),mgh:s=>/\b(might|may|could)\b/i.test(s),
 fcn:s=>/\b(will|won't|'ll)\s+(\w+\s+)?(still\s+)?be\s+\w+ing\b/i.test(s),fpf:s=>/\b(will|won't|'ll)\s+(\w+\s+)?have\s+\w+/i.test(s),rep:s=>/\b(said|told|says|explained|mentioned|promised|admitted|complained|claimed|replied|agreed|denied|asked)\b/i.test(s),repq:s=>/\b(asked|wondered|wonder|if|whether)\b|\b(know|tell me|idea)\s+(where|what|when|why|how|who)\b/i.test(s)};
/* "you did not use it" only for a tool whose own examples it recognizes almost always: else it stays quiet */
const CKSURE={};
function ckUses(s,tool){const f=CKUSE[tool];if(!f)return null;let r;try{r=f(s)}catch(e){return null}if(r===null||r===undefined)return null;if(r)return true;
 if(CKSURE[tool]===undefined){const ex=((TM[tool]||{}).examples||[]).map(e=>e.e);let ok=0;ex.forEach(e=>{try{if(f(e))ok++}catch(x){}});CKSURE[tool]=ex.length>=10&&ok/ex.length>=0.95}return CKSURE[tool]?false:null}

/* ---------- what the learner sees ---------- */
function ckHTML(r,o={}){if(typeof ckLog==='function')ckLog(r);const real=r.issues.filter(x=>!x.soft),soft=r.issues.filter(x=>x.soft),ns=r.spell.length;let h='';
 if(real.length)h+=`<h3>${real.length===1?'מצאתי דבר אחד לתקן':`מצאתי ${real.length} דברים לתקן`}</h3>`;else if(ns)h+=`<h3>${ns===1?'מילה אחת לבדוק':`${ns} מילים לבדוק`}</h3>`;else if(soft.length&&!o.mini)h+=`<h3>לא מצאתי טעויות, רק ${soft.length===1?'טיפ אחד':soft.length+' טיפים'}</h3>`;else if(!soft.length)h+=`<h3>לא מצאתי טעויות מוכרות</h3>`;
 if(real.length||soft.length||ns)h+=`<p class="ltr ckl cks1">${ckMarkS(r)}</p>`;
 h+=real.concat(soft).map(x=>`<div class="ckx${x.soft?' soft':''}">${!x.soft&&typeof ckKind==='function'&&CKK[ckKind(x)]?`<span class="cht nowd">${esc(CKK[ckKind(x)][0])}</span>`:''}<div class="ckp"><bdi dir="ltr" class="ckf">${esc(x.from)}</bdi>${o.self?'':`<span aria-hidden="true">←</span><bdi dir="ltr" class="ckt">${x.to?esc(x.to):'<s>מוחקים</s>'}</bdi>`}</div><p>${x.soft?'<b>טיפ: </b>':''}${fmt(o.self&&!x.soft&&typeof ckHint==='function'?ckHint(x,r.said):x.why)}</p></div>`).join('');
 if(r.spell.length)h+=`<div class="ckx soft"><p>${r.spell.map(s=>`את המילה <bdi dir="ltr">${esc(s.w)}</bdi> אני לא מכיר. אולי <bdi dir="ltr" class="ckt">${esc(s.to)}</bdi>?`).join(' ')} אם אתה בטוח במילה, הכול בסדר.</p></div>`;
 const fx=r.fixed&&!o.self?ckEnd(r):null;if(fx&&fx!==r.said)h+=`<p class="mut small" style="margin:10px 0 4px">ככה המשפט נשמע נכון:</p><div class="row">${playBtn(fx)}<div class="ltr" style="flex:1;font-size:18px;font-weight:700;color:var(--teal)">${esc(fx)}</div></div>`;
 if(r.uses===false&&o.tag)h+=`<p class="cku">לא מצאתי במשפט את המבנה <bdi dir="ltr">${esc(o.tag)}</bdi>. אם השתמשת בו בדרך אחרת, זה בסדר. אם לא, נסה עוד משפט שבו הוא מופיע.</p>`;
 else if(r.uses===true&&!real.length&&o.tag)h+=`<p class="cku ok">השתמשת במבנה <bdi dir="ltr">${esc(o.tag)}</bdi>.</p>`;
 if(o.note!==false)h+=`<p class="mut small" style="margin:8px 0 0">הבודק עובד בטלפון, בלי חיבור. הוא מכיר את הטעויות הנפוצות של דוברי עברית, ולא בודק משמעות, ולכן יכול לפספס דברים.</p>`;
 return `<div class="ck${o.mini?' mini':''}"${o.mini?'':' aria-live="polite"'}>${h}</div>`}

/* the learner's sentence with every mistake marked in place: red a mistake, orange spelling, blue a tip */
function ckMarkS(r){const T=ckToks(r.said),M=[];r.issues.forEach(x=>M.push({i:x.i,n:x.n||1,c:x.soft?'soft':'real'}));arr(r.spi).forEach(i=>M.push({i,n:1,c:'sp'}));
 let h='';for(let i=0;i<T.length;i++){const m=M.find(z=>z.i===i);if(m){const w=T.slice(i,i+m.n).map((t,j)=>(j?t.a:'')+t.w+(j<m.n-1?t.b:'')).join(' ');h+=`${esc(T[i].a)}<span class="ckm ${m.c}">${esc(w)}</span>${esc(T[i+m.n-1].b)} `;i+=m.n-1}else h+=esc(T[i].a+T[i].w+T[i].b)+' '}return h.trim()}
/* the fix to the end: a fix can show the next mistake (since three years → for → I've lived) */
function ckEnd(r){let s=r.fixed||r.said;for(let k=0;k<2;k++){const q=ckRun(s,null,{speech:r.speech});if(!q.fixed||q.fixed===s)break;s=q.fixed}return s}
/* a short block for an answer inside a list (scenes, missions, debate, 60 seconds): nothing when the checker found nothing */
function ckMini(text,o={}){const t=String(text||'').trim();if(!t)return '';const r=ckRun(t,null,o);if(!r.issues.length&&!r.spell.length)return '';return ckHTML(r,{note:false,mini:1})}
/* the answer to a practice question that was not the expected one: what the checker sees in it, when it sees something */
function ckOwn(text){const t=String(text||'').trim();if(!t)return '';const r=ckRun(t);if(!r.issues.some(x=>!x.soft)&&!r.spell.length)return '';return `<h3 style="margin-top:14px">הבודק במשפט שלך</h3>${ckHTML(r,{note:false,mini:1})}`}
