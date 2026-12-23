"""Single stony corals. Each one follows how the real colony grows: domes fold, tables chase the light."""
from colonies import Branches, Dome, Garden, Mound, Plate, anemone
from forge import model
from gardens import grown


@model("brain", near=0, far=0, pixels=256)
def brain():
    g = Garden(Dome((0, .05, .22), (.95, .88, .72), (0x123f6e, 0x1c9a8c), (0xb5326a, 0xf4644c, 0xffc06a), 17, 2, .045, ((20, 6), (10, 3))),
               Dome((.72, -.42, .14), (.50, .48, .42), (0x1b2f7a, 0x2f7ad0), (0x4a2f9a, 0x9a6cf0, 0xe0c0ff), 22, 5, .035, ((13, 4), (7, 2)), "stars"),
               Dome((-.72, -.40, .08), (.40, .38, .32), (0x8a5a1a, 0xc9962c), (0x9a7a1e, 0xe8cf3c, 0xfff58a), 22, 6, .028, ((11, 3), (6, 2)), "knobs"))
    return grown(g, (-1.3, -1.2, -.2), (1.4, 1.2, 1.15), .0095, .06, .9)


@model("table", near=0, far=0, pixels=320)
def table():
    """Three tables over each other, thin at the rim, with a lawn of small fingers on top."""
    gold, rose = (0x96452f, 0xf0a038, 0xfff0b0, 0x5a2c6e), (0x8a2f5a, 0xf27a8a, 0xffe0c8, 0x4a2c7e)
    g = Garden(Plate((.0, .12, -.05), 1.20, 1.02, .27, gold, .13, .050, .06, (.05, -.05), 1, sides=((26, 3), (12, 2))),
               Plate((.62, -.42, -.05), .80, .56, .20, rose, .14, .042, .07, (.02, -.10), 2, sides=((20, 3), (10, 1))),
               Plate((-.70, -.36, -.05), .60, .30, .17, gold, .16, .036, .08, (-.06, -.06), 4, sides=((16, 2), (8, 1))), k=.05)
    return grown(g, (-1.6, -1.5, -.2), (1.7, 1.6, 1.6), .0105, .05, 1.2)


@model("anemone", near=0, far=0, pixels=256, group="later")
def anemone_pair():
    """A large anemone and its child on a low stone: soft arms with bright tips that bow outward, a home for clown fish."""
    g = Garden(Mound((.62, .54, .16), (0x7a3fc0, 0xe0559a), seed=6, sides=((11, 2), (7, 1))),
               Branches(anemone((-.06, .06, .08), .78, .62, 24, 3, .080), 0x8a1f5c, 0xf0688e, 0xffe6a8, white=.09, cup=.3, k=.02, sides=(5, 3), rows=(3, 1), rings=(1, 1)),
               Branches(anemone((.52, -.36, .0), .40, 0.34, 11, 5, .058), 0x1f6a8a, 0x5fe0c8, 0xf0fff0, white=.06, cup=.3, k=.015, sides=(4, 3), rows=(2, 1), rings=(1, 1)))
    return grown(g, (-1.25, -1.2, -.14), (1.25, 1.2, 1.15), .009, .05, .6)

