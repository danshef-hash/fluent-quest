#!/usr/bin/env python3
"""Plays through Fluent Quest in a headless Chromium, the way it runs on the phone.

    python source/tests/test_browser.py [dist folder]      (default: source/dist)

Serves the build on localhost (a secure context, so the service worker runs) and checks: every screen opens with no
script error and no sideways scroll at 360px; a practice session runs to its summary; progress is saved in both copies
and comes back after localStorage is wiped; the app opens and works offline; the transfer code from the version inside
Claude loads; and the AI coach (with a fake Claude API) shows its explanations, runs the interview, builds "my sentence",
and drops a key the API refuses. Set CHROME=/path/to/chrome to use a local browser instead of Playwright's.
"""
import functools, http.server, json, os, socketserver, sys, threading, time, urllib.parse
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "dist"))
FIX = os.path.join(HERE, "fixtures")
VIEWS = ["home", "map", "unit", "place", "learn", "tool-ever", "tool-past", "tool-dur", "forms", "practice", "mine", "chat", "xray", "check", "fluency", "progress", "glossary", "scene", "mission",
         "unit-u1a", "unit-u1b", "unit-u1c", "unit-u3", "tool-be1", "tool-beq", "tool-ps", "tool-psn", "tool-doq", "tool-whq",
         "scene-u1a", "scene-u1b", "scene-u1c", "scene-u3", "mission-w1", "mission-u3",
         "lab", "compass", "sounds", "sound-th", "sound-ed", "listen", "listen-0", "words", "sixty", "record", "debate", "ladder", "story"]
FAILS = []


# presses "continue" on every full-screen moment (the streak, the goal, a new level), where they are not what is tested
AUTO = "setInterval(() => { const b = document.querySelector('.bigm [data-act=stnext]'); if (b) b.click(); }, 30);"


def check(cond, msg):
    if not cond:
        FAILS.append(msg)
        print("FAIL", msg)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    srv = socketserver.TCPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=DIST))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_address[1]}/"


def fake_api(route):
    """A stand-in for api.anthropic.com: answers by what the prompt asks for."""
    req = route.request
    if req.method == "OPTIONS":
        return route.fulfill(status=204, headers={"access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "POST"})
    body = json.loads(req.post_data or "{}")
    if body.get("system"):
        text = "Hi! Nice to meet you. Have you ever worked with AI tools?"
    else:
        p = body["messages"][-1]["content"]
        if "single word OK" in p:
            text = "OK"
        elif "job-interview transcript" in p or "border-control conversation" in p or "Here is a debate" in p or "spoke for about a minute" in p:
            text = json.dumps({"summary": "עבודה טובה.", "good": ["פתחת עם I've"], "fixes": [{"said": "I work in education three years", "better": "I've been working in education for three years", "why": "זה התחיל בעבר ועדיין נמשך.", "more": [{"en": "I've been teaching for two years.", "he": "אני מלמד כבר שנתיים."}]}], "tools_used": ["dur"], "next": "פתח עם have."})
        elif "wants to say this in English" in p:
            text = json.dumps({"tool": "dur", "hints": ["זה עדיין נמשך?", "יש משך?"], "skeleton": "I've ___ ___ on this project for a month.", "english": "I've been working on this project for a month.", "spoken": "I've been working on this project for a month.", "alternatives": [], "parts": [{"part": "I've", "why": "קרון have"}], "explanation": "הסבר.", "more": [{"en": "She's been studying for an hour.", "he": "היא לומדת כבר שעה."}]})
        elif "Write 5 new" in p:
            text = json.dumps({"examples": [{"en": "Have you ever seen a whale?", "he": "ראית פעם לוויתן?", "note": "have + seen"}]})
        else:
            text = json.dumps({"correct": False, "natural": "I've been working here for three years.", "spoken": "I've been working here for three years.", "changes": [{"from": "work", "to": "have been working", "why": "הסבר."}], "explanation": "הסבר מפורט.", "native": "נשמע שבור.", "more": [{"en": "I've been living here since 2020.", "he": "אני גר פה מאז 2020."}]})
    route.fulfill(status=200, headers={"content-type": "application/json", "access-control-allow-origin": "*"},
                  body=json.dumps({"content": [{"type": "text", "text": text}]}))


def special(pg, step=0):
    """The steps that live mostly in lessons: wagon by wagon, a chain, say it and check yourself. True when the step moved on by itself."""
    if pg.locator("#forks").count():
        pg.locator("#forks button").nth(step % 2).click()
        pg.wait_for_timeout(40)
        return True
    if pg.locator("[data-act=tellrev]").count():
        pg.click("[data-act=tellrev]")
        return False
    if pg.locator("#wopts").count():
        for _ in range(40):
            if not pg.locator("#wopts").count():
                break
            pg.locator("#wopts button:not(:disabled)").first.click()
            pg.wait_for_timeout(20)
        return False
    if pg.locator("[data-act=chrev]").count():
        while not pg.locator("[data-act=next]").count():
            pg.click("[data-act=chrev]")
            pg.wait_for_timeout(20)
            pg.locator("[data-act=chself]").first.click()
            pg.wait_for_timeout(20)
        return False
    if pg.locator("[data-act=sayrev]").count():
        pg.click("[data-act=sayrev]")
        pg.wait_for_timeout(30)
        good = step % 3 != 2
        pg.click(f"[data-act=sayself][data-v='{1 if good else 0}']")
        pg.wait_for_timeout(40)
        return good
    if pg.locator(".match").count():
        for i in range(4):
            pg.click(f".mcol button[data-k='0'][data-i='{i}']")
            pg.click(f".mcol button[data-k='1'][data-i='{i}']")
        return False
    if pg.locator("[data-act=repdone]").count():
        pg.click("[data-act=repdone]")
        pg.wait_for_timeout(30)
        return True
    if pg.locator("[data-act=srev]").count():
        pg.click("[data-act=srev]")
    elif pg.locator("#fxA").count():
        # fix the mistake: the right sentence, or the wrong one left as it was
        v = pg.get_attribute("#fxA", "data-g") if step % 3 != 2 else pg.input_value("#fxA")
        pg.fill("#fxA", v)
        pg.click("[data-act=fxcheck]")
        pg.wait_for_timeout(40)
        assert pg.locator("#fb .fb").count() == 1, pg.inner_text("#view")[:160]
        return False
    elif pg.locator("#meT").count():
        # the checker on the phone: a typical mistake, the fix it offers, and saving the fixed sentence
        pg.fill("#meT", "I am work near my home.")
        pg.click("[data-act=mesave]")
        pg.wait_for_selector("#mefb .ck")
        assert "מצאתי" in pg.inner_text("#mefb"), pg.inner_text("#mefb")
        pg.click("[data-act=mefix]")
        pg.wait_for_timeout(40)
        assert pg.input_value("#meT") == "I work near my home.", pg.input_value("#meT")
        assert "לא מצאתי" in pg.inner_text("#mefb"), pg.inner_text("#mefb")
        pg.click("[data-act=mesave]")
        pg.wait_for_timeout(40)
        return True
    return False


# the Hebrew and the English of every turn in the story and of every station in the journeys
TURNS = """Object.values(window.STORY).flatMap(s => s.b.split('\\n').map(x => x.trim()).filter(x => /^[*+]/.test(x)).map(x => x.split('|').map(y => y.trim()))).map(x => [x[1], x[2]])"""
LEGS = """Object.values(window.TRIPS).flatMap(s => s.s.split('\\n').map(x => x.split('|').map(y => y.trim())).filter(x => x.length > 4)).map(x => [x[2], x[3]])"""
RIGHT = """() => { const q = [...document.querySelectorAll('#opts button')].map(b => b.dataset.v), same = o => o.length === q.length && o.every(x => q.includes(x));
    const tx = s => [...document.querySelectorAll('#view ' + s)].map(e => e.innerText.trim()), h = tx('.sess .q').concat(tx('.sess .heb0')), T = window.UNITS.flatMap(u => u.tools);
    const big = document.querySelector('.bigplay'); if (big && q.includes(big.dataset.say)) return big.dataset.say;
    for (const t of T) for (const e of t.examples) if (h.includes(e.h.trim())) { if (q.includes(e.e)) return e.e; const s = (document.querySelector('.sess .q.ltr') || {}).textContent || '', n = x => x.replace(/\\s+/g, ' ').trim();
        for (const v of q) if (n(s.replace(/\\u00a0+/, v)) === n(e.e) || /[\\u05d0-\\u05ea]/.test(v) && n(s.replace(/\\u00a0+/, '')) === n(e.e)) return v; }
    /* two questions may have the same options and different answers, so the sentence itself has to match too */
    const qs = ((document.querySelector('.sess .q.ltr') || {}).textContent || '').replace(/\\u00a0+/g, '_').replace(/\\s+/g, ' ').trim(), one = s => String(s || '').replace(/_+/g, '_').replace(/\\s+/g, ' ').trim();
    for (const exact of [true, false]) for (const u of window.UNITS) for (const ty of ['choose', 'traps', 'meaning']) for (const s of u[ty] || []) if (same(s.o) && (!exact || one(s.s) === qs || h.includes(String(s.h || '').trim()))) return s.o[0];
    if (document.querySelector('.tripq')) for (const [he, en] of LEGS) { const m = en.split('*')[1]; if (h.includes(he) && q.includes(m)) return m; }
    for (const [he, en] of TURNS) if (h.includes(he) && q.includes(en)) return en;
    for (const s of window.PICKS) if (h.includes(s.h)) return q.find(v => v === s.o[0] || v === window.PICKL[s.o[0]].n) || null;
    for (const t of T) { for (const c of t.chunks) if (h.includes(c.h.trim()) && q.includes(c.e)) return c.e; for (const p of t.pairs) for (const s of [p.a, p.b]) if (h.includes(s[1].trim()) && q.includes(s[0]) && q.includes(s === p.a ? p.b[0] : p.a[0])) return s[0]; }
    const V = Object.values(window.VOCAB).join('|').split('|').map(x => x.split('=')); for (const [w, he] of V) { if (h.includes(w) && q.includes(he)) return he; if (h.includes(he) && q.includes(w)) return w; }
    const sen = (document.querySelector('.sess .q.ltr') || {}).textContent || ''; for (const v of q) { const s = sen.replace(/\\u00a0+/, v); if (T.some(t => t.examples.some(e => e.e === s)) || Object.values(window.VOCAB_EX).some(e => e[0] === s)) return v; }
    return null; }""".replace("LEGS", LEGS).replace("TURNS", TURNS)
HEB2EN = "() => { const b = document.querySelector('.bigplay'); if (b) return b.dataset.say; const h = document.querySelector('#view .sess .q').innerText.trim(); for (const u of window.UNITS) for (const t of u.tools) for (const e of t.examples) if (e.h.trim() === h) return e.e; for (const [he, en] of (TURNS).concat(LEGS)) if (he === h) return en.replace(/\\*/g, ''); return ''; }".replace("TURNS", TURNS).replace("LEGS", LEGS)


def guided(pg, right=False, steps=60, stop_at=None):
    """Walks through a lesson, a test, a warm-up or a speaking round. right=True answers everything correctly. Returns the number of steps."""
    for step in range(steps):
        if not pg.locator(".shead").count():
            return step
        if stop_at is not None and step >= stop_at:
            return step
        if pg.evaluate("document.documentElement.scrollWidth") > pg.viewport_size["width"] + 1:
            check(False, "a step is wider than the screen: " + pg.inner_text("#view")[:120])
        if pg.locator("#opts").count():
            v = pg.evaluate(RIGHT) if right else None
            if right:
                check(bool(v), "no right answer found for " + pg.inner_text("#view")[:120])
            for k in range(4):
                if pg.locator("[data-act=next]").count():
                    break
                b = pg.locator("#opts button:not(:disabled)")
                if not b.count():
                    break
                (pg.locator(f'#opts button[data-v="{v}"]') if v else b).first.click()
                pg.wait_for_timeout(30)
        elif pg.locator("#bank").count():
            if right:
                for w in pg.evaluate(HEB2EN).split():
                    i = pg.evaluate("w => { const n = s => s.replace(/[.,!?]/g, ''); return [...document.querySelectorAll('#bank button')].findIndex(b => n(b.innerText.trim()) === n(w)); }", w)
                    pg.locator("#bank button").nth(i).click()
            else:
                pg.locator("#bank button").first.click()
            pg.click("[data-act=tcheck]")
        elif pg.locator("#sp").count():
            pg.fill("#sp", pg.evaluate(HEB2EN) if right else "I work here")
            pg.click("[data-act=scheck]")
            pg.wait_for_timeout(200)
        elif special(pg, 0 if right else step):
            continue
        pg.wait_for_timeout(40)
        check(pg.locator("[data-act=next]").count() > 0, "a step with no way forward: " + pg.inner_text("#view")[:160])
        pg.locator("[data-act=next]").last.click()
        pg.wait_for_timeout(40)
    return steps


def run_session(pg, mode, steps=45, page="practice", shelf="build"):
    pg.evaluate(f"location.hash='#{page}'")
    pg.wait_for_timeout(150)
    if page == "practice":
        pg.click(f"[data-act=ptab][data-k={shelf}]")
    pg.evaluate("document.querySelectorAll('#view details').forEach(d => { d.open = true })")
    pg.locator(f"[data-act=start][data-mode={mode}]").first.click()
    pg.wait_for_timeout(150)
    for step in range(steps):
        if pg.locator(".fin h1").count():
            return True
        if pg.locator("#opts").count():
            b = pg.locator("#opts button")
            b.nth(step % b.count()).click()
        elif pg.locator("#bank").count():
            n = pg.locator("#bank button").count()
            for _ in range(max(0, n - 1)):
                pg.locator("#bank button").first.click()
            pg.click("[data-act=tcheck]")
        elif pg.locator("#sp").count():
            pg.fill("#sp", "I work here three years")
            for act in ("scheck", "trcheck", "dcheck"):
                if pg.locator(f"[data-act={act}]").count():
                    pg.click(f"[data-act={act}]")
                    break
            pg.wait_for_timeout(250)
        elif special(pg, step):
            continue
        pg.wait_for_timeout(80)
        if pg.locator("[data-act=next]").count():
            pg.click("[data-act=next]")
        pg.wait_for_timeout(80)
    return pg.locator(".fin h1").count() > 0


def idb_copy(pg):
    return pg.evaluate("""() => new Promise(res => { const r = indexedDB.open('fluent-quest', 1);
        r.onsuccess = () => { try { const q = r.result.transaction('copy').objectStore('copy').get('snap');
          q.onsuccess = () => res(q.result ? Object.keys(q.result.keys) : null); q.onerror = () => res(null); } catch (e) { res(null); } };
        r.onerror = () => res(null); })""")


def main():
    srv, url = serve()
    with sync_playwright() as p:
        kw = {"args": ["--no-sandbox", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"]}
        if os.environ.get("CHROME"):
            kw["executable_path"] = os.environ["CHROME"]
        b = p.chromium.launch(**kw)
        ctx = b.new_context(viewport={"width": 360, "height": 780})
        ctx.add_init_script(AUTO)
        # a wipe from outside the app (before any of its scripts run), like the browser clearing site data
        ctx.add_init_script("if(sessionStorage.getItem('__wipe')){sessionStorage.removeItem('__wipe');localStorage.removeItem('fq:progress')}")
        pg = ctx.new_page()
        errors = []
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        pg.route("https://api.anthropic.com/**", lambda r: r.fulfill(status=401, body='{"error":{"type":"authentication_error"}}', headers={"access-control-allow-origin": "*"}))
        pg.goto(url)
        pg.wait_for_function("navigator.serviceWorker && navigator.serviceWorker.controller !== null || document.readyState === 'complete'")
        pg.wait_for_timeout(800)

        # a new learner starts at the first unit of the map (World 0, the first sentence)
        first = pg.evaluate("[...window.UNITS].sort((a, b) => a.world - b.world || a.order - b.order)[0].title")
        check(pg.locator(".uhead h1").inner_text() == first, "home of a new learner: " + pg.locator(".uhead h1").inner_text())
        check(pg.locator(".welcome").count() == 1 and pg.locator(".gobar .cta").count() == 1, "home of a new learner: no welcome or no button")

        # what is ahead is locked: the units on the map, the address of a unit, the stations ahead, and the lessons of a tool ahead
        pg.evaluate("location.hash='#map'")
        pg.wait_for_timeout(150)
        check(pg.locator(".unit.lk:not(.boss)").count() == pg.evaluate("window.UNITS.length") - 1 and pg.locator("a.unit.ready[href^='#unit-']").count() == 1, "the map of a new learner: not one open unit and the rest locked")
        pg.evaluate("location.hash='#unit-u3'")
        pg.wait_for_timeout(200)
        check(pg.evaluate("location.hash") == "#map" and pg.locator(".modal .msi.lk").count() == 1 and pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).cu || ''") != "u3", "a locked unit opened from its address")
        pg.click(".modal [data-act=lkgo]")
        pg.wait_for_timeout(200)
        check(pg.evaluate("location.hash") == "#home" and pg.locator(".modal").count() == 0, "the lock card does not lead back to the path")
        check(pg.locator(".line .nd.lk").count() >= 8 and pg.locator(".line .nd.now").count() == 1 and pg.locator(".line .nd.k-gate.lk").count() == 0, "the stations ahead are not locked, or the unit test is")
        lk = pg.locator(".line .nd.lk").first
        lk.scroll_into_view_if_needed()
        lk.click()
        check(pg.locator(".modal .lkwhy").count() == 1 and pg.locator(".modal .btn").count() == 1, "a locked station does not say why")
        pg.click(".modal .x")
        pg.evaluate("location.hash='#tool-ps'")
        pg.wait_for_timeout(150)
        check(pg.locator(".lesr.lk").count() == 5 and pg.locator("#s-go .lkwhy").count() == 1 and pg.locator(".exs, .ex").count() > 0, "a tool ahead: its lessons and practice are not locked, or its explanation is")
        pg.locator(".lesr.lk").first.click()
        pg.wait_for_timeout(100)
        check(pg.locator(".modal .msi.lk").count() == 1 and pg.evaluate("location.hash") == "#tool-ps", "a locked lesson started")
        pg.click(".modal .x")
        # a button whose action breaks does not die silently: the error is kept, the learner is told, and the page goes on
        pg.evaluate("(() => { const b = document.createElement('button'); b.dataset.act = 'lesson'; b.dataset.tool = 'nope'; b.dataset.n = '0'; b.id = 'badb'; document.querySelector('#view').prepend(b) })()")
        pg.click("#badb")
        pg.wait_for_timeout(150)
        errs = pg.evaluate("JSON.parse(localStorage.getItem('fq:errs') || '[]')")
        check(pg.locator(".toast").count() == 1 and "השתבש" in pg.inner_text(".toast") and errs and errs[-1]["w"] == "lesson" and errs[-1]["v"].startswith("fq-"), "a broken button: no message, or the error was not kept: " + str(errs))
        pg.evaluate("localStorage.removeItem('fq:errs'); document.querySelectorAll('.toast').forEach(x => x.remove())")
        # from here on every unit is begun (its first lesson done), so that every screen can be seen
        pg.evaluate("""() => { const P = JSON.parse(localStorage.getItem('fq:progress')); for (const u of window.UNITS) P.les[u.tools[0].id] = { d: 1, t: 1 }; P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }""")
        pg.reload()
        pg.wait_for_timeout(800)

        # every screen, no sideways scroll: the fixed list, then every unit, tool, scene and mission of the build
        dyn = pg.evaluate("""() => { const o = []; for (const u of window.UNITS) { o.push('unit-' + u.id, 'scene-' + u.id); for (const t of u.tools) o.push('tool-' + t.id); }
            for (const m of Object.keys(window.MISSIONS)) o.push('mission-' + m); return o; }""")
        for v in [x for x in VIEWS if x not in dyn] + dyn + ["unit-u3"]:
            pg.evaluate(f"location.hash='#{v}'")
            pg.wait_for_timeout(150)
            check(pg.locator("#view h1, #view .bubble").count() > 0, f"{v}: no heading")
            check(pg.evaluate("document.documentElement.scrollWidth") <= 361, f"{v}: wider than the screen")
        check(not pg.locator("#aiChip").is_visible() and pg.evaluate("document.getElementById('aiChip').textContent") == "מאמן AI: לא מוגדר", "AI chip without a key")
        check(pg.locator("body.has-ai").count() == 0, "AI features shown without a key")
        pg.evaluate("location.hash='#home'")
        pg.wait_for_timeout(150)
        check(pg.locator(".uhead h1").inner_text() == "לספר על ניסיון שלי", "the unit opened last (unit-u3 in the list above) is the home unit")

        # the look: the world's scene with the train, the next step, the theme choice, and a practice round that takes the whole screen
        check(pg.locator(".uhead.scene[data-w='3'] .hz").count() == 1, "home: no scene of World 3")
        check(pg.locator(".gobar .cta").count() == 1 and pg.locator(".cta").count() == 1, "home: not exactly one main button")
        check(pg.locator(".line .now").count() == 1, "home: no next station on the path")
        check(pg.evaluate("(() => { const r = document.querySelector('.line .now').getBoundingClientRect(); return r.top > 100 && r.bottom < innerHeight - 100 })()"), "home: the next station is not on the screen")
        nodes = pg.locator(".line .nd").count()
        pg.locator(".line .nd").nth(5).scroll_into_view_if_needed()
        pg.locator(".line .nd").nth(5).click()
        check(nodes >= 13 and pg.locator(".modal .btn").count() == 1, "a station does not open its card")
        pg.click(".modal .x")
        check(pg.locator(".modal").count() == 0, "the card of a station does not close")
        back0 = pg.evaluate("getComputedStyle(document.body).backgroundColor")
        pg.evaluate("location.hash='#progress'")
        pg.wait_for_timeout(150)
        seen = {}
        for th in ("light", "dark"):
            pg.click(f"[data-act=theme][data-v={th}]")
            seen[th] = pg.evaluate("[document.documentElement.dataset.theme, getComputedStyle(document.body).backgroundColor, document.querySelector('meta[name=theme-color]').content]")
        check(seen["light"][0] == "light" and seen["dark"][0] == "dark" and seen["light"][1:] != seen["dark"][1:], "theme choice: " + str(seen))
        pg.reload()
        pg.wait_for_timeout(600)
        check(pg.evaluate("document.documentElement.dataset.theme") == "dark", "the chosen theme is not kept")
        pg.click("[data-act=theme][data-v=auto]")
        check(pg.evaluate("getComputedStyle(document.body).backgroundColor") == back0, "the automatic theme did not come back")
        pg.evaluate("location.hash='#practice'")
        pg.wait_for_timeout(150)
        pg.click(".cta")
        pg.wait_for_timeout(150)
        check(not pg.locator("#nav").is_visible() and pg.locator(".srail .loco").count() == 1, "a practice round does not take the whole screen")
        pg.click("[data-act=quit]")
        pg.wait_for_timeout(150)
        check(pg.locator("#nav").is_visible(), "the bottom bar did not come back after a practice round")
        # every train fits the screen
        for v in pg.evaluate("window.UNITS.flatMap(u => u.tools.map(t => t.id))"):
            pg.evaluate(f"location.hash='#tool-{v}'")
            pg.wait_for_timeout(30)
            check(pg.evaluate("(() => { document.getElementById('view').classList.remove('enter'); const c = [...document.querySelectorAll('.car')]; return c.length > 0 && c.every(x => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; }); })()"), f"tool-{v}: the train is wider than the screen")

        # opening a unit makes it the home unit; its scene runs to the end and is saved
        pg.evaluate("location.hash='#unit-u1c'")
        pg.wait_for_timeout(150)
        pg.evaluate("location.hash='#home'")
        pg.wait_for_timeout(150)
        check(pg.locator(".uhead h1").inner_text() == "לשאול שאלות", "the opened unit is not on the home screen")
        pg.evaluate("location.hash='#scene'")
        pg.wait_for_timeout(150)
        for i in range(6):
            pg.fill("#scA", "Where do you live?")
            pg.click("[data-act=scnext]")
            pg.wait_for_timeout(60)
        check(pg.locator("text=ניהלת שיחה שלמה").count() == 1, "scene of unit u1c did not end")
        sc = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).scenes")
        check(sc and sc.get("u1c") and len(sc["u1c"]["first"]) == 6, "scene of unit u1c not saved: " + str(sc))
        t0 = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        check(t0["tix"] >= 10 and t0["daily"]["sess"].get("scene") == 1, "a conversation brings no tickets or does not count for the day")
        pg.click(".acts .btn")
        pg.wait_for_timeout(250)
        check(pg.locator(".fin .trol").count() == 1 and pg.locator(".fin .cta").count() == 1 and pg.locator(".cel").count() == 0, "a conversation does not end like a station")
        pg.click(".fin .ghost")
        pg.wait_for_timeout(250)
        check(pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).daily.sk") == 1, "the first station of the day was a conversation, and the streak was not celebrated")
        while pg.locator("[data-act=stnext]").count():
            pg.click("[data-act=stnext]")
            pg.wait_for_timeout(100)
        check(pg.locator(".uhead h1").count() == 1, "the end of a conversation does not lead back to the path")

        # the World 1 boss mission without the coach: the fixed route of 8 questions, then the model answers
        pg.evaluate("location.hash='#mission'")
        pg.wait_for_timeout(150)
        check(pg.locator("h1").inner_text() == "ביקורת הגבולות", "the mission of World 1 units")
        pg.click("[data-act=mstart]")
        for _ in range(10):
            if not pg.locator("#mA").count():
                break
            pg.fill("#mA", "I'm from Israel.")
            pg.click("[data-act=msend]")
            pg.wait_for_timeout(60)
        pg.click("[data-act=mfb]")
        pg.wait_for_timeout(150)
        check(pg.locator("text=השוואה לתשובות לדוגמה").count() == 1 and pg.locator("#view .card .bubble").count() == 8, "offline mission w1: no comparison of 8 answers")
        ms = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).missions")
        check(ms and ms.get("w1", {}).get("done") == 1, "mission w1 not saved: " + str(ms))
        pg.click(".acts .btn")
        pg.wait_for_timeout(250)
        check(pg.locator(".fin .trol").count() == 1 and pg.locator(".fin .cta").count() == 1, "a boss mission does not end like a station")

        # practice to the summary, progress saved in both copies
        check(run_session(pg, "mixed"), "mixed session did not reach the summary")
        check(run_session(pg, "tiles"), "building sentences did not reach the summary")
        pg.wait_for_timeout(700)
        saved = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        check(saved and saved["answers"] >= 20, "progress not saved")
        copy = idb_copy(pg) or []
        check("fq:progress" in copy, "no second copy in IndexedDB")

        # localStorage wiped: the copy brings it back
        answers = saved["answers"]
        pg.evaluate("sessionStorage.setItem('__wipe','1')")
        pg.reload()
        pg.wait_for_timeout(1500)
        back = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        check(back and back["answers"] == answers, "progress did not come back from the second copy")
        check(pg.locator("#fqOk").count() == 1, "no message after the restore")

        # offline: the app opens from the service worker and practice works
        ctx.set_offline(True)
        pg.reload()
        pg.wait_for_timeout(800)
        check(pg.locator("#nav a").count() == 3, "app did not open offline")
        check(run_session(pg, "mixed"), "practice offline did not reach the summary")
        ctx.set_offline(False)

        # transfer code from the version inside Claude
        code = open(os.path.join(FIX, "transfer_claude.json"), encoding="utf8").read()
        pg.evaluate("location.hash='#progress'")
        pg.wait_for_timeout(200)
        pg.fill("#rst", code)
        pg.click("[data-act=tload]")
        pg.wait_for_timeout(300)
        mine = pg.evaluate("JSON.parse(localStorage.getItem('fq:mine'))")
        check(mine and len(mine) == 2, "transfer code: sentences not loaded")
        check("sk-ant" not in pg.evaluate("localStorage.getItem('fq:progress')+localStorage.getItem('fq:mine')"), "key leaked into storage")

        # the backup dialog opens
        pg.click("[data-dgopen]")
        pg.wait_for_timeout(200)
        check(pg.locator(".dg-pn").count() == 1, "backup dialog did not open")
        pg.keyboard.press("Escape")

        # a refused key is not kept
        pg.evaluate("location.hash='#progress'")
        pg.wait_for_timeout(150)
        pg.fill("#akey", "sk-ant-api03-" + "x" * 40)
        pg.click("[data-act=aisave]")
        pg.wait_for_timeout(800)
        check(pg.evaluate("document.getElementById('aiChip').textContent") == "מאמן AI: לא מוגדר", "a refused key was kept")

        # the practice of a tool opens when you get to it: the unit test of u3 opens all of it
        pg.evaluate("() => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.nd['g:u3'] = 1; P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }")
        pg.reload()
        pg.wait_for_timeout(800)
        # a working key (fake API): coach explanation, interview, my sentence, more examples
        pg.unroute("https://api.anthropic.com/**")
        pg.route("https://api.anthropic.com/**", fake_api)
        pg.fill("#akey", "sk-ant-api03-" + "y" * 40)
        pg.click("[data-act=aisave]")
        pg.wait_for_timeout(800)
        check(pg.inner_text("#aiChip") == "מאמן AI: פעיל", "AI chip with a working key")
        check("sk-ant" not in pg.evaluate("JSON.stringify(localStorage)"), "the key is in localStorage (it would go into backups)")
        pg.evaluate("location.hash='#tool-dur'")
        pg.wait_for_timeout(100)
        pg.locator("[data-act=start][data-mode=indep]").first.click()
        pg.fill("#sp", "I work here three years")
        pg.click("[data-act=scheck]")
        pg.wait_for_timeout(600)
        check(pg.locator(".ai h3").count() == 1, "no coach explanation after a wrong sentence")
        pg.click("[data-act=quit]")
        pg.evaluate("location.hash='#mission-u3'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=mstart]")
        pg.wait_for_timeout(500)
        for _ in range(10):
            if not pg.locator("#mA").count():
                break
            pg.fill("#mA", "I work in education three years")
            pg.click("[data-act=msend]")
            pg.wait_for_timeout(400)
        pg.click("[data-act=mfb]")
        pg.wait_for_timeout(600)
        check(pg.locator("text=המשוב של המאמן").count() == 1, "no interview feedback")
        pg.evaluate("location.hash='#mine'")
        pg.wait_for_timeout(150)
        pg.fill("#mHe", "אני עובד על הפרויקט הזה כבר חודש")
        pg.click("[data-act=mbuild]")
        pg.wait_for_timeout(600)
        pg.fill("#mTry", "I've been working on this project for a month")
        pg.click("[data-act=mtry]")
        pg.wait_for_timeout(1500)
        check(pg.locator("text=המשפטים שלך (3)").count() == 1, "my sentence was not saved")
        pg.evaluate("location.hash='#tool-dur'")
        pg.wait_for_timeout(150)
        check(not pg.locator("[data-act=more]").is_visible(), "the reference part of a tool page is not folded")
        pg.evaluate("document.getElementById('s-wa').open = true")
        pg.click("[data-act=more]")
        pg.wait_for_timeout(800)
        check(pg.locator("#morebox .ex").count() >= 1, "no new examples from the coach")

        # the grammar GPS, which needs no coach: a Hebrew sentence, the structure and why, a wrong try, the right one, saving it
        pg.evaluate("location.hash='#mine'")
        pg.wait_for_timeout(150)
        n0 = pg.evaluate("JSON.parse(localStorage.getItem('fq:mine')).length")
        pg.fill("#mHe", "אני גר בגדרה כבר שלוש שנים")
        pg.click("[data-act=gps]")
        pg.wait_for_selector("#gpsc .gpsk")
        check("present perfect continuous" in pg.inner_text("#gpsc .gpsk"), "the GPS did not find the structure")
        check("I've" in pg.inner_text("#gpsc .gpsb") and "living" in pg.inner_text("#gpsc .gpsb"), "the GPS did not build the start of the sentence")
        pg.fill("#gpsT", "I live in Gedera for three years.")
        pg.click("[data-act=gpscheck]")
        pg.wait_for_selector("#gpsr")
        check("תכננו" in pg.inner_text("#gpsr") and "I've lived in Gedera" in pg.inner_text("#gpsr"), "the wrong structure was not caught: " + pg.inner_text("#gpsr")[:200])
        pg.fill("#gpsT", "I've been living in Gedera for three years.")
        pg.click("[data-act=gpscheck]")
        pg.wait_for_timeout(100)
        check("השתמשת במבנה שתכננו" in pg.inner_text("#gpsr"), "the right structure was not confirmed")
        pg.click("[data-act=gpssave]")
        pg.wait_for_timeout(300)
        check(pg.evaluate("JSON.parse(localStorage.getItem('fq:mine')).length") == n0 + 1, "the GPS sentence was not saved")
        pg.fill("#mHe", "הייתי צריך להתקשר אליה")
        pg.click("[data-act=gps]")
        pg.wait_for_selector("[data-act=gpsk][data-k=shh]")
        pg.click("[data-act=gpsk][data-k=shh]")
        pg.wait_for_timeout(100)
        check("should have" in pg.inner_text("#gpsc .gpsb") and "called" in pg.inner_text("#gpsc .gpsb"), "the answer to the GPS question did not build the sentence")

        # a conversation with Sam: the fixed answer said back with the fix marked, a short answer asked again, the summary and saving
        pg.evaluate("location.hash='#chat'")
        pg.wait_for_timeout(200)
        check(pg.locator(".chtop").count() >= 10, "the conversation has no topics")
        pg.click("[data-act=chgo][data-k=day]")
        pg.wait_for_selector("#chA")
        check("What time do you usually get up?" in pg.inner_text(".chlog"), "Sam did not ask the first question")
        n0 = pg.evaluate("JSON.parse(localStorage.getItem('fq:mine')).length")
        pg.fill("#chA", "I gets up at seven.")
        pg.click("[data-act=chsend]")
        pg.wait_for_timeout(150)
        check(pg.locator(".chre mark.chfx").count() >= 1 and "get up at seven" in pg.inner_text(".chlog .sline:last-of-type"), "Sam did not say the fixed answer back: " + pg.inner_text(".chlog")[-200:])
        check(pg.inner_text("#chA") == "" and pg.evaluate("document.getElementById('chA').value") == "", "the answer stayed in the box")
        pg.fill("#chA", "Eggs.")
        pg.click("[data-act=chsend]")
        pg.wait_for_timeout(150)
        check("full sentence" in pg.inner_text(".chlog") and pg.locator(".chhint").count() == 1, "a short answer was not asked again")
        for _ in range(12):
            if pg.locator(".chsum").count():
                break
            pg.click("[data-act=chskip]")
            pg.wait_for_timeout(80)
        check(pg.locator(".chsum").count() == 1 and "I get up at seven." in pg.inner_text(".chsum"), "no summary of the conversation")
        pg.click("[data-act=chsave]")
        pg.wait_for_timeout(200)
        check(pg.evaluate("JSON.parse(localStorage.getItem('fq:mine')).length") == n0 + 1, "the fixed answer was not saved")
        check(pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).chat.done.day") == 1, "the conversation was not counted")

        # the grammar X-ray: a text, its structures, the reason of a sentence, and a practice made of it
        pg.evaluate("location.hash='#xray'")
        pg.wait_for_timeout(200)
        pg.click("[data-act=xrsample][data-i='2']")
        pg.wait_for_timeout(200)
        check(pg.locator(".xrsn").count() >= 6 and pg.locator(".xrfp .xrc").count() >= 4, "the X-ray did not read the text")
        check("past perfect" in pg.inner_text(".xrfp") and "should have" in pg.inner_text(".xrfp"), "the X-ray missed structures: " + pg.inner_text(".xrfp"))
        pg.click("[data-act=xropen][data-i='1']")
        pg.wait_for_timeout(150)
        check(pg.locator(".xrsn.on .track").count() == 1 and pg.locator(".xrsn.on .bd li").count() >= 2, "a sentence of the X-ray has no train or reasons")
        pg.click(".xrfp [data-act=xrf] >> nth=0")
        pg.wait_for_timeout(100)
        check(pg.evaluate("[...document.querySelectorAll('.xrsn')].filter(x=>!x.hidden).length") < pg.locator(".xrsn").count(), "the structure filter showed every sentence")
        pg.click("[data-act=xrdrill]")
        pg.wait_for_timeout(150)
        kinds = set()
        for _ in range(12):
            if pg.locator("[data-act=xrans]").count():
                kinds.add("kind"); pg.click("[data-act=xrans] >> nth=0")
            elif pg.locator("[data-act=xrput]").count() or pg.locator("[data-act=xrun]").count():
                kinds.add("ord")
                while pg.locator("[data-act=xrput]").count() and not pg.locator("[data-act=xrnext]").count():
                    pg.click("[data-act=xrput] >> nth=0"); pg.wait_for_timeout(40)
            elif pg.locator("[data-act=xrtap]").count():
                kinds.add("fix"); pg.click("[data-act=xrtap] >> nth=0")
            pg.wait_for_timeout(80)
            check(pg.locator(".fb").count() == 1, "an X-ray exercise gave no answer")
            pg.click("[data-act=xrnext]")
            pg.wait_for_timeout(120)
            if pg.locator("[data-act=xrnext]").count() == 0 and pg.locator("[data-act=xrans],[data-act=xrtap],[data-act=xrput]").count() == 0:
                break
        check(kinds == {"kind", "fix", "ord"} and "תרגלת את הטקסט" in pg.inner_text("main"), "the practice of a text: " + str(kinds))
        # the checker: marks in place, a card for one mark, one fix, fix all, professional wording, the learner's mistakes and a workout
        pg.evaluate("location.hash='#check'")
        pg.wait_for_timeout(200)
        pg.fill("#ckT", "Yesterday I go to the beach and we was happy. I live in Gedera since three years. Send me the report ASAP.")
        pg.click("[data-act=ckgo]")
        pg.wait_for_timeout(200)
        check(pg.locator(".ckm.real").count() == 3 and pg.locator(".ckscore").count() == 1, "the checker did not mark the mistakes: " + str(pg.locator(".ckm").count()))
        pg.click(".ckm.real >> nth=0")
        pg.wait_for_timeout(100)
        check(pg.locator(".ckcard").count() == 1 and "went" in pg.inner_text(".ckcard"), "no card for a mark")
        pg.click(".ckcard [data-act=ckfix]")
        pg.wait_for_timeout(150)
        check(pg.locator(".ckm.real").count() == 2 and "I went" in pg.inner_text(".ckout"), "one fix did not change only its word")
        pg.click("[data-act=ckall]")
        pg.wait_for_timeout(200)
        check(pg.locator(".ckm.real").count() == 0 and "I've lived in Gedera for three years" in pg.inner_text(".ckout"), "fix all did not go to the end: " + pg.inner_text(".ckout")[:200])
        check(pg.locator(".cktone").count() == 0 and pg.locator(".cknote").count() == 1, "professional wording shows before it is asked for")
        pg.click("[data-act=ckpro]")
        pg.wait_for_timeout(100)
        check(pg.locator(".cktone").count() >= 2, "no professional wording")
        pg.click(".cktone [data-act=cktone] >> nth=0")
        pg.wait_for_timeout(150)
        check("Could you send me the report" in pg.inner_text(".ckout"), "the professional wording was not put in")
        pg.click("[data-act=ckdna]")
        pg.wait_for_timeout(200)
        check(pg.locator(".ckk").count() >= 3, "the learner's mistakes are not counted")
        pg.click(".ckk [data-act=ckdrill] >> nth=0")
        pg.wait_for_timeout(300)
        check(pg.locator(".ckbad").count() == 1 and pg.locator("#ckA").count() == 1, "no workout for a kind of mistake")
        pg.click("[data-act=ckdcheck]")
        pg.wait_for_timeout(150)
        check(pg.locator(".fb.no").count() == 1, "an unchanged wrong sentence was not marked as wrong")

        # a text shared from another app opens in the X-ray
        sp = pg.context.new_page()
        sp.goto(url.split("#")[0].split("?")[0] + "?title=Hi&text=" + urllib.parse.quote("We have finished the tests, and the release is ready. If you agree, we will publish it tomorrow."))
        sp.wait_for_timeout(700)
        check(sp.evaluate("location.hash") == "#xray" and "?" not in sp.evaluate("location.href") and sp.locator(".xrsn").count() == 2, "a shared text did not open in the X-ray")
        sp.close()

        # the coach's part ends here; practice modes of the new steps
        for m in ("pick", "wag", "chain", "tiles", "shadow", "weak"):
            check(run_session(pg, m, shelf="talk" if m == "shadow" else "build"), f"practice mode {m} did not reach the summary")

        # phase 3: placement test to the end, the map, XP and achievements
        pg.evaluate("location.hash='#home'")
        pg.wait_for_timeout(150)
        xp0 = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).xp")
        check(xp0 > 0, "no XP after practice")
        pg.evaluate("location.hash='#progress'")
        pg.wait_for_timeout(150)
        check(pg.locator(".player").count() == 1 and pg.locator(".shst .trol").count() == 1, "progress: no player card or no Trolley")
        pg.evaluate("location.hash='#practice'")
        pg.wait_for_timeout(150)
        check(pg.locator("button.quest").count() == 3 and pg.locator(".host .trol").count() == 1, "practice: no 3 quests or no Trolley")
        pg.evaluate("location.hash='#place'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=plstart]")
        for _ in range(30):
            if not pg.locator("[data-act=plans]").count():
                break
            pg.locator("[data-act=plans]").first.click()
            pg.wait_for_timeout(60)
        check(pg.locator("[data-act=plcando]").count() == 15, "placement: no speaking questions")
        pg.click("[data-act=plfinish]")
        check(pg.locator("#err").inner_text() != "", "placement: finished without answering the speaking questions")
        for i in range(5):
            pg.locator(f"[data-act=plcando][data-i='{i}'][data-v='{2 if i < 2 else 0}']").click()
        pg.click("[data-act=plfinish]")
        pg.wait_for_timeout(200)
        place = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).place")
        check(place and place["s"] == 1 and 0 <= place["world"] <= 6, "placement result not saved: " + str(place))
        check(pg.locator("text=הטעויות, עם ההסבר המלא").count() + pg.locator("text=לא טעית באף שאלה").count() == 1, "placement: no review of mistakes")
        pg.evaluate("location.hash='#map'")
        pg.wait_for_timeout(150)
        check(pg.locator(".world").count() == 7 and pg.locator(".herechip", has_text="אתה כאן").count() == 1, "map: worlds or 'you are here'")
        check(pg.locator("a.unit.ready[href^='#unit-']").count() == pg.evaluate("window.UNITS.length") and pg.locator(".unit.on").count() == 1, "map: built units or the current one")
        check(pg.locator("a.unit.ready[href='#sounds']").count() == 1 and pg.locator("a.unit.ready[href='#words']").count() == 1, "map: World 0 links to the sounds and words pages")
        hp = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        check(bool(hp.get("cu")), "placement did not choose a home unit")
        pg.evaluate("location.hash='#progress'")
        pg.wait_for_timeout(150)
        check(pg.locator(".ach.got").count() >= 3, "progress: achievements not shown")

        # the checker inside a round: a wrong answer with a typical mistake gets one more try, before the answer is shown
        pg.evaluate("location.hash='#practice'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=ptab][data-k=build]")
        pg.locator("[data-act=start][data-mode=trans]").first.click()
        pg.wait_for_timeout(200)
        pg.fill("#sp", "She work in a bank every day.")
        pg.click("[data-act=trcheck]")
        pg.wait_for_timeout(150)
        check(pg.locator(".ckself .ckm.real").count() >= 1 and pg.inner_text("[data-act=trcheck]") == "בדוק שוב" and pg.locator("#sp:disabled").count() == 0, "no second try with the mistake marked")
        check("works" not in pg.inner_text(".ckself"), "the second try gives the answer away")
        pg.click("[data-act=ckgive]")
        pg.wait_for_timeout(150)
        check(pg.locator(".ckself").count() == 0 and pg.locator("#fb .fb.no").count() == 1, "'show me the answer' did not show it")
        pg.click("[data-act=quit]")
        pg.wait_for_timeout(150)
        # phase 5 lab: game modes, compass, sounds, listening, 60 seconds, recording, debate, ladder
        for m in ["trans", "timeline", "chunks", "real", "dict"]:
            check(run_session(pg, m, shelf="ear" if m in ("real", "dict") else "build"), f"lab mode {m} did not reach the summary")
        pg.evaluate("location.hash='#practice'")
        pg.wait_for_timeout(150)
        check(run_session(pg, "words", page="words"), "words did not reach the summary")
        pg.evaluate("location.hash='#compass'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=cmp][data-k=st][data-v=past]")
        pg.click("[data-act=cmp][data-k=f][data-v='?']")
        pg.click("[data-act=cmp][data-k=si][data-v='2']")
        pg.wait_for_timeout(100)
        check(pg.locator("#view .card .ltr", has_text="Did he work from home yesterday?").count() == 1, "compass did not build the question")
        pg.evaluate("location.hash='#sound-th'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=sdrill]")
        for _ in range(10):
            pg.locator("#opts button").first.click()
            pg.click("[data-act=snext]")
            pg.wait_for_timeout(40)
        check(pg.locator(".fin [data-act=sdrill]").count() == 1 and pg.locator(".fin .trol").count() == 1 and pg.locator(".fin .cta").count() == 1, "sound drill did not end")
        pg.evaluate("location.hash='#listen-0'")
        pg.wait_for_timeout(150)
        pg.locator("[data-act=lans]").first.click()
        pg.wait_for_timeout(100)
        check(pg.locator(".bubble").count() >= 2, "listening: transcript not shown after the answer")
        pg.click(".acts .btn")
        pg.wait_for_timeout(200)
        check(pg.locator(".fin .trol").count() == 1 and pg.locator(".fin .cta").count() == 1 and not pg.locator("#nav").is_visible(), "listening does not end like a station")
        pg.evaluate("location.hash='#sixty'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=sxstart]")
        pg.fill("#sxt", "I work from home and I usually start at eight")
        pg.click("[data-act=sxstop]")
        pg.wait_for_timeout(150)
        check(pg.locator("text=מילים בדקה").count() >= 1, "60 seconds: no fluency numbers")
        pg.click(".acts .btn")
        pg.wait_for_timeout(200)
        check(pg.locator(".fin .trol").count() == 1, "60 seconds does not end like a station")
        pg.evaluate("location.hash='#record'")
        pg.wait_for_timeout(150)
        pg.click("[data-act=rcstart]")
        pg.wait_for_timeout(1200)
        pg.fill("#rct", "I'm a teacher and this week I worked a lot")
        pg.click("[data-act=rcstop]")
        pg.wait_for_timeout(700)
        pg.fill("#rct", "I'm a teacher and this week I worked a lot")
        pg.click("[data-act=rcsave]")
        pg.wait_for_timeout(500)
        pg.evaluate("location.hash='#debate'")
        pg.wait_for_timeout(150)
        pg.locator("[data-act=dbpick]").first.click()
        pg.click("[data-act=dbside][data-v=pro]")
        pg.wait_for_timeout(500)
        if pg.locator("#db0").count():
            pg.fill("#db0", "In my opinion, it saves time.")
            pg.click("[data-act=dbsave]")
        else:
            for _ in range(3):
                pg.fill("#dbA", "In my opinion, it saves time on the road.")
                pg.click("[data-act=dbsend]")
                pg.wait_for_timeout(400)
            pg.click("[data-act=dbfb]")
            pg.wait_for_timeout(600)
            check(pg.locator("text=המשוב של המאמן").count() == 1, "debate: no coach feedback")
        pg.evaluate("location.hash='#ladder'")
        pg.wait_for_timeout(150)
        pg.locator("[data-act=ldopen]").first.click()
        pg.locator("[data-act=ldfeel]").nth(2).click()
        pg.locator("[data-act=ldsave]").click()
        pg.wait_for_timeout(200)
        lab = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        check(len(lab.get("flu", [])) >= 1, "60 seconds not saved")
        check(len(lab.get("recs", [])) == 1 and lab["recs"][0]["w"] >= 5, "monthly recording not saved: " + str(lab.get("recs")))
        check(len(lab.get("ladder", {})) == 1, "ladder step not saved")
        check(lab.get("snd", {}).get("th") is not None and len(lab.get("lst", {})) + 1 >= 1, "sound drill score not saved")
        check(lab.get("deb", 0) >= 1, "debate not counted")
        has_audio = pg.evaluate("""() => new Promise(res => { const r = indexedDB.open('fluent-quest-audio', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec');
            r.onsuccess = () => { try { const q = r.result.transaction('rec').objectStore('rec').count(); q.onsuccess = () => res(q.result); q.onerror = () => res(-1); } catch (e) { res(-2); } }; r.onerror = () => res(-3); })""")
        check(has_audio == 1, "the monthly recording's audio was not kept on the device: " + str(has_audio))

        real = [e for e in errors if "401" not in e and "Failed to load resource" not in e]
        check(not real, "script errors: " + " | ".join(real[:5]))
        b.close()
        b = p.chromium.launch(**kw)
        ctx2 = b.new_context(viewport={"width": 360, "height": 780})
        ctx2.add_init_script(AUTO)
        v1 = open(os.path.join(FIX, "progress_v1.json"), encoding="utf8").read()
        ctx2.add_init_script("if(!localStorage.getItem('fq:progress'))localStorage.setItem('fq:progress'," + json.dumps(v1) + ")")
        pg2 = ctx2.new_page()
        err2 = []
        pg2.on("pageerror", lambda e: err2.append(str(e)))
        pg2.goto(url)
        pg2.wait_for_timeout(1200)
        up = pg2.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        raw = json.loads(v1)
        check(up["v"] == 2 and up["xp"] > 0 and up["answers"] == raw["answers"] and len(up["deck"]) == len(raw["deck"]), "upgrade from version 1 lost or did not count progress")
        check(pg2.locator(".cel").count() >= 1, "no welcome message after the upgrade")
        check(not err2, "upgrade: script errors " + " | ".join(err2[:3]))
        b.close()

        # the path: a new learner in unit u1b, from the first lesson to a tool that stays in memory, words and the unit test
        b = p.chromium.launch(**kw)
        # the coach: the day's steps above the main button and on the practice screen, a round that pushes structures, and the map
        cx = b.new_context(viewport={"width": 360, "height": 780})
        cx.add_init_script(AUTO)
        pc = cx.new_page()
        errc = []
        pc.on("pageerror", lambda e: errc.append(str(e)))
        pc.goto(url)
        pc.wait_for_timeout(900)
        pc.evaluate("""() => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.cu = 'u2a'; P.nd['g:u1f'] = 1; P.missions.w1 = Object.assign(P.missions.w1 || {}, { done: 1 }); const n = Math.floor(Date.now() / 864e5);
          ['be1', 'beq', 'ps', 'psn', 'doq', 'whq', 'thr', 'hv', 'can'].forEach(id => { P.mem[id] = { b: 2, d: n + 5 }; P.les[id] = { d: 15, t: 1 };
            P.tools[id] = Object.assign(P.tools[id] || {}, { rec: 8, build: 6, say: id === 'ps' ? 6 : 1, fast: 0 }) });
          P.xp = 500; localStorage.setItem('fq:progress', JSON.stringify(P)); }""")
        pc.reload()
        pc.wait_for_timeout(900)
        check(pc.locator(".gobar .costrip").count() == 1 and pc.locator(".cta").count() == 1, "home: no coach line above the main button, or a second main button")
        pc.click(".costrip")
        pc.wait_for_timeout(200)
        steps = pc.locator(".modal .costeps li").all_inner_texts()
        check(len(steps) == 3 and "לקדם שלב" in steps[1] and "Sam" in steps[2], "the coach's day: " + " | ".join(steps))
        pc.click(".modal .costeps li:nth-child(2) [data-act=coach]")
        pc.wait_for_timeout(400)
        check(pc.evaluate("location.hash") == "#session" and pc.locator(".modal").count() == 0, "the coach's round did not start")
        for step in range(40):
            if pc.locator(".fin h1").count():
                break
            if pc.locator("#opts").count():
                pc.locator("#opts button:not(:disabled)").first.click()
            elif pc.locator("#bank").count():
                pc.locator("#bank button").first.click()
                pc.click("[data-act=tcheck]")
            elif pc.locator("#sp").count():
                pc.fill("#sp", "I work here")
                for act in ("scheck", "trcheck", "dcheck"):
                    if pc.locator(f"[data-act={act}]").count():
                        pc.click(f"[data-act={act}]")
                        break
                pc.wait_for_timeout(200)
            elif special(pc, step):
                continue
            pc.wait_for_timeout(60)
            if pc.locator("[data-act=next]").count():
                pc.locator("[data-act=next]").last.click()
            pc.wait_for_timeout(60)
        check(pc.locator(".fin h1").count() == 1, "the coach's round did not end: " + pc.inner_text("#view")[:160])
        pc.evaluate("location.hash = '#practice'")
        pc.wait_for_timeout(300)
        check(pc.locator(".coachc .costeps li.done").count() == 1 and pc.locator(".cta").count() == 1, "the practice screen: the coach's round is not marked done")
        pc.evaluate("location.hash = '#fluency'")
        pc.wait_for_timeout(300)
        check(pc.locator(".flab").count() >= 5 and pc.locator(".fl4 div").count() == 4, "the map of what I can say is empty")
        pc.click("[data-act=flab][data-k=routine]")
        pc.wait_for_timeout(150)
        check(pc.locator(".flab.on .flr").count() >= 2, "an ability does not show its structures")
        check(pc.evaluate("document.documentElement.scrollWidth") <= 360, "the map is wider than the screen")
        check(not errc, "the coach: script errors " + " | ".join(errc[:3]))
        cx.close()
        ctx3 = b.new_context(viewport={"width": 320, "height": 600})
        pg = ctx3.new_page()
        err3 = []
        pg.on("pageerror", lambda e: err3.append(str(e)))
        pg.goto(url)
        pg.wait_for_timeout(700)
        get = lambda: pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        has = lambda s: pg.locator("text=" + s).count() >= 1
        today = pg.evaluate("Math.floor(new Date(new Date().toDateString() + ' UTC').getTime() / 864e5)")

        def go(h):
            pg.evaluate("h => { location.hash = h }", "#" + h)
            pg.wait_for_timeout(150)

        def cta():
            go("home")
            pg.click(".gobar .cta")
            pg.wait_for_timeout(200)
        pg.wait_for_function("!!localStorage.getItem('fq:progress')")
        # u1b opens after the unit test of u1a
        pg.evaluate("() => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.nd['g:u1a'] = 1; P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }")
        pg.reload()
        pg.wait_for_timeout(700)
        go("unit-u1b")
        go("home")
        cta()
        check(pg.locator(".tip").count() == 1 and pg.locator(".acts [data-act=next]").is_visible(), "the first lesson does not open with a tip and a button")
        pg.click("[data-act=next]")
        pg.wait_for_timeout(60)
        # a wrong choice says why and lets the learner choose again; the right one opens the sheet
        v = pg.evaluate(RIGHT)
        pg.locator(f'#opts button:not([data-v="{v}"])').first.click()
        pg.wait_for_timeout(60)
        check(pg.locator(".whyno").count() == 1 and len(pg.inner_text(".whyno")) > 30 and pg.locator(".sheet").count() == 0, "no reason after a first mistake")
        pg.click(f'#opts button[data-v="{v}"]')
        pg.wait_for_timeout(300)
        check(pg.locator(".sheet.ok .btn").is_visible() and pg.evaluate("(() => { const r = document.querySelector('.sheet .btn').getBoundingClientRect(); return r.bottom <= innerHeight && r.top > innerHeight / 2 })()"), "the answer sheet is not at the bottom of the screen")
        w = pg.locator(".sheet .wd")
        w.first.click()
        check(pg.locator(".wpop").count() == 1, "a tapped word does not show its Hebrew")
        check(len(pg.inner_text(".sheet .why1")) > 20, "no reason after a right answer")
        pg.click("[data-act=next]")
        guided(pg, right=True, stop_at=2)
        at = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress')).res.i")
        check(at >= 3, "the lesson is not saved step by step: " + str(at))
        pg.reload()
        pg.wait_for_timeout(600)
        go("home")
        check(pg.locator(".gobar [data-act=resume]").count() == 1, "a lesson that was stopped is not offered again")
        pg.click(".gobar [data-act=resume]")
        pg.wait_for_timeout(150)
        check(get()["res"]["i"] == at, "the lesson did not continue from the same step")
        guided(pg)
        check(has("השיעור הושלם") and get()["les"]["ps"]["d"] == 1, "lesson 1 did not end well: " + str(get().get("les")))
        check(pg.locator(".cel").count() == 0, "a message covers the end of the lesson")
        check(pg.locator(".fin .cta").is_visible(), "no button to the next station at the end of a lesson")
        # with the focus on grammar (the default) the next station is lesson 2, not the words. The first station of the day shows the streak on the way
        check(pg.locator(".fin .trol").count() == 1 and pg.locator(".fin .cta small").inner_text().startswith("לבנות"), "the end of the lesson: " + pg.inner_text(".fin"))
        pg.click(".fin .cta")
        pg.wait_for_timeout(200)
        check(pg.locator(".bigm.st-streak .wkr .on").count() == 1, "the streak is not celebrated after the first station of the day")
        while pg.locator(".bigm").count():
            pg.click("[data-act=stnext]")
            pg.wait_for_timeout(200)
        check(pg.locator(".shead").count() == 1, "the next station did not open after the streak")
        guided(pg)
        check(has("השיעור הושלם"), "lesson 2 did not end")
        # the words are still on the path, for whoever wants them
        go("home")
        w = pg.locator(".line .nd.opt.k-words").first
        w.scroll_into_view_if_needed()
        w.click()
        pg.click(".modal [data-act=words]")
        pg.wait_for_timeout(200)
        guided(pg, right=True)
        check(has("8 מילים חדשות") and len(get()["voc"]) == 8 and get()["nd"].get("w:u1b:0") == 1, "the word lesson did not add 8 words: " + str(get().get("voc")))
        for n in (2, 3):
            go("home")
            check(pg.locator(".line .now").get_attribute("aria-label").startswith(["", "לבנות", "להבחין", "לדבר"][n]), f"the next station is not lesson {n + 1}: " + str(pg.locator(".line .now").get_attribute("aria-label")))
            pg.click(".line .now")
            pg.wait_for_timeout(200)
            guided(pg, right=n == 3)
            check(has("השיעור הושלם"), f"lesson {n + 1} did not end")
        check(get()["me"].get("ps") == "I work near my home.", "my own sentence was not kept")
        # a failed test, then one that passes
        cta()
        guided(pg, stop_at=None)
        check(has("עוד לא, וזה בסדר") and "ps" not in get()["mem"], "a failed test opened the memory of the tool")
        pg.click("[data-act=lesson][data-n='4']")
        pg.wait_for_timeout(150)
        guided(pg, right=True)
        m = get()["mem"].get("ps")
        check(has("עברת את המבחן") and m and m["b"] == 0 and m["d"] == today + 1, "a full test did not open the memory: " + str(m) + " today " + str(today))
        go("tool-ps")
        check(pg.locator(".memt .now").count() == 1 and pg.locator(".lesr").count() == 5, "the tool page does not show the lessons and the memory steps")
        # the focus on grammar can be turned off, and then the words come back in the warm up
        go("progress")
        gram = pg.locator("[data-act=setb][data-k=gram]")
        check(gram.get_attribute("aria-pressed") == "true", "the focus on grammar is not on by default")
        gram.click()
        pg.wait_for_timeout(150)
        check(gram.get_attribute("aria-pressed") == "false", "the focus on grammar does not turn off")
        # tomorrow: the memory check and the words come first
        pg.evaluate("d => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.mem.ps.d = d; for (const w in P.voc) P.voc[w].d = d; P.daily.plan = {}; P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }", today)
        pg.reload()
        pg.wait_for_timeout(700)
        go("home")
        check("חימום" in pg.inner_text(".gobar"), "the review does not come first: " + pg.inner_text(".gobar"))
        cta()
        guided(pg, right=True)
        P = get()
        check(has("החימום הושלם") and P["mem"]["ps"]["b"] == 1 and P["mem"]["ps"]["d"] == today + 3, "the memory check did not move on: " + str(P["mem"]["ps"]))
        check(sum(1 for x in P["voc"].values() if x["b"] == 1) == 5, "the words did not move on: " + str(P["voc"]))
        go("progress")
        gram.click()
        pg.wait_for_timeout(150)
        check(gram.get_attribute("aria-pressed") == "true", "the focus on grammar does not turn on again")
        go("practice")
        check(pg.locator(".cta").count() == 1, "practice: not exactly one main button")
        pg.click("[data-act=talk]")
        pg.wait_for_timeout(150)
        pg.click("[data-act=notalk]")
        pg.wait_for_timeout(100)
        check(pg.locator("[data-act=repdone]").count() == 0 and pg.locator("[data-act=sayrev]").count() == 0, "speaking was not replaced by building")
        guided(pg)
        check(has("סיימת לדבר"), "the speaking round did not end")
        # an episode of the story: it opens with what happened before, the learner chooses what to say, and it can be stopped
        go("practice")
        pg.click("a[href='#story']")
        pg.wait_for_timeout(150)
        pg.click("[data-act=story][data-u=u1b]")
        pg.wait_for_timeout(200)
        check(pg.locator(".sopen h1").count() == 1 and "בפרק הקודם" in pg.inner_text(".srec"), "the episode does not open with what happened before")
        pg.click("[data-act=next]")
        pg.wait_for_timeout(100)
        check(pg.locator(".sline .bubble").count() == 1 and pg.locator(".snar").count() == 1 and pg.locator(".sask").count() == 1, "the first scene is not complete")
        guided(pg, right=True, stop_at=2)
        check(pg.locator(".bubble.me").count() == 1, "what the learner said is not in the conversation")
        at = get()["res"]["i"]
        pg.click("[data-act=quit]")
        pg.wait_for_timeout(150)
        pg.click(".gobar [data-act=resume]")
        pg.wait_for_timeout(150)
        check(get()["res"]["i"] == at and pg.locator(".bubble").count() >= 1, "the episode did not continue from the same place")
        guided(pg, right=True)
        check(has("סוף הפרק") and get()["nd"].get("y:u1b") == 1 and has("הרבה שאלות"), "the episode did not end: " + pg.inner_text("#view")[:200])
        go("story")
        check(pg.locator(".epn.on").count() == 1 and pg.locator("[data-act=story]").count() == 3, "the list of episodes is wrong")
        # a journey: choose at five stations, then say all five
        go("practice")
        pg.click("[data-act=trip]")
        pg.wait_for_timeout(150)
        check(pg.locator(".trail i").count() == 5 and pg.locator("#opts button").count() == 3, "the journey does not open")
        guided(pg, right=True)
        check(has("המסע הושלם") and pg.locator(".tripe .row").count() == 5, "the journey did not end")
        # the fast train without speaking: building, and it still counts
        go("practice")
        pg.click(".gcard[data-act=flow]")
        pg.wait_for_timeout(150)
        pg.click("[data-act=next]")
        pg.wait_for_timeout(80)
        check(pg.locator(".frail #kmh").count() == 1, "no speed in the fast train")
        pg.click("[data-act=notalk]")
        pg.wait_for_timeout(100)
        check(pg.locator("#bank, #opts").count() == 1, "the quiet train does not change to building")
        guided(pg, right=True)
        check(has("הגעת לתחנה") and get()["stat"]["flowBest"] == 0, "the quiet train did not end well")
        # a tool that went badly is strengthened before the next station
        pg.evaluate("() => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.rt.ps = '1100010000'; P.daily.plan = { warm: 1 }; P.nd['g:u1g'] = 1; P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }")
        pg.reload()
        pg.wait_for_timeout(700)
        go("home")
        check("לחזק" in pg.inner_text(".gobar"), "a weak tool is not strengthened: " + pg.inner_text(".gobar"))
        cta()
        guided(pg, right=True)
        check(has("זה חזק יותר") and "לחזק" not in pg.inner_text(".fin .cta"), "the strengthening round did not end")
        # the unit test opens a whole unit
        go("unit-u1c")
        pg.locator(".unext [data-act=gate]").click()
        pg.wait_for_timeout(150)
        guided(pg, right=True)
        P = get()
        check(has("היחידה הושלמה") and P["nd"].get("g:u1c") == 1 and "doq" in P["mem"] and "whq" in P["mem"], "the unit test did not open the unit: " + str(P["nd"]))
        # passing the unit test moves the home screen on to the next unit by itself
        nxu = pg.evaluate("(() => { const U = window.UNITS; return U[U.findIndex(u => u.id === 'u1c') + 1] })()")
        check(P["cu"] == nxu["id"] and has("היחידה הבאה נפתחה") and has(nxu["title"]), "the home screen did not move on to the next unit: " + str(P["cu"]))
        go("home")
        check(nxu["title"] in pg.inner_text("#view") and pg.locator(".line .nd.now").count() == 1, "home after a unit is not the next unit")
        go("progress")
        check(pg.locator(".talkc").count() == 1, "no card about the speech")
        check(pg.locator("#p-me .memr").count() == 3, "the memory board does not list the tools")
        pg.click("[data-act=goal][data-v='4']")
        pg.click("[data-act=setb][data-k=snd]")
        check(get()["goal"] == 4 and pg.evaluate("JSON.parse(localStorage.getItem('fq:settings')).snd") is False, "the daily goal or the sound setting was not saved")
        check(not err3, "lessons: script errors " + " | ".join(err3[:3]))
        b.close()

        # the fun part: a gift, the shop, the two games, the stamp of a unit, and effects that can be turned off
        b = p.chromium.launch(**kw)
        ctx5 = b.new_context(viewport={"width": 360, "height": 640})
        pg = ctx5.new_page()
        err5 = []
        pg.on("pageerror", lambda e: err5.append(str(e)))
        pg.clock.install()

        def tick(ms):
            """The page's clock moves by ms. A moment of real time lets the page handle what is not a timer: a new address, a save."""
            pg.clock.run_for(ms)
            time.sleep(0.05)

        def until(cond, what):
            for _ in range(80):
                if cond():
                    return
                tick(100)
            check(False, "waited in vain for " + what)
        pg.goto(url)
        until(lambda: pg.evaluate("!!localStorage.getItem('fq:progress')"), "the first save")
        tick(300)
        get = lambda: pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        pg.evaluate("""() => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.cu = 'u1b'; P.hi = 0; P.xp = 1000; for (const t of ['be1', 'beq', 'ps', 'psn']) { P.les[t] = { d: 15, t: 1 }; P.mem[t] = { b: 1, d: 999999, n: 1, u: 1 }; }
            P.nd = { 'w:u1b:0': 1, 'w:u1b:1': 1, 'f:ps': 1, 'r:u1b': 1 }; for (let i = 0; i < 12; i++) P.lst[i] = 1; P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }""")
        pg.reload()
        until(lambda: pg.locator(".bigm.st-hello").count(), "Trolley")
        tick(300)
        check(pg.locator(".bigm.st-hello").count() == 1 and get()["tix"] == 120, "Trolley did not introduce himself: " + str(get()["tix"]))
        pg.click("[data-act=stnext]")
        tick(300)
        check(pg.locator(".bigm").count() == 0 and "מתנה" in pg.inner_text(".gobar"), "no gift after a test: " + pg.inner_text(".gobar"))
        pg.click(".gobar .cta")
        tick(1500)
        check(pg.locator(".bigm.st-chest.open").count() == 1 and get()["wear"].get("h") == "cap" and get()["nd"].get("c:ps") == 1, "the gift did not open")
        pg.click("[data-act=stnext]")
        tick(3000)
        check(pg.locator(".line .now.k-chest").count() == 1 and pg.locator(".trbtn.onl").evaluate("e => e.style.transform") == "", "Trolley did not arrive at the next station")
        pg.click(".trbtn.onl")
        tick(100)
        check(len(pg.inner_text(".tsay")) > 10, "Trolley says nothing")
        pg.evaluate("location.hash = '#shop'")
        tick(200)
        until(lambda: pg.locator(".good[data-k='c:mint']").count(), "the shop")
        pg.click(".good[data-k='c:mint']")
        tick(200)
        check(get()["tix"] == 120 and "c:mint" not in get()["own"] and pg.locator(".gsh [data-act=pay]").count() == 1, "one tap on a new color must only show it")
        pg.click(".gsh [data-act=pay]")
        tick(200)
        P = get()
        check(P["tix"] == 40 and P["own"].get("c:mint") == 1 and P["wear"]["c"] == "mint" and pg.locator(".good.on[data-k='c:mint']").count() == 1, "buying a color did not work: " + str(P["tix"]))
        pg.click(".gsh [data-act=mclose]")
        pg.click("[data-act=shtab][data-k=h]")
        tick(50)
        pg.click(".good[data-k='h:crown']")
        tick(100)
        check(get()["tix"] == 40 and "h:crown" not in get()["own"] and pg.locator(".gsh .bar").count() == 1 and pg.locator("[data-act=pay]").count() == 0, "a crown without enough tickets")
        pg.click(".gsh [data-act=mclose]")
        for shelf in "chgnab":
            pg.click(f"[data-act=shtab][data-k={shelf}]")
            tick(50)
            check(pg.locator(".good .trol svg").count() >= 6 and pg.evaluate("document.documentElement.scrollWidth") <= 361, "the shelf is empty or wider than the screen: " + shelf)
        # the pairs race: a right pair counts, a wrong one does not, and the minute ends by itself
        pg.evaluate("location.hash = '#practice'")
        tick(200)
        until(lambda: pg.locator(".gcard[data-act=race]").count(), "the practice screen")
        pg.click(".gcard[data-act=race]")
        tick(600)
        until(lambda: pg.locator("[data-act=arcgo]").count(), "the opening of the game")
        pg.click("[data-act=arcgo]")
        tick(400)
        check(pg.locator(".rboard button").count() == 10, "the board of the race is not full")
        PAIR = """bad => { const V = Object.fromEntries(Object.values(window.VOCAB).join('|').split('|').map(x => x.split('='))), q = k => [...document.querySelectorAll(`.rboard [data-k="${k}"]:not(.ok):not(.ent)`)];
            for (const a of q(0)) { const h = V[a.textContent], y = h && q(1).find(x => bad ? x.textContent !== h : x.textContent === h); if (y) { a.click(); y.click(); return true } } return false }"""
        n = 0
        for _ in range(14):
            n += 1 if pg.evaluate(PAIR, False) else 0
            tick(600)
        check(n >= 8 and int(pg.inner_text("#rsc")) == n, f"right pairs are not counted: {n}, {pg.inner_text('#rsc')}")
        pg.evaluate(PAIR, True)
        tick(300)
        check(int(pg.inner_text("#rsc")) == n, "a wrong pair was counted")
        tick(62000)
        P = get()
        check(pg.locator(".arce").count() == 1 and P["stat"]["raceBest"] == n and P["nd"].get("r:u1b") == 2 and P["daily"]["sess"].get("race") == 1, "the race did not end well: " + str(P["stat"]))
        # the bridge: a whole sentence lets the train pass, and without an answer it stops three times
        pg.click(".finb .ghost")
        tick(300)
        while pg.locator(".bigm").count():
            pg.click("[data-act=stnext]")
            tick(300)
        pg.evaluate("location.hash = '#practice'")
        tick(200)
        until(lambda: pg.locator(".gcard[data-act=bridge]").count(), "the practice screen")
        pg.click(".gcard[data-act=bridge]")
        tick(600)
        until(lambda: pg.locator("[data-act=arcgo]").count(), "the opening of the game")
        pg.click("[data-act=arcgo]")
        tick(300)
        for k in range(4):
            en = pg.evaluate("() => { const h = document.querySelector('.bq').innerText.trim(); for (const u of window.UNITS) for (const t of u.tools) for (const e of t.examples) if (e.h.trim() === h) return e.e; }")
            pg.evaluate("en => { for (const w of en.replace(/[.,!?]/g, '').split(/\\s+/)) { const x = [...document.querySelectorAll('#bank button:not(:disabled)')].find(y => y.textContent === w); if (x) x.click(); } }", en)
            tick(1700)
        check(pg.inner_text("#rsc") == "4" and pg.locator(".hearts .on").count() == 3, "four sentences did not build four bridges: " + pg.inner_text("#rsc"))
        tick(70000)
        P = get()
        check(pg.locator(".arce").count() == 1 and P["stat"]["bridgeBest"] == 4 and P["nd"].get("i:u1b") == 1 and pg.locator(".arce .card .row").count() == 3, "the bridge did not end after three misses: " + str(P["stat"]))
        # the stamp of a unit
        pg.evaluate("location.hash = '#unit-u1b'")
        tick(400)
        until(lambda: pg.locator(".unext [data-act=gate]").count(), "the unit screen")
        pg.locator(".unext [data-act=gate]").click()
        until(lambda: pg.locator(".shead").count(), "the unit test")
        wait = pg.wait_for_timeout
        pg.wait_for_timeout = tick
        guided(pg, right=True)
        pg.wait_for_timeout = wait
        until(lambda: pg.locator(".finb .cta").count(), "the end of the unit test: " + pg.inner_text("#view")[:200])
        tick(1500)
        pg.click(".finb .cta")
        tick(900)
        seen = []
        while pg.locator(".bigm").count():
            seen.append(pg.locator(".bigm").get_attribute("class"))
            pg.click("[data-act=stnext]")
            tick(900)
        check(any("st-stamp" in x for x in seen) and "u1b" in get()["stp"], "no stamp for a finished unit: " + str(seen))
        pg.evaluate("location.hash = '#shop'")
        tick(200)
        check(pg.locator(".stampx").count() == 1, "the stamp is not in the passport")
        pg.evaluate("location.hash = '#progress'")
        tick(200)
        pg.click("[data-act=setb][data-k=fx]")
        tick(100)
        check(pg.evaluate("JSON.parse(localStorage.getItem('fq:settings')).fx") is False, "the effects cannot be turned off")
        check(not err5, "the fun part: script errors " + " | ".join(err5[:3]))
        b.close()

        # the fast train with a microphone: a fake recognizer that hears what the test tells it
        b = p.chromium.launch(**kw)
        ctx4 = b.new_context(viewport={"width": 360, "height": 640})
        ctx4.add_init_script(AUTO)
        ctx4.add_init_script("""window.__say = ''; class R { start() { setTimeout(() => { const x = [{ transcript: window.__say }]; x.isFinal = true; this.onresult && this.onresult({ results: [x], resultIndex: 0 }); this.onend && this.onend(); }, 40); } stop() {} abort() {} }
            window.SpeechRecognition = window.webkitSpeechRecognition = R;""")
        pg = ctx4.new_page()
        err4 = []
        pg.on("pageerror", lambda e: err4.append(str(e)))
        pg.goto(url)
        pg.wait_for_timeout(600)
        pg.evaluate("() => { const P = JSON.parse(localStorage.getItem('fq:progress')); P.cu = 'u1b'; for (const t of ['be1', 'beq', 'ps', 'psn']) { P.les[t] = { d: 15, t: 1 }; P.mem[t] = { b: 1, d: 999999, n: 1, u: 1 }; } P.u = Date.now() + 1; localStorage.setItem('fq:progress', JSON.stringify(P)) }")
        pg.reload()
        pg.wait_for_timeout(700)
        pg.evaluate("location.hash = '#practice'")
        pg.wait_for_timeout(150)
        pg.click(".gcard[data-act=flow]")
        pg.wait_for_timeout(150)
        said = 0
        for k in range(40):
            if pg.locator(".fin").count():
                break
            if pg.locator("[data-act=saymic]").is_visible() if pg.locator("[data-act=saymic]").count() else False:
                pg.evaluate("s => { window.__say = s }", "banana" if said == 2 else pg.evaluate(HEB2EN))
                said += 1
                h = pg.inner_text(".fq")
                pg.click("[data-act=saymic]")
                pg.wait_for_timeout(150)
                if pg.locator("[data-act=sayself]").count():
                    check("banana" in pg.inner_text(".sheet"), "what the phone heard is not shown")
                    pg.click("[data-act=sayself][data-v='0']")
                    pg.wait_for_timeout(60)
                    pg.click("[data-act=next]")
                else:
                    check(pg.locator(".sheet.ok").count() == 1, "a right sentence was not accepted: " + h)
                    pg.wait_for_timeout(1600)
            elif pg.locator("[data-act=next]").count():
                pg.locator("[data-act=next]").last.click()
            pg.wait_for_timeout(60)
        P = pg.evaluate("JSON.parse(localStorage.getItem('fq:progress'))")
        wk = list(P["wk"].values())
        check(said == 12 and pg.locator(".laps").count() == 1, f"the fast train did not run twelve sentences: {said}")
        check(P["stat"]["flowBest"] >= 200 and sum(P["tools"][x]["fast"] for x in ("be1", "beq", "ps", "psn")) == 11 and len(wk) == 1 and wk[0]["c"] == 11 and wk[0]["s"] == 12, "the speed was not kept: " + str(P["stat"]) + str(wk))
        pg.evaluate("location.hash = '#progress'")
        pg.wait_for_timeout(150)
        check("שניות" in pg.inner_text(".talkc") and "קמ״ש" in pg.inner_text(".talkc"), "the speech card does not show the time")
        check(not err4, "the fast train: script errors " + " | ".join(err4[:3]))
        b.close()
    # the phone's voice: every known way to get stuck is repaired by itself, and a phone without a voice says so
    MOCK = """(() => { const MODE = '%s'; window.__said = []; class U { constructor(t) { this.text = t; this.voice = null } } let last = -1e9, paused = MODE === 'paused';
        const V = [{ name: 'net', lang: 'en-US', localService: false }, { name: 'loc', lang: 'en-US', localService: true }];
        const S = { speaking: false, pending: false, get paused() { return paused }, getVoices: () => V, addEventListener() { }, cancel() { last = performance.now() }, resume() { paused = false },
            speak(u) { if (MODE === 'dead' || paused || MODE === 'net' && u.voice && !u.voice.localService) return; if (MODE === 'stuck') { S.speaking = true; if (performance.now() - last < 60) return } if (MODE === 'empty' && u.voice) { setTimeout(() => u.onstart && u.onstart({}), 5); setTimeout(() => u.onend && u.onend({}), 12); return } window.__said.push(u.text); setTimeout(() => u.onstart && u.onstart({}), 5) } };
        Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true }); window.SpeechSynthesisUtterance = U })()"""
    with sync_playwright() as p:
        srv2, url2 = serve()
        b = p.chromium.launch(**kw)
        for mode in ("ok", "stuck", "paused", "net", "empty", "dead"):
            c6 = b.new_context(viewport={"width": 360, "height": 740}, service_workers="block")
            c6.add_init_script(MOCK % mode)
            pg = c6.new_page()
            pg.goto(url2)
            pg.wait_for_timeout(500)
            pg.evaluate("location.hash = '#listen-2'")
            pg.wait_for_timeout(200)
            for _ in range(2):
                pg.evaluate("window.__said.length = 0")
                pg.click("[data-act=lplay]")
                # after 0.8 seconds another tap starts the reading over; before that it lets the first one go on
                pg.wait_for_timeout({"net": 4200, "dead": 10600, "empty": 1500}.get(mode, 1100))
            said = pg.evaluate("[window.__said.length, window.LISTEN[2].lines.every(l => window.__said.includes(l.e))]")
            if mode == "dead":
                check(said[0] == 0 and pg.locator(".toast button").count() == 1, "a phone without a voice is silent and says nothing")
            else:
                check(said[1], f"the conversation is not read whole ({mode}): {said}")
                check(pg.locator(".bigplay.tts-on").count() == 1, f"the button does not show that the phone is reading ({mode})")
            if mode == "ok":
                pg.click("[data-act=voice]")
                pg.wait_for_timeout(300)
                pg.click("[data-act=novoice]")
                check(pg.locator(".vtip li").count() == 3, "the voice check gives no advice")
            c6.close()
        # every English word outside a button can be tapped, on every kind of page, and the drawing around it does not change
        c8 = b.new_context(viewport={"width": 360, "height": 740}, service_workers="block", has_touch=True, is_mobile=True)
        c8.add_init_script(AUTO)
        pg = c8.new_page()
        pg.goto(url2)
        pg.wait_for_timeout(500)
        PLAIN = """() => { const o = new Set(), w = document.createTreeWalker(document.querySelector('#view'), NodeFilter.SHOW_TEXT); while (w.nextNode()) { const n = w.currentNode; if (n.parentElement.closest('button,a,summary,.wd,.nowd,svg,input,textarea,select,style,script')) continue; (n.data.match(/[A-Za-z][A-Za-z'’-]*(?![0-9])/g) || []).forEach(x => o.add(x)) } return [...o] }"""
        for h in ("tool-be1", "tool-thr", "tool-phr", "tool-reb", "words", "forms", "glossary", "compass", "listen-2", "sound-th", "story", "unit-u3"):
            pg.evaluate("h => { location.hash = h }", "#" + h)
            pg.wait_for_timeout(250)
            left = pg.evaluate(PLAIN)
            check(not left, f"#{h}: words that cannot be tapped: {left[:8]}")
            check(pg.evaluate("[...document.querySelectorAll('.car b')].every(b => b.scrollWidth <= b.clientWidth + 1)"), f"#{h}: a word is wider than its wagon")
        pg.evaluate("location.hash = '#tool-phr'")
        pg.wait_for_timeout(250)
        pg.evaluate("document.querySelectorAll('details').forEach(d => { d.open = true })")
        pg.evaluate("[...document.querySelectorAll('#view .ltr, #view .en')].find(x => /put it off/.test(x.textContent)).querySelectorAll('.wd').forEach(x => { if (x.textContent === 'off') x.click() })")
        check("put off" in pg.inner_text(".wpop") and "לדחות" in pg.inner_text(".wpop"), "a phrase does not show its own meaning: " + pg.inner_text(".wpop"))
        # inside an answer: a long press shows the word and does not answer, a tap answers
        pg.evaluate("location.hash = '#practice'")
        pg.wait_for_timeout(200)
        pg.evaluate("document.querySelector('[data-act=ptab][data-k=ear]').click()")
        pg.wait_for_timeout(100)
        pg.evaluate("document.querySelector('[data-act=start][data-mode=hear]')?.click()")
        pg.wait_for_timeout(300)
        if pg.locator(".bigplay").count():
            at = pg.evaluate("(() => { const n = document.createTreeWalker(document.querySelector('#opts button'), NodeFilter.SHOW_TEXT).nextNode(), r = document.createRange(); r.setStart(n, 0); r.setEnd(n, 1); const q = r.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 } })()")
            cdp = c8.new_cdp_session(pg)
            cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [at]})
            pg.wait_for_timeout(750)
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            pg.wait_for_timeout(150)
            check(pg.locator(".wpop").count() == 1 and pg.locator("#opts button:disabled").count() == 0, "a long press inside an answer does not show the word, or it answers")
            pg.touchscreen.tap(at["x"], at["y"])
            pg.wait_for_timeout(300)
            check(pg.locator("#opts button:disabled").count() > 0, "a tap does not answer after a long press")
        else:
            check(False, "no listening question for the long press")
        c8.close()
        # a phone like Chrome on Android: a sentence that comes less than 0.45 seconds after a stop is lost without a word, every
        # voice says that it is local, and the Australian one is listed but not installed
        PHONE = """(() => { const V = ['en_AU', 'en_US'].map(l => ({ name: l, lang: l, localService: true })), log = window.__heard = []; let q = [], cur = null, cut = -1e9;
            class U { constructor(t) { this.text = t; this.voice = null } } const ev = (u, k, o) => u['on' + k] && u['on' + k](o || {}), end = (u, k, o) => { cur = null; q.shift(); ev(u, k, o); if (q.length) start(q[0]) };
            const start = u => { const id = cur = {}; setTimeout(() => { if (cur !== id || performance.now() - cut < 450) return; const l = (u.voice || u).lang.replace('-', '_'); if (l !== 'en_US') { end(u, 'error', { error: 'synthesis-failed' }); return }
                ev(u, 'start'); setTimeout(() => { if (cur !== id) return; log.push(u.text); end(u, 'end') }, 900) }, 60) };
            const S = { get speaking() { return q.length > 0 }, get pending() { return q.length > 1 }, paused: false, getVoices: () => V, addEventListener() { }, resume() { }, speak(u) { q.push(u); if (q.length === 1) start(u) }, cancel() { if (cur) cut = performance.now(); q = []; cur = null } };
            Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true }); window.SpeechSynthesisUtterance = U })()"""
        c7 = b.new_context(viewport={"width": 360, "height": 740}, service_workers="block")
        c7.add_init_script(AUTO)
        c7.add_init_script(PHONE)
        pg = c7.new_page()
        pg.goto(url2)
        pg.wait_for_timeout(500)
        pg.evaluate("location.hash = '#practice'")
        pg.wait_for_timeout(200)
        pg.evaluate("document.querySelector('[data-act=ptab][data-k=ear]').click()")
        pg.wait_for_timeout(100)
        pg.evaluate("document.querySelector('[data-act=start][data-mode=hear]').click()")
        pg.wait_for_timeout(200)
        for taps in (0, 1, 4):
            # on to the next question while the answer of the last one is still being read
            if taps:
                pg.locator("#opts button").first.click()
                pg.wait_for_timeout(700)
                pg.evaluate("document.querySelector('[data-act=next]').click()")
                pg.wait_for_timeout(100)
            pg.evaluate("window.__heard.length = 0")
            say = pg.locator(".bigplay").get_attribute("data-say")
            for _ in range(taps):
                pg.click(".bigplay")
                pg.wait_for_timeout(350)
            pg.wait_for_timeout(1900)
            check(say in pg.evaluate("window.__heard"), f"'what did you hear' is silent after {taps} taps")
        pg.evaluate("document.querySelector('[data-act=mute]').click()")
        pg.evaluate("location.hash = '#home'")
        pg.wait_for_timeout(300)
        pg.evaluate("window.__heard.length = 0; document.querySelector('[data-act=trol]').click()")
        pg.wait_for_timeout(1700)
        check(len(pg.evaluate("window.__heard")) == 1, "'cannot listen now' is still on after the round")
        pg.evaluate("location.hash = '#listen-2'")
        pg.wait_for_timeout(200)
        pg.evaluate("window.__heard.length = 0")
        pg.click("[data-act=lplay]")
        pg.wait_for_timeout(1300 * pg.evaluate("window.LISTEN[2].lines.length"))
        check(pg.evaluate("window.LISTEN[2].lines.every(l => window.__heard.includes(l.e))"), "a speaker in the conversation has a voice that is not installed")
        c7.close()
        b.close()
        srv2.shutdown()
    srv.shutdown()
    if FAILS:
        print(f"{len(FAILS)} browser check(s) failed")
        sys.exit(1)
    print("browser checks passed")


if __name__ == "__main__":
    main()
