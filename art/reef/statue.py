"""The Keeper of the Tides: a stone giant up to the hips in sand, asleep for a very long time. Beard and hair are waves, the
crown is broken, one hand still holds up a bowl in which corals burn in the dark. The other hand lies in the sand."""
import numpy as np

import colonies
from colonies import COOL, SUNNY, WARM, Garden
from forge import Sculpt, model, reduced
from light import together
from mesh import Surface, join
from sdf import F, carve, egg, fbm, limb, limbs, matrix, melt, noise, smooth, vec, warp
from stones import chiselled, overgrow, weathered

LEAN = matrix(.10, -.10, .16)


def sticks(lines):
    """[(places, thickness)] as one list of sticks for `limbs`."""
    a = np.concatenate([np.asarray(l)[:-1] for l, r in lines]).astype(F)
    b = np.concatenate([np.asarray(l)[1:] for l, r in lines]).astype(F)
    return a, b, np.concatenate([np.asarray(r)[:-1] for l, r in lines]).astype(F), np.concatenate([np.asarray(r)[1:] for l, r in lines]).astype(F)


def lock(start, down, out, long, thick, curl, steps=12):
    """A strand of hair that falls in waves and ends in a curl."""
    t = np.linspace(0, 1, steps)
    x = start[0] + out * long * t + .16 * curl * np.sin(t * 7) * (.4 + t)
    y = start[1] - .30 * np.sin(t * 2.4) + down[1] * t
    z = start[2] - long * t
    end = smooth(.72, 1, t)
    x, z = x + curl * .42 * np.sin(end * 3.6), z + .34 * (1 - np.cos(end * 3.6))
    return np.stack([x, y, z], 1), thick * (1 - .55 * t)


BEARD = sticks([lock((x, -1.02 + .5 * abs(x), 6.45 - .10 * abs(x)), (0, -.05 - .12 * (1 - abs(x))), x * .22, 2.55 - 1.0 * abs(x), .27, (-1 if x < 0 else 1) * (1 if i % 2 else .7)) for i, x in enumerate((-.86, -.52, -.17, .17, .52, .86))])
HAIR = sticks([lock((s * 1.02, y, 7.85), (0, .35), s * .16, 2.5 - .3 * i, .33, s) for s in (-1, 1) for i, y in enumerate((-.25, .30, .85))])
FACE_EDGE = sticks([(np.array([[-.92, -.98, 7.62], [-.50, -1.27, 7.74], [-.10, -1.30, 7.56]]), [.09, .17, .13]), (np.array([[.92, -.98, 7.62], [.50, -1.27, 7.74], [.10, -1.30, 7.56]]), [.09, .17, .13])])
MOUSTACHE = sticks([(np.array([[0, -1.36, 6.84], [s * .35, -1.36, 6.72], [s * .78, -1.12, 6.62], [s * 1.12, -.86, 6.80]]), [.13, .17, .12, .05]) for s in (-1, 1)])
#: The points of the crown: tall, short, broken.
CROWN = sticks([(np.array([[1.10 * np.sin(a), -.05 - 1.10 * np.cos(a), 8.35], [1.36 * np.sin(a), -.05 - 1.36 * np.cos(a), 8.35 + h]]), [.24, w]) for a, h, w in [(-2.5, .5, .20), (-1.75, 1.15, .07), (-1.05, 1.35, .06), (-.42, .55, .19), (.18, 1.75, .06), (.80, 1.40, .06), (1.45, .40, .20), (2.15, 1.1, .07), (2.9, .9, .08)]])
ARM = sticks([(np.array([[2.05, .0, 4.35], [3.45, -.55, 3.75], [3.72, -1.25, 5.60]]), [.92, .68, .46])])
GRIP = sticks([(np.array([[3.72 + .30 * np.cos(a), -1.25 + .30 * np.sin(a), 5.6], [3.72 + .95 * np.cos(a), -1.25 + .95 * np.sin(a), 6.05], [3.72 + 1.22 * np.cos(a), -1.25 + 1.22 * np.sin(a), 6.62]]), [.24, .20, .13]) for a in (-2.6, -1.9, -1.2, -.5, 1.2)])
#: The lost hand, palm up in the sand.
HAND = sticks([(np.array([[-3.1 + .30 * i, -2.75 - .05 * i, .12], [-3.35 + .42 * i, -3.45 - .08 * i, .38 + .1 * (i == 1)], [-3.40 + .46 * i, -3.72, .95 + .15 * (i == 1)]]), [.23, .19, .13]) for i in range(4)] + [(np.array([[-3.2, -2.2, .1], [-3.85, -2.6, .45], [-3.95, -2.95, .85]]), [.26, .20, .14]), (np.array([[-2.5, -1.6, -.1], [-2.65, -2.4, .02]]), [.42, .52])])


def bowl(p):
    """The bowl in the raised hand."""
    q = p - vec(3.72, -1.25, 6.0)
    rho, z = np.hypot(q[:, 0], q[:, 1]), q[:, 2]
    r = 1.42 * np.sqrt(np.clip(z / 1.05, .02, 1.1))
    shell = np.maximum(np.abs(rho - r + .12) - .13, z - 1.05)
    return np.maximum(np.minimum(shell, np.maximum(rho - r, z - .72)), -z - .05) * .75


def field(p):
    q = p @ LEAN
    head = melt(egg(q, (0, -.10, 7.35), (1.10, 1.14, 1.36)), egg(q, (0, -.42, 6.65), (.80, .80, .72)), .35)
    head = melt(head, limbs(q, *FACE_EDGE, .08, 1.5)[0], .10)
    head = melt(head, limb(q, (0, -1.22, 7.56), (0, -1.52, 7.02), .11, .23), .12)
    for s in (-1, 1):
        head = melt(head, egg(q, (s * .47, -.96, 6.98), (.36, .34, .30)), .16)  # cheek
        head = melt(head, egg(q, (s * .46, -1.02, 7.36), (.29, .20, .19)), .04)  # closed eye
        head = np.maximum(head, -limb(q, (s * .26, -1.26, 7.27), (s * .70, -1.10, 7.27), .035, .030))
    head = melt(head, limb(q, (-.20, -1.20, 6.52), (.20, -1.20, 6.52), .11, .11), .06)
    head = melt(head, limbs(q, *MOUSTACHE, .05, 1.5)[0], .04)
    band = np.hypot(np.hypot(q[:, 0], q[:, 1] + .05) - 1.13, (q[:, 2] - 8.28) * .55) - .17
    head = melt(melt(head, band, .05), limbs(q, *CROWN, .05, 2.)[0], .08)
    hair = melt(limbs(q, *HAIR, .06, 2.)[0], limbs(q, *BEARD, .05, 2.)[0], .05)
    # The body: a heavy chest under a cloak whose folds run from the shoulder to the hip.
    fold = np.sin(q[:, 0] * 2.6 + q[:, 2] * 1.9 + .8 * noise(q, 2.2, 3)) * smooth(4.9, 3.6, q[:, 2])
    body = melt(egg(q, (0, .15, 3.1), (2.15, 1.35, 2.3)), limb(q, (-1.75, .15, 4.35), (1.75, .15, 4.35), .82, .82), .7)
    body = melt(body, limb(q, (0, .3, -1.), (0, .2, 2.4), 2.25, 1.75), .8) - .17 * fold * np.abs(fold) ** .5
    body = melt(body, limb(q, (0, .05, 4.6), (0, -.05, 6.3), .78, .70), .3)
    # Belt with a round clasp, and a shell on the shoulder that kept its arm.
    around_, rho = np.arctan2(q[:, 0], -q[:, 1]), np.hypot(q[:, 0], q[:, 1] - .15)
    tilt = q[:, 2] - 1.55 - .18 * np.sin(around_ + .6)
    body = np.where(np.abs(tilt) < .30, melt(body, np.maximum(body - .13, np.abs(tilt) - .20), .05), body)
    clasp = q - vec(.15, -1.95, 1.62)
    r, turn_ = np.hypot(clasp[:, 0], clasp[:, 2]), np.arctan2(clasp[:, 2], clasp[:, 0])
    body = melt(body, np.maximum(r - .56, np.abs(clasp[:, 1]) - .24 - .06 * np.cos(turn_ + r * 14)) * .8, .05)
    cap = q - vec(2.05, -.05, 4.70)
    ray = np.arctan2(cap[:, 0] + 1.1, -cap[:, 1])
    body = melt(body, egg(cap, (0, 0, 0), (1.22, 1.12, .80)) - .06 * np.cos(ray * 15), .06)
    stump = np.maximum(limb(q, (-1.9, .1, 4.35), (-3.3, -.35, 3.0), .92, .74), -(q[:, 2] - 3.55 - .5 * (q[:, 0] + 2.6)) - .25 * noise(q, .8, 8))
    arm = melt(melt(limbs(q, *ARM, .3, 4.)[0], stump, .1), limbs(q, *GRIP, .08, 2.)[0], .15)
    ring = np.hypot(np.hypot(q[:, 0] - 3.62, q[:, 1] + .98) - .60, q[:, 2] - 4.95) - .13
    d = melt(melt(body, arm, .4), np.minimum(ring, bowl(q)), .06)
    d = melt(melt(d, hair, .10), head, .10)
    d = melt(d, limbs(p, *HAND, .12, 2.)[0], .03)
    # Time has eaten at it.
    return (d * .9 - .055 * chiselled(p, 1.3, 1., 5) - .02 * noise(p, .8, 3)).astype(F)


def face_first(p):
    """The face twice as large as it is, so that the light shape keeps more of it."""
    middle = vec(0, -.7, 7.1) @ LEAN.T
    away = p - middle
    r = np.linalg.norm(away, axis=1, keepdims=True)
    return (middle + away * np.where(r < 1.5, 2.3, (r + 1.95) / np.maximum(r, 1e-6))).astype(F)


@model("statue", near=0, far=0, pixels=640, look="sights", group="deep")
def statue():
    bare = Surface(*carve(field, (-4.8, -4.6, -.45), (6.2, 3.2, 11.2), .036, slack=1.9)).whole(.004)
    plain = Surface(bare.p.copy(), bare.faces).smooth(2)
    near, far = reduced(plain, 2700, 520, .10, 640, stress=face_first)
    at = lambda x, y, z: tuple(vec(x, y, z) @ LEAN.T)
    spots = [(at(3.72, -1.25, 6.75), 1.7, SUNNY[0], 0.), (at(4.3, -1.7, 6.9), 1.1, WARM[1], .1), (at(3.1, -1.5, 6.9), 1.0, COOL[1], .1), (at(3.8, -.6, 6.9), 1.2, WARM[2], .1),
             (at(-1.9, -.4, 5.1), 1.7, SUNNY[2], .1), (at(-1.2, -.9, 4.6), 1.0, WARM[0], .4), (at(-2.6, -.4, 4.4), 1.0, COOL[0], .3), (at(.9, .3, 8.9), 1.1, COOL[2], .1),
             (at(1.2, -.9, 5.0), .9, WARM[3], .3), (at(-1.6, -1.6, 1.3), 1.3, WARM[0], .5), (at(1.5, -1.8, .8), 1.4, COOL[3], .5), (at(.4, -2.1, .5), 1.0, WARM[1], .5), (at(-2.3, -1.2, .4), 1.3, SUNNY[0], .3), (at(2.2, -1.0, .3), 1.3, SUNNY[3], .2)]
    kinds = colonies.settle(bare, spots, 3, 1.05)
    color, glow = overgrow(weathered(bare, 3, .9), 3, 10., turf=.42, crust=.34, stone=((0, 0x3f4f7a), (.28, 0x6b7f9a), (.55, 0xa9b3a8), (.78, 0xe6d9b4), (1, 0xfff4d2)))
    parts = [(bare, dict(color=color, glow=glow))]
    for c in kinds:
        s, more, shine = Garden(c).sculpt(*c.box(), min(.028, c.size * .0135))
        parts.append((s, dict(color=more, glow=shine)))
    s, extra = join(parts)
    return Sculpt(s, extra["color"], extra["glow"], reach=.10, shade=2.2, near=together([near] + [c.light(0) for c in kinds]), far=together([far] + [c.light(1) for c in kinds]))
