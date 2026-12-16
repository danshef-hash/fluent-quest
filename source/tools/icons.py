#!/usr/bin/env python3
"""Draw the app icons into source/src/icons/: Trolley with the conductor's cap, the same drawing the app uses (src/troll.js).

    python source/tools/icons.py        needs Playwright with Chromium, and Pillow

trolley-192 and trolley-512 fill the whole square. In trolley-maskable everything that matters stays inside the middle
circle (80%), because Android cuts the icon to the shape of the phone. A new drawing gets new file names: an installed
app asks for the icon again only when something in the manifest changed.
"""
import os
from PIL import Image
from playwright.sync_api import sync_playwright

SRC = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src")
DRAW = """([size, scale, x, y]) => {
  const body = trolley('happy', { wear: { h: 'cap' } }).match(/<g class="tbody">[\\s\\S]*<\\/g>(?=<\\/svg>)/)[0];
  let rays = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 12, p = t => (256 + 700 * Math.cos(t)) + ' ' + (300 + 700 * Math.sin(t)); rays += `M256 300L${p(a)}L${p(b)}Z`; }
  document.body.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 512 512" style="display:block"><rect width="512" height="512" fill="#1d5fd6"/><path d="${rays}" fill="#fff" opacity=".1"/><g transform="translate(${x} ${y}) scale(${scale})">${body}</g></svg>`;
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(args=["--no-sandbox"])
    page = browser.new_page()
    page.set_content("<style>body{margin:0}</style>")
    with open(os.path.join(SRC, "troll.js"), encoding="utf8") as f:
        page.add_script_tag(content="var P={wear:{}};" + f.read() + ";window.trolley=trolley;")
    for name, size, place in (("trolley-192.png", 192, [4.2, 4, 60]), ("trolley-512.png", 512, [4.2, 4, 60]), ("trolley-maskable.png", 512, [3.3, 58, 92])):
        page.set_viewport_size({"width": size, "height": size})
        page.evaluate(DRAW, [size, *place])
        out = os.path.join(SRC, "icons", name)
        page.screenshot(path=out)
        Image.open(out).convert("RGB").quantize(128, dither=0).save(out)  # flat colors: a third of the size
    browser.close()
print("icons written to", os.path.join(SRC, "icons"))
