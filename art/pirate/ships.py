"""The graveyard of ships: the stern of a galleon whose windows still burn, a bow with a golden sea horse, bare ribs, a mast,
and what fell out of them. Each piece stands on the ground at z = 0 with its middle at 0. The front looks to -y."""
import numpy as np

import trim
from kit import Kit, curve, tall, turned, unit

BOARD = .375
DARK, RED, TEAL, CREAM, MOSS = (.62, .50, .58), (.82, .16, .12), (.10, .46, .48), (1., .88, .66), (.50, .86, .72)
MODELS = {}


def model(name):
    def add(make):
        MODELS[name] = make
        return make
    return add


def tint(k, z, n, low=1.6, wild=.10):
    """Wood at the ground is dark and green, higher up it is bleached. Boards differ a little."""
    t = np.clip(np.asarray(z, float) / low, 0, 1)[..., None]
    base = np.array([.46, .58, .56]) * (1 - t) + np.array([1., .94, .88]) * t
    return base * (1 + k.r.uniform(-wild, wild, n)[..., None])


# ---------- a hull ----------

class Hull:
    """Half a ship. at(s, t, side): s metres along it, t from the keel 0 to the rail 1."""

    def __init__(self, breadth, keel, rail, fine, lean=.22):
        self.breadth, self.keel, self.rail, self.fine, self.lean = breadth, keel, rail, fine, lean

    def at(self, s, t, side, out=0.):
        s, t = np.broadcast_arrays(np.asarray(s, float), np.asarray(t, float))
        full = np.clip(1 - np.clip(1 - t / .5, 0, 1) ** self.fine(s), 0, 1) ** .6
        half = self.breadth(s) * full * (1 - self.lean * np.clip((t - .5) / .5, 0, 1) ** 1.6) + .06
        z = self.keel(s) + (self.rail(s) - self.keel(s)) * t
        return np.stack([side * (half + out), s, z], -1)

    def skin(self, k, side, ends, columns, skip=(), paint=None):
        """Boards from the keel to the rail. ends: for each board where it starts and where it broke off."""
        n = len(ends)
        for i, (a, b) in enumerate(ends):
            if i in skip or b - a < .3:
                continue
            step = k.pick(1, 4)
            if k.level and i % step:
                continue
            up = min(i + step, n)
            q = np.linspace(0, 1, max(2, int(round((b - a) / columns)) + 1))
            s = a + (b - a) * q
            p = np.stack([self.at(s, np.full_like(s, j / n), side) for j in (i, up)])
            c = tint(k, p[..., 2], 1)
            if paint and paint(i / n) is not None:
                c = np.broadcast_to(np.array(paint(i / n)), c.shape) * (1 + k.r.uniform(-.06, .06))
                k.grid(p, "paint", s[None] + k.r.uniform(0, 6), np.array([[0], [1]]), c, flip=side > 0)
                continue
            lane = (i % 4) / 4 if step == 1 else 0
            k.grid(p, "planks", s[None] + (k.r.uniform(0, 6) if step == 1 else 0), np.array([[lane + .004], [lane + step / 4 - .004]]), c, flip=side > 0)

    def inside(self, k, side, a, b, t0=0., t1=1.):
        s, t = np.linspace(a, b, k.pick(6, 3)), np.linspace(t0, t1, k.pick(6, 4))
        p = np.stack([self.at(s, np.full_like(s, x), side, -.14) for x in t])
        k.grid(p, "planks", s[None], np.linspace(0, 3.999, len(t))[:, None] % 1.0001, (.42, .32, .40), flip=side < 0)

    def rail_of(self, k, side, a, b, t, r=.12, row="beam", color=(.9, .75, .66), out=.03, sides=6, steps=8):
        s = np.linspace(a, b, k.pick(steps, 3))
        k.pole(self.at(s, np.full_like(s, t), side, out), r, row, k.pick(sides, 4), color)


def strip(k, hull, side, a, b, t, high, row, color=(1., 1., 1.), out=.05, steps=7):
    """A carved band on the hull."""
    s = np.linspace(a, b, k.pick(steps, 3))
    q = high / (hull.rail(s) - hull.keel(s))
    p = np.stack([hull.at(s, t - q / 2, side, out), hull.at(s, t + q / 2, side, out)])
    k.grid(p, row, s[None], np.array([[0], [1]]), color, flip=side > 0)


def windows(k, hull, side, places, t, w, h, cell, color=(1., 1., 1.)):
    for s in places:
        a, b, c = hull.at(s - .1, t, side, .06), hull.at(s + .1, t, side, .06), hull.at(s, t + .06, side, .06)
        k.card((a + b) / 2, (b - a) * side, c - (a + b) / 2, w, h, cell, color)


def lumps(k, places):
    """Shells and sponges that have grown on the wood."""
    for i, (x, y, z, r) in enumerate(places):
        if k.level and i % 2:
            continue
        k.ball((x, y, z), (r, r * .9, r * .62), "growth", k.pick(4, 3), k.pick(8, 5), (.95, .9, 1.))


# ---------- the stern ----------

@model("galleon")
def galleon(k):
    """The stern half of a galleon, 6.4 m wide, 11 m high, 11 m long. It sits on its keel in the sand, a little nose down."""
    hull = Hull(lambda s: 2.55 + .55 * np.clip(s / 6, 0, 1) - .25 * np.clip((s - 7) / 5, 0, 1), lambda s: -.75 + .05 * s, lambda s: 8.5 + .035 * np.clip(6 - s, 0, 6) ** 1.5,
                lambda s: 1.25 + 1.6 * np.clip(s / 6, 0, 1), .26)
    # The stern has two decks more than the middle. Each deck: where it ends and how high its rail is.
    decks = ((3.4, 1.), (6.2, .80), (8.6, .64))
    with k.at(y=-4.2):
        n = 24
        broken = 8.6 + np.sin(np.arange(n) * 1.9) + k.r.uniform(-.8, .8, n) - 2.2 * np.clip(np.arange(n) / 15 - .4, 0, 1)
        ends = [min(b, next(end for end, top in reversed(decks) if (i + .5) / n < top)) for i, b in enumerate(broken)]
        red = lambda t: RED if .70 < t < .78 else TEAL if .855 < t < .90 else None
        for side in (-1, 1):
            hull.skin(k, side, [(0, b) for b in ends], 1.35, skip=(6, 7) if side < 0 else (10,), paint=red)
            hull.inside(k, side, .1, 7.2, 0, .62)
            hull.inside(k, side, .1, 3.3, .62, .98)
            for (start, _), (end, top) in zip(((-.05, 0), *decks), decks):
                hull.rail_of(k, side, start, end, top, .13, color=(1., .8, .62))
            for t in (.38, .52):
                hull.rail_of(k, side, 0, 8.4 - 2 * t, t, .15)
            strip(k, hull, side, 0, 6.2, .665, .36, "gold")
            strip(k, hull, side, 0, 3.4, .82, .32, "gold")
            strip(k, hull, side, 0, 3.4, .965, .30, "gold")
            windows(k, hull, side, (.9, 2.1), .735, .95, 1.05, trim.LIT)
            windows(k, hull, side, (1.0, 2.3), .895, .72, .80, trim.ROUND)
            windows(k, hull, side, (1.5, 3.4, 5.3, 7.0), .45, .85, .85, trim.LID)
            # Ribs that the broken end has laid bare.
            for s in k.pick((7.4, 8.3, 9.2, 10.1), (7.6, 9.4)):
                top = .74 - .10 * (s - 7) + .06 * np.sin(s * 3 + side)
                t = np.linspace(.02, top, k.pick(8, 4))
                k.pole(hull.at(np.full_like(t, s), t, side, -.18), np.linspace(.17, .10, len(t)), "beam", k.pick(6, 4), (.9, .78, .72))
        # The back: it leans out over the water.
        wide = lambda z: hull.at(0., np.clip((z + .75) / 9.8, 0, 1), 1)[..., 0] + .10
        lean = lambda z: -.28 * np.clip(z - 2.6, 0, 9)
        face = lambda q, z: np.stack([q * wide(z), lean(z) - .32 * (1 - q * q) - .02, np.broadcast_to(z, np.shape(q))], -1)
        q = np.linspace(-1, 1, k.pick(9, 5))

        def band(z0, z1, row, color, out=0., v=(0., 1.), grow=1.):
            a, b = face(q * grow, np.full_like(q, z0)), face(q * grow, np.full_like(q, z1))
            a[:, 1] -= out
            b[:, 1] -= out
            k.grid(np.stack([a, b]), row, (q * wide(z0))[None], np.array([[v[0]], [v[1]]]), color)
        for z0, z1, c in ((-.7, .8, .5), (.8, 2.3, .8), (2.3, 3.6, .95)):
            band(z0, z1, "planks", tint(k, np.array([[z0] * len(q), [z1] * len(q)]), 1) * c)
        band(3.6, 5.3, "planks", (.72, .55, .5))
        band(5.3, 5.75, "paint", RED)
        band(5.75, 7.35, "planks", (.72, .55, .5))
        band(7.35, 7.8, "paint", TEAL)
        for z, h in ((3.42, .40), (5.32, .30), (5.72, .22), (7.32, .30)):
            band(z, z + h, "gold", (1., 1., 1.), .10, grow=1.03)
        for z, h, places, cell, w in ((4.55, 1.42, (-.76, -.38, 0, .38, .76), trim.ARCH, 1.08), (6.56, 1.18, (-.72, -.36, 0, .36, .72), trim.LIT, .98)):
            for i, x in enumerate(places):
                x = np.array(x)
                a, b, c = face(x - .02, z), face(x + .02, z), face(x, z + .1)
                broken = (z > 6 and i == 1)
                k.card(face(x, z) - np.array([0, .10, 0]), b - a, c - face(x, z), w, h, trim.DARK if broken else cell)
                if i < len(places) - 1 and not k.level:
                    m = x + .19
                    k.pole(np.stack([face(m, z - h * .55), face(m, z + h * .55)]) - np.array([0, .12, 0]), .085, "gold", 6, (1., .9, .8))
        # The crown of the back: an arch with a carved shell, and the great lantern on it.
        top = np.stack([face(q, 7.8 + 0 * q), face(q, 7.8 + 1.5 * np.sqrt(np.clip(1 - (q * .92) ** 2, 0, 1)))])
        k.grid(top, "planks", (q * 2.4)[None], np.array([[0], [.99]]), (.9, .3, .26))
        arch = top[1] - np.array([0, .08, 0])
        k.pole(arch, .19, "gold", k.pick(8, 4))
        k.card(face(0., 8.42) - np.array([0, .10, 0]), (1, 0, 0), (0, -.28, 1), 1.25, 1.25, trim.SKULL, (1., .9, .9), inside=.03)
        # A gallery along the windows.
        z = 3.62
        out = face(q * 1.04, np.full_like(q, z)) - np.array([0, .62, 0])
        k.grid(np.stack([out, face(q * 1.0, np.full_like(q, z))]), "planks", (q * 2.6)[None], np.array([[0], [.4]]), (.9, .8, .7))
        k.grid(np.stack([face(q, np.full_like(q, z - .5)), out]), "gold", (q * 2.6)[None], np.array([[0], [1]]), (.8, .75, .8))
        k.pole(out + np.array([0, .04, .62]), .07, "gold", k.pick(6, 4))
        for x in np.linspace(-1, 1, k.pick(11, 0)):
            a = face(np.array(x * 1.04), z) - np.array([0, .58, 0])
            k.pole([a, a + [0, 0, .62]], .045, "gold", 4, ends=(False, False))
        for x, size, high in ((0, 1.65, 10.95), (-.78, 1.05, 9.75), (.78, 1.05, 9.75)):
            foot = face(np.array(x), 8.6 if x else 9.2)
            k.pole([foot + [0, .2, 0], foot + [0, -.1, .4], [foot[0], foot[1] - .1, high]], .05, "iron", 4, ends=(False, False))
            with k.at(foot[0], foot[1] - .1, high):
                k.lamp(size)
        # Rudder and the keel behind it.
        k.box((0, -.55, 1.0), (.13, .50, 1.9), "beam", (.62, .6, .62))
        for zz in (.2, 1.5, 2.5):
            k.box((0, -.55, zz), (.16, .52, .09), "iron", (.9, .9, .9))
        # Decks, seen from above and through the broken end.
        for s0, s1, t, c in ((0, 3.5, .93, .95), (3.3, 6.3, .74, .9), (2, 8.2, .58, .7)):
            s = np.linspace(s0, s1, k.pick(4, 2))
            a, b = hull.at(s, np.full_like(s, t), -1, -.12), hull.at(s, np.full_like(s, t), 1, -.12)
            net = np.stack([a + (b - a) * x for x in np.linspace(0, 1, k.pick(5, 2))])
            k.grid(net, "planks", s[None], (np.linspace(0, 1, len(net)))[:, None], (c, c * .86, c * .76), flip=True)
        for s0, t in ((3.45, .93), (6.25, .74)):
            a, b = hull.at(s0, t, -1, -.1), hull.at(s0, t, 1, -.1)
            k.grid(np.stack([np.stack([b - [0, 0, 1.75], a - [0, 0, 1.75]]), np.stack([b, a])]), "planks", np.array([[0, 5]]), np.array([[0], [.99]]), (.8, .64, .58))
        k.pole(curve([(.2, 6.9, 1.6), (.25, 7.0, 5.0), (.5, 7.2, 8.2)], k.pick(5, 3)), np.linspace(.36, .26, k.pick(5, 3)), "beam", k.pick(8, 5), (1., .86, .74))
        for z in (4.6, 6.6):
            k.pole([(.24, 6.98, z), (.25, 7.0, z + .3)], .38, "iron", k.pick(8, 5), ends=(False, False))
        # A gun that slid to the broken side.
        with k.at(-1.1, 7.6, 4.05, yaw=2.4, pitch=.1):
            gun(k)
        for x, y, z in ((2.3, 4.2, .3), (-2.5, 6.0, .2), (2.2, 8.4, .1)):
            lumps(k, [(x + k.r.uniform(-.5, .5), y + k.r.uniform(-.8, .8), z + k.r.uniform(0, 1.2), k.r.uniform(.25, .5)) for _ in range(5)])


def gun(k, wheels=True):
    """A cannon on its carriage. The mouth looks to -y."""
    k_ = k.pick(10, 6)
    line = np.array([(0, y, .62) for y in (-1.25, -1.18, -1.08, -1.0, -.2, .35, .75, .92, .98)])
    k.pole(line, [.20, .245, .235, .185, .22, .26, .29, .24, .08], "iron", k_, (.75, .82, .85), ends=(False, True))
    k.pole([(0, -1.27, .62), (0, -.95, .62)], [.13, .12], "iron", k_, (.05, .04, .08), ends=(True, False))
    for y in (-.95, -.15, .40):
        k.pole([(0, y - .05, .62), (0, y + .05, .62)], [.27 + .06 * (y > 0)] * 2, "gold", k_, ends=(False, False))
    for x in (-.32, .32):
        k.box((x, .35, .40), (.08, .85, .22), "beam", (.9, .55, .45))
        if wheels and not k.level:
            for y in (-.25, .9):
                with k.at(x * 1.45, y, .2, roll=np.pi / 2):
                    k.lathe([(0, -.07), (.2, -.07), (.2, .07), (0, .07)], "beam", 8, (.8, .6, .5))


# ---------- the bow ----------

@model("bow")
def bow(k):
    """The bow of a ship with a golden sea horse, 5 m wide, 10 m long with its spar, 9 m high. The nose looks to the front."""
    L = 8.0
    stem = lambda s: np.clip((L - s) / L, 0, 1)
    # s runs from the nose (0) to the broken end.
    hull = Hull(lambda s: 2.5 * np.clip(s / 5.6, 0, 1) ** .62, lambda s: -.7 + 2.9 * np.clip(1 - s / 3.2, 0, 1) ** 2, lambda s: 5.3 + 1.25 * np.clip(1 - s / 7, 0, 1) ** 1.6, lambda s: 1.5 + 1.1 * np.clip(s / 5, 0, 1), .06)
    with k.at(y=-3.6):
        n = 17
        breaks = 7.2 + k.r.uniform(-1.3, 1.1, n) - 1.4 * np.clip(np.arange(n) / n - .5, 0, 1)
        for side in (-1, 1):
            hull.skin(k, side, [(.05, b) for b in breaks], 1.05, skip=(5,) if side > 0 else (8, 9), paint=lambda t: CREAM if .70 < t < .80 else None)
            hull.inside(k, side, .4, 6.0)
            for t in (.48, .66, 1.):
                hull.rail_of(k, side, .05, 6.6, t, .13, color=(1., .8, .66))
            strip(k, hull, side, .3, 6.2, .84, .34, "gold")
            strip(k, hull, side, .3, 6.2, .945, .26, "gold")
            windows(k, hull, side, (2.3, 3.8, 5.3), .57, .82, .82, trim.LID)
            windows(k, hull, side, (1.35,), .75, .72, .72, trim.ROUND, (1., 1., 1.))
            for s in k.pick((6.4, 7.2, 8.0, 8.8), (6.6, 8.2)):
                t = np.linspace(.02, 1.02 - .17 * (s - 6.2), k.pick(7, 4))
                k.pole(hull.at(np.full_like(t, s), t, side, -.16), np.linspace(.16, .10, len(t)), "beam", k.pick(6, 4), (.9, .78, .72))
        # The stem: one curved beam from the keel to the spar.
        z = np.linspace(-.5, 6.4, k.pick(9, 5))
        front = np.interp(z, [-.7, .2, 1.2, 2.2, 6.6], [3.0, 1.1, .35, .02, -.55])
        k.pole(np.stack([0 * z, front - .06, z], 1), .22, "beam", k.pick(6, 4), (.8, .66, .6))
        for zz in k.pick((1.4, 3.0, 4.6), ()):
            y = np.interp(zz, z, front)
            k.box((0, y + .1, zz), (.27, .36, .09), "iron")
        spar = curve([(0, 1.6, 6.0), (0, -1.6, 7.3), (0, -4.6, 8.6)], k.pick(5, 3))
        k.pole(spar, np.linspace(.27, .13, len(spar)), "beam", k.pick(8, 5), (1., .86, .74))
        for i in k.pick((1, 2, 3), ()):
            k.pole([spar[i], spar[i] + unit(spar[i + 1] - spar[i]) * .22], .29 - .035 * i, "rope", 8, ends=(False, False))
        for side in (-1, 1):
            if not k.level:
                k.pole(curve([(side * .15, -3.4, 8.0), (side * .7, -.6, 6.35), (side * 1.55, 2.4, 6.4)], 5), .04, "rope", 4, ends=(False, False))
        horse(k)
        s = np.linspace(.9, 6.4, k.pick(4, 2))
        a, b = hull.at(s, np.full_like(s, .86), -1, -.1), hull.at(s, np.full_like(s, .86), 1, -.1)
        k.grid(np.stack([a, (a + b) / 2, b]), "planks", s[None], np.array([[0], [.5], [1]]), (.92, .8, .7), flip=True)
        k.pole(curve([(0, 5.2, 1.5), (.1, 5.3, 6.5), (-.2, 5.8, 9.2)], k.pick(4, 2)), np.linspace(.32, .22, k.pick(4, 2)), "beam", k.pick(8, 5), (1., .86, .74))
        lumps(k, [(1.6 * (-1) ** i + k.r.uniform(-.4, .4), k.r.uniform(1.6, 7), k.r.uniform(.1, 1.3), k.r.uniform(.25, .5)) for i in range(10)])


def horse(k):
    """The figure below the spar: a sea horse with a proud neck, a crest and a rolled tail."""
    body = curve([(0, -.55, 3.1), (0, -.95, 3.45), (0, -1.15, 3.05), (0, -.80, 2.72), (0, -.42, 3.05), (0, -.38, 3.75), (0, -.95, 4.55), (0, -1.42, 5.35), (0, -1.22, 6.15), (0, -1.38, 6.62), (0, -1.75, 6.55)], k.pick(26, 12))
    r = np.interp(np.linspace(0, 10, len(body)), range(11), [.05, .10, .14, .18, .22, .30, .46, .50, .32, .33, .25])
    k.pole(body, r, "gold", k.pick(10, 6), (1., .95, .85), around=2)
    k.pole(curve([(0, -1.6, 6.55), (0, -2.0, 6.35), (0, -2.38, 6.12), (0, -2.46, 6.10)], k.pick(5, 3)), k.pick([.22, .14, .12, .16, .10], [.22, .12, .14]), "gold", k.pick(8, 5), (1., .95, .85))
    # Eyes of red glass, a crest, and a fin like a wing on each side.
    for side in (-1, 1):
        k.ball((side * .24, -1.62, 6.70), .10, "coins", 3, 6, (1., .1, .1), v=(.3, .4, .5, .6))
        fan = [np.array([side * .42, -1.05, 5.05])] * 5
        tip = [np.array([side * (.9 + .25 * np.sin(a)), -1.05 + 1.05 * np.cos(a) + .3, 5.05 + 1.0 * np.sin(a)]) for a in np.linspace(-.7, 1.4, 5)]
        k.grid(np.stack([fan, tip]), "gold", np.linspace(.18, .57, 5)[None], np.array([[.25], [.78]]), (1., .9, .75), flip=side < 0)
        k.grid(np.stack([fan, tip]), "gold", np.linspace(.18, .57, 5)[None], np.array([[.25], [.78]]), (.8, .7, .6), flip=side > 0)
    for i in range(k.pick(6, 3)):
        j = int(len(body) * (.60 + .055 * i * k.pick(1, 2)))
        way = unit(body[min(j + 1, len(body) - 1)] - body[j - 1])
        out = np.array([0, way[2], -way[1]])
        k.pole([body[j] + out * r[j] * .7, body[j] + out * (r[j] + .34) + way * .10], [.12, .02], "gold", 5, (1., .8, .5), ends=(False, False))


# ---------- ribs ----------

@model("ribs")
def ribs(k):
    """What the sea left of the largest ship: a keel 15 m long with its ribs, 7.5 m high in the middle."""
    hull = Hull(lambda s: 3.6 * np.clip(1 - (np.abs(s) / 8.6) ** 2.4, 0, 1) ** .5, lambda s: -.1 + .9 * (np.abs(s) / 7.5) ** 3, lambda s: 6.6 + .9 * (np.abs(s) / 7) ** 2, lambda s: 1.7 + 0 * s, .12)
    s = np.linspace(-7.6, 7.6, k.pick(11, 5))
    k.pole(np.stack([0 * s, s, hull.keel(s)], 1), .30, "beam", k.pick(6, 4), (.62, .60, .62))
    k.pole(np.stack([0 * s[1:-1], s[1:-1], hull.keel(s[1:-1]) + .42], 1), .20, "beam", k.pick(6, 4), (.7, .62, .62))
    # The two ends rise.
    k.pole(curve([(0, -7.4, .7), (0, -8.6, 2.6), (0, -8.9, 5.4), (0, -8.5, 7.2)], k.pick(6, 4)), np.linspace(.32, .20, k.pick(6, 4)), "beam", k.pick(6, 4), (.92, .8, .72))
    count = k.pick(11, 6)
    for i, s in enumerate(np.linspace(-6.4, 6.6, count)):
        for side in (-1, 1):
            whole = .55 + .45 * np.abs(np.sin(i * k.pick(1., 1.9) * 1.7 + side * 1.1))
            t = np.linspace(.0, whole, k.pick(9, 5))
            p = hull.at(np.full_like(t, s), t, side)
            r = np.linspace(.23, .12, len(t))
            c = np.outer(np.linspace(.62, 1.05, len(t)), (1., .88, .80))
            k.pole(p, r, "beam", k.pick(6, 4), c)
            if not k.level:
                way = unit(p[-1] - p[-2])
                k.pole([p[-1], p[-1] + way * .35], [.11, .02], "beam", 5, (1.1, .95, .85), ends=(False, False))
    n = 18
    for side, rows in ((-1, range(1, 9)), (1, range(1, 5))):
        ends = [(-6 + k.r.uniform(-.6, 2.5), k.r.uniform(1.5, 5.6)) if j in rows else (0, 0) for j in range(n)]
        hull.skin(k, side, ends, 1.4, skip=(3, 6))
    s = np.linspace(-6.2, 5.8, k.pick(8, 3))
    for side, t in ((-1, .55), (1, .62)):
        k.pole(hull.at(s, np.full_like(s, t), side, -.1), .13, "beam", k.pick(5, 4), (.95, .8, .7))
    # Beams of a deck that is gone.
    for y in k.pick((-4.2, -1.6, 1.0, 3.6), (-3, 2)):
        a, b = hull.at(y, .5, -1, -.1), hull.at(y, .5, 1, -.1)
        if y == 1.0:
            b = a + (b - a) * .55 - [0, 0, 1.4]
        k.pole([a, (a + b) / 2, b], .15, "beam", k.pick(5, 4), (.95, .82, .74))
    with k.at(.9, -2.4, .05, yaw=.7, roll=.25):
        gun(k)
    with k.at(-1.0, 2.6, .0):
        heap(k, 1.5, .8)
    lumps(k, [((-1) ** i * k.r.uniform(.6, 3.2), k.r.uniform(-6, 6), k.r.uniform(.0, .9), k.r.uniform(.25, .55)) for i in range(12)])


# ---------- masts and what hangs on them ----------

@model("mast")
def mast(k):
    """A mast that still stands, 13 m high, with its top and one yard. The sail is a part of its own, because it moves."""
    line = curve([(0, 0, -.5), (.05, 0, 5), (.2, 0, 10), (.35, 0, 13)], k.pick(8, 4))
    k.pole(line, np.linspace(.42, .20, len(line)), "beam", k.pick(10, 5), np.outer(np.linspace(.6, 1.05, len(line)), (1., .88, .78)))
    for z in k.pick((1.6, 3.4, 5.2, 7.0), (3.4,)):
        k.pole([(.03 * z / 5, 0, z), (.03 * z / 5, 0, z + .28)], .42 - .017 * z + .03, "iron" if z < 4 else "rope", k.pick(10, 5), ends=(False, False))
    # The top: a round basket.
    with k.at(.2, 0, 9.7):
        n = k.pick(12, 6)
        k.lathe([(.35, -.35), (.95, 0), (1.0, .05), (.3, .06)], "planks", n, (.9, .75, .66), v=(0, .45, .5, .95))
        k.lathe([(1.0, .62), (1.07, .66), (1.0, .74), (.93, .68), (1.0, .62)], "beam", n, (1., .84, .7))
        for a in np.linspace(0, 2 * np.pi, k.pick(8, 0), endpoint=False):
            k.pole([(.97 * np.cos(a), .97 * np.sin(a), .03), (1.0 * np.cos(a), 1.0 * np.sin(a), .66)], .05, "beam", 4, (1., .8, .66), ends=(False, False))
        with k.at(-1.1, -.2, .5):
            k.lamp(1.15)
        k.pole([(-.9, -.15, .66), (-1.12, -.2, .55)], .035, "iron", 4)
    yard = curve([(-3.6, -.42, 7.9), (0, -.5, 8.4), (3.5, -.42, 9.1)], k.pick(5, 3))
    k.pole(yard, k.pick([.09, .16, .19, .16, .09], [.09, .18, .09]), "beam", k.pick(7, 4), (1., .86, .74))
    k.pole([(.12, -.55, 8.15), (.18, -.55, 8.75)], .30, "rope", k.pick(8, 4), ends=(False, False))
    for x, y in k.pick(((-1.9, 1.5), (-1.2, 1.9), (1.9, 1.5), (1.2, 1.9)), ((-1.9, 1.5), (1.9, 1.5))):
        k.pole([(x, y, -.2), (.2 + x * .16, y * .16, 9.4)], .035, "rope", 3, ends=(False, False))
    if not k.level:
        for z in np.arange(1.2, 8.4, 1.0):
            q = 1 - z / 9.6 * .86
            for s in (-1, 1):
                k.pole([(s * 1.9 * q + .02 * z, 1.5 * q, z), (s * 1.2 * q + .02 * z, 1.9 * q, z)], .025, "rope", 3, ends=(False, False))
    # The broken tip.
    for a, h in ((0, .7), (2.1, .45), (4.2, .9)):
        k.pole([(.35 + .09 * np.cos(a), .09 * np.sin(a), 12.8), (.35 + .13 * np.cos(a), .13 * np.sin(a), 13.1 + h)], [.10, .015], "beam", 4, (1.15, 1., .9), ends=(False, False))
    lumps(k, [(.35 * np.cos(a), .35 * np.sin(a), z, .26) for a, z in ((0, .3), (2, .8), (4, 1.6), (1, 2.3))])


@model("sail")
def sail(k):
    """The torn sail of the mast, and the ends of its ropes. Seen from both sides."""
    columns, rows = k.pick(13, 6), k.pick(7, 4)
    x = np.linspace(-3.2, 3.1, columns)
    top = np.interp(x, [-3.6, 0, 3.5], [7.9, 8.4, 9.1]) - .12
    long = 3.4 + .9 * np.sin(x * 1.1 + .8) + (.75 * np.sin(x * 5.1) if not k.level else 0) - 1.1 * np.clip(x - 1.4, 0, 2)
    v = np.linspace(0, 1, rows)[:, None]
    z = top - long * v
    y = -.62 - .95 * np.sin(v * 2.6) * (1 - (x / 4.2) ** 2) - .12 * np.sin(x * 4) * v
    pull = 1 - .10 * np.sin(v * np.pi)
    p = np.stack([x * pull, np.broadcast_to(y, z.shape), z], -1)
    c = np.broadcast_to(np.array(CREAM), p.shape) * (1.02 - .30 * v[..., None])
    k.grid(p, "sail", (x * 1.6)[None], 1 - v, c, flip=True)
    for a, long in ((-3.3, 2.6), (3.2, 3.2), (-1.0, 5.2), (1.9, 4.6)):
        z = np.interp(a, [-3.6, 0, 3.5], [7.9, 8.4, 9.1]) - np.linspace(0, long, k.pick(6, 3))
        k.pole(np.stack([np.full_like(z, a), -.6 + .1 * np.sin(z), z], 1), .035, "rope", 3, ends=(False, False))


# ---------- what fell out ----------

@model("cannon")
def cannon(k):
    with k.at(0, 0, -.12, roll=.16, pitch=-.12, size=1.35):
        gun(k)
    for x, y in ((.9, -.5), (1.25, -.1), (.95, .3)):
        k.ball((x, y, .17), .21, "iron", k.pick(5, 3), k.pick(8, 5), (.5, .55, .65))
    lumps(k, [(-.55, .5, .2, .3), (-.75, .1, .1, .24)])


@model("anchor")
def anchor(k):
    """4.4 m high, leaning, one arm in the sand."""
    with k.at(0, 0, -.35, roll=.32, pitch=.16):
        c = (.80, .86, .92)
        k.pole([(0, 0, .3), (0, 0, 4.2)], [.21, .15], "iron", k.pick(6, 4), c)
        arm = curve([(-1.65, 0, 1.55), (-1.15, 0, .65), (0, 0, .22), (1.15, 0, .65), (1.65, 0, 1.55)], k.pick(9, 5))
        k.pole(arm, np.interp(np.linspace(-1, 1, len(arm)), [-1, 0, 1], [.12, .24, .12]), "iron", k.pick(6, 4), c)
        for s in (-1, 1):
            tip, out = np.array([s * 1.72, 0, 1.75]), .42
            k.grid(np.array([[tip + [-s * .45, -out * .8, -.35], tip + [-s * .45, out * .8, -.35]], [tip + [s * .02, -.02, .35], tip + [s * .02, .02, .35]]]), "iron", np.array([[0, .7]]), np.array([[0], [1]]), c, flip=s > 0)
            k.grid(np.array([[tip + [-s * .45, -out * .8, -.35], tip + [-s * .45, out * .8, -.35]], [tip + [s * .02, -.02, .35], tip + [s * .02, .02, .35]]]) + np.array([s * .09, 0, -.03]), "iron", np.array([[0, .7]]), np.array([[0], [1]]), c, flip=s < 0)
        k.pole([(0, -1.35, 3.75), (0, 0, 3.75), (0, 1.35, 3.75)], [.12, .20, .12], "beam", k.pick(6, 4), (.95, .74, .62))
        a = np.linspace(0, 2 * np.pi, k.pick(13, 7))
        k.pole(np.stack([.38 * np.sin(a), 0 * a, 4.5 + .38 * np.cos(a)], 1), .075, "iron", k.pick(5, 3), c, ends=(False, False))
        k.pole(curve([(0, 0, 4.15), (.5, -.35, 3.1), (-.2, -.45, 2.0), (.45, -.3, 1.1), (1.4, -.6, .5)], k.pick(12, 6)), .07, "rope", k.pick(5, 3))
    lumps(k, [(-.6, .1, .25, .32), (.2, -.2, .15, .28), (.45, .2, .9, .2)])


def heap(k, wide, high):
    """Coins with what lies among them."""
    n, m = k.pick(14, 8), k.pick(5, 3)
    a, q = np.linspace(0, 2 * np.pi, n + 1), np.linspace(1, 0, m + 1)
    bump = 1 + .16 * np.sin(a * 3 + 1) + .10 * np.sin(a * 5)
    p = np.stack([np.stack([wide * x * bump * np.cos(a), wide * .85 * x * bump * np.sin(a), np.full_like(a, high * (1 - x ** 1.35) - .06) + .05 * np.sin(a * 4 + x * 9) * (x > .1)], 1) for x in q])
    v = np.abs((np.linspace(0, 1.6 * wide, m + 1) % 2) - 1)
    k.grid(p, "coins", (a / 6.283 * max(round(wide * 6.28 / 1.5), 1) * 1.5)[None], v[:, None])


@model("hoard")
def hoard(k):
    """A heap of gold that ran out of a broken hold: a cup, a crown, pearls and a sword stand in it."""
    heap(k, 1.9, 1.05)
    with k.at(-.65, -.45, .55, roll=-.35, pitch=.2, size=1.):
        k.lathe([(.26, 0), (.24, .05), (.07, .12), (.06, .34), (.13, .42), (.30, .62), (.34, .92), (.29, .92), (.24, .64)], "gold", k.pick(12, 6), v=(0, .1, .2, .3, .35, .5, .95, .98, .6))
    with k.at(.62, -.55, .62, roll=.3, pitch=-.35):
        n = k.pick(10, 5)
        a = np.linspace(0, 2 * np.pi, 2 * n + 1)
        top = .34 + .20 * (np.arange(2 * n + 1) % 2)
        for r, flip in ((.42, False), (.40, True)):
            k.grid(np.stack([np.stack([r * np.cos(a), r * np.sin(a), 0 * a], 1), np.stack([r * 1.1 * np.cos(a), r * 1.1 * np.sin(a), top], 1)]), "gold", (a / 6.283 * 3)[None], np.array([[0], [1]]), flip=flip)
        k.lathe([(.43, -.02), (.48, .06), (.43, .13)], "gold", 2 * n)
    if not k.level:
        a = np.linspace(-2.2, .6, 13)
        for x in a:
            k.ball((1.5 * np.cos(x), 1.2 * np.sin(x), .32 + .1 * np.sin(x * 4)), .085, "sail", 3, 6, (1., .95, .98), v=(.4, .45, .5, .55))
        k.pole([(.1, .3, .7), (.35, .45, 1.95)], [.07, .05], "rope", 5)
        k.pole([(-.12, .36, 1.42), (.62, .36, 1.32)], .055, "gold", 5)
    for x, y, c in ((-1.25, -.75, (.9, .1, .2)), (1.35, .2, (.1, .7, .6)), (.0, -1.25, (.2, .35, .95))):
        k.ball((x, y, .3), (.17, .17, .13), "paint", 2, 5, c)


@model("lantern")
def lantern(k):
    """A crooked spar in the sand with a lantern that has never gone out, 4.6 m high. The light is at 3.55 m."""
    line = curve([(0, 0, -.3), (-.12, 0, 1.6), (.05, 0, 3.2), (.0, 0, 4.4)], k.pick(6, 4))
    k.pole(line, np.linspace(.17, .11, len(line)), "beam", k.pick(7, 4), np.outer(np.linspace(.55, 1., len(line)), (1., .86, .76)))
    k.pole(curve([(-.35, 0, 3.9), (.1, 0, 4.22), (.62, -.05, 4.38), (1.0, -.08, 4.22)], k.pick(5, 3)), .07, "beam", k.pick(5, 3), (1., .84, .72))
    for z in (1.0, 4.12):
        k.pole([(-.05, 0, z), (-.03, 0, z + .24)], .19, "rope", k.pick(7, 4), ends=(False, False))
    k.pole([(1.0, -.08, 4.24), (1.0, -.08, 3.98)], .02, "iron", 3, ends=(False, False))
    with k.at(1.0, -.08, 4.02):
        k.lamp(1.05)
    lumps(k, [(.12, .0, .15, .26), (-.18, .1, .4, .2), (.05, -.15, .75, .15)])


def cask(k, r=.42, h=1.1, color=(1., .84, .7), hoop="iron"):
    """A barrel that stands at 0."""
    z = np.array([0, .12, .3, .5, .7, .88, 1.]) * h if not k.level else np.array([0, .5, 1.]) * h
    q = r * (1 - .22 * (2 * z / h - 1) ** 2)
    n = k.pick(12, 6)
    # Staves run upward, so the boards of the sheet stand on end.
    a = np.linspace(0, 2 * np.pi, n + 1)
    p = np.stack([np.stack([q[i] * np.cos(a), q[i] * np.sin(a), np.full_like(a, z[i])], 1) for i in range(len(z))])
    k.grid(p, "planks", z[:, None] + 1.3, (np.arange(n + 1) % 2 * .47 + .015)[None], color)
    k.grid(np.stack([p[-1] - [0, 0, .05], np.broadcast_to([0, 0, h - .05], p[-1].shape)]), "planks", (r * np.cos(a) * .8)[None], (.12 + .1 * np.sin(a))[None] * [[1], [1]], np.array(color) * .8)
    for t in (.10, .32, .68, .90):
        rr = r * (1 - .22 * (2 * t - 1) ** 2) + .018
        k.pole([(0, 0, t * h - .045), (0, 0, t * h + .045)], [rr, rr], hoop, n, ends=(False, False)) if not k.level or t in (.32, .68) else None


@model("crates")
def crates(k):
    """Cargo: two chests of planks and three barrels."""
    def crate(x, y, z, s, yaw):
        with k.at(x, y, z, yaw=yaw):
            k.box((0, 0, s), (s, s, s), "planks", (.95, .82, .7), skip="z")
            if not k.level:
                for a in (-1, 1):
                    for b in (-1, 1):
                        k.box((a * s, b * s, s), (.07, .07, s * 1.02), "beam", (.85, .68, .58), skip="zZ")
                    k.box((0, a * s, 2 * s - .05), (s, .06, .07), "beam", (.9, .7, .6), skip="xX")
                    k.box((a * s, 0, 2 * s - .05), (.06, s, .07), "beam", (.9, .7, .6), skip="yY")
    crate(-.7, .3, -.15, .62, .3)
    crate(-.5, .25, 1.06, .42, -.35)
    crate(.75, .75, -.2, .5, -.2)
    with k.at(.65, -.45, -.1):
        cask(k, .46, 1.2)
    with k.at(1.6, .1, .36, yaw=.5, pitch=np.pi / 2):
        cask(k, .40, 1.05, (.95, .78, .66))
    with k.at(-1.75, -.35, .30, yaw=-1.1, pitch=np.pi / 2 - .12):
        cask(k, .38, 1.0, (.9, .8, .74))
    lumps(k, [(-1.2, -.35, .15, .26), (.1, -.7, .1, .24), (1.2, .5, .2, .26)])


@model("bulwark")
def bulwark(k):
    """The side of a ship that divides the way: 6.5 m along y, 11.8 m high, 1.4 m thick, finished on both long sides."""
    half, high = .56, 11.8
    n = int(round(high / BOARD / 4))
    for side in (-1, 1):
        for i in range(n):
            y = np.linspace(-3.25, 3.25, k.pick(5, 3))
            z0, z1 = high * i / n - .3, high * (i + 1) / n - .3
            bulge = lambda z: side * (half + .06 * np.sin(z / high * np.pi))
            p = np.stack([np.stack([np.full_like(y, bulge(z)), y, np.full_like(y, z)], 1) for z in (z0, z1)])
            row, c = "planks", tint(k, p[..., 2], 1, 2.5) * (.92 + .1 * (i % 2))
            if i in (4, 6):
                row, c = "paint", np.broadcast_to(np.array(CREAM if i == 4 else RED), p.shape)
            k.grid(p, row, y[None] + 1.7 * i, np.array([[0], [1]]), c, flip=side < 0)
        for y in k.pick((-3.2, -1.07, 1.07, 3.2), (-3.2, 0, 3.2)):
            z = np.linspace(-.3, high - .1 + .25 * np.sin(y * 3), k.pick(5, 2))
            k.box((side * .60, y, z.mean()), (.10, .15, np.ptp(z) / 2), "beam", (.86, .70, .62), skip="xz" if side > 0 else "Xz")
        for z, r, row in ((2.6, .09, "beam"), (6.0, .09, "beam"), (9.2, .10, "beam")):
            k.pole([(side * .61, -3.25, z), (side * .61, 3.25, z)], r, row, k.pick(6, 4), (1., .8, .68), ends=(False, False))
        y = np.array([-3.25, 0, 3.25])
        k.grid(np.stack([np.stack([side * .63 + 0 * y, y, 0 * y + z], 1) for z in (10.35, 10.75)]), "gold", y[None], np.array([[0], [1]]), flip=side < 0)
        for y in (-2.13, 0, 2.13):
            k.card((side * .645, y, 7.35), (0, side, 0), (0, 0, 1), .95, .95, trim.LID)
        k.card((side * .645, 0, 4.4), (0, side, 0), (0, 0, 1), .85, .85, trim.ROUND)
    y = np.linspace(-3.25, 3.25, k.pick(5, 3))
    k.grid(np.stack([np.stack([x + 0 * y, y, high - .28 + 0 * y], 1) for x in (.6, -.6)]), "planks", y[None], np.array([[0], [.7]]), (1., .86, .76), flip=True)
    for end in (-1, 1):
        k.grid(np.array([[(-.55 * -end, 3.25 * end, z), (.55 * -end, 3.25 * end, z)] for z in (-.3, high - .3)]), "beam", np.array([[0, 0], [11, 11]]), np.array([[0, 1]]), (.8, .66, .6))
    k.pole([(0, -3.25, high - .2), (0, 3.25, high - .2)], .2, "beam", k.pick(6, 4), (1., .82, .7))
    if not k.level:
        for y in np.linspace(-2.9, 2.9, 5):
            k.pole([(0, y, high - .3), (0, y + .06, high + .55)], [.07, .05], "beam", 5, (1., .86, .74))
        k.pole(np.stack([0 * (yy := np.linspace(-3.2, 3.2, 13)), yy, high + .5 - .16 * np.abs(np.sin(yy * 2.17))], 1), .035, "rope", 4)
    lumps(k, [(side * .62, k.r.uniform(-3, 3), k.r.uniform(.1, 2.2), k.r.uniform(.2, .4)) for side in (-1, 1) for _ in range(5)])
