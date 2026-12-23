"""What the beach has lost to the sea: a surfboard, a ball, a buoy on its chain, a pier."""
import numpy as np

from forge import Sculpt, model
from light import Light, around, dome, metres, rings_of, sheet, sweep, together
from mesh import Surface
from paint import edge, flat, lay, mix, ramp
from sdf import F, carve, cells, egg, fbm, limb, limbs, melt, noise, smooth, vec

CREAM, CORAL, SUN, SEA, DEEP = 0xfff3dc, 0xff6a5a, 0xffc53a, 0x22b8b4, 0x1f4f9a


def made(field, lo, hi, voxel, paint, near, far, reach=.04, shade=.8, whole=.002, **more):
    s = Surface(*carve(field, lo, hi, voxel, 1.8)).whole(whole)
    color, gloss = paint(s)
    return Sculpt(s, color, gloss, reach=reach, shade=shade, near=near, far=far, floor=-99, ground=False, **more)


def worn(s, c, much=.5):
    """Scratches and salt on paint, and a bright edge where it is thin."""
    salt = edge(fbm(s.p, .35, 4, 3), .34, .06) * much
    scratch = (1 - smooth(.0, .06, np.abs(noise(s.p * vec(1, .15, 1), .11, 8)))) * smooth(.1, .4, noise(s.p, .7, 9)) * much
    return lay(lay(c, 0xfff8ea, np.clip(-s.hollow(4) / .003, 0, 1) * .4), 0xffffff, np.maximum(salt * .35, scratch * .3))


@model("surfboard", near=0, far=0, pixels=256, look="toy", group="toys")
def surfboard():
    """1.5 m wide and 4 m long, the middle at 0, the nose to the front (-y here, +z in the game). A sunrise is painted on it."""
    half = lambda y: .75 * np.clip(1 - np.clip(np.where(y < 0, -y / 2.0, y / 2.0), 0, 1) ** np.where(y < 0, 2.0, 3.2), 0, 1) ** .62
    bend = lambda y: .20 * np.clip(-y / 2, 0, 1) ** 2.4 + .05 * np.clip(y / 2, 0, 1) ** 2

    def board(p):
        w = np.maximum(half(p[:, 1]), .02)
        t = np.abs(p[:, 0]) / w
        thick = .105 * np.clip(w / .75, .15, 1) ** .6 * np.power(np.clip(1 - np.clip(t, 0, 1) ** 2.6, 0, 1), .55) + .004
        return np.maximum((np.abs(p[:, 2] - bend(p[:, 1])) - thick) * .8, np.maximum(np.abs(p[:, 0]) - w, np.abs(p[:, 1]) - 2.0))

    FINS = [(0, 1.62, .34), (-.36, 1.38, .26), (.36, 1.38, .26)]

    def fins(p):
        d = np.full(len(p), 9, F)
        for x, y, h in FINS:
            q = p - vec(x, y, -.06)
            t = np.clip(-q[:, 2] / h, 0, 1)
            d = np.minimum(d, np.maximum(np.maximum(np.abs(q[:, 0]) - .022 * (1.2 - t), np.abs(q[:, 1] - .20 * t ** 1.6) - .17 * (1 - t ** 2.2) ** .6), np.maximum(-q[:, 2] - h, q[:, 2])))
        return d * .7

    def paint(s):
        x, y = s.p[:, 0], s.p[:, 1]
        top = s.p[:, 2] > bend(y)
        c = flat(len(x), CREAM)
        # Sun over waves, in the front half; stripes run along the whole board.
        r = np.hypot(x, y + .55)
        ray = np.cos(np.arctan2(x, -(y + .55)) * 14)
        c = lay(c, SUN, edge(ray, .1, .10) * edge(-r, -1.15, .02) * edge(r, .47, .01) * (y < -.45))
        c = lay(c, CORAL, edge(-r, -.42, .012))
        for i, col in enumerate((SEA, 0x7fe0d0, DEEP, SEA)):
            wave = y + .42 - .26 * i - .075 * np.sin(x * 9 + i * 1.9)
            c = lay(c, col, edge(wave, 0, .010))
        c = lay(c, CREAM, edge(-np.abs(y + .42 - .075 * np.sin(x * 9)), -.022, .006))
        c = np.where(top[:, None], c, mix(ramp(np.clip((y + 2) / 4, 0, 1), (0, 0xffa24a), (.5, 0xff6a5a), (1, 0xc23a7a)), flat(len(x), CREAM), edge(-np.abs(np.abs(x) - .30), -.035, .006)[:, None]))
        c = lay(c, 0xf7e2b8, edge(-np.abs(x), -.012, .004))
        c = lay(c, DEEP, (fins(s.p) < .012) * 1.)
        s.push(.002 * noise(s.p, .2, 3))
        return worn(s, c, .45), np.full(len(x), .7, F)

    def light(level):
        n = (36, 24)[level]

        def skin(sign):
            def place(t, a):
                y = 2.0 * t * np.sin(a)
                x = half(2.0 * np.sin(a)) * t * np.sign(np.cos(a)) * (np.abs(np.cos(a)) > 1e-6)
                # Even steps along the outline: the angle names the place on it.
                w = np.maximum(half(y), .02)
                q = np.clip(np.abs(x) / w, 0, 1)
                x = np.where(t > .99, x, x)
                thick = .105 * np.clip(w / .75, .15, 1) ** .6 * np.power(np.clip(1 - q ** 2.6, 0, 1), .55) * (t < .99)
                return np.stack([x, y, bend(y) + sign * thick], -1)
            return dome(place, [.80, 1.] if level == 0 else [1.], n, flip=sign < 0)
        parts = [skin(1), skin(-1)]
        for x, y, h in FINS:
            parts.append(sheet(lambda u, v, x=x, y=y, h=h: np.stack([x + .022 * (np.abs(2 * u - 1) < .4) * np.sign(.5 - u + 1e-6) * 0 + np.where(np.isclose(u, .25), .022, np.where(np.isclose(u, .75), -.022, 0)), y + .20 * v ** 1.6 + np.where(np.isclose(u % 1, 0) , -1, np.where(np.isclose(u, .5), 1, 0)) * .17 * (1 - .75 * v), -.06 - h * v], -1), 4, 2 if level == 0 else 1))
        return together(parts)
    return made(lambda p: np.minimum(board(p), fins(p)), (-.85, -2.1, -.5), (.85, 2.15, .4), .0125, paint, light(0), light(1), .05)


@model("beachball", near=0, far=0, pixels=256, look="toy", group="toys")
def beachball():
    """1.25 m radius, the middle at 0. Six bright sectors with welded seams, a little soft."""
    R = 1.24

    def parts(p):
        r = np.linalg.norm(p, axis=1)
        return r, np.arctan2(p[:, 1], p[:, 0]), p[:, 2] / np.maximum(r, 1e-6)

    def field(p):
        r, a, z = parts(p)
        side = np.sqrt(np.maximum(1 - z * z, 0))
        return (r - R + .035 * side * np.abs(np.sin(a * 3)) ** -0. * (1 - np.abs(np.sin(a * 3)) ** .35) + .012 * smooth(.93, .96, np.abs(z))).astype(F) * .9

    def paint(s):
        r, a, z = parts(s.p)
        side = np.sqrt(np.maximum(1 - z * z, 0))
        k = np.floor((a / (2 * np.pi) % 1) * 6).astype(int) % 6
        c = np.stack([flat(1, x)[0] for x in (CREAM, CORAL, CREAM, SUN, CREAM, SEA)])[k]
        seam = np.abs(np.sin(a * 3)) * side
        c = lay(c, 0xffffff, (1 - smooth(.02, .05, seam)) * .8) * (1 - .25 * smooth(.09, .05, seam) * smooth(.03, .05, seam))[:, None]
        c = lay(c, DEEP, edge(np.abs(z), .945, .004))
        ring = np.abs(np.abs(z) - .925)
        c = lay(c, 0xffffff, edge(-ring, -.012, .003))
        c = lay(c, CREAM, edge(np.abs(z), .985, .002))
        wrinkle = np.sin(a * 46) * smooth(.75, .93, np.abs(z)) * (np.abs(z) < .93)
        s.push(.006 * wrinkle)
        return c * (1 - .05 * wrinkle)[:, None], np.full(len(a), .85, F)

    def light(level):
        n, rows = ((28, 7), (18, 4))[level]
        half = lambda sign: dome(lambda t, a: R * np.stack([np.sin(t * np.pi / 2) * np.cos(a), np.sin(t * np.pi / 2) * np.sin(a), sign * np.cos(t * np.pi / 2)], -1), rows, n, flip=sign < 0)
        return together([half(1), half(-1)])
    return made(field, (-1.35,) * 3, (1.35,) * 3, .016, paint, light(0), light(1), .06)


@model("buoy", near=0, far=0, pixels=256, look="toy", group="toys")
def buoy():
    """1.8 m wide and 10 m high with its chain, the middle at 0: the float at the top, the anchor stone at the bottom."""
    BODY = [(3.10, .30), (3.25, .62), (3.55, .84), (3.95, .88), (4.10, .74), (4.55, .42), (5.05, .26)]
    zs, rs = np.array(BODY, float).T
    LINKS = [(z, i % 2) for i, z in enumerate(np.arange(-4.2, 3.05, .60))]
    CAGE = [(np.array([[.30 * np.cos(a), .30 * np.sin(a), 5.0], [.33 * np.cos(a), .33 * np.sin(a), 5.45], [.10 * np.cos(a), .10 * np.sin(a), 5.75]], F), [.035, .035, .035]) for a in (.4, 1.97, 3.54, 5.11)]
    sticks = [np.concatenate(v).astype(F) for v in zip(*[(l[:-1], l[1:], np.array(r[:-1]), np.array(r[1:])) for l, r in CAGE])]

    def link(p, z, turned):
        q = p - vec(.10 * np.sin(z * .8), .08 * np.cos(z * .7), z)
        x, y = (q[:, 1], q[:, 0]) if turned else (q[:, 0], q[:, 1])
        return np.hypot(np.hypot(x, np.maximum(np.abs(q[:, 2]) - .19, 0)) - .15, y) - .055

    def field(p):
        rho = np.hypot(p[:, 0], p[:, 1])
        d = np.maximum(rho - np.interp(p[:, 2], zs, rs), np.maximum(3.08 - p[:, 2], p[:, 2] - 5.05)) * .72
        d = np.minimum(d, np.hypot(rho - .88, p[:, 2] - 3.78) - .10)
        d = np.minimum(d, limbs(p, *sticks, .02, 1.)[0])
        d = np.minimum(d, egg(p, (0, 0, 5.28), (.17, .17, .22)))
        for z, t in LINKS:
            d = np.minimum(d, link(p, z, t))
        return melt(d, np.maximum(np.maximum(rho - .74 + .16 * (p[:, 2] + 5), p[:, 2] + 4.25), -5.02 - p[:, 2]) - .04 * noise(p, .5, 4), .05).astype(F)

    def paint(s):
        x, y, z = s.p.T
        rho, a = np.hypot(x, y), np.arctan2(y, x)
        c = ramp(np.clip(.5 + .5 * noise(s.p, .3, 3), 0, 1), (0, 0x7a4a3a), (1, 0xc98a5a))
        body = (z > 3.05) & ~((rho < .22) & (z > 5.03) & (z < 5.52))
        stripe = np.floor((a / (2 * np.pi) + .5) * 8) % 2
        red = np.where(((z > 4.02) & (stripe > 0))[:, None], flat(len(x), CREAM), flat(len(x), CORAL))
        red = np.where((np.hypot(rho - .88, z - 3.78) < .13)[:, None], flat(len(x), DEEP), red)
        # Below the water line barnacles and weed take over.
        weed = edge(3.42 + .14 * noise(s.p * vec(1, 1, .3), .25, 5) - z, 0, .03)
        red = lay(red, 0x3f8f5a, weed)
        knob = 1 - smooth(.15, .5, cells(s.p, .11, 4)[0])
        red = lay(red, 0xfff0dc, weed * knob * .9)
        c = np.where(body[:, None], red, c)
        lamp = (rho < .22) & (z > 5.03) & (z < 5.52)
        c = np.where(lamp[:, None], flat(len(x), 0xffe58a), c)
        low = z < -4.1
        f = fbm(s.p, .5, 3, 7)
        stone = lay(lay(ramp(np.clip(.5 + f, 0, 1), (0, 0x6a5a8a), (1, 0xd8b0a0)), 0xf0587e, edge(f, .15, .02)), 0x5aa454, edge(s.n[:, 2] + .4 * f, .75, .05))
        c = np.where(low[:, None], stone, c)
        s.push(.022 * knob * weed * body)
        return np.where((lamp | low)[:, None], c, worn(s, c, .6)), np.where(body, .6, .2).astype(F)

    def light(level):
        n = (14, 8)[level]
        a = np.arange(n) / n * 2 * np.pi
        ring = lambda z, r: np.stack([r * np.cos(a), r * np.sin(a), np.full(n, z)], -1)
        body = [(3.08, .28), (3.26, .64), (3.66, .93), (3.84, .97), (3.97, .86), (4.12, .73), (4.55, .42), (5.05, .26)] if level == 0 else [(3.08, .28), (3.6, .9), (3.95, .88), (5.05, .28)]
        rings = [ring(*b) for b in body]
        parts = [rings_of(rings, metres(rings), around(rings[len(rings) // 2]), 0, np.array([0, 0, 5.07]))]
        foot = [ring(-5., .76), ring(-4.6, .70), ring(-4.27, .60)]
        parts.append(rings_of(foot, metres(foot), around(foot[0]), 0, np.array([0, 0, -4.24])))
        parts.append(dome(lambda t, b: np.stack([.17 * np.sin(t * 2.2) * np.cos(b), .17 * np.sin(t * 2.2) * np.sin(b), 5.28 + .22 * np.cos(t * 2.2)], -1), 2, (7, 4)[level]))
        parts += [sweep(l, r, 3, "round", tip=1) for l, r in CAGE]
        for z, turned in LINKS:
            m, k = ((8, 4), (4, 3))[level]
            b = np.arange(m) / m * 2 * np.pi + np.pi / m
            at = np.stack([.15 * np.cos(b), 0 * b, .15 * np.sin(b) + .19 * np.sign(np.sin(b))], -1)
            out = np.stack([np.cos(b), 0 * b, np.sin(b)], -1)
            c = np.arange(k) / k * 2 * np.pi
            net = [at + .058 * (out * np.cos(x) + np.array([0, 1, 0]) * np.sin(x)) for x in list(c) + [0]]
            net = [p[:, [1, 0, 2]] if turned else p for p in net]
            part = rings_of([p + [.10 * np.sin(z * .8), .08 * np.cos(z * .7), z] for p in net], np.linspace(0, .36, k + 1), 1.6, 0, None)
            parts.append(part)
        return together(parts)
    return made(field, (-1.1, -1.1, -5.1), (1.1, 1.1, 5.95), .017, paint, light(0), light(1), .05)


@model("pier", near=0, far=0, pixels=384, look="toy", group="toys")
def pier():
    """A piece of a wooden pier, 8 m long, that runs along z in the game. The boards lie 1.1 m above the water line at 0, the piles go down 5 m."""
    wide, long = 1.7, 4.0
    y = np.linspace(-long + .7, long - .7, 3)
    PILES = [(np.array([[x * 1.45, b, -5.], [x * 1.42, b, -1.5], [x * 1.38, b + .02, 1.75 + .15 * np.sin(b * 3 + x)]], F), [.20, .185, .165]) for x in (-1, 1) for b in y]
    BEAMS = [(np.array([[x * 1.38, -long, .86], [x * 1.38, long, .86]], F), [.12, .12]) for x in (-1, 1)] + [(np.array([[-1.42, b, -.15], [1.42, b + .1, .75]], F), [.07, .07]) for b in y]
    ROPE = [(np.array([[x * 1.40, y[i] + (y[i + 1] - y[i]) * t, 1.62 - .34 * np.sin(t * np.pi)] for t in np.linspace(0, 1, 5)], F), [.035] * 5) for x in (-1, 1) for i in range(2)]
    every = PILES + BEAMS + ROPE
    sticks = [np.concatenate(v).astype(F) for v in zip(*[(l[:-1], l[1:], np.array(r[:-1]), np.array(r[1:])) for l, r in every])]
    N = 17
    name = lambda v: np.clip(np.floor((v + long) / (2 * long) * N), 0, N - 1)
    tilt, reach_, lift = (np.random.default_rng(i).uniform(-1, 1, N) for i in (3, 4, 5))

    def field(p):
        n = name(p[:, 1]).astype(int)
        mid = -long + (n + .5) * 2 * long / N
        q = np.stack([p[:, 0] - .10 * reach_[n], p[:, 1] - mid - tilt[n] * .015 * p[:, 0], p[:, 2] - 1.06 - .012 * lift[n] - .008 * tilt[n] * p[:, 0]], 1)
        board = np.abs(q) - vec(wide, long / N - .022, .055) + .02
        d = np.linalg.norm(np.maximum(board, 0), axis=1) + np.minimum(board.max(1), 0) - .02
        return np.minimum(d, limbs(p, *sticks, .004, 1.)[0]).astype(F)

    def paint(s):
        x, b, z = s.p.T
        n = name(b)
        deck = (z > .98) & (np.abs(x) < 1.95) & (z < 1.16)
        rope = limbs(s.p, *[np.concatenate(v).astype(F) for v in zip(*[(l[:-1], l[1:], np.array(r[:-1]), np.array(r[1:])) for l, r in ROPE])], .004, 1.)[0] < .02
        along = np.where(deck[:, None], s.p * vec(.25, 1, 1), s.p * vec(1, 1, .2))
        grain = noise(along, .13, 3) + .6 * noise(along, .045, 4)
        s.push(.007 * grain)
        c = ramp(np.clip(.50 + .22 * grain + .16 * np.sin(n * 7.7) * deck + .15 * s.n[:, 2], 0, 1), (0, 0x6a4238), (.4, 0xb07a54), (.75, 0xe0b482), (1, 0xffe6bb))
        c = lay(c, 0xffe0a0, rope * .9)
        nail = np.hypot(np.abs(x) - 1.38, (b + long) / (2 * long) * N % 1 * 2 * long / N - long / N)
        c = lay(c, 0x3a2a3a, edge(-nail, -.03, .008) * deck)
        weed = edge(.12 + .22 * noise(s.p * vec(1, 1, .4), .3, 5) - z, 0, .05) * ~rope
        c = lay(c, 0x3f7f58, weed)
        knob = 1 - smooth(.15, .5, cells(s.p, .12, 4)[0])
        c = lay(c, 0xfff0dc, weed * knob * .85 * edge(.5 + noise(s.p, .8, 6), .3, .2))
        return c, np.where(weed > .5, .55, .15).astype(F)

    def light(level):
        parts = []
        for i in range(N):
            mid, h = -long + (i + .5) * 2 * long / N, long / N - (.022 if level == 0 else 0)
            a = np.array([[-1, -1], [1, -1], [1, 1], [-1, 1]], float)
            ring = lambda z: np.stack([a[:, 0] * wide + .10 * reach_[i], mid + a[:, 1] * h + tilt[i] * .015 * a[:, 0] * wide, np.full(4, z + .012 * lift[i]) + .008 * tilt[i] * a[:, 0] * wide], -1)
            low, high = ring(1.005), ring(1.115)
            edge_ = rings_of([low, high], [0, .11], 4 * wide, 0, None)
            if level:
                edge_ = Light(edge_.p[:0], edge_.tri[:0], edge_.uv[:0], edge_.chart[:0], 1)
            across = lambda u, v: (high[0] * (1 - u)[:, None] + high[1] * u[:, None]) * (1 - v)[:, None] + (high[3] * (1 - u)[:, None] + high[2] * u[:, None]) * v[:, None]
            parts += [edge_, sheet(across, 1, 1)]
        parts += [sweep(l, r, (7, 4)[level], "round", tip=(2, 1)[level]) for l, r in PILES]
        parts += [sweep(l, np.array(r) * 1.1, 4, "round", start=np.pi / 4, tip=1) for l, r in BEAMS]
        parts += [sweep(l[[0, 1, 2, 3, 4] if level == 0 else [0, 2, 4]], np.array(r)[:5 if level == 0 else 3] * 1.1, 3, "round", tip=1) for l, r in ROPE]
        return together(parts)
    return made(field, (-2.05, -4.3, -5.3), (2.05, 4.3, 2.2), .019, paint, light(0), light(1), .05, 1.2)
