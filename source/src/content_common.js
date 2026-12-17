/* Shared by every unit file. Loaded first. */
window.FQ_CTX = {work:"עבודה",tech:"טכנולוגיה",travel:"טיולים",food:"אוכל",home:"בית ומשפחה",friends:"חברים",fun:"פנאי",feel:"רגשות",learn:"לימודים",daily:"יומיום"};
window.UNITS = window.UNITS || [];
/* The examples of a tool, one on a line: English|Hebrew|where it belongs|a note. {him} marks the part the learner has to decide
   (see alt in the tool), and + at the start marks a rich sentence. */
const FQ_EX = s => s.trim().split("\n").map(l => { const [a, h, c, n] = l.split("|"), m = a.match(/\{(.+?)\}/), o = {e: a.replace(/[{}]/g, "").replace(/^\+/, ""), h, c}; if (n) o.n = n; if (m) o.k = m[1]; if (a[0] === "+") o.r = 1; return o; });
/* The same idea for the other lists, so that a unit is easy to read and to add to. Every line is one item, and | is between its parts:
   FQ_ASK: the question|the right answer|wrong|wrong|why. FQ_PAIRS: sentence|Hebrew|sentence|Hebrew|the difference.
   FQ_ROWS: the names of the fields, and then the lines. */
const FQ_ASK = (kind, m) => Object.keys(m).flatMap(t => m[t].trim().split("\n").map(l => { const p = l.split("|"), o = p.slice(1, 4), y = p[4]; return kind === "choose" ? {t, s: p[0], o, y} : kind === "trap" ? {t, h: p[0], w: p[2], o, y} : {t, e: p[0], o, y}; }));
const FQ_PAIRS = s => s.trim().split("\n").map(l => { const p = l.replace(/^=/, "").split("|"), x = {a: [p[0], p[1]], b: [p[2], p[3]], w: p[4]}; if (l[0] === "=") x.same = 1; return x; });
const FQ_ROWS = (f, s) => s.trim().split("\n").map(l => { const p = l.split("|"), x = {}; f.split(" ").forEach((k, i) => { if (p[i]) x[k] = p[i]; }); return x; });
