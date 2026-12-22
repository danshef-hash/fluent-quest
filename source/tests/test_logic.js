/* Content and logic checks for Fluent Quest. No dependencies: node source/tests/test_logic.js
   Loads the content and the pure parts of the app (core, store, speech, ai, practice) in a sandbox with a fake browser. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const SRC = path.join(__dirname, "..", "src"), FIX = path.join(__dirname, "fixtures");
/* the same files and order as the build, without the two that drive the page (views, main) */
const FILES = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "build.py"), "utf8").match(/JS_ORDER = (\[[^\]]*\])/)[1]).filter(f => !["main.js"].includes(f));

/* tts: a phone that can read aloud, so the listening questions join */
function sandbox(stored, tts) {
  const ls = Object.assign({}, stored || {});
  const localStorage = {
    getItem: k => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; },
    key: i => Object.keys(ls)[i] || null, get length() { return Object.keys(ls).length; }
  };
  const win = { localStorage, addEventListener() { }, FQS: null, location: { hash: "" } };
  if (tts) win.speechSynthesis = { getVoices: () => [], addEventListener() { }, cancel() { }, speak() { } };
  const el = () => ({ setAttribute() { }, addEventListener() { }, remove() { }, set innerHTML(v) { }, className: "" });
  const ctx = { window: win, localStorage, speechSynthesis: win.speechSynthesis, SpeechSynthesisUtterance: function () { }, document: { querySelector: () => null, querySelectorAll: () => [], createElement: el, body: { classList: { toggle() { } }, appendChild() { } } },
    navigator: { onLine: true }, addEventListener() { }, setTimeout, clearTimeout, console, Math, Date, JSON, Promise };
  win.window = win; ctx.globalThis = ctx;
  vm.createContext(ctx);
  const code = '"use strict";const APP_VERSION="test";\n' + FILES.map(f => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n") +
    "\nglobalThis.__t={canon,same,bd,fmt,formulaHTML,paraHTML,exRuns,distract,v3opts,merge,migrate,blank,fix,deckUpdate,build,pool,mk,transferCode,loadTransfer," +
    "getP:()=>P,setP:x=>{P=x},getMine:()=>MINE,dueKeys,stars,dayNum,today,INT,words,lcs,parseJ,rec," +
    "pickQuests,QUESTS,applyFreeze,streak,levelOf,addXP,achCheck,rollDay,gameAnswer,dayStr,ACH," +
    "SET,KEYD,bkDue,curUnit,activeTools,weakTools,sceneOf,missionOf,mcqKey,unitOf,UNITS,MIS,LEGACY,tripOf,tripItems,tripFree,flowItems,boostItems,boostTool,shaky,weekNow,rtOf,trolley,TCOL,THAT,TGLA,TNEK,PRICE,GOODS,shelf,owned,shopTap,chestGift,addTix,bridgeItems,stampHTML,posts,getPOST:()=>POST,wrapUp,getFIN:()=>FIN,vEnd:()=>vEnd(),hostHTML,questsHTML,PSHELF,nextTalk,vPractice:()=>vPractice(),celebrate,takeCel:()=>CEL.splice(0),TIXO," +
    "genMk,genSpec,genEach,genCount,genKeys,genDraw,genTool,genVerbs,genNote,genSel,genPrune,dropGone,genLinks,genChain,genTask,genChainRound,genFirst,getGENCH:()=>GENCH,getS:()=>S,setS:x=>{S=x},genLatHTML:()=>genLatHTML(),GEN,GENKIND,GENIDS,GENF,vGen:()=>vGen(),conj,transTask,transKeys,ESTR,ESTR_ORDER,ESUBJ,EVERB,TOOL_ENG,poolX,mkX,mcqX,fluency,toolTime,TLRX,TL,XMODE,wagonsOf,wagOf,wagEx,lessonKeys,lessonItems,legQ,ckRun,ckHTML,ckUses,CKUSE,ckInfl,ckKnown,ckNear,ckDist,ckLexOf:()=>{ckLex();return CKLEX},gpsRead,gpsEn,gpsCars,heVerbOf,heSks,heInfSk,heIdx,GPSOK,GPSX,gpsK,fxKeys,fxWarm,ckHTML,ckMarkS,ckEnd,TCK,ckKind,ckLog,ckTop,ckTone,ckRead,ckApply,ckDrillItems,ckOk,ckHint,unitOpen,unitOn,openOf,lessonOpen,toolOpen,routeLock,frontier,CKK,CKX,CKSAMPLES,TU,flLv,flWatch,flBump,flScore,flAll,coachSteps,coachTargets,coachItems,coachDay,FLN,XRSAMPLES,GPSNAME,xrSplit,xrKinds,xrBreak,xrSpot,xrDrill,xrRead,xrPieces,XRRULES,xrWords,chatJudge,chatEcho,chatPast,chatName,chatReact,chatAcc,chatQs,chatFirst,chatLead,CHWHY,getCH:()=>CH,chatBegin,v3opts,sayRight,rightWays,same,arr,words,wOrders,heSame,sameSound,pqSide,pqKey,TNO,fbHTML,dxFind,dxPhrase,tipParts,vsHTML,whyNot,rest1,LES,STEPT,READ,chainOf,chainKeys,poolL,uIdx,memPass,memInfo,memDue,MEMI,warmItems,talkItems,nodesOf,curIdx,nextUp,warmWait,goalNow,QT,gateItems,enW,DX,mcqQ,variants,gapKeys,bestKeys,matchPool,short1,oldKeys,cover,sentOf,finishGuided,guidedAnswer,resumable,keepSession,planOf,learnedTools,passed,lesDone,getS:()=>S,setS:x=>{S=x},easyEx,drawOf:it=>STEPH[it.type]?STEPH[it.type](it):'',fbHTML,TM};";
  vm.runInContext(code, ctx, { filename: "bundle.js" });
  return { t: ctx.__t, ls, win };
}

let passed = 0, failed = 0;
function test(name, fn) { try { fn(); passed++; } catch (e) { failed++; console.error("FAIL " + name + "\n  " + (e && e.message)); } }

const { t, win } = sandbox(), TV = sandbox(null, true).t;
const UNITS = t.UNITS, V3 = win.V3, MIS = t.MIS;
const TOOLS = UNITS.reduce((a, u) => a.concat(u.tools), []);
const toolIds = TOOLS.map(x => x.id);
const firstModel = m => m.split(" / ")[0];

/* ---------- content ---------- */
test("the glossary: no term hides another, every term is in a group, and every entry explains with an example", () => {
  const parts = [win.GLOSS_W1, win.GLOSS, win.GLOSS_MORE], seen = {};
  parts.forEach((g, n) => Object.keys(g).forEach(k => { assert.ok(!(k in seen), "glossary key " + k + " appears twice (" + seen[k] + ", " + n + ")"); seen[k] = n; }));
  const grouped = new Set();
  win.GLOSS_GROUPS.forEach(([g, keys]) => keys.forEach(k => { assert.ok(k in seen, "group " + g + ": no term " + k); assert.ok(!grouped.has(k), "term " + k + " in two groups"); grouped.add(k); }));
  Object.keys(seen).forEach(k => assert.ok(grouped.has(k), "term " + k + " is in no group"));
  parts.forEach(g => Object.keys(g).forEach(k => {
    const [title, d] = g[k];
    const app = win.GLOSS_GROUPS[0][1].includes(k);
    assert.ok(title && d.length > 60 && (app || /[A-Za-z]/.test(d)), "term " + k + ": too short or no English example");
    assert.ok(!/"/.test(title + d), "term " + k + ": ASCII quote");
  }));
  assert.ok(Object.keys(seen).length >= 50, "terms: " + Object.keys(seen).length);
});
test("units: unique ids, each with a world, an order, a story, goals, a coach brief and a mission that exists", () => {
  assert.strictEqual(new Set(UNITS.map(u => u.id)).size, UNITS.length);
  assert.strictEqual(new Set(toolIds).size, toolIds.length, "tool ids must be unique across units");
  assert.ok(UNITS.length >= 4);
  for (const u of UNITS) {
    assert.ok(u.world >= 0 && u.order >= 1 && u.title && u.story && u.goals.length >= 3 && u.coach && u.ctx, u.id + ": a unit field is missing");
    assert.ok(MIS[u.mission], u.id + ": unknown mission " + u.mission);
  }
  assert.strictEqual(UNITS.filter(u => u.legacy).length, 1, "exactly one unit keeps the original card keys");
});
test("every tool is complete and has at least 30 varied examples", () => {
  for (const u of UNITS) for (const tool of u.tools) {
    assert.ok(tool.examples.length >= 30, tool.id + " has " + tool.examples.length + " examples");
    const seen = new Set();
    for (const e of tool.examples) {
      assert.ok(e.e && e.h && e.c, tool.id + ": example missing a field: " + JSON.stringify(e));
      assert.ok(u.ctx[e.c], tool.id + ": unknown context " + e.c);
      assert.ok(!seen.has(e.e), tool.id + ": duplicate example " + e.e); seen.add(e.e);
      for (const a of e.a || []) assert.ok(a !== e.e, "alternative repeats the example: " + a);
      assert.ok(!/"/.test(e.h), tool.id + ": ASCII double quote in Hebrew: " + e.h);
    }
    assert.ok(new Set(tool.examples.map(e => e.c)).size >= 6, tool.id + ": fewer than 6 contexts");
    assert.ok(tool.chunks.length >= 6 && tool.sections.length >= 6 && tool.bridges.length >= 5 && tool.pairs.length >= 4, tool.id + ": a lesson part is too short");
    assert.ok(Array.isArray(tool.hint) && tool.hint.length >= 2, tool.id + ": needs hints for choosing the structure");
    assert.ok(Array.isArray(tool.train) && tool.train.length >= 2, tool.id + ": needs a train");
    for (const s of tool.sections) assert.ok(s.h && s.p.length, tool.id + ": empty section");
  }
});
test("every trap, gap-fill and meaning item has 3 different options, a tool of its own unit and a detailed explanation", () => {
  for (const u of UNITS) {
    const own = u.tools.map(x => x.id);
    for (const [list, name] of [[u.traps, "trap"], [u.choose, "choose"], [u.meaning, "meaning"]]) {
      list.forEach((x, i) => {
        assert.ok(own.includes(x.t), u.id + " " + name + " " + i + ": tool " + x.t + " is not in this unit");
        assert.strictEqual(new Set(x.o).size, 3, u.id + " " + name + " " + i + ": options are not 3 different ones");
        assert.ok(x.y && x.y.length > 90, u.id + " " + name + " " + i + ": explanation too short (" + (x.y || "").length + ")");
      });
    }
    u.choose.forEach((x, i) => assert.strictEqual(x.s.split("___").length, 2, u.id + " choose " + i + ": needs exactly one blank"));
    u.traps.forEach((x, i) => assert.ok(x.y.length > 120, u.id + " trap " + i + ": the explanation must be detailed"));
    for (const tl of u.tools) {
      assert.ok(u.traps.filter(x => x.t === tl.id).length >= 5, tl.id + ": fewer than 5 traps");
      assert.ok(u.choose.filter(x => x.t === tl.id).length >= 6, tl.id + ": fewer than 6 gap-fills");
      assert.ok(u.meaning.filter(x => x.t === tl.id).length >= 3, tl.id + ": fewer than 3 meaning items");
    }
    assert.ok(u.choose.length + u.meaning.length >= 20, u.id + ": a speed round needs 20 items");
  }
});
test("verbs: unique, in a known family, and every drill has 3 different options including the right one", () => {
  const fam = new Set(V3.families.map(f => f.id)), seen = new Set();
  for (const v of V3.verbs) {
    assert.ok(!seen.has(v.b), "duplicate verb " + v.b); seen.add(v.b);
    assert.ok(fam.has(v.f), v.b + ": unknown family");
    const o = t.v3opts(v);
    assert.strictEqual(new Set(o).size, 3, v.b + ": options " + o);
    assert.ok(o.includes(v.pp), v.b + ": options miss the right form");
  }
});
test("every unit has an opening scene of 6 questions with hints and model answers", () => {
  for (const u of UNITS) {
    assert.ok(u.scene && u.scene.who && u.scene.intro && u.scene.after, u.id + ": scene fields");
    assert.strictEqual(u.scene.q.length, 6, u.id);
    for (const q of u.scene.q) assert.ok(q.e && q.h && q.m, u.id + ": scene question");
  }
});
test("missions: a fixed route for every turn, known tools, and every world boss on the map points to a mission", () => {
  for (const id of Object.keys(MIS)) {
    const M = MIS[id];
    assert.ok(M.title && M.intro && M.offline && M.instr && M.open && M.close && M.task && M.focus && M.label, id + ": a field is missing");
    assert.ok(M.q.length >= M.turns, id + ": the fixed route is shorter than the mission");
    for (const q of M.q) assert.ok(q.e && q.h && q.m, id + ": route question");
    for (const tl of M.tools) assert.ok(toolIds.includes(tl), id + ": unknown tool " + tl);
  }
  for (const W of win.WORLDS) if (W.m) assert.ok(MIS[W.m] && MIS[W.m].world === W.n, "world " + W.n + ": boss mission");
});

/* ---------- language logic ---------- */
test("answer matching accepts contractions and digits, and rejects wrong grammar", () => {
  const yes = [["I've been working here for three years.", "I have been working here for 3 years"], ["She's been sick since Sunday.", "she has been sick since sunday"],
    ["It's been raining all day.", "It has been raining all day"], ["I haven't seen her for ages.", "I have not seen her for ages."], ["Have you ever been to Japan?", "have you ever been to japan"],
    ["She doesn't work on Fridays.", "she does not work on fridays"], ["She isn't at work today.", "She's not at work today"], ["I'm not sure.", "I am not sure"], ["Where's the bathroom?", "Where is the bathroom"]];
  const no = [["I've been working here for three years.", "I work here three years"], ["I went to London in 2019.", "I've been to London in 2019"],
    ["I've known him for ten years.", "I've been knowing him for ten years"], ["She doesn't work on Fridays.", "She doesn't works on Fridays"],
    ["Do you speak English?", "You speak English?"], ["Where do you live?", "Where you live?"], ["I live near Tel Aviv.", "I am live near Tel Aviv"], ["She works from home.", "She work from home"]];
  for (const [a, b] of yes) assert.ok(t.same(a, b), "should match: " + b);
  for (const [a, b] of no) assert.ok(!t.same(a, b), "should not match: " + b);
});
test("every speakable example matches itself and its alternatives are different sentences", () => {
  for (const tool of TOOLS) for (const e of tool.examples) {
    assert.ok(t.same(e.e, e.e), e.e);
    for (const a of e.a || []) assert.ok(!t.same(e.e, a), "alternative is the same sentence: " + a);
  }
});
test("every example, scene answer and mission answer gets a part-by-part breakdown", () => {
  for (const tool of TOOLS) for (const e of tool.examples) assert.ok(t.bd(e.e).length > 0, "no breakdown: " + e.e);
  for (const u of UNITS) for (const q of u.scene.q) assert.ok(t.bd(firstModel(q.m)).length > 0, "no breakdown: " + q.m);
  for (const id of Object.keys(MIS)) for (const q of MIS[id].q) assert.ok(t.bd(firstModel(q.m)).length > 0, "no breakdown: " + q.m);
});
test("explanations are clear: full-sentence notes, no padding, Hebrew formulas, and no wrong word order on screen", () => {
  const rep = {};
  for (const u of UNITS) {
    for (const tool of u.tools) {
      for (const b of tool.bridges) assert.ok(b.n.length >= 30, tool.id + ": a bridge note that has to be deciphered: " + b.n);
      for (const c of tool.chunks) if (c.n) assert.ok(c.n.length >= 32, tool.id + ": a phrase note that has to be deciphered: " + c.n);
      for (const x of tool.examples) if (x.n) assert.ok(x.n.length >= 35 || /^פועל חריג: [a-z]+ ← [a-z]+\.$/.test(x.n), tool.id + ": an example note that has to be deciphered: " + x.n);
      for (const p of tool.pairs) assert.ok(p.w.length >= 45, tool.id + ": a comparison without an explanation: " + p.w);
      for (const s of tool.sections) for (const x of s.p) if (x[0] !== "§" && !x.includes(" ← ")) {
        assert.ok(x.length >= 50 && (x.match(/[\u0590-\u05FF]/g) || []).length >= 18, tool.id + ": a paragraph with English and almost no Hebrew around it: " + x);
        assert.ok(!/מודאל|מושא|תואר (ה)?פועל|הווה מושלם|הפועל המוסר|לפני הנושא|V[23]/.test(x), tool.id + ": a grammar term instead of plain words: " + x);
      }
      for (const s of tool.sections) for (const x of s.p) if (x[0] === "§") assert.ok(!/subject|base verb|the rest|adjective/i.test(x), tool.id + ": an English grammar term in a formula: " + x);
    }
    for (const ty of ["traps", "choose", "meaning"]) for (const q of u[ty]) for (const s of q.y.split(/(?<=[.!?])\s+/)) if (s.length > 30) (rep[s] = rep[s] || []).push(u.id);
  }
  const pad = Object.entries(rep).filter(x => x[1].length > 3);
  assert.deepEqual(pad, [], "a sentence pasted into many explanations: " + JSON.stringify(pad));
  const f = t.formulaHTML("Where / What + be + מי + השאר?");
  assert.equal((f.match(/class="fp"/g) || []).length, 4, f);
  assert.equal((t.fmt("חריג: go ← went, have ← had.").match(/class="pr"/g) || []).length, 2, t.fmt("חריג: go ← went, have ← had."));
  assert.equal((t.formulaHTML("If + had + V3, would have + V3").match(/class="fp"/g) || []).length, 5);
  const ls = t.paraHTML("בעבר: I was tired (הייתי עייף). It was late (היה מאוחר). זהו.");
  assert.equal((ls.match(/<li>/g) || []).length, 2, ls);
  assert.ok(ls.startsWith("<p>בעבר:</p>") && ls.endsWith("<p>זהו.</p>"), ls);
  assert.ok(!t.paraHTML("אומרים tea (תה) ו־coffee (קפה) בלי a.").includes("<li>"), "words inside a sentence stay in it");
  for (const u of UNITS) for (const tool of u.tools) for (const s of tool.sections) for (const x of s.p) if (x[0] !== "§") {
    const bare = y => y.replace(/<[^>]+>/g, "").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/[^A-Za-z0-9\u05D0-\u05EA]/g, "");
    assert.equal(bare(t.paraHTML(x)), bare(x), tool.id + ": words were lost when the examples became a list");
  }
  const txt = x => t.fmt(x).replace(/<[^>]+>/g, "");
  for (const u of UNITS) for (const tool of u.tools) for (const s of tool.sections) for (const x of s.p) if (x.includes(" ← ")) {
    assert.equal(txt(x), x.replace(/&/g, "&amp;").replace(/'/g, "&#39;").replace(/"/g, "&quot;"), tool.id + ": the text changed on the way to the screen");
    assert.equal((t.fmt(x).match(/class="pr"/g) || []).length, x.split(" ← ").length - 1, tool.id + ": a pair that is not kept together: " + x);
  }
});
test("the breakdown names has, not is, before a past participle", () => {
  const b = t.bd("She's been sick since Sunday.");
  assert.ok(/has/.test(b[0][1]), JSON.stringify(b[0]));
  assert.ok(/is\./.test(t.bd("She's happy.")[0][1]));
});
test("the breakdown explains do, does, the -s and questions about the subject, and keeps have-only notes out of the present", () => {
  const txt = s => t.bd(s).map(x => x[0] + " " + x[1]).join(" | ");
  assert.ok(/does not/.test(txt("She doesn't work on Fridays.")) && /בלי s/.test(txt("She doesn't work on Fridays.")), txt("She doesn't work on Fridays."));
  assert.ok(/קפץ/.test(t.bd("Do you speak English?")[0][1]), txt("Do you speak English?"));
  assert.ok(/בלי do/.test(txt("Who lives here?")), txt("Who lives here?"));
  assert.ok(/עם s/.test(txt("She works from home.")), txt("She works from home."));
  assert.ok(/don't/.test(txt("I never eat breakfast.")) && !/have/.test(txt("I never eat breakfast.")), txt("I never eat breakfast."));
  assert.ok(!/have/.test(txt("It's cold today.")), txt("It's cold today."));
  assert.ok(!/have/.test(txt("It's my first time in New York.")), txt("It's my first time in New York."));
  assert.ok(/קרון/.test(txt("Yes, I do.")), txt("Yes, I do."));
  assert.ok(!/עבר/.test(txt("Does it hurt?")), txt("Does it hurt?"));
  assert.ok(/הרגל/.test(txt("He goes to the gym three times a week.")), txt("He goes to the gym three times a week."));
});
test("the extra tile is never already in the sentence, and every tile item gets one", () => {
  for (const tool of TOOLS) for (const e of tool.examples) {
    const w = t.words(e.e).map(x => x.toLowerCase());
    const ds = t.distract(tool.id, t.words(e.e));
    for (const d of ds) assert.ok(!w.includes(d.toLowerCase()), e.e + " / " + d);
    const n = w.length, tile = !e.x && n >= 3 && n <= 11 && !/[.?!]\s+\S/.test(e.e);
    if (tile) assert.ok(ds.length >= 1, tool.id + ": no extra tile for " + e.e);
  }
});
test("the extra tile is the typical mistake", () => {
  assert.ok(t.distract("ps", t.words("She works from home.")).includes("work"));
  assert.ok(t.distract("psn", t.words("She doesn't work on Fridays.")).includes("works"));
  assert.ok(t.distract("doq", t.words("Does she work with you?")).includes("works"));
  assert.ok(t.distract("whq", t.words("Who lives here?")).includes("does"));
  assert.ok(t.distract("be1", t.words("They are my parents.")).includes("is"));
});

/* ---------- progress, spaced review, sessions ---------- */
test("spaced review: a mistake comes back tomorrow, then the gap grows", () => {
  const P = t.blank(); t.setP(P); const now = t.dayNum(t.today());
  t.deckUpdate("trap:0", false); assert.strictEqual(P.deck["trap:0"].b, 0); assert.strictEqual(P.deck["trap:0"].d, now + 1);
  t.deckUpdate("trap:0", true); assert.strictEqual(P.deck["trap:0"].d, now + t.INT[1]);
  t.deckUpdate("trap:0", true); assert.strictEqual(P.deck["trap:0"].d, now + t.INT[2]);
  t.deckUpdate("choose:3", true); assert.ok(!P.deck["choose:3"], "a right answer alone does not add a card");
});
test("the exercise that sorted a sentence into a category is gone: no round, lesson, quest or review card brings it", () => {
  const P = t.blank(); t.setP(P);
  assert.strictEqual(t.mk("pick:0"), null); assert.strictEqual(t.pool("pick", null).length, 0); assert.ok(!t.XMODE.pick && !t.QUESTS.pick);
  for (const mode of ["mixed", "weak", "tiles"]) for (let i = 0; i < 6; i++) assert.ok(t.build(mode, null).every(it => it.type !== "pick"), mode);
  for (const u of t.UNITS) for (const tool of u.tools) for (let n = 0; n < 5; n++) assert.ok(t.lessonKeys(tool.id, n).every(k => !/^pick:/.test(k)), tool.id + " " + n);
  for (let d = 0; d < 60; d++) assert.ok(!t.pickQuests("2026-12-" + d).includes("pick"));
  assert.ok(!/איזה מבנה\?/.test(Object.keys(t.PSHELF).map(k => t.PSHELF[k][1]().join("")).join("")), "the practice screen still has the tile");
  /* its cards leave the review, and the others stay */
  P.deck["pick:3"] = { b: 0, d: 1, u: 1, w: 1 }; P.deck["pick:40"] = { b: 1, d: 1, u: 1, w: 2 }; P.deck["trap:3"] = { b: 0, d: 1, u: 1, w: 1 }; P.err.type_pick = 2; P.err.type_trap = 1;
  assert.strictEqual(t.dropGone(), 3); assert.strictEqual(Object.keys(P.deck).join(), "trap:3"); assert.strictEqual(JSON.stringify(P.err), '{"type_trap":1}'); assert.strictEqual(t.dropGone(), 0);
});
test("every practice mode builds a full session of valid items", () => {
  const P = t.blank(); t.setP(P);
  const want = { mixed: 15, v3: 15, shadow: 8, tiles: 8, wag: 8 };
  for (const mode of Object.keys(want)) {
    const items = t.build(mode, null);
    assert.strictEqual(items.length, want[mode], mode + " built " + items.length);
    for (const it of items) assert.ok(it && it.src && ["meaning", "choose", "trap", "tiles", "speak", "v3", "shadow", "time", "chunk", "dict", "trans", "real", "wag", "chain", "gap", "best", "hear", "htiles", "match"].includes(it.type), mode + ": " + (it && it.type));
  }
  for (const id of toolIds) {
    assert.strictEqual(t.build("indep", id).length, 5);
    for (const it of t.build("tool", id)) assert.ok(it.t === id || it.t === "v3", "tool session mixes in another tool");
  }
  assert.strictEqual(t.build("review", null).length, 0);
  P.deck["trap:2"] = { b: 0, d: t.dayNum(t.today()), u: 1, w: 1 };
  assert.strictEqual(t.build("review", null).length, 1);
});
test("how much a tool was practised: the hidden steps that choose what to practise", () => {
  const P = t.blank(); t.setP(P);
  P.tools.ever = { rec: 6, build: 6, say: 5, fast: 8, indep: 0 };
  assert.strictEqual(t.stars("ever"), 3);
  P.tools.ever.say = 6; P.tools.ever.indep = 1; assert.strictEqual(t.stars("ever"), 5);
});
test("merge keeps the higher counters and the newer review cards, and never loses the first scene", () => {
  const a = t.blank(), b = t.blank();
  a.u = 10; a.answers = 40; a.tools.dur.say = 4; a.deck.x = { b: 2, d: 5, u: 100 }; a.scene.first = ["old"]; a.scene.ft = 1;
  b.u = 20; b.answers = 30; b.tools.dur.say = 9; b.deck.x = { b: 0, d: 9, u: 50 }; b.deck.y = { b: 1, d: 3, u: 60 }; b.scene.first = ["new"]; b.scene.ft = 5;
  const m = t.merge(a, b);
  assert.strictEqual(m.answers, 40); assert.strictEqual(m.tools.dur.say, 9);
  assert.strictEqual(m.deck.x.u, 100); assert.ok(m.deck.y);
  assert.deepStrictEqual(Array.from(m.scene.first), ["old"]);
});
test("migrate turns anything into a valid progress object and keeps saved data", () => {
  for (const bad of [null, undefined, 5, "x", [], { tools: 3, deck: [] }]) {
    const p = t.migrate(bad);
    assert.ok(p.tools.ever && typeof p.deck === "object" && Array.isArray(p.days), "bad input " + JSON.stringify(bad));
  }
  for (const f of fs.readdirSync(FIX).filter(n => /^progress_.*\.json$/.test(n))) {
    const raw = JSON.parse(fs.readFileSync(path.join(FIX, f), "utf8"));
    const p = t.migrate(JSON.parse(JSON.stringify(raw)));
    assert.strictEqual(p.answers, raw.answers, f + ": answers lost");
    assert.strictEqual(Object.keys(p.deck).length, Object.keys(raw.deck).length, f + ": review cards lost");
    for (const id of Object.keys(raw.tools)) for (const k of Object.keys(raw.tools[id])) assert.strictEqual(p.tools[id][k], raw.tools[id][k], f + ": " + id + "." + k);
  }
});
test("progress saved by every earlier version loads with nothing lost", () => {
  for (const f of fs.readdirSync(FIX).filter(n => /^progress_.*\.json$/.test(n))) {
    const raw = fs.readFileSync(path.join(FIX, f), "utf8");
    const s = sandbox({ "fq:progress": raw });
    const P = s.t.getP(), o = JSON.parse(raw);
    assert.strictEqual(P.answers, o.answers); assert.strictEqual(P.spoken, o.spoken);
    assert.deepStrictEqual(Object.keys(P.deck).sort(), Object.keys(o.deck).sort());
  }
});
test("transfer code from the version inside Claude loads and merges", () => {
  const s = sandbox();
  const code = fs.readFileSync(path.join(FIX, "transfer_claude.json"), "utf8");
  assert.ok(s.t.loadTransfer(code));
  const P = s.t.getP(), o = JSON.parse(code);
  assert.strictEqual(P.answers, o.P.answers); assert.ok(s.t.getMine().length === o.MINE.length);
  assert.ok(s.t.loadTransfer(s.t.transferCode()), "own code loads back");
  assert.strictEqual(s.t.getMine().length, o.MINE.length, "loading twice does not duplicate sentences");
  assert.ok(!s.t.loadTransfer("not a code") && !s.t.loadTransfer('{"app":"other"}'));
  assert.ok(!/apikey|sk-ant/i.test(s.t.transferCode()), "the transfer code never carries the API key");
});

/* ---------- phase 3: map, game ---------- */
test("the map has 7 worlds, every unit names its structure, and every built unit sits in its own world", () => {
  const W = win.WORLDS;
  assert.strictEqual(W.length, 7);
  W.forEach((w, i) => { assert.strictEqual(w.n, i); assert.ok(w.units.length >= (w.n === 0 ? 2 : 3) && w.boss && w.can && w.story); w.units.forEach(u => assert.ok(u.t && u.e)); });
  const onMap = {};
  W.forEach(w => w.units.forEach(u => { if (u.u) onMap[u.u] = w.n; }));
  for (const u of UNITS) assert.strictEqual(onMap[u.id], u.world, u.id + " is not on the map in world " + u.world);
  for (const id of Object.keys(onMap)) assert.ok(UNITS.some(u => u.id === id), "the map links to a unit that does not exist: " + id);
});
test("progress from version 1 gets XP for everything already done, and nothing is lost", () => {
  const raw = JSON.parse(fs.readFileSync(path.join(FIX, "progress_v1.json"), "utf8"));
  const p = t.migrate(JSON.parse(JSON.stringify(raw)));
  assert.strictEqual(p.v, 2);
  assert.ok(p.xp >= raw.correct * 10 + raw.spoken * 5 + 100, "xp " + p.xp);
  assert.strictEqual(p.answers, raw.answers);
  assert.ok(p._mig, "marked for the welcome message");
  const again = t.migrate(JSON.parse(JSON.stringify(p)));
  assert.strictEqual(again.xp, p.xp, "migrating twice changes nothing");
});
test("levels: 100 XP for level 2, 300 for level 3, 600 for level 4", () => {
  assert.strictEqual(t.levelOf(0), 1); assert.strictEqual(t.levelOf(99), 1); assert.strictEqual(t.levelOf(100), 2);
  assert.strictEqual(t.levelOf(299), 2); assert.strictEqual(t.levelOf(300), 3); assert.strictEqual(t.levelOf(600), 4);
});
test("daily quests: three different known quests, the same all day", () => {
  t.setP(t.blank());
  for (const d of ["2026-12-14", "2026-12-15", "2027-01-01"]) {
    const a = t.pickQuests(d), b = t.pickQuests(d);
    assert.deepStrictEqual(Array.from(a), Array.from(b));
    assert.strictEqual(new Set(a).size, 3);
    a.forEach(q => assert.ok(t.QUESTS[q], q));
  }
});
test("a right answer adds XP and counts toward today's quests", () => {
  const P = t.blank(); t.setP(P); t.rollDay();
  t.gameAnswer({ type: "trap", t: "ever", key: "trap:0" }, true, {});
  assert.strictEqual(P.daily.correct, 1); assert.strictEqual(P.daily.types.trap, 1); assert.ok(P.xp >= 10);
  t.gameAnswer({ type: "trap", t: "ever", key: "trap:1" }, false, {});
  assert.strictEqual(P.daily.correct, 1);
});
test("a freeze covers one missed day and keeps the streak", () => {
  const P = t.blank(); t.setP(P); const n = t.dayNum(t.today());
  P.days = [t.dayStr(n - 3), t.dayStr(n - 2)]; P.freeze = 1; P.fzd = "";
  t.applyFreeze();
  assert.strictEqual(P.freeze, 0); assert.ok(P.frozen.includes(t.dayStr(n - 1)));
  assert.strictEqual(t.streak(), 3);
  const Q = t.blank(); t.setP(Q); Q.days = [t.dayStr(n - 4)]; Q.freeze = 1; Q.fzd = "";
  t.applyFreeze(); assert.strictEqual(Q.freeze, 1, "a gap longer than the freezes is not covered");
});
test("achievements are awarded once, from real progress", () => {
  const P = t.blank(); t.setP(P); P.scene.first = ["x"]; P.spoken = 12;
  t.achCheck(true);
  assert.ok(P.ach.scene && P.ach.v10 && !P.ach.v100);
  const first = P.ach.scene; t.achCheck(true); assert.strictEqual(P.ach.scene, first);
  assert.strictEqual(new Set(t.ACH.map(a => a.id)).size, t.ACH.length);
});

/* ---------- phase 4: units ---------- */
test("the home unit: the first built unit of the placement world, or the one opened last", () => {
  const P = t.blank(); t.setP(P);
  assert.strictEqual(t.curUnit().id, UNITS[0].id, "no placement: the very first unit, in World 0");
  P.place = { world: 1 }; assert.strictEqual(t.curUnit().id, "u1a");
  P.place = { world: 0 }; assert.strictEqual(t.curUnit().id, UNITS.find(u => u.world >= 0).id, "world 0: its first built unit");
  P.place = { world: 2 }; assert.strictEqual(t.curUnit().world, 2);
  P.place = { world: 6 }; assert.strictEqual(t.curUnit().id, UNITS.find(u => u.world === 6).id, "world 6: its first unit");
  P.place = { world: 7 }; assert.strictEqual(t.curUnit().id, UNITS[UNITS.length - 1].id, "past the last built unit: the last one");
  P.cu = "u1c"; assert.strictEqual(t.curUnit().id, "u1c");
  P.cu = "nope"; assert.strictEqual(t.curUnit().id, UNITS[UNITS.length - 1].id, "an unknown unit id falls back");
});
test("what is ahead is locked: a unit after its unit test, a station when you get to it, and what was done stays open", () => {
  const P = t.blank(); t.setP(P); const U = id => UNITS.find(u => u.id === id);
  assert.ok(t.unitOpen(UNITS[0]) && !t.unitOpen(UNITS[1]) && !t.unitOpen(U("u3")), "a new learner: only the first unit");
  P.cu = "u3"; assert.strictEqual(t.curUnit().id, UNITS[0].id, "a locked unit is not the home unit");
  assert.strictEqual(t.routeLock("unit-u3").id, "u3"); assert.strictEqual(t.routeLock("unit-" + UNITS[0].id), null); assert.strictEqual(t.routeLock("tool-ps"), null);
  const f = UNITS[0].tools[0].id, g = UNITS[0].tools[1].id;
  assert.ok(t.lessonOpen(f, 0) && !t.lessonOpen(f, 1) && !t.lessonOpen(f, 3), "the first tool: lesson 1 only");
  assert.ok(t.lessonOpen(f, 4), "the test of a tool you got to is open, to skip with it");
  assert.ok(!t.lessonOpen(g, 0) && !t.lessonOpen(g, 4) && !t.toolOpen(g), "the next tool is locked, its test too");
  const N = t.nodesOf(UNITS[0]), O = t.openOf(UNITS[0], N);
  assert.ok(O[N.findIndex(x => x.k === "gate")], "the unit test is open, to skip with it");
  assert.strictEqual(O.filter(Boolean).length, 3, "the first lesson, the test of its tool and the unit test: " + O);
  /* the unit test opens the next unit */
  P.nd["g:" + UNITS[0].id] = 1; assert.ok(!t.unitOpen(U("u1a")), "World 0 closes with its boss mission");
  t.missionOf(UNITS[0].mission).done = 1; assert.ok(t.unitOpen(U("u1a")) && !t.unitOpen(U("u1b")));
  assert.ok(t.openOf(UNITS[0], t.nodesOf(UNITS[0])).every(Boolean), "a passed unit is all open");
  /* what was done stays open: a lesson in a later unit opens that unit, up to its next station */
  P.les.ps = { d: 1, t: 1 }; assert.ok(t.unitOpen(U("u1b")) && t.lessonOpen("ps", 0) && t.lessonOpen("ps", 1) && !t.lessonOpen("ps", 2));
  P.cu = "u1b"; assert.strictEqual(t.curUnit().id, "u1b");
  /* the placement test opens every unit before the first one of its world */
  const Q = t.blank(); t.setP(Q); Q.place = { world: 2 }; const k = UNITS.findIndex(u => u.world >= 2);
  assert.ok(UNITS.slice(0, k + 1).every(t.unitOpen) && !t.unitOpen(UNITS[k + 1]));
  /* a world is passed with its boss mission */
  const R = t.blank(); t.setP(R); R.nd["g:u1f"] = 1; assert.ok(!t.unitOpen(U("u2a")), "the unit test of the last unit, without the boss mission");
  t.missionOf("w1").done = 1; assert.ok(t.unitOpen(U("u2a")));
  /* a unit passed moves the home screen on, past units that are passed already; the end of a world waits for its boss */
  const H = t.blank(); t.setP(H); H.cu = "u1a"; H.nd["g:u1a"] = 1; H.nd["g:u1b"] = 1;
  assert.strictEqual(t.unitOn(U("u1a")).id, "u1g"); assert.strictEqual(H.cu, "u1g");
  H.cu = "u1f"; H.nd["g:u1f"] = 1; assert.strictEqual(t.unitOn(U("u1f")), null); assert.strictEqual(H.cu, "u1f", "the boss mission is left");
  t.missionOf("w1").done = 1; assert.strictEqual(t.unitOn(U("u1f")).id, "u2a");
  /* reading the explanation of a tool ahead does not bring it into practice */
  const S2 = t.blank(); t.setP(S2); S2.read.pst = 1;
  for (let i = 0; i < 4; i++) for (const it of t.build("mixed", null)) assert.notStrictEqual(it.t, "pst");
});
test("weak-spot practice: the tools with the most mistakes relative to the right answers, then the ones with the fewest stars", () => {
  const P = t.blank(); t.setP(P); P.cu = "u1c"; P.nd["g:u1g"] = 1; /* the unit before it is passed, so u1c is open */
  let w = t.weakTools();
  assert.strictEqual(w.src, "stars", "no data: the tools with the fewest stars");
  assert.deepStrictEqual(Array.from(w.ids).sort(), ["doq", "whq"], "the current unit's tools");
  P.err = { doq: 6, ps: 2, type_choose: 9 }; P.tools.ps.rec = 40; P.tools.doq.rec = 3;
  w = t.weakTools();
  assert.deepStrictEqual(Array.from(w.ids).slice(0, 2), ["doq", "ps"], "6 mistakes of 9 before 2 of 42");
  assert.strictEqual(w.src, "err");
  P.err.pst = 9; assert.ok(!t.weakTools().ids.includes("pst"), "a world not reached yet stays out");
  const WS = new Set(w.ids);
  for (let k = 0; k < 4; k++) {
    const items = t.build("weak", null);
    assert.ok(items.length >= 10 && items.length <= 12, "size " + items.length);
    for (const it of items) assert.ok(WS.has(it.t) || it.type === "trans", "weak drew " + it.t + " " + it.key);
  }
  const dk = t.pool("choose", "doq")[0]; assert.ok(dk);
  P.deck[dk] = { b: 0, d: 0, u: 1, w: 1 };
  assert.ok(t.build("weak", null).some(it => it.key === dk), "its mistakes from the review come back");
});
test("practice: a new learner practices only the current unit; a started unit joins with a smaller weight", () => {
  const P = t.blank(); t.setP(P);
  let w = t.activeTools();
  const cur = Array.from(t.curUnit().tools, x => x.id).sort();
  assert.deepStrictEqual(Object.keys(w).sort(), cur);
  for (let k = 0; k < 5; k++) for (const it of t.build("mixed", null)) assert.ok(cur.concat("real").includes(it.t), "mixed drew " + it.t);
  P.tools.ever.rec = 3; P.cu = "u1b"; P.nd["g:u1a"] = 1;
  w = t.activeTools();
  assert.ok(w.ps > w.ever && w.psn > w.dur && w.dur >= 1, JSON.stringify(w));
  assert.ok(!w.be1, "an unstarted unit stays out");
});
test("card keys: unit 3 keeps type:index, later units use type:unit:index, and both load", () => {
  assert.strictEqual(t.mcqKey("trap", "u3", 2), "trap:2");
  assert.strictEqual(t.mcqKey("trap", "u1b", 3), "trap:u1b:3");
  assert.strictEqual(t.mk("trap:2").src, win.TRAPS[2]);
  const u1b = UNITS.find(u => u.id === "u1b");
  assert.strictEqual(t.mk("trap:u1b:3").src, u1b.traps[3]);
  assert.strictEqual(t.mk("choose:u1c:0").t, UNITS.find(u => u.id === "u1c").choose[0].t);
  assert.strictEqual(t.mk("trap:u1b:999"), null);
  const P = t.blank(); t.setP(P); const now = t.dayNum(t.today());
  P.deck["trap:u1b:3"] = { b: 0, d: now, u: 1, w: 1 }; P.deck["meaning:4"] = { b: 0, d: now, u: 1, w: 1 }; P.deck["speak:doq:2"] = { b: 0, d: now, u: 1, w: 1 };
  assert.strictEqual(t.build("review", null).length, 3);
});
test("scenes and missions: unit 3 keeps the original fields, other units get their own, and merge keeps both", () => {
  const P = t.blank(); t.setP(P);
  assert.strictEqual(t.sceneOf("u3"), P.scene); assert.strictEqual(t.missionOf("u3"), P.mission);
  t.sceneOf("u1a").first = ["a"]; t.sceneOf("u1a").ft = 5; t.missionOf("w1").done = 1; t.missionOf("w1").t = 9;
  assert.deepStrictEqual(Array.from(P.scenes.u1a.first), ["a"]); assert.strictEqual(P.missions.w1.done, 1);
  const a = t.blank(), b = t.blank(); a.u = 1; b.u = 2;
  a.scenes.u1a = { first: ["old"], ft: 1, last: null, lt: 0 }; b.scenes.u1a = { first: ["new"], ft: 4, last: ["later"], lt: 8 };
  a.missions.w1 = { done: 3, fb: { x: 1 }, t: 50 }; b.missions.w1 = { done: 1, fb: { x: 2 }, t: 20 }; b.scenes.u1c = { first: ["c"], ft: 2, last: null, lt: 0 };
  const m = t.merge(a, b);
  assert.deepStrictEqual(Array.from(m.scenes.u1a.first), ["old"]); assert.deepStrictEqual(Array.from(m.scenes.u1a.last), ["later"]);
  assert.strictEqual(m.missions.w1.done, 3); assert.strictEqual(m.missions.w1.fb.x, 1); assert.ok(m.scenes.u1c.first);
});
test("progress from phase 3 (schema 2) loads with every unit-3 counter, card and scene, and gains the new units", () => {
  const raw = JSON.parse(fs.readFileSync(path.join(FIX, "progress_v2.json"), "utf8"));
  const s = sandbox({ "fq:progress": JSON.stringify(raw) });
  const P = s.t.getP();
  assert.strictEqual(P.xp, raw.xp); assert.strictEqual(P.place.world, raw.place.world);
  assert.deepStrictEqual(Object.keys(P.deck).sort(), Object.keys(raw.deck).sort());
  assert.deepStrictEqual(Array.from(P.scene.first), raw.scene.first);
  for (const id of ["be1", "beq", "ps", "psn", "doq", "whq"]) assert.ok(P.tools[id] && P.tools[id].rec === 0, id);
  assert.strictEqual(s.t.curUnit().id, "u1a", "placement world 1 opens World 1");
  for (const k of Object.keys(P.deck)) if (!/^mine:/.test(k)) assert.ok(s.t.mk(k), "an old card no longer loads: " + k);
});

/* ---------- the lab ---------- */
test("lab content: what he meant, 60 seconds, ladder, sounds, listening and fast speech are complete", () => {
  win.REAL.forEach((x, i) => { assert.ok(x.lv >= 1 && x.lv <= 6 && x.e && x.c, "real " + i); assert.strictEqual(new Set(x.o).size, 3, "real " + i); assert.ok(x.y.length > 60, "real " + i + ": explanation"); });
  assert.ok(win.REAL.length >= 30);
  for (let w = 0; w <= 6; w++) assert.ok(win.SIXTY.filter(x => x.w === w).length >= 3, "60 seconds: world " + w);
  win.SIXTY.forEach((x, i) => assert.ok(x.e && x.h && x.tip, "sixty " + i));
  assert.strictEqual(win.LADDER.length, 12); assert.strictEqual(new Set(win.LADDER.map(r => r.id)).size, 12);
  win.LADDER.forEach(r => assert.ok(r.t && r.d && r.why && r.tip && r.prep.length >= 2 && win.LADDER_STAGES[r.s], "ladder " + r.id));
  assert.ok(win.SOUNDS.length >= 12);
  win.SOUNDS.forEach(x => { assert.ok(x.d.length && x.tip && x.say.length >= 4 && x.tw, "sound " + x.id); assert.ok((x.pairs && x.pairs.length >= 4) || (x.groups && Object.keys(x.groups).length === 3), "sound " + x.id + ": pairs or groups"); (x.pairs || []).forEach(p => assert.ok(p.length === 2 && p[0] !== p[1], "sound " + x.id + ": pair")); });
  assert.ok(win.LISTEN.length >= 24);
  win.LISTEN.forEach((x, i) => { assert.ok(x.lines.length >= 1 && x.q && x.y.length > 40, "listen " + i); assert.strictEqual(new Set(x.o).size, 3, "listen " + i); x.lines.forEach(l => assert.ok(l.e && l.h && (l.w === "A" || l.w === "B"), "listen " + i + ": line")); });
  for (let lv = 1; lv <= 6; lv++) assert.ok(win.LISTEN.filter(x => x.lv === lv).length >= 4, "listening level " + lv);
  assert.ok(win.FAST.length >= 15); win.FAST.forEach((x, i) => assert.ok(x.r && x.e && x.f && x.h && x.n, "fast " + i));
});
test("the verb engine builds the right sentence for every structure, form and subject", () => {
  const c = (st, f, si, vi) => t.conj(st, f, si, vi).text;
  const ex = [["ps", "+", 2, 0, "He works from home every day."], ["ps", "-", 3, 1, "She doesn't drink coffee every day."], ["ps", "?", 1, 2, "Do you go to the gym every day?"],
    ["pc", "+", 0, 4, "I'm cooking dinner right now."], ["pc", "-", 2, 3, "he isn't watching the news right now."], ["pc", "?", 5, 6, "Are they playing basketball right now?"],
    ["past", "+", 4, 2, "We went to the gym yesterday."], ["past", "-", 3, 9, "She didn't eat breakfast yesterday."], ["past", "?", 1, 13, "Did you meet friends yesterday?"],
    ["pp", "+", 0, 2, "I've been to the gym before."], ["pp", "-", 2, 9, "He has never eaten breakfast."], ["pp", "?", 1, 11, "Have you ever written emails?"],
    ["ppc", "+", 3, 5, "She has been studying English for two hours."], ["going", "+", 0, 7, "I'm going to call the office tomorrow."], ["will", "-", 5, 12, "They won't drive to work tomorrow."],
    ["can", "?", 1, 12, "Can you drive to work?"], ["be", "+", 0, 0, "I'm tired."], ["be", "-", 3, 1, "she isn't at home."], ["be", "?", 5, 3, "Are they ready?"], ["was", "+", 4, 2, "We were late yesterday."], ["was", "-", 2, 4, "he wasn't hungry yesterday."], ["was", "?", 1, 5, "Were you at work yesterday?"], ["must", "-", 2, 0, "He doesn't have to work from home."], ["must", "+", 3, 0, "She has to work from home."],
    ["used", "-", 0, 1, "I didn't use to drink coffee."], ["would", "+", 4, 14, "We would buy groceries."], ["pastc", "?", 3, 4, "Was she cooking dinner at eight o'clock?"]];
  for (const [st, f, si, vi, want] of ex) assert.strictEqual(c(st, f, si, vi).toLowerCase(), want.toLowerCase(), st + " " + f);
  for (const st of t.ESTR_ORDER) for (const f of ["+", "-", "?"]) for (let si = 0; si < t.ESUBJ.length; si++) {
    const r = t.conj(st, f, si, 0); assert.ok(r.text && r.cars.length >= (st === "be" ? 2 : 3) && r.rule, st + f + si);
    assert.ok(/^[A-Z]/.test(r.text), "starts with a capital: " + r.text); assert.ok(f === "?" ? /\?$/.test(r.text) : /\.$/.test(r.text), r.text);
  }
});
test("transformation tasks: every key of every tool loads, and each answer differs from its prompt", () => {
  for (const id of Object.keys(t.TOOL_ENG)) for (const k of t.transKeys(id)) {
    const x = t.transTask(k); assert.ok(x, k); assert.ok(x.from.text !== x.to.text, k); assert.ok(x.how, k);
  }
  assert.strictEqual(t.transTask("trans:nope:neg:0:0"), null); assert.strictEqual(t.transTask("trans:ps:neg:9:0"), null);
});
test("the lab's game modes build full rounds for a new learner, and their items render a question", () => {
  const P = t.blank(); t.setP(P);
  for (const mode of Object.keys(t.XMODE)) {
    if (mode === "dict" || mode === "hear") continue;
    const items = t.build(mode, null);
    assert.strictEqual(items.length, t.XMODE[mode][1], mode + " built " + items.length);
    for (const it of items) if (!["dict", "trans", "wag", "chain", "tiles"].includes(it.type)) { const q = t.mcqX(it); assert.ok(q && q.q && q.opts.length === 3, mode); }
  }
});
test("the timeline game only uses sentences that clearly show their time", () => {
  assert.ok(t.TLRX.now("I'm cooking dinner right now.") && !t.TLRX.now("I cook dinner."));
  assert.ok(t.TLRX.habit("She works from home.") && !t.TLRX.habit("She's working from home."));
  assert.ok(t.TLRX.life("I've been to Japan.") && !t.TLRX.life("I've lived here for ten years."));
  assert.ok(t.TLRX.dur("I've lived here for ten years.") && !t.TLRX.past("I've lost my keys."));
  for (const k of t.poolX("time", () => true)) { const it = t.mkX(k); assert.ok(it && t.TL[t.toolTime(t.unitOf(it.t).tools.find(x => x.id === it.t))], k); }
});
test("fluency numbers: words, words per minute, variety and fillers", () => {
  const m = t.fluency("um I I work from home and uh I like it", 30);
  assert.strictEqual(m.w, 11); assert.strictEqual(m.wpm, 22); assert.strictEqual(m.f, 2); assert.ok(m.u > 0 && m.u <= 100);
  assert.strictEqual(t.fluency("", 60).w, 0);
});
test("merge keeps the lab's progress from both sides", () => {
  const a = t.blank(), b = t.blank(); a.u = 1; b.u = 2;
  a.flu = [{ t: 1, w: 10 }, { t: 2, w: 20 }]; b.flu = [{ t: 2, w: 20 }, { t: 3, w: 30 }];
  a.recs = [{ m: "2026-11", t: 5, w: 40 }]; b.recs = [{ m: "2026-11", t: 9, w: 60 }, { m: "2026-12", t: 10, w: 70 }];
  a.ladder = { aloud: { t: 5, f: 3 } }; b.ladder = { aloud: { t: 8, f: 5 }, ai: { t: 9, f: 4 } };
  a.snd = { th: 7 }; b.snd = { th: 9, wv: 5 }; a.deb = 3; b.deb = 1;
  const m = t.merge(a, b);
  assert.deepStrictEqual(Array.from(m.flu.map(x => x.t)), [1, 2, 3]);
  assert.strictEqual(m.recs.find(r => r.m === "2026-11").w, 60); assert.strictEqual(m.recs.length, 2);
  assert.strictEqual(m.ladder.aloud.t, 5); assert.ok(m.ladder.ai);
  assert.strictEqual(m.snd.th, 9); assert.strictEqual(m.snd.wv, 5); assert.strictEqual(m.deb, 3);
});

/* ---------- lessons, choices, memory ---------- */
test("guided building: the wagons give the sentence back, and every wrong wagon has a different text and a reason", () => {
  let n = 0;
  for (const tool of TOOLS) tool.examples.forEach((e, i) => {
    const raw = t.wagonsOf(e.e); assert.strictEqual(raw.map(x => x.w + (x.p || "")).join(" "), e.e);
    const W = t.wagOf(tool.id, i); if (!W) return; n++;
    assert.strictEqual(W.map(x => x.w + (x.p || "")).join(" "), e.e);
    const D = W.filter(x => x.o); assert.ok(D.length >= (W.some(x => x.key) ? 1 : 2) && D.length <= 6, e.e);
    for (const x of D) {
      const o = [x.w, ...x.o.map(y => y[0])].map(y => y.toLowerCase());
      assert.ok(x.o.length === 2 && new Set(o).size === 3, e.e + ": " + o.join(" / "));
      assert.ok(x.l, e.e + ": a wagon without a name");
      for (const [w, y] of x.o) assert.ok(y.length >= 15 && !/undefined|null/.test(w + y), e.e + " / " + w + ": " + y);
    }
  });
  assert.ok(n >= 1500, "sentences: " + n);
  const of = s => t.wagonsOf(s).filter(x => x.o).map(x => x.w);
  assert.deepStrictEqual(Array.from(of("Does she work with you?")), ["Does", "work"]);
  assert.deepStrictEqual(Array.from(of("My sister drinks tea every morning.")), ["drinks"]);
  assert.deepStrictEqual(Array.from(of("I've been working here for three years.")), ["I've", "been", "working"]);
});
/* the text a screen asks about: an example, or a question of the unit */
const exKey = k => k.replace(/^(see|wag|tiles|say|speak|gap|best|hear|htiles|rep):(\w+):(\d+).*/, "ex:$2:$3");
test("lessons: four short lessons and a test, an idea is always used right away, and the test is all new", () => {
  for (const [name, x] of [["silent phone", t], ["phone with a voice", TV]]) {
    const P = x.blank(); x.setP(P);
    for (const tool of TOOLS) {
      const tips = new Set();
      for (let n = 0; n < 4; n++) {
        const it = x.lessonItems(tool.id, n), who = `${tool.id} lesson ${n + 1} (${name})`;
        assert.ok(it.length >= 9 && it.length <= 13, who + ": " + it.length + " steps: " + it.map(y => y.key));
        assert.ok(it.filter(y => !x.STEPT.has(y.type)).length >= 6, who + ": too few questions " + it.map(y => y.key));
        assert.strictEqual(new Set(it.map(y => y.key)).size, it.length, who + ": the same screen twice");
        if (name === "silent phone") assert.ok(!it.some(y => y.type === "hear" || y.type === "htiles"), who + ": listening without a voice");
        it.forEach((y, i) => {
          assert.strictEqual(y.t, tool.id, who + ": " + y.key); if (y.type === "tip") tips.add(y.key);
          if (i && x.READ.has(y.type)) assert.ok(!x.READ.has(it[i - 1].type), who + ": two reading cards in a row");
          if (i) assert.ok(y.type !== it[i - 1].type || ["say", "choose", "trap", "tiles"].includes(y.type), who + ": " + y.type + " twice in a row");
          const h = x.drawOf(y); assert.ok(!/undefined|\[object/.test(h), who + " " + y.key + ": " + h.slice(0, 200));
        });
      }
      assert.strictEqual(tips.size, 4, tool.id + ": tips that no lesson shows");
      const met = new Set([0, 1, 2, 3].flatMap(n => Array.from(x.lessonKeys(tool.id, n))).map(exKey));
      for (let k = 0; k < 3; k++) { const c = x.lessonItems(tool.id, 4), old = c.filter(y => met.has(exKey(y.key))); assert.deepStrictEqual(Array.from(old, y => y.key), [], tool.id + ": the test repeats what the lessons showed"); assert.strictEqual(c.length, 8, tool.id + " test: " + c.map(y => y.key)); assert.strictEqual(c.filter(y => y.type === "speak").length, 2, tool.id); }
    }
  }
});
test("tips: one short idea each, with an example, its Hebrew and the part to look at", () => {
  for (const tool of TOOLS) {
    const L = win.TIPS[tool.id]; assert.ok(L && L.length === 4, tool.id);
    for (const [s, x, e, h] of L) {
      assert.ok(tool.sections[s], tool.id + ": no section " + s); assert.ok(x.length <= 90 && /[\u05d0-\u05ea]/.test(x) && !/"/.test(x + h), tool.id + ": " + x);
      assert.ok(e.split("*").length % 2 === 1 && e.includes("*") && e.replace(/\*/g, "").length <= 62, tool.id + ": " + e); assert.ok(/[\u05d0-\u05ea]/.test(h), tool.id + ": " + h);
    }
  }
  assert.strictEqual(Object.keys(win.TIPS).length, TOOLS.length);
});
test("the explanation under every idea is open, and is more than one line", () => {
  assert.strictEqual(Object.keys(win.TIP_BOOK).length, TOOLS.length);
  for (const tool of TOOLS) { assert.strictEqual(win.TIP_BOOK[tool.id].length, 4, tool.id); win.TIPS[tool.id].forEach((_, i) => {
    const p = t.tipParts(tool.id, i).body.join(" "); assert.ok(p.length >= 90 && p.length <= 600 && !/§|undefined/.test(p), tool.id + " " + i + ": " + p);
  }); }
});
test("what opens under an idea never repeats what is already on the screen, and no paragraph of a tool is left out", () => {
  /* a sentence in Hebrew of 25 letters and more says something; a shorter one can come back */
  const sent = p => p.replace(/^§.*/, "").split(/(?<=[.?!:])\s+/).map(x => x.replace(/[\u200f.?!:,״"]/g, "").trim()).filter(x => /[\u05d0-\u05ea]/.test(x) && x.length >= 25);
  for (const tool of TOOLS) {
    const all = tool.sections.flatMap(s => s.p), seen = [];
    win.TIPS[tool.id].forEach((_, i) => {
      const w = t.tipParts(tool.id, i), open = new Set(w.body.flatMap(sent)), more = w.more.flatMap(g => g.p), why = w.x.map(c => c[c.length - 1]); seen.push(...w.body.filter(p => all.includes(p)), ...more);
      for (const x of more.concat(why).flatMap(sent)) assert.ok(!open.has(x), tool.id + " " + i + " says it twice: " + x);
    });
    assert.strictEqual(seen.slice().sort().join("\n"), all.slice().sort().join("\n"), tool.id);
    const n = {}; for (const x of all.concat(t.whyNot(tool.id).map(c => c[c.length - 1])).flatMap(sent)) { assert.ok(!n[x], tool.id + ", the same sentence twice: " + x); n[x] = 1; }
  }
});
test("every idea says why this way and not another, with a wrong sentence or with a close one", () => {
  const key = s => s.toLowerCase().replace(/[^a-z'., ]/g, "").replace(/\s+/g, " ").trim(), used = {};
  for (const tool of TOOLS) {
    const good = new Set(tool.examples.map(e => key(e.e)).concat(win.TIPS[tool.id].map(x => key(x[2])))); let wrong = 0;
    win.TIP_BOOK[tool.id].forEach((w, i) => { const at = tool.id + " " + i; assert.ok(w.x.length >= 1 && w.x.length <= 2, at); for (const c of w.x) {
      assert.ok(c.length === 3 || c.length === 5, at); const [a, b, why] = c.length === 3 ? c : [c[0], c[2], c[4]]; assert.ok(a !== b && !/[\u05d0-\u05ea]/.test(a + b) && a.length <= 70 && b.length <= 70, at + ": " + a); assert.ok(why.length >= 60 && why.length <= 330 && !/[—–"]/.test(why), at + ": " + why);
      if (c.length === 3) { wrong++; assert.ok(!good.has(key(a)), at + ", a good sentence is marked wrong: " + a); } else assert.ok([c[1], c[3]].every(h => /[\u05d0-\u05ea]/.test(h)), at);
      assert.ok(!used[a + b], at + ", again: " + a); used[a + b] = 1; const h = t.vsHTML(c); assert.ok(!/undefined|§/.test(h) && (h.match(/class="cv /g) || []).length === 2, at);
    } });
    if (!/^(prs|arg|reb|wit)$/.test(tool.id)) assert.ok(wrong, tool.id + ": no wrong sentence");
  }
  /* the question that this page was made for */
  assert.ok(win.TIP_BOOK.ps[2].x.some(c => c[0] === "We are love pizza." && c[1] === "We love pizza."));
});
test("the full explanation of an answer goes on from the short one, and does not say it again", () => {
  const S = h => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); let n = 0;
  for (const u of UNITS) for (const k of ["choose", "trap", "meaning"]) for (let i = 0; i < u[{ choose: "choose", trap: "traps", meaning: "meaning" }[k]].length; i++) {
    const it = t.mk(k + ":" + u.id + ":" + i); for (const ok of [true, false]) { const h = t.fbHTML(it, ok), a = h.match(/<p class="why1">([\s\S]*?)<\/p>/), b = h.split("<details")[1]; if (!a || !b) continue; n++; assert.ok(!S("<" + b).includes(S(a[1])), k + ":" + u.id + ":" + i + " " + S(a[1])); } }
  for (const tool of TOOLS) tool.examples.forEach((e, i) => { const it = t.mk("gap:" + tool.id + ":" + i + ":1") || t.mk("best:" + tool.id + ":" + i); if (!it) return; const h = t.fbHTML(it, true), a = h.match(/<p class="why1">([\s\S]*?)<\/p>/); if (!a) return; n++; const x = S(a[1]);
    for (const m of h.matchAll(/<li><b dir="ltr">(.*?)<\/b> ([\s\S]*?)<\/li>/g)) assert.ok(S(m[1]) + ": " + S(m[2]) !== x && (S(m[2]) !== x || !x.toLowerCase().startsWith(S(m[1]).toLowerCase())), tool.id + " " + i + ": " + x); });
  assert.ok(n > 2000, n);
  /* "She has just left" is not "she has something" */
  assert.ok(!t.bd("She has just left.").concat(t.bd("I've already had lunch.")).some(x => /יש ל/.test(x[1])));
});
test("every English word on the screen has Hebrew, and its forms and phrases are found", () => {
  /* what the learner sees: without the codes of the tools, the notes for the coach and the phonetic signs */
  const skip = new Set(["coach", "id", "t", "c", "f", "time", "mission", "mode", "lv", "p0", "dis", "task", "instr"]), miss = {}, ids = new Set(toolIds.concat(UNITS.map(u => u.id)));
  const say = (s, at) => { for (const w of String(s).match(/['’]?[A-Za-zé][A-Za-zé'’-]*(?![0-9])/g) || []) if (!t.dxFind(w)) miss[w] = at; };
  const walk = (o, at, k) => { if (o == null || skip.has(k) && !(k === "t" && /[ ֐-׿]/.test(String(o)))) return; if (typeof o === "string") { if (!ids.has(o) && k !== "p") say(o, at + "." + k); return; } if (typeof o === "object") for (const x in o) walk(o[x], at, x); };
  for (const u of UNITS) { for (const tool of u.tools) { for (const k of ["name", "tag", "goal", "hint", "chunks", "sections", "bridges", "pairs", "examples"]) walk(tool[k], tool.id, k); tool.train.forEach(x => say(x[0], tool.id)); } for (const k of ["title", "goals", "traps", "choose", "meaning", "scene"]) walk(u[k], u.id, k); }
  for (const k of ["TIPS", "TIP_BOOK", "GLOSS", "GLOSS_W1", "GLOSS_MORE", "LISTEN", "FAST", "REAL", "SIXTY", "LADDER", "MISSIONS"]) walk(win[k], k, "x");
  win.SOUNDS.forEach(x => { walk(x.pairs, "sound " + x.id, "x"); walk(x.say, "sound " + x.id, "x"); say(x.tw, "sound " + x.id); }); V3.verbs.forEach(v => say([v.b, v.p, v.pp].join(" "), "verbs"));
  for (const u in win.TRIPS) win.TRIPS[u].s.trim().split("\n").forEach(l => say(l.split("|").slice(2).join(" "), "trip " + u));
  assert.deepStrictEqual(Object.entries(miss).map(([w, at]) => w + " (" + at + ")"), [], "words without Hebrew");
  const base = { went: "go", Works: "work", calling: "call", bigger: "big", happiest: "happy", grew: "grow", stopped: "stop", studies: "study", "Dana's": "Dana", "company’s": "company" };
  for (const w in base) assert.strictEqual(t.dxFind(w)[0].toLowerCase(), base[w].toLowerCase(), w);
  for (const w of ["constructor", "toString", "zzyzx"]) assert.strictEqual(t.dxFind(w), null, w);
  const ph = (s, i) => (t.dxPhrase(s.split(" "), i) || [null])[0];
  assert.deepStrictEqual([ph("We put it off", 1), ph("We put it off", 3), ph("She is looking into it", 2), ph("I'm used to it", 1), ph("I used to smoke", 1), ph("I like coffee", 1)], ["put off", "put off", "look into", "be used to", "used to", null]);
  assert.strictEqual((t.enW("Let's go, Dana!").match(/<w-d/g) || []).length, 3); assert.ok(/<\/w-d>, /.test(t.enW("Let's go, Dana!")), "the comma is outside the word");
});
test("quick questions: three different options, one right, and a reason for every wrong one", () => {
  const P = TV.blank(); TV.setP(P); let n = { gap: 0, best: 0, hear: 0, match: 0, pq: 0 };
  for (const ty of Object.keys(n)) for (const k of TV.pool(ty, null)) {
    const it = TV.mk(k); assert.ok(it, k); n[ty]++;
    if (ty === "match") { assert.ok(it.pairs.length === 4 && new Set(it.pairs.map(p => p[0].toLowerCase())).size === 4 && new Set(it.pairs.map(p => p[1])).size === 4, k + ": " + JSON.stringify(it.pairs)); continue; }
    const q = TV.mcqQ(it), low = q.opts.map(o => o.toLowerCase());
    assert.ok(new Set(low).size === q.opts.length && q.opts.length === (ty === "pq" ? 2 : 3) && q.opts.includes(q.ans), k + ": " + q.opts.join(" / "));
    assert.ok(!/undefined|\[object/.test(q.q), k);
    if (ty === "gap" || ty === "best") for (const o of q.opts) if (o !== q.ans) assert.ok(it._why[o] && it._why[o].length >= 15, k + ": no reason for " + o);
    if (ty === "best") assert.strictEqual(q.ans, it.src.e, k);
  }
  assert.ok(n.gap >= 1500 && n.best >= 900 && n.hear >= 1500 && n.match === TOOLS.length * 3 && n.pq >= TOOLS.length * 4, JSON.stringify(n));
  assert.strictEqual(t.short1("קצר. עם he ו־she הפועל מקבל s. ועוד משהו."), "קצר. עם he ו־she הפועל מקבל s.");
});
test("grammar first: no word lessons and no word games, and the rich sentences come first", () => {
  const P = t.blank(); t.setP(P);
  const u = UNITS.find(x => x.id === "u1b"), N = () => t.nodesOf(u);
  for (const v of UNITS) assert.ok(!t.nodesOf(v).some(x => x.k === "words" || x.k === "race"), v.id + ": a word station on the path");
  assert.ok(N().every(x => !x.opt), "every station is a must");
  /* the yellow button goes through every station */
  const L = N().map(x => Object.assign({}, x, { done: false })), must = L.filter(x => !x.opt); for (const m of must) { const k = t.curIdx(L); assert.strictEqual(L[k], m, "the next station"); m.done = true; }
  assert.strictEqual(t.curIdx(L), -1, "the unit ends");
  for (const tool of UNITS.filter(x => x.world === 1 || x.world === 2).flatMap(x => x.tools)) {
    const R = tool.examples.filter(e => e.r); assert.ok(R.length >= 7, tool.id + ": " + R.length + " rich sentences");
    const first = t.easyEx(tool.id).slice(0, 12), rich = first.filter(x => x.e.r).length; assert.ok(rich >= 5, tool.id + ": " + rich + " rich sentences among the first 12");
    assert.ok(first.slice(0, 5).every(x => !x.e.r), tool.id + ": a short sentence shows the structure first");
    assert.strictEqual(new Set(t.easyEx(tool.id).map(x => x.i)).size, t.easyEx(tool.id).length, tool.id);
  }
});
test("a decision that the tool marks: the question is about it, both mistakes are wrong, and the breakdown opens with it", () => {
  let n = 0;
  for (const tool of TOOLS.filter(x => x.alt)) tool.examples.forEach((e, i) => {
    if (!e.k) return; const K = t.KEYD[e.e]; assert.ok(K, tool.id + ": " + e.e); n++;
    assert.ok(e.e.includes(K.k), e.e); const O = K.o.map(x => x[0].toLowerCase()); assert.strictEqual(O.length, 2, e.e);
    assert.strictEqual(new Set([...O, K.k.toLowerCase()]).size, 3, e.e + ": " + O);
    for (const [w, y] of K.o) { assert.ok(y.length >= 25 && /[\u05d0-\u05ea]/.test(y), e.e + ": " + y); assert.ok(!/undefined/.test(w + y), e.e); }
    assert.strictEqual(t.bd(e.e)[0][0], K.k, e.e); const W = t.wagOf(tool.id, i); if (W) assert.strictEqual(W.filter(x => x.key).length, 1, e.e);
  });
  assert.ok(n >= 400, "marked decisions: " + n);
});
test("the order of the course: every structure is taught before the structures that stand on it", () => {
  const at = id => TOOLS.findIndex(x => x.id === id), need = { doq: "ps obj own ths", whq: "doq", plc: "be1 ps", tim: "ps", psc: "pst pc", whn: "psc pst", vto: "ps pst gt", ving: "vto pc", adv: "ps pst", sos: "qty mm cmp", ever: "pst", tag: "ever just pst wil can", sod: "ever pst wil", mby: "can wil", bet: "mby must pc", wantto: "vto obj", hdd: "pst ever just", hbn: "hdd dur psc", shh: "hdd", if3: "if2 hdd", mh: "bet", mgh: "mby", rep: "hdd", stry: "hdd psc", hsd: "pas pasm", slf: "obj own", fcn: "wil psc", fpf: "wil hdd", nrl: "rel conn", ptc: "hdd pas psc", eml: "nrl", mix: "if2 if3", rth: "cmp if2" };
  for (const id in need) for (const p of need[id].split(" ")) assert.ok(at(p) >= 0 && at(id) >= 0 && at(p) < at(id), id + " needs " + p + " before it");
});
test("the backup reminder: after 3 days of use, 7 days with no backup or 14 since the last one, and \"in a week\" moves it on", () => {
  const P = t.blank(); t.setP(P); const day = 864e5, now = Date.parse("2026-12-30T12:00:00");
  P.days = ["2026-12-28", "2026-12-29"]; assert.strictEqual(t.bkDue(now, 0), 0, "two days of use: too early");
  P.days = ["2026-12-26", "2026-12-28", "2026-12-29"]; assert.strictEqual(t.bkDue(now, 0), 0, "4 days since the first day, no backup yet: still early");
  P.days = ["2026-12-20", "2026-12-28", "2026-12-29"]; assert.strictEqual(t.bkDue(now, 0), -1, "10 days, never backed up");
  assert.strictEqual(t.bkDue(now, now - 5 * day), 0, "a backup 5 days ago");
  assert.strictEqual(t.bkDue(now, now - 15 * day), 15, "a backup 15 days ago");
  assert.strictEqual(t.bkDue(now, null), 0, "no backup tool on the page");
  P.bks = now + 7 * day; assert.strictEqual(t.bkDue(now, now - 15 * day), 0, "in a week");
  assert.strictEqual(t.bkDue(now + 8 * day, now - 15 * day), 23, "and back after the week");
});
/* ---------- the grammar GPS (gps.js) ---------- */
test("the grammar GPS reads a Hebrew sentence: the structure (or the question it asks), the verb, and the start of the English sentence", () => {
  const G = JSON.parse(fs.readFileSync(path.join(FIX, "gps.json"), "utf8"));
  assert.ok(G.he.length >= 100, "cases: " + G.he.length);
  G.he.forEach(([he, k, verb, text]) => {
    const a = t.gpsRead(he), got = a.kind || ("?" + a.ask.o.map(x => x[0]).join("/"));
    assert.strictEqual(got, k, he);
    const v = (/^(if1|if2|if3|wish)$/.test(a.kind) ? a.v1 : a.verbs[0]) || "";
    assert.strictEqual(v, verb, "the verb of: " + he);
    const c = a.kind ? t.gpsCars(a, a.kind, a.sub ? null : a.si, a.sub, v, a.kind === "want" ? (a.verbs.find(x => x !== "want") || "") : a.v2) : null;
    assert.strictEqual(c ? c.text : "", text, "the start of: " + he);
    a.cues.forEach(c => assert.ok(/[\u0590-\u05FF]/.test(c.why) && !/"/.test(c.why) && !/ — | – /.test(c.why), "a Hebrew reason without ASCII quotes: " + c.why));
    if (a.ask) a.ask.o.forEach(([kk]) => assert.ok(t.gpsK(kk, a), "an answer that leads nowhere: " + kk));
  });
});
test("the grammar GPS tells which structure an English sentence uses, and every structure has a name, an explanation and a tool", () => {
  const G = JSON.parse(fs.readFileSync(path.join(FIX, "gps.json"), "utf8"));
  G.en.forEach(([en, k]) => assert.strictEqual(t.gpsEn(en), k, en));
  Object.keys(t.GPSOK).forEach(k => { const K = t.gpsK(k); assert.ok(K && K.n && K.s, "no name: " + k); assert.ok(t.TM[K.tool], "no tool for " + k + ": " + K.tool); });
  /* the sentences of the course are read as their own structure: a sample from the tools that teach each one */
  const want = { ps: "ps", pc: "pc", pst: "past|was", psc: "pastc", gt: "going", wil: "will", ever: "pp", dur: "pp|ppc", usd: "used", can: "can", must: "must|had|mustnt", shd: "should", if1: "if1", if2: "if2|wish|would", if3: "if3", shh: "shh", pas: "pas|born", thr: "thr", mby: "might|could", wantto: "want" };
  const miss = [];
  Object.entries(want).forEach(([tool, ok]) => { const ex = (t.TM[tool].examples || []).filter(e => !/\?/.test(e.e) && (!/^if/.test(tool) || /\bif\b/i.test(e.e))); const hit = ex.filter(e => new RegExp("^(" + ok + ")$").test(t.gpsEn(e.e.replace(/[{}]/g, "")))).length; if (hit / ex.length < 0.7) miss.push(tool + " " + hit + "/" + ex.length); });
  assert.deepStrictEqual(miss, [], "the English reader misses the structure of a tool's own sentences");
});
/* ---------- the sentence checker (check.js) ---------- */
test("the sentence checker: no remark on any sentence of the course, nor on the tricky right sentences of the fixture", () => {
  const CK = JSON.parse(fs.readFileSync(path.join(FIX, "checker.json"), "utf8")), all = new Set(CK.good);
  const add = x => { if (typeof x === "string" && /[A-Za-z]/.test(x) && !/[\u0590-\u05FF]/.test(x) && x.split(" ").length >= 2) all.add(x.replace(/[{}]/g, "").replace(/^\+/, "").trim()); };
  UNITS.forEach(u => { u.tools.forEach(x => (x.examples || []).forEach(e => { add(e.e); (Array.isArray(e.a) ? e.a : []).forEach(add); })); if (u.scene) u.scene.q.forEach(q => { add(q.e); q.m.split(" / ").forEach(add); }); });
  Object.values(MIS).forEach(M => (M.q || []).forEach(q => { add(q.e); (q.m || "").split(" / ").forEach(add); }));
  const bad = [];
  all.forEach(x => { const r = t.ckRun(x); if (r.issues.length || r.spell.length) bad.push(x + "  →  " + r.issues.map(i => i.from + " → " + i.to).concat(r.spell.map(i => i.w + " → " + i.to)).join("; ")); });
  assert.ok(all.size > 4000, "sentences: " + all.size);
  assert.deepStrictEqual(bad.slice(0, 8), [], bad.length + " right sentences got a remark");
});
test("the sentence checker finds the typical mistakes of Hebrew speakers, and fixes them as the fixture says", () => {
  const CK = JSON.parse(fs.readFileSync(path.join(FIX, "checker.json"), "utf8"));
  CK.bad.forEach(([wrong, fixed, spell]) => {
    const r = t.ckRun(wrong);
    assert.ok(r.issues.length || r.spell.length, "no remark on: " + wrong);
    if (fixed) assert.strictEqual(r.fixed, fixed, wrong);
    assert.strictEqual(JSON.stringify(r.spell.map(x => x.to)), JSON.stringify(spell), "spelling of: " + wrong);
    r.issues.forEach(x => {
      assert.ok(x.why && /[\u0590-\u05FF]/.test(x.why), "an explanation in Hebrew: " + wrong);
      assert.ok(!/"/.test(x.why) && !/ — | – /.test(x.why), "no ASCII quote or long dash in: " + x.why);
      assert.ok(!/undefined|null|NaN/.test(x.why + x.to), "a hole in: " + wrong + " → " + x.to + " / " + x.why);
    });
  });
  assert.ok(CK.bad.length >= 150);
});
test("the sentence checker: the result page, speech mode, and 'you did not use the structure' only where it is sure", () => {
  const r = t.ckRun("She work in a bank.", "ps"), h = t.ckHTML(r, { tag: "I work / She works" });
  assert.strictEqual(r.fixed, "She works in a bank.");
  assert.ok(/מצאתי דבר אחד לתקן/.test(h) && /She works in a bank\./.test(h) && /data-say/.test(h), "the page shows the fix and plays it");
  const ok = t.ckHTML(t.ckRun("I work in Tel Aviv.", "ps"), { tag: "I work / She works" });
  assert.ok(/לא מצאתי טעויות מוכרות/.test(ok) && /השתמשת במבנה/.test(ok));
  assert.strictEqual(t.ckUses("I like it.", "psn"), false, "negatives are sure");
  assert.strictEqual(t.ckUses("The man I met.", "rel"), null, "relative clauses without who are not sure, so no remark");
  const sp = t.ckRun("i dont know what i want", null, { speech: true });
  assert.ok(!sp.issues.length && !sp.spell.length, "the phone's dictation is not marked for capitals and apostrophes");
  assert.ok(t.ckRun("I am live near Tel Aviv and i dont have a car", null, { speech: true }).issues.some(x => !x.soft), "but grammar still is");
  const mine = t.ckRun("I born in Haifa. My brother live with a freind.");
  assert.strictEqual(mine.fixed, "I was born in Haifa. My brother lives with a friend.");
  assert.strictEqual(JSON.stringify(mine.spell), JSON.stringify([{ w: "freind", to: "friend" }]));
});
test("a reason that names who never takes a word that comes after a small word (The umbrella by the door is…)", () => {
  const bad = []; let n = 0;
  for (const tool of TOOLS) tool.examples.forEach((e, i) => { for (let k = 0; k < 8; k++) { const g = t.mk("gap:" + tool.id + ":" + i + ":" + k); if (!g) continue; n++; t.mcqQ(g);
    for (const o in g._why) { const m = String(g._why[o]).match(/עם ([a-zA-Z][a-zA-Z '’]*?) (אומרים|הפועל)/); if (!m) continue; const at = e.e.toLowerCase().indexOf(m[1].trim().toLowerCase()); if (at < 0) continue;
      const before = e.e.slice(0, at).trim().split(/\s+/).pop().toLowerCase();
      if (/^(about |almost |nearly |over )?(most|half|all|some|none|many|several|both|lots|plenty|the majority|the rest|a lot|a third|a quarter|two thirds|one third|\d+%|\d+ percent) of$/i.test(e.e.slice(0, at).trim().replace(/^.*[,.;:] /, ""))) continue; /* "Most of our clients are": the clients decide */ if (/^(by|with|in|on|at|of|near|for|from|to|behind|under|about|without|like|next)$/.test(before)) bad.push(tool.id + ":" + i + " " + e.e + " (" + m[1] + ")"); } } });
  assert.ok(n > 6000, "questions checked: " + n); assert.deepStrictEqual(bad, []);
});
test("most words in the sentences can be tapped for their Hebrew", () => {
  let all = 0, hit = 0; for (const tool of TOOLS) for (const e of tool.examples) for (const w of t.words(e.e)) { all++; if (/class="wd"/.test(t.enW(w))) hit++; } assert.ok(hit / all > .99, "words with Hebrew: " + hit + "/" + all);
});
test("chains: one change at a time, each with its explanation, and only forms that were already taught", () => {
  const tx = k => Array.from(t.chainOf(k).L, x => x.c.text);
  assert.deepStrictEqual(tx("chain:be1:0:0"), ["I'm tired.", "She's tired.", "They're tired.", "He's tired."]);
  assert.deepStrictEqual(tx("chain:beq:0:0").slice(0, 4), ["I'm tired.", "She's tired.", "She isn't tired.", "Is she tired?"]);
  assert.deepStrictEqual(tx("chain:ps:0:1"), ["I drink coffee every day.", "She drinks coffee every day.", "They drink coffee every day.", "He drinks coffee every day."]);
  assert.deepStrictEqual(tx("chain:psn:0:1"), ["I drink coffee every day.", "She drinks coffee every day.", "She doesn't drink coffee every day.", "They don't drink coffee every day.", "He doesn't drink coffee every day."]);
  assert.deepStrictEqual(tx("chain:doq:0:1").slice(2, 4), ["She doesn't drink coffee every day.", "Does she drink coffee every day?"]);
  assert.deepStrictEqual(tx("chain:pstq:0:1"), ["I drank coffee yesterday.", "She drank coffee yesterday.", "She didn't drink coffee yesterday.", "Did she drink coffee yesterday?", "She drinks coffee every day."]);
  for (const tool of TOOLS) for (const k of t.chainKeys(tool.id)) { const x = t.chainOf(k); assert.ok(x.L.length >= 4 && x.L.slice(1).every(l => l.q && l.y && l.y.length > 15), k); assert.strictEqual(new Set(x.L.map(l => l.c.text)).size, x.L.length, k + " " + tx(k)); }
  const early = ["be1", "beq", "ps", "psn", "doq", "whq"].flatMap(id => t.chainKeys(id)).flatMap(tx).join(" "); assert.ok(!/yesterday|ing |right now|tomorrow/.test(early), "a chain of World 1 uses a later time");
});
test("memory: a tool comes back after 1, 3, 7, 16 and 35 days, a failure brings it back tomorrow, and mastery needs 16 days", () => {
  const P = t.blank(); t.setP(P); const n = t.dayNum(t.today());
  assert.strictEqual(t.memInfo("ps").k, "new"); t.memPass("ps", true); assert.strictEqual(P.mem.ps.d, n + 1); assert.strictEqual(t.memInfo("ps").k, "know");
  const days = [], names = []; for (let i = 0; i < 4; i++) { P.mem.ps.d = n; t.memPass("ps", true); days.push(P.mem.ps.d - n); names.push(t.memInfo("ps").k); }
  assert.deepStrictEqual(days, [3, 7, 16, 35]); assert.deepStrictEqual(names, ["know", "know", "remember", "master"]); assert.strictEqual(t.memInfo("ps").k, "master");
  t.memPass("ps", false); assert.strictEqual(P.mem.ps.d, n + 1); assert.strictEqual(P.mem.ps.b, 3); assert.notStrictEqual(t.memInfo("ps").k, "master");
});
/* what the end of a round needs to know about it */
const round = o => Object.assign({ tool: null, n: 0, uid: null, ok: 8, done: 8, mem: {}, voc: {}, wrong: [], items: [], log: [], re: new Set() }, o);
test("the path: one next station at a time, lessons in order, up to the unit test and the next unit", () => {
  const P = t.blank(); t.setP(P); P.nd["g:u1a"] = 1; P.cu = "u1b"; const u = t.curUnit(), kinds = [];
  const first = t.nextUp(); assert.ok(first.k === "lesson" && first.tool === "ps" && first.n === 0, JSON.stringify(first));
  for (let g = 0; g < 40; g++) {
    P.daily && (P.daily.plan = { warm: 1 }); if (t.curUnit().id !== "u1b") break; const x = t.nextUp(); if (x.k === "unit") break; kinds.push(x.k + (x.k === "lesson" ? x.tool + x.n : "")); assert.ok(x.t && x.s && /data-act=/.test(x.attr), JSON.stringify(x));
    if (x.k === "lesson" || x.k === "check") t.setS(round({ mode: x.k, tool: x.tool, n: x.n, uid: "u1b" }));
    else if (["gate", "trip"].includes(x.k)) t.setS(round({ mode: x.k, n: x.n || 0, uid: "u1b" }));
    else if (x.k === "chest") { P.nd["c:" + x.attr.match(/data-c="(\w+)"/)[1]] = 1; continue; } else if (x.k === "bridge") { P.nd["i:u1b"] = 1; continue; }
    else if (x.k === "flow") t.setS(round({ mode: "flow", tool: "ps" }));
    else if (x.k === "listen") { P.lst[+x.attr.match(/listen-(\d+)/)[1]] = 1; continue; } else if (x.k === "scene") { P.scenes.u1b = { first: ["a"], last: null, ft: 1, lt: 0 }; continue; } else assert.fail(x.k);
    const res = t.finishGuided(); if (x.k === "check" || x.k === "gate") assert.ok(res.pass);
  }
  assert.deepStrictEqual(kinds, ["lessonps0", "lessonps1", "lessonps2", "lessonps3", "check", "flow", "chest", "lessonpsn0", "lessonpsn1", "listen", "lessonpsn2", "lessonpsn3", "check", "chest", "bridge", "trip", "scene", "gate"]);
  /* the unit test passed: the home screen is on the next unit by itself, at its first lesson */
  const nx = t.nextUp(), g1 = UNITS.find(x => x.id === "u1g").tools[0].id; assert.strictEqual(t.curUnit().id, "u1g"); assert.ok(nx.k === "lesson" && nx.tool === g1 && nx.n === 0, JSON.stringify(nx));
  for (const v of UNITS) { const N = t.nodesOf(v); assert.ok(N.length >= 15 && N.length <= 31, v.id + ": " + N.length); assert.strictEqual(N.filter(x => x.k === "check").length, v.tools.length); assert.ok(N.every(x => x.t && x.d && x.ic && (x.m || x.k === "chest") && x.attr), v.id); }
  for (let w = 0; w < 7; w++) assert.strictEqual(UNITS.filter(v => v.world === w).filter(v => t.nodesOf(v).some(x => x.k === "boss")).length >= 1, true, "no boss at the end of world " + w);
});
test("review: memory checks and mistakes come back once a day, before the next station", () => {
  const P = t.blank(); t.setP(P); P.cu = "u1b"; const n = t.dayNum(t.today()); for (const id of ["ps", "psn"]) { P.mem[id] = { b: 0, d: n, n: 0, u: 1 }; P.les[id] = { d: 15, t: 1 }; }
  assert.strictEqual(t.nextUp().k, "warm"); const w = t.warmItems(); assert.strictEqual(w.filter(x => x._m === "ps").length, 3); assert.strictEqual(w.filter(x => x._m === "psn").length, 3); assert.ok(!w.some(x => x.t === "voc"), "no word review");
  assert.ok(w.some(x => x._m && x.type === "say"), "a memory check asks for a whole sentence aloud"); assert.ok(w.length <= 16, "a short review: " + w.length);
  t.setS(round({ mode: "warm", mem: { ps: [3, 3], psn: [1, 3] } })); const r = t.finishGuided();
  assert.ok(P.mem.ps.b === 1 && P.mem.psn.b === 0 && r.mem.length === 2); assert.notStrictEqual(t.nextUp().k, "warm");
  for (let k = 0; k < 6; k++) { const q = t.talkItems("u1b"); assert.ok(q.length >= 7 && q[0].type === "rep", "speaking: " + q.map(x => x.key)); assert.ok(q.every(it => it.type !== "pick"), "the choice of a category is back in the speaking round"); }
  /* what was tried once in a far unit does not come back while the learner is still here */
  P.deck["v3:3"] = { b: 0, d: n, u: 1, w: 1 }; P.deck["trap:3"] = { b: 0, d: n, u: 1, w: 1 }; P.tools.ever = { rec: 9, build: 9, say: 9, fast: 0, indep: 0 };
  for (let k = 0; k < 5; k++) assert.ok(![...t.warmItems(), ...t.talkItems(), ...t.lessonItems("psn", 2)].some(x => x.type === "v3" || ["ever", "past", "dur"].includes(x.t)), "a review from World 3 in World 1");
  /* a lesson brings two things from before */
  const L = t.lessonItems("doq", 1); assert.ok(L.filter(x => x._old).length === 2 && L.filter(x => x._old).every(x => x.t !== "doq"), L.map(x => x.key).join());
});
/* ---------- the journeys, the fast train ---------- */
const AT = {};
UNITS.forEach((u, i) => u.tools.forEach(x => { AT[x.id] = i; }));
test("journeys: five stations, three different options, and the reason", () => {
  UNITS.forEach((u, ui) => {
    const j = t.tripOf(u.id); assert.ok(j && j.s.length === 5, u.id); u.tools.forEach(x => assert.ok(j.s.some(y => y.t === x.id), u.id + " does not use " + x.id));
    j.s.forEach((x, i) => { const tag = u.id + " " + x.e; assert.ok(x.t in AT && AT[x.t] <= ui, "ahead: " + tag); assert.strictEqual(new Set([x.m, ...x.o]).size, 3, tag); assert.ok(x.y.length >= 8 && x.y.length <= 70 && x.l.length <= 14, tag + " " + x.y.length); assert.strictEqual(x.p0 + x.m + x.p1, x.e); assert.ok(!/\*/.test(x.e)); const it = t.mk("ty:" + u.id + ":" + i); t.setS(null); assert.ok(t.fbHTML(it, true).includes("sheet")); });
    const it = t.tripItems(u.id); assert.strictEqual(it.length, 10); assert.ok(it.slice(5).every(x => x.type === "say"));
  });
});
test("the fast train: six learned sentences, twice, and a quick answer counts as speaking fast", () => {
  const P = t.blank(); t.setP(P); P.cu = "u1c"; ["be1", "beq", "ps", "psn"].forEach(id => { P.les[id] = { d: 15, t: 1 }; P.mem[id] = { b: 1, d: 1e6, n: 1, u: 1 }; });
  for (let k = 0; k < 5; k++) { const it = t.flowItems("psn"), a = it.filter(x => x.lap === 1).map(x => x.key), b = it.filter(x => x.lap === 2).map(x => x.key); assert.strictEqual(it.length, 14); assert.strictEqual(new Set(a).size, 6); assert.deepStrictEqual(a.slice().sort(), b.slice().sort()); assert.notStrictEqual(a[5], b[0]); assert.ok(a.filter(x => x.startsWith("say:psn")).length >= 2); assert.ok(it.filter(x => x.lap).every(x => ["be1", "beq", "ps", "psn"].includes(x.t) && t.words(x.src.e).length <= 8)); }
  assert.ok(t.flowItems("ps").length >= 8); const one = t.mk("say:ps:0:3"); one.type = "flow"; const f = P.tools.ps.fast, s = P.tools.ps.say; t.rec(one, true, { quick: true }); assert.ok(P.tools.ps.fast === f + 1 && P.tools.ps.say === s + 1); t.rec(one, true, {}); assert.strictEqual(P.tools.ps.fast, f + 1);
});
test("a tool that goes badly is strengthened before the next station, once a day", () => {
  const P = t.blank(); t.setP(P); P.cu = "u1b"; P.les.ps = { d: 15, t: 1 }; P.mem.ps = { b: 0, d: 1e6, n: 0, u: 1 }; const it = t.mk("gap:ps:" + t.gapKeys("ps")[0].split(":").slice(2).join(":"));
  [1, 1, 0, 1, 1, 0, 1, 0, 1, 1].forEach(x => t.rec(it, !!x)); P.deck = {}; assert.ok(!t.shaky("ps") && t.nextUp().k !== "boost"); [0, 0, 0, 1, 0].forEach(x => t.rec(it, !!x)); P.deck = {}; assert.ok(t.shaky("ps")); const nx = t.nextUp(); assert.ok(nx.k === "boost" && /data-tool="ps"/.test(nx.attr), JSON.stringify(nx));
  for (const u of UNITS) for (const x of u.tools) { const b = t.boostItems(x.id); assert.ok(b.length >= 8 && b.length <= 10 && b.every(y => y.t === x.id) && b[0].type === "tip" && b.some(y => y.type === "tiles"), x.id + ": " + b.map(y => y.key)); }
  t.setS(round({ mode: "boost", tool: "ps" })); t.finishGuided(); assert.ok(!t.shaky("ps") && t.nextUp().k !== "boost");
  /* the same tool again only after three days, even when it still goes badly */
  [0, 0, 0, 0, 0, 0, 0, 0].forEach(x => t.rec(it, false)); P.deck = {}; P.daily.plan = {}; assert.ok(t.shaky("ps") && t.boostTool() === null); P.nd["b:ps"] -= 3; assert.strictEqual(t.boostTool(), "ps");
});
test("the speech week by week and the last answers: old progress gets them empty, and merge keeps the fuller week", () => {
  const old = JSON.parse(fs.readFileSync(path.join(FIX, "progress_v2.json"), "utf8")), m = t.migrate(old); assert.ok(JSON.stringify(m.rt) === "{}" && JSON.stringify(m.wk) === "{}" && m.stat.flowBest === 0);
  const bad = t.migrate({ v: 2, rt: { ps: 7 }, wk: { a: 3, b: { s: "4" } } }); assert.ok(!("ps" in bad.rt) && !("a" in bad.wk) && bad.wk.b.s === 4 && bad.wk.b.c === 0);
  const a = t.blank(), b = t.blank(); a.u = 2; b.u = 1; a.wk = { w1: { s: 5, l: 1, c: 1 } }; b.wk = { w1: { s: 9, l: 2, c: 2 }, w2: { s: 1, l: 0, c: 0 } }; a.nd["y:u1a"] = 1; b.nd["j:u1a"] = 2; b.stat.flowBest = 180;
  const n = t.merge(a, b); assert.ok(n.wk.w1.s === 9 && n.wk.w2.s === 1 && n.nd["y:u1a"] === 1 && n.nd["j:u1a"] === 2 && n.stat.flowBest === 180);
});
test("Trolley: every mood and everything that can be worn is drawn, and has a price and a Hebrew name", () => {
  t.setP(t.blank()); for (const m of ["happy", "joy", "star", "wow", "sad", "think", "sleep"]) { const h = t.trolley(m); assert.ok(h.includes("m-" + m) && !/undefined|NaN/.test(h), m); }
  for (const a in t.GOODS) { const [name, G, ni] = t.GOODS[a]; assert.ok(/[\u0590-\u05FF]/.test(name)); for (const b in G) { const h = t.trolley("happy", { wear: { [a]: b } }); assert.ok(!/undefined|NaN/.test(h), a + b); assert.ok(/[\u0590-\u05FF]/.test(G[b][ni]), a + b); assert.ok(a + ":" + b === "c:orange" || t.PRICE[a + ":" + b] > 0, "no price: " + a + ":" + b); } }
  assert.ok(!/undefined/.test(t.trolley("nothing", { wear: { c: "x", h: "y" } })));
});
test("the shop: prices go up along the shelf, what was bought before stays, and only the button in the sheet buys", () => {
  const keys = []; for (const a in t.GOODS) { const S = t.shelf(a).filter(b => a + b !== "corange"); assert.ok(S.length >= 6, a); S.forEach((b, i) => { keys.push(a + ":" + b); assert.ok(t.PRICE[a + ":" + b] >= 90, a + b); assert.ok(!i || t.PRICE[a + ":" + b] >= t.PRICE[a + ":" + S[i - 1]], a + b); }); }
  assert.deepStrictEqual([...keys].sort(), Object.keys(t.PRICE).sort());
  for (const k of ["c:mint", "c:sky", "c:pink", "c:purple", "c:red", "c:night", "c:gold", "h:cap", "h:beret", "h:straw", "h:party", "h:phones", "h:top", "h:crown", "g:round", "g:sun", "g:star", "n:bow", "n:scarf", "n:camera", "n:medal"]) assert.ok(t.PRICE[k], "an item that may already be owned is gone: " + k);
  const P = t.blank(); P.tix = 100; P.own = { "h:crown": 1 }; t.setP(P); assert.ok(t.owned("h:crown") && !t.owned("a:wand"));
  for (const a in t.GOODS) for (const b in t.GOODS[a][1]) { const h = t.trolley("happy", { wear: { [a]: b } }), o = (h.match(/<g[ >]/g) || []).length; assert.strictEqual(o, (h.match(/<\/g>/g) || []).length, "a group is not closed: " + a + b); assert.ok(!/\bid=/.test(h), a + b); }
});
test("gifts: the first one is a hat, the others are tickets or a freeze, and every unit has its stamp", () => {
  const P = t.blank(); t.setP(P); assert.strictEqual(t.chestGift("ps").own, "h:cap"); P.own["h:cap"] = 1; for (const id of toolIds) { const g = t.chestGift(id); assert.ok(g.fz || (g.tix >= 15 && g.tix <= 30), id); assert.deepStrictEqual(JSON.stringify(g), JSON.stringify(t.chestGift(id))); }
  for (const u of UNITS) assert.ok(t.stampHTML(u).includes(u.title.slice(0, 4)), u.id);
  const a = t.blank(), b = t.blank(); a.u = 2; a.tix = 5; a.own = { "c:mint": 1 }; b.tix = 40; b.own = { "h:cap": 1 }; b.wear = { h: "cap" }; b.stp = { u1a: 9 }; const n = t.merge(a, b); assert.ok(n.tix === 40 && n.own["c:mint"] && n.own["h:cap"] && n.wear.h === "cap" && n.stp.u1a === 9);
  const bad = t.migrate({ v: 2, tix: "x", own: [1], wear: 5 }); assert.ok(bad.tix === 0 && !Array.isArray(bad.own) && typeof bad.wear === "object");
});
test("the bridge: sentences that were learned, from short to long", () => {
  const P = t.blank(); t.setP(P); for (const u of UNITS) { P.cu = u.id; u.tools.forEach(x => { P.les[x.id] = { d: 15, t: 1 }; P.mem[x.id] = { b: 0, d: 1e6, n: 0, u: 1 }; });
    const B = t.bridgeItems(); assert.ok(B.length >= 8 && B.length <= 12, u.id + ": " + B.length); assert.strictEqual(new Set(B.map(x => x.key)).size, B.length); const L = B.map(x => t.words(x.src.e).length); assert.ok(L.every((x, i) => !i || x >= L[i - 1]), u.id); assert.ok(B.every(x => t.uIdx(t.unitOf(x.t).id) <= t.uIdx(u.id))); }
});
test("the end of a round: the streak and the goal are celebrated once a day, and tickets come with them", () => {
  const P = t.blank(); t.setP(P); P.goal = 2; t.rollDay(); P.days = [t.today()]; P.daily.sess.lesson = 1; let L = t.posts([]); assert.strictEqual(L.map(x => x.k).join(), "streak"); P.daily.sess.lesson = 2; const n = P.tix; L = t.posts([{ k: "level", t: "x", d: "y" }]); assert.strictEqual(L.map(x => x.k).join(), "goal,level"); assert.strictEqual(P.tix, n + 10); assert.strictEqual(t.posts([]).length, 0);
});
test("every activity has the same ending, and it brings tickets, points and the next station", () => {
  const P = t.blank(); t.setP(P); t.rollDay(); P.days = [t.today()]; P.tix = 10; const x0 = P.xp; t.addXP(40); t.takeCel();
  const F = t.wrapUp({ h: "סוף", sub: "נושא", n: [[6, "תשובות"]], tix: 8, x0, again: ["שוב", 'data-act="sixty"'] }); assert.ok(F.tix === 8 && F.xp === 40 && P.tix === 18);
  P.daily.sess.scene = 2; const h = t.vEnd(); assert.ok(/class="trol/.test(h) && /class="btn cta"/.test(h) && h.includes('data-cu="8"') && !/undefined|NaN/.test(h), h.slice(0, 300));
  assert.strictEqual(t.getPOST().map(x => x.k).join(), "streak,goal", "a conversation that completes the daily goal is celebrated"); const n = P.tix; t.vEnd(); assert.strictEqual(P.tix, n, "drawn again, it gives nothing again");
});
test("every button on every screen has an action", () => {
  const src = FILES.concat("main.js").map(f => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n"), main = fs.readFileSync(path.join(SRC, "main.js"), "utf8");
  const acts = new Set([...src.matchAll(/data-act=\\?"([a-z0-9]+)/g)].map(m => m[1])), cases = new Set([...main.matchAll(/case '([a-z0-9]+)'/g)].map(m => m[1]));
  assert.deepStrictEqual([...acts].filter(a => !cases.has(a)), []); assert.ok(acts.size > 80);
});
test("quests: every one opens what it asks for, and counts what the lessons really use", () => {
  const P = t.blank(); t.setP(P); for (const q in t.QUESTS) { const Q = t.QUESTS[q]; assert.ok(/data-act="/.test(Q.go()), q); assert.strictEqual(Q.v(Object.assign({ correct: 0, spoken: 0, mine: 0, clear: 0 }, { types: {}, sess: {} })), 0, q); }
  assert.strictEqual(t.QUESTS.speak3.v({ types: { say: 2, flow: 1 }, sess: {} }), 3); assert.strictEqual(t.QUESTS.tiles4.v({ types: { tiles: 1, htiles: 1, wag: 2 }, sess: {} }), 4);
  t.rollDay(); P.daily.q = ["correct15", "spoken5", "speed"]; t.rollDay(); assert.strictEqual(P.daily.q.join(), "correct15,spoken5", "a quest of an old version does not block the day");
  P.daily.q = ["talk"]; P.daily.sess.talk = 1; const n = P.tix; t.achCheck(true); t.rollDay(); t.addXP(0); assert.ok(t.questsHTML().includes('data-act="talk"')); assert.strictEqual(P.tix, n);
});
test("the practice screen holds everything that was in the lab, once, and nothing that was replaced", () => {
  const P = t.blank(); t.setP(P); P.cu = "u3"; P.read.dur = 1; const all = Object.keys(t.PSHELF).map(k => t.PSHELF[k][1]().join("")).join("");
  for (const x of ["#sounds", "#listen", "#compass", "#ladder", "#mine", "#glossary", 'data-act="sixty"', 'data-act="talk"', 'data-mode="trans"', 'data-mode="timeline"', 'data-mode="chunks"', 'data-mode="real"', 'data-mode="weak"']) assert.strictEqual(all.split(x).length - 1, 1, x);
  for (const x of ["#debate", "#record", "#story", "#words", "#place", 'data-mode="voc"', 'data-mode="words"']) assert.ok(!all.includes(x), "a removed part is still on the practice screen: " + x);
  const h = t.vPractice(); assert.ok(!/undefined|NaN|כוכב|עצמאות/.test(h) && !h.includes('data-mode="speed"') && !h.includes("#lab"), "an old part is still on the screen");
  P.lst = {}; const a = t.nextTalk(); P.lst[a] = 1; assert.notStrictEqual(t.nextTalk(), a);
});
test("the unit test covers every tool, opens the unit for someone who knows it, and needs 80%", () => {
  for (const u of UNITS) { t.setP(t.blank()); const g = t.gateItems(u); assert.ok(g.length >= 8 && g.length <= 13, u.id + ": " + g.length); for (const x of u.tools) assert.ok(g.filter(y => y.t === x.id).length >= 3, u.id + " " + x.id); assert.ok(g.filter(y => y.type === "speak").length === u.tools.length, u.id); }
  const P = t.blank(); t.setP(P); P.cu = "u1b"; t.setS(round({ mode: "gate", uid: "u1b", ok: 7, done: 9 })); assert.strictEqual(t.finishGuided().pass, false); assert.ok(!t.passed("ps") && !P.nd["g:u1b"]);
  t.setS(round({ mode: "gate", uid: "u1b", ok: 8, done: 10 })); const r = t.finishGuided(); assert.ok(r.pass && r.jump && t.passed("ps") && t.passed("psn")); assert.strictEqual(t.curIdx(t.nodesOf(UNITS.find(x => x.id === "u1b"))), -1); assert.ok(r.nu && r.nu.id === "u1g" && P.cu === "u1g" && t.curUnit().id === "u1g", "on to the next unit");
});
test("the test again on the same day does not move the memory forward", () => {
  const P = t.blank(); t.setP(P); const n = t.dayNum(t.today()), run = ok => { t.setS({ mode: "check", tool: "ps", n: 4, ok, done: 8, mem: {}, wrong: [], items: [], log: [] }); t.finishGuided(); };
  run(8); run(8); run(8); assert.ok(P.mem.ps.b === 0 && P.mem.ps.d === n + 1);
  P.mem.ps = { b: 3, d: n + 12, n: 3, u: 1 }; run(8); assert.ok(P.mem.ps.b === 3 && P.mem.ps.d === n + 12); run(2); assert.ok(P.mem.ps.b === 3 && P.mem.ps.d === n + 1);
});
test("a failed test opens nothing, and practised tools are offered the test directly", () => {
  const P = t.blank(); t.setP(P); P.nd["g:u1a"] = 1; P.cu = "u1b"; t.setS({ mode: "check", tool: "ps", n: 4, ok: 5, done: 8, mem: {}, wrong: [], items: [], log: [] });
  assert.strictEqual(t.finishGuided().pass, false); assert.ok(!t.passed("ps"));
  P.tools.ps = { rec: 9, build: 9, say: 9, fast: 0, indep: 0 }; const N = t.nodesOf(t.curUnit()), l = N.find(x => x.tool && !x.done && !x.opt); assert.ok(l.k === "check" && l.tool === "ps" && l.n === 4, JSON.stringify(l));
});
test("a lesson that was stopped is saved and can be rebuilt, and old progress gets the new fields", () => {
  const P = t.blank(); t.setP(P);
  for (const [id, n] of [["be1", 0], ["beq", 1], ["ps", 2], ["pst", 3], ["hedge", 3]]) {
    const items = t.lessonItems(id, n); t.setS({ mode: "lesson", tool: id, n, title: "x", items, i: 3, ok: 1, done: 2, log: [1, 0], re: new Set(["a"]), wrong: [], mem: {} }); t.keepSession();
    const r = t.resumable(); assert.ok(r && r.i === 3 && r.it.length === items.length); assert.ok(r.it.every(x => t.mk(x[0])), id);
  }
  P.res.d = t.dayStr(t.dayNum(t.today()) - 9); assert.strictEqual(t.resumable(), null);
  const old = JSON.parse(fs.readFileSync(path.join(FIX, "progress_v2.json"), "utf8")); const m = t.migrate(JSON.parse(JSON.stringify(old)));
  assert.ok(m.les && m.mem && m.me && m.res === null); assert.strictEqual(JSON.stringify(m.tools.ever), JSON.stringify(Object.assign({}, m.tools.ever, old.tools.ever)));
  const bad = t.migrate({ v: 2, les: [1], mem: { ps: { b: "x" }, psn: { b: 2, d: 5 } }, res: 7 }); assert.ok(!bad.mem.ps && bad.mem.psn.b === 2 && bad.res === null);
});
test("merge keeps the lessons of both sides and the newer memory", () => {
  const a = t.blank(), b = t.blank(); a.u = 2; b.u = 1; a.les.ps = { d: 1, t: 5 }; b.les.ps = { d: 6, t: 3 }; b.les.psn = { d: 1, t: 1 };
  a.mem.ps = { b: 1, d: 10, u: 5 }; b.mem.ps = { b: 3, d: 40, u: 9 }; b.me.ps = "I work."; const m = t.merge(a, b);
  assert.ok(m.les.ps.d === 7 && m.les.psn.d === 1 && m.mem.ps.b === 3 && m.me.ps === "I work.");
});

/* ---------- the answers ----------
   Every answer that is right is marked right, and every answer that is marked wrong is really wrong. */
const ALLQ = () => { const P = TV.blank(); TV.setP(P); const K = [];
  for (const ty of ["gap", "best", "hear", "pq", "time", "chunk", "real", "choose", "trap", "meaning", "v3"]) TV.pool(ty, null).forEach(k => K.push(k));
  win.REAL.forEach((_, i) => K.push("real:" + i)); Object.keys(win.TRIPS).forEach(u => { for (let i = 0; i < 5; i++) K.push(`ty:${u}:${i}`); });
  return [...new Set(K)].map(k => TV.mk(k)).filter(Boolean); };
const askOf = it => { const s = it.src; if (it.type === "leg") return TV.legQ(it); const q = TV.mcqQ(it) || TV.mcqX(it); if (q) return q; return it.type === "v3" ? { opts: TV.v3opts(s), ans: s.pp } : { opts: s.o, ans: s.o[0] }; };
const valOf = o => Array.isArray(o) ? o[0] : o, labOf = o => String(Array.isArray(o) ? o[1] : o).trim().toLowerCase();

test("every question has its right answer once, and no option is written twice or is another way to write the right one", () => {
  let n = 0; for (const it of ALLQ()) { const q = askOf(it), v = Array.from(q.opts, valOf), l = Array.from(q.opts, labOf); n++;
    assert.strictEqual(v.filter(x => x === q.ans).length, 1, it.key + ": " + v); assert.strictEqual(new Set(l).size, l.length, it.key + ": " + l); assert.ok(l.length >= (it.type === "pq" ? 2 : 3), it.key);
    if (it.type === "gap") { for (const x of v) if (x !== q.ans) { const s = TV.sentOf(it.w, it.k, x); for (const a of [it.src.e, ...TV.arr(it.src.a)]) assert.ok(!TV.same(a, s), it.key + " | " + s); } }
    else if (!/^(time|pick)$/.test(it.type) && !/^(pq:rel:3|trap:u1a:11)/.test(it.key)) for (const x of v) if (x !== q.ans && /[a-z]/i.test(x)) assert.ok(!TV.same(q.ans, x), it.key + " | " + x); }
  assert.ok(n > 12000, "only " + n);
});

test("a sentence that is correct English, and fits the Hebrew, is not offered as a mistake", () => {
  const L = []; TV.UNITS.flatMap(u => u.tools).forEach(T => TV.gapKeys(T.id).forEach(k => { const it = TV.mk(k), x = it.w[it.k]; x.o.forEach(([v]) => L.push([k, TV.sentOf(it.w, it.k, v), it.src.e, it.src.h])); }));
  const isPast = w => V3.verbs.some(v => v.p.split(" / ").includes(w)) || /ed$/.test(w);
  const fine = [
    ["the past simple instead of have", (s, e) => { const m = e.match(/\b(I|You|We|They|He|She|It|you|we|they|he|she)'(ve|s) ((?:already|just|never|always|ever|really) )?(\w+)/); return !!m && isPast(m[4]) && !/^(used|tired)$/.test(m[4]) && !/ since /.test(e) && s === e.replace(m[0], m[0].replace("'" + m[2], "")); }],
    ["did with a verb that does not change", s => /^Did .* (come|run|read|put) .*yet\?$/.test(s)],
    ["It is X who…", (s, e) => /\bIt was\b/.test(e) && /\bIt is \S+( \S+)? (who|that) /.test(s)],
    ["asked that I wait", s => /\bask(ed)? that (I|she|he|we|they) /.test(s)],
    ["if I was you", (s, e) => /\bwere\b/.test(e) && /\b(if|wish) (I|he|she|it|that|the \w+) was\b/i.test(s)],
    ["asked if I am free", (s, e) => /\b(was|were|had)\b/.test(e) && /\basked( \w+)? (if|whether) (I|she|he) (am|is|have|has)\b/.test(s)],
    ["I am wondering if…", s => /\bI am wondering\b/.test(s)],
    ["the data show", s => /\bThe (data|team) (are|show|suggest|tell|say)\b/i.test(s)],
    ["what if we wait", s => /\bWhat if (I|we) (wait|tell)\b/.test(s)],
    ["it turns out", s => /\bIt turns out\b/.test(s)],
    ["a study finds", s => /\bstudy finds\b/.test(s)],
    ["can't have done", s => /\bcan't have done\b/.test(s)],
    ["have never, has made, in a story about the past", (s, e) => /\bhad (never|made|left|eaten|grown)\b/.test(e) && !/\b(if|wish|by the time|had I|had we)\b/i.test(e) && /\b(have|has) (never|made|left|eaten|grown)\b/.test(s) && !/\b(by the time|before \w+ \w+|when)\b/i.test(e)],
    ["the store is open, the store opens", s => /^(When is the store open|The store isn't open|The museum doesn't open|Does the store open)/.test(s)],
    ["will be open, will be opening", (s, e) => /\bopened\b/.test(e) && /\bwill be (open|opening)\b/.test(s)],
    ["you have to, you get used to", (s, e) => /'ll (have to|get used|soon get)/.test(e) && /\b(You|We) (have to|get used|soon get)\b/.test(s)],
    ["I take that as a compliment", s => /^I take that as\b/.test(s)],
    ["she's come", s => /\bif she's come\b/.test(s)]];
  const bad = L.flatMap(([k, s, e]) => fine.filter(([, f]) => f(s, e)).map(([n]) => `${k} ${n}: ${s}`)); assert.deepStrictEqual(bad, []);
  /* the passive and the past with "was": the present is offered as a mistake only when the Hebrew or a time word says past */
  L.forEach(([k, s, e, h]) => { if (/\b(was|were)\b/.test(e) && s === e.replace(/\b(was|were)\b/, m => m === "was" ? "is" : "are")) assert.ok(/הי(ה|ו|ית)/.test(h) || /\b(yesterday|ago|last|in (19|20)\d\d|when|while|as|at the time|born|if|wish)\b/i.test(e), k + ": " + s + " | " + h); });
});

test("a pair is asked only from the side of a right sentence, and not when both sentences say the same", () => {
  const bare = h => h.replace(/\([^)]*\)/g, "").replace(/[…\s.,!?״"]/g, ""); let n = 0;
  TV.UNITS.flatMap(u => u.tools).forEach(T => { T.pairs.forEach((p, i) => [0, 1].forEach(s => { const it = TV.mk(`pq:${T.id}:${i}:${s}`); if (p.same) { assert.strictEqual(it, null, T.id + " " + i); return; } if (!it) return; n++; assert.ok(bare(it.src.h), T.id + " " + i + ": " + it.src.h); assert.ok(!/\((שגוי|טעות|לא טבעי)/.test(it.src.h), it.src.h); }));
    for (const k of [0, 1]) assert.ok(TV.mk(TV.pqKey(T.id, k)), T.id); });
  assert.ok(n > 500, "only " + n); assert.strictEqual(TV.mk("pq:svo:0:0").src.e, "I drink coffee.");
});

test("two Hebrew glosses that say the same are the same, unless their remarks tell them apart", () => {
  assert.ok(TV.heSame("בטוח", "בטוח, ודאי") && TV.heSame("ב… (יום)", "ב…") && !TV.heSame("ב… (יום)", "ב… (שעה)") && !TV.heSame("לקנות", "למכור"));
});

test("what did you hear: the options can be told apart by ear", () => {
  assert.ok(TV.sameSound("What should I have done?", "What should I of done?") && TV.sameSound("I used to smoke.", "I use to smoke.") && TV.sameSound("He asked to come.", "He ask to come.") && !TV.sameSound("She works.", "She work.") && !TV.sameSound("I can go.", "I can't go."));
  for (const k of TV.pool("hear", null)) { const it = TV.mk(k); it.o.forEach(o => assert.ok(!TV.sameSound(o, it.src.e), k + ": " + o)); }
});

test("when does it happen: no other time fits the sentence too", () => {
  const clash = { past: ["pasthabit"], pasthabit: ["past"], regret: ["past", "unreal"], dur: ["now"] };
  for (const k of TV.pool("time", null)) { const it = TV.mk(k), q = TV.mcqX(it), v = Array.from(q.opts, valOf); for (const c of clash[q.ans] || []) assert.ok(!v.includes(c), k + ": " + v);
    if (q.ans === "future") assert.ok(/\b(will|won't|shall|might|gonna|going to|\w+ing)\b|'ll\b/i.test(it.src.e), k + ": " + it.src.e); }
  assert.strictEqual(TV.TLRX.future("If you heat ice, it melts."), false); assert.strictEqual(TV.TLRX.habit("I don't feel well."), false); assert.ok(TV.TLRX.habit("She works from home."));
});

test("another right order of the same words is accepted, and a wrong one is not", () => {
  const O = s => Array.from(TV.wOrders(s)), has = (s, x) => assert.ok(O(s).some(y => TV.same(x, y)), s + " → " + JSON.stringify(O(s)));
  has("I worked from home yesterday.", "Yesterday I worked from home."); has("If it rains, we'll stay home.", "We'll stay home if it rains."); has("I'll tell him if I see him.", "If I see him, I'll tell him.");
  has("Could you help me, please?", "Could you please help me?"); has("Turn off the lights, please.", "Please turn the lights off."); has("There's a pool in the hotel.", "In the hotel there's a pool."); has("I've already paid.", "I've paid already."); has("I sometimes cook on the weekend.", "Sometimes I cook on the weekend.");
  for (const s of ["He's at home.", "Do you know when it starts?", "I don't know if he's coming.", "It turned out that the bug was a feature.", "This is the app I use every day.", "I realized that I had left my passport at home.", "What do you do?"]) assert.deepStrictEqual(O(s), [], s);
  const bag = s => TV.words(s).map(w => w.toLowerCase()).sort().join(" "); let n = 0;
  TV.UNITS.flatMap(u => u.tools).forEach(T => T.examples.forEach(e => O(e.e).forEach(x => { n++; assert.strictEqual(bag(x), bag(e.e), e.e + " → " + x); }))); assert.ok(n > 350, "only " + n);
});

test("a typed answer that says the same in other right words is marked right, and a mistake is not", () => {
  const it = (e, h) => ({ src: { e, h } }), yes = (e, h, v) => assert.ok(TV.sayRight(it(e, h), v), `${v} for ${e}`), no = (e, h, v) => assert.ok(!TV.sayRight(it(e, h), v), `${v} for ${e}`);
  yes("I've lost my keys!", "איבדתי את המפתחות!", "I lost my keys"); yes("I've just finished the report.", "הרגע סיימתי את הדוח.", "I just finished the report"); yes("Have you finished yet?", "סיימת כבר?", "Did you finish yet?");
  yes("She said she was busy.", "היא אמרה שהיא עסוקה.", "She said that she was busy"); yes("My kids go to school at eight.", "הילדים שלי הולכים לבית הספר בשמונה.", "At eight my children go to school"); yes("We have to leave at seven.", "אנחנו חייבים לצאת בשבע.", "We must leave at seven");
  yes("Could you help me, please?", "תוכל לעזור לי, בבקשה?", "Can you please help me?"); yes("This is the app I use every day.", "זו האפליקציה שאני משתמש בה כל יום.", "This is the app that I use every day"); yes("If I were you, I'd take the job.", "במקומך, הייתי לוקח את העבודה.", "I'd take the job if I was you");
  no("She has to wake up early tomorrow.", "היא חייבת לקום מוקדם מחר.", "She have to wake up early tomorrow"); no("I'm going to bed.", "אני הולך לישון.", "I'm gonna bed"); no("She's used to working late.", "היא רגילה לעבוד עד מאוחר.", "She used to working late"); no("Did you have a good time?", "נהנית?", "Did you've got a good time?");
  no("I've been working here for three years.", "אני עובד פה כבר שלוש שנים.", "I'm working here for three years"); no("I've known him since first grade.", "אני מכיר אותו מכיתה א׳.", "I knew him since first grade"); no("She works from home.", "היא עובדת מהבית.", "She work from home");
  /* no typical mistake of a sentence is among its right ways */
  const bad = []; TV.UNITS.flatMap(u => u.tools).forEach(T => TV.gapKeys(T.id).forEach(k => { const x = TV.mk(k), w = x.w[x.k]; w.o.forEach(([v]) => { const s = TV.sentOf(x.w, x.k, v); if (TV.sayRight(x, s)) bad.push(`${k}: ${s} | ${x.src.h}`); }); })); assert.deepStrictEqual(bad, []);
});

test("the transformation accepts every right way to say it", () => {
  const all = (k) => { const x = TV.transTask(k); return [x.to.text, ...x.alt]; }, ok = (k, s) => assert.ok(all(k).some(a => TV.same(a, s)), k + ": " + all(k).join(" | "));
  let a = 0; for (const t in TV.TOOL_ENG) for (const k of TV.transKeys(t)) { const x = TV.transTask(k); assert.ok(Array.isArray(x.alt), k); a += x.alt.length;
    if (x.st === "pp" && x.task === "neg") ok(k, x.to.text.replace(/'ve never /, " haven't ").replace(/ has never /, " hasn't ").replace(/\.$/, " before."));
    if (x.st === "pp" && x.task === "q") ok(k, x.to.text.replace(" ever ", " ").replace("?", " before?"));
    if (x.st === "ppc" && (x.task === "neg" || x.task === "q")) ok(k, x.to.text.replace("for long", "for two hours")); }
  assert.ok(a > 50);
});

test("every question Sam asks has a tool, a Hebrew line and an example answer in its own structure, with no remark of the checker", () => {
  const C = win.CHATS, ids = new Set(); assert.ok(C.length >= 10);
  for (const c of C) {
    assert.ok(c.id && !ids.has(c.id), c.id); ids.add(c.id); assert.ok(c.t && c.e && c.d && c.open, c.id); assert.ok(c.q.length >= 6, c.id);
    assert.strictEqual(t.ckRun(c.open).issues.length, 0, c.open);
    for (const q of c.q) {
      const w = c.id + ": " + q.e;
      assert.ok(t.TM[q.t], w + " tool " + q.t); assert.ok(/[א-ת]/.test(q.h) && !/[A-Za-z]{4,}/.test(q.h.replace(/AI/g, "")), w + " Hebrew");
      assert.ok(t.CHWHY[q.t] || t.CHWHY[q.k], w + " has no explanation");
      const r = t.ckRun(q.m); assert.strictEqual(r.issues.length + r.spell.length, 0, w + " model: " + q.m);
      const q2 = t.ckRun(q.e); assert.strictEqual(q2.issues.length + q2.spell.length, 0, w);
      const j = t.chatJudge(q, q.m); assert.ok(j.fit === true || q.nm, w + " model is read as " + j.kind); assert.ok(!j.short, w);
      assert.ok(t.chatLead(q).endsWith("…"), w);
    }
  }
  /* a beginner gets the easy questions, and a topic with too few of them comes as a challenge */
  const meet = C.find(c => c.id === "meet"); const r = t.chatQs(meet); assert.ok(r.q.length >= 4);
});

test("Sam says the answer back in the second person, fixed, and never says back a mistake", () => {
  const q = { k: "ps", t: "ps", m: "I usually get up at seven." };
  const echo = s => { const j = t.chatJudge(q, s), e = t.chatEcho(j.said, j.fixed); return e && e.t; };
  assert.strictEqual(echo("I usually get up at seven."), "you usually get up at seven");
  assert.strictEqual(echo("Yes, I have two brothers and a sister."), "you have two brothers and a sister");
  assert.strictEqual(echo("I'm a teacher. I work with kids."), "you're a teacher");
  assert.strictEqual(echo("My favorite food is pizza."), "your favorite food is pizza");
  assert.strictEqual(echo("I was afraid of the dark."), "you were afraid of the dark");
  assert.strictEqual(echo("Italy is my favorite country."), "Italy is your favorite country");
  assert.strictEqual(echo("I goes to work by bus every day."), "you go to work by bus every day");
  assert.strictEqual(echo("I live here for three years."), "you've lived here for three years");
  assert.strictEqual(echo("I think you will like it."), null);
  assert.strictEqual(echo("Yes, it was."), null);
  const j = t.chatJudge(q, "I goes to work by bus every day."), e = t.chatEcho(j.said, j.fixed);
  assert.ok(e.fix && /<mark class="chfx">go<\/mark>/.test(e.h), e.h);
  /* what Sam says is English that the checker passes */
  ["I usually get up at seven.", "I goes to work.", "No, I've never lost my passport.", "I live here for three years.", "We visited my parents and we had a big dinner."].forEach((s, i) => {
    const r = t.chatReact(t.chatJudge(q, s), q, i); assert.strictEqual(t.ckRun(r.t).issues.filter(x => !x.soft).length, 0, r.t); });
  /* a short answer and an answer in another structure: a reaction only */
  const pq = { k: "pp", t: "ever", m: "Yes, I've been to Italy.", ok: ["past", "was"] };
  assert.ok(t.chatJudge(pq, "Yes, I have.").short); assert.strictEqual(t.chatJudge(pq, "I go to Italy every year.").fit, false);
  assert.strictEqual(t.chatJudge(pq, "Yes, I went to Italy in 2019.").fit, true);
  assert.ok(!/ So /.test(t.chatReact(t.chatJudge(pq, "I go to Italy every year."), pq, 0).t));
});

test("Sam remembers a plan and asks about it in the past, and a name", () => {
  const P = [["I'm going to watch a movie with my wife.", "It was great! I watched a movie with my wife."],
    ["I'm going to go to Eilat with my family next weekend.", "It was great! I went to Eilat with my family."],
    ["I'm meeting a friend for coffee tomorrow.", "It was great! I met a friend for coffee."],
    ["We're going to visit my parents.", "It was great! We visited my parents."],
    ["I'll probably stay home.", "It was great! I stayed home."],
    ["Maybe I'll play games.", "It was great! I had a lot of fun."]];
  for (const [a, b] of P) { assert.strictEqual(t.chatPast(a), b); const r = t.ckRun(b); assert.strictEqual(r.issues.length + r.spell.length, 0, b); }
  for (const c of win.CHATS) for (const q of c.q) if (q.fu) { const p = t.chatPast(q.m); assert.ok(!/had a lot of fun/.test(p), q.m + " → " + p); assert.strictEqual(t.ckRun(p).issues.length, 0, p); }
  assert.strictEqual(t.chatName("My name is Daniel."), "Daniel"); assert.strictEqual(t.chatName("I'm Dan"), "Dan"); assert.strictEqual(t.chatName("dan"), "Dan");
  assert.strictEqual(t.chatName("I am fine"), ""); assert.strictEqual(t.chatName("It's a long story."), "");
  /* a plan from yesterday opens the next conversation */
  const S = sandbox(); const p = S.t.getP(); p.chat = { name: "Dan", plan: { e: "I'm going to watch a movie with my wife", d: Date.now() - 20 * 36e5 }, done: {} };
  S.t.chatBegin("food"); const ch = S.t.getCH(); assert.ok(ch.q[0].cb && /Last time you told me: "I'm going to watch a movie with my wife\."/.test(ch.q[0].e), ch.q[0].e);
  assert.strictEqual(ch.q[0].m, "It was great! I watched a movie with my wife."); assert.ok(/^Hi Dan!/.test(ch.log[0].say)); assert.strictEqual(p.chat.plan, null);
  assert.ok(!ch.q.some(q => q.nm));
});

test("the X-ray splits a text into sentences and names the structures of each part", () => {
  assert.strictEqual(JSON.stringify(t.xrSplit("Hi Dan,\nDr. Smith said it works. Where do you live? שלום לכולם\n- We have been testing it since Monday.\nThanks")), JSON.stringify(["Dr. Smith said it works.", "Where do you live?", "We have been testing it since Monday."]));
  const K = s => JSON.stringify(t.xrKinds(s));
  assert.strictEqual(K("We've been testing the new version since Monday, and most of the bugs have already been fixed."), '["ppc","pp"]');
  assert.strictEqual(K("When we arrived, the movie had already started."), '["ppf","past"]');
  assert.strictEqual(K("The client asked us to add one more feature before the launch."), '["want"]');
  assert.strictEqual(K("If we finish it by Thursday, we'll be able to release on Sunday."), '["if1"]');
  assert.strictEqual(K("Thanks a lot,"), "[]");
  assert.ok(!/and<\/span>/.test(t.xrWords("We have worked here since Monday, and it is fine.")));
});

test("every mistake of the X-ray is one the checker fixes back to the sentence of the text, and the practice of each sample is complete", () => {
  const N = s => s.toLowerCase().replace(/[.!?]+$/, "");
  for (const x of t.XRSAMPLES) {
    const R = t.xrRead(x.e); assert.ok(R.S.length >= 6, x.t);
    for (const y of R.S) { assert.strictEqual(t.ckRun(y.s).issues.filter(i => !i.soft).length, 0, y.s); }
    const D = t.xrDrill(R.S), ty = new Set(D.map(d => d.t)); assert.ok(D.length >= 5 && ty.size === 3, x.t + ": " + D.map(d => d.t));
    for (const d of D) {
      if (d.t === "fix") { const r = t.ckRun(d.bad); assert.ok(r.issues.some(i => !i.soft) && r.fixed, d.bad); assert.ok(d.spot.length > 0 && d.why, d.bad); }
      if (d.t === "kind") { assert.strictEqual(new Set(d.opts).size, 3); assert.ok(d.opts.includes(d.k)); d.opts.forEach(k => assert.ok(t.GPSNAME[k], k)); }
      if (d.t === "ord") { assert.strictEqual(d.Q.join(" "), d.s.replace(/[.!?]+$/, "")); assert.ok(d.sh.some((v, i) => v !== i)); }
    }
  }
  /* over the course: the mistake is always found, and there is always a place to tap */
  const ok = []; for (const u of t.UNITS) for (const tl of u.tools) (tl.examples || []).slice(0, 4).forEach(e => { if (e && typeof e.e === "string") ok.push(e.e); });
  let n = 0;
  for (const s of ok.slice(0, 1500)) for (const b of t.xrBreak(s)) { n++; assert.ok(t.xrSpot(b.bad, s).length > 0, b.bad); assert.notStrictEqual(N(b.bad), N(s)); }
  assert.ok(n > 100, "only " + n + " mistakes");
  /* a sentence that already has a mistake gets no other one */
  assert.strictEqual(t.xrBreak("She work from home.").length, 0);
});

test("every tool of the course is in an ability, and every ability says something true", () => {
  const A = win.ABIL, seen = new Set(), ids = new Set();
  for (const a of A) {
    assert.ok(a.id && !ids.has(a.id) && /[א-ת]/.test(a.t) && a.tools.length, a.id); ids.add(a.id);
    a.tools.forEach(id => { assert.ok(t.TM[id], a.id + ": no tool " + id); seen.add(id); });
    const r = t.ckRun(a.e); assert.strictEqual(r.issues.filter(x => !x.soft).length + r.spell.length, 0, a.e);
  }
  const miss = Object.keys(t.TM).filter(id => id !== "v3" && t.TU[id] && !seen.has(id)); assert.deepStrictEqual(miss, []);
});

test("a structure climbs the ladder: understands, builds, says, flows", () => {
  const S = sandbox(), x = S.t, P = x.getP(); const id = "pc";
  P.tools[id] = { rec: 0, build: 0, say: 0, fast: 0 }; assert.strictEqual(x.flLv(id), 0);
  P.tools[id].rec = 4; assert.strictEqual(x.flLv(id), 1);
  P.tools[id].build = 5; assert.strictEqual(x.flLv(id), 2);
  P.tools[id].say = 5; assert.strictEqual(x.flLv(id), 3);
  P.tools[id].fast = 5; P.rt[id] = "1111111111"; assert.strictEqual(x.flLv(id), 4);
  P.rt[id] = "1010000000"; assert.strictEqual(x.flLv(id), 3);
  /* an own sentence is building */
  P.tools.gt = { rec: 4, build: 0, say: 0, fast: 0 }; assert.strictEqual(x.flLv("gt"), 1);
  x.getMine().push({ id: "m1", he: "x", en: "I'm going to visit my parents.", tool: "gt" }); assert.strictEqual(x.flLv("gt"), 2);
  /* a step up anywhere is kept for the coach */
  x.rollDay(); P.tools.wil = { rec: 4, build: 4, say: 0, fast: 0 };
  const it = x.mk(x.TM.wil.examples.map((e, i) => "tiles:wil:" + i)[0]); x.rec(it, true);
  assert.strictEqual(x.flLv("wil"), 2); assert.ok(P.daily.flup.some(([k, l]) => k === "wil" && l === 2), JSON.stringify(P.daily.flup));
  /* evidence from a conversation */
  P.tools.can = { rec: 4, build: 5, say: 4, fast: 0 }; x.flBump("can", "say"); assert.strictEqual(x.flLv("can"), 3);
  assert.ok(x.flScore() > 0 && x.flScore() <= 100);
});

test("the coach writes a day: the next lesson, a round that pushes the right structures one step, and a talk", () => {
  const S = sandbox(), x = S.t, P = x.getP();
  P.cu = "u2a"; P.nd["g:u1f"] = 1; x.missionOf("w1").done = 1; /* World 1 is passed, so u2a is open */ ["be1", "beq", "ps", "psn", "doq", "whq", "thr", "hv", "can"].forEach(id => { P.mem[id] = { b: 2, d: x.dayNum(x.today()) + 5 }; P.tools[id] = { rec: 8, build: 6, say: id === "ps" ? 6 : 1, fast: 0 }; });
  x.rollDay(); const st = x.coachSteps(), ks = st.map(s => s.k);
  assert.ok(ks.includes("learn") && ks.includes("climb") && ks.includes("talk"), ks.join(","));
  const learn = st.find(s => s.k === "learn"); assert.ok(/data-act="lesson" data-tool="pst"/.test(learn.attr), learn.attr);
  const tg = x.coachDay().tg; assert.ok(tg.length >= 2); tg.forEach(id => { const l = x.flLv(id); assert.ok(l >= 1 && l <= 3, id + " " + l); });
  assert.strictEqual(JSON.stringify(x.coachSteps().map(s => s.k)), JSON.stringify(ks), "the day changed");
  const items = x.coachItems(tg); assert.ok(items.length >= 6, "only " + items.length);
  items.forEach(it => assert.ok(tg.includes(it.t), it.key));
  /* a structure that is said already gets speaking, one that is only understood gets building */
  /* the round is random: four rounds together */
  const four = id => [0, 1, 2, 3].flatMap(() => x.coachItems([id])).filter(i => i.type !== "fixit");
  const sp = four("ps"), bl = x.coachItems(["thr"]);
  assert.ok(sp.filter(i => /^(speak|trans|chain)$/.test(i.type)).length >= sp.length / 2, sp.map(i => i.type).join(","));
  P.tools.thr = { rec: 8, build: 0, say: 0, fast: 0 };
  const bl2 = four("thr"); assert.ok(bl2.filter(i => /^(tiles|htiles|wag|gap|trap|pick|choose)$/.test(i.type)).length >= bl2.length / 2, bl2.map(i => i.type).join(","));
});

test("the checker names the kind of every mistake, and its fixes go to the end", () => {
  const d = JSON.parse(fs.readFileSync(path.join(__dirname, "fixtures", "checker.json"), "utf8")); let all = 0, misc = 0;
  for (const [s] of d.bad) for (const x of t.ckRun(s).issues.filter(i => !i.soft)) { const k = t.ckKind(x); assert.ok(t.CKK[k], s + " → " + k); all++; if (k === "misc") misc++; }
  assert.ok(misc / all < 0.06, misc + " of " + all + " without a kind");
  const K = x => t.ckKind(t.ckRun(x).issues.find(i => !i.soft));
  assert.strictEqual(K("She work in a bank."), "s3"); assert.strictEqual(K("I'm teacher."), "art"); assert.strictEqual(K("Yesterday I go to the beach."), "past");
  assert.strictEqual(K("I can to swim."), "modal"); assert.strictEqual(K("If it will rain, we'll stay home."), "if"); assert.strictEqual(K("He speaks English good."), "adv");
  for (const s of t.CKSAMPLES) { const R = t.ckRead(s); assert.ok(R.real + R.sp + R.R.reduce((a, x) => a + x.tone.length, 0) > 0, s); }
  const s = "I live in Gedera since three years and I very like it.", f = t.ckRead(s).R[0];
  assert.strictEqual(t.ckApply(s, f.r.issues.find(i => i.from === "very")), "I live in Gedera since three years and I really like it.");
});

test("professional wording: a better way that the checker passes, and none where the sentence is already fine", () => {
  const W = x => t.ckTone(x).map(y => y.full);
  assert.ok(W("Send me the report ASAP.").includes("Could you send me the report ASAP, please?"));
  assert.ok(W("Send me the report ASAP.").includes("Send me the report as soon as possible."));
  assert.strictEqual(JSON.stringify(W("I need you to check it.")), '["Could you please check it?"]');
  assert.strictEqual(JSON.stringify(W("I want a coffee.")), '["I\'d like a coffee."]');
  assert.strictEqual(W("Please send me the file.").length, 0); assert.strictEqual(W("Could you check it, please?").length, 0);
  for (const x of ["Hey, the results are very good.", "As I said, you are wrong.", "Sorry for the late answer.", "We're gonna need more time."]) for (const y of t.ckTone(x)) assert.strictEqual(t.ckRun(y.full).issues.filter(i => !i.soft).length, 0, y.full);
});

test("the learner's mistakes are counted by kind, once a day for a text, and every kind has a workout of real sentences", () => {
  const S = sandbox(), x = S.t, P = x.getP(); x.rollDay();
  ["She work in a bank.", "He go to work.", "She work in a bank.", "I can to swim."].forEach(s => x.ckLog(x.ckRun(s)));
  assert.strictEqual(P.ckd.k.s3.n, 2); assert.strictEqual(P.ckd.k.modal.n, 1); assert.strictEqual(JSON.stringify(x.ckTop()), '["s3","modal"]');
  assert.strictEqual(P.ckd.k.s3.ex[0].f, "He goes to work."); assert.strictEqual(P.ckd.k.s3.ex[0].a, "go");
  /* the own sentence first, then sentences of the course with the same mistake put in */
  const L = x.ckDrillItems("s3"); assert.ok(L.length >= 4 && L[0].own, L.map(i => i.bad).join(" | "));
  for (const k of Object.keys(t.CKX)) {
    const D = t.ckDrillItems(k, 6); assert.ok(D.length >= 3, k + ": " + D.length);
    for (const it of D) {
      const r = t.ckRun(it.bad); assert.ok(r.issues.some(i => !i.soft && t.ckKind(i) === k) || r.issues.some(i => !i.soft), k + ": " + it.bad);
      assert.strictEqual(t.ckRun(it.good).issues.filter(i => !i.soft).length, 0, it.good);
      assert.ok(t.ckOk(it.good, it) && !t.ckOk(it.bad, it), it.bad);
    }
  }
});

test("the checker inside the path: every result marks the mistakes in place, and lessons and warm-ups fix typical mistakes", () => {
  const r = t.ckRun("She work in a bank since three years.");
  const h = t.ckHTML(r, { note: false }).replace(/&#39;/g, "'").replace(/&#x27;/g, "'"); assert.ok(/class="ckm real">work</.test(h) && /class="ckm real">since</.test(h), h.slice(0, 300));
  assert.ok(h.includes("She's worked in a bank for three years.") || h.includes("She has worked in a bank for three years."), "the fix does not go to the end: " + t.ckEnd(r));
  assert.ok(h.includes(t.CKK.s3[0]), "no kind on the mistake");
  const self = t.ckHTML(r, { note: false, mini: 1, self: 1 }); assert.ok(!/works/.test(self) && !/נשמע נכון/.test(self), "the second try shows the answer");
  /* every tool with a typical mistake has fix-it steps in its lesson "להבחין", and the same key gives the same sentence */
  let n = 0;
  for (const id of Object.keys(t.TCK)) {
    if (!t.TM[id]) continue; const L = t.lessonItems(id, 2), F = L.filter(i => i.type === "fixit"); if (F.length) n++;
    assert.ok(L.length >= 9 && L.length <= 13, id + ": " + L.length);
    for (const it of F) {
      const again = t.mk(it.key); assert.strictEqual(again.bad, it.bad, it.key);
      assert.ok(t.ckRun(it.bad).issues.some(x => !x.soft), it.bad); assert.strictEqual(t.ckRun(it.good).issues.filter(x => !x.soft).length, 0, it.good);
      assert.ok(it.spot.length > 0 && it.why && t.ckOk(it.good, it) && !t.ckOk(it.bad, it), it.key);
    }
  }
  assert.ok(n >= 20, "only " + n + " tools have fix-it steps");
  /* the warm-up brings the learner's own mistakes back, to fix */
  const S = sandbox(), x = S.t, P = x.getP(); x.rollDay(); x.ckLog(x.ckRun("My brother work in Haifa."));
  const W = x.fxWarm(2); assert.ok(W.length === 1 && /^fixit:own:/.test(W[0]), JSON.stringify(W));
  const it = x.mk(W[0]); assert.strictEqual(it.good, "My brother works in Haifa."); assert.ok(it.own);
});

test("a fix of the mistake is a fix: not the wrong word taken out, and the rule of the second try is the rule of this mistake", () => {
  const g = { bad: "He go to the gym three times a week.", good: "He goes to the gym three times a week." };
  for (const [v, ok] of [["He to the gym three times a week.", 0], ["He goes to gym three times a week.", 0], ["he goes to the gym 3 times a week", 1], ["He goes to the gym three times a week.", 1]]) assert.strictEqual(t.ckOk(v, g), !!ok, v);
  const d = { bad: "He don't respond to emails on weekends.", good: "He doesn't respond to emails on weekends." };
  assert.ok(t.ckOk("He does not respond to emails on weekends.", d) && !t.ckOk("He respond to emails on weekends.", d));
  const p = { bad: "I live in Gedera since three years.", good: "I've lived in Gedera for three years." };
  assert.ok(t.ckOk("I have been living in Gedera for three years.", p) && !t.ckOk("I live in Gedera for three years.", p));
  assert.ok(t.ckOk("I watched a great movie last week.", { bad: "I see a great movie last week.", good: "I saw a great movie last week." }));
  /* every fix-it step: the wrong word taken out is no fix */
  for (const id of Object.keys(t.TCK)) {
    if (!t.TM[id]) continue;
    t.TM[id].examples.forEach((e, i) => {
      const it = t.mk("fixit:" + id + ":" + i); if (!it) return; const W = it.bad.split(/\s+/), cut = W.filter((w, j) => !it.spot.includes(j)).join(" ");
      if (cut.toLowerCase().replace(/[.!?]/g, "") !== it.good.toLowerCase().replace(/[.!?]/g, "")) assert.ok(!t.ckOk(cut, it), it.bad + " → " + cut);
    });
  }
  /* the hint is the rule of this very mistake, without the fixed sentence */
  const hint = s => { const r = t.ckRun(s), x = r.issues.find(i => !i.soft); return t.ckHint(x, s) };
  const q = hint("Do you know where is the station?"); assert.ok(/סדר של משפט רגיל/.test(q) && !/the station is/.test(q), q);
  const v = hint("I very like music."); assert.ok(/really/.test(v) && !/I really like/.test(v), v);
  const pst = hint("Yesterday I go to the beach."); assert.ok(/בעבר/.test(pst) && !/went/.test(pst), pst);
  const b = hint("It's the most big city."); assert.ok(!/biggest/.test(b), b);
  for (const [s] of require("./fixtures/checker.json").bad) { const r = t.ckRun(s); r.issues.filter(i => !i.soft && t.canon(i.from)[0] !== t.canon(i.to)[0]).forEach(i => { const h = t.ckHint(i, s); assert.ok(h && h.length > 10 && !h.includes(t.ckEnd(r).replace(/[.!?]$/, "")), s + " → " + h) }) }
});

/* ---------- the sentence generator (gen.js, content_gen.js) ---------- */
test("the generator's material: every Hebrew form of every verb is in its place, and every pair of an 'if' sentence is found", () => {
  const G = t.GEN; assert.ok(G.VL.length >= 60 && G.SL.length >= 15, "verbs " + G.VL.length + ", people " + G.SL.length);
  assert.strictEqual(new Set(G.VL.map(v => v.id)).size, G.VL.length, "verb ids"); assert.strictEqual(new Set(G.SL.map(v => v.id)).size, G.SL.length, "people ids");
  G.VL.forEach(V => {
    assert.strictEqual(V.pr.length, 3, V.id + ": present"); assert.ok(/^ל/.test(V.inf), V.id + ": infinitive");
    if (V.pa) { const a = V.pa; assert.ok(a.length === 7 && /תי$/.test(a[0]) && /ת$/.test(a[1]) && /ה$/.test(a[3]) && /נו$/.test(a[4]) && /תם$/.test(a[5]) && /ו$/.test(a[6]), V.id + ": past " + a.join(" ")); }
    if (V.fu) { const a = V.fu; assert.ok(a.length === 7 && a[0][0] === "א" && a[1][0] === "ת" && a[2][0] === "ת" && /י$/.test(a[2]) && a[3][0] === "י" && a[4][0] === "נ" && a[5][0] === "ת" && /ו$/.test(a[5]) && a[6][0] === "י" && /ו$/.test(a[6]), V.id + ": future " + a.join(" ")); }
    assert.ok(V.o.length >= 3, V.id + ": objects");
    V.o.forEach(o => assert.ok(/^[A-Za-z]/.test(o.e) && /[\u0590-\u05FF]/.test(o.h) && !/[=|;"]/.test(o.e + o.h), V.id + ": " + JSON.stringify(o)));
  });
  G.PAIRS.forEach((p, i) => p.forEach(x => assert.ok(x[0] && x[1] >= 0, "pair " + i + ": the verb or its object is not in GEN_VERBS")));
  t.GENIDS.forEach(k => { assert.ok(t.GENF[k] && t.GENF[k].length, k + ": forms"); t.GENF[k].forEach(f => assert.ok(t.TM[t.genTool(k, f)], k + " " + f + ": tool " + t.genTool(k, f))); });
});
test("the generator: tens of thousands of sentences, every structure has hundreds, and a key always builds the same sentence", () => {
  let all = 0; t.GENIDS.forEach(k => { const n = t.genCount(k); assert.ok(n >= 200, k + ": " + n); all += n; });
  assert.ok(all > 60000 && all < 200000, "sentences: " + all);
  /* the fixture keeps the Hebrew and the English of sentences of every structure and form: a key in the review must not change */
  const F = JSON.parse(fs.readFileSync(path.join(FIX, "gen.json"), "utf8")); assert.ok(F.length >= 120);
  const seen = new Set();
  F.forEach(([key, he, en]) => { const it = t.mk(key); assert.ok(it, "no sentence for " + key); assert.strictEqual(it.src.h, he, key); assert.strictEqual(it.src.e, en, key); assert.strictEqual(it.type, "speak"); seen.add(key.split(":")[1] + key.split(":")[2]); });
  t.GENIDS.forEach(k => t.GENF[k].forEach(f => assert.ok(seen.has(k + f), "the fixture has no " + k + " " + f)));
  for (const bad of ["gen:ps:+:nobody:work:0:0:0", "gen:ps:+:she:nothing:0:0:0", "gen:zz:+:she:work:0:0:0", "gen:ps:+:she:work:99:0:0", "gen:pc:+:she:know:0:0:0", "gen:ever:+:she:work:0:0:0", "gen:ps:+:boss:sleep:3:0:0", "gen:ps"]) assert.strictEqual(t.mk(bad), null, bad);
});
test("the generator: no remark of the checker on a generated sentence, a reason for each, natural marks, and every word can be tapped", () => {
  const bad = [], words = new Set(); let n = 0;
  t.GENIDS.forEach(k => { let i = 0; t.genEach(k, key => { if (i++ % 5) return; n++; const it = t.genMk(key), s = it.src;
    assert.ok(/[.?)]$/.test(s.h) && /^[\u0590-\u05FF]/.test(s.h) && !/undefined|null|["'—]|\s\s|\s[.,?]/.test(s.h), key + ": " + s.h);
    assert.ok(/^[A-Z].*[.?]$/.test(s.e) && !/undefined|null|\s\s|\s[.,?]/.test(s.e), key + ": " + s.e);
    assert.ok(/\?$/.test(s.e) === /\?$/.test(s.h.replace(/ \(.*\)$/, "")), key + ": a question in one language only");
    assert.ok(s.n && s.n.length >= 35 && !/V2|V3|מושא|מודאל/.test(s.n), key + ": the reason");
    assert.ok(!s.a.includes(s.e) && new Set(s.a).size === s.a.length, key + ": the other right ways");
    [s.e].concat(s.a).forEach(x => { const r = t.ckRun(x); if (r.issues.some(y => !y.soft) || r.spell.length) bad.push(x + "  →  " + r.issues.map(y => y.from + " → " + y.to).join("; ")); x.replace(/[A-Za-z']+/g, w => { words.add(w); return w; }); }); }); });
  assert.ok(n > 12000, "checked " + n);
  assert.deepStrictEqual(bad.slice(0, 8), [], bad.length + " generated sentences got a remark");
  t.GEN.VL.forEach(V => V.o.forEach(o => o.e.split(" ").forEach(w => words.add(w)))); t.GEN.HAVE.concat(t.GEN.BE).forEach(o => o.e.split(" ").forEach(w => words.add(w)));
  assert.deepStrictEqual([...words].filter(w => !t.dxFind(w)), [], "words without Hebrew in the tap dictionary (content_dict.js)");
});
test("the generator: who and the verb agree in both languages", () => {
  const he = k => t.genMk(k).src.h, en = k => t.genMk(k).src.e;
  assert.strictEqual(en("gen:ps:+:she:drink:0:1:0"), "She drinks coffee every morning."); assert.strictEqual(he("gen:ps:+:she:drink:0:1:0"), "היא שותה קפה כל בוקר.");
  assert.strictEqual(en("gen:ps:-:par:work:0:3:0"), "My parents don't work from home on Sundays.");
  assert.strictEqual(en("gen:ps:+:she:leave:0:8:0"), "She usually leaves the office at five."); assert.strictEqual(he("gen:ps:+:she:leave:0:8:0"), "היא בדרך כלל יוצאת מהמשרד בחמש.");
  assert.strictEqual(en("gen:ps:qw:dana:work:0:0:0"), "Where does Dana work?"); assert.strictEqual(en("gen:ps:qa:she:eat:0:1:0"), "What does she eat every morning?");
  assert.strictEqual(en("gen:past:+:i:send:0:0:0"), "I sent the email yesterday."); assert.strictEqual(he("gen:past:+:i:send:0:0:0"), "אתמול שלחתי את המייל.");
  assert.strictEqual(he("gen:past:?:youf:send:0:0:0"), "שלחת את המייל אתמול?"); assert.strictEqual(en("gen:past:?:youp:send:0:0:0"), "Did you send the email yesterday?");
  assert.strictEqual(en("gen:pc:+:boss:write:0:0:0"), "My boss is writing emails right now.");
  assert.strictEqual(en("gen:ever:-:we:eat:4:0:0"), "We've never eaten sushi."); assert.strictEqual(he("gen:ever:-:we:eat:4:0:0"), "אף פעם לא אכלנו סושי.");
  assert.strictEqual(en("gen:yet:-:dana:send:1:0:0"), "Dana hasn't sent the report yet.");
  assert.strictEqual(en("gen:dur:+:i:wait:0:3:0"), "I've been waiting for the bus for twenty minutes."); assert.strictEqual(he("gen:dur:+:i:wait:0:3:0"), "אני מחכה לאוטובוס כבר עשרים דקות.");
  assert.strictEqual(en("gen:dur:qh:you:live:1:0:0"), "How long have you been living in Haifa?");
  assert.strictEqual(en("gen:if1:+:dana:p0:0:0:0"), "If Dana misses the bus, she'll arrive late."); assert.strictEqual(he("gen:if1:+:dana:p0:0:0:0"), "אם דנה תפספס את האוטובוס, היא תגיע באיחור.");
  assert.strictEqual(en("gen:if3:+:i:p3:0:0:0"), "If I had saved money, I would have bought a new car.");
  assert.strictEqual(en("gen:want:?:you:check:0:0:0"), "Do you want me to check the numbers?"); assert.strictEqual(he("gen:want:?:you:check:0:0:0"), "אתה רוצה שאני אבדוק את המספרים?");
  assert.strictEqual(he("gen:should:+:par:sell:0:0:0"), "כדאי להורים שלי למכור את הרכב."); assert.strictEqual(he("gen:hv:-:dana:have:2:0:0"), "לדנה אין כלב.");
  /* the Hebrew of the course: in the middle of it is a plain past with a note, a state that is over is a plain past, a habit that is over is הייתי + the present */
  assert.strictEqual(he("gen:pastc:+:i:cook:0:0:0"), "בישלתי ארוחת ערב כשהתקשרת. (הייתי באמצע)"); assert.strictEqual(en("gen:pastc:+:i:cook:0:0:0"), "I was cooking dinner when you called.");
  assert.strictEqual(he("gen:used:+:she:live:1:0:0"), "פעם היא גרה בחיפה."); assert.ok(/^פעם היא הייתה שותה /.test(he("gen:used:+:she:drink:0:0:0")), he("gen:used:+:she:drink:0:0:0"));
  /* can = knowing how is יודע, and "Do you think you…" speaks to the one it asks about */
  assert.strictEqual(he("gen:can:+:he:build:1:0:0"), "הוא יודע לבנות אוטומציה."); assert.strictEqual(he("gen:can:-:she:find:1:0:0"), "היא לא יכולה למצוא את המפתחות.");
  assert.strictEqual(he("gen:will:?:youf:finish:1:0:0"), "את חושבת שאת תסיימי את הדוח?"); assert.strictEqual(he("gen:will:?:youp:finish:1:0:0"), "אתם חושבים שאתם תסיימו את הדוח?"); assert.strictEqual(he("gen:will:?:you:finish:1:0:0"), "אתה חושב שאתה תסיים את הדוח?");
  assert.strictEqual(he("gen:will:+:i:send:0:0:2"), "אל תדאג, אני אשלח את המייל.");
});
test("the generator says only what was approved: a sentence that is correct but that nobody would say is not built", () => {
  const no = (key, why) => assert.strictEqual(t.genMk(key), null, why + ": " + key), yes = (key, en) => assert.strictEqual((t.genMk(key) || { src: {} }).src.e, en, key);
  /* an object without frames is never used, and an object goes only with the time words of its frame */
  const all = []; t.GENIDS.forEach(k => t.genEach(k, key => all.push(key)));
  const en = new Map(all.map(key => [key, t.genMk(key).src.e])), has = re => [...en.values()].filter(e => re.test(e));
  assert.deepStrictEqual(has(/\bsave[sd]? time\b|\bsaving time\b|the presentation/), []);
  assert.deepStrictEqual(has(/breakfast every evening|on time right now|(Spanish|English|Python) (yesterday|last night|this morning)|sofa every (day|week)/), []);
  yes("gen:ps:+:she:drink:0:1:0", "She drinks coffee every morning."); no("gen:ps:+:she:eat:0:5:0", "breakfast every evening"); no("gen:ps:+:she:leave:0:0:0", "leaves the office at five every day is not in the frame");
  /* a negative in the past and of a plan only where it was expected to happen, and a statement with can only where it says something */
  yes("gen:past:-:dana:send:1:0:0", "Dana didn't send the report yesterday."); no("gen:past:-:she:meet:4:0:0", "didn't meet an old friend"); no("gen:can:+:she:find:1:0:0", "She can find the keys");
  /* people stay in their own world */
  const sp = key => t.genSpec.apply(null, key.split(":").slice(1)), who = key => t.GEN.S[key.split(":")[3]];
  all.forEach(key => { const S = who(key), s = sp(key), k = s.k, O = s.O, m = O && typeof O.m === "string" ? O.m : "", e = en.get(key), q = /^\?|^q/.test(s.f);
    if (/^if/.test(k)) { s.P.forEach(([V, i]) => { const o = V.o[i]; assert.ok(!(S.np && S.p === 7 && !o.m.includes("^")) && !(/[wc]/.test(S.cx) && (o.m.includes("&") || V.fl.includes("P"))) && !(S.p >= 5 && o.m.includes("1")) && !(S.cx === "c" && !o.m.includes("$")), e); }); return; }
    if (k === "want") { const D = s.S2; assert.ok(!/^(nb|fr)$/.test(S.id) && D.id !== "nb", e); assert.ok(!(/[ho]/.test(S.cx) && /[%$]/.test(m)), e); assert.ok(!(/[ho]/.test(D.cx) && m.includes("%")) && !(/[wc]/.test(D.cx) && !m.includes("$")) && !(D.np && D.p === 7 && !m.includes("^")), e); assert.ok(!q || !/^(i|we)$/.test(S.id), e); return; }
    if (/^(qa|qw)$/.test(s.f)) { assert.ok(S.cx !== "c" && S.id !== "i" && S.id !== "nb" && !(/[wc]/.test(S.cx) && s.V.fl.includes("P")), e); return; }
    assert.ok(!(/[wc]/.test(S.cx) && m.includes("&")), "work with home: " + e); assert.ok(!(/[ho]/.test(S.cx) && m.includes("%")), "home with the office: " + e);
    assert.ok(!(S.cx === "o" && m.includes("<")), "my parents: " + e); assert.ok(!(S.cx === "c" && !m.includes("$")), "the client: " + e);
    if (s.V) assert.ok(!(/[wc]/.test(S.cx) && s.V.fl.includes("P")), "private life: " + e);
    if (k !== "be" && k !== "was" && k !== "durb") assert.ok(!(S.p >= 5 && m.includes("1")), "one person: " + e);
    if (S.np && S.p === 7) assert.ok(m.includes("^"), "a group: " + e); if (S.id === "nb") assert.ok(!/^(pc|pastc|can|must|should|shh|dur)$/.test(k) && (!s.V || /^(live|sell|buy|rent|build|fly|visit|drive|speak|listen|fix|come|work)$/.test(s.V.id)), "our neighbors: " + e);
    /* nobody is told about themselves, and nobody asks about themselves */
    if (S.k === "you" && !q) assert.ok(/^(can|must|should|shh|will|yet|past|going)$/.test(k) && (k !== "past" && k !== "going" || s.f === "-"), "telling you: " + e);
    if (S.id === "i" && q) assert.ok(/^(can|must|should|will)$/.test(k), "asking about myself: " + e);
    if (S.id === "we" && q) assert.ok(!/^(be|ps|pc|was|used|ever|dur|durb)$/.test(k), "asking about us: " + e); });
  no("gen:ps:+:boss:sleep:3:0:0", "my boss on the sofa"); no("gen:ps:+:mgr:talk:0:0:0", "the manager to the manager"); no("gen:want:+:i:check:0:0:0", "I want me");
  no("gen:hv:-:tom:have:1:0:0", "does not have two brothers"); no("gen:hv:+:par:have:1:0:0", "my parents have two brothers"); no("gen:yet:-:par:start:0:0:0", "my parents haven't started a new job"); no("gen:might:+:you:call:1:1:0", "You might call"); no("gen:past:+:par:update:0:0:0", "my parents updated the file"); no("gen:must:+:nb:clean:1:2:0", "our neighbors have to clean the house tomorrow");
  yes("gen:hv:?:we:have:6:0:0", "Do we have time?"); no("gen:hv:?:we:have:2:0:0", "Do we have a dog?"); yes("gen:should:+:you:take:2:0:0", "You should take a break.");
  /* a sentence of the review that can no longer be built leaves the review, and the others stay */
  const P = t.blank(); t.setP(P); P.deck["gen:ps:+:boss:sleep:3:0:0"] = { b: 0, d: 1, u: 1, w: 1 }; P.deck["gen:ps:+:she:drink:0:1:0"] = { b: 0, d: 1, u: 1, w: 1 }; P.deck["ps:0"] = { b: 0, d: 1, u: 1, w: 1 };
  assert.strictEqual(t.genPrune(), 1); assert.strictEqual(Object.keys(P.deck).join(), "gen:ps:+:she:drink:0:1:0,ps:0"); assert.strictEqual(t.genPrune(), 0);
});
test("the generator's answers: the sentence and its other right ways are accepted, and the typical mistakes are not", () => {
  const ok = (key, v) => t.sayRight(t.genMk(key), v);
  const P1 = "gen:ps:+:she:drink:0:1:0"; assert.ok(ok(P1, "she drinks coffee every morning") && ok(P1, "Every morning she drinks coffee."));
  for (const w of ["She drink coffee every morning.", "She is drinking coffee every morning.", "She drinks a coffee every mornings.", "She drank coffee every morning."]) assert.ok(!ok(P1, w), w);
  const N = "gen:ps:-:par:work:0:3:0"; assert.ok(ok(N, "My parents do not work from home on Sundays")); assert.ok(!ok(N, "My parents doesn't work from home on Sundays") && !ok(N, "My parents not work from home on Sundays"));
  const Q = "gen:past:?:youp:send:0:0:0"; assert.ok(ok(Q, "did you send the email yesterday")); assert.ok(!ok(Q, "Did you sent the email yesterday?") && !ok(Q, "You sent the email yesterday?"));
  const E = "gen:ever:-:we:eat:4:0:0"; assert.ok(ok(E, "We have never eaten sushi") && ok(E, "We haven't eaten sushi before.")); assert.ok(!ok(E, "We never ate sushi yesterday") && !ok(E, "We have never ate sushi"));
  const D = "gen:dur:+:i:wait:0:3:0"; assert.ok(ok(D, "I have been waiting for the bus for 20 minutes") || ok(D, "I have been waiting for the bus for twenty minutes")); assert.ok(!ok(D, "I am waiting for the bus for twenty minutes") && !ok(D, "I wait for the bus since twenty minutes"));
  const L = "gen:dur:+:we:live:0:4:0"; assert.ok(ok(L, "We've lived in Tel Aviv for three years.") && ok(L, "We have been living in Tel Aviv for three years"));
  const I = "gen:if1:+:dana:p0:0:0:0"; assert.ok(ok(I, "She'll arrive late if Dana misses the bus.") || ok(I, "If Dana misses the bus she will arrive late")); assert.ok(!ok(I, "If Dana will miss the bus, she will arrive late."));
  const W = "gen:want:?:you:check:0:0:0"; assert.ok(!ok(W, "Do you want that I will check the numbers?") && !ok(W, "Do you want I check the numbers?"));
  const G = "gen:going:+:we:sell:0:1:0"; assert.ok(ok(G, "We are going to sell the car next week") && ok(G, "We're selling the car next week.")); assert.ok(!ok(G, "We going to sell the car next week"));
  const M = "gen:might:+:she:call:1:1:0"; assert.ok(ok(M, "She may call the client tomorrow") && ok(M, "Maybe she will call the client tomorrow")); assert.ok(!ok(M, "She might to call the client tomorrow"));
});
test("a round of the generator: ten new sentences of the chosen structures, counted for their tools, and a miss comes back by its key", () => {
  const P = t.blank(); t.setP(P); assert.strictEqual(JSON.stringify(P.gen), '{"sel":null,"k":{},"n":0}');
  assert.ok(t.genSel().length >= 3, "a new learner gets the first structures");
  P.gen.sel = ["ps", "past", "ever"]; const keys = t.genKeys(null, 10); assert.strictEqual(keys.length, 10); assert.strictEqual(new Set(keys).size, 10);
  keys.forEach(k => { assert.ok(["ps", "past", "ever"].includes(k.split(":")[1]), k); assert.ok(t.genMk(k), k); });
  const items = t.build("gen"); assert.strictEqual(items.length, 10); items.forEach(it => { assert.strictEqual(it.type, "speak"); assert.ok(it.gen && t.TM[it.t] && it.src.e && it.src.h && it.src.n); });
  /* one structure alone still gives a full round, without a sentence twice */
  P.gen.sel = ["if3"]; assert.strictEqual(new Set(t.genKeys(null, 10)).size, 10);
  const it = t.mk("gen:ps:+:she:drink:0:1:0"), say0 = P.tools.ps.say; t.rec(it, true); assert.strictEqual(P.tools.ps.say, say0 + 1); assert.strictEqual(P.gen.k.ps.join(), "1,1");
  const miss = t.mk("gen:past:-:dana:send:1:0:0"); t.rec(miss, false); assert.strictEqual(P.gen.k.past.join(), "0,1"); assert.ok(P.deck[miss.key], "a miss is in the review"); assert.strictEqual(t.mk(Object.keys(P.deck)[0]).src.e, "Dana didn't send the report yesterday.");
  /* a structure that goes badly comes more often than one that goes well */
  P.gen.sel = ["ps", "past"]; P.gen.k = { ps: [10, 10], past: [0, 10] }; let np = 0; for (let i = 0; i < 40; i++) t.genKeys(null, 10).forEach(k => { if (k.split(":")[1] === "past") np++; }); assert.ok(np > 220, "past came " + np + " of 400");
  /* progress from before the generator loads with an empty generator, and the screen opens */
  const old = t.fix(JSON.parse(JSON.stringify(Object.assign({}, t.blank(), { gen: undefined })))); assert.strictEqual(JSON.stringify(old.gen), '{"sel":null,"k":{},"n":0}');
  t.setP(t.blank()); const h = t.vGen(); assert.ok(/מחולל המשפטים/.test(h) && /data-act="gengo"/.test(h) && (h.match(/data-act="gentog"/g) || []).length === t.GENIDS.length);
  assert.ok(Object.keys(t.PSHELF).map(k => t.PSHELF[k][1]().join("")).join("").includes('href="#gen"'), "the practice screen has no tile for the generator");
});
test("the generator's chain: every link is a sentence of the generator, one change away from the sentence before it", () => {
  const P = t.blank(); t.setP(P); P.gen.sel = t.GENIDS.slice();
  let links = 0, forms = 0, structs = 0;
  for (let r = 0; r < 40; r++) { const keys = t.genChainRound(3, 3), C = t.getGENCH();
    assert.ok(keys.length >= 6 && keys.length <= 12, "a round of " + keys.length); assert.strictEqual(new Set(keys).size, keys.length);
    assert.ok(!C[keys[0]], "the first sentence is a new one, with its Hebrew");
    let had = new Set();
    keys.forEach((k, i) => { const it = t.genMk(k); assert.ok(it, k); const c = C[k], b = k.split(":"), kf = b.slice(1, 3).join(); if (!c) had = new Set();
      assert.ok(!had.has(kf), "a structure and form twice in one chain: " + k); had.add(kf); if (!c) return; links++;
      const a = keys[i - 1].split(":");
      assert.strictEqual(c.prev, t.genMk(keys[i - 1]).src.e, k); assert.ok(/^הפעם/.test(c.task) && c.i >= 1 && c.i <= c.n && c.n <= 3, JSON.stringify(c));
      assert.strictEqual(a.slice(3, 6).join(), b.slice(3, 6).join(), "who, the verb and what comes after it stay: " + k);
      assert.ok((a[1] === b[1]) !== (a[2] === b[2]), "one change: " + keys[i - 1] + " → " + k); assert.ok(/^[-+?]$/.test(b[2]), k);
      if (a[1] === b[1]) forms++; else structs++; }); }
  assert.ok(links > 200 && forms > 40 && structs > 40, links + " links: " + forms + " forms, " + structs + " structures");
  /* the links stay inside the structures that were chosen; structures without a chain open all of them */
  P.gen.sel = ["be", "ps", "hv"]; for (let r = 0; r < 10; r++) t.genChainRound(3, 3).forEach(k => assert.ok(["be", "ps", "hv"].includes(k.split(":")[1]), k));
  P.gen.sel = ["dur"]; assert.ok(t.genChainRound(3, 3).length >= 4, "no chain when only have been + ing is chosen");
  assert.deepStrictEqual(Array.from(t.genLinks("gen:if1:+:dana:p0:0:0:0", new Set(["if1", "if2", "if3"]))), ["gen:if2:+:dana:p0:0:0:0", "gen:if3:+:dana:p0:0:0:0"]);
  { const L = t.genLinks("gen:ps:+:she:drink:0:1:0", new Set(["ps"])); assert.ok(L.length === 2 && /^gen:ps:-:she:drink:0:\d:0$/.test(L[0]) && t.genMk(L[0]) && L[1] === "gen:ps:?:she:drink:0:1:0", L.join()); }
  assert.strictEqual(t.genLinks("gen:ps:qa:she:eat:0:1:0", null).length, 0); assert.strictEqual(t.genLinks("gen:will:+:i:send:0:0:2", null).length, 0);
  /* what to change: in the words of the meaning, with the new time word, and saying when the time word goes */
  const sp = k => t.genSpec.apply(null, k.split(":").slice(1)), task = (a, b) => t.genTask(sp(a), sp(b));
  assert.strictEqual(task("gen:ps:+:she:drink:0:1:0", "gen:ps:?:she:drink:0:1:0"), "הפעם כשאלה");
  assert.strictEqual(task("gen:ps:+:she:drink:0:1:0", "gen:ps:-:she:drink:0:7:0"), "הפעם בשלילה, בלי מילת הזמן");
  assert.strictEqual(task("gen:ps:+:she:drink:0:1:0", "gen:past:+:she:drink:0:0:0"), "הפעם זה קרה ונגמר: ״אתמול״");
  assert.strictEqual(task("gen:past:-:i:send:0:0:0", "gen:yet:-:i:send:0:0:0"), "הפעם: עוד לא, בלי מילת הזמן");
  assert.strictEqual(task("gen:past:-:i:send:0:0:0", "gen:going:-:i:send:0:0:0"), "הפעם זו תוכנית: ״מחר״ (עדיין בשלילה)");
  assert.strictEqual(task("gen:if1:+:dana:p0:0:0:0", "gen:if2:+:dana:p0:0:0:0"), "הפעם כדמיון על עכשיו");
  assert.strictEqual(task("gen:be:?:she:be:9:0:0", "gen:was:?:she:be:9:0:0"), "הפעם בעבר: ״אתמול״ (עדיין שאלה)");
  /* the round: a link is a "say it in English" item of the generator, with the sentence before it and the task */
  P.gen.sel = t.GENIDS.slice(); const items = t.build("genx"); assert.ok(items.length >= 6 && !items[0].ch && items.filter(x => x.ch).length >= 3);
  items.forEach((it, i) => { assert.strictEqual(it.type, "speak"); assert.ok(it.gen && it.src.h && it.src.e); if (it.ch) assert.strictEqual(it.ch.prev, items[i - 1].src.e); });
  assert.ok(/data-act="genxgo"/.test(t.vGen()), "the generator's screen has no chain round");
  /* doesn't always is לא תמיד: תמיד לא would be never */
  const na = []; t.genEach("ps", k => { const it = t.genMk(k); if (/n't always/.test(it.src.e)) na.push(it.src.h); }); assert.ok(na.length > 50 && na.every(h => / לא תמיד /.test(h) && !/תמיד לא/.test(h)), na[0]);
});
test("the generator measures how fast an answer starts, quietly: right answers at the first try, by structure", () => {
  const P = t.blank(); t.setP(P); const S = { items: [], i: 0 }; t.setS(S);
  const it = t.mk("gen:ps:+:she:drink:0:1:0"); S.items = [it]; it._t0 = Date.now() - 2500; it._lat = 0; t.genFirst();
  assert.ok(it._lat >= 2500 && it._lat < 5000, "the time to the first letter: " + it._lat); const l = it._lat; it._t0 -= 9000; t.genFirst(); assert.strictEqual(it._lat, l, "only the first letter counts");
  t.rec(it, true); assert.strictEqual(JSON.stringify(P.gen.t), JSON.stringify({ ps: [l, 1] })); assert.strictEqual(JSON.stringify(S.lat), JSON.stringify([["ps", l]]));
  /* not a wrong answer, not a second try, not an answer that waited a minute, and not an answer with no typing at all */
  const w = t.mk("gen:past:+:i:send:0:0:0"); w._lat = 3000; t.rec(w, false); w._re = true; t.rec(w, true);
  const z = t.mk("gen:past:+:i:send:0:0:0"); z._lat = 90000; t.rec(z, true); const n = t.mk("gen:past:+:i:send:0:0:0"); t.rec(n, true);
  assert.ok(!P.gen.t.past && S.lat.length === 1, JSON.stringify(P.gen.t));
  /* a sentence of another kind in the same box is not measured */
  const o = t.mk(t.pool("speak")[0]); S.items = [o]; o._t0 = Date.now() - 1000; t.genFirst(); assert.ok(!o._lat);
  /* the end of the round: the average, and the structures from the slowest */
  S.lat = [["ps", 2000], ["ps", 4000], ["past", 6000]]; const h = t.genLatHTML();
  assert.ok(/<b class="gnsec">4\.0<\/b>/.test(h) && h.indexOf("past simple") > 0 && h.indexOf("past simple") < h.indexOf("present simple") && /<b>6\.0<\/b>/.test(h) && /<b>3\.0<\/b>/.test(h), h);
  S.lat = [["ps", 2000], ["ps", 4000]]; assert.strictEqual(t.genLatHTML(), "", "two answers are not an average");
  t.setS(null);
  /* progress from before the measuring loads as it is */
  assert.strictEqual(JSON.stringify(t.fix(JSON.parse(JSON.stringify(t.blank()))).gen), '{"sel":null,"k":{},"n":0}');
});

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
