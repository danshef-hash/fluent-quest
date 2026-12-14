/* ---------- storage ----------
   Every key starts with "fq:" (the address danshef-hash.github.io is shared by several apps). guard.js keeps a second
   copy of these keys in IndexedDB and writes back anything localStorage loses. A change to the shape of a saved value
   bumps SCHEMA and adds a step to migrate(), so progress saved by any older version still loads. */
const SCHEMA=1;
const LK='fq:progress',MK='fq:mine',SK='fq:settings';
const blank=()=>({v:SCHEMA,u:0,days:[],spoken:0,answers:0,correct:0,recent:[],tools:{ever:{rec:0,build:0,say:0,fast:0,indep:0},past:{rec:0,build:0,say:0,fast:0,indep:0},dur:{rec:0,build:0,say:0,fast:0,indep:0},v3:{rec:0,fast:0}},deck:{},scene:{first:null,last:null,ft:0,lt:0},mission:{done:0,fb:null,t:0},read:{},err:{},rate:1});
function lsGet(k){try{const v=localStorage.getItem(k);return v==null?null:JSON.parse(v)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function fix(o){const b=blank();if(!o||typeof o!=='object'||Array.isArray(o))return b;for(const k in b){if(o[k]===undefined||o[k]===null&&b[k]!==null)o[k]=b[k]}
 o.tools=o.tools&&typeof o.tools==='object'?o.tools:{};for(const t in b.tools)o.tools[t]=Object.assign({},b.tools[t],o.tools[t]||{});
 o.scene=Object.assign({},b.scene,o.scene||{});o.mission=Object.assign({},b.mission,o.mission||{});
 if(!Array.isArray(o.days))o.days=[];if(!Array.isArray(o.recent))o.recent=[];
 ['deck','read','err'].forEach(k=>{if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});
 ['spoken','answers','correct','u'].forEach(k=>{o[k]=+o[k]||0});return o}
function migrate(o){if(!o||typeof o!=='object'||Array.isArray(o))return blank();
 /* v1 is the first schema. The next change adds a step here, for example: if((+o.v||1)<2){...;o.v=2} */
 o.v=SCHEMA;return fix(o)}
let P=migrate(lsGet(LK));
let MINE=(Array.isArray(lsGet(MK))?lsGet(MK):[]).filter(x=>x&&typeof x==='object'&&x.id);
const SET=Object.assign({model:'claude-sonnet-5-5'},lsGet(SK)||{});
function merge(a,b){a=fix(a);b=fix(b);const newer=a.u>=b.u?a:b,o=newer===a?b:a;const n=JSON.parse(JSON.stringify(newer));
 ['spoken','answers','correct'].forEach(k=>n[k]=Math.max(a[k]||0,b[k]||0));
 for(const t in n.tools)for(const k in n.tools[t])n.tools[t][k]=Math.max(((a.tools||{})[t]||{})[k]||0,((b.tools||{})[t]||{})[k]||0);
 n.days=[...new Set([...(a.days||[]),...(b.days||[])])].sort().slice(-200);
 for(const k in o.deck||{}){const x=o.deck[k],y=n.deck[k];if(!y||(x.u||0)>(y.u||0))n.deck[k]=x}
 ['read','err'].forEach(f=>{n[f]=n[f]||{};for(const k in o[f]||{})n[f][k]=Math.max(n[f][k]||0,o[f][k]||0)});
 if(o.scene.first&&(!n.scene.first||o.scene.ft<n.scene.ft)){n.scene.first=o.scene.first;n.scene.ft=o.scene.ft}
 if(o.scene.last&&(o.scene.lt||0)>(n.scene.lt||0)){n.scene.last=o.scene.last;n.scene.lt=o.scene.lt}
 n.mission.done=Math.max(a.mission.done||0,b.mission.done||0);
 if((o.mission.t||0)>(n.mission.t||0)){n.mission.fb=o.mission.fb;n.mission.t=o.mission.t}
 n.u=Math.max(a.u||0,b.u||0);n.v=SCHEMA;return n}
function save(){P.u=Date.now();if(!lsSet(LK,P))saveFailed()}
function saveMine(){if(!lsSet(MK,MINE))saveFailed()}
function saveSet(){lsSet(SK,SET)}
function saveFailed(){if(window.FQS&&window.FQS.failed)window.FQS.failed()}
/* Transfer code: the same JSON as the backup button of the version inside Claude, so progress moves both ways.
   Loading merges: nothing is lost, and every counter keeps the higher value. */
function transferCode(){return JSON.stringify({app:'fluent-quest',unit:'u3',v:SCHEMA,P,MINE})}
function loadTransfer(text){const o=parseJ(String(text||'').trim());if(!o||o.app!=='fluent-quest'||!o.P||typeof o.P!=='object')return false;
 P=merge(P,migrate(JSON.parse(JSON.stringify(o.P))));const have=new Set(MINE.map(x=>x.id));
 arr(o.MINE).forEach(x=>{if(x&&typeof x==='object'&&x.id&&!have.has(x.id))MINE.push(x)});MINE.sort((a,b)=>(b.ts||0)-(a.ts||0));saveMine();save();return true}
