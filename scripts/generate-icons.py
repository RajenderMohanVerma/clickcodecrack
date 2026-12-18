#!/usr/bin/env python3
"""Generate ClickCodeCrack PWA icons (PNG) matching public/logo.svg.
Requires Pillow:  pip install pillow   ·   Run:  python3 scripts/generate-icons.py
Draws at 4x and downscales for smooth edges."""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(__file__), "..", "public", "icons")
SS = 4  # supersampling factor


def lerp(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def draw_icon(size, maskable=False):
    s = size * SS
    img = Image.new("RGB", (s, s), (10, 46, 79))
    px = img.load()
    navy, emerald, green = (10, 46, 79), (6, 95, 70), (16, 185, 129)
    for y in range(s):
        for x in range(0, s, SS):  # step for speed, gradient is smooth
            t = (x + y) / (2 * s)
            color = lerp(navy, emerald, t * 1.6) if t < 0.62 else lerp(emerald, green, (t - 0.62) / 0.38)
            for dx in range(SS):
                if x + dx < s:
                    px[x + dx, y] = color
    d = ImageDraw.Draw(img, "RGBA")
    # soft halo circles
    d.ellipse([s * 0.58, -s * 0.22, s * 1.22, s * 0.42], fill=(255, 255, 255, 26))
    d.ellipse([-s * 0.2, s * 0.66, s * 0.3, s * 1.16], fill=(255, 255, 255, 20))

    # Content box: maskable icons keep art inside the safe zone (~80%).
    pad = 0.16 if maskable else 0.06
    lo, hi = s * pad, s * (1 - pad)
    w = hi - lo
    def X(u): return lo + w * u
    def Y(v): return lo + w * v
    lw = max(4, int(w * 0.085))

    # </> brackets (white)
    d.line([(X(0.34), Y(0.24)), (X(0.14), Y(0.50)), (X(0.34), Y(0.76))],
           fill=(255, 255, 255), width=lw, joint="curve")
    d.line([(X(0.66), Y(0.24)), (X(0.86), Y(0.50)), (X(0.66), Y(0.76))],
           fill=(255, 255, 255), width=lw, joint="curve")
    for cx, cy in [(0.34, 0.24), (0.14, 0.50), (0.34, 0.76), (0.66, 0.24), (0.86, 0.50), (0.66, 0.76)]:
        r = lw / 2
        d.ellipse([X(cx) - r, Y(cy) - r, X(cx) + r, Y(cy) + r], fill=(255, 255, 255))
    # slash (amber)
    d.line([(X(0.56), Y(0.20)), (X(0.44), Y(0.80))], fill=(245, 158, 11), width=int(lw * 0.92))
    for cx, cy in [(0.56, 0.20), (0.44, 0.80)]:
        r = lw * 0.46
        d.ellipse([X(cx) - r, Y(cy) - r, X(cx) + r, Y(cy) + r], fill=(251, 191, 36))
    # click cursor (amber with navy outline), bottom-right
    cursor = [(X(0.64), Y(0.62)), (X(0.64), Y(0.90)), (X(0.72), Y(0.81)),
              (X(0.77), Y(0.95)), (X(0.84), Y(0.92)), (X(0.79), Y(0.78)), (X(0.90), Y(0.78))]
    d.polygon(cursor, fill=(251, 191, 36), outline=(10, 46, 79), width=max(3, int(w * 0.028)))

    if not maskable:
        # rounded corners with transparency
        mask = Image.new("L", (s, s), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 0.22), fill=255)
        out = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        out.paste(img, (0, 0), mask)
        img = out
    return img.resize((size, size), Image.LANCZOS)


def main():
    os.makedirs(OUT, exist_ok=True)
    targets = [
        ("icon-192.png", 192, False),
        ("icon-512.png", 512, False),
        ("maskable-512.png", 512, True),
        ("apple-touch-icon.png", 180, True),
    ]
    for name, size, maskable in targets:
        path = os.path.join(OUT, name)
        draw_icon(size, maskable).save(path)
        print("wrote", path, size)


if __name__ == "__main__":
    main()
