# The weekly sentences

Every week a scheduled run adds new sentences to Fluent Quest: the same grammar as a tool, with adult words (work, study, technology, travel, home, feelings). The learner is a Hebrew-speaking adult whose vocabulary is good and who wants grammar, so a sentence is new practice of a structure, never a lesson in words.

## What one run does

1. Take the next **4 tools** in the queue below, from the line marked `← next`. If the line `Learner is at:` names a unit that comes later in the queue than the marker, start from the first tool of that unit instead.
2. Add **8 new sentences** to each of them (32 in all), following the rules below.
3. Check them (below). Fix or replace a sentence until all the checks pass. Never push with a failing check.
4. Move `← next` to the tool after the last one you did (after `beq`, go back to `ps`), and add a line to the log at the bottom.
5. Release (below), and tell the learner in Hebrew what was added.

Learner is at: u1b

## The queue (the order of the course)

ps, psn, obj, own, ths, doq, whq, plc, tim, thr, hv, can, canr ← next, art, the, pst, pstq, pc, pcs, psc, whn, gt, wil, vto, ving, cmp, sup, qty, mm, adv, sos, must, shd, ever, past, dur, just, yet, tag, sod, usd, beus, if1, if2, mby, bet, wantto, letmake, pas, pasm, slf, hsd, rel, conn, hdd, hbn, shh, if3, mh, mgh, fcn, fpf, rep, repq, pol, sft, nrl, ptc, eml, emf, sig, data, cleft, inv, mix, rth, hedge, polite, frm, phr, col, idm, qa, brg, prs, evd, stry, hook, iron, wit, arg, reb, open, clos, svo, adjn, be1, beq

`node source/tools/examples.js nothing` prints every unit with its tools, and the file of a tool is `source/src/content_<unit>.js`.

## The rules for a sentence

- **Only the grammar of this tool, and of the tools before it in the queue.** A sentence for `ps` has no past, no future and no -ing. Read the tool's `goal`, `tag` and `sections` first, and look at its last 10 examples.
- Real, natural English that an educated speaker would say. Mostly 6 to 12 words. No sentence that is already in the tool.
- The Hebrew is natural Hebrew, not a word-by-word copy. Use ״ and ׳ (never `"` or `'` inside Hebrew), and never the long dash `—`.
- The context `c` is one of: work, tech, travel, food, home, friends, fun, feel, learn, daily. Spread the 8 sentences over at least 4 of them.
- A note `n` is optional. When there is one, it is a full Hebrew sentence of at least 35 characters that says why the decision is what it is, in plain words (no מושא, מודאל, תואר הפועל, הווה מושלם, V2, V3).
- No describing phrase between who and `is`, `are` or `has` (`The umbrella by the door is hers`): the app takes the word just before them as who, and its reason then names the wrong thing (`with the door we say is`). Write `That black umbrella is hers`.
- **Only add, at the very end of the tool's `examples`.** Progress is saved by the place of a sentence in the list, so never edit, move or delete an existing example.

**In a regular unit file** the examples are objects. Add them after the last one, with `r:1`:

```js
      /* weekly fq-2027-01-07a */
      {e:"The committee meets once a month.", h:"הוועדה נפגשת פעם בחודש.", c:"work", r:1},
```

**In a bridge unit file** (`bridge: 1`: u1g, u1h, u2g, u2h, u2i, u3h, u3i, u3j, u3k, u4g, u4h, u5f) the examples are lines inside `FQ_EX(\` … \`)`. Add lines before the closing backtick: `+` at the start, the decision of the sentence between `{ }`, then `|Hebrew|context|note`:

```
+We had the contract {reviewed} by a lawyer.|נתנו לעורכת דין לבדוק את החוזה.|work
```

The tool's `alt` makes the two wrong options from the part between `{ }`. Some `alt` functions have small tables of verb forms. If a new verb is missing there, add it to the table; do not change anything else in the function.

**Words:** every English word on the screen needs Hebrew. The test lists the missing ones. Add each to `window.DICT` in `source/src/content_dict.js` as `|word=תרגום|`, lowercase, in its alphabetical place on the line of its first letter. Names of people and places go in `DICT_NAMES`. A new verb that the breakdown does not know goes in `WBASE` in `source/src/wagons.js`, and a verb that doubles its last letter before -ing (`admit`, `admitting`) also goes in `DOUBLE` in `source/src/core.js`.

Change nothing else: no code, no tests, no other content, no new features.

## The checks

1. `node source/tests/test_logic.js` ends with `0 failed`. If the test of the sentence checker ("no remark on any sentence of the course") names a new sentence, the checker sees a mistake in it: read the remark. If the sentence really is wrong, fix it. If it is right, replace it with another sentence. Do not change `check.js` or its fixture.
2. For each tool: `node source/tools/examples.js <tool> <index of the first new sentence>`. Read every new sentence:
   - It has a breakdown and at least one question (no `NO BREAKDOWN`, no `NO GAP`), and every breakdown line is true for this sentence.
   - **Every wrong option is wrong in every reading**: it is not correct English that fits the Hebrew, and not just a less common way to say it. If one could be right, replace the sentence.
   - The reason next to each wrong option is true.
3. If Chrome is installed (`/usr/bin/google-chrome`), also run `CHROME=/usr/bin/google-chrome python3 source/tests/test_browser.py source/dist` after the build (about 14 minutes, ends with `browser checks passed`). Otherwise GitHub runs it after the push.

## The release

1. Set `VERSION` in `source/build.py` to `fq-` and today's date in Israel, with the letter `a` (`fq-2027-01-07a`; if that version already exists, the next letter). Put the same version in the example in the README, in the line ``(למשל `fq-…`)``.
2. `python3 source/build.py --publish`, then the logic tests again.
3. One commit, `fq-…: weekly sentences (ps, psn, obj, own)`, and `git -c push.negotiate=true push origin main`.
4. Wait for the `tests` run of this commit: `gh run list -R danshef-hash/fluent-quest -L 3` (about 11 minutes). If it fails, `git revert --no-edit HEAD`, push the revert, and say so in the report. The app is served straight from `main`, so a failing release must not stay.

## The report

In Hebrew, short, to the learner: how many sentences were added and to which topics (the Hebrew `name` of each tool), the version, that the app shows them after it is closed and opened again, and anything that went wrong. If nothing was pushed, say why.

## Log

| date | version | tools | sentences |
|---|---|---|---|
| 2026-12-18 | fq-2026-12-18a | 23 tools of worlds 1–2 (by hand) | 288 |
| 2026-12-18 | fq-2026-12-18b | ps, psn, obj, own | 32 |
| 2026-12-24 | fq-2026-12-24a | ths, doq, whq, plc | 32 |
| 2026-12-31 | fq-2026-12-31a | tim, thr, hv, can | 32 |
