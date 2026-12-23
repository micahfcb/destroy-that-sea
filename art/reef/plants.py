"""Plants that the current moves: sea grass, kelp. Each strip is a few quads; the outline of the leaves is in the map."""
import numpy as np

from forge import Sheet, model
from leaf import bunch, dent, ribbon, stalk
from paint import edge, lay, ramp
from sdf import F, fbm, noise, smooth, vec

PIXELS = 256


def canvas():
    """Places in the tile: u to the right, v up, 0 to 1, as flat lists."""
    v, u = np.mgrid[0:PIXELS, 0:PIXELS].astype(F)
    return (u.reshape(-1) + .5) / PIXELS, (v.reshape(-1) + .5) / PIXELS


def image(a):
    return a.reshape(PIXELS, PIXELS, -1)


def crisp(d, u_pixels):
    """How much of a pixel the leaf covers, from the distance to its outline. Holes keep .4, so that small maps stay full."""
    return np.maximum(np.clip(d * u_pixels + .5, 0, 1), .4 * smooth(-.05, -.01, d))


@model("grass", near=0, far=0, pixels=PIXELS, look="leaf")
def grass():
    """A thick tuft. Each strip shows four blades of different height that lean with the water."""
    def tuft(count, steps):
        parts, r = [], np.random.default_rng(9)
        for i in range(count):
            a, d = i * 2.4, .34 * np.sqrt((i + .3) / count)
            at = (np.cos(a) * d, np.sin(a) * d * .8, -.05)
            out = np.array([.9 + .5 * np.cos(a), .5 * np.sin(a) - .12, .15])
            k = i % 3
            parts.append(ribbon(at, (np.cos(a) * .25, np.sin(a) * .25, 1), out, (1.25 - 1.1 * d) * r.uniform(.85, 1.12), .40, steps, ((k + .03) / 3, .005, (k + .97) / 3, .995),
                                droop=r.uniform(.35, .75), twist=r.uniform(-.35, .35), wave=.0, shape=lambda t: 1.15 - .35 * t))
        return bunch(parts)
    u, v = canvas()
    k = np.floor(u * 3)
    x = u * 3 % 1
    color, cover, height = np.zeros((len(u), 3), F), np.zeros(len(u), F), np.zeros(len(u), F)
    r = np.random.default_rng(4)
    for strip in range(3):
        for n in range(5):
            top, foot, bow, wide = r.uniform(.62, .99), .5 + (n - 2) * .13, (n - 2) * .10 + r.uniform(-.07, .07), r.uniform(.062, .085)
            t = v / top
            line = foot + bow * t ** 1.6 + .02 * np.sin(t * 5 + n)
            half = wide * (.55 + .45 * smooth(0, .35, t)) * np.sqrt(np.clip(1 - t ** 2.6, 0, 1))
            d = np.where(t < 1, half - np.abs(x - line), -.1)
            m = (k == strip) & (d > -.012)
            vein = np.abs(x - line) / np.maximum(half, 1e-3)
            c = ramp(np.clip(.05 + .85 * t + .10 * noise(np.stack([x * 6, v * 2, k * 3 + n], 1), .5, n) + r.uniform(-.08, .08), 0, 1), (0, 0x0f4a4a), (.35, 0x1f9a62), (.72, 0x8ed64a), (1, 0xfdf08a))
            c = lay(c, 0xf0ffa0, (1 - smooth(.0, .35, vein)) * .45) * (1 - .32 * smooth(.55, 1., vein))[:, None]
            crust = edge(fbm(np.stack([x * 9, v * 7, k + n], 1), 1, 3, 5 + n), .42, .03) * (n % 2)
            c = lay(c, 0xff9fb4, crust * .8)
            color[m], height[m] = c[m], (4 * np.sqrt(np.clip(1 - vein ** 2, 0, 1)) + 2 * n + crust * .8)[m]
            cover = np.where(k == strip, np.maximum(cover, crisp(d, PIXELS / 3)), cover)
    color[cover < .3] = (.10, .42, .20)
    return Sheet(tuft(13, 4), tuft(7, 2), image(color), image(cover), dent(image(height)[..., 0], .7))


@model("kelp", near=0, far=0, pixels=PIXELS, look="leaf")
def kelp():
    """Giant kelp: ropes to the light, a golden float at the root of each leaf, broad crinkled leaves that stream with the current."""
    tall = 7.7

    def plant(leaves, steps, sides, rope, stems):
        r, parts = np.random.default_rng(3), []
        for x0, y0, top, phase in [(0, 0, 1., 0.), (.42, .22, .80, 2.), (-.36, -.24, .60, 4.)][:stems]:
            t = np.linspace(0, 1, rope).astype(F)
            line = lambda t: np.stack([x0 + .50 * np.sin(t * 3.4 + phase) * t + .6 * t * t, y0 + .32 * np.cos(t * 4.3 + phase) * t, -.1 + tall * top * t], -1)
            parts.append(stalk(line(t), .055 * (1 - .5 * t), sides, (.79, .02, .98, .98)))
            count = int(leaves * top)
            for i in range(count):
                s = ((i + .55) / count) ** .9
                a, at = i * 2.4 + phase, line(np.array(s))
                out = np.array([np.cos(a) * .85 + .60, np.sin(a) * .85, .22])
                long = 2.15 * (1 - .35 * s) * r.uniform(.8, 1.12)
                parts.append(ribbon(at, out + [0, 0, .55], out - [0, 0, .75 * (1 - s)], long, .64 * r.uniform(.85, 1.1) * (1 - .2 * s), steps, (.01, .005, .75, .995), droop=.75, roll=1.35 + r.uniform(-.5, .5), twist=r.uniform(-.8, .8), wave=.16, turns=1.2, shape=lambda q: 1 + 0 * q))
        return bunch(parts)
    u, v = canvas()
    leaf = u < .765
    x = (u - .01) / .74 * 2 - 1
    q = np.stack([x * 1.2, v * 5, u * 0], 1)
    # Outline: a thin stalk, a round float, then the broad leaf with a ruffled rim.
    side = np.sign(x)
    half = .86 * smooth(.13, .36, v) * np.sqrt(np.clip(1 - np.clip((v - .30) / .69, 0, 1) ** 2.4, 0, 1)) + .05 * (v < .3)
    half = half + .055 * np.sin(v * 58 + side * 1.3) * smooth(.2, .35, v) * smooth(1., .9, v)
    ball = .30 - np.hypot(x, (v - .125) * 3.4)
    d = np.maximum(half - np.abs(x), ball) * .37
    crinkle = np.sin(v * 40 + np.abs(x) * 9 + 2 * noise(q, 1.1, 3)) * smooth(.05, .4, np.abs(x))
    rim = smooth(.10, .0, half - np.abs(x))
    color = ramp(np.clip(.16 + .48 * v + .17 * crinkle + .22 * np.abs(x) + .12 * noise(q, .8, 5), 0, 1), (0, 0x3f4a1a), (.3, 0x8a8f22), (.65, 0xdcae2e), (1, 0xffe888))
    color = lay(lay(color, 0xfff0a8, rim * .55), 0xffeaa0, (1 - smooth(.02, .10, np.abs(x))) * .7)
    bulb = smooth(-.02, .03, ball)
    color = lay(color, 0xffc94a, bulb) * (1 - .35 * bulb * smooth(.1, -.25, -x * .5 + (v - .125) * 3))[:, None]
    rope = ramp(np.clip(v + .2 * noise(q * vec(1, 3, 1), .6, 8), 0, 1), (0, 0x4a3a1e), (.6, 0x9a8a30), (1, 0xe8d054))
    color = np.where(leaf[:, None], color, rope)
    height = np.where(leaf, crinkle * 2.4 - np.abs(x) * 5 + np.sqrt(np.maximum(ball, 0)) * 26, np.cos((u - .885) / .095 * 1.5) * 8)
    cover = np.where(leaf, crisp(d, PIXELS), 1)
    color = np.where((cover < .3)[:, None], vec(.55, .42, .06), color)
    return Sheet(plant(18, 4, 5, 8, 3), plant(13, 1, 3, 4, 3), image(color), image(cover), dent(image(height)[..., 0], .6))
