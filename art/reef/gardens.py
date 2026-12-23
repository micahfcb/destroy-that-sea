"""Models made of colonies: single corals and sponges, and small reefs in one piece with one shared shade."""
import numpy as np

from colonies import Branches, Dome, Garden, Mound, Plate, Rose, Vase, Vases, antlers, fingers
from forge import Sculpt, model

SEA_ROSE, FLAME, HONEY = (0x7a1f5c, 0xf0506e, 0xffa99a), (0x8c2f4a, 0xff7a45, 0xfff0d0), (0xa8551e, 0xffa838, 0xffdf7a)


def grown(garden, lo, hi, voxel, reach, shade, **more):
    s, color, glow = garden.sculpt(lo, hi, voxel)
    return Sculpt(s, color, glow, reach=reach, shade=shade, near=garden.light(0), far=garden.light(1), **more)


@model("bush", near=0, far=0, pixels=384)
def bush():
    """A low hedge of many corals, shoulder to shoulder, tall ones behind. It has no visible foot: the outer ones stand in the sand."""
    g = Garden(
        Mound((1.02, .62, .26), (0xc43a78, 0xf08a4a), seed=4, sides=((12, 2), (7, 1)), at=(0, 0, -.14)),
        Dome((-.42, .16, .16), (.42, .38, .36), (0x123f6e, 0x1c9a8c), (0xb5326a, 0xf4644c, 0xffc06a), wave=19, seed=3, deep=.026, sides=((12, 3), (7, 2))),
        Branches(fingers((.36, .24, .06), 9, .46, .56, .080, 3), *SEA_ROSE, white=.035, sides=(5, 3), rows=(1, 1)),
        Rose((.10, -.34, .0), .40, .34, 0x43287e, 0xa265e2, 0xf0c8f4, turns=1.45, seed=.9, steps=((17, 4), (6, 2))),
        Branches(fingers((-.62, -.34, .0), 7, .32, .27, .066, 7, 1.), *HONEY, white=.03, sides=(5, 3), rows=(1, 1)),
        Vases([Vase((.86, .02, -.04), .62, .120, (.20, .06), seed=2, sides=(7, 4), rows=(0, .5, .94)), Vase((.98, -.20, -.04), .34, .10, (.25, -.20), seed=5, sides=(6, 3), rows=(0, .94))], 0x155a86, 0x46d6cc, 0xb8fff0, 0x0a2440),
        Dome((.62, -.40, .02), (.25, .23, .22), (0x8a5a1a, 0xc9962c), (0x9a7a1e, 0xe8cf3c, 0xfff58a), seed=6, deep=.018, sides=((9, 3), (6, 1)), kind="knobs"),
        Plate((-.02, .34, -.02), .40, .60, .08, (0x2b4f9c, 0x5aa0f0, 0xc9f0ff, 0x3b2c86), .12, .022, .08, (.05, -.12), 3, sides=((14, 2), (8, 1))),
        Dome((-.96, .02, -.02), (.26, .24, .24), (0x1b2f7a, 0x2f7ad0), (0x4a2f9a, 0x9a6cf0, 0xe0c0ff), seed=8, deep=.018, sides=((9, 3), (6, 1)), kind="stars"),
        Branches(fingers((-.20, -.62, -.02), 5, .24, .20, .055, 9, 1.), 0x9a2f7a, 0xff6fa0, 0xffc7d8, white=.03, sides=(4, 3), rows=(1, 1)))
    return grown(g, (-1.5, -1.05, -.14), (1.5, 1.05, .95), .0085, .035, .5)


@model("tubes", near=0, far=0, pixels=320)
def tubes():
    v = [Vase((.0, .14, -.02), 1.82, .235, (.07, .03), 6, seed=1, sides=(10, 5)), Vase((.44, -.08, -.02), 1.26, .225, (.24, -.08), 6, seed=2, sides=(9, 5)), Vase((-.42, .02, -.02), 1.05, .215, (-.24, -.04), 5, seed=3, sides=(9, 5)),
         Vase((.06, -.36, -.02), .72, .19, (.03, -.26), 5, seed=4, sides=(8, 4)), Vase((-.36, -.42, -.02), .42, .15, (-.25, -.25), 5, seed=5, sides=(6, 4)), Vase((.70, .30, -.02), .60, .16, (.3, .18), 5, seed=6, sides=(6, 4))]
    g = Garden(Mound((.92, .74, .28), (0x7a3fc0, 0xe0559a), seed=2, sides=((14, 2), (8, 1))), Vases(v, 0x43259a, 0xd277ee, 0xffb8e4), k=.07)
    return grown(g, (-1.3, -1.2, -.14), (1.5, 1.2, 2.05), .011, .05, .9, tint=0x7a5fc0)


@model("staghorn", near=0, far=0, pixels=320)
def staghorn():
    g = Garden(Branches(antlers(8, 5, .60, .088, .046, 2, .95), 0x6a1f62, 0xff6d4a, 0xffd08a, white=.075, cup=.05, k=.02, sides=(6, 3), rows=(3, 1)))
    return grown(g, (-1.6, -1.6, -.12), (1.6, 1.6, 1.9), .0115, .05, 1.0)
