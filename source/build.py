#!/usr/bin/env python3
"""Build Fluent Quest into source/dist/: one self-contained index.html (fonts and scripts inline) plus the PWA files.

    python source/build.py            build into source/dist/
    python source/build.py --publish  build, then copy the result to the repository root (what GitHub Pages serves)

Every release bumps VERSION: the service worker keeps the old files until it sees a new version.
"""
import base64, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.dirname(ROOT)
SRC = os.path.join(ROOT, "src")
DIST = os.path.join(ROOT, "dist")
VERSION = "fq-2026-12-20b"
JS_ORDER = ["content_common.js", "content_u0c.js", "content_u1a.js", "content_u1b.js", "content_u1g.js", "content_u1c.js", "content_u1h.js", "content_u1d.js", "content_u1e.js", "content_u1f.js", "content_u2a.js", "content_u2b.js", "content_u2h.js", "content_u2c.js", "content_u2g.js", "content_u2d.js", "content_u2e.js", "content_u2i.js", "content_u2f.js", "content_u3.js", "content_u3b.js", "content_u3h.js", "content_u3c.js", "content_u3d.js", "content_u3i.js", "content_u3e.js", "content_u3f.js", "content_u3k.js", "content_u3g.js", "content_u3j.js", "content_gloss.js", "content_dict.js", "content_lex.js", "content_u4a.js", "content_u4b.js", "content_u4g.js", "content_u4c.js", "content_u4d.js", "content_u4h.js", "content_u4e.js", "content_u4f.js", "content_u5a.js", "content_u5f.js", "content_u5b.js", "content_u5c.js", "content_u5d.js", "content_u5e.js", "content_u6a.js", "content_u6b.js", "content_u6c.js", "content_u6d.js", "content_u6e.js", "content_missions.js", "content_games.js", "content_sounds.js", "content_listen.js", "content_words.js", "content_place.js", "content_picks.js", "content_tips.js", "content_why.js", "content_vocab.js", "content_story.js", "content_trips.js", "content_map.js", "content_chat.js", "content_coach.js", "core.js", "engine.js", "store.js", "speech.js", "ai.js", "game.js", "place.js", "art.js",
            "troll.js", "fx.js", "practice.js", "lab.js", "wagons.js", "quick.js", "check.js", "gps.js", "chat.js", "xray.js", "coach.js", "ckpro.js", "lesson.js", "story.js", "shop.js", "finish.js", "arcade.js", "path.js", "views.js", "main.js"]
ICONS = ["trolley-192.png", "trolley-512.png", "trolley-maskable.png"]
PUBLISHED = ["index.html", "sw.js", "manifest.webmanifest"] + ICONS
BG = "#0a1324"

# The theme is set before the first paint, from the saved choice or from the phone (art.js keeps it up to date).
THEME_JS = """(function(){var t="auto";try{t=(JSON.parse(localStorage.getItem("fq:settings"))||{}).theme||t}catch(e){}
if(t!=="light"&&t!=="dark")t=window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.setAttribute("data-theme",t)})();"""

HEB_RANGE = "U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F"
LAT_RANGE = ("U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, "
             "U+0329, U+2000-206F, U+20AC, U+2122, U+2190-2193, U+2212, U+2215, U+FEFF, U+FFFD")


def read(name):
    with open(os.path.join(SRC, name), encoding="utf8") as f:
        return f.read()


def font_face(file, rng, family="Rubik", weight="300 900"):
    with open(os.path.join(SRC, "fonts", file), "rb") as f:
        b64 = base64.b64encode(f.read()).decode()
    return (f"@font-face{{font-family:'{family}';font-style:normal;font-display:swap;font-weight:{weight};"
            f"src:url(data:font/woff2;base64,{b64}) format('woff2');unicode-range:{rng}}}")


def duplicate_names():
    """All the app's JavaScript runs in one function scope, so a second top-level function with the same name silently
    replaces the first (and a second const or let breaks the page). Returns every such name with where it is declared."""
    seen, dups = {}, {}
    pat = re.compile(r"^(?:async\s+)?(?:function\s+(\w+)\s*\(|(?:const|let|var)\s+(\w+)\b)")
    for name in JS_ORDER:
        for no, line in enumerate(read(name).split("\n"), 1):
            m = pat.match(line)
            if not m:
                continue
            key = m.group(1) or m.group(2)
            where = f"{name}:{no}"
            if key in seen:
                dups.setdefault(key, [seen[key]]).append(where)
            else:
                seen[key] = where
    return dups


def build_html():
    dups = duplicate_names()
    if dups:
        raise SystemExit("Duplicate top-level names:\n" + "\n".join(f"  {k}: {', '.join(v)}" for k, v in sorted(dups.items())))
    css = font_face("rubik-hebrew-wght-normal.woff2", HEB_RANGE) + font_face("rubik-latin-wght-normal.woff2", LAT_RANGE) \
        + font_face("karantina-hebrew-700-normal.woff2", HEB_RANGE, "Karantina", "700") + font_face("karantina-latin-700-normal.woff2", LAT_RANGE, "Karantina", "700") + read("style.css")
    js = "\n".join(f"/* ---- {n} ---- */\n" + read(n) for n in JS_ORDER)
    bundle = ("/*! Fluent Quest. Copyright (c) 2026 Daniel Shefer. All rights reserved. See LICENSE. */\n"
              '(function(){"use strict";\nconst APP_VERSION=' + json.dumps(VERSION) + ";\n" + js + "\n})();")
    for part, text in (("bundle", bundle), ("guard.js", read("guard.js")), ("dataguard.js", read("dataguard.js"))):
        if re.search(r"</script", text, re.I):
            raise SystemExit(f"{part} contains '</script', which would end the inline script early.")
    return f"""<!DOCTYPE html>
<!-- Fluent Quest. Copyright (c) 2026 Daniel Shefer. All rights reserved. No part may be copied, modified or distributed without prior written permission. See LICENSE. -->
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="copyright" content="© 2026 Daniel Shefer. All rights reserved.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Fluent Quest</title>
<meta name="description" content="מאמן דיבור באנגלית לישראלים: לבנות ולהגיד כל משפט, בתרגול משחקי עם הסברים מפורטים ודוגמאות רבות. עובד גם בלי אינטרנט.">
<meta name="theme-color" content="{BG}">
<meta name="color-scheme" content="light dark">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Fluent Quest">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="trolley-192.png">
<link rel="apple-touch-icon" href="trolley-192.png">
<style>{css}</style>
<script>{read("guard.js")}</script>
<script>{THEME_JS}</script>
</head>
<body>
<header id="top"><a class="brand" href="#home">Fluent Quest</a><div class="chips"><a class="tchip" id="stk" href="#progress"></a><a class="tchip" id="gol" href="#progress"></a><a class="tchip" id="tix" href="#shop" aria-label="חנות המזכרות"></a><button class="tchip" id="aiChip" data-act="goai">מאמן AI</button></div></header>
<main id="view"><p style="padding:24px 16px">טוען…</p></main>
<nav id="nav" aria-label="ניווט ראשי"></nav>
<script>{read("dataguard.js")}</script>
<script>{bundle}</script>
</body>
</html>
"""


def build_sw():
    return f"""/* Fluent Quest. Copyright (c) 2026 Daniel Shefer. All rights reserved. */
const VERSION = {json.dumps(VERSION)};
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./trolley-192.png", "./trolley-512.png", "./trolley-maskable.png"];
self.addEventListener("install", e => {{
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(u => new Request(u, {{ cache: "reload" }})))).then(() => self.skipWaiting()));
}});
self.addEventListener("activate", e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener("fetch", e => {{
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const isPage = req.mode === "navigate";
  const isManifest = /\\.webmanifest$/.test(new URL(req.url).pathname);
  e.respondWith(caches.open(VERSION).then(async c => {{
    const key = isPage ? "./index.html" : req;
    const net = fetch(req.url, {{ cache: "no-cache" }}).then(r => {{ if (r && r.ok) c.put(key, r.clone()); return r; }}).catch(() => null);
    if (isManifest) return (await net) || (await c.match(key, {{ ignoreSearch: true }})) || Response.error();
    const hit = await c.match(key, {{ ignoreSearch: true }});
    if (hit) {{ e.waitUntil(net); return hit; }}
    return (await net) || (await c.match("./index.html")) || Response.error();
  }}));
}});
"""


def build_manifest():
    return json.dumps({
        "name": "Fluent Quest",
        "short_name": "Fluent Quest",
        "description": "מאמן דיבור באנגלית לישראלים: לבנות ולהגיד כל משפט",
        "lang": "he", "dir": "rtl",
        "start_url": "./", "scope": "./", "id": "./",
        "display": "standalone", "orientation": "portrait",
        "background_color": BG, "theme_color": BG,
        "categories": ["education"],
        "share_target": {"action": "./", "method": "GET", "params": {"title": "title", "text": "text", "url": "url"}},
        "icons": [
            {"src": "trolley-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
            {"src": "trolley-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
            {"src": "trolley-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
    }, ensure_ascii=False, indent=2) + "\n"


def main():
    shutil.rmtree(DIST, ignore_errors=True)
    os.makedirs(DIST)
    for name, text in (("index.html", build_html()), ("sw.js", build_sw()), ("manifest.webmanifest", build_manifest())):
        with open(os.path.join(DIST, name), "w", encoding="utf8", newline="\n") as f:
            f.write(text)
    for icon in ICONS:
        shutil.copy(os.path.join(SRC, "icons", icon), os.path.join(DIST, icon))
    if "--publish" in sys.argv:
        for name in PUBLISHED:
            shutil.copy(os.path.join(DIST, name), os.path.join(REPO, name))
    size = os.path.getsize(os.path.join(DIST, "index.html")) // 1024
    print(f"built {VERSION}: index.html {size} KB" + (" (published to the repository root)" if "--publish" in sys.argv else ""))


if __name__ == "__main__":
    main()
