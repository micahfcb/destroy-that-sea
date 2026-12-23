"""The boss gate: one half of a great weathered sand castle wall. It runs from the gap at x = 0 to x = 10, 10 m high, 2.6 m deep.
Both long sides are finished, so the other half is the same piece turned around or mirrored."""
import numpy as np

from colonies import crisp
from forge import Sculpt, model
from light import Light, rings_of
from mesh import Surface
from paint import edge, lay, mix, ramp
from sdf import F, carve, cells, fbm, melt, noise, smooth, vec

#: The broken top edge: (x, height). A turret stands at the gap.
TOP = np.array([(0, 9.95), (.62, 9.95), (.70, 9.25), (1.22, 9.22), (1.30, 9.98), (2.02, 9.92), (2.12, 8.95), (3.05, 8.90), (3.13, 9.62), (3.95, 9.52), (4.05, 8.86), (4.85, 8.80), (4.95, 9.50), (5.55, 9.18), (6.25, 8.55), (6.95, 8.78),
                (7.05, 9.55), (7.90, 9.60), (7.98, 8.90), (8.80, 8.94), (8.88, 9.66), (10., 9.58)], F)
COURSE, BLOCK = .80, 1.35
ARCHES = ((3.45, .62), (5.30, .62), (7.15, .62), (9.0, .55))


def half_depth(x, z):
    """Half the thickness: three steps back, thicker at the turret, spread out at the foot."""
    step = 1.16 - .13 * smooth(3.0, 3.12, z) - .13 * smooth(6.2, 6.32, z) + .10 * (smooth(2.72, 2.86, z) - smooth(3.0, 3.12, z)) + .10 * (smooth(5.92, 6.06, z) - smooth(6.2, 6.32, z)) + .10 * smooth(8.30, 8.42, z)
    turret = (1 - smooth(2.02, 2.14, x)) * (.13 + .10 * smooth(3.0, 3.12, z))
    return step + turret


def field(p):
    x, y, z = p.T
    q = p + .09 * np.stack([noise(p, 1.5, 1), noise(p, 1.5, 2), noise(p, 1.5, 3)], 1) * smooth(-.1, .6, x)[:, None]
    top = np.interp(q[:, 0], TOP[:, 0], TOP[:, 1])
    side = np.abs(q[:, 1]) - half_depth(q[:, 0], q[:, 2])
    # Blind arches between the ledges.
    for at, wide in ARCHES:
        dx, dz = q[:, 0] - at, np.maximum(q[:, 2] - 5.0, 0)
        hole = np.maximum(np.hypot(dx, dz) - wide, 3.45 - q[:, 2])
        side = np.maximum(side, -np.maximum(hole, .72 - np.abs(q[:, 1])) * 1.)
    dx, dz = q[:, 0] - 1.02, np.maximum(q[:, 2] - 7.4, 0)
    side = np.maximum(side, -np.maximum(np.maximum(np.hypot(dx, dz) - .26, 6.8 - q[:, 2]), .85 - np.abs(q[:, 1])))
    d = np.maximum(np.maximum(side, (q[:, 2] - top) * .55), np.maximum(-x + .06 * noise(p, .8, 7), x - 10.))
    # Sand that has run down lies at the foot.
    heap = 1.0 * (.55 + .75 * noise(p * vec(1, .4, 0), 1.7, 5)) * smooth(-.3, .8, x)
    foot = (np.abs(y) - 1.18 - np.maximum(heap - z, -.3) * .62) * .8
    foot = np.maximum(np.maximum(foot, z - heap), np.maximum(-x + .05, x - 10.05))
    d = melt(d, foot, .35)
    # Wet sand has run down from the ledges and dried in drops. Lumps have broken out.
    drip = noise(p * vec(1, 1, .10), .34, 21)
    d = d - .10 * smooth(.05, .55, drip) * np.maximum(smooth(2.0, 2.75, z) * (1 - smooth(2.95, 3.1, z)), np.maximum(smooth(5.1, 5.95, z) * (1 - smooth(6.15, 6.3, z)), smooth(7.5, 8.35, z) * (1 - smooth(8.6, 9.2, z)))) * smooth(-.05, .3, x)
    bite = noise(p, 1.15, 12) - .52 + .25 * smooth(8.6, 9.8, z)
    return (d + .22 * np.maximum(bite, 0) + .03 * fbm(p, .8, 3, 4)).astype(F)


def light(level):
    # Columns stand at the corners of the top edge, so its teeth stay sharp.
    xs = TOP[:, 0] if level == 0 else TOP[[0, 1, 2, 5, 6, 9, 10, 13, 14, 17, 18, 21], 0]
    rows = [-.35, .45, 1.3, 2.75, 2.98, 3.14, 4.4, 5.95, 6.18, 6.34, 8.2] if level == 0 else [-.35, .9, 3.05, 6.25, 8.2]
    n = len(xs)
    top = np.interp(xs, TOP[:, 0], TOP[:, 1])

    def ring(z, y=1.):
        """Along the front (-y) from the gap, back along the rear."""
        high = np.minimum(np.full(n, z), top) if np.isscalar(z) else z
        deep = half_depth(xs, high) + np.clip(.62 * (.55 - high), 0, .5)
        return np.concatenate([np.stack([xs, -deep * y, high], 1), np.stack([xs[::-1], deep[::-1] * y, high[::-1]], 1)])
    rings = [ring(z) for z in rows] + [ring(top - .02), ring(top, .0)]
    walk = np.concatenate([xs, 12.4 + xs, [24.8]])
    out = rings_of(rings, [z + .35 for z in rows] + [10.2, 11.1], 24.8, 0, None, walk / walk[-1])
    a, b, c = (out.p[out.tri[:, i]] for i in range(3))
    keep = np.linalg.norm(np.cross(b - a, c - a), axis=1) > 1e-6
    return Light(out.p, out.tri[keep], out.uv[keep], out.chart[keep], 1)


def scallop(u, v, r):
    """A shell seen from its front, in its own plane: height 0 to 1, and how far to its rim."""
    a, d = np.arctan2(u, v + r * .72), np.hypot(u, v + r * .72)
    rim = 1.55 * r * (1 - .16 * a * a) * (1 + .03 * np.cos(a * 11))
    t = d / rim
    return np.where((t < 1) & (np.abs(a) < 1.15), smooth(1., .82, t) * smooth(1.15, .95, np.abs(a)) * (.50 + .42 * t + .30 * np.cos(a * 11) * smooth(.1, .5, t)), 0), t


@model("gate", near=0, far=0, pixels=640, look="gate", group="deep")
def gate():
    s = Surface(*carve(field, (-.5, -2.4, -.45), (10.5, 2.4, 10.4), .034, 1.9)).whole()
    x, y, z = s.p.T
    flat = smooth(.45, .8, np.abs(s.n[:, 1]))
    gap = smooth(.5, .8, -s.n[:, 0]) * (x < .4)
    # Carved courses. Each block sits a little deeper or prouder than the next.
    n = np.floor(z / COURSE)
    along = np.where(gap > .5, y, x) + (n % 2) * BLOCK * .5 + .22 * np.sin(n * 7.1)
    m = np.floor(along / BLOCK)
    name = np.sin(n * 12.99 + m * 78.23 + (y > 0) * 3.1) * 43758.5453 % 1
    seam = np.minimum(np.abs((z / COURSE + .5) % 1 - .5) * COURSE, np.abs((along / BLOCK + .5) % 1 - .5) * BLOCK) + .022 * noise(s.p, .35, 9)
    wall = np.maximum(flat, gap) * smooth(.7, 1.3, z) * smooth(-.35, .1, .62 - np.abs(noise(s.p, 2.4, 14)) + .3)
    groove = 1 - smooth(.015, .085, seam)
    height = wall * (-.070 * groove + .075 * (name - .5))
    # The marks of wind: fine lines along the wall. Grains and small holes everywhere.
    comb = np.sin(z * 34 + 2.5 * noise(s.p, .9, 5))
    grain = fbm(s.p, .16, 3, 6)
    pit = 1 - smooth(.10, .34, cells(s.p, .21, 8)[0])
    height += .006 * comb * smooth(-.2, .3, noise(s.p, 1.4, 15)) + .016 * grain - .020 * pit * smooth(0, .3, noise(s.p, .8, 16))
    s.push(height)
    # Shells and small stones, pressed in while the sand was wet.
    up = s.n[:, 2]
    band = noise(np.stack([x * .1, y * .1, z + .1 * grain], 1), .5, 7)
    hollow = np.clip(s.hollow(20) / .05, -.7, 1)
    c = ramp(np.clip(.50 + .24 * np.clip(up, -.6, 1) + .13 * band + .10 * (name - .5) * wall + .10 * grain - .26 * hollow - .12 * groove * wall, 0, 1),
             (0, 0xa0533f), (.25, 0xd98c50), (.5, 0xf6bd6c), (.75, 0xffd98c), (1, 0xffefc2))
    # Damp and darker near the ground.
    c = lay(c, 0xb56a48, .6 * smooth(1.7, .1, z + .5 * noise(s.p, 1.2, 17)) * (up < .75))
    # The light mesh is flat where the arches are, so their depth is painted: dark under the vault, lighter toward the sill.
    deep = np.clip((half_depth(x, z) - np.abs(y) - .12) / .22, 0, 1) * (z > 3.2) * (z < 8.) * (x > .3) * (x < 9.8)
    c = lay(c, 0x8a4a44, deep * (.42 + .38 * smooth(4.0, 5.6, z)))
    lift, r = np.zeros(len(x), F), np.random.default_rng(12)
    tones = [(0xffe9da, 0xff7a70), (0xffeccf, 0xff9a3c), (0xf3e2ff, 0xa06ae0), (0xeafff8, 0x3fbdb4)]
    # A frieze of shells between the arches and one large shell on the turret, on both sides. The rest lies as it fell.
    FRIEZE = [(1.02, 4.45, .52)] + [(a, 4.75, .30) for a in (2.55, 4.37, 6.22, 8.07)] + [(a, 7.35, .24) for a in (3.45, 5.30, 7.15, 9.0)]
    for i in range(2 * len(FRIEZE) + 36):
        big = i < 2 * len(FRIEZE)
        face = (-1, 1)[i % 2]
        ox, oz, size = FRIEZE[i // 2] if big else (r.uniform(.4, 9.7), r.uniform(.5, 8.6), r.uniform(.09, .17))
        turn = r.uniform(-.08, .08) if big else r.uniform(-1.5, 1.5)
        near = (np.sign(y) == face) & (np.abs(x - ox) < 2 * size) & (np.abs(z - oz) < 2 * size) & (np.abs(y) > .6)
        u, v = x[near] - ox, z[near] - oz
        u, v = u * np.cos(turn) - v * np.sin(turn), u * np.sin(turn) + v * np.cos(turn)
        if big or i % 3 == 0:
            h, t = scallop(u, v, size)
            pale, deep = tones[i // 2 % 4]
            tone = ramp(np.clip(.45 + .4 * np.sin(t * 12) + .45 * (h - .7), 0, 1), (0, deep), (1, pale))
        else:
            t = np.hypot(u, v * 1.3) / size
            h = np.sqrt(np.clip(1 - t * t, 0, 1))
            tone = ramp(np.clip(.4 + .5 * h, 0, 1), (0, 0x6a5f86), (1, (0xc9b6c4, 0xf0d2b8, 0xa8bcc4)[i % 3]))
        cover = edge(h, .06, .04)
        c[near] = mix(c[near], tone * (.72 + .28 * h)[:, None], cover[:, None])
        lift[near] = np.maximum(lift[near], h * size * .30)
    s.push(lift)
    return Sculpt(s, crisp(s, c, .22), np.zeros(len(x), F), reach=.50, shade=1.8, tint=0x9a6f9a, near=light(0), far=light(1))
