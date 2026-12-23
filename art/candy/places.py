"""The large pieces of the candy sea: rock of dark chocolate with broken edges and nougat in its layers, icing that ran down
and set, and sweets that grow on it as corals grow on a reef.
"""
import numpy as np

import colonies
from colonies import Branches, Garden, fingers
from forge import Sculpt, model
from light import together
from mesh import Surface, join
from paint import edge, lay, mix, ramp
from sdf import F, carve, cells, fbm, melt, noise, smooth, vec, warp
from stones import Lump, Range, Tower
from sweets import APRICOT, CARAMEL, CHERRY, CREAM, GRAPE, LEMON, MINT, RASPBERRY, Cane, Crystals, Drop, Macaron, Plateful, Swirl, Wafer, berry, cluster, crook

#: Chocolate from the deep crack to the pale broken edge.
CHOCOLATE = ((0, 0x1d0a0a), (.30, 0x40190f), (.58, 0x74381c), (.82, 0xa8683c), (1, 0xe0b080))
WHITE, PINK, MINTY, GOLD = (0xffe6cf, 0xfffaf0), (0xd8265e, 0xff7f9c), (0x18a888, 0x9ff5d2), (0xb85208, 0xffb640)


# ---------- what grows, about 1 m wide, standing at 0 ----------

def drops(*tastes):
    def make(seed):
        r = np.random.default_rng(seed)
        at = [((0, 0, -.04), .36, .56), ((.38, -.16, -.04), .25, .36), ((-.30, -.28, -.04), .22, .30)]
        return Plateful(*[Drop(p, w * r.uniform(.9, 1.1), h * r.uniform(.9, 1.15), tastes[(i + seed) % len(tastes)], seed + i, ((9, 4), (5, 2)) if i == 0 else ((7, 2), (4, 2))) for i, (p, w, h) in enumerate(at)], k=.02)
    return make


def swirl(ripple, taste=CREAM, toast=0., tall=.95):
    return lambda seed: Swirl((0, 0, -.06), .50, tall, taste, 7, 2.4, ripple, (.12 * np.cos(seed), .12 * np.sin(seed)), seed, ((10, 9), (6, 4)), toast)


def rock_sugar(taste):
    return lambda seed: Crystals(cluster((0, 0, -.05), 7, .92, .105, seed), taste, seed)


def wafers(cream):
    return lambda seed: Plateful(Wafer((-.12, .05, .30), (.36, .060, .58), .35, .10, .12, cream=cream, seed=seed), Wafer((.24, -.10, .16), (.26, .055, .42), -.25, -.12, -.20, cream=cream, seed=seed + 1), k=.004)


def macarons(one, two):
    return lambda seed: Plateful(Macaron((-.04, .04, .16), .40, one, lean=(.08, .10), seed=seed, sides=((12, 0), (7, 0))), Macaron((.10, -.02, .52), .36, two, lean=(-.12, .06), seed=seed + 1, sides=((12, 0), (7, 0))), k=.004)


def canes(stripe, second=None):
    return lambda seed: Cane([crook((0, 0, -.1), 1.25, .20, .075, .4 + seed), crook((.22, .1, -.1), .85, .16, .065, 2.2 + seed)], 0xfff4e8, stripe, .42, (6, 4), (10, 5), second=second)


def sticks(low, high, tip):
    """Licorice and sugar sticks that stand like short fingers."""
    return lambda seed: Branches(fingers((0, 0, -.05), 7, .50, .55, .085, seed), low, high, tip, white=.05, cup=.05, sides=(5, 3), rows=(1, 1), rings=(2, 1))


FRUIT = [drops(RASPBERRY, CHERRY, RASPBERRY), drops(APRICOT, LEMON, APRICOT), drops(MINT, MINT, LEMON), drops(GRAPE, RASPBERRY, GRAPE)]
BERRY = [lambda seed: berry(RASPBERRY, seed), lambda seed: berry((0x1c0a3c, 0x4a2a9a, 0xb09aff), seed)]


# ---------- the rock ----------

def drip_line(p, long, seed, wide=.62):
    """How far icing ran down here: long tongues with bays between them."""
    flat = p * vec(1, 1, .04)
    return long * (.22 + .78 * smooth(-.25, .55, noise(flat, wide, seed + 71)) ** 1.5 + .16 * noise(flat, wide * .45, seed + 72))


def chocolate(s, seed, tall, layers=(), icing=(), dust=.5):
    """Middle and fine forms, then color. layers: [(from, to, (dark, light))] of nougat or cream in the rock.
    icing: [(height of its edge, how far it runs down, (dark, light))]."""
    q = warp(s.p, .8, .10, seed)
    broad = fbm(s.p, 1.6, 3, seed + 20)
    z = s.p[:, 2] + .16 * noise(s.p * vec(1, 1, .5), 1.7, seed + 9)
    # Snapped chocolate: small shells where pieces broke off, and crumbs.
    one, two, name = cells(q, .34, seed + 4, 1.)
    chip = smooth(.0, .10, two - one)
    crumb = 1 - smooth(.12, .5, cells(s.p, .085, seed + 8)[0])
    rough = smooth(-.15, .25, noise(s.p, .7, seed + 6))
    s.push((.020 * chip * name - .012 * (1 - chip)) * rough + .010 * fbm(q, .12, 2, seed + 1) + .008 * crumb * rough)
    up = s.blur(s.n[:, 2], 8)
    near, wide = s.hollow(3) / .006, s.hollow(24) / .05
    tone = .36 + .16 * np.clip(s.p[:, 2] / tall, 0, 1) + .26 * np.clip(up, -.6, 1) + .14 * broad + .10 * (name - .5) * rough - .20 * np.clip(wide, -.7, 1) - .10 * np.clip(near, -1, 1)
    color = ramp(np.clip(tone, 0, 1), *CHOCOLATE)
    color = lay(color, 0xf0c898, np.clip(-near - .35, 0, 1) * .55)
    # Whole nuts sit in it and shine through the break.
    a, _, nut = cells(s.p, .80, seed + 30, .9)
    nut = edge(-a, -.24, .03) * (nut > .45)
    color = lay(color, 0xe8a860, nut * .9)
    glow, height = np.zeros(len(s.p), F), .030 * nut
    for i, (low, high, (dark, light)) in enumerate(layers):
        m = edge(z, low, .02) * (1 - edge(z, high, .02))
        hole = 1 - smooth(.15, .5, cells(s.p, .13, seed + 50 + i)[0])
        c = ramp(np.clip(.62 + .3 * fbm(s.p, .3, 3, seed + i) + .3 * np.clip(up, -.5, 1) - .5 * hole, 0, 1), (0, dark), (1, light))
        color = mix(color, c, m[:, None])
        height += m * (.035 - .030 * hole)
        glow = np.maximum(glow, .16 * m * (1 - hole))
    for i, (at, long, (dark, light)) in enumerate(icing):
        low = at - drip_line(s.p, long, seed + i * 5)
        d = s.p[:, 2] - low
        top = 1 - edge(s.p[:, 2], at + 1.1, .05) if i < len(icing) - 1 else 1.
        # Above its edge it lies only where it could stay: on what looks up.
        m = edge(d, 0, .018) * top * np.maximum(1 - edge(s.p[:, 2], at + .10, .05), edge(up + .22 * noise(s.p, .5, seed + 33), .34, .05))
        c = ramp(np.clip(.30 + .55 * np.clip(up, -.4, 1) + .45 * smooth(.0, .35, d) + .10 * broad, 0, 1), (0, dark), (1, light))
        color = mix(color, c, m[:, None])
        height = height * (1 - m) + m * (.075 * np.sqrt(smooth(-.01, .16, d)) + .045 * np.exp(-((d - .10) / .10) ** 2))
        glow = np.maximum(glow * (1 - m), .22 * m)
        # Sugar pearls and sprinkles stuck to it before it set.
        b, _, pick = cells(s.p, .26, seed + 60 + i, .8)
        pearl = edge(-b, -.20, .03) * m * (pick > .55) * smooth(.15, .4, up)
        color = lay(color, ramp(pick, (.55, 0xff3f6e), (.70, 0xffc23a), (.85, 0x3fe0b4), (1, 0xffffff)), pearl)
        height += .035 * pearl
        glow = np.maximum(glow, .7 * pearl)
    s.push(height)
    # Powdered sugar lies on the ledges like snow.
    snow = edge(up + .40 * fbm(s.p, .35, 3, seed + 80) + (dust - .5) * .5, .92, .10)
    grain = .5 + .5 * noise(s.p, .03, seed + 81)
    return lay(color, 0xfff2ea, snow * (.55 + .4 * grain)), np.maximum(glow, .25 * snow * grain)


def confection(masses, lo, hi, voxel, seed, tall, reach, sweets=(), k=.10, shade=1.5, small=0., own=(), **more):
    """Masses melted into one rock with its layers, sweets settled on it, and own pieces that already have their place."""
    def field(p):
        d = masses[0].field(p)
        for m in masses[1:]:
            d = melt(d, m.field(p), k)
        return d
    bare = Surface(*carve(field, lo, hi, voxel, slack=1.7)).whole()
    kinds = colonies.settle(bare, sweets(bare) if callable(sweets) else sweets, seed, small)
    color, glow = chocolate(bare, seed, tall, **more)
    parts = [(bare, dict(color=color, glow=glow))]
    for c in kinds:
        s, tint, shine = Garden(c).sculpt(*c.box(), min(voxel * .8, c.size * .0135))
        parts.append((s, dict(color=tint, glow=shine)))
    for piece, a, b, fine in own:
        s, tint, shine = Garden(piece).sculpt(a, b, fine)
        parts.append((s, dict(color=tint, glow=shine)))
    s, extra = join(parts)
    light = [together([m.light(i) for m in masses] + [c.light(i) for c in kinds] + [piece.light(i) for piece, *_ in own]) for i in (0, 1)]
    return Sculpt(s, extra["color"], extra["glow"], reach=reach, shade=shade, tint=0x7a3a5a, near=light[0], far=light[1])


@model("chunk", near=0, far=0, pixels=384, look="rock", group="rocks")
def chunk():
    """A piece that broke from a bar, iced on top."""
    return confection([
        Lump((0, 0, .55), (1.65, 1.25, 1.55), .3, (.06, -.14), 3, ledges=((1.05, .18),), sides=((16, 7), (8, 3))),
        Lump((1.45, -.55, .2), (.95, .85, .95), 1.3, (-.1, .20), 5, sides=((13, 6), (7, 3))),
        Lump((-1.45, -.45, .05), (.75, .75, .62), 2.2, (.1, -.1), 8, sides=((11, 5), (6, 2))),
    ], (-2.7, -2.2, -.45), (2.9, 2.2, 2.8), .02, 1, 2.2, .08, [((-.75, -.95, 1.45), .95, FRUIT[0], .3), ((.75, -1.3, 1.05), .85, FRUIT[1], .15), ((.2, .1, 2.2), .8, swirl(0xd83a66), .1)],
        layers=((.55, .85, (0xb8783c, 0xffdca8)),), icing=((1.55, .9, WHITE),))


@model("cake", near=0, far=0, pixels=768, look="grand", group="rocks")
def cake():
    """A mound of chocolate that a hundred years of confectioners have built on."""
    return confection([
        Lump((.2, .3, .7), (2.0, 1.6, 2.5), .3, (.06, -.10), 41, 1.5, .22, ledges=((1.5, .34), (2.5, .24)), sides=((16, 8), (9, 4))),
        Lump((-1.9, -.2, .3), (1.35, 1.2, 1.45), 1.1, (.05, .18), 43, 1.2, .16, ledges=((.95, .24),), sides=((12, 5), (7, 3))),
        Lump((1.9, -.7, .1), (1.25, 1.1, 1.0), 2.0, (-.1, .1), 45, 1.1, .15, sides=((11, 5), (7, 3))),
        Lump((-.3, -1.5, .0), (1.1, .8, .72), .2, (.1, 0), 47, .9, .12, sides=((10, 4), (6, 2))),
    ], (-3.7, -2.8, -.45), (3.7, 2.4, 3.8), .026, 11, 3.2, .10,
        lambda rock: colonies.cover(rock, [(swirl(0xd83a66, toast=.7, tall=1.15), (2.0,), 1), (FRUIT[0], (1.7, 1.2, .9)), (rock_sugar(MINT), (1.7, 1.2)), (wafers(0xffd9e0), (1.8, 1.3)), (BERRY[0], (1.5, 1.1, .8)), (FRUIT[1], (1.4, 1.0)),
                                           (macarons(MINT, APRICOT), (1.5,)), (canes(0xc81226, 0x18a070), (1.7,)), (FRUIT[3], (1.2, .9)), (rock_sugar(GRAPE), (1.4, 1.0)), (swirl(0x18a888), (1.0, .8)), (FRUIT[2], (1.1, .8))], 5),
        k=.16, small=1.0, layers=((.75, 1.1, (0xb8783c, 0xffdca8)), (1.95, 2.15, (0xa81846, 0xff7f9c))), icing=((1.45, .9, PINK), (2.75, 1.15, WHITE)))


@model("tower", near=0, far=0, pixels=768, look="grand", group="rocks")
def tower():
    """A cake as high as a church: tiers of chocolate and nougat, icing down every step, a crown of burnt meringue."""
    crown = Swirl((.28, -.02, 10.1), 1.35, 2.5, CREAM, 8, 2.6, 0xd83a66, (.10, .04), 2, ((13, 11), (8, 4)), .9)
    return confection([
        Tower((-.25, 0, 0), ((-.4, 2.55), (1.5, 2.35), (2.1, 2.2), (2.5, 1.75), (4.7, 1.65), (5.3, 1.55), (5.7, 1.25), (7.6, 1.2), (8.0, 1.10), (8.3, .95), (9.7, 1.0), (10.5, 0)), (.05, -.02), 52, 1.4, .12,
              ((1.95, .38), (5.1, .34), (7.85, .28)), 1.06, (17, 9)),
        Lump((2.1, -1.0, .1), (1.2, 1.0, 1.2), .4, (.1, .1), 53, sides=((11, 5), (6, 3))),
        Lump((-2.3, .5, .1), (1.0, 1.0, .9), 1.4, (.1, -.2), 54, sides=((10, 4), (6, 2))),
    ], (-4.0, -3.2, -.45), (4.0, 3.2, 11.0), .034, 14, 9., .12,
        lambda rock: colonies.cover(rock, [(FRUIT[0], (1.7, 1.3, 1.)), (wafers(0xffd9e0), (2.4, 1.7)), (rock_sugar(APRICOT), (2.0, 1.5)), (macarons(RASPBERRY, MINT), (1.7, 1.3)), (canes(0xc81226, 0x18a070), (2.4, 1.8)), (BERRY[0], (1.5, 1.1)),
                                           (FRUIT[2], (1.4, 1.1)), (swirl(0xd83a66, toast=.4), (1.5, 1.2)), (rock_sugar(MINT), (1.7, 1.2)), (FRUIT[1], (1.4, 1.0)), (BERRY[1], (1.2, .9)), (FRUIT[3], (1.3, 1.))], 8, front=.05, steep=.0),
        k=.20, small=1.3, shade=2.5, own=[(crown, (-1.6, -1.8, 9.8), (2.4, 1.8, 12.9), .03)],
        layers=((.6, 1.1, (0xb8783c, 0xffdca8)), (3.3, 3.7, (0xa81846, 0xff7f9c)), (4.1, 4.35, (0xb8783c, 0xffdca8)), (6.4, 6.8, (0x0f7a62, 0x8ff0c8)), (8.8, 9.1, (0xb8783c, 0xffdca8))),
        icing=((2.05, 1.1, PINK), (5.25, 1.3, WHITE), (7.95, 1.0, GOLD), (10.0, 1.1, PINK)))


@model("ridge", near=0, far=0, pixels=512, look="sights", group="deep")
def ridge():
    """A piece of the wall that splits the way: 6.5 m long, 11.8 m high, thin. Every second one is turned around, then they make one wall."""
    return confection([
        Range((0, 0, 0), 2.75, ((-.6, .80), (1.4, .66), (4.2, .50), (7., .56), (10.4, .44)), (.95, .30), (.18, 2.8), 81, 1.15, .13, ((2.1, .26), (4.7, .28), (7.6, .26), (9.8, .20)), ((8, 2), (5, 1)), step=1.3),
    ], (-1.9, -4.1, -.55), (1.9, 4.1, 12.6), .034, 19, 10., .09,
        lambda rock: colonies.cover(rock, [(rock_sugar(APRICOT), (1.0, .8), 1), (wafers(0xffd9e0), (1.3, 1.0, .8)), (FRUIT[0], (1.0, .8, .6)), (rock_sugar(MINT), (1.1, .8)), (FRUIT[1], (.9, .7)), (BERRY[0], (.9, .7)), (macarons(MINT, RASPBERRY), (1.0,)),
                                           (FRUIT[3], (.9, .7)), (swirl(0xd83a66), (.9, .7)), (wafers(0xffe9b0), (1.2, .9)), (FRUIT[2], (.9, .7)), (rock_sugar(GRAPE), (1.0, .8))], 31, front=0., steep=-.45),
        k=.12, small=.95, shade=1.6, layers=((1.0, 1.5, (0xb8783c, 0xffdca8)), (3.3, 3.7, (0xa81846, 0xff7f9c)), (6.0, 6.5, (0xb8783c, 0xffdca8)), (8.6, 8.95, (0x0f7a62, 0x8ff0c8))),
        icing=((4.75, .8, PINK), (10.6, 2.6, WHITE)))


@model("pillar", near=0, far=0, pixels=512, look="sights", group="deep")
def pillar():
    """A lone stick of layered chocolate in the way, 2.6 m wide and 11.5 m high."""
    return confection([
        Tower((0, 0, 0), ((-.6, 1.25), (1.2, 1.05), (3.4, .80), (5.6, .88), (7.6, .76), (9.6, .92), (10.4, .94), (11.3, 0)), (.015, .01), 82, 1.1, .12, ((2.2, .30), (5.7, .30), (9.7, .28)), 1., (12, 7)),
    ], (-2.1, -2.1, -.55), (2.1, 2.1, 12.4), .032, 20, 10., .09,
        lambda rock: colonies.cover(rock, [(rock_sugar(RASPBERRY), (1.0, .8), 1), (FRUIT[1], (.9, .7)), (wafers(0xffd9e0), (1.1, .9)), (BERRY[0], (.9, .7)), (rock_sugar(MINT), (1.0, .8)), (FRUIT[3], (.9, .7)), (macarons(APRICOT, MINT), (.9,)), (FRUIT[0], (.9, .7))], 33, front=0., steep=-.2),
        k=.12, small=.95, shade=1.6, layers=((1.1, 1.6, (0xb8783c, 0xffdca8)), (3.8, 4.2, (0xa81846, 0xff7f9c)), (7.0, 7.5, (0xb8783c, 0xffdca8))), icing=((5.75, .9, GOLD), (10.4, 1.7, PINK)))
