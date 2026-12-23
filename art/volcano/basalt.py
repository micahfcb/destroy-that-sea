"""Basalt: lava that cooled into six-sided columns. Light glows out of the joints between them.

The columns are the cells of a bent honeycomb. The same outlines cut the sculpt and build its light mesh, so every edge of
the light mesh lies on a real edge of the stone.
"""
import numpy as np

from forge import Sculpt, model
from light import Light, together
from mesh import Surface
from paint import lay, ramp
from sdf import F, carve, cells, fbm, melt, noise, smooth, vec, warp

#: Shade, middle and sun side of the black stone, the dust on it, and the light in its veins.
STONE = ((0, 0x14101c), (.35, 0x2c2536), (.6, 0x4b4052), (.85, 0x7b6872), (1, 0xa88f92))
ASH = 0xb3a0a2
VEIN = ((0, 0x8a1408), (.6, 0xe23a14), (1, 0xff7a2e))
#: Width of a joint and how deep it is, in metres.
JOINT, DEEP = .075, .085


def painted(s, tall, veins, seed, tone=0., ash=.62):
    """Colors for black stone: worn pale edges, dust on what looks up, light in the veins (0 to 1 for each corner)."""
    up, near, wide = s.blur(s.n[:, 2], 4), s.hollow(3) / .006, s.hollow(20) / .05
    broad = fbm(s.p, 1.7, 3, seed + 3)
    light = .40 + .16 * np.clip(s.p[:, 2] / tall, 0, 1) + .22 * np.clip(up, -.7, 1) + .20 * broad - .16 * np.clip(wide, -.8, 1) - .10 * np.clip(near, -1, 1) + tone
    color = ramp(np.clip(light, 0, 1), *STONE)
    color = lay(color, 0xb59aa0, np.clip(-near - .35, 0, 1) * .5)
    dust = smooth(ash, ash + .16, up + .22 * fbm(s.p, .5, 3, seed + 5))
    color = lay(color, ASH, dust * .72)
    hot = np.clip(veins, 0, 1)
    color = lay(color, ramp(hot, *VEIN), smooth(.05, .4, hot))
    return color, hot


def veins(s, size, where, seed):
    """Cracks that branch over the stone and let the fire out: 1 in the crack, a faint shine beside it. where: 0 to 1 for each corner."""
    q = warp(s.p, .8, .18, seed) * vec(1, 1, .62)
    one, two, _ = cells(q, size, seed + 1, 1.)
    line = two - one
    return np.clip(where, 0, 1) * np.maximum(1 - smooth(.03, .10, line), .20 * (1 - smooth(.05, .30, line)))


class Columns:
    """Columns side by side. solid(x, y, i) gives the height of the top of a cell, or None where nothing stands."""

    def __init__(self, r, half, solid, seed=0, jitter=.16):
        rng, step = np.random.default_rng(seed), np.sqrt(3) * r
        nx, ny = int(half[0] / step) + 3, int(half[1] / (1.5 * r)) + 3
        at = np.array([((i + .5 * (j % 2)) * step, j * 1.5 * r) for j in range(-ny, ny + 1) for i in range(-nx, nx + 1)])
        at = at + rng.uniform(-jitter, jitter, at.shape) * r
        self.at, self.r, self.rng = at, r, rng
        tops = [solid(x, y, i) for i, (x, y) in enumerate(at)]
        self.top = {i: float(t) for i, t in enumerate(tops) if t is not None}
        self.tone = {i: rng.uniform(-.11, .11) for i in self.top}
        self.breaks = {i: np.cumsum(rng.uniform(.9, 1.9, 14)) - rng.uniform(0, 1) for i in self.top}
        self.slip = {i: rng.uniform(-.028, .028, 15) for i in self.top}
        self.lean = {i: rng.uniform(-.07, .07, 2) for i in self.top}
        self.cells = {i: self._cell(i) for i in self.top}

    def _cell(self, k):
        """Outline of a cell, and for each side which cell lies behind it."""
        c, near = self.at[k], np.argsort(np.linalg.norm(self.at - self.at[k], axis=1))[1:19]
        ring = [(c + 9 * np.array(q), -1) for q in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        for j in near:
            n = self.at[j] - c
            n, o = n / np.linalg.norm(n), (self.at[j] + c) / 2
            new = []
            for (a, name), (b, _) in zip(ring, ring[1:] + ring[:1]):
                da, db = (a - o) @ n, (b - o) @ n
                if da <= 0:
                    new.append((a, name))
                if (da <= 0) != (db <= 0):
                    # The new side starts where the outline leaves the half plane.
                    new.append((a + (b - a) * da / (da - db), j if da <= 0 else name))
            ring = new
        return ring

    def height(self, k, p):
        """The top is not quite level."""
        return self.top[k] + (p[:, 0] - self.at[k][0]) * self.lean[k][0] + (p[:, 1] - self.at[k][1]) * self.lean[k][1]

    def field(self, p):
        """Distance to the stone. Also remembers how far the columns themselves are, without what lies in their joints."""
        columns, fill = np.full(len(p), 9., F), np.full(len(p), 9., F)
        for k, ring in self.cells.items():
            mine = np.flatnonzero(np.hypot(p[:, 0] - self.at[k][0], p[:, 1] - self.at[k][1]) < self.r * 2.6)
            if not len(mine):
                continue
            q = p[mine]
            sides, joint = [], []
            for (a, j), (b, _) in zip(ring, ring[1:] + ring[:1]):
                n = np.array([b[1] - a[1], a[0] - b[0]])
                d = (q[:, 0] - a[0]) * n[0] / np.linalg.norm(n) + (q[:, 1] - a[1]) * n[1] / np.linalg.norm(n)
                sides.append(d)
                # Above the top of a neighbour there is no joint, only the bare side.
                joint.append(d + DEEP * (smooth(self.top[j] - .16, self.top[j] - .04, q[:, 2]) if j in self.top else 1))
            sides = np.array(sides)
            high = sides.max(0)
            body = high + .035 * np.log(np.exp((sides - high) / .035).sum(0)) + JOINT / 2
            step = np.searchsorted(self.breaks[k], q[:, 2])
            near = np.abs(q[:, 2, None] - self.breaks[k][None]).min(1)
            body = body + self.slip[k][np.minimum(step, 14)] + .035 * np.exp(-(near / .035) ** 2)
            over = q[:, 2] - self.height(k, q)
            a, b = body + .05, over + .05
            one = np.minimum(np.maximum(a, b), 0) + np.hypot(np.maximum(a, 0), np.maximum(b, 0)) - .05
            columns[mine] = np.minimum(columns[mine], one)
            fill[mine] = np.minimum(fill[mine], np.maximum(np.max(joint, 0), over + DEEP))
        self.gap = columns - fill
        chip = .028 * fbm(p, .55, 3, 5) + .02 * np.maximum(noise(p, .3, 9) - .25, 0)
        return melt(columns + chip, fill, .012).astype(F)

    def light(self, floor, cuts=1):
        """The light mesh: a wall for each side that is higher than its neighbour, and a lid. `cuts`: above 1, long walls get rows."""
        parts = []
        for k, ring in self.cells.items():
            p, tri, uv, name = [], [], [], []
            high = lambda q: float(self.height(k, np.array([[q[0], q[1], 0]]))[0])
            for side, ((a, j), (b, _)) in enumerate(zip(ring, ring[1:] + ring[:1])):
                long, low = float(np.linalg.norm(b - a)), max(floor, self.top.get(j, floor) - .12)
                if low > high(a) - .05 or long < .02:
                    continue
                rows, first = max(1, round((self.top[k] - low) / 3)) if cuts > 1 else 1, len(p)
                for i in range(rows + 1):
                    for q, u in ((a, 0), (b, long)):
                        z = low + (high(q) - low) * i / rows
                        p.append((q[0], q[1], z))
                        uv.append((u, z))
                for o in range(first, first + 2 * rows, 2):
                    tri += [(o, o + 1, o + 3), (o, o + 3, o + 2)]
                name += [side] * 2 * rows
            first = len(p)
            for q, _ in ring:
                p.append((q[0], q[1], high(q)))
                uv.append(tuple(q))
            tri += [(first, first + i, first + i + 1) for i in range(1, len(ring) - 1)]
            name += [len(ring)] * (len(ring) - 2)
            parts.append(Light(np.array(p, F), np.array(tri), np.array(uv, F)[np.array(tri)], np.array(name), len(ring) + 1))
        return together(parts)


def basalt(c, lo, hi, voxel, seed, tall, hot, reach=.09, **look):
    """hot(s): where the fire comes through, 0 to 1 for each corner of the sculpt."""
    s = Surface(*carve(c.field, lo, hi, voxel)).whole(.002)
    c.field(s.p)
    joint, where = smooth(.0, .05, c.gap), hot(s)
    s.push(.010 * fbm(s.p, .16, 3, seed) * (1 - joint) - .008 * (1 - smooth(.1, .4, cells(s.p, .07, seed)[0])) * smooth(0, .3, noise(s.p, .6, seed + 2)))
    crack = veins(s, 1.25, where, seed + 7) * (1 - .9 * smooth(.6, .9, s.n[:, 2]))
    s.push(-.03 * smooth(.3, 1, crack))
    names = np.array(list(c.top))
    which = names[np.argmin(np.linalg.norm(s.p[:, None, :2] - c.at[names][None], axis=2), 1)]
    tone = np.array([c.tone.get(i, 0) for i in range(len(c.at))])[which]
    color, glow = painted(s, tall, np.maximum(crack, joint * where), seed, tone, **look)
    return Sculpt(s, color, glow, reach=reach, tint=0x54407e, shade=1.2, near=c.light(lo[2], 2), far=c.light(lo[2]), floor=lo[2] - .01, crisp=True)


@model("columns", near=0, far=0, pixels=640, look="stone", group="rocks")
def columns():
    """A stair of columns that climbs to one side: a tall crown, steps down to the ground, and one lone stump."""
    rng = np.random.default_rng(4)

    def solid(x, y, i):
        d = np.hypot((x - .9) / 1.15, y - .5)
        if d > 3.1 + rng.uniform(-.35, .45):
            return None
        t = max(0., 1 - d / 3.4)
        return max(.35, 6.6 * t ** 1.25 + rng.uniform(-.55, .55))
    c = Columns(.58, (4.4, 4), solid, 4)
    return basalt(c, (-3.6, -4, -.4), (5.6, 4.9, 7.4), .032, 4, 6., lambda s: smooth(3.4, .6, s.p[:, 2] + 1.6 * noise(s.p, 1.9, 8)) + smooth(.15, .4, noise(s.p, 2.4, 3)))


@model("palisade", near=0, far=0, pixels=768, look="stone", group="rocks")
def palisade():
    """A straight wall of columns with an even crown, 6.5 m long and 1.4 m thick, for walls that the rules know exactly."""
    rng = np.random.default_rng(9)

    def solid(x, y, i):
        return 11.6 + rng.uniform(-.42, .22) if abs(x) < .56 and abs(y) < 3.05 else None
    c = Columns(.46, (1.2, 3.6), solid, 9, .13)
    return basalt(c, (-1.2, -4, -.3), (1.2, 4, 12.2), .034, 12, 11., lambda s: smooth(5., 1., s.p[:, 2] + 2.4 * noise(s.p, 2.4, 8)) + smooth(.1, .35, noise(s.p * vec(1, 1, .45), 1.9, 3)))
