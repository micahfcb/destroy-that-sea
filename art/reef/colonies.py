"""Colonies: how the living things of a reef are built. Each form has three sides that always fit each other.

    field(p)       distance, for the sculpt
    skin(part)     height, color and glow of its own part of the surface
    light(level)   the light mesh, level 0 near and 1 far

`Garden` melts many of them into one sculpt with one shared shade.
"""
import numpy as np

from light import Light, around, cup, dome, metres, rings_of, sheet, sweep, together
from mesh import Surface
from paint import edge, hexed, lay, ramp
from sdf import F, carve, cells, egg, fbm, limbs, melt, mix, noise, smooth, vec

GOLDEN = 2.399963


class Part:
    """A piece of the surface that a skin paints: places and normals."""

    def __init__(self, p, n):
        self.p, self.n = p, n


def growing_rim(color, pale, t, m):
    """The young rim of a plate. By night it shines softly, blue on cool plates and violet on warm ones, and fades into the plate.
    t: share of the way to the rim, m: where the rim is. Returns color and glow."""
    pale = hexed(pale)
    tint = hexed(0x58d0ff if pale[2] > pale[0] else 0xa884ff)
    fade = smooth(.45, 1., t) ** 2
    return mix(mix(color, tint, (.40 * fade)[:, None]), mix(pale, tint, .75), (m * .8)[:, None]), .34 * fade


# ---------- brain coral ----------

def labyrinth(size, wave, seed=0, rounds=90):
    """Winding ridges, as they form in brain corals: two forces that push at different distances (Swift-Hohenberg). -1 to 1."""
    rng = np.random.default_rng(seed)
    f = np.fft.fftfreq(size) * size
    k2 = f[:, None] ** 2 + f[None] ** 2
    u, step = rng.normal(size=(size, size)) * .3, .5
    linear = .55 - (1 - k2 / (size / wave) ** 2) ** 2 * .8
    for _ in range(rounds):
        u = np.fft.ifft2((np.fft.fft2(u - step * u ** 3)) / (1 - step * linear)).real
    return (u / np.percentile(np.abs(u), 95)).clip(-1.2, 1.2).astype(F)


def look_up(image, u, v):
    """Reads a picture that repeats, between its pixels."""
    n = len(image)
    x, y = u % 1 * n, v % 1 * n
    a, b = np.floor(x).astype(int), np.floor(y).astype(int)
    f, g = (x - a).astype(F), (y - b).astype(F)
    a, b, c, d = a % n, b % n, (a + 1) % n, (b + 1) % n
    return mix(mix(image[b, a], image[b, c], f), mix(image[d, a], image[d, c], f), g)


def crown(p, at):
    """Places on a dome, spread evenly over a flat picture: middle on top, rim outside."""
    q = p - vec(*at)
    q = q / np.linalg.norm(q, axis=1, keepdims=True)
    r = np.sqrt(np.maximum(1 - q[:, 2], 0) / 2) / np.maximum(np.hypot(q[:, 0], q[:, 1]), 1e-6)
    return q[:, 0] * r * .5 + .5, q[:, 1] * r * .5 + .5


class Dome:
    """A coral that grows as a cushion, narrower at the foot. kind: "maze" winding ridges, "stars" a honeycomb of polyps, "knobs" soft humps, "lamp" a closed
    lantern whose windows shine."""

    def __init__(self, at, radii, low, ridge, wave=15, seed=1, deep=.03, sides=((14, 4), (8, 2)), kind="maze"):
        self.at, self.radii, self.low, self.ridge, self.deep, self.sides, self.kind, self.seed = vec(*at), vec(*radii), low, ridge, deep, sides, kind, seed
        self.maze = labyrinth(512, wave, seed) if kind == "maze" else None

    def field(self, p):
        return egg(p, self.at, self.radii)

    def skin(self, s):
        if self.kind != "maze":
            return self._cells(s)
        r = look_up(self.maze, *crown(s.p, self.at - vec(0, 0, self.radii[2] * .3)))
        top = smooth(-.5, .5, r)
        up = np.clip(s.n[:, 2] * .5 + .5, 0, 1)
        warm = ramp(np.clip(.05 + .85 * up + .2 * noise(s.p, .5, 3), 0, 1), (0, self.ridge[0]), (.55, self.ridge[1]), (1, self.ridge[2]))
        c = mix(ramp(up, (0, self.low[0]), (1, self.low[1])), warm, smooth(.25, .6, top)[:, None])
        c = lay(c, 0xfff0c8, .5 * smooth(.75, 1.1, r) * up)
        return self.deep * (top - .5) - self.deep * .22 * smooth(.75, 1.05, r), c, .8 * (1 - smooth(.05, .5, top)) * smooth(.2, .5, up)

    def _cells(self, s):
        wide = float(self.radii.max())
        up = np.clip(s.n[:, 2] * .5 + .5, 0, 1)
        one, two, name = cells(s.p, wide * {"stars": .17, "lamp": .55}.get(self.kind, .42), self.seed, .7)
        body = ramp(np.clip(.05 + .8 * up + .25 * noise(s.p, wide * .8, 3), 0, 1), (0, self.ridge[0]), (.55, self.ridge[1]), (1, self.ridge[2]))
        if self.kind == "stars":
            # A raised ring around each polyp, and a small star in its middle.
            wall, heart = 1 - smooth(.02, .24, two - one), 1 - smooth(.10, .24, one)
            c = mix(ramp(up, (0, self.low[0]), (1, self.low[1])), body, smooth(.15, .7, wall)[:, None])
            return self.deep * (.9 * wall + .5 * heart - .5), lay(c, 0xfff0c8, heart * .8 * up), .8 * heart * smooth(.2, .6, up)
        if self.kind == "lamp":
            wall = 1 - smooth(.03, .16, two - one)
            c = mix(ramp(np.clip(1.2 * (1 - one), 0, 1), (0, self.low[0]), (1, self.low[1])), body, wall[:, None])
            return self.deep * wall, c, (1 - wall) * (.45 + .55 * (1 - one))
        hump = 1 - smooth(.0, .62, one)
        dots = 1 - smooth(.15, .5, cells(s.p, wide * .085, self.seed + 1)[0])
        c = mix(ramp(up, (0, self.low[0]), (1, self.low[1])), body, smooth(.05, .55, hump)[:, None])
        return self.deep * (2.2 * hump - .6) + self.deep * .25 * dots, lay(c, self.ridge[2], .5 * dots * hump), .5 * dots * hump * up

    def light(self, level):
        n, rings = self.sides[level]
        below = 3.05 if self.kind == "lamp" else 2.05 if level == 0 else 1.75  # radians from the top

        def place(t, a):
            b = t * below
            return self.at + np.stack([np.sin(b) * np.cos(a), np.sin(b) * np.sin(a), np.cos(b)], -1) * self.radii
        return dome(place, rings, n)


# ---------- tube sponges ----------

class Vase:
    """A tube sponge: narrow foot, belly, waist, and a thick soft lip around a dark throat. Folds run up its wall."""

    def __init__(self, at, tall, wide, lean=(0, 0), folds=6, deep=.07, seed=0, sides=(8, 5), rows=(0, .12, .42, .72, .94)):
        self.at, self.tall, self.wide, self.lean, self.folds, self.deep, self.seed, self.sides, self.rows = vec(*at), tall, wide, lean, folds, deep, seed, sides, rows
        self.wall = wide * .30

    def axis(self, t):
        return self.at + np.stack([self.lean[0] * t * t * self.tall, self.lean[1] * t * t * self.tall, t * self.tall], -1)

    def radius(self, t, a):
        r = np.interp(t, [0, .10, .42, .74, .92, 1], [.74, .70, 1.0, .84, .98, 1.10])
        return self.wide * r * (1 + self.deep * np.cos(self.folds * a + self.seed + t * 1.6) * smooth(.02, .3, t) * (1 - .5 * smooth(.85, 1., t)))

    def split(self, p):
        q = p - self.at
        t = np.clip(q[:, 2] / self.tall, 0, 1).astype(F)
        q = q - np.stack([self.lean[0] * t * t * self.tall, self.lean[1] * t * t * self.tall, 0 * t], 1)
        a, rho = np.arctan2(q[:, 1], q[:, 0]), np.hypot(q[:, 0], q[:, 1])
        return t, a, rho, self.radius(t, a).astype(F), q[:, 2]

    def field(self, p):
        t, a, rho, r, z = self.split(p)
        wall = np.maximum(np.abs(rho - r + self.wall / 2) - self.wall / 2, z - self.tall)
        solid = np.maximum(rho - r, z - self.tall * .38)
        lip = np.hypot(rho - r + self.wall / 2, z - self.tall) - self.wall * .62
        return melt(np.minimum(wall, solid), lip, self.wall * .5).astype(F)

    def inside(self, p):
        """1 in the throat, 0 outside."""
        t, a, rho, r, z = self.split(p)
        return smooth(.45, .75, (r - rho) / self.wall) * smooth(.30, .45, t)

    def light(self, level):
        n = self.sides[level]
        a = np.arange(n) / n * 2 * np.pi
        ring = lambda t, shift, lift: self.axis(np.full(n, t)) + np.stack([np.cos(a), np.sin(a), 0 * a], -1) * (self.radius(np.full(n, t), a) + shift)[:, None] + [0, 0, lift]
        w = self.wall
        outside = [ring(t, 0, 0) for t in (self.rows if level == 0 else (0, .45, .95))]
        crest = [ring(1, .10 * w, .22 * w), ring(1, -.5 * w, .62 * w)] if level == 0 else [ring(1, -.4 * w, .5 * w)]
        down = [ring(1, -1.08 * w, .05 * w), ring(.42, -w, 0)] if level == 0 else [ring(.6, -w, 0)]
        return cup(outside + crest, [crest[-1]] + down, self.axis(np.array(.38 if level == 0 else .5)))


class Vases:
    """Several tube sponges of one kind."""

    def __init__(self, shapes, low, high, lip, throat=0x2a0f45):
        self.shapes, self.colors = shapes, (low, high, lip, throat)

    def field(self, p):
        d = self.shapes[0].field(p)
        for v in self.shapes[1:]:
            d = np.minimum(d, v.field(p))
        return d

    def skin(self, s):
        low, high, lip, throat = self.colors
        who = np.abs(np.stack([v.field(s.p) for v in self.shapes])).argmin(0)
        height, color, glow = np.zeros(len(s.p), F), np.zeros((len(s.p), 3), F), np.zeros(len(s.p), F)
        for i, v in enumerate(self.shapes):
            m = who == i
            if not m.any():
                continue
            p = s.p[m]
            t, a, rho, r, z = v.split(p)
            hole = v.inside(p)
            fold = np.cos(v.folds * a + v.seed + t * 1.6)
            pore, _, name = cells(p * vec(1, 1, .7), v.wide * .30, 3)
            knob = 1 - smooth(.10, .55, pore)
            rim = smooth(v.tall - v.wall * .9, v.tall - v.wall * .1, z)
            c = ramp(np.clip(.02 + .78 * t + .13 * fold + .16 * (knob - .5) + .10 * name, 0, 1), (0, low), (1, high))
            c = lay(c, lip, rim * .92)
            c = mix(c, ramp(np.clip((t - .4) * 1.7, 0, 1), (0, throat), (1, high)), (hole * (1 - rim))[:, None])
            height[m] = v.wide * .05 * (knob - .4) * (1 - hole) * (1 - .8 * rim)
            color[m], glow[m] = c, np.maximum(rim * .6, hole * smooth(.4, 1, t) * .7)
        return height, color, glow

    def light(self, level):
        return together([v.light(level) for v in self.shapes])


# ---------- branches ----------

class Branches:
    """Round branches along paths [(places, thickness)]: fingers, antlers. Pale where they grow, at the tips."""

    def __init__(self, paths, low, high, tip, white=.10, cup=.05, k=.02, sides=(6, 4), rows=(3, 1), rings=(2, 1)):
        self.rings = rings
        self.paths, self.colors, self.white, self.cup, self.k, self.sides, self.rows = paths, (low, high, tip), white, cup, k, sides, rows
        a, b, ra, rb, fa, fb = [], [], [], [], [], []
        for line, r in paths:
            to_tip = np.concatenate([np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1)[::-1])[::-1], [0]])
            a.append(line[:-1]), b.append(line[1:]), ra.append(r[:-1]), rb.append(r[1:]), fa.append(to_tip[:-1]), fb.append(to_tip[1:])
        self.sticks = [np.concatenate(x).astype(F) for x in (a, b, ra, rb)]
        self.far = [np.concatenate(x).astype(F) for x in (fa, fb)]
        self.long = max(float(x.max()) for x in self.far)

    def field(self, p):
        return limbs(p, *self.sticks, self.k)[0]

    def skin(self, s):
        low, high, tip = self.colors
        who = np.maximum(limbs(s.p, *self.sticks, self.k)[1], 0)
        a, b = self.sticks[0][who], self.sticks[1][who]
        ba = b - a
        t = np.clip(np.einsum("ij,ij->i", s.p - a, ba) / np.maximum(np.einsum("ij,ij->i", ba, ba), 1e-9), 0, 1)
        far = mix(self.far[0][who], self.far[1][who], t)
        bump = 1 - smooth(.12, .5, cells(s.p, self.cup, 3)[0])
        c = ramp(np.clip(1 - far / self.long + .12 * (bump - .5) + .10 * noise(s.p, .3, 4), 0, 1), (0, low), (.62, high), (1, high))
        m = 1 - smooth(self.white * .55, self.white * 1.25, far + .02 * noise(s.p, .05, 6))
        return self.cup * .20 * bump * smooth(.0, self.white, far), lay(c, tip, m), np.maximum(m * .95, .3 * bump * smooth(self.long * .6, 0, far))

    def light(self, level):
        out = []
        for line, r in self.paths:
            i = np.linspace(0, len(line) - 1, self.rows[level] + 1).round().astype(int)
            # Between the kept places the path keeps its bend.
            out.append(sweep(line[i], r[i] * (1.04 if level == 0 else 1.15), self.sides[level], "round", tip=self.rings[level]))
        return together(out)


def bend(start, way, long, thick, thin, up=.3, steps=6, seed=0):
    """One branch that turns toward the light: (places, thickness)."""
    rng = np.random.default_rng(seed)
    t = np.linspace(0, 1, steps + 1)
    way = np.asarray(way, float) / np.linalg.norm(way)
    heading = way + t[:, None] * (np.array([0, 0, up]) + rng.normal(size=3) * .12)
    heading /= np.linalg.norm(heading, axis=1, keepdims=True)
    line = np.asarray(start) + np.concatenate([[np.zeros(3)], np.cumsum((heading[1:] + heading[:-1]) / 2, 0) * long / steps])
    return line.astype(F), (thick + (thin - thick) * t ** .8).astype(F)


def fingers(at, count, spread, tall, thick, seed, lean=.8):
    """A cushion of short thick fingers that stand apart like the quills of a hedgehog."""
    rng, out = np.random.default_rng(seed), []
    for i in range(count):
        r, a = np.sqrt((i + .5) / count), i * GOLDEN + seed
        away = np.array([np.cos(a) * r, np.sin(a) * r, 0])
        h = tall * (1 - .40 * r ** 2) * rng.uniform(.82, 1.12)
        out.append(bend(vec(*at) + away * spread * .5, away * lean + [0, 0, 1], h, thick, thick * rng.uniform(.78, .95), .25, 4, seed * 50 + i))
    return out


def antlers(seed, arms, long, thick, thin, levels=2, spread=.75, at=(0, 0, -.08)):
    """Arms that fork and fork again. One arm of each fork goes on as the same branch, so there is no joint in it."""
    rng, out = np.random.default_rng(seed), []

    def grow(start, way, size, r, level, before):
        t = (levels - level) / (levels + 1)
        end = r + (thin - r) * (.55 if level else 1)
        line, wide = bend(start, way, size, r, end, .35, 5, rng.integers(1e6))
        path = (np.concatenate([before[0], line[1:]]), np.concatenate([before[1], wide[1:]])) if before else (line, wide)
        if level == 0:
            out.append(path)
            return
        heading = line[-1] - line[-2]
        heading /= np.linalg.norm(heading)
        turn = rng.uniform(0, 6.283)
        for k in range(2):
            side = np.array([np.cos(turn + k * np.pi), np.sin(turn + k * np.pi), .15])
            angle = rng.uniform(.30, .45) if k == 0 else rng.uniform(.65, .9)
            new = heading * np.cos(angle) + side * np.sin(angle) + [0, 0, .18]
            grow(line[-1] if k == 0 else line[-2], new, size * rng.uniform(.68, .88), end if k == 0 else end * .92, level - 1, path if k == 0 else None)
    for i in range(arms):
        a = i / arms * 6.283 + rng.uniform(-.3, .3)
        grow(np.asarray(at) + .05 * np.array([np.cos(a), np.sin(a), 0]), [np.cos(a) * spread, np.sin(a) * spread, 1], long * rng.uniform(.85, 1.15), thick, levels if i % 3 else levels - 1, None)
    return out


# ---------- plates that wind like a rose ----------

class Rose:
    """A cabbage coral: one thin plate that winds outward around itself, with a ruffled, pale growing rim."""

    def __init__(self, at, wide, tall, inner, outer, rim, turns=1.75, seed=0, wall=.02, steps=((15, 4), (7, 2))):
        self.at, self.wide, self.tall, self.colors, self.turns, self.seed, self.wall, self.steps = vec(*at), wide, tall, (inner, outer, rim), turns, seed, wall, steps

    def shape(self, u, z):
        """u: along the plate, 0 inside to 1 outside. z: up, 0 to 1. Returns radius and height."""
        a = u * self.turns * 2 * np.pi
        foot = self.wide * (.10 + .40 * u)
        out = self.wide * (.16 + .40 * u) * z ** 1.5
        ruffle = .055 * self.wide * np.sin(a * 2.6 + self.seed) * z * (.3 + u)
        ends = np.sqrt(np.clip(np.minimum(u, 1 - u) * 9, 0, 1))
        return foot + out + ruffle, self.tall * (1.05 - .52 * u) * (.35 + .65 * ends) * (1 + .07 * np.sin(a * 3.3 + 1)) * z

    def field(self, p):
        return self._near(p)[0]

    def _near(self, p):
        q = p - self.at
        angle, rho = np.mod(np.arctan2(q[:, 1], q[:, 0]) - self.seed, 2 * np.pi), np.hypot(q[:, 0], q[:, 1])
        best, up = np.full(len(p), 9, F), np.zeros(len(p), F)
        for k in range(-1, int(self.turns) + 2):
            u = (angle + k * 2 * np.pi) / (self.turns * 2 * np.pi)
            v = np.clip(u, .002, .998)
            high = self.shape(v, 1.)[1]
            z = np.clip(q[:, 2] / high, 0, 1)
            d = np.hypot((rho - self.shape(v, z)[0]) * .75, np.maximum(q[:, 2] - high, 0))
            d = np.hypot(d, np.maximum(np.abs(u - v) - .002, 0) * self.turns * 6.283 * np.maximum(rho, .04)) - self.wall * (1.3 - .35 * z)
            up = np.where(d < best, z, up)
            best = np.minimum(best, d)
        return best.astype(F), up.astype(F)

    def skin(self, s):
        inner, outer, pale = self.colors
        up = self._near(s.p)[1]
        dots = 1 - smooth(.15, .5, cells(s.p, self.wide * .10, 5)[0])
        c = ramp(np.clip(up * .95 + .10 * dots, 0, 1), (0, inner), (.8, outer), (1, outer))
        m = edge(up, .88, .05)
        return self.wall * .2 * dots, lay(c, pale, m), np.maximum(.55 * m, .3 * dots * up)

    def light(self, level):
        across, up = self.steps[level]

        def place(u, v):
            # Up the inside, over the rim, down the outside. Steps are shorter at both ends, where it curls.
            u = .5 * u + .5 * (.5 - .5 * np.cos(np.pi * u))
            z = 1 - np.abs(2 * v - 1)
            r, high = self.shape(np.clip(u, .004, .996), z)
            r = r + np.where(v < .5, -1, 1) * self.wall * (1.3 - .35 * z) * (z < .99)
            a = u * self.turns * 2 * np.pi + self.seed
            return self.at + np.stack([np.cos(a) * r, np.sin(a) * r, high + (z > .99) * self.wall], -1)
        return sheet(place, across, up)


# ---------- one plate on a stem ----------

class Plate:
    """A table coral: a wide thin plate on a short stem, with a lawn of small fingers and a pale growing rim.
    A negative `rise` bends the rim down, then it is a leather mushroom. lobes: how deep the rim is cut."""

    def __init__(self, at, wide, tall, stem, colors, rise=.14, thick=.05, lobes=.07, lean=(0., 0.), seed=0, lawn=True, sides=((20, 3), (10, 2))):
        self.at, self.wide, self.tall, self.stem, self.colors, self.rise, self.thick, self.lobes, self.lean, self.seed, self.lawn, self.sides = vec(*at), wide, tall, stem, colors, rise, thick, lobes, lean, seed, lawn, sides

    def rim(self, a):
        s = self.seed
        return self.wide * (1 + self.lobes * np.sin(3 * a + s) + self.lobes * .7 * np.sin(5 * a + 2 * s) + self.lobes * .35 * np.sin(9 * a + 3 * s))

    def top(self, t, a, r):
        """Height of the upper side at the share t of the way to the rim."""
        wave = .06 * self.wide * np.sin(3 * a + self.seed * 1.7) * t * t
        return self.tall + self.rise * self.wide * t ** 2.2 + wave + self.lean[0] * r * np.cos(a) + self.lean[1] * r * np.sin(a)

    def parts(self, p):
        q = p - self.at
        a, rho = np.arctan2(q[:, 1], q[:, 0]), np.hypot(q[:, 0], q[:, 1])
        r = self.rim(a)
        t = np.clip(rho / r, 0, 1)
        return q, a, rho, r, t, q[:, 2] - self.top(t, a, t * r)

    def field(self, p):
        q, a, rho, r, t, z = self.parts(p)
        thick = self.thick * (1.25 - .55 * t)
        h, m = np.abs(z + thick) - thick, rho - r + thick
        plate = np.minimum(np.maximum(m, h), 0) + np.hypot(np.maximum(m, 0), np.maximum(h + thick * .6, 0)) - thick * .6
        foot = np.clip(q[:, 2] / self.tall, 0, 1)
        stem = np.maximum(rho - self.stem * (1.25 - .6 * foot + 1.1 * foot ** 6), np.abs(q[:, 2] - self.tall * .42) - self.tall * .5)
        return melt(plate * .8, stem * .8, self.stem * .5).astype(F)

    def skin(self, s):
        low, high, pale, below = self.colors
        q, a, rho, r, t, z = self.parts(s.p)
        up = smooth(.05, .5, s.n[:, 2]) * smooth(-self.thick * 1.6, -self.thick * .6, z)
        one, _, name = cells(s.p * vec(1, 1, .6), max(self.wide * (.085 if self.lawn else .05), .035), self.seed + 3)
        finger = (1 - smooth(.10, .52, one)) * (.65 + .4 * name)
        m = edge(t + .02 * noise(s.p, self.wide * .12, 7), .90, .07)
        c = ramp(np.clip(.18 + .42 * t + .40 * finger + .12 * noise(s.p, self.wide * .4, 5), 0, 1), (0, low), (.62, high), (1, pale))
        rib = .5 + .5 * np.sin(a * 40 + noise(s.p, self.wide * .4, 4))
        under = ramp(np.clip(.25 + .35 * rib + .45 * t, 0, 1), (0, below), (1, high)) * .8
        c, glow = growing_rim(mix(under, c, up[:, None]), pale, t, m)
        return self.wide * (.035 if self.lawn else .012) * finger * up * (1 - m) + self.wide * .010 * rib * (1 - up) * t, c, np.maximum(glow, .40 * finger * up * t)

    def light(self, level):
        n, rings = self.sides[level]
        a = np.arange(n) / n * 2 * np.pi

        def place(t, a):
            r = self.rim(a) * t
            return self.at + np.stack([r * np.cos(a), r * np.sin(a), self.top(t, a, r) + np.where(t < .97, .012 * self.wide, -self.thick * .75)], -1)

        def under(t, stem, z):
            r = self.rim(a) * t if t else np.full(n, stem)
            high = self.top(np.full(n, t), a, r) - 2 * self.thick * (1.25 - .55 * t) if t else np.full(n, z)
            return self.at + np.stack([r * np.cos(a), r * np.sin(a), high], -1)
        rim = place(np.full(n, 1.), a)
        low = [rim, under(.93, 0, 0), under(.45, 0, 0), under(0, self.stem * .82, self.tall * .62), under(0, self.stem * 1.2, 0)] if level == 0 else [rim, under(.34, 0, 0), under(0, self.stem * 1.1, 0)]
        return together([dome(place, {3: [.46, .94, 1.], 2: [.90, 1.], 1: [1.]}[rings], n), rings_of(low, metres(low), around(low[0]) * .8, 0, None)])


def anemone(at, wide, tall, count, seed, thick=.05):
    """Paths of soft arms that hang outward from one body, for `Branches`."""
    rng = np.random.default_rng(seed)
    stub = np.array([[0, 0, -.1], [0, 0, .02], [0, 0, tall * .06]]) + vec(*at)
    out = [(stub.astype(F), np.full(3, wide * .44, F))]
    for i in range(count):
        r, a = np.sqrt((i + .6) / count), i * GOLDEN + seed
        away = np.array([np.cos(a), np.sin(a), 0]) * r
        out.append(bend(vec(*at) + away * wide * .42, away + [0, 0, 1.], tall * (1.1 - .25 * r) * rng.uniform(.85, 1.15), thick, thick * .62, -.55 * r, 4, seed * 70 + i))
    return out


# ---------- the ground they stand on ----------

class Mound:
    """A low foot of old coral that rolls into the sand, with small patches of everything on it."""

    def __init__(self, radii, colors, seed=0, turf=(0x1d6a62, 0x8fbf4c), lumps=.05, sand=0xe9c794, sides=((16, 3), (9, 1)), at=(0, 0, -.12)):
        self.at, self.radii, self.colors, self.seed, self.turf, self.lumps, self.sand, self.sides = vec(*at), vec(*radii), colors, seed, turf, lumps, sand, sides

    def rim(self, a):
        """The outline is not a circle: bays and tongues."""
        return 1 + .10 * np.sin(2 * a + self.seed) + .07 * np.sin(3 * a + self.seed * 2) + .04 * np.sin(5 * a + self.seed * 3)

    def field(self, p):
        q = p - self.at
        wide = self.rim(np.arctan2(q[:, 1], q[:, 0])).astype(F)
        q = np.stack([q[:, 0] / wide, q[:, 1] / wide, q[:, 2]], 1)
        return egg(q, (0, 0, 0), self.radii) - self.lumps * noise(p, .45, self.seed + 9)

    def skin(self, s):
        f, g = fbm(s.p, .42, 3, self.seed + 1), fbm(s.p, .30, 3, self.seed + 2)
        knob = 1 - smooth(.1, .5, cells(s.p, .06, self.seed + 3)[0])
        c = ramp(np.clip(.35 + .5 * f + .15 * knob, 0, 1), (0, 0x45356e), (1, 0xb98a9e))
        c = lay(c, self.colors[0], edge(f, .08, .02))
        c = lay(c, self.colors[1], edge(g, .20, .02))
        green = edge(s.n[:, 2] + .45 * noise(s.p, .35, self.seed + 6), .86, .05)
        c = mix(c, ramp(knob, (0, self.turf[0]), (1, self.turf[1])), green[:, None])
        # Sand lies on its edge.
        sand = 1 - smooth(.02, .055, s.p[:, 2] + .035 * noise(s.p, .22, self.seed + 7))
        light = .3 * knob * np.maximum(edge(g, .20, .02), edge(f, .08, .02)) * (1 - sand)
        return (.012 * knob + .015 * g) * (1 - sand), lay(c, self.sand, sand), light

    def light(self, level):
        n, rings = self.sides[level]

        def place(t, a):
            b = t * 1.62
            r = np.sin(b) * self.rim(a)
            return self.at + np.stack([r * np.cos(a), r * np.sin(a), np.cos(b)], -1) * self.radii
        return dome(place, rings if level == 0 else [.55, 1.], n).snap(self.field, limit=.15)


def crisp(s, color, much=.30):
    """Small hollows darker and richer, small tips lighter, so that fine forms still read on the small map."""
    h = s.hollow(3)
    h = np.clip(h / (2.2 * np.std(h) + 1e-6), -1, 1)[:, None]
    grey, deep = color.mean(1, keepdims=True), np.maximum(h, 0)
    return np.clip((color + (color - grey) * .35 * deep) * (1 - much * deep) + color * .5 * much * np.maximum(-h, 0), 0, 1)


class Garden:
    """Colonies on one foot. Each paints what of the surface is its own."""

    def __init__(self, *kinds, k=.03):
        self.kinds, self.k = kinds, k

    def field(self, p):
        d = self.kinds[0].field(p)
        for kind in self.kinds[1:]:
            d = melt(d, kind.field(p), self.k)
        return d

    def sculpt(self, lo, hi, voxel, slack=2.2):
        """Returns the painted surface: (surface, color, glow)."""
        s = Surface(*carve(self.field, lo, hi, voxel, slack)).whole(.01)
        own = np.stack([kind.field(s.p) for kind in self.kinds]).argmin(0)
        color, glow, height = np.zeros((len(s.p), 3), F), np.zeros(len(s.p), F), np.zeros(len(s.p), F)
        for i, kind in enumerate(self.kinds):
            mine = own == i
            if mine.any():
                height[mine], color[mine], glow[mine] = kind.skin(Part(s.p[mine], s.n[mine]))
        s.push(height)
        return s, crisp(s, color), glow

    def light(self, level):
        return together([kind.light(level) for kind in self.kinds])


# ---------- colonies that stand at 0 and look up, about 1 m wide, to settle on rocks ----------

class Shelves:
    """Half round plates over each other, like the brackets on an old tree. They look toward -y."""

    def __init__(self, inner, outer, rim, seed=0, count=2, sides=((9, 3), (5, 1))):
        self.colors, self.seed, self.count, self.sides = (inner, outer, rim), seed, count, sides

    def plate(self, n):
        return vec(.18 * np.sin(n * 2.3 + self.seed), .16, .02 + .30 * n), .66 - .12 * n + .06 * np.sin(n * 4 + self.seed)

    def edge(self, n, a):
        return self.plate(n)[1] * (1 + .06 * np.sin(4 * a + n + self.seed) + .03 * np.sin(9 * a + n * 3))

    def _near(self, p):
        best, rim = np.full(len(p), 9, F), np.zeros(len(p), F)
        for n in range(self.count):
            q = p - self.plate(n)[0]
            a, rho = np.arctan2(q[:, 0], -q[:, 1]), np.hypot(q[:, 0], q[:, 1])
            t = rho / self.edge(n, a)
            thick = mix(.075, .034, np.clip(t, 0, 1))
            d = np.maximum(np.abs(q[:, 2] - self.lift(t, a)) * .85 - thick, (t - 1) * self.plate(n)[1])
            rim = np.where(d < best, t, rim)
            best = np.minimum(best, d)
        return best.astype(F), rim

    def lift(self, t, a):
        return .17 * t * t + .025 * np.sin(5 * a) * t

    def field(self, p):
        return self._near(p)[0]

    def skin(self, s):
        inner, outer, pale = self.colors
        t = self._near(s.p)[1]
        up = smooth(-.2, .3, s.n[:, 2])
        rings = .5 + .5 * np.sin(t * 24)
        c = ramp(np.clip(t + .10 * rings - .05, 0, 1), (0, inner), (.8, outer), (1, outer)) * (.5 + .5 * up)[:, None]
        return .006 * rings * up, *growing_rim(c, pale, t, edge(t, .89, .07))

    def light(self, level):
        across, out = self.sides[level]
        parts = []
        for n in range(self.count):
            foot = self.plate(n)[0]

            def place(u, v, n=n, foot=foot):
                # Out on the upper side, over the rim, back on the lower side.
                t = 1 - np.abs(2 * v - 1)
                a = (u * 2 - 1) * 2.0
                r = self.edge(n, a) * t
                thick = np.where(t > .99, 0, np.where(v < .5, 1, -1) * (.075 - .041 * t))
                return foot + np.stack([np.sin(a) * r, -np.cos(a) * r, self.lift(t, a) + thick], -1)
            parts.append(sheet(place, across, out * 2))
        return together(parts)


class Settled:
    """A colony in its place on a rock: moved, turned, and larger or smaller."""

    def __init__(self, kind, foot, axes, size, only_near=False):
        self.kind, self.foot, self.axes, self.size, self.only_near = kind, foot, axes, size, only_near

    def field(self, p):
        return self.kind.field((p - self.foot) @ self.axes / F(self.size)) * F(self.size)

    def skin(self, s):
        h, c, g = self.kind.skin(Part((s.p - self.foot) @ self.axes / F(self.size), s.n @ self.axes))
        return h * self.size, c, g

    def light(self, level):
        light = self.kind.light(level).moved(self.foot, self.size, self.axes)
        if level and self.only_near:
            # Too small to count far away. The names of its charts stay taken.
            return Light(light.p[:0], light.tri[:0], light.uv[:0], light.chart[:0], light.span)
        return light

    def box(self):
        r = 1.15 * self.size
        return self.foot - r, self.foot + r


#: How to make each colony from a seed. All stand at 0 and are about 1 m wide.
def _dome(low, ridge, kind="maze"):
    return lambda seed: Dome((0, 0, .10), (.52, .48, .42), low, ridge, wave=22, seed=seed, deep=.032, sides=((10, 3), (6, 2)), kind=kind)


def _fingers(*colors, count=8, tall=.55, thick=.10):
    return lambda seed: Branches(fingers((0, 0, -.05), count, .55, tall, thick, seed), *colors, white=.045, cup=.06, sides=(4, 3), rows=(1, 1), rings=(2, 1))


def _antlers(*colors):
    return lambda seed: Branches(antlers(seed + 3, 4, .42, .070, .040, 1, .9), *colors, white=.06, cup=.05, sides=(4, 3), rows=(2, 1), rings=(2, 1))


def _soft(*colors):
    return lambda seed: Branches(anemone((0, 0, 0), .55, .46, 10, seed, .062), *colors, white=.05, cup=.3, sides=(3, 3), rows=(2, 1), rings=(1, 1))


def _rose(*colors):
    return lambda seed: Rose((0, 0, -.06), .60, .52, *colors, turns=1.45, seed=seed, wall=.028, steps=((16, 4), (6, 2)))


def _shelves(*colors):
    return lambda seed: Shelves(*colors, seed=seed)


def _table(*colors, tall=.34, rise=.14):
    return lambda seed: Plate((0, 0, -.04), .62, tall, .12, colors, rise=rise, thick=.030, seed=seed, sides=((16, 2), (8, 1)))


def _toadstool(*colors):
    return lambda seed: Plate((0, 0, -.04), .46, .42, .15, colors, rise=-.30, thick=.055, lobes=.10, seed=seed, lawn=False, sides=((13, 3), (7, 1)))


def _cups(*colors):
    return lambda seed: Vases([Vase((.26 * np.cos(i * 2.4 + seed), .22 * np.sin(i * 2.4 + seed), -.05), h, .15 - .02 * i, (.3 * np.cos(i * 2.4 + seed), .3 * np.sin(i * 2.4 + seed)), 5, seed=seed + i, sides=(6, 4), rows=(0, .94)) for i, h in enumerate((.95, .62, .38))], *colors)


def _barrel(*colors):
    return lambda seed: Vases([Vase((0, 0, -.06), .78, .42, (.1, -.05), 9, .09, seed, sides=(12, 6), rows=(0, .3, .65, .94))], *colors)


#: Color families, few on one rock, so that a place has one mood.
WARM = [_dome((0x123f6e, 0x1c9a8c), (0xb5326a, 0xf4644c, 0xffc06a)), _fingers(0x7a1f5c, 0xf0506e, 0xffa99a), _antlers(0x8a2a4a, 0xff7a45, 0xffd08a), _toadstool(0xb0405a, 0xff9a6a, 0xffd9a8, 0x7a2f6a), _soft(0x9a2f7a, 0xff6fa0, 0xffc7d8)]
COOL = [_rose(0x43287e, 0xa265e2, 0xf0c8f4), _cups(0x155a86, 0x46d6cc, 0xb8fff0), _table(0x2b4f9c, 0x5aa0f0, 0xc9f0ff, 0x3b2c86), _dome((0x1b2f7a, 0x2f7ad0), (0x4a2f9a, 0x8a6cf0, 0xd6b8ff), "stars"), _soft(0x1f6a8a, 0x5fe0c8, 0xe0fff0)]
SUNNY = [_fingers(0xa8551e, 0xffa838, 0xffdf7a), _dome((0x4a1f6a, 0x8a3aa0), (0xc96a1e, 0xffa83c, 0xffe58a)), _table(0x96452f, 0xe99a38, 0xfff0b0, 0x5a2c6e), _barrel(0x8a2560, 0xf26fa8, 0xffc9d8), _dome((0x8a5a1a, 0xc9962c), (0x9a7a1e, 0xd8cf3c, 0xf6f58a), "knobs")]


def cover(rock, groups, seed=0, low=.15, front=.25, steep=-.1, look=(0, -1), close=.40, apart=.50):
    """Spots for `settle`, found by itself. groups: [(how to make the colony, sizes)] or [(..., sizes, "top")], the most important first.

    Corals of one kind grow in families: the largest of a group takes the best free place, the smaller ones crowd around it.
    "top": the group wants the highest place. look: the side people see."""
    rng, spots, taken = np.random.default_rng(seed), [], []
    pick = rng.permutation(len(rock.p))[:9000]
    p, n = rock.p[pick], rock.n[pick]
    good = (p[:, 2] > low) & (n[:, 2] > steep)
    p, n = p[good], n[good]
    high = float(p[:, 2].max())
    worth = .8 * n[:, 2] + .5 * p[:, 2] / high + front * (n[:, :2] @ vec(*look)) + rng.uniform(0, .8, len(p))
    for make, sizes, *top in groups:
        lead = None
        for size in sizes:
            free = np.ones(len(p), bool)
            for q, s, family in taken:
                free &= np.linalg.norm(p - q, axis=1) > (close if family is sizes else apart) * (s + size)
            if not free.any():
                continue
            score = worth if lead is None else .4 * worth - 1.1 * np.linalg.norm(p - lead, axis=1)
            if top:
                score = score * .3 + 3. * p[:, 2] / high
            k = np.where(free, score, -99).argmax()
            if lead is not None and np.linalg.norm(p[k] - lead) > 2.2 * sizes[0] and not top:
                continue
            lead = p[k] if lead is None else lead
            taken.append((p[k], size, sizes))
            spots.append((tuple(p[k]), size, make, .1 if top else .4))
    return spots


def settle(rock, spots, seed=0, small=0.):
    """Colonies on a rock. spots: [(place near the rock, size, colony, how far it leans outward 0 to 1)].
    small: colonies below this size have no far shape."""
    out = []
    for n, (at, size, make, outward) in enumerate(spots):
        i = np.linalg.norm(rock.p - vec(*at), axis=1).argmin()
        near = np.linalg.norm(rock.p - rock.p[i], axis=1) < size * .4
        foot, side = rock.p[near].mean(0) * .5 + rock.p[i] * .5, rock.n[near].mean(0)
        steep = np.hypot(side[0], side[1])
        away = np.array([side[0], side[1], 0]) / max(steep, 1e-3)
        z = away * outward * min(steep * 1.5, 1) + [0, 0, 1 - .5 * outward]
        z /= np.linalg.norm(z)
        # -y of the colony looks away from the rock.
        y = z * (away @ z) - away if steep > .05 else np.cross(z, [np.cos(seed + n), np.sin(seed + n), 0])
        y /= np.linalg.norm(y)
        axes = np.stack([np.cross(y, z), y, z], 1).astype(F)
        kind = make(seed + n)
        # Plates need room in front of the rock.
        foot = foot - y * (.30 * size if isinstance(kind, Shelves) else 0)
        sink = .20 if isinstance(kind, Dome) else .05
        out.append(Settled(kind, (foot - (z * .6 + .4 * side) * sink * size).astype(F), axes, size, size < small))
    return out
