#!/usr/bin/env python3
"""Draw the app icons (the verb train: three wagons on a rail) into source/src/icons/. Needs Pillow."""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src", "icons")
BG, RAIL, WHEEL = (10, 19, 36), (58, 84, 134), (10, 19, 36)
CARS = [((58, 214, 176), (16, 58, 58)), ((94, 200, 255), (15, 47, 77)), ((255, 132, 97), (64, 38, 31))]


def draw(size, safe):
    S = size * 4
    im = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(im)
    pad = S * (1 - safe) / 2
    W = S - 2 * pad
    gap = W * 0.045
    cw = (W - 2 * gap) / 3
    ch = cw * 0.86
    top = pad + W * 0.34
    for i, (edge, fill) in enumerate(CARS):
        x = pad + i * (cw + gap)
        h = ch * (1.0 if i != 1 else 1.12)
        y = top + ch - h
        r = cw * 0.16
        d.rounded_rectangle([x, y, x + cw, top + ch], radius=r, fill=fill, outline=edge, width=int(S * 0.018))
        # window
        wx, wy = x + cw * 0.22, y + h * 0.2
        d.rounded_rectangle([wx, wy, x + cw * 0.78, wy + h * 0.32], radius=r * 0.5, fill=edge)
        # wheels
        for fx in (0.28, 0.72):
            cx, cy, rr = x + cw * fx, top + ch + cw * 0.02, cw * 0.13
            d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=WHEEL, outline=edge, width=int(S * 0.012))
        if i < 2:  # coupler
            d.rectangle([x + cw, top + ch * 0.62, x + cw + gap, top + ch * 0.7], fill=edge)
    ry = top + ch + cw * 0.2
    d.rounded_rectangle([pad - W * 0.02, ry, pad + W * 1.02, ry + S * 0.022], radius=S * 0.01, fill=RAIL)
    return im.resize((size, size), Image.LANCZOS)


os.makedirs(OUT, exist_ok=True)
draw(192, 0.86).save(os.path.join(OUT, "icon-192.png"))
draw(512, 0.86).save(os.path.join(OUT, "icon-512.png"))
draw(512, 0.66).save(os.path.join(OUT, "icon-maskable.png"))
print("icons written to", OUT)
