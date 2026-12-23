"""The scenery of the robot sea. Each machine stands on the ground at y = 0 and is built twice, for near and for far."""
import numpy as np

from kit import HOVERS, RUNS, STILL, turned

PROPS = {}
CYAN, MAGENTA = "cyan", "magenta"


def prop(make):
    PROPS[make.__name__] = make
    return make


def around(n, r, start=0.):
    for i in range(n):
        a = start + i / n * 2 * np.pi
        yield i, a, r * np.sin(a), r * np.cos(a)


def wheel(k, x, y, z, r, turn=None):
    """A valve wheel."""
    k.at(x, y, z, turn).torus((0, 0, 0), r, r * .13, "z", 12, 5, "copper")
    for i in range(1 if k.far else 2):
        k.pipe([(-r * np.cos(i * 1.57), -r * np.sin(i * 1.57), 0), (r * np.cos(i * 1.57), r * np.sin(i * 1.57), 0)], r * .09, 5, "copper")
    k.at()


@prop
def tower(k):
    """12 m high, seen from far away: a stack of engines around a glowing core."""
    k.lathe([(2.5, -.6), (2.5, .5, "rim"), (2.25, .7, "rim"), (2.25, 2.2, "mach"), (2.4, 2.35, "rim"), (2.4, 2.6, "rim"), (1.7, 2.9, "rim"), (1.55, 4.6, "panel"), (1.8, 4.75, "rim"), (1.8, 4.95, "rim"), (.62, 5.05, "rim")], 20)
    k.lathe([(.62, 5.0), (.62, 8.2, "glow", 1, 0, CYAN)], 10)
    for i in range(4):
        k.torus((0, 5.45 + i * .72, 0), 1.12 - i * .07, .20, "y", 20, 7, "copper")
    for i, a, x, z in around(4, 1.25, .78):
        k.pipe([(x * 1.1, 4.8, z * 1.1), (x * .95, 8.4, z * .95)], .10, 6)
    k.lathe([(.6, 8.1, "rim"), (1.75, 8.2, "rim"), (1.75, 8.4, "rim"), (1.6, 8.5, "rim"), (1.6, 9.5, "win"), (1.7, 9.55, "rim"), (1.7, 9.75, "rim"), (1.15, 10.3, "panel", .9, .6), (.4, 10.7, "panel", .6, .4), (.22, 10.8, "rim"), (.12, 11.9, "rim")], 18)
    k.torus((0, 8.3, 0), 1.86, .07, "y", 22, 5, color=MAGENTA)
    k.torus((0, 2.47, 0), 2.46, .07, "y", 22, 5, color=CYAN)
    k.ball((0, 12.0, 0), .22, color="white", sides=8, rows=4)
    # Pipes climb the lower drums and bend into the neck.
    for i, a, x, z in around(3, 1, .5):
        k.pipe([(x * 2.62, -.6, z * 2.62), (x * 2.62, 3.3, z * 2.62), (x * 1.5, 3.9, z * 1.5)], .24, 8, "pipe" if i % 2 else "copper", i * 1.3)
    if k.near:
        for i, a, x, z in around(8, 2.02):
            k.at(x * 1.01, 5.0, z * 1.01, turned(y=a)).box(0, .28, 0, .05, .56, .05, "rim", edge=.01)
        k.at().torus((0, 5.55, 0), 2.02, .035, "y", 20, 4, "pipe")
        k.lathe([(1.7, 4.9, "rim"), (2.1, 4.92, "rim"), (2.1, 5.02, "rim"), (1.7, 5.03, "rim")], 20)
        for i, a, x, z in around(3, 2.3, .1):
            k.cap((x, 1.45, z), (np.sin(a), 0, np.cos(a)), .42, ("screen", "gauge", "lens")[i])


@prop
def tank(k):
    """A pressure tank that lies on two saddles, 6 m long and 3.6 m high."""
    k.at(0, 2.0, 0, turned(y=np.pi / 2))
    k.lathe([(.0, -3.0), (.75, -2.88, "panel", .1, .3), (1.25, -2.5, "panel", .3, .6), (1.5, -1.9, "panel", .6, .95), (1.56, -1.88, "rim"), (1.56, -1.6, "rim"), (1.5, -1.58, "rim"), (1.5, -.15, "panel", .98, .02), (1.56, -.14, "rim"), (1.56, .14, "rim"), (1.5, .15, "rim"), (1.5, 1.58, "panel", .02, .98),
             (1.56, 1.6, "rim"), (1.56, 1.88, "rim"), (1.5, 1.9, "rim"), (1.25, 2.5, "panel", .95, .6), (.75, 2.88, "panel", .6, .3), (0, 3.0, "panel", .3, .1)], 20, axis="z")
    k.torus((0, 0, 0), 1.60, .06, "z", 22, 5, color=CYAN)
    k.at()
    for s in (-1, 1):
        k.box(s * 1.75, .35, 0, .5, 1.5, 2.7, "mach", edge=.06, back=True, skip="b", span=(.1, .9))
    k.pipe([(-2.2, -.3, 1.75), (-2.2, 2.6, 1.75), (-.6, 3.75, .5), (1.9, 3.75, .1), (2.2, 3.2, -.2)], .20, 8, "copper")
    k.pipe([(1.3, -.3, 1.8), (1.3, 1.6, 1.8), (1.3, 2.2, 1.4)], .16, 8)
    k.box(.2, 3.55, 0, .9, .4, .9, "mach", edge=.05, span=(.2, .6))
    wheel(k, .2, 4.15, 0, .42, turned(x=.9))
    if k.near:
        k.pipe([(.2, 3.7, 0), (.2, 4.15, 0)], .06, 5)
        k.cap((-.62, 2.35, 1.49), (0, .22, 1), .42, "gauge")
        k.cap((.55, 2.35, 1.49), (0, .22, 1), .42, "lens")
        for i in range(8):
            k.pipe([(2.35, .1 + i * .42, 1.62), (2.85, .1 + i * .42, 1.62)], .03, 4)
        for x in (2.35, 2.85):
            k.pipe([(x, -.3, 1.62), (x, 3.3, 1.62), (x, 3.7, 1.0)], .045, 5)


@prop
def turbine(k):
    """A ring that drinks the current, 7.4 m high. Its five blades turn."""
    Y, R = 4.0, 3.0
    k.at(0, Y, 0)
    k.lathe([(R - .06, .62), (R + .18, .80, "rim"), (R + .50, .55, "rim"), (R + .56, -.55, "panel"), (R + .30, -.80, "rim"), (R - .02, -.70, "rim"), (R - .10, 0, "mach"), (R - .06, .62, "mach")][::-1], 26, axis="z")
    k.torus((0, 0, .80), R + .22, .075, "z", 28, 5, color=CYAN)
    for i in range(3):
        a = i * 2 * np.pi / 3 + .52
        k.pipe([(0, 0, -.45), (R * np.sin(a), R * np.cos(a), -.45)], .16, 6)
    k.lathe([(.0, -1.2), (.4, -1.0, "rim"), (.56, -.4, "rim"), (.56, .1, "mach")], 12, axis="z")
    k.at().paint(motion=Y / 10)
    k.at(0, Y, 0).lathe([(.62, .05), (.62, .45, "rim"), (.42, .85, "copper"), (.0, 1.05, "copper")], 12, axis="z")
    n = 3 if k.far else 6
    for i in range(5):
        a = i * 2 * np.pi / 5
        t = np.linspace(0, 1, n)
        r, twist, w = .5 + 2.38 * t, 1.05 - .75 * t, .42 + .50 * np.sin(t * 2.6)
        ring = np.array([[-1, .0], [-.55, .06], [.4, .05], [1, .0], [.4, -.05], [-.55, -.06], [-1, 0]])[:: (2 if k.far else 1)]
        x = w[:, None] * ring[:, 0] * np.cos(twist)[:, None] - ring[:, 1] * np.sin(twist)[:, None]
        z = w[:, None] * ring[:, 0] * np.sin(twist)[:, None] + ring[:, 1] * np.cos(twist)[:, None]
        p = np.stack([x, np.repeat(r[:, None], len(ring), 1), z + .2], -1) @ turned(z=a).T
        nn = np.stack([-np.sin(twist)[:, None] * np.sign(ring[:, 1] + 1e-9), 0 * x, np.cos(twist)[:, None] * np.sign(ring[:, 1] + 1e-9)], -1) @ turned(z=a).T
        low, high = k.band("pipe", .2, .95)
        k.grid(p, nn, np.stack([np.repeat(r[:, None] / 8 + i * .13, len(ring), 1), np.broadcast_to(low + (high - low) * (ring[:, 0] * .5 + .5), x.shape)], -1))
    k.paint().at()
    k.box(0, .1, 0, 3.2, 1.0, 1.9, "mach", edge=.08, back=True, skip="b", span=(.0, .65))
    for s in (-1, 1):
        k.pipe([(s * 1.9, -.4, .7), (s * 1.9, .9, .7), (s * 2.6, 1.7, .3)], .20, 8, "copper")
    if k.near:
        k.cap((-.9, .25, .96), (0, 0, 1), .30, "gauge")
        k.cap((.9, .25, .96), (0, 0, 1), .30, "lens")


@prop
def pipes(k):
    """A bed of pipes that runs along the way, 8 m long and knee high, with one bow that rises out of it."""
    for x, y, r, band, u in ((-1.1, .42, .46, "pipe", 0), (.05, .30, .32, "copper", 1), (.85, .55, .40, "pipe", 3), (-.35, 1.0, .26, "copper", 2.4)):
        k.pipe([(x, y, 4), (x, y, 2), (x, y, 0), (x, y, -2), (x, y, -4)], r, 12, band, u, smooth=False)
    k.pipe([(1.55, .25, 4), (1.55, .25, 1.3), (1.55, 2.5, 1.3), (1.55, 2.5, -1.3), (1.55, .25, -1.3), (1.55, .25, -4)], .28, 10, "pipe", 1.6)
    for z in (-2.7, 2.6):
        k.box(-.1, .32, z, 3.3, .8, .42, "mach", edge=.05, back=True, skip="b", span=(.0, .5), u=z + 3)
    k.box(-1.1, 1.05, .3, .75, .42, .9, "mach", edge=.05, back=True, span=(.3, .8), u=5.8)
    wheel(k, -1.1, 1.62, .3, .36, turned(x=1.1))
    wheel(k, 1.55, 1.7, 1.66, .34)
    k.light((-.72, 1.18, .74), (-.72, 1.18, -.14), (-.72, 1.24, -.14), (-.72, 1.24, .74), MAGENTA)
    if k.near:
        k.pipe([(-1.1, 1.2, .3), (-1.1, 1.62, .3)], .05, 5)
        k.cap((-1.1, 1.08, .77), (0, 0, 1), .17, "lens")


@prop
def tube(k):
    """16 m of the glass railway: ribs of steel, a shining rail, and pillars down into the dark. The middle of the tube lies at 0."""
    for i in range(4 if k.near else 2):
        z = 6 - i * (4 if k.near else 8)
        k.torus((0, 0, z), 1.55, .13, "z", 20, 6, "pipe")
    for a in (.8, -.8, 2.5, -2.5):
        k.pipe([(1.53 * np.sin(a), 1.53 * np.cos(a), 8), (1.53 * np.sin(a), 1.53 * np.cos(a), -8)], .055, 5)
    k.face((-.75, -1.2, 8), (-.75, -1.2, -8), (.75, -1.2, -8), (.75, -1.2, 8), "mach")
    for s in (-1, 1):
        k.face((s * .42 - .07, -1.12, 8), (s * .42 + .07, -1.12, 8), (s * .42 + .07, -1.12, -8), (s * .42 - .07, -1.12, -8), "glow", 2.5, wide=1, steps=6)
    k.box(0, -1.75, 2, 2.2, .55, 1.5, "mach", edge=.08, back=True, span=(.0, .4))
    k.lathe([(.85, -16, "rim"), (.62, -9, "panel", 6, 0), (.62, -2, "panel", 0, 1)], 10)
    k.at(0, 0, 2)
    # The pillar stands under the box.
    k.at()


@prop
def glass(k):
    """The clear skin of the railway, for `tube`."""
    a = np.linspace(-2.55, 2.55, 9 if k.far else 17)
    n = np.stack([np.sin(a), np.cos(a), 0 * a], -1)
    p = np.stack([n * 1.5 + [0, 0, 8], n * 1.5 + [0, 0, -8]])
    v = k.band("glow", .1, .2)[0]
    k.grid(p, np.stack([n, n]), np.stack([np.full((2, len(a)), .06), np.full((2, len(a)), v)], -1))


@prop
def pod(k):
    """A train of three cars for `tube`. It runs through its 16 m again and again, so a row of tubes shows one endless line."""
    k.paint(motion=RUNS)
    for i in range(3):
        z = 2.4 - i * 2.4
        nose, tail = i == 0, i == 2
        k.at(0, -.15, z).lathe([(.35 if tail else .8, -1.1), (.86, -.8, "rim"), (.86, -.35, "panel", .5, .8), (.90, -.3, "rim"), (.90, .45, "win"), (.86, .5, "rim"), (.8 if not nose else .74, .8, "panel", .8, .6), (.8 if not nose else .3, 1.1 if not nose else 1.35, "rim")], 14, axis="z")
        if nose:
            k.cap((0, 0, 1.36), (0, 0, 1), .30, "port")
        if tail:
            k.cap((0, 0, -1.1), (0, 0, -1), .34, "danger")
    k.paint()


def bow(k, points, r, bulb, color):
    k.pipe(points, r, 6, "cable")
    p, q = np.array(points[-2], float), np.array(points[-1], float)
    way = (q - p) / np.linalg.norm(q - p)
    k.pipe([q - way * .02, q + way * .16], [r * 1.9, r * 1.7], 7, "copper", smooth=False)
    k.ball(q + way * (.16 + bulb * .6), bulb, color=color, sides=8, rows=4)


@prop
def cable(k):
    """Cables that grow like coral: 11 arms out of one box, each with a bulb at its end. 1.9 m high. White, so that each copy has its own color."""
    k.box(0, .12, 0, .9, .5, .8, "mach", edge=.05, back=True, skip="b", span=(.2, .7))
    r = np.random.default_rng(4)
    for i in range(6 if k.far else 11):
        a, out, tall = i * 2.4, .35 + .85 * np.sqrt((i + .5) / 11), 1.85 - .11 * i + .25 * r.random()
        x, z = np.sin(a), np.cos(a)
        bow(k, [(x * .2, .2, z * .2), (x * out * .9, .25 + tall * .25, z * out * .9), (x * out * .75, tall * .65, z * out * .75), (x * out * 1.05, tall, z * out * 1.05)], .062, .115, "white")


@prop
def lamps(k):
    """Three lamps of the garden, 2.6, 1.8 and 1.1 m high, with wide hats that shine from below."""
    for x, z, h, s, lean in ((0, 0, 2.5, 1., .18), (.95, .35, 1.7, .72, -.12), (-.75, .55, 1.05, .56, -.2)):
        k.at(x, 0, z).pipe([(0, -.2, 0), (lean * .3, h * .5, 0), (lean, h - .1, 0)], [.10 * s + .03, .06 * s + .02, .05 * s + .02], 7, "copper")
        k.lathe([(.34 * s, -.1), (.30 * s, .14, "rim"), (.12 * s, .22, "rim")], 10)
        k.at(x + lean, h - .1, z)
        k.lathe([(.60 * s, -.02), (.16 * s, .05, "glow", 1, 0, "white")][::-1], 14)
        k.lathe([(.66 * s, -.10), (.66 * s, -.02, "rim"), (.50 * s, .20 * s, "panel", .9, .7), (.24 * s, .36 * s, "panel", .7, .5), (.0, .42 * s, "panel", .5, .4)], 14)
        k.ball((0, -.10 * s, 0), .20 * s, color="white", sides=8, rows=4)
    k.at()


@prop
def bot(k):
    """A small gardener, 1 m high. It hovers, and its middle lies at 0. The face looks to the eye."""
    k.paint(motion=HOVERS)
    k.ball((0, 0, 0), .42, "panel", 16, 8, stretch=(1, .92, .92))
    k.lathe([(.435, -.05), (.45, 0, "rim"), (.435, .05, "rim")], 16)
    k.cap((0, .07, .36), (0, .12, 1), .30, "eye", 16)
    k.torus((0, .07, .35), .30, .035, "z", 16, 5, "copper")
    k.lathe([(.16, .34), (.16, .44, "copper"), (.05, .48, "copper"), (.05, .60, "rim")], 10)
    k.torus((0, .62, 0), .34, .030, "y", 16, 4, "rim")
    k.lathe([(.05, .56), (.32, .60, "copper"), (.05, .63, "copper")], 12)
    k.lathe([(.05, -.52), (.20, -.46, "glow", 1, 0, CYAN), (.26, -.32, "rim")], 10)
    for s in (-1, 1):
        k.pipe([(s * .38, -.02, .05), (s * .66, -.16, .12), (s * .60, -.34, .42)], .05, 6, "cable")
        k.ball((s * .40, -.02, .05), .10, "copper", 8, 4)
        k.ball((s * .60, -.35, .44), .085, "copper", 8, 4)
    # A watering can of light in the right hand.
    k.pipe([(.60, -.36, .44), (.60, -.36, .66)], [.10, .06], 7, "rim", smooth=False)
    k.ball((.60, -.36, .70), .07, color="white", sides=6, rows=3)
    k.paint()


@prop
def works(k):
    """A front of the factory, 16 m along the way and 12 m high. It looks to +x."""
    def out(z0, z1, y0, y1, x, band, u=0., span=(0, 1), rows=1, color=None):
        for i in range(rows):
            a, b = y0 + (y1 - y0) * i / rows, y0 + (y1 - y0) * (i + 1) / rows
            if color:
                k.light((x, a, z1), (x, a, z0), (x, b, z0), (x, b, z1), color)
            else:
                k.face((x, a, z1), (x, a, z0), (x, b, z0), (x, b, z1), band, u + i * 2.7, span)
    out(-8, 8, 0, 4, 0, "panel", rows=2)
    out(-8, 8, 4, 5.5, -.5, "mach")
    out(-8, 8, 5.5, 9.5, .15, "panel", 3, rows=2)
    out(-8, 8, 9.5, 11.5, -.35, "win", rows=2)
    for y, x0, x1 in ((4.0, -.5, .12), (5.5, -.5, .3), (9.5, -.35, .3), (11.6, -1.5, .1)):
        k.box((x0 + x1) / 2, y, 0, x1 - x0 + .3, .34, 16, "rim", edge=.06, skip="lf")
    k.box(-.2, -.1, 0, 1.0, .9, 16, "mach", edge=.08, skip="lfb", span=(.0, .6))
    out(-7.6, 7.6, 3.62, 3.72, .03, None, color=CYAN)
    # Pillars, tall pipes and a chimney break the long lines.
    for i, z in enumerate((-6.9, -1.6, 5.2)):
        k.box(.25, 5.6, z, .9, 11.6, .9, "mach" if i == 1 else "panel", edge=.08, back=True, skip="lb", span=(.0, .55), u=i * 2)
    for z, r, band in ((-4.6, .34, "copper"), (-3.7, .24, "pipe"), (3.2, .42, "pipe"), (7.2, .22, "copper")):
        k.pipe([(.55, -.5, z), (.55, 6.6, z), (.55, 8.4, z + 1.4), (.1, 8.4, z + 2.4)], r, 9, band, z + 8)
    k.lathe([(1.2, 11.6), (1.1, 13.2, "panel"), (1.25, 13.3, "rim"), (1.25, 13.6, "rim")], 12) if k.near else None
    k.at(-1.2, 0, -4).lathe([(1.25, 11.4), (1.15, 13.6, "mach"), (1.35, 13.7, "rim"), (1.35, 14.1, "rim"), (1.0, 14.1, "rim")], 12)
    k.torus((0, 13.75, 0), 1.38, .07, "y", 16, 5, color=MAGENTA)
    k.at()
    # Two large fans behind rings.
    for z in (1.4, -7.9 + 5.2 + 3.4):
        pass
    k.at(.18, 7.4, 1.2, turned(y=np.pi / 2)).lathe([(1.15, 0), (1.35, .18, "rim"), (1.42, .05, "rim"), (1.42, -.1, "rim")][::-1], 18, axis="z")
    k.cap((0, 0, .02), (0, 0, 1), 1.16, "fan", 18)
    k.torus((0, 0, .16), 1.22, .05, "z", 20, 4, color=CYAN)
    k.at()


@prop
def gear(k):
    """A gear of a giant clock, half sunk into the ground: 9.6 m wide. It turns."""
    k.paint(motion=0.)
    n, R, half = 16, 4.2, .5
    steps = n * 4
    a = np.arange(steps + 1) / steps * 2 * np.pi
    tooth = np.array([.0, .62, .62, .0])[np.arange(steps + 1) % 4]
    r = R + tooth
    edge = np.stack([np.sin(a + .012 * (tooth > 0)), np.cos(a), 0 * a], -1) * r[:, None]
    normal = np.gradient(edge, axis=0) @ np.array([[0, -1, 0], [1, 0, 0], [0, 0, 0]]).T
    normal = np.sign((normal * edge).sum(1, keepdims=True)) * normal
    low, high = k.band("rim")
    k.grid(np.stack([edge + [0, 0, -half], edge + [0, 0, half]]), np.stack([normal] * 2), np.stack([np.stack([a * R / 8, np.full_like(a, v)], -1) for v in (low, high)]))
    for s in (1, -1):
        inner = edge * (3.35 / r)[:, None]
        v0, v1 = k.band("panel", .55, .95)
        k.grid(np.stack([inner, edge]) + [0, 0, s * half], np.tile([0, 0, s], (2, steps + 1, 1)), np.stack([np.stack([a * R / 8, np.full_like(a, v)], -1) for v in (v0, v1)]))
        k.lathe([(3.35, s * half), (3.25, s * (half - .16), "rim"), (3.15, 0, "mach")][:: s], 28, axis="z")
        k.torus((0, 0, s * (half + .02)), 3.62, .07, "z", 32, 4, color=CYAN)
        k.lathe([(1.3, s * .2), (1.25, s * .62, "mach"), (.9, s * .75, "rim"), (.0, s * .78, "rim")][:: s], 14, axis="z")
    for i in range(5):
        k.at(0, 0, 0, turned(z=i * 2 * np.pi / 5)).box(0, 2.2, 0, .85, 2.3, .55, "panel", edge=.08, back=True, skip="tb", span=(.0, .6))
    k.at().paint()
    for s in (-1, 1):
        k.box(s * 3.4, .1, 0, 2.6, 1.3, 2.2, "mach", edge=.10, back=True, skip="b", span=(.0, .8), u=s + 2)
        k.pipe([(s * 2.6, -.2, 1.5), (s * 3.4, .5, 1.5), (s * 5.1, -.3, 1.5)], .22, 8, "copper")


@prop
def dome(k):
    """A round glasshouse, 7 m wide and 4.4 m high, with a tree of lamps in it. The machines keep the last flowers."""
    k.lathe([(3.6, -.6), (3.6, .35, "mach", .75, .0), (3.35, .6, "rim"), (3.2, .62, "rim")], 24)
    k.torus((0, .50, 0), 3.52, .07, "y", 28, 5, color=CYAN)
    R, rise = 3.3, .5
    bow_ = lambda a: [(R * np.cos(t) * np.sin(a), rise + R * 1.12 * np.sin(t), R * np.cos(t) * np.cos(a)) for t in np.linspace(0, np.pi / 2, 4 if k.far else 7)]
    for i in range(8):
        k.pipe(bow_(i * np.pi / 4), .085, 5, "pipe", smooth=False)
    for t in (.45, .95):
        k.torus((0, rise + R * 1.12 * np.sin(t), 0), R * np.cos(t), .07, "y", 24, 4, "pipe")
    k.lathe([(.55, rise + R * 1.10), (.6, rise + R * 1.16, "rim"), (.3, rise + R * 1.28, "copper"), (.05, rise + R * 1.4, "copper")], 12)
    k.lathe([(1.2, .5), (1.0, .85, "copper"), (.2, .95, "rim")], 12)
    k.pipe([(0, .8, 0), (.1, 1.9, 0), (0, 2.6, 0)], [.16, .12, .08], 7, "copper")
    for i, a, x, z in around(5 if k.far else 9, 1):
        h = 1.7 + .32 * (i % 4)
        o = .75 + .35 * (i % 3)
        bow(k, [(0, h - .5, 0), (x * o * .6, h, z * o * .6), (x * o, h - .1, z * o)], .04, .17, ("white", MAGENTA, CYAN)[i % 3])


@prop
def scrap(k):
    """Lost parts on the sand: a small gear, a nut, a plate and a bent pipe. 0.7 m high."""
    k.at(-.5, .12, .1, turned(x=-1.2, y=.3)).lathe([(.30, -.09), (.62, -.09, "rim"), (.62, .09, "rim"), (.30, .09, "rim"), (.30, -.09, "rim")], 12, axis="z")
    for i in range(8):
        a = i * np.pi / 4
        k.at(-.5, .12, .1, turned(x=-1.2, y=.3) @ turned(z=a)).box(0, .66, 0, .2, .2, .17, "rim", edge=.03, back=True)
    k.at(.6, .10, .35, turned(x=-1.4, z=.4)).lathe([(.14, -.13), (.32, -.13, "copper"), (.32, .13, "copper"), (.14, .13, "copper"), (.14, -.13, "rim")], 6, axis="z")
    k.at(.35, .16, -.45, turned(x=-1.15, y=-.5, z=.2)).box(0, 0, 0, 1.3, .9, .08, "panel", edge=.02, span=(.0, .45), back=True)
    k.at().pipe([(-1.1, .1, -.5), (-.4, .12, -.7), (.1, .42, -.9)], .11, 8, "copper", ends=True)


@prop
def plate(k):
    """An iron plate of the road, 3 m wide, flat on the sand, with a ring of light."""
    k.lathe([(1.5, -.25), (1.5, .06, "rim"), (1.42, .11, "rim"), (1.05, .11, "panel", .97, .62), (1.02, .08, "rim")], 16 if k.near else 24)
    k.lathe([(1.03, .085), (.95, .085, "glow", 1, 0, CYAN)], 20)
    k.lathe([(.96, .08), (.93, .11, "rim"), (.62, .11, "mach", .3, .05)], 16)
    k.cap((0, .10, 0), (0, 1, 0), .66, "vent", 14)


@prop
def deck(k):
    """A slab of the road, 9 m wide and 5 m long: three worn plates in an iron frame, half in the silt."""
    X, Z = 4.5, 2.5
    k.box(0, -.36, 0, 2 * X, .84, 2 * Z, "mach", edge=.10, back=True, skip="tb", span=(.1, .7))
    for x0, x1, band, span, u in ((-4.4, -1.55, "panel", (0, 1), .4), (-1.45, 1.45, "mach", (.05, .95), 2.9), (1.55, 4.4, "panel", (1, 0), 4.7)):
        # The bands run along the road.
        k.face((x1, .05, 2.4), (x1, .05, -2.4), (x0, .05, -2.4), (x0, .05, 2.4), band, u, span)
    for x in (-1.5, 1.5):
        k.box(x, .05, 0, .12, .10, 2 * Z - .1, "rim", edge=.03, skip="b")
    for z in (-2.44, 2.44):
        k.box(0, .05, z, 2 * X, .10, .14, "rim", edge=.03, back=True, skip="blr")
    for x in (-4.44, 4.44):
        k.box(x, .05, 0, .14, .10, 2 * Z, "rim", edge=.03, skip="bfk")


@prop
def strip(k):
    """A lamp of the road, 2.4 m long. Rows of them carry the beat away into the dark."""
    k.box(0, .02, 0, .30, .16, 2.4, "rim", edge=.03, back=True, skip="b")
    k.light((-.07, .108, 1.1), (.07, .108, 1.1), (.07, .108, -1.1), (-.07, .108, -1.1), "white")


@prop
def ridge(k):
    """A piece of the wall that splits the way: 1.4 m wide, 6.5 m long, 11.4 m high. It hurts, so its edges carry the stripes of danger."""
    X, Z = .66, 3.25
    k.box(0, 5.6, 0, 2 * X, 11.6, 2 * Z, "panel", edge=.10, back=True, skip="lrb", span=(0, .62))
    for s in (-1, 1):
        q = lambda y0, y1, z0, z1, x, band, u=0., span=(0, 1): k.face(*[(s * x, y, z) for y, z in ((y0, s * z1), (y0, s * z0), (y1, s * z0), (y1, s * z1))], band, u, span)
        for i, (y0, y1, band) in enumerate(((-.2, 1.7, "mach"), (1.7, 4.0, "panel"), (4.0, 5.2, "win"), (5.2, 7.4, "panel"), (7.4, 9.1, "mach"), (9.1, 11.4, "panel"))):
            q(y0, y1, -Z, Z, X, band, i * 1.7)
        for y in (1.7, 4.0, 5.2, 7.4, 9.1):
            k.box(s * X, y, 0, .16, .20, 2 * Z, "rim", edge=.04, back=False, skip="rf" if s < 0 else "lf")
        for z in (-Z + .3, Z - .3):
            q(-.2, 11.4, z - .2, z + .2, X + .02, "warn") if k.far else k.box(s * X, 5.6, z, .14, 11.6, .5, "warn", edge=.03, back=True, skip="bt", span=(0, 1))
        k.pipe([(s * (X + .04), -.2, .9), (s * (X + .04), 11.3, .9)], .17, 7, "copper")
        k.pipe([(s * (X + .02), -.2, 1.35), (s * (X + .02), 11.3, 1.35)], .11, 6, "pipe")
        if k.near:
            k.cap((s * (X + .02), 8.25, -1.2), (s, 0, 0), .5, "fan")
            k.cap((s * (X + .02), 6.3, -1.4), (s, 0, 0), .34, "danger")
    # The narrow side that looks at the swimmer.
    for i in range(6):
        k.face((-X + .1, i * 1.9, Z + .01), (X - .1, i * 1.9, Z + .01), (X - .1, i * 1.9 + .37, Z + .01), (-X + .1, i * 1.9 + .37, Z + .01), "warn")
        k.cap((0, i * 1.9 + 1.15, Z), (0, 0, 1), .30, "danger", 12)


@prop
def pillar(k):
    """A lone tower in the way, 2.6 m wide and 11.4 m high. It hurts."""
    k.lathe([(1.3, -.3), (1.3, .9, "warn"), (1.2, 1.0, "rim"), (1.2, 2.9, "mach"), (1.3, 3.0, "rim"), (1.3, 3.4, "warn"), (1.2, 3.5, "rim"), (1.2, 5.6, "panel"), (1.3, 5.7, "rim"), (1.3, 6.1, "warn"), (1.2, 6.2, "rim"), (1.2, 7.7, "mach"), (1.3, 7.8, "rim"), (1.3, 8.2, "warn"), (1.2, 8.3, "rim"), (1.2, 10.4, "panel"), (1.3, 10.5, "rim"), (1.3, 10.95, "warn"), (1.0, 11.4, "rim"), (0, 11.4, "rim")], 18, u=1)
    for y in (3.2, 5.9, 8.0):
        for i, a, x, z in around(3, 1.31, 0):
            k.cap((x, y, z), (np.sin(a), 0, np.cos(a)), .24, "danger", 10)
    for i, a, x, z in around(3, 1.22, .9):
        k.pipe([(x, -.2, z), (x, 11.0, z)], .13, 6, "copper")
