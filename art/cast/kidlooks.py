"""The children: face, hair, clothes and colors of each. Colors are a little deeper than on screen, because the sun of the game adds light.

sleeve: 0 none, 1 above the elbow, 2 at the wrist. legs: 0 a swimsuit in one piece, 1 shorts, 2 a long suit in one piece.
over: how far the goggles stand off the skull in front and behind, for thick hair.
"""
from sculpt import *

LOOKS = {
    "wave": dict(hair="tousled", girth=1.0, skin=0xd9986c, blush=0xc9503e, iris=0x4f8a4a, hair_dark=0x4a2513, hair_light=0xc07a3a,
                 shirt=0xcf3a0e, panel=0xcf3a0e, dark=0x17305e, trim=0xe8dcc4, shorts=0x14244a, stripe=0xe8dcc4, badge="wave", badge_color=0xe8dcc4, sleeve=1, legs=1),
    "coral": dict(iris_size=0.64, hair="ponytail", over=(1.17, 1.13), girth=0.94, skin=0xa8683c, blush=0xb04a34, iris=0x6a4020, hair_dark=0x241210, hair_light=0x7a4030, tie=0x1fb8aa, goggles=0xe0b030,
                  shirt=0xd42e58, panel=0xe6e2dc, dark=0x5a1430, trim=0x1fb8aa, shorts=0xd42e58, stripe=0x1fb8aa, badge="star", badge_color=0xe8b83a, sleeve=0, legs=0),
    "mint": dict(iris_size=0.64, hair="puffs", girth=1.06, skin=0x643820, blush=0x84382a, iris=0x4a2a14, hair_dark=0x140d10, hair_light=0x4a3038, tie=0xe0b024, goggles=0xd8508a,
                 shirt=0x22b484, panel=0x5228a4, dark=0x24124c, trim=0xe0b024, shorts=0x5228a4, stripe=0x22b484, badge="bolt", badge_color=0x5228a4, sleeve=1, legs=1),
    "sunny": dict(iris_size=0.64, hair="braids", over=(1.25, 1.10), girth=0.97, freckles=0x9a5a30, skin=0xe6ae88, blush=0xd86a58, iris=0x2f74c4, hair_dark=0xb06a1c, hair_light=0xf0bc62, tie=0xd83444, goggles=0x2272b8,
                  shirt=0xe6b01e, panel=0xdc5820, dark=0x7a3010, trim=0xe8e4dc, shorts=0x1f6cb8, stripe=0xe8e4dc, badge="sun", badge_color=0xdc5820, sleeve=0, legs=1),
    "berry": dict(iris_size=0.64, hair="bob", over=(1.32, 1.18), girth=0.95, skin=0xdca67c, blush=0xcf6656, iris=0x4a2c20, hair_dark=0x121020, hair_light=0x4a4678, goggles=0x8cc832,
                  shirt=0x6a1cb4, panel=0xd84aa8, dark=0x2c0c50, trim=0xe4b4d2, shorts=0x6a1cb4, stripe=0xd84aa8, badge="heart", badge_color=0xe672be, sleeve=2, legs=0),
    "storm": dict(iris_size=0.64, hair="curls", girth=0.92, freckles=0xa8562c, skin=0xe2a47e, blush=0xd66450, iris=0x2f9a86, hair_dark=0x7c220c, hair_light=0xe8702a, goggles=0xdc6e1e,
                  shirt=0x1a2748, panel=0x2a9cd0, dark=0x0c1428, trim=0x2a9cd0, shorts=0x1a2748, stripe=0x2a9cd0, badge="drop", badge_color=0xe2e8ea, sleeve=2, legs=2),
    # The suits, see kidsuits.py. Their overall is `shirt` and `shorts`; `skin` and `hair` are the child inside.
    "shark": dict(suit="shark", iris_size=0.62, hair="tuft", girth=1.08, skin=0xd9986c, blush=0xc9503e, iris=0x3a6ad0, hair_dark=0x2a1810, hair_light=0x6a4028,
                  shirt=0x2c66a6, panel=0x2c66a6, dark=0x10243c, trim=0x1c4470, shorts=0x2c66a6, stripe=0x2c66a6, sleeve=2, legs=2,
                  belly=0xd4dade, seam=0x1c4470, tip=0xe0601c, gum=0xb83a44, tooth=0xf0ece0, lining=0x5a1620, glove=0x2c66a6, iris2=0xf0b400, white2=0xffd83a, bulb=((0.128, 0.875, 0.100), 0.036, (0.75, 0.12, 0.65), 0.45)),
    "dino": dict(suit="dino", iris_size=0.64, hair="tuft", girth=1.08, freckles=0x9a5a30, skin=0xe2ac84, blush=0xd86a58, iris=0x5a3a1e, hair_dark=0x3a1c0c, hair_light=0x8a4a20,
                 shirt=0x2c9a38, panel=0x2c9a38, dark=0x0c3414, trim=0x1c6e2a, shorts=0x2c9a38, stripe=0x2c9a38, sleeve=2, legs=2,
                 belly=0xe6cc84, seam=0x1c6e2a, tip=0xf0b030, plate=0xdc6a1a, spot=0x156a2a, gum=0xb84450, tooth=0xf4eedc, lining=0x4a1a1c, glove=0x2c9a38, iris2=0xe8641c, white2=0xf6f2e6, bulb=((0.096, 0.965, 0.070), 0.042, (0.30, 0.16, 0.92), 1.0)),
    "astro": dict(suit="astro", iris_size=0.64, hair="tuft", girth=1.12, skin=0x7a4628, blush=0x94402e, iris=0x4a2a14, hair_dark=0x140d10, hair_light=0x3c2a2c,
                  shirt=0xd6dae0, panel=0xd6dae0, dark=0x1c2438, trim=0xe0641a, shorts=0xd6dae0, stripe=0xe0641a, sleeve=2, legs=2,
                  steel=0x7c8ca8, lamp=0x5ff0ff, visor=0xc87a14, glow=0xffe49a, lining=0x26304a, glove=0xe0641a),
}

# mouth: a line from the right to the left corner. laugh: how far it opens. open, slant, arch: the upper lids; an arch above 0 looks friendly, below 0 sly. brow: height at the nose, in the middle, outside.
# cheeks, chin, nose: sizes, 1 is the middle.
FACES = {
    "wave": dict(mouth=[(-0.036, 0.6215, 0.114), (-0.014, 0.6125, 0.1335), (0.012, 0.6135, 0.1345), (0.045, 0.6310, 0.109)]),
    "coral": dict(mouth=[(-0.043, 0.6290, 0.110), (-0.020, 0.6150, 0.1310), (0.020, 0.6150, 0.1310), (0.043, 0.6290, 0.110)], laugh=1.0, open=0.040, slant=0.05, arch=8.0, brow=(0.766, 0.776, 0.756), cheeks=1.04, nose=0.92, lashes=1.5),
    "mint": dict(mouth=[(-0.045, 0.6300, 0.109), (-0.016, 0.6130, 0.1335), (0.016, 0.6120, 0.1335), (0.038, 0.6220, 0.114)], open=0.037, slant=0.09, arch=6.0, brow=(0.764, 0.777, 0.762), cheeks=1.10, nose=1.14, lashes=1.5),
    "sunny": dict(mouth=[(-0.040, 0.6300, 0.111), (-0.018, 0.6160, 0.1310), (0.018, 0.6160, 0.1310), (0.040, 0.6300, 0.111)], laugh=0.85, open=0.043, slant=0.02, arch=9.0, brow=(0.774, 0.778, 0.754), cheeks=1.12, chin=0.92, nose=0.86, lashes=1.2),
    "berry": dict(mouth=[(-0.030, 0.6200, 0.117), (-0.012, 0.6135, 0.1330), (0.012, 0.6135, 0.1330), (0.030, 0.6200, 0.117)], open=0.036, slant=0.06, arch=7.0, brow=(0.764, 0.770, 0.754), cheeks=1.05, chin=0.95, nose=0.88, lashes=1.6),
    "storm": dict(mouth=[(-0.040, 0.6240, 0.112), (-0.016, 0.6130, 0.1330), (0.014, 0.6150, 0.1330), (0.044, 0.6340, 0.109)], laugh=0.7, open=0.037, slant=0.10, arch=5.0, brow=(0.763, 0.780, 0.763), cheeks=0.94, chin=1.06, nose=1.04),
    "shark": dict(mouth=[(-0.042, 0.6300, 0.110), (-0.018, 0.6150, 0.1310), (0.018, 0.6150, 0.1310), (0.046, 0.6330, 0.107)], laugh=0.6, open=0.036, slant=0.06, arch=5.0, brow=(0.773, 0.780, 0.764), cheeks=0.84),
    "dino": dict(mouth=[(-0.044, 0.6300, 0.109), (-0.020, 0.6140, 0.1310), (0.020, 0.6140, 0.1310), (0.044, 0.6300, 0.109)], laugh=1.1, open=0.043, slant=0.02, arch=9.0, brow=(0.782, 0.784, 0.764), cheeks=0.86, chin=0.92, nose=0.88),
    "astro": dict(mouth=[(-0.042, 0.6300, 0.110), (-0.018, 0.6150, 0.1310), (0.018, 0.6150, 0.1310), (0.042, 0.6300, 0.110)], laugh=0.8, open=0.041, slant=0.05, arch=8.0, brow=(0.780, 0.784, 0.766), cheeks=1.08, nose=1.12, lashes=1.3),
}

def _spokes(x, y, n, deep, r):
    a = np.arctan2(x, y); t = np.abs(np.mod(a / (2 * np.pi) * n + 100.5, 1) - 0.5) * 2; return np.hypot(x, y) - r * (1 - deep * (1 - t))
def _slab(x, y, x0, y0, x1, y1, w):
    dx, dy = x1 - x0, y1 - y0; t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy)); return np.hypot(x - x0 - dx * t, y - y0 - dy * t) - w
def _point(points, x, y):
    """Below 0 inside a shape with straight edges."""
    n = len(points); d = np.full(len(x), 9.0); inside = np.zeros(len(x), bool)
    for i in range(n):
        (ax, ay), (bx, by) = points[i], points[(i + 1) % n]; d = np.minimum(d, _slab(x, y, ax, ay, bx, by, 0)); k = (ay > y) != (by > y); inside ^= k & (x < (bx - ax) * (y - ay) / ((by - ay) or 1e-9) + ax)
    return np.where(inside, -d, d)

BADGES = {
    # A breaking wave: one curl with an eye of water, over two lines of swell.
    "wave": lambda x, y: np.minimum.reduce([np.maximum.reduce([np.hypot(x + 0.02, y - 0.12) - 0.86, 0.50 - np.hypot(x - 0.20, y + 0.02), -(y + 0.42), 0.30 - np.hypot(x - 0.62, y + 0.35)]), np.maximum(np.abs(y + 0.66 - 0.10 * np.sin(x * 5.2)) - 0.085, np.abs(x) - 0.92), np.maximum(np.abs(y + 0.94 - 0.10 * np.sin(x * 5.2 + 0.8)) - 0.070, np.abs(x) - 0.66)]),
    "star": lambda x, y: _spokes(x, y, 5, 0.50, 1.0) - 0.03,
    "sun": lambda x, y: np.minimum(np.hypot(x, y) - 0.50, np.maximum(_spokes(x, y, 9, 0.40, 1.08), 0.64 - np.hypot(x, y))),
    "heart": lambda x, y: np.hypot(x * 1.05, y * 1.05 + 0.15 - 0.62 * np.sqrt(np.maximum(np.abs(x) * 1.05, 0.001))) - 0.82,
    "bolt": lambda x, y: _point([(0.10, 1.05), (-0.55, -0.10), (-0.08, -0.10), (-0.22, -1.05), (0.55, 0.22), (0.06, 0.22), (0.42, 1.05)], x, y) - 0.03,
    "drop": lambda x, y: np.maximum(np.where(y > -0.05, np.abs(x) - 0.62 * np.maximum(1 - (y + 0.05) / 1.10, 0) ** 0.8, np.hypot(x, y + 0.30) - 0.66), -np.maximum(np.abs(np.hypot(x + 0.02, y + 0.28) - 0.42) - 0.055, np.maximum(x + 0.05, y + 0.25))),
}
