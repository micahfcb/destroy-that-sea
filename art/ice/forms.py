"""Ice: blocks with large flat faces, clear and blue inside, white where they are thin, cracked or snowed on.

`Shard` is the one form. All pieces are shards melted into one body by `frozen`.
"""
import numpy as np

from forge import Sculpt
from light import Light, around, metres, rings_of, together
from mesh import Surface
from paint import edge, hexed, lay, ramp
from sdf import F, carve, cells, facets, fbm, matrix, melt, mix, noise, smooth, vec, warp

#: From the clear dark heart to the frosted edge.
ICE = ((0, 0x0a3f86), (.22, 0x1273b8), (.45, 0x3aa9d8), (.68, 0x8fdcec), (.86, 0xd4f5f8), (1, 0xffffff))


class Shard:
    """A block of ice around an axis. rows: (height, radius) from one end to the other. It has `sides` corners at uneven places, and each
    row pushes them in or out by `rough`, so all faces are flat and all differ. The light mesh has exactly these corners.

    turn: (yaw, lean, roll). oval: how much wider in x than in y. few: which rows the far mesh keeps, and it takes every second corner."""

    def __init__(self, at, rows, sides=8, seed=0, rough=.16, turn=(0., 0., 0.), oval=1., few=None, thin=None):
        rng = np.random.default_rng(seed)
        self.at, self.axes, self.oval = vec(*at), matrix(*turn), oval
        self.z, r = np.array(rows, float).T
        self.a = (np.arange(sides) + rng.uniform(-.24, .24, sides)) / sides * 2 * np.pi
        self.r = r[:, None] * (1 + rough * rng.uniform(-1, 1, (len(r), sides)))
        self.few = list(range(len(r))) if few is None else list(few)
        # A small spike may have three sides far away, a large one keeps at least four.
        self.thin = thin or (2 if sides >= 8 or float(r.max()) < .45 else 1)
        self.reach = float(self.r.max()) * max(oval, 1)

    def _own(self, p):
        q = (p - self.at) @ self.axes
        return q * vec(1 / self.oval, 1, 1)

    def field(self, p):
        q = self._own(p)
        rho, a = np.hypot(q[:, 0], q[:, 1]), np.mod(np.arctan2(q[:, 1], q[:, 0]) - self.a[0], 2 * np.pi)
        ends = np.append(self.a - self.a[0], 2 * np.pi)
        j = np.clip(np.searchsorted(ends, a, side="right") - 1, 0, len(self.a) - 1)
        k = (j + 1) % len(self.a)
        i = np.clip(np.searchsorted(self.z, q[:, 2], side="right") - 1, 0, len(self.z) - 2)
        high = self.z[i + 1] - self.z[i]
        t = np.clip((q[:, 2] - self.z[i]) / high, 0, 1)
        one, two = mix(self.r[i, j], self.r[i + 1, j], t), mix(self.r[i, k], self.r[i + 1, k], t)
        # A straight side between two corners.
        wide = ends[j + 1] - ends[j]
        r = one * two * np.sin(wide) / np.maximum(one * np.sin(a - ends[j]) + two * np.sin(ends[j + 1] - a), 1e-4)
        slope = (self.r[i + 1, j] - self.r[i, j]) / high
        side = (rho - r) / np.sqrt(1 + slope ** 2) * min(self.oval, 1)
        return np.maximum(side * .92, np.maximum(self.z[0] - q[:, 2], q[:, 2] - self.z[-1])).astype(F)

    def rings(self):
        flat = np.stack([np.cos(self.a) * self.oval, np.sin(self.a), 0 * self.a], -1)
        return [self.at + (flat * r[:, None] + [0, 0, z]) @ self.axes.T for z, r in zip(self.z, self.r)]

    def light(self, level):
        rings = self.rings()
        along, wide = metres(rings), float(np.mean([around(r) for r in rings]))
        share = np.append(self.a - self.a[0], 2 * np.pi) / (2 * np.pi)
        if level:
            step = self.thin
            rings, along, share = [rings[i][::step] for i in self.few], along[self.few], np.append(share[:-1][::step], 1.)
        ends = [rings_of(rings, along, wide, 0, None, share)]
        for ring, r, flip in ((rings[0], self.r[0], True), (rings[-1], self.r[-1], False)):
            if r.mean() > .15:
                ends.append(self._lid(ring, flip))
        return together(ends)

    def _lid(self, ring, flip):
        n, flat = len(ring), (ring - self.at) @ self.axes
        i = np.arange(1, n - 1)
        tri = np.stack([0 * i, i, i + 1], 1)
        tri = tri[:, ::-1] if flip else tri
        return Light(ring.astype(F), tri, flat[tri][:, :, :2].astype(F), np.zeros(len(tri), int))


def frozen(shards, lo, hi, voxel, seed, reach, k=.05, snow=.6, clear=.5, veins=1., shine=None, thin=None, shade=2., floor=-1e3, ground=False, chip=1., near=None, far=None):
    """Shards melted into one block with all its layers. snow: how much of it lies on top, 0 to 1. clear: how dark and blue the heart is.
    veins: how many white cracks run through it.
    shine(p): light from within, 0 to 1. thin(p): where the ice is so thin that the sea shines through, 0 to 1."""
    def field(p):
        d = shards[0].field(p)
        for s in shards[1:]:
            d = melt(d, s.field(p), k)
        return d
    s = Surface(*carve(field, lo, hi, voxel, slack=2.)).whole(.01)
    # Melted by the sea: shallow round dents, sharp ridges between them. Then small broken faces.
    size = float(np.ptp(s.p, axis=0).max())
    dent = cells(warp(s.p, 1.6, .30, seed) * vec(1, 1, .7), min(size * .20, 1.1), seed + 1)[0]
    big, _ = facets(s.p, size * .13, seed + 2, 1.4, .06)
    s.push(chip * (.065 * (smooth(0, .75, dent) - .5) + .060 * big))
    small, _ = facets(s.p, .34, seed + 3, 1.5, .08)
    s.push(chip * .012 * small)
    n, up = s.n, s.blur(s.n[:, 2], 6)
    near_, wide = s.hollow(9) / .012, s.hollow(26) / .05
    # Each face catches another part of the sky, and the heart of the block is dark and clear.
    face = n @ (vec(.45, -.60, .66) / 1.0)
    broad = fbm(s.p, size * .30, 3, seed + 10)
    band = noise(np.stack([s.p[:, 0] * .15, s.p[:, 1] * .15, s.p[:, 2] + .35 * noise(s.p, size * .4, seed + 11)], 1), .55, seed + 12)
    t = .58 - .36 * clear + .34 * face + .24 * broad + .10 * band - .16 * np.clip(wide, -1, 1) + .10 * (dent - .4)
    color = ramp(np.clip(t, 0, 1), *ICE)
    # Cracks that run through the whole block, white and thin, with a cloud of small breaks beside them.
    q = warp(s.p, 1.6, .30, seed + 20)
    one, two, name = cells(q * vec(1, 1, .7), min(size * .32, 2.4), seed + 21)
    line = 1 - smooth(.006, .030, two - one)
    cloud = (1 - smooth(.0, .22, two - one)) * smooth(-.1, .5, fbm(s.p, .4, 3, seed + 22))
    white = np.clip(veins * (.85 * line + .50 * cloud), 0, 1) * smooth(-.05, .30, noise(s.p, size * .25, seed + 23))
    color = lay(color, 0xeefcff, white)
    # Air from old snow: strings of tiny bubbles.
    dots, _, tone = cells(s.p * vec(1.5, 1.5, .8), .13, seed + 24)
    air = (1 - smooth(.16, .30, dots)) * smooth(.12, .42, noise(s.p, .9, seed + 25)) * (tone > .45)
    color = lay(color, 0xd9f8ff, air * .7)
    # Thin edges are frosted.
    rim = smooth(.25, 1.1, -near_ + .35 * noise(s.p, .5, seed + 26))
    color = lay(color, 0xffffff, rim * .85)
    glow = np.clip(.05 + .16 * smooth(.62, .25, t) + .36 * white + .26 * air + .16 * rim, 0, 1)
    if thin is not None:
        m = thin(s.p) * (.75 + .25 * smooth(-.4, .4, broad))
        color = mix(color, ramp(np.clip(.35 + .5 * m + .2 * face, 0, 1), (0, 0x1f9be0), (.6, 0x6fe0ff), (1, 0xe4feff)), (m * .8)[:, None])
        glow = np.maximum(glow, .75 * m)
    if shine is not None:
        glow = np.maximum(glow, np.clip(shine(s.p), 0, 1) * (.8 + .2 * smooth(-.3, .3, broad)))
    if snow > 0:
        cover = up * .95 + .22 * fbm(s.p, .8, 3, seed + 30) + .5 * (snow - .5)
        m = edge(cover, .55, .05)
        soft = fbm(s.p, .5, 3, seed + 31)
        color = mix(color, ramp(np.clip(.72 + .3 * soft, 0, 1), (0, 0xb9dcf2), (.6, 0xf2fbff), (1, 0xffffff)), m[:, None])
        glow = glow * (1 - m) + .05 * m
        s.push(m * (.05 + .035 * soft))
    light = near or together([x.light(0) for x in shards]), far or together([x.light(1) for x in shards])
    return Sculpt(s, color, glow, crisp="all", reach=reach, shade=shade, tint=0x2a62b0, floor=floor, ground=ground, near=light[0], far=light[1])
