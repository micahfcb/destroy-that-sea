"""What the fire under the sea builds: a chimney of minerals, and a round bomb of lava whose skin has burst."""
import numpy as np

from basalt import painted, veins
from forge import Sculpt, model
from light import dome, together
from mesh import Surface
from paint import lay, ramp
from sdf import F, carve, cells, fbm, length, melt, noise, smooth, trace, vec, warp
from stones import Tower


@model("chimney", near=0, far=0, pixels=512, look="stone", group="rocks")
def chimney():
    """A black smoker: one tall flue with collars of old crust, two lesser ones that lean on it, a glowing mouth on top."""
    flues = [
        Tower((0, 0, 0), ((-.4, 1.18), (.9, .98), (2.6, .74), (4.4, .80), (6.2, .66), (8.2, .72), (9.8, .58), (11.3, .66), (11.9, 0)), (.006, .0), 61, .85, .10, ((1.7, .16), (4.7, .22), (8.0, .20), (10.9, .22)), 1.0, (12, 7)),
        Tower((-.62, -.42, 0), ((-.4, .66), (2., .52), (4.2, .46), (5.6, .50), (6.1, 0)), (-.012, -.01), 62, .7, .07, ((2.9, .20), (5.3, .16)), 1.0, (9, 5)),
        Tower((.58, .44, 0), ((-.4, .62), (1.4, .5), (3., .46), (3.5, 0)), (.03, .02), 63, .7, .07, ((2.4, .18),), 1.0, (9, 5)),
    ]
    mouths = [((.07, 0), 11.95, .34), ((-.69, -.48), 6.15, .23), ((.68, .5), 3.55, .22)]

    def field(p):
        d = flues[0].field(p)
        for f in flues[1:]:
            d = melt(d, f.field(p), .16)
        # Drops of mineral sit all over the flue.
        d = d - .075 * (1 - smooth(.10, .55, cells(warp(p, .8, .1, 3), .42, 5)[0])) * smooth(-.25, .2, noise(p, 1.3, 7))
        for (x, y), z, r in mouths:
            d = np.maximum(d, -(length((p - vec(x, y, z)) * vec(1, 1, .45)) - r))
        return d.astype(F)
    s = Surface(*carve(field, (-1.9, -1.9, -.38), (1.9, 1.9, 12.3), .03, 1.8)).whole()
    s.push(.012 * fbm(s.p, .2, 3, 4) - .010 * (1 - smooth(.12, .42, cells(s.p, .08, 6)[0])))
    hot = .85 * veins(s, .95, smooth(-.1, .2, noise(s.p, 1.9, 12) + .5 * smooth(3., .3, s.p[:, 2])), 8)
    s.push(-.035 * smooth(.3, .8, hot))
    for (x, y), z, r in mouths:
        hot = np.maximum(hot, 1 - smooth(r * .95, r * 1.12, length((s.p - vec(x, y, z)) * vec(1, 1, .45))))
    color, glow = painted(s, 11., hot, 12, .04, .7)
    # Rust and pale salts tell a chimney from the columns.
    rust = smooth(.05, .4, fbm(s.p * vec(1, 1, .5), .9, 3, 22)) * (1 - smooth(.05, .3, glow))
    color = lay(color, 0x70403a, rust * .6)
    return Sculpt(s, color, glow, reach=.11, tint=0x54407e, shade=1.0, near=together([f.light(0) for f in flues]), far=together([f.light(1) for f in flues]))


@model("bomb", near=0, far=0, pixels=320, look="stone", group="rocks")
def bomb():
    """A ball of lava, one metre in radius: thick black plates that drift apart, and the fire between them on every side."""
    def plates(p):
        return cells(warp(p, .9, .12, 3), .82, 15, .95)

    def field(p):
        one, two, name = plates(p)
        d = length(p * vec(1, 1, 1.06)) - .92 - .11 * (name - .5) - .05 * fbm(p, .5, 2, 4)
        return (d + .15 * (1 - smooth(.03, .17, two - one))).astype(F)
    s = Surface(*carve(field, (-1.3,) * 3, (1.3,) * 3, .014, 2.)).whole()
    one, two, _ = plates(s.p)
    hot = 1 - smooth(.035, .14, two - one)
    s.push(.010 * fbm(s.p, .14, 3, 6) * (1 - hot) - .012 * (1 - smooth(.1, .4, cells(s.p, .1, 6)[0])) * (1 - hot))
    color, glow = painted(s, 9., np.zeros(len(s.p)), 3, .06, .8)
    # Hotter than the veins of the scenery: this one hurts.
    color, glow = lay(color, ramp(hot, (0, 0xd8300c), (.45, 0xff7a14), (1, 0xffd86a)), smooth(.02, .3, hot)), hot
    def half(up, sides, rings):
        def place(t, a):
            b = t * np.pi / 2
            way = np.stack([np.sin(b) * np.cos(a), np.sin(b) * np.sin(a), up * np.cos(b)], -1).astype(F)
            return trace(field, np.zeros((len(way), 3), F), way, 2.)
        return dome(place, rings, sides, flip=up < 0)
    light = [together([half(1, n, k), half(-1, n, k)]) for n, k in ((18, 6), (10, 3))]
    return Sculpt(s, color, glow, reach=.13, ground=False, shade=.4, tint=0x54407e, floor=-9, near=light[0], far=light[1])
