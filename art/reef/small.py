"""Small life to scatter, and the glowing garden of the deep."""
import numpy as np

from colonies import GOLDEN, Branches, Dome, Garden, Mound, Plate, Vase, Vases, crisp, fingers
from forge import Sculpt, model
from gardens import grown
from light import dome, sheet, sweep, together
from mesh import Surface
from paint import edge, lay, mix, ramp
from sdf import F, carve, cells, egg, limbs, melt, noise, smooth, vec


def lamps(count, seed):
    """Stems that rise, bend over and carry a lantern: (paths of the stems, places of the lanterns)."""
    rng, stems, ends = np.random.default_rng(seed), [], []
    for i in range(count):
        a, tall = i * GOLDEN + .7, (2.9, 2.2, 1.75, 2.5, 1.35, 1.6)[i % 6]
        away = np.array([np.cos(a), np.sin(a) * .8, 0])
        t = np.linspace(0, 1, 11)[:, None]
        line = away * (.16 + .20 * t + .62 * t ** 3) * (.6 + .25 * tall) + [0, 0, tall] * np.sin(t * 2.15) / 1. * (1 - .12 * t) - [0, 0, .1]
        stems.append((line.astype(F), (.060 - .034 * t[:, 0]).astype(F)))
        ends.append((line[-1] - [0, 0, .20], rng.uniform(.17, .25) * (.75 + .12 * tall)))
    return stems, ends


@model("lantern", near=0, far=0, pixels=384, look="lamp", group="deep")
def lantern():
    """The glowing garden: bowed stems with lanterns over mushrooms and open cups. By day it is violet and rose, in the deep each window shines."""
    stems, ends = lamps(6, 5)
    g = Garden(
        Mound((1.05, .85, .24), (0x3a2f9a, 0x9a3fae), seed=6, turf=(0x1b3f7a, 0x3fb8b0), sides=((12, 2), (7, 1)), at=(0, 0, -.12)),
        Branches(stems, 0x2f2a7a, 0x6a5be0, 0x9af0ff, white=.10, cup=.05, sides=(5, 3), rows=(5, 3), rings=(1, 1)),
        *[Dome(at, (r, r, r * 1.25), (0xffc26a, 0xfff6c8), (0x5a2f9a, 0xb45ae0, 0xf0a8ff), seed=i, deep=.020, sides=((8, 4), (5, 2)), kind="lamp") for i, (at, r) in enumerate(ends)],
        Plate((-.52, -.44, -.05), .42, .50, .11, (0x7a2f9a, 0xe06ad0, 0xffd0f4, 0x4a2c9e), -.32, .045, .08, seed=3, lawn=False, sides=((13, 3), (7, 1))),
        Plate((.10, -.66, -.05), .28, .30, .08, (0x7a2f9a, 0xe06ad0, 0xffd0f4, 0x4a2c9e), -.32, .035, .08, seed=5, lawn=False, sides=((11, 2), (6, 1))),
        Plate((-.82, .10, -.05), .30, .72, .08, (0x2b4f9c, 0x5ad0f0, 0xd9fbff, 0x3b2c86), -.30, .035, .08, seed=6, lawn=False, sides=((11, 2), (6, 1))),
        Vases([Vase((.62, -.34, -.04), .52, .16, (.2, -.2), 5, seed=1, sides=(8, 4), rows=(0, .5, .94)), Vase((.86, -.06, -.04), .34, .13, (.3, .0), 5, seed=2, sides=(7, 4), rows=(0, .94))], 0x1b3f8a, 0x3fc8d8, 0xd0fff4, 0x5fffe0),
        Branches(fingers((.34, .42, -.02), 6, .34, .40, .06, 4), 0x2a4fae, 0x58c8f0, 0xe0fbff, white=.05, sides=(4, 3), rows=(1, 1)), k=.03)
    return grown(g, (-2.2, -2.0, -.14), (2.2, 2.0, 3.2), .0115, .045, .8, tint=0x5a4fc0)


# ---------- things of a hand's size, five to a square metre ----------

def _one(field, lo, hi, voxel, paint, near, far, reach=.03):
    s = Surface(*carve(field, lo, hi, voxel, 1.8)).whole()
    color, glow = paint(s)
    return Sculpt(s, crisp(s, color), glow, reach=reach, shade=.25, near=near, far=far, floor=-.03)


@model("starfish", near=0, far=0, pixels=128)
def starfish():
    a = np.arange(5) / 5 * 2 * np.pi + .3
    tip = np.stack([.36 * np.cos(a), .36 * np.sin(a), .025 + .03 * np.sin(a * 2)], 1).astype(F)
    zero = np.zeros((5, 3), F) + vec(0, 0, .035)

    def field(p):
        return limbs(p * vec(1, 1, 1.5), zero * vec(1, 1, 1.5), tip * vec(1, 1, 1.5), np.full(5, .095, F), np.full(5, .040, F), .07, 1.)[0] * .7

    def paint(s):
        t = np.hypot(s.p[:, 0], s.p[:, 1]) / .4
        dots, _, name = cells(s.p, .036, 2)
        m = (1 - smooth(.18, .42, dots)) * smooth(0, .5, s.n[:, 2])
        s.push(.007 * m)
        c = ramp(np.clip(1 - t + .1 * name, 0, 1), (0, 0xffa24a), (.5, 0xf2553e), (1, 0xc22a55))
        return lay(c, 0xffeac0, m * .8), .8 * m

    def star(n, inner, rows):
        def place(t, b):
            r = np.where(np.round((b - .3) / (2 * np.pi) * n) % 2 == 0, .39, inner) * t
            return np.stack([r * np.cos(b), r * np.sin(b), .095 * (1 - t ** 2.2)], -1)
        return dome(lambda t, b: place(t, b + .3), rows, n)
    return _one(field, (-.5, -.5, -.03), (.5, .5, .2), .006, paint, star(10, .155, [.5, 1.]), star(10, .155, [1.]))


@model("urchin", near=0, far=0, pixels=128)
def urchin():
    n = 34
    z = 1 - (np.arange(n) + .5) / n * 1.25
    a = np.arange(n) * GOLDEN
    way = np.stack([np.sqrt(1 - z * z) * np.cos(a), np.sqrt(1 - z * z) * np.sin(a), z], 1).astype(F)
    long = (.30 + .05 * np.sin(np.arange(n) * 2.3)).astype(F)[:, None]
    mid = vec(0, 0, .13)
    a_, b_ = mid + way * .1, mid + way * long

    def field(p):
        return melt(egg(p, mid, (.15, .15, .125)), limbs(p, a_, b_, np.full(n, .017, F), np.full(n, .005, F), .01, 1.)[0], .012)

    def paint(s):
        d = np.linalg.norm(s.p - mid, axis=1)
        t = np.clip((d - .14) / .18, 0, 1)
        return ramp(t, (0, 0x2a1450), (.35, 0x5a2fae), (.85, 0xb06af0), (1, 0xffd0ff)), smooth(.6, 1, t)

    def light(k, sides, rows):
        spikes = [sweep(np.stack([mid + way[i] * .12, mid + way[i] * long[i, 0]]), [.026, .008], 3, "round", tip=1) for i in range(n)]
        if k < n:
            for i in range(n):
                if i % (n // k):
                    s = spikes[i]
                    spikes[i] = type(s)(s.p[:0], s.tri[:0], s.uv[:0], s.chart[:0], s.span)
        return together([dome(lambda t, b: mid + np.stack([np.sin(t * 1.9) * np.cos(b), np.sin(t * 1.9) * np.sin(b), np.cos(t * 1.9) * .85], -1) * .15, rows, sides)] + spikes)
    return _one(field, (-.42, -.42, -.03), (.42, .42, .5), .0048, paint, light(17, 8, 2), light(8, 5, 1), .02)


@model("shell", near=0, far=0, pixels=128)
def shell():
    """A scallop that leans on the sand, half open."""
    def fan(p, up):
        q = p - vec(0, .12, .03)
        a, r = np.arctan2(q[:, 0], -q[:, 1]), np.hypot(q[:, 0], q[:, 1])
        return a, r, .27 * (1 - .10 * np.abs(a)) * (1 + .03 * np.cos(a * 11)), q[:, 2]

    def field(p):
        a, r, rim, z = fan(p, 1)
        t = np.clip(r / rim, 0, 1)
        high = .10 * np.sin(np.clip(t * 1.15 + .12, 0, 1) * np.pi) * np.sqrt(np.clip(1 - (a / 1.75) ** 2, 0, 1)) + .008 * np.cos(a * 11) * t
        return np.maximum(np.maximum(np.abs(z - high * .75) - .014, r - rim), np.abs(a) - 1.75) * .6

    def paint(s):
        a, r, rim, z = fan(s.p, 1)
        t = r / rim
        c = ramp(np.clip(t + .06 * np.sin(t * 40) + .14 * np.cos(a * 11), 0, 1), (0, 0xfff0e0), (.4, 0xffb49a), (.7, 0xf27a8a), (.86, 0xffe9d8), (1, 0xffb0a8))
        return c, .3 * smooth(.8, 1, t)

    def place(u, v):
        a, t = (u * 2 - 1) * 1.7, np.maximum(v, .04)
        r = .27 * (1 - .10 * np.abs(a)) * t
        return np.stack([np.sin(a) * r, .12 - np.cos(a) * r, .05 + .075 * np.sin(np.clip(t * 1.15 + .12, 0, 1) * np.pi) * np.sqrt(np.clip(1 - (a / 1.75) ** 2, 0, 1))], -1)
    return _one(field, (-.35, -.3, -.05), (.35, .3, .25), .0045, paint, sheet(place, 9, 3), sheet(place, 5, 2))


@model("pebbles", near=0, far=0, pixels=192)
def pebbles():
    """Stones and broken coral in a loose ring, so that empty sand has something to say."""
    r = np.random.default_rng(5)
    kinds, colors = [], [((0x503d86, 0x81619c), (0x9a6c98, 0xd8a090, 0xffe0b0)), ((0x7a1f5c, 0xc04a7a), (0xa83a6a, 0xf08a90, 0xffd8c8)), ((0x3a4f8a, 0x6a86b0), (0x5a78a8, 0xa8c0c0, 0xf0f0d0))]
    for i in range(7):
        a, d, big = i * GOLDEN, .52 * np.sqrt((i + .2) / 7), r.uniform(.07, .19) * (1.25 - .08 * i)
        kinds.append(Dome((np.cos(a) * d, np.sin(a) * d, big * .22), (big * r.uniform(1, 1.35), big, big * r.uniform(.6, .8)), *colors[i % 3], seed=i, deep=.008, sides=((8, 2), (5, 1)), kind="knobs"))
    return grown(Garden(*kinds, k=.01), (-.9, -.9, -.05), (.9, .9, .4), .0065, .03, .3)
