/* Content and logic checks for Fluent Quest. No dependencies: node source/tests/test_logic.js
   Loads the content and the pure parts of the app (core, store, speech, ai, practice) in a sandbox with a fake browser. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const SRC = path.join(__dirname, "..", "src"), FIX = path.join(__dirname, "fixtures");
const FILES = ["content_u3.js", "core.js", "store.js", "speech.js", "ai.js", "practice.js"];

function sandbox(stored) {
  const ls = Object.assign({}, stored || {});
  const localStorage = {
    getItem: k => (k in ls ? ls[k] : null), setItem: (k, v) => { ls[k] = String(v); }, removeItem: k => { delete ls[k]; },
    key: i => Object.keys(ls)[i] || null, get length() { return Object.keys(ls).length; }
  };
  const win = { localStorage, addEventListener() { }, FQS: null, location: { hash: "" } };
  const ctx = { window: win, localStorage, document: { querySelector: () => null, querySelectorAll: () => [], body: { classList: { toggle() { } } } },
    navigator: { onLine: true }, addEventListener() { }, setTimeout, clearTimeout, console, Math, Date, JSON, Promise };
  win.window = win; ctx.globalThis = ctx;
  vm.createContext(ctx);
  const code = '"use strict";const APP_VERSION="test";\n' + FILES.map(f => fs.readFileSync(path.join(SRC, f), "utf8")).join("\n") +
    "\nglobalThis.__t={canon,same,bd,distract,v3opts,merge,migrate,blank,fix,deckUpdate,build,pool,mk,transferCode,loadTransfer," +
    "getP:()=>P,setP:x=>{P=x},getMine:()=>MINE,dueKeys,stars,dayNum,today,INT,words,lcs,parseJ,rec};";
  vm.runInContext(code, ctx, { filename: "bundle.js" });
  return { t: ctx.__t, ls, win };
}

let passed = 0, failed = 0;
function test(name, fn) { try { fn(); passed++; } catch (e) { failed++; console.error("FAIL " + name + "\n  " + (e && e.message)); } }

const { t, win } = sandbox();
const U = win.UNIT, TOOLS = win.TOOLS, TRAPS = win.TRAPS, CHOOSE = win.CHOOSE, MEANING = win.MEANING, V3 = win.V3, SCENE = win.SCENE;
const toolIds = TOOLS.map(x => x.id);

/* ---------- content ---------- */
test("every tool is complete and has at least 30 varied examples", () => {
  for (const tool of TOOLS) {
    assert.ok(tool.examples.length >= 30, tool.id + " has " + tool.examples.length + " examples");
    const seen = new Set();
    for (const e of tool.examples) {
      assert.ok(e.e && e.h && e.c, tool.id + ": example missing a field: " + JSON.stringify(e));
      assert.ok(U.ctx[e.c], tool.id + ": unknown context " + e.c);
      assert.ok(!seen.has(e.e), tool.id + ": duplicate example " + e.e); seen.add(e.e);
      for (const a of e.a || []) assert.ok(a !== e.e, "alternative repeats the example: " + a);
    }
    assert.ok(new Set(tool.examples.map(e => e.c)).size >= 6, tool.id + ": fewer than 6 contexts");
    assert.ok(tool.chunks.length >= 6 && tool.sections.length >= 6 && tool.bridges.length >= 5 && tool.pairs.length >= 4, tool.id + ": a lesson part is too short");
    for (const s of tool.sections) assert.ok(s.h && s.p.length, tool.id + ": empty section");
  }
});
test("every trap, gap-fill and meaning item has 3 different options and a detailed explanation", () => {
  for (const [list, name] of [[TRAPS, "trap"], [CHOOSE, "choose"], [MEANING, "meaning"]]) {
    list.forEach((x, i) => {
      assert.ok(toolIds.includes(x.t), name + " " + i + ": unknown tool " + x.t);
      assert.strictEqual(new Set(x.o).size, 3, name + " " + i + ": options are not 3 different ones");
      assert.ok(x.y && x.y.length > 90, name + " " + i + ": explanation too short");
    });
  }
  CHOOSE.forEach((x, i) => assert.strictEqual(x.s.split("___").length, 2, "choose " + i + ": needs exactly one blank"));
  TRAPS.forEach((x, i) => assert.ok(x.y.length > 120, "trap " + i + ": the explanation must be detailed"));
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
test("the interview scene has 6 questions with hints and model answers", () => {
  assert.strictEqual(SCENE.q.length, 6);
  for (const q of SCENE.q) assert.ok(q.e && q.h && q.m);
});

/* ---------- language logic ---------- */
test("answer matching accepts contractions and digits, and rejects wrong grammar", () => {
  const yes = [["I've been working here for three years.", "I have been working here for 3 years"], ["She's been sick since Sunday.", "she has been sick since sunday"],
    ["It's been raining all day.", "It has been raining all day"], ["I haven't seen her for ages.", "I have not seen her for ages."], ["Have you ever been to Japan?", "have you ever been to japan"]];
  const no = [["I've been working here for three years.", "I work here three years"], ["I went to London in 2019.", "I've been to London in 2019"],
    ["I've known him for ten years.", "I've been knowing him for ten years"]];
  for (const [a, b] of yes) assert.ok(t.same(a, b), "should match: " + b);
  for (const [a, b] of no) assert.ok(!t.same(a, b), "should not match: " + b);
});
test("every speakable example matches itself and its alternatives are different sentences", () => {
  for (const tool of TOOLS) for (const e of tool.examples) {
    assert.ok(t.same(e.e, e.e), e.e);
    for (const a of e.a || []) assert.ok(!t.same(e.e, a), "alternative is the same sentence: " + a);
  }
});
test("every example gets a part-by-part breakdown", () => {
  for (const tool of TOOLS) for (const e of tool.examples) assert.ok(t.bd(e.e).length > 0, "no breakdown: " + e.e);
});
test("the breakdown names has, not is, before a past participle", () => {
  const b = t.bd("She's been sick since Sunday.");
  assert.ok(/has/.test(b[0][1]), JSON.stringify(b[0]));
  assert.ok(/is\./.test(t.bd("She's happy.")[0][1]));
});
test("the extra tile is never already in the sentence", () => {
  for (const tool of TOOLS) for (const e of tool.examples) {
    const w = t.words(e.e).map(x => x.toLowerCase());
    for (const d of t.distract(tool.id, t.words(e.e))) assert.ok(!w.includes(d.toLowerCase()), e.e + " / " + d);
  }
});

/* ---------- progress, spaced review, sessions ---------- */
test("spaced review: a mistake comes back tomorrow, then the gap grows", () => {
  const P = t.blank(); t.setP(P); const now = t.dayNum(t.today());
  t.deckUpdate("trap:0", false); assert.strictEqual(P.deck["trap:0"].b, 0); assert.strictEqual(P.deck["trap:0"].d, now + 1);
  t.deckUpdate("trap:0", true); assert.strictEqual(P.deck["trap:0"].d, now + t.INT[1]);
  t.deckUpdate("trap:0", true); assert.strictEqual(P.deck["trap:0"].d, now + t.INT[2]);
  t.deckUpdate("choose:3", true); assert.ok(!P.deck["choose:3"], "a right answer alone does not add a card");
});
test("every practice mode builds a full session of valid items", () => {
  const P = t.blank(); t.setP(P);
  const want = { mixed: 15, quick: 6, speed: 20, v3: 15, shadow: 8 };
  for (const mode of Object.keys(want)) {
    const items = t.build(mode, null);
    assert.strictEqual(items.length, want[mode], mode + " built " + items.length);
    for (const it of items) assert.ok(it && it.src && ["meaning", "choose", "trap", "tiles", "speak", "v3", "shadow"].includes(it.type), mode);
  }
  for (const id of toolIds) {
    assert.strictEqual(t.build("indep", id).length, 5);
    for (const it of t.build("tool", id)) assert.ok(it.t === id || it.t === "v3", "tool session mixes in another tool");
  }
  assert.strictEqual(t.build("review", null).length, 0);
  P.deck["trap:2"] = { b: 0, d: t.dayNum(t.today()), u: 1, w: 1 };
  assert.strictEqual(t.build("review", null).length, 1);
});
test("mastery stars follow the thresholds", () => {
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

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
