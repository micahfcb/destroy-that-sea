"""One sheet of worked metal for the whole robot sea. Machines are made of the same few parts, so all of them share these bands:
each runs through the full width of the picture and repeats along u. 128 pixels are one metre.

A painter gives a band its height in metres, its color and its light. `finish` then does to every band what the sea does to
metal: brushing, bright worn edges, dirt in the seams, algae from below, soft shade.
"""
import numpy as np

from paint import hexed
from sdf import F, smooth

SIZE, METRE = 1024, 128
#: Name: first row and number of rows, from the top of the picture.
ROWS = {"panel": (0, 256), "mach": (256, 192), "win": (448, 128), "pipe": (576, 96), "copper": (672, 64), "cable": (736, 64), "rim": (800, 48), "warn": (848, 48), "glow": (896, 32), "caps": (928, 96)}
#: Colors of the band `glow`, each a quarter of its width.
LIGHTS = ("white", "cyan", "magenta", "red")
#: Round pictures of the band `caps`, 96 pixels each.
CAPS = ("lens", "gauge", "fan", "bolt", "port", "vent", "screen", "danger", "eye", "disc")

STEEL, PALE, DARK, RUBBER, COPPER = 0x8fa3aa, 0xc3ced0, 0x3d4a5a, 0x1c2230, 0xb4714a
CYAN, MAGENTA, RED = 0x35e6ff, 0xff4fd0, 0xff3826

rng = np.random.default_rng(12)


def grid(name):
    """x and y of each pixel of a band, in metres."""
    rows = ROWS[name][1]
    y, x = np.mgrid[0:rows, 0:SIZE]
    return (x.astype(F) + .5) / METRE, (y.astype(F) + .5) / METRE


def grain(shape, along, across, seed):
    """Soft noise that repeats on all sides, about -1 to 1. along, across: size of its forms in pixels."""
    n = np.random.default_rng(seed).normal(size=shape)
    fy, fx = np.fft.fftfreq(shape[0])[:, None], np.fft.fftfreq(shape[1])[None]
    k = np.exp(-2 * (np.pi ** 2) * ((fx * along / 2.5) ** 2 + (fy * across / 2.5) ** 2))
    a = np.fft.ifft2(np.fft.fft2(n) * k).real
    return (a / a.std() / 2).astype(F)


def blur(a, pixels):
    fy, fx = np.fft.fftfreq(a.shape[0])[:, None], np.fft.fftfreq(a.shape[1])[None]
    return np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * np.pi ** 2 * pixels ** 2 * (fx ** 2 + fy ** 2))).real.astype(F)


def box(x, y, cx, cy, wide, tall, r=.03):
    """Metres to the edge of a plate with round corners, below 0 inside. It repeats with the picture."""
    dx = np.abs((x - cx + 4) % 8 - 4) - wide / 2 + r
    dy = np.abs(y - cy) - tall / 2 + r
    return np.hypot(np.maximum(dx, 0), np.maximum(dy, 0)) + np.minimum(np.maximum(dx, dy), 0) - r


def dot(x, y, cx, cy, r):
    return np.hypot((x - cx + 4) % 8 - 4, y - cy) - r


def inside(d, soft=.012):
    return smooth(soft, -soft, d)


class Band:
    def __init__(self, name, color):
        self.name, (self.x, self.y) = name, grid(name)
        self.h = np.zeros_like(self.x)
        self.c = np.tile(hexed(color), (*self.x.shape, 1))
        self.g = np.zeros_like(self.x)

    def lay(self, mask, color):
        color = hexed(color) if isinstance(color, int) else color
        self.c = self.c * (1 - mask[..., None]) + color * mask[..., None]

    def plate(self, cx, cy, wide, tall, up=.02, color=None, r=.03, bolts=0):
        """A raised or sunk plate, with bolts at its corners."""
        d = box(self.x, self.y, cx, cy, wide, tall, r)
        self.h = self.h + up * inside(d, .014)
        if color is not None:
            self.lay(inside(d), color)
        for i in range(bolts and 4):
            self.bolt(cx + (wide / 2 - .07) * (1 if i % 2 else -1), cy + (tall / 2 - .07) * (1 if i > 1 else -1), .024)
        return inside(d)

    def bolt(self, cx, cy, r=.026):
        d = dot(self.x, self.y, cx, cy, r)
        self.h = self.h + .016 * np.sqrt(np.clip(-d / r, 0, 1))

    def light(self, mask, color, power=1.):
        self.lay(mask, color)
        self.g = np.maximum(self.g, mask * power)


def panel():
    b = Band("panel", STEEL)
    tones = (0x93a7ad, 0x84999f, 0xa3b3b5, 0x7b9098, 0x8fa39f)
    # Two courses of plates that do not line up. Each plate has its own tone and its own small part.
    for row, (cy, tall, cuts) in enumerate(((.62, 1.18, (0, 1.7, 2.9, 4.6, 6.4, 8)), (1.61, .72, (.6, 2.2, 4.0, 5.2, 7.1, 8.6)))):
        for i in range(5):
            left, right = cuts[i], cuts[i + 1]
            cx, wide = (left + right) / 2, right - left - .035
            b.plate(cx, cy, wide, tall, .022, tones[(i * 2 + row) % 5], .035)
            for bx in np.arange(left + .10, right - .06, .27):
                for by in (cy - tall / 2 + .07, cy + tall / 2 - .07):
                    b.bolt(bx, by, .017)
    b.plate(1.0, .62, .62, .62, -.02, 0x6f858c, .10)
    b.plate(1.0, .62, .50, .50, .03, 0xa9b8b8, .08, 4)
    for i in range(6):
        b.plate(3.72, .32 + i * .11, .95, .05, -.022, DARK, .02)
    b.plate(5.5, .62, 1.1, .70, .018, 0x9fb0b0, .05, 4)
    b.plate(5.5, .62, .34, .10, .03, PALE, .04)
    b.plate(7.2, .60, .80, .34, -.02, DARK, .04)
    for i in range(3):
        b.light(b.plate(6.97 + i * .23, .60, .13, .13, .012, None, .05), (CYAN, CYAN, MAGENTA)[i], .9)
    b.plate(3.1, 1.61, .9, .22, .02, 0xb8c4c2, .06)
    b.plate(6.2, 1.61, 1.2, .16, -.02, DARK, .05)
    b.light(b.plate(6.2, 1.61, 1.0, .035, .0, None, .015), CYAN, .9)
    return b


def mach():
    b = Band("mach", DARK)
    b.h += .012 * np.sign(np.sin(b.x * np.pi * 4)) * inside(box(b.x, b.y, 4, .75, 9, 1.34, .02))
    # Rails above and below, a row of different units between them.
    for cy in (.055, 1.445):
        b.plate(4, cy, 9, .10, .05, 0x7c8e98, .02)
    for bx in np.arange(.12, 8, .25):
        b.bolt(bx, .055, .02), b.bolt(bx, 1.445, .02)
    for cx in (.7, 5.3):
        b.plate(cx, .76, 1.05, 1.05, .035, 0x64768a, .07, 4)
        ring = np.abs(dot(b.x, b.y, cx, .76, .36)) - .035
        b.h -= .06 * inside(dot(b.x, b.y, cx, .76, .36))
        b.lay(inside(dot(b.x, b.y, cx, .76, .36)), RUBBER)
        a = np.arctan2(b.y - .76, b.x - cx)
        blades = inside(dot(b.x, b.y, cx, .76, .33)) * smooth(-.2, .5, np.sin(a * 7 + 5 * np.hypot(b.x - cx, b.y - .76)))
        b.h += .035 * blades
        b.lay(blades * .8, 0x5c6e80)
        b.light(inside(ring) * .9, CYAN, .8)
    for i in range(7):
        b.plate(1.52 + i * .13, .72, .055, .95, .03, 0x8496a2, .02)
    b.plate(3.05, .74, .95, 1.05, .04, 0x506278, .05, 4)
    b.plate(3.05, .52, .68, .38, -.03, 0x0c1a2c, .03)
    for i in range(12):
        tall = .05 + .22 * abs(np.sin(i * 1.9))
        b.light(b.plate(2.78 + i * .049, .67 - tall / 2, .028, tall, 0, None, .005), MAGENTA if i % 5 == 3 else CYAN, .85)
    for i in range(4):
        b.plate(2.80 + i * .17, .96, .10, .10, .03, (0xd8dcd6, 0xd8dcd6, 0xc86a52, 0xd8dcd6)[i], .045)
    # Two thick pipes that dive behind the plates.
    for cx in (3.85, 4.22):
        d = np.abs(b.x - cx) / .13
        b.h += .10 * np.sqrt(np.clip(1 - d * d, 0, 1))
        b.lay(smooth(1.05, .95, d), COPPER if cx < 4 else 0x8a9aa4)
        for cy in (.35, 1.12):
            b.plate(cx, cy, .33, .10, .035, 0x9fb0b4, .02)
    for i in range(3):
        b.plate(6.45, .36 + i * .38, .95, .28, .03, (0x6d8090, 0x7a8c98, 0x5d7084)[i], .04, 4)
        b.light(b.plate(6.12 + .0 * i, .36 + i * .38, .09, .09, .01, None, .04), (CYAN, MAGENTA, CYAN)[i])
    b.plate(7.5, .76, .75, 1.1, -.03, RUBBER, .05)
    for i in range(5):
        b.plate(7.5, .36 + i * .20, .66, .09, .045, 0x56687a, .03)
    return b


def win():
    """A dark front with rows of small rooms, some of them lit."""
    b = Band("win", 0x23303f)
    r = np.random.default_rng(5)
    for j in range(3):
        for i in range(32):
            cx, cy = i * .25 + .125, .17 + j * .33
            m = b.plate(cx, cy, .185, .22, -.012, 0x0f1b2c, .02)
            k = r.random()
            if k < .62:
                color = (0x9fefff, 0x35e6ff, 0xff8fe0, 0xd8f4ff, 0x6fb8ff)[int(r.random() * 5)]
                fall = np.clip(1.25 - (b.y - cy + .11) / .22 * .8, 0, 1)
                b.lay(m * fall, color)
                b.g = np.maximum(b.g, m * fall * (.45 + .5 * r.random()))
    for cx in np.arange(0, 8, 1.):
        b.plate(cx, .5, .06, 1.1, .03, 0x566878, .01)
    for cy in (.015, .985):
        b.plate(4, cy, 9, .05, .03, 0x6c7e8c, .01)
    return b


def pipe(name, tones, rings):
    """Once around a pipe: v 0 and 1 meet below. The sky lies as a pale stripe on its back, as on real polished metal."""
    b = Band(name, tones[1])
    rows = ROWS[name][1]
    v = (np.arange(rows) + .5) / rows
    sky = np.exp(-((v - .5) / .13) ** 2) * .85 + .22 * np.exp(-((v - .16) / .05) ** 2) + .22 * np.exp(-((v - .84) / .05) ** 2)
    base = np.interp(np.cos((v - .5) * 2 * np.pi), (-1, -.2, .5, 1), (0, .35, .8, 1))
    b.c = (hexed(tones[0]) * (1 - base[:, None]) + hexed(tones[1]) * base[:, None])[:, None] * (1 - sky[:, None, None]) + hexed(tones[2]) * sky[:, None, None] + 0 * b.c
    b.h += 0
    for cx in rings:
        d = np.abs((b.x - cx + 4) % 8 - 4)
        b.h += .035 * smooth(.085, .06, d) - .012 * smooth(.012, .004, d)
        b.c *= (1 + .25 * smooth(.085, .06, d))[..., None]
        for k in range(8):
            b.bolt(cx - .04, (k + .5) / 8 * rows / METRE, .014), b.bolt(cx + .04, (k + .5) / 8 * rows / METRE, .014)
    return b


def cable():
    """Braided rubber, with a thread of light."""
    b = Band("cable", 0x2c3446)
    v = b.y / .5
    b.h += .010 * np.sin((b.x * 9 + v) * 2 * np.pi) * np.sin((b.x * 9 - v) * 2 * np.pi)
    b.lay(smooth(.09, .06, np.abs(v - .5)), 0x9fb0b8)
    b.light(smooth(.05, .03, np.abs(v - .5)), 0xffffff, .8)
    for cx in np.arange(.5, 8, 1.):
        b.plate(cx, .25, .10, .6, .02, 0x8496a2, .02)
    return b


def rim():
    b = Band("rim", 0xa9b9bc)
    b.plate(4, .1875, 9, .25, .02, 0xb9c6c6, .03)
    for bx in np.arange(.125, 8, .25):
        b.bolt(bx, .1875, .028)
    return b


def warn():
    b = Band("warn", 0xf2b824)
    s = np.sin((b.x + b.y) * 2 * np.pi * 2)
    b.lay(smooth(-.08, .08, s), 0x191a22)
    b.h += .006
    return b


def glow():
    b = Band("glow", 0xffffff)
    v = np.abs(b.y / .25 - .5) * 2
    core = np.clip(1 - v ** 2, 0, 1)
    for i, color in enumerate((0xf0fbff, CYAN, MAGENTA, RED)):
        m = (b.x >= i * 2) & (b.x < i * 2 + 2)
        c = hexed(color) * (1 - .45 * core[..., None] ** 3) + .45 * core[..., None] ** 3
        b.c[m] = c[m]
    b.g[:] = .55 + .45 * core
    return b


def caps():
    b = Band("caps", 0x8fa3aa)
    for i, name in enumerate(CAPS):
        cx, cy = i * .75 + .375, .375
        x, y = b.x - cx, b.y - cy
        d, a = np.hypot(x, y), np.arctan2(y, x)
        mine = np.abs(x) < .375
        b.h += .03 * smooth(.35, .33, d) * mine - .03 * smooth(.30, .28, d) * mine
        disc = smooth(.30, .285, d) * mine
        if name in ("lens", "danger"):
            color = CYAN if name == "lens" else RED
            b.lay(disc, 0x0b1424)
            b.light(np.exp(-((d - .22) / .03) ** 2) * mine, color, 1.)
            b.light(smooth(.15, .08, d) * mine, 0xe8fbff if name == "lens" else 0xffb0a0, 1.)
            b.h += .05 * np.sqrt(np.clip(1 - (d / .28) ** 2, 0, 1)) * mine
        elif name == "gauge":
            b.lay(disc, 0xe9eee6)
            tick = smooth(.2, .6, np.cos(a * 14)) * smooth(.20, .21, d) * smooth(.27, .26, d)
            b.lay(tick * mine, 0x202a38)
            b.lay(smooth(.27, .25, d) * smooth(.21, .23, d) * (np.abs(a + .5) < .5) * mine, 0xe0503c)
            b.lay(inside(np.maximum(np.abs(x * .8 + y * .6) - .012, np.maximum(d - .2, x * .6 - y * .8 - .05))) * mine, 0x202a38)
            b.g = np.maximum(b.g, disc * .22)
        elif name in ("fan", "vent"):
            b.lay(disc, RUBBER)
            m = disc * (smooth(-.1, .4, np.sin(a * 9 + d * 16)) if name == "fan" else smooth(-.1, .4, np.sin(y * 60)))
            b.lay(m * .85, 0x6a7c8c)
            b.h += .03 * m
        elif name == "bolt":
            hexa = np.cos(((a + np.pi / 6) % (np.pi / 3)) - np.pi / 6) * d
            b.h += .06 * smooth(.20, .185, hexa) * mine
            b.lay(smooth(.20, .185, hexa) * mine, 0xb8c6c8)
        elif name == "port":
            b.light(disc * np.clip(1.1 - d * 1.6, 0, 1), 0xc8f6ff, .9)
            b.lay(inside(np.minimum(np.abs(x), np.abs(y)) - .014) * disc, 0x3a4a5a)
            b.g *= 1 - inside(np.minimum(np.abs(x), np.abs(y)) - .014) * disc
            for k in range(8):
                b.bolt(cx + .325 * np.cos(k * .785 + .4), cy + .325 * np.sin(k * .785 + .4), .018)
        elif name == "screen":
            b.lay(disc, 0x071a28)
            wave = np.abs(y - .10 * np.sin(x * 26) * np.exp(-(x / .16) ** 2)) - .012
            b.light(inside(wave) * disc, CYAN, 1.)
            b.light(inside(np.abs(d - .25) - .008) * disc, MAGENTA, .8)
        elif name == "eye":
            # The face of a small robot: two round eyes on dark glass.
            b.lay(smooth(.36, .35, d) * mine, 0x0a1220)
            for s in (-1, 1):
                e = np.hypot((x - s * .125) / .85, y + .01)
                b.light(smooth(.10, .085, e) * mine, 0x7ff4ff, 1.)
                b.lay(smooth(.035, .025, np.hypot(x - s * .11, y + .03)) * mine, 0xffffff)
        else:
            b.c *= (1 + .10 * np.sin(d * 240) * mine)[..., None]
    return b


def finish(b, seed):
    shape, wide = b.x.shape, b.name
    solid = 1 - np.clip(b.g * 1.6, 0, 1)
    brush, blot, fine = grain(shape, 90, 1.6, seed), grain(shape, 120, 60, seed + 1), grain(shape, 9, 9, seed + 2)
    scratch = smooth(1.05, 1.35, grain(shape, 46, 1.2, seed + 3) + .25 * blot)
    out = b.h - blur(b.h, 3)
    deep = np.clip(-(b.h - blur(b.h, 5)) / .016, 0, 1)
    worn = smooth(.0035, .010, out + .002 * fine) * .75
    c = b.c * (1 + solid * (.13 * brush + .10 * blot + .05 * fine))[..., None]
    pale = hexed(0xe6eeec)
    amount = np.clip(np.maximum(worn, scratch * .45) * solid, 0, 1)[..., None]
    c = c * (1 - amount) + pale * amount
    c = c * (1 - .62 * deep * solid)[..., None]
    # Rust runs down from the seams, and algae grow up from below and in the corners.
    v = b.y / b.y.max()
    if wide in ("panel", "mach", "rim", "win"):
        streak = smooth(.35, 1.2, grain(shape, 7, 90, seed + 4) + .5 * blot) * .42 * solid
        c = c * (1 - streak[..., None]) + hexed(0x7a4a34) * streak[..., None]
    if wide in ("panel", "mach", "rim", "pipe", "copper"):
        low = np.abs(v - .5) * 2 if wide in ("pipe", "copper") else v
        moss = smooth(.62, .95, .55 * low + .42 * grain(shape, 70, 40, seed + 5) + .14 * fine + .28 * deep) * solid * .9
        green = hexed(0x2f7f62) * (1 + .5 * fine[..., None]) * (1 - .35 * smooth(.4, 1, grain(shape, 16, 16, seed + 6))[..., None])
        c = c * (1 - moss[..., None]) + np.clip(green, 0, 1) * moss[..., None]
        b.h = b.h + .012 * moss * (1 + .6 * fine)
    b.h = b.h + .0012 * brush * solid
    return np.clip(c, 0, 1), b.h, np.clip(b.g, 0, 1)


def sheet():
    """Color (linear), light 0 to 1, and relief as a picture, all with the top row first."""
    bands = [panel(), mach(), win(), pipe("pipe", (0x2a3848, 0x7f959c, 0xe8f2f2), (1, 3, 5, 7)), pipe("copper", (0x3a2430, COPPER, 0xf6c79a), (0, 2, 4, 6)), cable(), rim(), warn(), glow(), caps()]
    color, light, relief = np.zeros((SIZE, SIZE, 3), F), np.zeros((SIZE, SIZE), F), np.zeros((SIZE, SIZE, 3), F)
    for i, b in enumerate(bands):
        at, rows = ROWS[b.name]
        c, h, g = finish(b, 100 + i * 10)
        dy, dx = np.gradient(h * METRE)
        dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * METRE / 2
        n = np.stack([-dx, dy, np.ones_like(h)], -1)
        color[at:at + rows], light[at:at + rows] = c, g
        relief[at:at + rows] = n / np.linalg.norm(n, axis=-1, keepdims=True) * .5 + .5
    return color, light, relief


if __name__ == "__main__":
    import sys
    import studio
    from paint import srgb
    c, g, r = sheet()
    studio.save(sys.argv[1], np.concatenate([np.concatenate([srgb(c), r], 1), np.concatenate([np.repeat(g[..., None], 3, 2), srgb(np.clip(c * .08 + c * g[..., None], 0, 1))], 1)]).astype(F))
