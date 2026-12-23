"""What is in the way in the pirate sea, at its true size. The hull stands around its hole: the hole is at (0, 0). Masts, the
barrel and the net have their middle at 0. The front looks to -y, toward the swimmer."""
import numpy as np

import trim
from ships import CREAM, RED, TEAL, cask, model

HOLE = 2.1
BOARD = .5


def side(x, z, out=0.):
    """A place on the hull. Low down it has a belly. Away from the hole it bends back and rises, as the side of a ship does."""
    x, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(z, float))
    far = np.clip(np.abs(x) - HOLE - .8, 0, None) ** 2
    return np.stack([x, -1.15 - .30 * np.cos(np.clip((z + 1.5) / 7, -1.6, 1.6) * 1.35) + .011 * far - out, z + .017 * far], -1)


def wall(k, left, right, low=-10., high=8.):
    """The side of a great ship with a round hole at (0, 0), from x = left to x = right."""
    n = int(round((high - low) / BOARD))
    around = np.sin(np.linspace(-np.pi / 2, np.pi / 2, k.pick(17, 9))) * HOLE
    far = np.arange(HOLE + .9, max(-left, right), k.pick(2., 4.))
    x = np.unique(np.concatenate([around, far[far < right - .8], -far[far < -left - .8], [left, right]]))
    ring = np.sqrt(np.clip(HOLE ** 2 - x ** 2, 0, None))
    step = k.pick(1, 2)
    # Where the ship broke, each board has its own length. An end that is near the hole is cut, because a ridge stands there.
    torn = [end for end in (left, right) if abs(end) > 6]
    for i in range(0, n, step):
        z0, z1 = low + i * BOARD, low + (i + step) * BOARD
        a, b = np.full_like(x, z0), np.full_like(x, z1)
        # Boards end at the hole.
        a, b = (np.maximum(a, ring), np.maximum(b, ring)) if z0 >= 0 else (np.minimum(a, -ring), np.minimum(b, -ring))
        s = np.array(x)
        for end in torn:
            s = np.where(np.sign(x) == np.sign(end), np.sign(end) * np.minimum(np.abs(x), abs(end) - k.r.uniform(0, 2.3)), s)
        p = np.stack([side(s, q) for q in (a, b)])
        t = (z0 + z1) / 2
        v = np.clip(np.stack([a - z0, b - z0]) / (z1 - z0), 0, 1)
        band = RED if 3.0 <= t < 4.0 else TEAL if 5.0 <= t < 6.0 else None
        wet = np.clip((t - low) / 5, 0, 1)
        if band:
            k.grid(p, "paint", s[None] + 1.3 * i, v, band)
            continue
        lane = (i // step % (4 // step)) * step / 4
        color = (np.array([.60, .68, .70]) * (1 - wet) + np.array([1., .92, .86]) * wet) * k.r.uniform(.86, 1.04)
        k.grid(p, "planks", s[None] + k.r.uniform(0, 6), lane + .004 + v * (step / 4 - .008), color)
    frame(k)
    # Strong ribs along and across, a carved band, the rail.
    left_, right_ = (end + np.sign(-end) * 1.1 if end in torn else end for end in (left, right))
    q = np.linspace(left_, right_, k.pick(int((right - left) / 1.9), int((right - left) / 3.8)))
    for z, r in ((2.86, .14), (4.1, .14), (-3.3, .17), (-5.0, .14), (-7.2, .17)):
        k.pole(side(q, z, .02), r, "beam", k.pick(6, 4), (1., .80, .66))
    k.grid(np.stack([side(q, 4.32, .06), side(q, 4.92, .06)]), "gold", q[None], np.array([[0], [1]]))
    k.pole(side(q, high), .2, "beam", k.pick(7, 4), (1., .82, .68))
    back = side(q, high)
    back[:, 1] = 1.2 + .011 * np.clip(np.abs(q) - HOLE - .8, 0, None) ** 2
    k.grid(np.stack([side(q, high), back]), "planks", q[None], np.array([[0], [.9]]), (.9, .76, .68))
    # Guns look out of their ports on both sides of the hole.
    for x_ in [s * (HOLE + 2.1 + i * 3.7) for s in (-1, 1) for i in range(5)]:
        if not left + 1.0 < x_ < right - 1.0:
            continue
        for z, big in ((-.15, 1.25), (-6.1, 1.1)):
            c = side(x_, z, .05)
            k.card(c, (1, 0, 0), (0, 0, 1), big, big, trim.DARK, (.8, .7, .7))
            k.box(c + [0, -.40, big * .72], (big * .52, .42, .05), "paint", (.95, .16, .10), turn=tilt(-.35))
            if z > -1:
                k.pole(c + np.array([[0, .2, -.08], [0, -.5, -.02], [0, -.57, -.02]]), [.23, .19, .25], "iron", k.pick(8, 5), (.7, .78, .85), ends=(False, True))
        if not k.level:
            k.card(side(x_, 5.5, .05), (1, 0, 0), (0, 0, 1), .85, .85, trim.ROUND)
        z = np.linspace(low, 2.8, k.pick(6, 3))
        if left + 1.5 < x_ + np.sign(x_) * 1.85 < right - 1.5:
            k.pole(side(x_ + np.sign(x_) * 1.85, z, .02), .15, "beam", k.pick(5, 4), (.95, .76, .64))
    # Behind the torn ends stands what held the boards: ribs, and the dark of the hold.
    for end, s in ((left, -1), (right, 1)):
        deep = 2.5 if end in torn else 0
        z = np.linspace(low, high, k.pick(6, 3))
        for off in (k.pick((.3, 1.5), (.9,)) if deep else ()):
            rib = side(end - s * off, z, -.28)
            k.pole(rib, .19, "beam", k.pick(6, 4), (.9, .72, .64), ends=(False, False))
        edge = side(end - s * deep, z, -.02)
        back = edge + [0, 2.4, 0]
        k.grid(np.stack([edge, back], 1), "planks", z[:, None], np.array([[0, .99]]), (.42, .30, .38), flip=s < 0)


def tilt(a):
    c, s = np.cos(a), np.sin(a)
    return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])


def frame(k):
    """The hole: a gilded ring like a porthole, warm wood inside, and two lanterns. Gold means: here."""
    sides = k.pick(32, 16)
    a = np.linspace(0, 2 * np.pi, sides + 1)
    ring = lambda r, y: np.stack([r * np.cos(a), np.full_like(a, y), r * np.sin(a)], 1)
    y = side(0., 0.)[1]
    profile = [(HOLE + .52, y + .10), (HOLE + .50, y - .16), (HOLE + .28, y - .30), (HOLE + .02, y - .20), (HOLE, y + .02)]
    k.grid(np.stack([ring(r, q) for r, q in profile]), "gold", (a / 6.2832 * 15)[None], np.array([[0], [.18], [.5], [.85], [1]]), (1., .96, .9))
    # Light falls through the hole on the boards inside. That light is painted, because the lamp is behind the ship.
    warm = np.array([[1.0, .62, .42], [1.0, .86, .60], [1., 1., .86]])
    k.grid(np.stack([ring(HOLE, q) for q in (y + .02, 0., 1.3)]), "planks", (a / 6.2832 * 12)[None], np.array([[0], [.5], [.99]]), warm[:, None], flip=False)
    k.grid(np.stack([ring(HOLE, 1.3), ring(HOLE + .5, 1.35)]), "gold", (a / 6.2832 * 15)[None], np.array([[0], [1]]))
    for i in range(k.pick(8, 0)):
        t = (i + .5) / 8 * 2 * np.pi
        k.ball(((HOLE + .27) * np.cos(t), y - .30, (HOLE + .27) * np.sin(t)), .11, "gold", 3, 6, (1., .8, .5))
    for s in (-1, 1):
        x, z = s * (HOLE + .95), 1.75
        k.pole([(x, y + .1, z + .12), (x, y - .55, z + .22), (x, y - .62, z)], .05, "iron", 4)
        with k.at(x, y - .62, z + .02):
            k.lamp(1.15)


@model("hull")
def hull(k):
    wall(k, -15, 15)


@model("hull_right")
def hull_right(k):
    """For a way that a ridge divides: the hole is near the left end."""
    wall(k, -3.9, 8.6)


@model("hull_left")
def hull_left(k):
    wall(k, -8.6, 3.9)


def stripes(k, line, r, sides, first=0):
    """A mast in broad red and white bands: it stands out from every water."""
    line = np.asarray(line, float)
    for i in range(len(line) - 1):
        k.pole([line[i], line[i + 1]], [r, r], "paint", sides, (RED, CREAM)[(i + first) % 2], ends=(i == 0, i == len(line) - 2))


@model("spar")
def spar(k):
    """A standing mast, 11.6 m high, 0.45 m thick. Its middle is at 0. It comes out of the ground and through the surface."""
    n = k.pick(10, 6)
    k.pole([(0, 0, -6.6), (0, 0, -3.6)], [.47, .45], "beam", n, [(.55, .52, .54), (.9, .74, .66)])
    stripes(k, [(0, 0, z) for z in (-3.6, -2.0, -.4, 1.2, 2.8)], .45, n)
    k.pole([(0, 0, 2.8), (0, 0, 6.2)], [.45, .42], "beam", n, (1., .84, .72))
    for z in k.pick((-3.6, -2.0, -.4, 1.2, 2.8), (-3.6, 2.8)):
        k.pole([(0, 0, z - .11), (0, 0, z + .11)], [.52, .52], "gold", n, ends=(False, False))
    for z in k.pick((-5.2, 4.2), ()):
        k.pole([(0, 0, z - .18), (0, 0, z + .18)], [.54, .54], "rope", n, ends=(False, False))
    if not k.level:
        # Two short cleats and a loose rope around the wood.
        t = np.linspace(0, 4 * np.pi, 25)
        k.pole(np.stack([.50 * np.cos(t), .50 * np.sin(t), 3.0 + t * .09], 1), .045, "rope", 4)
        for s in (-1, 1):
            k.box((s * .5, 0, -4.4), (.18, .07, .06), "iron")


@model("boom")
def boom(k):
    """A mast that lies across the way, 18 m long. Ropes hold it at both ends, outside the way."""
    n = k.pick(10, 6)
    stripes(k, [(x, 0, 0) for x in np.linspace(-7.2, 7.2, 10)], .45, n)
    for s in (-1, 1):
        k.pole([(s * 7.2, 0, 0), (s * 9.6, 0, 0)], [.45, .38], "beam", n, (1., .84, .72))
        for x in k.pick((7.2, 9.0), (7.2,)):
            k.pole([(s * x - .11, 0, 0), (s * x + .11, 0, 0)], [.53, .53], "gold", n, ends=(False, False))
        k.pole([(s * 8.6, 0, .3), (s * 8.75, 0, 9)], .07, "rope", 4, ends=(False, False))
    for x in k.pick(np.linspace(-5.6, 5.6, 8), ()):
        k.pole([(x - .07, 0, 0), (x + .07, 0, 0)], [.50, .50], "gold", n, ends=(False, False))


@model("barrel")
def barrel(k):
    """1.6 m wide, 1.8 m high, with a red belt and a skull. It hangs from the ring on its lid."""
    with k.at(0, 0, -.9):
        cask(k, .82, 1.8, (1., .92, .78), "gold")
        n = k.pick(14, 8)
        k.pole([(0, 0, .42), (0, 0, 1.38)], [.835, .835], "paint", n, RED, ends=(False, False))
    for s in (-1, 1):
        k.card((0, s * .86, .02), (-s, 0, 0), (0, 0, 1), 1.02, 1.02, trim.SKULL, inside=.03)
    # The rope is a part of its own, because it is as long as the way to the surface.
    for s in (-1, 1):
        k.pole([(s * .72, 0, .55), (s * .55, 0, 1.0), (0, 0, 1.55)], .06, "rope", k.pick(5, 3), ends=(False, False))
    k.ball((0, 0, 1.52), .13, "gold", 4, 6)


@model("rope")
def rope(k):
    """One metre of rope, from 0 upward. The game stretches it."""
    k.pole([(0, 0, 0), (0, 0, 1)], .065, "rope", 5, ends=(False, False), start=0)


@model("net")
def net(k):
    """A soft net between two poles, 4.8 m wide and 5.2 m high, with bright floats along its top."""
    w, h, cell = 2.3, 2.45, k.pick(.62, .95)
    sag = lambda x, z: .34 * (1 - (x / w) ** 2) * (1 - (z / h) ** 2) + .06
    color = (.80, 1., .86)
    for s in (-1, 1):
        for c in np.arange(-(w + h) + cell * .5, w + h, cell):
            # The line x + s*z = c inside the frame.
            lo, hi = max(-h, (c - w) if s > 0 else (-w - c)), min(h, (c + w) if s > 0 else (w - c))
            if hi - lo < .3:
                continue
            z = np.linspace(lo, hi, max(2, int((hi - lo) / k.pick(1.0, 2.2)) + 1))
            x = c - z if s > 0 else c + z
            k.pole(np.stack([x, sag(x, z) + s * .02, z], 1), .042, "rope", 3, color, ends=(False, False))
    for z, r in ((h, .075), (-h, .075)):
        x = np.linspace(-w, w, k.pick(6, 3))
        k.pole(np.stack([x, sag(x, 0 * x + z), 0 * x + z], 1), r, "rope", k.pick(5, 3), color)
    for s in (-1, 1):
        k.pole([(s * w, .05, -h - .3), (s * w, .05, h + .15)], .10, "beam", k.pick(6, 4), (.75, 1., .85))
    for i, x in enumerate(np.linspace(-w, w, 7)):
        k.ball((x, .05, h + .05), (.21, .21, .17), "paint", k.pick(4, 3), k.pick(8, 5), (.98, .78, .16) if i % 2 else (.96, .94, .86))
