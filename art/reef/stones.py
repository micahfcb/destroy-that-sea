"""Reef rock. Masses with a clear big form (lump, tower, bridge, cliff), cut into flat faces, with ledges where old
waterlines were, overgrown on top. Every mass builds its own light mesh by rings that run along the ledges.
"""
import numpy as np

import colonies
from colonies import COOL, SUNNY, WARM, Garden
from forge import Sculpt, model
from light import Light, around, dome, metres, rings_of, together
from mesh import Surface, join
from paint import edge, lay, ramp
from sdf import F, carve, cells, facets, fbm, limbs, matrix, melt, mix, noise, smooth, trace, vec, warp

#: Shade, middle and sun side of the stone of the first sea.
STONE = ((0, 0x503d86), (.28, 0x81619c), (.55, 0xc08a98), (.78, 0xefb893), (1, 0xffe8bd))


def chiselled(p, size, deep, seed):
    """How far the stone stands out: large flat faces, smaller ones on them."""
    q = warp(p, size * 1.6, size * .10, seed)
    big = facets(q, (size, size, size * .8), seed, 1.8, .07)[0]
    small = facets(q, size * .42, seed + 5, 1.5, .08)[0]
    return deep * (big + .28 * small)


def ledge(z, at, out, under=.55):
    """A lip at height `at`: sharp above, a long soft hollow below."""
    return out * (smooth(at - under, at - .06, z) * (1 - smooth(at - .02, at + .10, z)) - .45 * smooth(at - under * 1.5, at - under * .8, z) * (1 - smooth(at - under * .7, at - under * .2, z)))


class Lump:
    """A stone that lies: broad, with a broken round crown."""

    def __init__(self, at, radii, yaw=0., lean=(0., 0.), seed=0, size=None, deep=None, ledges=(), sides=((16, 7), (8, 3))):
        self.at, self.radii, self.axes, self.seed, self.ledges, self.sides = vec(*at), vec(*radii), matrix(yaw, *lean), seed, ledges, sides
        m = float(min(radii))
        self.size, self.deep = size or m * 1.05, deep or m * .13
        self.wide = float(max(radii)) * 1.6

    def field(self, p):
        q = (p - self.at) @ self.axes / self.radii
        # Between a ball and a box: full shoulders.
        k = np.power(np.sum(np.abs(q) ** 2.7, 1), 1 / 2.7)
        d = (k - 1) * float(min(self.radii))
        for z, out in self.ledges:
            d = d - ledge(p[:, 2] + .10 * noise(p, 1.4, self.seed + 3), z, out * (.55 + .45 * noise(p * vec(1, 1, 0), 1.6, self.seed + 4)))
        return (d - chiselled(p, self.size, self.deep, self.seed)).astype(F)

    def light(self, level):
        n, rings = self.sides[level]

        def place(t, a):
            b = t * 2.3
            way = np.stack([np.sin(b) * np.cos(a), np.sin(b) * np.sin(a), np.cos(b)], -1) * self.radii
            way = way / np.linalg.norm(way, axis=1, keepdims=True) @ self.axes.T
            return trace(self.field, np.tile(self.at, (len(way), 1)), way, self.wide)
        return dome(place, rings, n)


class Tower:
    """A sea stack or pillar. rows: (height, radius) from the ground to the crown. ledges: (height, how far out)."""

    def __init__(self, at, rows, lean=(0, 0), seed=0, size=1.1, deep=.16, ledges=(), oval=1., sides=(16, 8), rings=(None, None)):
        self.at, self.rows, self.lean, self.seed, self.size, self.deep, self.ledges, self.oval, self.sides, self.rings = vec(*at), np.array(rows, float), lean, seed, size, deep, ledges, oval, sides, rings
        self.top = self.rows[-1, 0]

    def axis(self, z):
        t = z / self.top
        return self.at + np.stack([self.lean[0] * t * abs(self.top) * (.4 + .6 * t), self.lean[1] * t * abs(self.top) * (.4 + .6 * t), z], -1)

    def radius(self, z):
        return np.interp(z, self.rows[:, 0], self.rows[:, 1])

    def field(self, p):
        z = p[:, 2] - self.at[2]
        q = p - self.axis(z)
        rho = np.hypot(q[:, 0] / self.oval, q[:, 1])
        crown = self.rows[-2]
        r = self.radius(np.minimum(z, crown[0]))
        # The crown: a low dome that the faces break.
        high = self.top - crown[0]
        up = np.maximum(z - crown[0], 0) / high
        k = np.power((rho / np.maximum(r, .01)) ** 2.4 + up ** 2.4, 1 / 2.4)
        d = np.where(z > crown[0], (k - 1) * np.minimum(high, r), rho - r)
        waved = z + .12 * noise(p, 1.6, self.seed + 3)
        for at, out in self.ledges:
            a = np.arctan2(q[:, 1], q[:, 0])
            d = d - ledge(waved, at, out * (.62 + .38 * np.sin(a + at * 2.1 + self.seed)))
        return (d * .9 - chiselled(p, self.size, self.deep, self.seed)).astype(F)

    def light(self, level):
        n = self.sides[level]
        a = np.arange(n) / n * 2 * np.pi
        base, crown = self.rows[0, 0], self.rows[-2, 0]
        if level == 0:
            marks = {base, crown}
            for z, _ in self.ledges:
                marks |= {z - .55, z - .08, z + .12}
            marks = sorted(m for m in marks if base <= m <= crown)
            # Long gaps get rings in between.
            z = [marks[0]]
            for m in marks[1:]:
                k = max(int(round((m - z[-1]) / (self.size * .62))), 1)
                z += list(np.linspace(z[-1], m, k + 1)[1:])
        else:
            z = [base] + [m for h, _ in self.ledges for m in (h - .62, h - .04) if base + .3 < m < crown - .1] + [crown]
        flat = np.stack([np.cos(a), np.sin(a), 0 * a], -1)
        rings = [trace(self.field, self.axis(np.full(n, h)), flat, 9.) for h in z]
        middle = self.axis(np.full(n, crown))
        for b in ((.42, .95) if level == 0 else (.7,)):
            rings.append(trace(self.field, middle, flat * np.cos(b) + [0, 0, np.sin(b)], 9.))
        pole = trace(self.field, middle[:1], np.array([[0, 0, 1.]]), 9.)[0]
        return rings_of(rings, metres(rings), float(np.mean([around(r) for r in rings])), 0, pole)


class Range:
    """A long rock with a crest: a side of a canyon, a ridge. It runs along y from -half to half and ends round.

    rows: (height, half thickness) from the ground to the shoulder. crest: how much higher the middle of the crown is, and how
    much it waves. bays: how far coves and buttresses move the wall. sides: (columns along, columns around each end)."""

    def __init__(self, at, half, rows, crest=(.8, .8), bays=(.6, 4.), seed=0, size=1.6, deep=.22, ledges=(), sides=((13, 3), (7, 2)), back=True, step=None):
        self.at, self.half, self.rows, self.crest, self.bays, self.seed, self.size, self.deep, self.ledges, self.sides, self.back = vec(*at), half, np.array(rows, float), crest, bays, seed, size, deep, ledges, sides, back
        self.step = step or size * .75

    def field(self, p):
        q = p - self.at
        s = self.seed
        flat = q * vec(1, 1, .22)
        y = q[:, 1] - np.clip(q[:, 1], -self.half, self.half)
        x = q[:, 0] + self.bays[0] * noise(flat, self.bays[1], s + 2)
        rho = np.hypot(x, y)
        shoulder = self.rows[-1, 0]
        r = np.interp(np.minimum(q[:, 2], shoulder), self.rows[:, 0], self.rows[:, 1]) * (1 + .22 * noise(flat, self.bays[1] * .7, s + 8))
        high = self.crest[0] + self.crest[1] * noise(q * vec(0, 1, 0), 3.4, s + 5) - .55 * smooth(self.half * .55, self.half + r, np.abs(q[:, 1])) * self.crest[0]
        up = np.maximum(q[:, 2] - shoulder, 0) / np.maximum(high, .25)
        k = np.power((rho / r) ** 2.4 + up ** 2.4, 1 / 2.4)
        d = np.where(q[:, 2] > shoulder, (k - 1) * np.minimum(np.maximum(high, .25), r), rho - r)
        waved = q[:, 2] + .30 * noise(p, 3.2, s + 3)
        for z, out in self.ledges:
            d = d - ledge(waved, z, out * np.clip(.62 + .75 * noise(flat, 3.0, s + 4 + z), .1, 1.3), .8)
        return (d * .85 - chiselled(p, self.size, self.deep, s)).astype(F)

    def light(self, level):
        along, end = self.sides[level]
        y = np.linspace(-self.half, self.half, along)
        turn = np.linspace(0, np.pi, end + 2)[1:-1]
        # Up the front (+x), around the far end, down the back, around the near end.
        start = np.concatenate([y, np.full(end, self.half), y[::-1], np.full(end, -self.half)])
        way = np.concatenate([np.tile([1., 0], (along, 1)), np.stack([np.cos(turn), np.sin(turn)], 1), np.tile([-1., 0], (along, 1)), np.stack([-np.cos(turn), -np.sin(turn)], 1)])
        way = np.concatenate([way, np.zeros((len(way), 1))], 1)
        base, shoulder = self.rows[0, 0], self.rows[-1, 0]
        marks = sorted({base, shoulder} | {m for z, _ in self.ledges for m in ((z - .75, z - .10, z + .14) if level == 0 else (z - .05,)) if base < m < shoulder})
        z = [marks[0]]
        for m in marks[1:]:
            k = max(int(round((m - z[-1]) / (self.step if level == 0 else self.step * 3))), 1)
            z += list(np.linspace(z[-1], m, k + 1)[1:])
        middle = lambda h: self.at + np.stack([0 * start, start, np.full(len(start), h)], 1)
        rings = [trace(self.field, middle(h), way, 9., 60) for h in z]
        for b in ((.5, 1.0, np.pi / 2) if level == 0 else (.8, np.pi / 2)):
            rings.append(trace(self.field, middle(shoulder), way * np.cos(b) + [0, 0, np.sin(b)], 9., 60))
        # Where each column stands along the outline, the same for near and far.
        r = float(self.rows[:, 1].mean())
        front, bow = np.linspace(0, 2 * self.half, along), np.pi * r
        walk = np.concatenate([front, 2 * self.half + turn * r, 2 * self.half + bow + front, 4 * self.half + bow + turn * r, [4 * self.half + 2 * bow]])
        out = rings_of(rings, metres(rings), float(np.mean([around(r) for r in rings[:-2]])), 0, None, walk / walk[-1])
        keep = np.ones(len(out.tri), bool)
        a, b, c = (out.p[out.tri[:, i]] for i in range(3))
        keep &= np.linalg.norm(np.cross(b - a, c - a), axis=1) > 1e-6
        if not self.back:
            column = out.tri % len(start)
            keep &= ~((column >= along + end) & (column < 2 * along + end)).all(1)
        return Light(out.p, out.tri[keep], out.uv[keep], out.chart[keep], 1)


class Span:
    """An arch: a thick rope of stone along a path (n, 3) with a thickness at each place, heavy at the feet."""

    def __init__(self, line, r, seed=0, size=1.6, deep=.24, ledges=(), sides=((13, 15), (8, 9))):
        self.line, self.r, self.seed, self.size, self.deep, self.ledges, self.sides = np.asarray(line, F), np.asarray(r, F), seed, size, deep, ledges, sides

    def field(self, p):
        q = warp(p, 4.5, .55, self.seed)
        d = limbs(q, self.line[:-1], self.line[1:], self.r[:-1], self.r[1:], .6, 6.)[0]
        waved = p[:, 2] + .25 * noise(p, 3., self.seed + 3)
        for z, out in self.ledges:
            d = d - ledge(waved, z, out * (.7 + .6 * noise(p * vec(1, 1, 0), 2.6, self.seed + z)), .7)
        return (d * .85 - chiselled(p, self.size, self.deep, self.seed)).astype(F)

    def light(self, level):
        n, steps = self.sides[level]
        t = np.linspace(0, len(self.line) - 1, steps)
        line = np.stack([np.interp(t, np.arange(len(self.line)), self.line[:, i]) for i in range(3)], 1)
        way = np.gradient(line, axis=0)
        way /= np.linalg.norm(way, axis=1, keepdims=True)
        side = np.tile([0., 1., 0.], (steps, 1))
        face = np.cross(way, side)
        a = np.arange(n) / n * 2 * np.pi
        rings = [trace(self.field, np.tile(line[i], (n, 1)), side[i] * np.cos(a)[:, None] + face[i] * np.sin(a)[:, None], 9., 60) for i in range(steps)]
        return rings_of(rings, metres(rings), float(np.mean([around(r) for r in rings])), 0, None)


def grown_rock(masses, lo, hi, voxel, seed, tall, reach, near_colonies=(), k=.10, shade=1.5, cracks=1., small=0., **growth):
    """Masses melted into one rock with all its layers, colonies on it, and its light meshes."""
    def field(p):
        d = masses[0].field(p)
        for m in masses[1:]:
            d = melt(d, m.field(p), k)
        return d
    bare = Surface(*carve(field, lo, hi, voxel, slack=1.7)).whole()
    kinds = colonies.settle(bare, near_colonies(bare) if callable(near_colonies) else near_colonies, seed, small)
    color, glow = overgrow(weathered(bare, seed, cracks), seed, tall, **growth)
    parts = [(bare, dict(color=color, glow=glow))]
    for c in kinds:
        s, more, shine = Garden(c).sculpt(*c.box(), min(voxel * .8, c.size * .0135))
        parts.append((s, dict(color=more, glow=shine)))
    s, extra = join(parts) if kinds else (bare, dict(color=color, glow=glow))
    light = [together([m.light(i) for m in masses] + [c.light(i) for c in kinds]) for i in (0, 1)]
    return Sculpt(s, extra["color"], extra["glow"], reach=reach, shade=shade, near=light[0], far=light[1])


def weathered(s, seed=0, cracks=1.):
    """Middle and fine forms on the finished shape: cracks, chips, pores."""
    q = warp(s.p, .8, .12, seed)
    one, two, _ = cells(q * vec(1, 1, .8), .95, seed + 4, 1.)
    line = 1 - smooth(.0, .05, two - one)
    where = smooth(.0, .30, noise(s.p, 1.5, seed + 6))
    up = s.n[:, 2]
    s.push(-.030 * cracks * line * where + .016 * fbm(q, .42, 3, seed) + .008 * fbm(q, .1, 2, seed + 1) * (1 - .5 * np.clip(up, 0, 1)))
    pore = cells(s.p, .085, seed + 8)[0]
    s.push(-.010 * (1 - smooth(.12, .42, pore)) * smooth(-.1, .2, noise(s.p, .55, seed + 7)))
    return s


def overgrow(s, seed=0, tall=3., turf=.5, crust=.5, colors=(0xe8447e, 0xff8a4a, 0x7a4fc9), greens=(0x4a9c54, 0xd2d046), stone=STONE):
    """Paints the stone and lets things grow on it with crisp borders: turf on top, colored crust on the sides."""
    up = s.blur(s.n[:, 2], 10)
    near = s.hollow(3) / .006
    wide = s.hollow(24) / .05
    broad = fbm(s.p, 1.6, 3, seed + 20)
    high = np.clip(s.p[:, 2] / tall, 0, 1)
    light = .32 + .24 * high + .34 * np.clip(up, -.6, 1) + .16 * broad - .20 * np.clip(wide, -.7, 1) - .06 * np.clip(near, -1, 1)
    # Thin layers of the bed show as bands.
    band = noise(np.stack([s.p[:, 0] * .12, s.p[:, 1] * .12, s.p[:, 2] + .1 * broad], 1), .17, seed + 31)
    color = ramp(np.clip(light + .06 * band, 0, 1), *stone)
    glow = np.zeros(len(s.p), F)
    height = np.zeros(len(s.p), F)
    # Crust: patches that creep out of the shade, each in its own color, with a pale growing rim.
    for i, c in enumerate(colors):
        f = fbm(s.p, 1.1 + .3 * i, 4, seed + 40 + 7 * i, .55) + .28 * (crust - .5) + .10 * np.clip(wide, -1, 1) - .22 * smooth(.55, .9, up) - .10 * i
        m = edge(f, .26, .012)
        rim = m * (1 - smooth(.27, .36, f))
        knob = 1 - smooth(.1, .5, cells(s.p, .07, seed + i)[0])
        color = lay(color, c, m * .95)
        color = lay(color, 0xffe3e0, rim * .40)
        color *= (1 - .22 * m * (1 - knob))[:, None]
        height += m * (.012 + .010 * knob)
        glow = np.maximum(glow, m * (.13 * knob + .07 * rim))
    # Turf: a short soft carpet where light falls. Its border hangs over the edge in tongues.
    t = up * .9 + .34 * fbm(s.p, .7, 4, seed + 60) + .5 * (turf - .5)
    m = edge(t, .62, .03)
    tuft = fbm(s.p, .09, 2, seed + 61)
    green = ramp(np.clip(.42 + .5 * tuft + .5 * smooth(.62, 1.2, t), 0, 1), (0, 0x1c6a5a), (.45, greens[0]), (1, greens[1]))
    color = mix(color, green, m[:, None])
    height += m * (.030 + .022 * tuft)
    glow = np.maximum(glow * (1 - m), m * smooth(.35, .75, tuft) * .35)
    s.push(height)
    # Worn edges are paler.
    color = lay(color, 0xffe9cf, np.clip(-near - .4, 0, 1) * .45 * (1 - m))
    return color, glow


@model("boulder", near=0, far=0, pixels=384, look="stone", group="rocks")
def boulder():
    return grown_rock([
        Lump((0, 0, .55), (1.65, 1.25, 1.55), .3, (.06, -.14), 3, ledges=((1.05, .16),), sides=((16, 7), (8, 3))),
        Lump((1.45, -.55, .2), (.95, .85, .95), 1.3, (-.1, .20), 5, sides=((13, 6), (7, 3))),
        Lump((-1.45, -.45, .05), (.75, .75, .62), 2.2, (.1, -.1), 8, sides=((11, 5), (6, 2))),
    ], (-2.7, -2.2, -.45), (2.9, 2.2, 2.8), .02, 1, 2.2, .07, [((-.75, -.95, 1.45), .95, WARM[1], .45), ((.75, -1.3, 1.05), .80, SUNNY[1], .15), ((-1.75, -.9, .45), .60, SUNNY[0], .3)], turf=.55)


@model("stack", near=0, far=0, pixels=384, look="stone", group="rocks")
def stack():
    """A leaning sea stack: broad at the foot, worn thin at the waist, a heavy head with a horn and a notch."""
    return grown_rock([
        Tower((-.35, 0, 0), ((-.4, 1.65), (.7, 1.40), (1.7, 1.02), (2.7, .86), (3.3, 1.12), (3.7, 1.26), (4.4, 0)), (.17, .02), 18, 1.05, .17, ((1.15, .30), (3.55, .40)), 1.1, (15, 8)),
        Lump((.62, .05, 4.15), (.62, .66, .98), .4, (.0, .30), 25, sides=((10, 5), (6, 3))),
        Lump((1.45, -.65, .05), (.80, .72, .72), .4, (.1, .1), 21, sides=((10, 4), (6, 2))),
        Lump((-1.75, -.55, .0), (.62, .60, .52), 1.4, (.1, -.2), 23, sides=((9, 3), (5, 2))),
    ], (-2.8, -2.3, -.42), (2.9, 2.2, 5.6), .022, 4, 4.4, .08, [((-.75, -.5, 4.2), 1.15, SUNNY[2], .1), ((-1.3, -1.1, 1.35), .90, COOL[1], .3), ((.55, -1.2, 1.5), .95, WARM[1], .5), ((.3, 1.3, 1.4), 1., SUNNY[1], .3)], turf=.60, crust=.55)


@model("rubble", near=0, far=0, pixels=256, look="stone", group="rocks")
def rubble():
    """Middle stones that lie together."""
    return grown_rock([
        Lump((-.62, .12, .22), (.82, .64, .72), .4, (.1, .16), 31, sides=((13, 6), (7, 3))),
        Lump((.62, -.10, .14), (.74, .60, .54), 1.7, (-.12, .1), 33, sides=((12, 4), (6, 2))),
        Lump((-.02, -.72, .02), (.42, .38, .36), .9, (.1, -.15), 35, sides=((9, 3), (5, 2))),
        Lump((1.42, .30, .0), (.32, .34, .28), .2, (0, 0), 36, sides=((8, 3), (5, 1))),
    ], (-1.9, -1.5, -.3), (2.1, 1.2, 1.5), .013, 7, 1.2, .045, [((.35, -.50, .55), .62, WARM[1], .3)], k=.06, shade=.8, cracks=.6, turf=.52)



@model("reef", near=0, far=0, pixels=768, look="grand", group="rocks")
def reef():
    """A mound that corals have built over a thousand years: hardly any stone is left to see."""
    return grown_rock([
        Lump((.2, .3, .7), (2.0, 1.6, 2.5), .3, (.06, -.10), 41, 1.5, .24, ledges=((1.5, .30), (2.5, .22)), sides=((15, 7), (9, 4))),
        Lump((-1.9, -.2, .3), (1.35, 1.2, 1.45), 1.1, (.05, .18), 43, 1.2, .18, ledges=((.95, .22),), sides=((12, 5), (7, 3))),
        Lump((1.9, -.7, .1), (1.25, 1.1, 1.0), 2.0, (-.1, .1), 45, 1.1, .16, sides=((11, 5), (7, 3))),
        Lump((-.3, -1.5, .0), (1.1, .8, .72), .2, (.1, 0), 47, .9, .12, sides=((10, 4), (6, 2))),
    ], (-3.7, -2.8, -.45), (3.7, 2.4, 3.8), .026, 11, 3.2, .09,
        lambda rock: colonies.cover(rock, [(SUNNY[2], (2.5, 1.7, 1.2), 1), (WARM[0], (1.9, 1.2, .8)), (COOL[2], (1.8, 1.25)), (COOL[0], (1.35, 1.0, .8)), (WARM[1], (1.3, 1.0, .8, .7)), (COOL[3], (1.5, .9)), (SUNNY[0], (1.2, .9, .7)),
                                           (WARM[2], (1.5, 1.2)), (COOL[1], (1.3, 1.0)), (WARM[3], (1.0, .8, .65)), (SUNNY[4], (1.0, .75)), (COOL[4], (.9, .7)), (SUNNY[3], (.9,)), (WARM[4], (.8, .6)), (SUNNY[1], (.9, .6))], 5),
        k=.16, small=1.0, turf=.62, crust=.65)


@model("spire", near=0, far=0, pixels=768, look="grand", group="rocks")
def spire():
    """A tower almost up to the light. Terraces step around it, each one a garden."""
    return grown_rock([
        Tower((-.25, 0, 0), ((-.4, 2.35), (1.2, 1.95), (3., 1.45), (4.6, 1.30), (6., 1.55), (7.3, 1.25), (8.6, 1.05), (9.6, 1.25), (10.9, 0)), (.05, -.02), 52, 1.5, .24, ((1.7, .50), (3.7, .55), (6.2, .62), (9.3, .42)), 1.08, (15, 9)),
        Lump((1.9, -.9, .2), (1.3, 1.1, 1.5), .4, (.1, .1), 53, sides=((11, 5), (6, 3))),
        Lump((-2.1, .6, .1), (1.1, 1.0, 1.1), 1.4, (.1, -.2), 54, sides=((10, 4), (6, 2))),
        Lump((1.2, .5, 4.4), (1.05, 1.0, 1.7), .9, (.05, -.12), 55, sides=((10, 6), (6, 3))),
    ], (-4.0, -3.2, -.45), (4.0, 3.2, 11.4), .034, 14, 9., .11,
        lambda rock: colonies.cover(rock, [(COOL[2], (2.2, 1.6), 1), (SUNNY[2], (2.4, 1.9, 1.5)), (WARM[0], (2.0, 1.4, 1.)), (COOL[0], (1.6, 1.2)), (WARM[1], (1.5, 1.2, .9)), (COOL[3], (1.7, 1.1)), (SUNNY[2], (2.1, 1.5)), (WARM[2], (1.8, 1.3)),
                                           (COOL[1], (1.6, 1.2)), (SUNNY[0], (1.4, 1.0)), (WARM[3], (1.3, 1.)), (SUNNY[3], (1.2,)), (COOL[2], (1.8, 1.3)), (SUNNY[4], (1.2,)), (WARM[4], (1.1, .8))], 8, front=.05, steep=.0),
        k=.22, small=1.25, shade=2.5, turf=.62, crust=.6)


@model("wall", near=0, far=0, pixels=768, look="sights", group="deep")
def wall():
    """One side of a canyon, 16 m long. The face with its hanging gardens looks to +x. The back is open, nobody sees it."""
    return grown_rock([
        Range((-1.6, 0, 0), 7.2, ((-.5, 2.3), (1.5, 1.9), (4., 1.55), (6.4, 1.75), (8.2, 1.35)), (1.3, 1.1), (.8, 4.6), 61, 2.0, .30, ((1.9, .55), (4.5, .75), (7.2, .60)), ((15, 5), (8, 2)), back=False, step=1.5),
        Lump((.5, 4.6, .3), (1.3, 1.5, 1.8), .4, (.1, .1), 62, sides=((10, 5), (6, 3))),
        Lump((.6, -3.4, .1), (1.2, 1.6, 1.2), 1.4, (.1, -.2), 63, sides=((10, 4), (6, 2))),
    ], (-5., -9.8, -.45), (3.6, 9.8, 11.), .042, 16, 9., .13,
        lambda rock: colonies.cover(rock, [(SUNNY[2], (2.8, 2.2, 1.6), 1), (WARM[0], (2.4, 1.6, 1.2)), (COOL[2], (2.6, 2.0, 1.5)), (WARM[1], (1.9, 1.4, 1.1)), (COOL[0], (1.9, 1.4, 1.)), (SUNNY[2], (2.4, 1.8)), (COOL[3], (2.0, 1.2)), (WARM[2], (2.0, 1.5)),
                                           (COOL[1], (2.0, 1.5)), (SUNNY[0], (1.7, 1.2)), (WARM[3], (1.6, 1.2, 1.)), (SUNNY[3], (1.5,)), (SUNNY[4], (1.4,)), (COOL[4], (1.3,)), (WARM[4], (1.3,))], 21, look=(1, 0), front=.7, steep=-.2),
        k=.25, small=1.45, shade=2.5, turf=.60, crust=.7)


@model("arch", near=0, far=0, pixels=768, look="sights", group="deep")
def arch():
    """The gate of the reef: more than 20 m wide inside, thin at the crown, hung with fans of coral."""
    t = np.linspace(-.16, 1.13, 26)
    x = -14.2 * np.cos(t * np.pi)
    z = 8.7 * np.maximum(np.sin(np.clip(t, 0, 1) * np.pi), 0) ** .62 - 6 * np.maximum(-t, 0) - 6 * np.maximum(t - 1, 0) + .5 * np.sin(t * 7)
    x = np.where(t < 0, -14.2, np.where(t > 1, 14.2, x))
    r = np.interp(t, [0, .10, .30, .55, .80, .92, 1], [2.7, 2.3, 1.55, 1.15, 1.45, 2.2, 2.6])
    return grown_rock([
        Span(np.stack([x, .5 * np.sin(t * 5), z], 1), r, 71, 1.9, .28, ((1.9, .45), (4.6, .40)), ((12, 17), (7, 10))),
        Lump((-15.4, -1.8, .2), (1.7, 1.5, 2.2), .4, (.1, .1), 72, sides=((10, 5), (6, 3))),
        Lump((15.2, -1.6, .2), (1.9, 1.5, 1.7), 1.4, (.1, -.2), 73, sides=((10, 5), (6, 3))),
        Lump((14.4, .4, 5.2), (1.5, 1.4, 1.9), .9, (.1, -.1), 74, sides=((10, 5), (6, 3))),
    ], (-18.4, -4.4, -.45), (18.4, 4.0, 12.5), .048, 17, 9., .14,
        lambda rock: colonies.cover(rock, [(SUNNY[2], (3.0, 2.2), 1), (COOL[2], (3.0, 2.2, 1.6)), (WARM[0], (2.6, 1.8, 1.3)), (WARM[2], (2.4, 1.8)), (COOL[0], (2.0, 1.5)), (WARM[1], (2.1, 1.6, 1.2)), (SUNNY[2], (2.6, 1.9)), (COOL[3], (2.2, 1.4)),
                                           (COOL[1], (2.2, 1.6)), (SUNNY[0], (2.0, 1.4)), (WARM[3], (1.8, 1.4)), (SUNNY[3], (1.8,)), (SUNNY[4], (1.6,)), (COOL[4], (1.5,)), (WARM[4], (1.4,))], 23, front=.35, steep=.0),
        k=.3, small=1.7, shade=3., turf=.62, crust=.65)


@model("ridge", near=0, far=0, pixels=512, look="sights", group="deep")
def ridge():
    """A piece of the reef wall that splits the way: 6.5 m long, 11.8 m high, thin. The pieces overlap at their round ends,
    so four of them in a row, every second one turned around, make one wall."""
    return grown_rock([
        Range((0, 0, 0), 2.75, ((-.6, .74), (1.4, .60), (4.2, .44), (7., .50), (10.4, .40)), (.95, .45), (.22, 2.8), 81, 1.25, .13, ((2.1, .26), (4.7, .28), (7.6, .26), (9.8, .18)), ((8, 2), (5, 1)), step=1.3),
    ], (-1.9, -4.1, -.55), (1.9, 4.1, 12.6), .034, 19, 10., .09,
        lambda rock: colonies.cover(rock, [(WARM[1], (1.1, .9, .7), 1), (SUNNY[2], (1.5, 1.1, .8)), (COOL[2], (1.5, 1.1, .8)), (WARM[0], (1.3, .9, .6)), (COOL[0], (1.1, .8)), (COOL[1], (1.0, .8)), (SUNNY[0], (1.0, .8)), (COOL[3], (1.1, .7)), (WARM[2], (1.1, .8)),
                                           (SUNNY[2], (1.4, 1.0)), (WARM[3], (1.0, .8, .6)), (SUNNY[4], (.9, .6)), (COOL[2], (1.3, 1.)), (WARM[0], (1.2, .8)), (SUNNY[1], (1.0, .7)), (COOL[3], (1.0, .7))], 31, front=0., steep=-.45),
        k=.12, small=.95, shade=1.6, turf=.64, crust=.72)


@model("pillar", near=0, far=0, pixels=512, look="sights", group="deep")
def pillar():
    """A lone needle in the way, 2.6 m wide and 11.5 m high, with a waist, three collars and a crown."""
    return grown_rock([
        Tower((0, 0, 0), ((-.6, 1.25), (1.2, 1.02), (3.4, .74), (5.6, .82), (7.6, .70), (9.6, .86), (10.4, .90), (11.3, 0)), (.015, .01), 82, 1.15, .13, ((2.2, .30), (5.7, .32), (9.7, .28)), 1., (12, 7)),
    ], (-2.1, -2.1, -.55), (2.1, 2.1, 12.4), .032, 20, 10., .09,
        lambda rock: colonies.cover(rock, [(COOL[2], (1.5, 1.1), 1), (WARM[1], (1.1, .9, .7)), (SUNNY[2], (1.4, 1.)), (WARM[0], (1.2, .8)), (COOL[0], (1.0, .8)), (SUNNY[0], (1.0, .8)), (COOL[1], (1.0, .8)), (COOL[3], (1.0,)), (WARM[2], (1.1,)), (WARM[3], (.9, .7))], 33, front=0., steep=-.2),
        k=.12, small=.95, shade=1.6, turf=.64, crust=.7)
