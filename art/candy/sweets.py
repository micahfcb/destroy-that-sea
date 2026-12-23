"""Sweets: the forms of the candy sea. Each has three sides that always fit each other, as the corals in ../reef/colonies.py:
field(p) for the sculpt, skin(part) for height, color and glow, light(level) for the light mesh.
"""
import numpy as np

from colonies import GOLDEN, Branches, Dome, Garden, Part
from light import Light, dome, metres, around, rings_of, sweep, together
from paint import edge, hexed, lay, ramp
from sdf import F, cells, egg, fbm, limbs, matrix, melt, mix, noise, smooth, vec

#: Dark, body and light side of each taste. Fruit is deep and clear, never pastel.
RASPBERRY, MINT, APRICOT, GRAPE, LEMON, CHERRY = (0x6a0a34, 0xe0285e, 0xff8a9c), (0x06594e, 0x1fc09a, 0xb4ffdc), (0x9c3a08, 0xff9430, 0xffdc8e), (0x37135e, 0x8a42c8, 0xdcaaff), (0x94600a, 0xf6c22c, 0xfff4a4), (0x5a0410, 0xc81226, 0xff7a66)
CREAM, COCOA, CARAMEL, BISCUIT = (0xd49aa6, 0xfff2e4, 0xffffff), (0x24100c, 0x5e2f1e, 0xa2683f), (0x7a3206, 0xd87a18, 0xffcf6a), (0x7a3c12, 0xd8924a, 0xffdca0)


class Plateful(Garden):
    """Several sweets that settle on a rock as one."""

    def skin(self, s):
        own = np.stack([kind.field(s.p) for kind in self.kinds]).argmin(0)
        height, color, glow = np.zeros(len(s.p), F), np.zeros((len(s.p), 3), F), np.zeros(len(s.p), F)
        for i, kind in enumerate(self.kinds):
            mine = own == i
            if mine.any():
                height[mine], color[mine], glow[mine] = kind.skin(Part(s.p[mine], s.n[mine]))
        return height, color, glow


class Drop:
    """A fruit gum in sugar: broad foot, round head, clear inside, with crystals that catch the light."""

    def __init__(self, at, wide, tall, taste, seed=0, sides=((12, 4), (7, 2)), sugar=.045):
        self.at, self.wide, self.tall, self.taste, self.seed, self.sides, self.sugar = vec(*at), wide, tall, taste, seed, sides, sugar

    def field(self, p):
        q = p - self.at
        t = np.clip(q[:, 2] / self.tall, 0, 1)
        k = np.power((np.hypot(q[:, 0], q[:, 1]) / (self.wide * (1 - .30 * t))) ** 3 + np.abs(q[:, 2] / self.tall) ** 3, 1 / 3)
        return ((k - 1) * min(self.wide, self.tall) * .85).astype(F)

    def skin(self, s):
        t = np.clip((s.p[:, 2] - self.at[2]) / self.tall, 0, 1)
        one, two, name = cells(s.p, self.sugar, self.seed)
        grain = (1 - smooth(.10, .50, one)) * (.35 + .65 * name)
        low, body, high = self.taste
        c = ramp(np.clip(.18 + .72 * t + .10 * noise(s.p, self.wide * .7, self.seed), 0, 1), (0, low), (.62, body), (1, body))
        c = lay(c, high, .55 * smooth(.45, 1, t) * smooth(.2, 1, s.n[:, 2]))
        c = lay(c, 0xfff6ee, edge(grain, .54, .12) * .88)
        return self.sugar * .32 * grain, c, .30 + .42 * (1 - t) + .34 * edge(grain, .54, .1)

    def light(self, level):
        n, rings = self.sides[level]

        def place(t, a):
            b = t * np.pi / 2
            z = np.cos(b) ** (2 / 3)
            r = np.sin(b) ** (2 / 3) * self.wide * (1 - .30 * z)
            return self.at + np.stack([r * np.cos(a), r * np.sin(a), z * self.tall], -1)
        return dome(place, [.34, .60, .82, 1.][:rings] if rings == 4 else [.55, 1.], n)


class Swirl:
    """Piped cream or meringue: a rope with ribs that winds up to a bent tip."""

    def __init__(self, at, wide, tall, taste=CREAM, ribs=7, turns=2.6, ripple=0xd83a66, lean=(.10, .0), seed=0, sides=((12, 11), (7, 4)), toast=0.):
        self.at, self.wide, self.tall, self.taste, self.ribs, self.turns, self.ripple, self.lean, self.seed, self.sides, self.toast = vec(*at), wide, tall, taste, ribs, turns, ripple, lean, seed, sides, toast

    def shape(self, t, a):
        rope = np.cos(2 * np.pi * self.turns * t - a + self.seed)
        rib = np.cos(self.ribs * a + t * 9 + self.seed)
        body = (1 - t) ** .72 * .94 + .035
        return self.wide * body * (1 + .15 * rope * (1 - .4 * t)) * (1 + .075 * rib * (1 - t)), rope, rib

    def axis(self, t):
        return np.stack([self.lean[0] * t ** 2.2 * self.tall, self.lean[1] * t ** 2.2 * self.tall, t * self.tall], -1)

    def split(self, p):
        q = p - self.at
        t = np.clip(q[:, 2] / self.tall, 0, 1).astype(F)
        q = q - self.axis(t)
        return t, np.arctan2(q[:, 1], q[:, 0]), np.hypot(q[:, 0], q[:, 1]), q[:, 2]

    def field(self, p):
        t, a, rho, z = self.split(p)
        return np.hypot(np.maximum((rho - self.shape(t, a)[0]) * .55, 0), np.maximum(np.abs(z) - 0, 0) * .8).astype(F) + np.minimum((rho - self.shape(t, a)[0]) * .55, 0).astype(F)

    def skin(self, s):
        t, a, rho, z = self.split(s.p)
        _, rope, rib = self.shape(t, a)
        low, body, high = self.taste
        c = ramp(np.clip(.52 + .30 * rope + .14 * rib + .10 * s.n[:, 2], 0, 1), (0, low), (.45, body), (1, high))
        c = lay(c, self.ripple, edge(np.cos(2 * np.pi * self.turns * t - a + self.seed + 2.2), .955, .03) * .9)
        # A flame has kissed the ridges.
        c = lay(c, 0xb8661e, self.toast * smooth(.45, .95, rope * .7 + rib * .3) * smooth(.1, .5, t))
        return 0 * t, c, .16 + .14 * smooth(.0, 1, rope)

    def light(self, level):
        n, rows = self.sides[level]
        t = np.linspace(0, 1, rows + 1)[:-1] if level == 0 else np.array([0, .3, .62, .86])[:rows]
        a = np.arange(n) / n * 2 * np.pi
        rings = [self.at + self.axis(np.full(n, x)) + np.stack([np.cos(a), np.sin(a), 0 * a], -1) * self.shape(np.full(n, x), a)[0][:, None] * (1.0 if level == 0 else 1.05) for x in t]
        return rings_of(rings, metres(rings), max(around(r) for r in rings), 0, self.at + self.axis(np.array(1.0)) + [0, 0, .02 * self.tall])


class Wafer:
    """A slab of baked wafer that sticks in something: a deep grid on both faces, cream between the sheets, broken corners."""

    def __init__(self, at, half, yaw=0., pitch=0., roll=0., grid=.24, cream=0xffd9e0, seed=0):
        self.at, self.half, self.axes, self.grid, self.cream, self.seed = vec(*at), vec(*half), matrix(yaw, pitch, roll), grid, cream, seed

    def local(self, p):
        return (p - self.at) @ self.axes

    def field(self, p):
        q = self.local(p)
        k = np.abs(q) - self.half + F(.02)
        d = np.sqrt((np.maximum(k, 0) ** 2).sum(1)) + np.minimum(k.max(1), 0) - F(.02)
        # A bite is missing at one upper corner.
        bite = np.hypot(q[:, 0] - self.half[0] * .98, q[:, 2] - self.half[2] * 1.02) - min(self.half[0], self.half[2]) * .55 + .05 * noise(q, .16, self.seed)
        return np.maximum(d, -bite).astype(F)

    def skin(self, s):
        q = self.local(s.p)
        n = s.n @ self.axes
        face = smooth(.5, .8, np.abs(n[:, 1]))
        g = self.grid
        line = np.maximum(np.abs(np.cos(np.pi * q[:, 0] / g)), np.abs(np.cos(np.pi * q[:, 2] / g)))
        wall = smooth(.80, .96, line)
        low, body, high = BISCUIT
        bake = fbm(s.p, .5, 3, self.seed) * .22
        c = ramp(np.clip(.28 + .50 * wall + bake + .05 * noise(s.p, .05, 3), 0, 1), (0, low), (.55, body), (1, high))
        # The broken edge: thin sheets with cream between them.
        layer = np.cos(np.pi * 5 * q[:, 1] / self.half[1])
        inside = lay(ramp(np.clip(.5 + .3 * noise(s.p, .05, 5), 0, 1), (0, low), (1, body)), self.cream, edge(layer, .1, .1))
        return self.grid * .16 * (wall - 1) * face + .012 * noise(s.p, .05, 4) * (1 - face), mix(inside, c, face[:, None]), .05 * wall

    def light(self, level):
        hx, hy, hz = self.half
        # Eight corners around, so the edges stay crisp.
        b = min(.05, hy * .4)
        ring = np.array([[-hx + b, -hy], [hx - b, -hy], [hx, -hy + b], [hx, hy - b], [hx - b, hy], [-hx + b, hy], [-hx, hy - b], [-hx, -hy + b]])
        r = min(hx, hz) * .55
        rows = []
        for z in (-hz, hz - r, hz - r * .35, hz):
            # Follows the bite.
            w = ring.copy()
            open_ = hx * .98 - np.sqrt(max(r * r - (z - hz * 1.02) ** 2, 0))
            w[:, 0] = np.minimum(w[:, 0], max(open_, -hx * .2))
            rows.append(np.stack([w[:, 0], w[:, 1], np.full(8, z)], 1) @ self.axes.T + self.at)
        rows = rows if level == 0 else [rows[0], rows[1], rows[3]]
        return rings_of(rows, metres(rows), around(rows[0]), 0, rows[-1].mean(0))


class Crystals:
    """Rock sugar: six-sided needles with roof-shaped ends that grow from one root. rods: (foot, way, length, thickness)."""

    def __init__(self, rods, taste, seed=0):
        self.rods, self.taste, self.seed = [], taste, seed
        for foot, way, long, wide in rods:
            z = np.asarray(way, float) / np.linalg.norm(way)
            x = np.cross(z, [0, 1, 0] if abs(z[1]) < .8 else [1, 0, 0])
            x /= np.linalg.norm(x)
            self.rods.append((vec(*foot), np.stack([x, np.cross(z, x), z], 1).astype(F), long, wide))

    def _each(self, p):
        a = np.arange(6) / 6 * 2 * np.pi + np.pi / 6
        way = np.stack([np.cos(a), np.sin(a)], 0).astype(F)
        best, along, side = np.full(len(p), 9, F), np.zeros(len(p), F), np.zeros(len(p), F)
        for foot, axes, long, wide in self.rods:
            q = (p - foot) @ axes
            flat = q[:, :2] @ way
            top = np.sort(flat, 1)
            hexed_ = top[:, -1] - wide * .866
            roof = (q[:, 2] - long) * .62 + top[:, -1] * .78
            d = np.maximum(np.maximum(hexed_, roof), -q[:, 2] - .2)
            near = d < best
            along, side = np.where(near, np.clip(q[:, 2] / long, 0, 1), along), np.where(near, (top[:, -1] - top[:, -2]) / wide, side)
            best = np.minimum(best, d)
        return best.astype(F), along.astype(F), side.astype(F)

    def field(self, p):
        return self._each(p)[0]

    def skin(self, s):
        _, t, side = self._each(s.p)
        low, body, high = self.taste
        rim = 1 - smooth(.02, .16, side)
        cloud = fbm(s.p * vec(1, 1, .5), .22, 3, self.seed)
        c = ramp(np.clip(.12 + .75 * t + .35 * cloud, 0, 1), (0, low), (.55, body), (1, high))
        c = lay(c, 0xffffff, .55 * rim + .25 * smooth(.25, .6, cloud))
        return .004 * noise(s.p, .05, self.seed), c, np.clip(.30 + .45 * t + .30 * rim, 0, 1)

    def light(self, level):
        a = np.arange(6) / 6 * 2 * np.pi
        out = []
        for foot, axes, long, wide in self.rods:
            up = long - wide * .866 * .78 / .62
            rings = [foot + np.stack([np.cos(a) * wide, np.sin(a) * wide, np.full(6, z)], 1) @ axes.T for z in (-.05, up)]
            out.append(rings_of(rings, metres(rings), around(rings[0]), 0, foot + axes[:, 2] * long * .985))
        return together(out)


def cluster(at, count, long, wide, seed, spread=.85):
    """Rods of one crystal cluster: the largest in the middle, the others lean out."""
    r, out = np.random.default_rng(seed), []
    for i in range(count):
        d, a = np.sqrt(i / count), i * GOLDEN + seed
        away = np.array([np.cos(a), np.sin(a), 0]) * d
        out.append((vec(*at) + away * wide * 2.2, away * spread + [0, 0, 1], long * (1.05 - .62 * d) * r.uniform(.85, 1.15), wide * (1 - .35 * d) * r.uniform(.85, 1.1)))
    return out


class Cane:
    """Hard candy with a stripe that winds around it. paths: [(places, thickness)]."""

    def __init__(self, paths, plain, stripe, pitch=.55, sides=(8, 5), rows=(9, 5), second=None):
        self.paths, self.plain, self.stripe, self.second, self.pitch, self.sides, self.rows = paths, plain, stripe, second, pitch, sides, rows
        self.sticks = [np.concatenate(x).astype(F) for x in zip(*[(line[:-1], line[1:], r[:-1], r[1:]) for line, r in paths])]
        self.start = np.concatenate([np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))])[:-1] for line, _ in paths]).astype(F)

    def field(self, p):
        return limbs(p, *self.sticks, .008)[0]

    def skin(self, s):
        who = np.maximum(limbs(s.p, *self.sticks, .008)[1], 0)
        a, b = self.sticks[0][who], self.sticks[1][who]
        way = b - a
        long = np.linalg.norm(way, axis=1)
        way = way / np.maximum(long, 1e-6)[:, None]
        q = s.p - a
        along = np.einsum("ij,ij->i", q, way)
        off = q - along[:, None] * way
        # Angle against one fixed direction, good enough while the path stays in one plane.
        side = np.cross(way, vec(0, 1, 0))
        angle = np.arctan2(off[:, 1], np.einsum("ij,ij->i", off, side))
        w = np.cos((self.start[who] + along) / self.pitch * 2 * np.pi - angle)
        c = lay(ramp(np.clip(.55 + .4 * s.n[:, 2], 0, 1), (0, 0xd8a8a8), (1, self.plain)), self.stripe, edge(w, .05, .05))
        if self.second:
            c = lay(c, self.second, edge(np.cos((self.start[who] + along) / self.pitch * 2 * np.pi - angle + 2.6), .90, .03))
        return .012 * smooth(.0, .2, w), c, .10 + .1 * smooth(0, .2, w)

    def light(self, level):
        out = []
        for line, r in self.paths:
            i = np.linspace(0, len(line) - 1, self.rows[level] + 1)
            at = np.stack([np.interp(i, np.arange(len(line)), line[:, k]) for k in range(3)], 1)
            out.append(sweep(at, np.interp(i, np.arange(len(r)), r), self.sides[level], "round", tip=2 if level == 0 else 1))
        return together(out)


def crook(at, tall, wide, thick, yaw=0., lean=.06):
    """The path of a candy cane."""
    t = np.linspace(0, 1, 7)[:, None]
    up = np.array([lean * tall, 0, tall - wide]) * t
    a = np.linspace(0, np.pi * 1.08, 9)[1:, None]
    bow = up[-1] + np.concatenate([(1 - np.cos(a)) * wide, 0 * a, np.sin(a) * wide], 1)
    line = np.concatenate([up, bow]) @ matrix(yaw).T + vec(*at)
    return line.astype(F), np.full(len(line), thick, F)


class Macaron:
    """Two crisp shells with a ruffled foot and a filling."""

    def __init__(self, at, wide, taste, filling=0xffe6d0, yaw=0., lean=(0., 0.), seed=0, sides=((14, 0), (8, 0))):
        self.at, self.wide, self.taste, self.filling, self.axes, self.seed, self.sides = vec(*at), wide, taste, filling, matrix(yaw, *lean), seed, sides

    def field(self, p):
        q = (p - self.at) @ self.axes / F(self.wide)
        z = np.abs(q[:, 2])
        rho = np.hypot(q[:, 0], q[:, 1])
        shell = np.power((rho / 1.) ** 2.6 + (np.maximum(z - .20, 0) / .34) ** 2.6, 1 / 2.6) - 1
        shell = np.where(z > .20, shell * .34, rho - 1)
        shell = np.maximum(shell, .10 - z)
        fill = np.maximum(rho - .90, z - .14)
        return (np.minimum(shell, fill) * self.wide * .85).astype(F)

    def skin(self, s):
        q = (s.p - self.at) @ self.axes / F(self.wide)
        z, low, body, high = np.abs(q[:, 2]), *self.taste
        foot = smooth(.09, .12, z) * (1 - smooth(.18, .24, z))
        bub = 1 - smooth(.1, .55, cells(q, .085, self.seed)[0])
        c = ramp(np.clip(.45 + .45 * np.abs(q[:, 2]) / .5 + .1 * noise(q, .5, self.seed), 0, 1), (0, low), (.5, body), (1, high))
        c = lay(c, self.filling, 1 - edge(z, .105, .015))
        return self.wide * (.05 * bub * foot + .004 * noise(q, .06, 3)), lay(c, high, .4 * foot * bub), .10 + .1 * foot * bub

    def light(self, level):
        n = self.sides[level][0]
        a = np.arange(n) / n * 2 * np.pi
        rows = [(1.02, -.17), (1.02, -.10), (.91, -.09), (.91, .09), (1.02, .10), (1.02, .20), (.84, .44), (.45, .535)] if level == 0 else [(1., -.2), (1., .2), (.7, .49)]
        low = [(.45, -.535), (.84, -.44)] if level == 0 else [(.7, -.49)]
        rings = [(np.stack([np.cos(a) * r, np.sin(a) * r, np.full(n, z)], 1) * self.wide) @ self.axes.T + self.at for r, z in low + rows]
        return rings_of(rings, metres(rings), max(around(r) for r in rings), 0, self.at + self.axes[:, 2] * .55 * self.wide)


def berry(taste=CHERRY, seed=0, at=(0, 0, .14), wide=.44):
    """A raspberry: soft round beads."""
    return Dome(at, (wide, wide, wide * 1.05), (taste[0], taste[0]), (taste[0], taste[1], taste[2]), seed=seed, deep=.045 * wide / .44, sides=((11, 4), (6, 2)), kind="knobs")
