"""The wreck: the front half of a round-bellied wooden ship. It lies on its side with the bow up, ribs bare where it broke,
a curled ram at the bow, and a garden on every board that catches light."""
import numpy as np

import colonies
from colonies import COOL, SUNNY, WARM, Garden
from forge import Sculpt, model
from light import sheet, sweep, together
from mesh import Surface, join
from paint import edge, lay, ramp
from sdf import F, carve, cells, fbm, limbs, matrix, melt, mix, noise, smooth, vec

AXES, AT = matrix(.12, .10, 0) @ matrix(0, .42, 0) @ matrix(0, 0, -.13), vec(-.6, .2, -.75)
PLANKS, WALL, END = 9, .085, 5.6
#: Where each plank broke off, from the keel up.
BREAK = np.array([-5.6, -5.2, -4.1, -4.7, -3.0, -3.6, -2.1, -2.9, -1.7, -1.7])
RIBS = np.arange(-6.2, 5., .95)


def keel(x):
    return 2.3 * np.clip((x - 1.2) / 4.6, 0, 1.1) ** 2.3


def rail(x):
    return 3.25 + 1.25 * np.clip((x + 1.) / 6.6, 0, 1.1) ** 2


def wide(x):
    return .10 + 2.15 * np.sqrt(np.clip(1 - (np.clip(x + 1.6, 0, 9) / 7.3) ** 2.3, 0, 1))


def breadth(x, t):
    """Half the width of the hull at the share t of its height."""
    return wide(x) * (.10 + .90 * np.clip(t, 0, 1) ** .42) * (1 - .10 * np.clip(t - .7, 0, 1) / .3)


def hull(x, t, side, inward=0.):
    k, g = keel(x), rail(x)
    return np.stack([x, side * np.maximum(breadth(x, t) - inward, .0), k + (g - k) * t + inward * (1 - t) * .8], -1)


def path(points, r):
    return np.array(points, F), np.broadcast_to(np.asarray(r, F), len(points)).copy()


CURL = path([(5.5, 0, 2.3), (6.2, 0, 2.55), (6.95, 0, 3.0), (7.35, 0, 3.65), (7.2, 0, 4.3), (6.7, 0, 4.5), (6.3, 0, 4.2), (6.35, 0, 3.8), (6.65, 0, 3.7)], [.34, .34, .32, .29, .26, .22, .19, .16, .13])
SPARS = [path([(-1.4, .1, .4), (-1.55, .15, 3.4), (-1.8, .25, 6.4), (-2.0, .3, 7.6)], [.34, .31, .25, .20]), path([(-3.6, -1.9, 5.0), (-1.9, .1, 6.1), (.6, 2.6, 7.0)], [.10, .17, .09]),
         path([(4.6, 0, 4.2), (6.4, 0, 5.3), (8.4, 0, 6.3)], [.24, .19, .11]), path([(-6.6, 0, -.05), (-3, 0, -.05), (1.2, 0, -.05), (3.4, 0, .50), (5.0, 0, 1.6), (5.9, 0, 3.4), (6.0, 0, 4.7)], [.20, .20, .20, .20, .20, .19, .16])]
RAILS = [path([hull(np.array(x), 1.02, s, .05) for x in np.linspace(-1.9, 5.5, 9)], .15) for s in (-1, 1)]


def rib(x, s):
    """One rib. Those behind the break stand free and end at different heights."""
    top = 1.10 if x > -1.6 else np.clip(.62 + .25 * np.sin(x * 5 + s), .35, .9)
    t = np.linspace(.0, 1, 7) ** 1.3 * top
    return path([hull(np.array(x), v, s, WALL + .10) for v in t], np.linspace(.15, .10, 7))


BONES = [rib(x, s) for x in RIBS for s in (-1, 1)]
STICKS = [np.concatenate(v).astype(F) for v in zip(*[(l[:-1], l[1:], r[:-1], r[1:]) for l, r in [CURL] + SPARS + RAILS + BONES])]


def split(q):
    x = q[:, 0]
    k, g = keel(x), rail(x)
    t = (q[:, 2] - k) / (g - k)
    return x, t, np.abs(q[:, 1]) - breadth(x, t), g


def boards(q, t):
    """Name of the plank, the name of its piece along the ship, and how far the next seam is."""
    n = np.clip(np.floor(np.clip(t, 0, .999) ** .75 * PLANKS), 0, PLANKS - 1)
    along = q[:, 0] / 2.3 + n * .37
    seam = np.abs((np.clip(t, 0, .999) ** .75 * PLANKS + .5) % 1 - .5) * .36
    return n, np.floor(along), np.minimum(seam, np.abs((along + .5) % 1 - .5) * 2.3)


def local(p):
    q = (p - AT) @ AXES
    d = np.full(len(q), 9, F)
    x, t, out, g = split(q)
    n, piece, seam = boards(q, t)
    side = q[:, 1] > 0
    torn = BREAK[n.astype(int)] + .5 * noise(q * vec(.3, 3, 3), .4, 3)
    shell = np.maximum(np.abs(out + WALL) - WALL, np.maximum(q[:, 2] - g, np.maximum(-t * 3, np.maximum(torn - x, x - END - .3))))
    lost = np.isin(n * 100 + piece * 7 + side, HOLES)
    shell = np.maximum(shell, np.where(lost, .10 - seam, -9))
    d = np.minimum(d, shell * .62)
    floor = g - .85
    deck = np.maximum(np.abs(q[:, 2] - floor) - .07, np.maximum(np.abs(q[:, 1]) - breadth(x, .72) + .05, np.maximum(.9 + .5 * np.sin(np.floor(q[:, 1] / .34) * 2.4) - x, x - 5.0)))
    d = np.minimum(d, deck * .8)
    return melt(d, limbs(q, *STICKS, .03, 1.2)[0], .05), q


HOLES = [401 + 0 * 7, 300 + 7, 600 + 7 * 1 + 1, 200 - 7, 500 - 7 + 1, 700 + 7 * 1]


def field(p):
    return local(p)[0].astype(F)


def planks_light(level, s):
    across, up = ((11, 5), (5, 2))[level]

    def place(u, v):
        # Up the outside, over the edge, down the inside.
        t = 1 - np.abs(2 * v - 1)
        inner = v > .5
        torn = np.interp(t ** .75 * PLANKS, np.arange(PLANKS + 1), BREAK)
        x = torn + (END + .1 - torn) * u ** .85
        return hull(x, t, s, np.where(t > .99, WALL, np.where(inner, 2 * WALL, 0)))
    return sheet(place, across, 2 * up)


def light(level):
    parts = [planks_light(level, s) for s in (-1, 1)]
    parts.append(sheet(lambda u, v: np.stack([1.0 + 3.9 * u, (v * 2 - 1) * (breadth(1.0 + 3.9 * u, .72) - .05), rail(1.0 + 3.9 * u) - .78], -1), 4 if level == 0 else 2, 2 if level == 0 else 1))

    def stick(line, r, sides, rows):
        i = np.linspace(0, len(line) - 1, rows + 1)
        at = np.stack([np.interp(i, np.arange(len(line)), line[:, k]) for k in range(3)], 1)
        return sweep(at, np.interp(i, np.arange(len(line)), r) * 1.05, sides, "round", tip=1)
    parts.append(stick(*CURL, (6, 4)[level], (10, 6)[level]))
    parts += [stick(l, r, (6, 3)[level], (n, 2)[level]) for (l, r), n in zip(SPARS, (3, 2, 2, 6))]
    parts += [stick(l, r, (4, 3)[level], (7, 3)[level]) for l, r in RAILS]
    parts += [stick(l, r, (4, 3)[level], (4, 2)[level]) for l, r in BONES]
    return together(parts).moved(AT, 1., AXES)


def wood(s):
    """Old wood: grain along each board, seams, iron stains, then what the sea has laid on it."""
    d, q = local(s.p)
    x, t, out, g = split(q)
    n, piece, seam = boards(q, t)
    stick = limbs(q, *STICKS, .03, 1.2)[0] < .03
    grain = noise(q * vec(.22, 1, 1), .16, 4) + .6 * noise(q * vec(.10, 1, 1), .05, 5)
    seam = np.where(stick, 1, seam)
    s.push(-.035 * (1 - smooth(.0, .05, seam)) + .010 * grain + .012 * fbm(s.p, .5, 3, 2))
    up, wide_ = s.blur(s.n[:, 2], 8), s.hollow(16) / .05
    tone = np.sin(n * 12.9 + piece * 7.7) * .5
    c = ramp(np.clip(.42 + .16 * tone + .17 * grain + .28 * up - .22 * np.clip(wide_, -.6, 1), 0, 1), (0, 0x3a2a4a), (.3, 0x7a4c48), (.6, 0xb9825a), (.85, 0xe3bd86), (1, 0xffe9c0))
    c = lay(c, 0x2d8a7c, edge(fbm(s.p, .9, 4, 7) - .15 * up, .22, .08) * .6)
    c = lay(c, 0x2a1c3c, (1 - smooth(.0, .035, seam)) * .8)
    glow, height = np.zeros(len(s.p), F), np.zeros(len(s.p), F)
    for i, col in enumerate((0xf0587e, 0xffa04a, 0x8a5fd9)):
        f = fbm(s.p, .9 + .2 * i, 4, 30 + 9 * i, .55) - .1 * i
        m, knob = edge(f, .30, .012), 1 - smooth(.1, .5, cells(s.p, .07, i)[0])
        c = lay(lay(c, col, m * .95), 0xffe3e0, m * (1 - smooth(.31, .38, f)) * .6) * (1 - .22 * m * (1 - knob))[:, None]
        height += m * (.012 + .01 * knob)
        glow = np.maximum(glow, .25 * m * knob)
    tuft = fbm(s.p, .09, 2, 61)
    m = edge(up * .9 + .4 * fbm(s.p, .7, 4, 60), .66, .03)
    c = mix(c, ramp(np.clip(.5 + .5 * tuft, 0, 1), (0, 0x1c6a5a), (.45, 0x4a9c54), (1, 0xd2d046)), m[:, None])
    s.push(height + m * (.025 + .02 * tuft))
    return c, np.maximum(glow, .3 * m * smooth(.35, .75, tuft))


@model("wreck", near=0, far=0, pixels=512, look="sights", group="deep")
def wreck():
    bare = Surface(*carve(field, (-8.6, -6.0, -.45), (9.2, 6.0, 9.2), .036, slack=2.4)).whole(.003)
    put = lambda x, y, z: tuple(AT + AXES @ vec(x, y, z))
    spots = [(put(3.2, 1.2, 3.6), 1.6, SUNNY[2], .1), (put(2.0, -.4, 3.2), 1.2, WARM[0], .1), (put(1.4, .9, 2.9), .9, COOL[0], .1), (put(5.4, .3, 4.6), .9, WARM[1], .2), (put(-1.7, .2, 6.3), .9, COOL[1], .6),
             (put(-2.6, 2.2, 3.0), 1.1, WARM[2], .3), (put(.4, 2.2, 3.4), 1.1, WARM[1], .3), (put(-4.2, -1.0, .6), 1.3, COOL[3], .2), (put(-3.4, .8, .5), 1.2, SUNNY[0], .1), (put(3.8, -1.6, 2.2), 1.2, COOL[2], .6), (put(6.9, 0, 4.5), .7, SUNNY[4], .1)]
    kinds = colonies.settle(bare, spots, 5, .95)
    color, glow = wood(bare)
    parts = [(bare, dict(color=color, glow=glow))]
    for c in kinds:
        s, more, shine = Garden(c).sculpt(*c.box(), min(.028, c.size * .0135))
        parts.append((s, dict(color=more, glow=shine)))
    s, extra = join(parts)
    return Sculpt(s, extra["color"], extra["glow"], reach=.07, shade=2., near=together([light(0)] + [c.light(0) for c in kinds]), far=together([light(1)] + [c.light(1) for c in kinds]))
