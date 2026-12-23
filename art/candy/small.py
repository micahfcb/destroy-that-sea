"""What stands and lies between the large pieces: a hedge of sweets, rock sugar, gums, cream, canes, licorice that the current moves."""
import numpy as np

from colonies import Branches, Dome, Garden, Mound, fingers
from forge import Sculpt, Sheet, model
from gardens import grown
from leaf import bunch, dent, ribbon
from paint import edge, lay, ramp
from plants import PIXELS, canvas, crisp, image
from sdf import F, noise, smooth, vec
from sweets import APRICOT, CHERRY, CREAM, GRAPE, LEMON, MINT, RASPBERRY, Cane, Crystals, Drop, Macaron, Swirl, Wafer, berry, cluster, crook

SHADE = 0x7a3a5a


def foot(radii, seed, sides=((12, 2), (7, 1))):
    """Brown sugar that clumped together, with crumbs of everything on it."""
    return Mound(radii, (0xc22a55, 0x9a5a2a), seed=seed, turf=(0x7a3c12, 0xe8b070), sand=0xf2d2a8, sides=sides, at=(0, 0, -.14))


@model("bush", near=0, far=0, pixels=384, group="life")
def bush():
    """A hedge of sweets, shoulder to shoulder, tall ones behind."""
    g = Garden(
        foot((1.02, .62, .26), 4),
        Swirl((-.42, .16, -.02), .40, .86, CREAM, 7, 2.4, 0xd83a66, (.10, 0), 1, ((11, 9), (7, 3)), .5),
        Crystals(cluster((.36, .22, .0), 7, .80, .085, 3), MINT, 3),
        Drop((.08, -.34, -.04), .27, .42, RASPBERRY, 1, ((10, 4), (6, 2))),
        Drop((-.66, -.30, -.04), .22, .32, APRICOT, 2, ((9, 4), (5, 2))),
        Wafer((-.02, .36, .30), (.24, .045, .42), .2, .1, .14, grid=.16, seed=3),
        Dome((.62, -.32, .10), (.25, .25, .26), (0x5a0410, 0x5a0410), CHERRY, seed=6, deep=.026, sides=((10, 4), (6, 2)), kind="knobs"),
        Macaron((.88, .06, .10), .23, GRAPE, lean=(.1, .5), seed=2, sides=((11, 0), (7, 0))),
        Drop((-.98, .04, -.04), .22, .38, GRAPE, 5, ((9, 4), (5, 2))),
        Drop((-.26, -.58, -.04), .17, .22, LEMON, 6, ((8, 2), (5, 2))),
        Drop((.36, -.60, -.04), .15, .20, MINT, 7, ((8, 2), (5, 2))), k=.012)
    return grown(g, (-1.5, -1.05, -.14), (1.5, 1.05, 1.15), .0085, .04, .5, tint=SHADE)


@model("crystals", near=0, far=0, pixels=320, group="life")
def crystals():
    """Rock sugar as tall as a grown-up, clear at the tips."""
    g = Garden(foot((.86, .72, .22), 2), Crystals(cluster((0, .04, -.05), 13, 2.0, .185, 2, .75), (0xb03a6a, 0xff9ab8, 0xfff4f4), 2), k=.01)
    return grown(g, (-1.9, -1.9, -.14), (1.9, 1.9, 2.5), .012, .06, .9, tint=0x9a4a8a)


def _gums(one, two, three):
    g = Garden(Drop((-.10, .10, -.05), .54, .92, one, 1, ((18, 4), (8, 2)), .065), Drop((.60, -.20, -.05), .40, .60, two, 2, ((15, 4), (7, 2)), .06), Drop((-.60, -.40, -.05), .33, .46, three, 3, ((13, 4), (6, 2)), .055),
               Drop((.22, -.62, -.05), .22, .30, one, 4, ((11, 3), (5, 2)), .05), k=.02)
    return grown(g, (-1.1, -1.05, -.14), (1.2, .9, 1.05), .009, .04, .6, tint=0x6a3a6a)


@model("drops", near=0, far=0, pixels=320, group="life")
def drops():
    """Fruit gums in sugar, red ones and an orange one."""
    return _gums(RASPBERRY, APRICOT, CHERRY)


@model("mints", near=0, far=0, pixels=320, group="life")
def mints():
    """The cool ones: mint, grape and lemon."""
    return _gums(MINT, GRAPE, LEMON)


@model("cream", near=0, far=0, pixels=256, group="life")
def cream():
    """Piped cream with a cherry beside it."""
    g = Garden(Swirl((0, .05, -.06), .62, 1.35, CREAM, 8, 2.8, 0xd83a66, (.12, -.03), 1, ((14, 12), (8, 4)), .6), Swirl((.66, -.30, -.05), .34, .62, CREAM, 7, 2.2, 0x18a888, (.1, 0), 3, ((10, 8), (6, 3)), .3),
               Drop((-.50, -.48, -.05), .20, .30, CHERRY, 4, ((9, 4), (5, 2))), k=.01)
    return grown(g, (-1., -1., -.14), (1.2, .9, 1.5), .009, .04, .7, tint=SHADE)


@model("cane", near=0, far=0, pixels=256, group="life")
def cane():
    """Two candy canes that lean on each other, high as a gate."""
    g = Garden(foot((.6, .5, .2), 6, ((10, 2), (6, 1))), Cane([crook((-.25, 0, -.1), 3.6, .52, .155, .15, .05), crook((.32, .12, -.1), 2.5, .42, .135, 2.7, .04)], 0xfff4e8, 0xc81226, 1.05, (9, 5), (12, 6), 0x18a070), k=.01)
    return grown(g, (-1.8, -1., -.14), (1.8, 1., 3.8), .014, .05, 1.2, tint=SHADE)


@model("crumbs", near=0, far=0, pixels=192, group="life")
def crumbs():
    """Broken chocolate, a biscuit edge and sugar pearls, so that the empty ground has something to say."""
    r, kinds = np.random.default_rng(5), []
    tastes = [((0x2a0f0a, 0x5e2a16), (0x40190f, 0x8a4a28, 0xd8a070)), ((0x7a3c12, 0xb87438), (0x9a5a20, 0xe8a85c, 0xffe0a8)), ((0x7a0a34, 0xc02050), (0xa81846, 0xff5a80, 0xffc0cc))]
    for i in range(7):
        a, d, big = i * 2.399963, .52 * np.sqrt((i + .2) / 7), r.uniform(.07, .17) * (1.25 - .08 * i)
        kinds.append(Dome((np.cos(a) * d, np.sin(a) * d, big * .22), (big * r.uniform(1, 1.35), big, big * r.uniform(.6, .8)), *tastes[i % 3], seed=i, deep=.010, sides=((8, 2), (5, 1)), kind="knobs"))
    return grown(Garden(*kinds, k=.01), (-.9, -.9, -.05), (.9, .9, .4), .0065, .03, .3, tint=SHADE)


@model("licorice", near=0, far=0, pixels=PIXELS, look="leaf", group="life")
def licorice():
    """A forest of licorice: long flat ropes with sugar on their edges that twist up to the light and stream with the current."""
    def plant(ropes, steps):
        r, parts = np.random.default_rng(3), []
        for i in range(ropes):
            a, d = i * 2.4, .55 * np.sqrt((i + .3) / ropes)
            at, k = (np.cos(a) * d, np.sin(a) * d, -.1), i % 3
            out = np.array([np.cos(a) * .7 + .35, np.sin(a) * .7, .2])
            parts.append(ribbon(at, (np.cos(a) * .10 + .06, np.sin(a) * .10, 1), out, (8.4 - 6.5 * d) * r.uniform(.8, 1.05), .44, steps, ((k + .04) / 3, .005, (k + .96) / 3, .995), droop=r.uniform(.12, .28), twist=r.uniform(3.4, 5.6), wave=.10, turns=1.6, shape=lambda t: 1.05 - .45 * t))
        return bunch(parts)
    u, v = canvas()
    k, x = np.floor(u * 3), u * 3 % 1 * 2 - 1
    q = np.stack([x, v * 22, k * 3], 1)
    half = .80 * np.sqrt(np.clip(1 - np.clip((v - .90) / .09, 0, 1) ** 2, 0, 1)) + .05 * np.sin(v * 60 + k)
    d = half - np.abs(x)
    ropes = np.cos((x * 3.2 + v * 26) * np.pi)
    taste = np.stack([ramp(v, *c) for c in (((0, 0x1c0a12), (.6, 0x4a1a34), (1, 0xb03a6a)), ((0, 0x5a0418), (.5, 0xc81a48), (1, 0xff8a9c)), ((0, 0x0c3a34), (.5, 0x1a9a7a), (1, 0xb0ffd8)))])
    color = taste[k.astype(int), np.arange(len(k))]
    color = color * (.62 + .38 * smooth(-1, .6, ropes))[:, None]
    sugar = edge(noise(q, .16, 4), .10, .06) * smooth(.34, .06, d)
    color = lay(color, 0xfff2f0, sugar * .85)
    return Sheet(plant(9, 9), plant(5, 4), image(color.astype(F)), image(np.maximum(np.clip(d * PIXELS / 6 + .5, 0, 1), .4 * smooth(-.3, -.05, d))), dent(image((3 * ropes + 2 * sugar).astype(F))[..., 0], .7))
