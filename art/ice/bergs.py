"""The large ice: what hangs from the surface, what stands on the ground, and what fills the way or its sides."""
import numpy as np

from forge import model
from forms import Shard, frozen
from sdf import noise, smooth


def icicle(x, y, top, long, wide, seed, lean=(0., 0.)):
    """Hangs from the height `top`. Its upper end is pointed too, so it grows out of the wall and does not look stuck on."""
    return Shard((x, y, top), ((-long, .004), (-long * .55, wide * .42), (0, wide), (.75, wide * .25)), 6, seed, .14, (seed * 1.7, *lean), few=(0, 2, 3))


def block(at, size, seed, turn=(0., 0., 0.), sides=6, rough=.07):
    """A worn block, size (x, y, z) in metres, the middle at `at`. Its upper and lower edges are broken off."""
    x, y, z = np.array(size) / 2
    c = min(z * .4, .34)
    rng = np.random.default_rng(seed + 900)
    k = y * 1.10
    return Shard(at, ((-z, k * rng.uniform(.80, .90)), (-z + c, k), (z - c * rng.uniform(.7, 1.3), k * rng.uniform(.96, 1.05)), (z, k * rng.uniform(.80, .92))), sides, seed, rough, turn, oval=x / y, few=(0, 1, 2, 3))


@model("berg", near=0, far=0, pixels=640, look="ice", group="things")
def berg():
    """A block of 4.8 x 4 m and 5.2 m high, the middle at 0. It hangs from the surface, or stands on the ground upside down."""
    return frozen([
        Shard((.05, .05, 0), ((-2.6, .62), (-2.0, 1.12), (-.9, 1.50), (.1, 1.88), (.9, 1.86), (1.9, 1.62), (2.6, 1.50)), 9, 3, .13, (.2, .03, -.03), oval=1.18, few=(0, 1, 3, 4, 6)),
        Shard((-1.35, -.62, .1), ((-2.35, .10), (-1.5, .50), (-.3, .92), (.7, 1.00), (2.2, .78)), 7, 5, .15, (.3, .06, -.10), few=(0, 1, 3, 4)),
        Shard((1.42, -.45, -.1), ((-2.05, .12), (-1.2, .52), (.2, .96), (1.1, .96), (2.4, .70)), 7, 8, .15, (.9, -.04, .10), few=(0, 1, 3, 4)),
        Shard((.12, -1.12, -.2), ((-2.45, .06), (-1.5, .40), (.1, .78), (1.2, .80), (2.5, .50)), 6, 11, .15, (.2, -.05, .04), few=(0, 1, 3, 4)),
        Shard((-.30, 1.05, .0), ((-2.3, .10), (-1.2, .50), (.3, .90), (2.3, .66)), 6, 14, .15, (.7, .07, -.04), few=(0, 1, 2, 3)),
        icicle(-2.02, .15, .0, 1.7, .26, 21), icicle(-.66, -1.52, -.2, 1.6, .24, 22), icicle(.95, -1.36, -.3, 1.7, .25, 23), icicle(2.02, .30, -.1, 1.6, .24, 24), icicle(1.05, 1.25, -.2, 1.6, .24, 25),
        block((.6, -.2, 2.1), (2.6, 2.6, .9), 26, (.4, 0, 0)),
    ], (-2.9, -2.5, -2.9), (2.9, 2.5, 2.9), .024, 7, .12, snow=.35, clear=.70)


@model("icepillar", near=0, far=0, pixels=512, look="ice", group="things")
def icepillar():
    """A pillar from the ground to the surface, 2.4 m wide and 10.8 m high, the middle at 0. Ice from above and ice from below have met."""
    return frozen([
        Shard((0, 0, 0), ((-5.4, 1.04), (-4.3, .92), (-3.1, .98), (-1.6, .74), (-.3, .84), (.6, .70), (2.2, .90), (3.2, .86), (4.3, 1.02), (5.4, 1.06)), 8, 4, .12, few=(0, 2, 3, 5, 8, 9)),
        Shard((.46, -.44, -3.6), ((-1.8, .66), (-.6, .60), (.9, .40), (1.9, .004)), 6, 9, .12, (.5, .06, .02), few=(0, 1, 2, 3)),
        Shard((-.54, -.20, -4.1), ((-1.3, .62), (-.1, .54), (.9, .34), (1.8, .004)), 6, 15, .12, (.1, -.05, -.05), few=(0, 1, 2, 3)),
        Shard((.20, .56, -4.2), ((-1.2, .60), (.6, .42), (1.7, .004)), 6, 16, .12, (.8, -.06, .03), few=(0, 1, 2)),
        Shard((-.46, -.42, 3.8), ((-2.7, .004), (-1.6, .30), (.2, .54), (1.6, .64)), 6, 12, .12, (1.2, .04, .03), few=(0, 1, 2, 3)),
        Shard((.56, .10, 4.0), ((-2.3, .004), (-1.1, .34), (.3, .54), (1.4, .60)), 6, 13, .12, (.4, .02, -.05), few=(0, 1, 2, 3)),
        icicle(.05, -.86, 1.6, 1.2, .16, 33), icicle(.05, .88, 4.1, 1.7, .22, 34),
    ], (-1.6, -1.6, -5.6), (1.6, 1.6, 5.6), .024, 11, .10, snow=.55, clear=.66, shade=1.4)


@model("icegate", near=0, far=0, pixels=768, look="ice", group="things")
def icegate():
    """One half of a wall of ice across the way: from the crack at x = 0 to x = 10, 10.8 high, 2.4 deep, the middle at 0. Tall slabs, frozen
    together, with flakes that lean on them. At the crack the ice is thin and shines. Half a turn makes the other side, a quarter turn a flat crack."""
    rng = np.random.default_rng(12)
    parts = [Shard((5.3, 0, 0), ((-4.7, .80), (4.7, .80)), 6, 1, .02, (0., 0., np.pi / 2), oval=6.7, few=(0, 1))]
    # The slab at the crack: one straight edge.
    parts.append(Shard((1.02, 0, 0), ((-5.5, 1.0), (-3.6, 1.06), (-1.2, .99), (1.1, 1.05), (3.4, 1.0), (5.5, 1.04)), 8, 41, .03, oval=1.02, few=(0, 2, 5)))
    for i, (x, wide) in enumerate(((2.9, 1.35), (5.0, 1.55), (7.1, 1.30), (9.1, 1.45))):
        rows = [(z, 1.14 * rng.uniform(.80, 1.02)) for z in (-5.5, rng.uniform(-4.2, -3.2), rng.uniform(-2.4, -1.2), rng.uniform(-.6, .6), rng.uniform(1.3, 2.4), rng.uniform(3.2, 4.2), 5.5)]
        parts.append(Shard((x, rng.uniform(-.12, .12), 0), rows, 8, 50 + i, .12, (0., 0., rng.uniform(-.05, .05)), oval=wide * .98, few=(0, 2, 4, 6)))
    # Flakes: they broke off, slid and froze again. (x, height of the foot, length, half width, roll)
    for i, (x, z, tall, wide, roll) in enumerate(((1.9, -5.6, 5.0, .72, .10), (3.9, -5.6, 7.2, .90, -.16), (6.1, -5.6, 4.6, .85, .20), (8.2, -5.6, 6.4, .95, -.10))):
        for side in (-1, 1):
            parts.append(Shard((x + side * .45, side * .52, z), ((0, wide * .82), (tall * .45, wide * .76), (tall * .78, wide * .52), (tall, .08)), 8, 60 + 2 * i + (side > 0), .15, (0., side * .02, roll * side), oval=1.5, few=(0, 2, 3)))
    for i, (x, z, tall, wide) in enumerate(((1.25, 5.5, 3.6, .52), (4.4, 5.5, 4.4, .66), (6.6, 5.5, 5.2, .60), (8.9, 5.5, 3.8, .68))):
        for side in (-1, 1):
            parts.append(Shard((x - side * .35, side * .66, z), ((-tall, .004), (-tall * .6, wide * .46), (-tall * .2, wide * .90), (0, wide * .95)), 8, 80 + 2 * i + (side > 0), .15, (i, 0., 0.), few=(0, 1, 2, 3)))
            parts.append(icicle(x + side * .75, side * .90, 4.0 - i % 2, rng.uniform(1.3, 2.4), .20, 100 + 2 * i + (side > 0)))
    return frozen(parts, (-.5, -1.7, -5.8), (11., 1.7, 5.8), .034, 17, .16, k=.16, snow=.45, clear=.74, shade=1.6,
                  thin=lambda p: smooth(1.15, .05, p[:, 0] + .35 * noise(p, 1.1, 5)))


@model("icewall", near=0, far=0, pixels=896, look="ice", group="land")
def icewall():
    """One side of a canyon of ice, 16 m along y and 12 m high, the face looks to +x. Slabs that slid over each other leave shelves with snow on
    top and icicles below."""
    rng, parts, icy = np.random.default_rng(9), [], 0
    # The body: tall slabs, frozen together.
    for i, (y, wide, front) in enumerate(((-6.6, 1.9, 1.0), (-3.6, 2.2, .4), (-.4, 2.0, 1.2), (2.7, 2.3, .3), (6.3, 2.1, 1.1))):
        rows = [(z, 2.1 * rng.uniform(.80, 1.05)) for z in (-.6, 1.6 + rng.uniform(-.5, .5), 4. + rng.uniform(-.6, .6), 6.5 + rng.uniform(-.6, .6), 9. + rng.uniform(-.6, .6))] + [(10.8 + rng.uniform(0, 1.2), 1.55)]
        parts.append(Shard((front - 1.9, y, 0), rows, 9, 100 + i, .12, (np.pi / 2, 0., rng.uniform(-.04, .04)), oval=wide / 2.1 * 1.06, few=(0, 1, 2, 3, 4, 5)))
    # Shelves of uneven size, each tipped a little. (y, height, half length, half height, how far out)
    for i, (y, z, long, high, out) in enumerate(((-5.2, 3.5, 2.7, .62, 1.9), (.6, 2.6, 2.1, .50, 2.1), (5.6, 4.3, 2.5, .70, 1.8), (-1.9, 6.4, 3.1, .75, 2.2), (4.0, 8.2, 2.6, .60, 2.3), (-6.2, 9.0, 1.9, .60, 1.9), (-.4, 10.4, 2.7, .66, 1.7))):
        turn = (np.pi / 2 + rng.uniform(-.16, .16), rng.uniform(-.06, .06), rng.uniform(-.12, .12))
        k = out * .92
        parts.append(Shard((out * .10, y, z), ((-high, k * .55), (-high * .35, k * .92), (high * .45, k), (high, k * .84)), 9, 120 + i, .16, turn, oval=long / k, few=(0, 1, 2, 3)))
        for j in range(4):
            icy += 1
            parts.append(icicle(out * (rng.uniform(.62, .78) - .22 * (j in (0, 3))), y + long * (-.57 + .38 * j) + rng.uniform(-.15, .15), z - high * .15, rng.uniform(.9, 2.3), rng.uniform(.20, .32), 200 + icy))
    # Broken blocks at the foot.
    for i, (y, s) in enumerate(((-7.2, 1.0), (-2.6, .8), (-1.5, .55), (3.3, 1.05), (7.4, .8))):
        parts.append(Shard((1.6 + .2 * (i % 2), y, .1), ((-.6, s), (.25 * s, s * 1.02), (.9 * s, s * .66), (1.15 * s, s * .30)), 8, 160 + i, .18, (i * 1.3, .12, -.14), few=(0, 1, 2, 3)))
    return frozen(parts, (-4.4, -9.4, -.5), (3.8, 9.4, 12.8), .042, 31, .18, k=.20, snow=.80, clear=.74, veins=.7, shade=2.4, floor=-.12)


@model("crystals", near=0, far=0, pixels=384, look="ice", group="land")
def crystals():
    """A bush of clear crystals, 2.5 m wide, its root at 0. In the deep it shines from within."""
    rng = np.random.default_rng(5)
    many = [Shard((0, 0, 0), ((-.3, .30), (1.50, .35), (2.12, .003)), 6, 1, .06, (0, .05, .06), few=(0, 1, 2)), Shard((.34, .18, 0), ((-.3, .20), (1.05, .24), (1.5, .003)), 6, 2, .06, (.4, -.16, .20), few=(0, 1, 2))]
    for i in range(14):
        a, d = i * 2.4 + .5, .30 + .72 * np.sqrt((i + .5) / 14)
        tall, lean = (1.75 - 1.05 * d) * rng.uniform(.8, 1.15), .28 + .55 * d
        # Leans outward: first tipped over x, then turned to its place.
        many.append(Shard((np.cos(a) * d * .74, np.sin(a) * d * .66, -.05), ((-.25, .17 * (1.25 - .3 * d)), (tall * .74, .20 * (1.25 - .3 * d)), (tall, .003)), 6, i + 20, .08, (a + np.pi / 2, lean, 0), few=(0, 1, 2)))
    return frozen(many, (-2.0, -1.9, -.2), (2.0, 1.9, 2.5), .014, 21, .05, k=.03, snow=0, clear=.75, chip=.18, veins=.5, floor=-.12, ground=True, shade=.7,
                  shine=lambda p: 1.0 - .55 * smooth(.2, 1.7, p[:, 2]))
