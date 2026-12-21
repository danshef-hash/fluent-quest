/* ---------- storage ----------
   Every key starts with "fq:" (the address danshef-hash.github.io is shared by several apps). guard.js keeps a second
   copy of these keys in IndexedDB and writes back anything localStorage loses. A change to the shape of a saved value
   bumps SCHEMA and adds a step to migrate(), so progress saved by any older version still loads. */
const SCHEMA=2;
const LK='fq:progress',MK='fq:mine',SK='fq:settings';
/* Fields added after version 2 only add to the object, each with a default, so they need no migration step:
   scenes and missions hold every unit and mission except u3, whose scene and mission stay in the original fields
   (scene, mission) so the version inside Claude keeps reading them; cu = the unit on the home screen. */
const blankTools=()=>{const o={};T.forEach(t=>o[t.id]={rec:0,build:0,say:0,fast:0,indep:0});o.v3={rec:0,fast:0};return o};
const blankScene=()=>({first:null,last:null,ft:0,lt:0}),blankMission=()=>({done:0,fb:null,t:0});
const blank=()=>({v:SCHEMA,u:0,days:[],spoken:0,answers:0,correct:0,recent:[],tools:blankTools(),deck:{},scene:blankScene(),mission:blankMission(),read:{},err:{},rate:1,bks:0,
 xp:0,ach:{},best:0,freeze:0,fz7:0,fzd:'',frozen:[],daily:null,week:null,place:null,stat:{sessions:0,speedBest:0,reviewClear:0,allQuests:0,flowBest:0,raceBest:0,bridgeBest:0,comboBest:0},
 scenes:{},missions:{},cu:'',
 flu:[],recs:[],ladder:{},snd:{},lst:{},deb:0,
 les:{},mem:{},me:{},res:null,
 /* nd = the stations of the path that are not lessons, voc = words over time {b,d,u}, goal = stations a day */
 nd:{},voc:{},goal:2,
 /* rt = the last answers of every tool, wk = sentences aloud and the time to start, week by week */
 rt:{},wk:{},
 /* the fun part: tickets, what was bought, what Trolley wears, the days of the stamps, and whether he introduced himself */
 tix:0,own:{},wear:{},stp:{},hi:0,
 /* the conversation with Sam (chat.js) */
 chat:{name:'',plan:null,n:0,hf:0,read:1,done:{}},
 /* the learner's mistakes, by kind (ckpro.js) */
 ckd:{k:{},h:{}},
 /* the sentence generator (gen.js): the structures that were chosen, and how each one goes */
 gen:{sel:null,k:{},n:0}});
function lsGet(k){try{const v=localStorage.getItem(k);return v==null?null:JSON.parse(v)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function fix(o){const b=blank();if(!o||typeof o!=='object'||Array.isArray(o))return b;for(const k in b){if(o[k]===undefined||o[k]===null&&b[k]!==null)o[k]=b[k]}
 o.tools=o.tools&&typeof o.tools==='object'?o.tools:{};for(const t in b.tools)o.tools[t]=Object.assign({},b.tools[t],o.tools[t]||{});
 o.scene=Object.assign({},b.scene,o.scene||{});o.mission=Object.assign({},b.mission,o.mission||{});
 ['scenes','missions'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});
 for(const k in o.scenes)o.scenes[k]=Object.assign(blankScene(),o.scenes[k]||{});for(const k in o.missions)o.missions[k]=Object.assign(blankMission(),o.missions[k]||{});
 if(typeof o.cu!=='string')o.cu='';
 ['flu','recs'].forEach(k=>{if(!Array.isArray(o[k]))o[k]=[]});['ladder','snd','lst','les','mem','me','nd','voc','rt','wk','own','wear','stp'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});
 for(const k in o.voc){const m=o.voc[k];if(!m||typeof m!=='object'||!isFinite(m.d)){delete o.voc[k];continue}m.b=Math.max(0,+m.b||0)}for(const k in o.wk){const w=o.wk[k];if(!w||typeof w!=='object')delete o.wk[k];else ['s','l','c'].forEach(f=>{w[f]=+w[f]||0})}for(const k in o.rt)if(typeof o.rt[k]!=='string')delete o.rt[k];o.tix=Math.max(0,+o.tix||0);o.goal=[1,2,4].includes(+o.goal)?+o.goal:2;
 for(const k in o.mem){const m=o.mem[k];if(!m||typeof m!=='object'||!isFinite(m.d)){delete o.mem[k];continue}m.b=Math.max(0,+m.b||0)}for(const k in o.les){const l=o.les[k];if(!l||typeof l!=='object')delete o.les[k];else l.d=+l.d||0}
 if(o.res&&typeof o.res!=='object')o.res=null;o.deb=+o.deb||0;
 if(!Array.isArray(o.days))o.days=[];if(!Array.isArray(o.recent))o.recent=[];if(!Array.isArray(o.frozen))o.frozen=[];
 o.stat=Object.assign({},b.stat,o.stat&&typeof o.stat==='object'?o.stat:{});if(!o.ach||typeof o.ach!=='object'||Array.isArray(o.ach))o.ach={};
 ['best','freeze','fz7','xp'].forEach(k=>{o[k]=+o[k]||0});
 ['deck','read','err'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});
 ['spoken','answers','correct','u'].forEach(k=>{o[k]=+o[k]||0});return o}
/* The scene and the mission of a unit. u3 keeps the original fields. */
const sceneOf=id=>id===LEGACY?P.scene:(P.scenes[id]=P.scenes[id]||blankScene());
const missionOf=id=>id===LEGACY?P.mission:(P.missions[id]=P.missions[id]||blankMission());
function migrate(o){if(!o||typeof o!=='object'||Array.isArray(o))return blank();
 const v=+o.v||1;fix(o);
 /* v1 → v2 (phase 3): XP, achievements, streak freezes and the placement test. What was already done is counted:
    every right answer, sentence said aloud, finished mission, passed independence test and star. */
 if(v<2){let st=0;for(const id of ['ever','past','dur']){const t=o.tools[id];st+=(t.rec>=6)+(t.build>=6)+(t.say>=6)+(t.fast>=8)+(t.indep?1:0)}
  st+=(o.tools.v3.rec>=20)+(o.tools.v3.fast>=15);
  const indep=['ever','past','dur'].filter(id=>o.tools[id].indep).length;
  o.xp=o.correct*10+o.spoken*5+(o.mission.done||0)*100+indep*150+st*50;o._mig=1}
 /* The next change adds a step here, for example: if(v<3){...} */
 o.v=SCHEMA;return o}
let P=migrate(lsGet(LK));
let MINE=(Array.isArray(lsGet(MK))?lsGet(MK):[]).filter(x=>x&&typeof x==='object'&&x.id);
const SET=Object.assign({model:'claude-sonnet-5-5'},lsGet(SK)||{});
function merge(a,b){a=migrate(a);b=migrate(b);const newer=a.u>=b.u?a:b,o=newer===a?b:a;const n=JSON.parse(JSON.stringify(newer));
 ['spoken','answers','correct'].forEach(k=>n[k]=Math.max(a[k]||0,b[k]||0));
 for(const t in n.tools)for(const k in n.tools[t])n.tools[t][k]=Math.max(((a.tools||{})[t]||{})[k]||0,((b.tools||{})[t]||{})[k]||0);
 n.days=[...new Set([...(a.days||[]),...(b.days||[])])].sort().slice(-200);
 for(const k in o.deck||{}){const x=o.deck[k],y=n.deck[k];if(!y||(x.u||0)>(y.u||0))n.deck[k]=x}
 ['read','err'].forEach(f=>{n[f]=n[f]||{};for(const k in o[f]||{})n[f][k]=Math.max(n[f][k]||0,o[f][k]||0)});
 if(o.scene.first&&(!n.scene.first||o.scene.ft<n.scene.ft)){n.scene.first=o.scene.first;n.scene.ft=o.scene.ft}
 if(o.scene.last&&(o.scene.lt||0)>(n.scene.lt||0)){n.scene.last=o.scene.last;n.scene.lt=o.scene.lt}
 n.mission.done=Math.max(a.mission.done||0,b.mission.done||0);
 if((o.mission.t||0)>(n.mission.t||0)){n.mission.fb=o.mission.fb;n.mission.t=o.mission.t}
 for(const k in o.scenes){const x=o.scenes[k],y=n.scenes[k];if(!y){n.scenes[k]=x;continue}
  if(x.first&&(!y.first||x.ft<y.ft)){y.first=x.first;y.ft=x.ft}if(x.last&&(x.lt||0)>(y.lt||0)){y.last=x.last;y.lt=x.lt}}
 for(const k in o.missions){const x=o.missions[k],y=n.missions[k];if(!y){n.missions[k]=x;continue}
  y.done=Math.max(x.done||0,y.done||0);if((x.t||0)>(y.t||0)){y.fb=x.fb;y.t=x.t}}
 ['xp','best'].forEach(k=>n[k]=Math.max(a[k]||0,b[k]||0));
 for(const k in n.stat)n.stat[k]=Math.max((a.stat||{})[k]||0,(b.stat||{})[k]||0);
 n.ach=Object.assign({},a.ach,b.ach);for(const k in a.ach||{})if(b.ach&&b.ach[k])n.ach[k]=Math.min(a.ach[k],b.ach[k]);
 n.frozen=[...new Set([...(a.frozen||[]),...(b.frozen||[])])].sort();
 /* lab: minutes spoken, monthly recordings, ladder steps, drill and listening scores */
 {const seen=new Set(),fl=[];a.flu.concat(b.flu).forEach(r=>{if(r&&!seen.has(r.t)){seen.add(r.t);fl.push(r)}});n.flu=fl.sort((x,y)=>x.t-y.t).slice(-100)}
 {const by={};a.recs.concat(b.recs).forEach(r=>{if(r&&r.m&&(!by[r.m]||(r.t||0)>(by[r.m].t||0)))by[r.m]=r});n.recs=Object.values(by)}
 n.ladder=Object.assign({},b.ladder,a.ladder);for(const k in b.ladder)if(a.ladder[k]&&b.ladder[k].t<a.ladder[k].t)n.ladder[k]=b.ladder[k];
 ['snd','lst'].forEach(f=>{n[f]={};for(const k of new Set(Object.keys(a[f]).concat(Object.keys(b[f]))))n[f][k]=Math.max(a[f][k]||0,b[f][k]||0)});
 n.deb=Math.max(a.deb||0,b.deb||0);
 /* lessons: every lesson done on either side; memory and own sentences: the newer record */
 for(const k in o.les){const x=o.les[k],y=n.les[k];n.les[k]=y?{d:(x.d||0)|(y.d||0),t:Math.max(x.t||0,y.t||0)}:x}
 for(const k in o.mem){const x=o.mem[k],y=n.mem[k];if(!y||(x.u||0)>(y.u||0))n.mem[k]=x}
 for(const k in o.me)if(!n.me[k])n.me[k]=o.me[k];
 n.tix=Math.max(a.tix||0,b.tix||0);n.hi=a.hi||b.hi?1:0;n.own=Object.assign({},a.own,b.own);n.stp=Object.assign({},o.stp,n.stp);if(!Object.keys(n.wear).length)n.wear=o.wear||{};
 n.rt=Object.assign({},o.rt,n.rt);for(const k in o.wk)if(!n.wk[k]||o.wk[k].s>n.wk[k].s)n.wk[k]=o.wk[k];
 for(const k in o.voc){const x=o.voc[k],y=n.voc[k];if(!y||(x.u||0)>(y.u||0))n.voc[k]=x}for(const k in o.nd)n.nd[k]=Math.max(n.nd[k]||0,o.nd[k]||0);
 if(o.place&&(!n.place||(o.place.t||0)>(n.place.t||0)))n.place=o.place;
 delete n._mig;n.u=Math.max(a.u||0,b.u||0);n.v=SCHEMA;return n}
function save(){P.u=Date.now();if(!lsSet(LK,P))saveFailed()}
function saveMine(){if(!lsSet(MK,MINE))saveFailed()}
function saveSet(){lsSet(SK,SET)}
function saveFailed(){if(window.FQS&&window.FQS.failed)window.FQS.failed()}
/* Transfer code: the same JSON as the backup button of the version inside Claude, so progress moves both ways.
   unit stays 'u3' (the only unit the version inside Claude has); the other units travel inside P.
   Loading merges: nothing is lost, and every counter keeps the higher value. */
function transferCode(){return JSON.stringify({app:'fluent-quest',unit:'u3',v:SCHEMA,P,MINE})}
function loadTransfer(text){const o=parseJ(String(text||'').trim());if(!o||o.app!=='fluent-quest'||!o.P||typeof o.P!=='object')return false;
 P=merge(P,migrate(JSON.parse(JSON.stringify(o.P))));const have=new Set(MINE.map(x=>x.id));
 arr(o.MINE).forEach(x=>{if(x&&typeof x==='object'&&x.id&&!have.has(x.id))MINE.push(x)});MINE.sort((a,b)=>(b.ts||0)-(a.ts||0));saveMine();save();return true}
