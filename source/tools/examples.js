/* Shows what the app makes of the examples of a tool: the breakdown, and every gap question with its options and reasons.
   For checking new sentences before a release: node source/tools/examples.js <tool id> [first index]
   A wrong option must be wrong in every reading. "NO GAP" and "NO BREAKDOWN" mark a sentence that the app cannot use. */
const fs = require("fs"), path = require("path");
const T = path.join(__dirname, "..", "tests", "test_logic.js");
let s = fs.readFileSync(T, "utf8");
s = s.slice(0, s.indexOf("let passed = 0")).replace(/__dirname/g, JSON.stringify(path.dirname(T)));
const { t, win } = new Function("require", s + "\nreturn {sandbox};")(require).sandbox(null, true);
const [id, from] = process.argv.slice(2);
const tool = win.UNITS.flatMap(u => u.tools).find(x => x.id === id);
if (!tool) { console.log("no tool " + id + ". The tools in course order:\n" + win.UNITS.slice().sort((a, b) => a.world - b.world || a.order - b.order).map(u => u.id + ": " + u.tools.map(x => x.id).join(" ")).join("\n")); process.exit(1); }
tool.examples.forEach((e, i) => {
  if (i < +(from || 0)) return;
  console.log("\n" + i + (e.r ? " [rich]" : "") + "  " + e.e + "  |  " + e.h);
  const b = t.bd(e.e); if (!b.length) console.log("   NO BREAKDOWN");
  b.forEach(x => console.log("   = " + x[0] + ": " + x[1]));
  let n = 0;
  for (let k = 0; k < 8; k++) { const g = t.mk("gap:" + id + ":" + i + ":" + k); if (!g) continue; n++;
    const q = t.mcqQ(g); console.log("   ? " + q.q.replace(/<[^>]+>/g, " ").replace(/(&nbsp;)+/g, "____").replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim() + "\n     right: " + q.ans); q.opts.filter(o => o !== q.ans).forEach(o => console.log("     wrong: " + o + "  (" + ((g._why || {})[o] || "") + ")")); }
  if (!n) console.log("   NO GAP");
});
