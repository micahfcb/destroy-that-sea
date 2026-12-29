"""The ground of the pirate harbor: an island with a carved whale above its gate, piers, rope bridges, sails that are roofs, and
strings of lanterns. The ships that are its houses are the ones from the sea, the game puts them here (pirateTown.ts).
Water at z = 0, the front at y = 0 looks to -y, 90 m wide."""
import numpy as np

import mesh
import trim
from kit import curve, unit
from sdf import F, carve, egg, fbm, limb, melt, mix, noise, smooth
from ships import CREAM, RED, TEAL, model

PLUM, STONE, SAND, MOSS = np.array([.040, .025, .070]), np.array([.13, .080, .11]), np.array([.20, .12, .09]), np.array([.03, .065, .05])
CEDAR, BELLY = np.array([.14, .42, .38]), np.array([.67, .44, .24])
WARM = np.array([1.0, .62, .30])
#: Colors are linear light here: 0.2 is a middle gray.
#: Where lanterns hang: x, y, z. Their light is painted on the rock.
LAMPS = []


def shelf(x, y):
    """Height of the land: three steps up to the back, lower toward both ends, and a harbor basin in the middle."""
    edge = np.abs(x) + 2.5 * np.sin(y * .22 + x * .1)
    up = 2.3 * smooth(1., 3.5, y + 1.2 * np.sin(x * .33)) + 5.6 * smooth(15., 18.5, y + 1.6 * np.sin(x * .27 + 1)) + 6.4 * smooth(27, 31, y + 2 * np.sin(x * .21 + 2))
    up = up * (1 - .65 * smooth(26, 46, edge)) * (1 - smooth(43, 51, edge))
    basin = smooth(8.5, 5.5, np.abs(x)) * smooth(19, 15, y)
    return up * (1 - basin) - 3. * basin - 3.4 * smooth(42, 52, edge) - 3. * smooth(3., -1., y)


def whale(p):
    """Broad nose, swept flippers, and flukes raised behind the crown."""
    head = melt(egg(p, (0, 20, 13.6), (10.2, 9.2, 7.8)),
                egg(p, (0, 13.8, 10.1), (9.25, 5.4, 5.1)), 1.9)
    head = melt(head, limb(p, (0, 22, 14), (0, 25, 22.2), 5.1, 1.9), 1.5)
    for side in (-1, 1):
        head = melt(head, egg(p, (side * 9.1, 16.3, 8.3), (4.4, 2.3, 1.75)), 1.6)
        head = melt(head, egg(p, (side * 2.9, 25, 23), (3.9, 1.7, 1.4)), .85)
        head = melt(head, limb(p, (side * 3.5, 25, 23), (side * 6.9, 24.6, 25), 1.65, .48), .7)
    return head


def rock(p):
    x, y, z = p.T
    head = whale(p)
    d = melt((z - shelf(x, y)) * .62, head, 1.4)
    # The arch makes the smile read from the water and leaves the pier clear.
    gate = np.maximum(np.abs(x) - 4.3, z - 5.1 - .6 * np.sqrt(np.clip(1 - (x / 4.4) ** 2, 0, 1)))
    d = np.maximum(d, -np.maximum(gate, y - 30))
    rough = .55 - .43 * smooth(2, -1, head)
    return d + rough * noise(p, 3.4, 3) * smooth(1.5, 0, np.abs(d)) + .15 * noise(p, 1.3, 4)


def front(x, z):
    """Find the face so the sculpted details meet it cleanly in both levels."""
    y = np.linspace(6, 20, 141)
    return y[np.argmax(rock(np.stack([x + 0 * y, y, z + 0 * y], 1)) < 0)]


def figurehead(k):
    for side in (-1, 1):
        x, z = side * 5.05, 11.5
        y = front(x, z) - .18
        k.ball((x, y, z), (1.28, .70, 1.45), "paint", k.pick(9, 5), k.pick(16, 9), (.88, .72, .52))
        k.ball((x - side * .28, y - .62, z + .01), (.68, .24, .84), "paint", k.pick(8, 5), k.pick(14, 8), (.035, .072, .072))
        k.ball((x - side * .46, y - .83, z + .35), (.24, .16, .27), "paint", 4, 8, (1., .9, .73))
        xs = np.linspace(4.12, 7.9, k.pick(15, 8))
        zs = 5.35 + 2.45 * ((xs - 4.12) / 3.78) ** 1.4
        k.pole([(side * a, front(side * a, b) - .22, b) for a, b in zip(xs, zs)],
               np.linspace(.19, .11, len(xs)), "beam", k.pick(6, 4), (.34, .22, .19))
        # Hide the light source in a real lantern at either side of the gate.
        lamp = (side * 5.35, front(side * 5.35, 5.5) - .85, 5.45)
        k.pole([(lamp[0], lamp[1] + 1.42, 5.65), (lamp[0], lamp[1], 5.65), lamp],
               .12, "gold", k.pick(6, 4))
        with k.at(*lamp):
            k.lamp(1.65)
        LAMPS.append(np.array(lamp) - [0, 0, .87])


def island(k):
    p, faces = carve(rock, (-56, -3, -3.4), (56, 44, 29), .62, 2.2)
    a, b, c, d = faces.T
    tri = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
    tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 0] != tri[:, 2])]
    # Nobody sees the back of the mountain, nor what lies deep in the water.
    m = p[tri].mean(1)
    n = np.cross(p[tri[:, 1]] - p[tri[:, 0]], p[tri[:, 2]] - p[tri[:, 0]])
    tri = tri[((n[:, 1] < .5 * np.linalg.norm(n, axis=1)) | (n[:, 2] > .6 * np.linalg.norm(n, axis=1))) & (m[:, 2] > -2.6) & (m[:, 1] < 41)]
    # The face is the heart of the picture and keeps more triangles.
    face = (np.abs(m := p[:, 0]) < 11) & (p[:, 1] < 24)
    tri = mesh.fewer(p, tri, k.pick(3690, 900), (face * .4)[:, None].astype(F))
    used, tri = np.unique(tri, return_inverse=True)
    p, tri = p[used], tri.reshape(-1, 3)
    n = np.zeros_like(p)
    big = np.cross(p[tri[:, 1]] - p[tri[:, 0]], p[tri[:, 2]] - p[tri[:, 0]])
    for i in range(3):
        np.add.at(n, tri[:, i], big)
    n = unit(n)
    x, y, z = p.T
    carved = smooth(1.4, -.8, whale(p)) * smooth(2.2, 5, z)
    c = mix(PLUM, STONE, smooth(-.2, .8, n[:, 2] + .5 * noise(p, 5, 7))[:, None])
    c = mix(c, SAND, (smooth(.75, .95, n[:, 2]) * (1 - carved) * smooth(9, 1, z))[:, None])
    c = mix(c, MOSS, (.7 * smooth(.6, .9, n[:, 2]) * smooth(5, 9, z) * (1 - carved))[:, None])
    # Painted cedar over warmer exposed boards, with grain following the sweep of the chin.
    bend = z - .038 * x ** 2
    grain = .88 + .13 * np.cos(bend * 4 + 2.4 * noise(p, 3.4, 21)) + .13 * noise(p, 2.6, 9)
    wood = mix(CEDAR, BELLY, smooth(9.9, 8.65, bend)[:, None])
    c = mix(c, wood * grain[:, None], carved[:, None])
    c = mix(c, c * .35, smooth(.6, -.6, z)[:, None])
    for lx, ly, lz in LAMPS:
        far = np.sqrt((x - lx) ** 2 + (y - ly) ** 2 + ((z - lz) * .8) ** 2)
        c = c + (WARM * c * .9 + WARM * .06) * (np.exp(-far / 2.6))[:, None]
    # One quiet spot of the painted boards is the skin of the stone: it is pale and shines a little.
    uv = np.tile([.5605, trim.at("paint", .5)], (len(p), 1))
    k.raw(p, n, uv, np.clip(c, 0, 1), tri)


def bridge(k, a, b, sag=1.3, wide=.75):
    """A rope bridge with a rail of rope on both sides."""
    a, b = np.array(a, float), np.array(b, float)
    n = k.pick(8, 4)
    t = np.linspace(0, 1, n)
    line = a + (b - a) * t[:, None] - np.array([0, 0, 1.]) * (sag * 4 * t * (1 - t))[:, None]
    off = unit(np.cross(b - a, [0, 0, 1.])) * wide
    long = np.linalg.norm(b - a) * t
    k.grid(np.stack([line - off, line + off]), "planks", (long * 1.5)[None], np.array([[0], [.74]]), (.95, .74, .60))
    k.grid(np.stack([line - off, line + off]) - [0, 0, .08], "planks", (long * 1.5)[None], np.array([[0], [.74]]), (.5, .34, .36), flip=True)
    for s in (-1, 1):
        k.pole(line + s * off + [0, 0, 1.0], .07, "rope", 3, (1., .86, .7), ends=(False, False))
        for i in range(1, n - 1, k.pick(1, 9)):
            k.pole([line[i] + s * off, line[i] + s * off + [0, 0, 1.]], .04, "rope", 3, (1., .86, .7), ends=(False, False))
    for i in range(1, n - 1, 2):
        LAMPS.append(line[i] - off + [0, -.1, 1.2])


def string(k, a, b, sag=1.6, count=7):
    """A rope with small lanterns."""
    a, b = np.array(a, float), np.array(b, float)
    t = np.linspace(0, 1, count + 2)
    line = a + (b - a) * t[:, None] - np.array([0, 0, 1.]) * (sag * 4 * t * (1 - t))[:, None]
    k.pole(line, .045, "rope", 3, (.8, .62, .56), ends=(False, False))
    for q in line[1:-1]:
        with k.at(*q):
            # Too many for real lanterns: a drop of light is enough.
            k.ball((0, 0, -.3), (.2, .2, .28), "window", k.pick(3, 2), k.pick(5, 4), (1., .92, .7), v=np.linspace(.42, .58, k.pick(4, 3)))
        LAMPS.append(q - [0, 0, .4])


def canopy(k, x, y, z, w, d, color, lean=.9):
    """A sail as a roof: it hangs between four poles, and the lamp under it shines through the cloth."""
    n = k.pick(5, 3)
    u, v = np.meshgrid(np.linspace(-1, 1, n), np.linspace(-1, 1, n))
    top = z + 2.5 + lean * (v + 1) / 2 - .75 * (1 - np.abs(u) ** 2) * (1 - v ** 2) - .18 * np.abs(np.sin(u * 4.7)) * (v < -.9)
    p = np.stack([x + u * w / 2, y + v * d / 2, top], -1)
    stripe = ((np.arange(n) % 2)[None, :, None] > 0)
    c = np.where(np.broadcast_to(stripe, p.shape), np.array(CREAM), np.array(color))
    k.grid(p, "sail", (u + 1) * w * .5, (v + 1) / 2, c)
    k.grid(p - [0, 0, .05], "sail", (u + 1) * w * .5, (v + 1) / 2, np.clip(c * [1., .8, .6], 0, 1), flip=True)
    for i, j in ((0, 0), (0, -1), (-1, 0), (-1, -1)):
        k.pole([[p[i, j, 0], p[i, j, 1], z - .8], p[i, j] + [0, 0, .3]], .11, "beam", k.pick(5, 3), (.95, .76, .66))
    # Goods on a table, and the lamp.
    k.box((x, y, z + .45), (w * .36, .45, .45), "planks", (1., .74, .5), skip="z")
    if not k.level:
        for i in range(4):
            k.ball((x + (i - 1.5) * w * .19, y - .1, z + 1.02), .24, ("coins", "growth", "gold", "coins")[i], 3, 6, (1., .92, .8))
    with k.at(x, y - .3, z + 2.35):
        k.lamp(.95)
    LAMPS.append(np.array([x, y - .4, z + 1.8]))


def pier(k, x, y0, y1, z=1.7, wide=1.9):
    n = int((y1 - y0) / 1.0)
    y = np.linspace(y0, y1, n + 1)
    k.grid(np.stack([np.stack([0 * y + x - wide, y, 0 * y + z], 1), np.stack([0 * y + x + wide, y, 0 * y + z], 1)], 0).transpose(1, 0, 2)[:, :, :], "planks", np.array([[0, 2 * wide]]), (np.arange(n + 1) % 2 * .98 + .01)[:, None], (1., .80, .66))
    k.grid(np.array([[(x - wide, y0, z - .5), (x + wide, y0, z - .5)], [(x - wide, y0, z), (x + wide, y0, z)]]), "beam", np.array([[0, 2 * wide]]), np.array([[0], [1]]), (.9, .7, .6))
    for s in (-1, 1):
        k.box((x + s * wide, (y0 + y1) / 2, z - .16), (.14, (y1 - y0) / 2, .2), "beam", (.9, .68, .58))
        for i, q in enumerate(np.arange(y0 + .3, y1, k.pick(3.2, 6.4))):
            k.pole([(x + s * (wide + .1), q, -2.4), (x + s * (wide + .05), q, z + 1.0 + .5 * (i % 2))], .2, "beam", k.pick(6, 4), (.86, .66, .60))
            if i % 2 == 0:
                k.pole([(x + s * (wide + .05), q, z + 1.0), (x + s * (wide + .05), q, z + 3.0)], .08, "beam", 4, (.9, .7, .6))
                with k.at(x + s * (wide + .05), q, z + 3.1):
                    k.lamp(1.)
                LAMPS.append(np.array([x + s * (wide + .05), q, z + 2.6]))


def boat(k, x, y, yaw, color):
    """A rowing boat, 4.4 m long."""
    with k.at(x, y, .1, yaw=yaw):
        s = np.linspace(-1, 1, k.pick(7, 4))
        half = .85 * np.clip(1 - np.abs(s) ** 2.6, 0, 1) ** .7
        for side in (-1, 1):
            rail = np.stack([side * half, s * 2.2, .55 + .4 * s ** 2], 1)
            keel = np.stack([side * half * .35, s * 1.8, -.25 + .3 * s ** 2], 1)
            k.grid(np.stack([keel, rail]), "paint", (s * 2)[None], np.array([[0], [1]]), color, flip=side > 0)
            k.grid(np.stack([keel, rail]), "planks", (s * 2)[None], np.array([[0], [.5]]), (.8, .58, .46), flip=side < 0)
            k.pole(rail, .07, "beam", 4, (1., .82, .68))
        k.box((0, .3, .35), (.7, .18, .05), "planks", (1., .8, .64))


def wet_sand(k):
    """The strip of beach before the quay. The floor of the sea rises here (floorAt in src/scene/water/land.ts), and this lies
    just on it: wet, dark, and with the light of the lanterns in long stripes."""
    x, y = np.linspace(-98, 98, k.pick(81, 41)), np.array([-14., -11, -8, -4, 0, 5])
    rise = smooth(-46, -2, y)
    p = np.stack([np.stack([x, 0 * x + b, 0 * x + .13 + h + .05 * np.sin(x * .7 + b)], 1) for b, h in zip(y, -11.3 * (1 - rise) + .9 * rise)])
    lit = np.zeros(p.shape[:2])
    for lx, ly, lz in LAMPS:
        lit = np.maximum(lit, np.exp(-((p[..., 0] - lx) / 1.7) ** 2) * np.exp(-np.abs(p[..., 1] - ly + 4) / 9) * np.exp(-max(lz - 4, 0) / 5))
    lit = np.maximum(lit, .9 * np.exp(-(p[..., 0] / 3.6) ** 2)) * smooth(-13, -6, p[..., 1])
    c = mix(np.array([.040, .018, .055]), np.array([.55, .19, .055]), lit[..., None] * .85)
    k.grid(p, "paint", np.full((1, len(x)), .5605 * trim.LONG), np.full((len(y), 1), .5), c)


@model("harbor")
def harbor(k):
    LAMPS.clear()
    pier(k, -13.5, -17, 5)
    pier(k, 12.5, -13, 5)
    pier(k, 0, 6, 30, 1.3, 1.5)
    boat(k, -9.6, -9, .3, RED)
    boat(k, 8.6, -8, -.5, TEAL)
    boat(k, 17.5, -4, .9, CREAM)
    boat(k, -18.4, -3, -.8, TEAL)
    for x, y, z, w, d, c in ((-10.5, 7, 2.3, 4.6, 3.6, RED), (-25.5, 6, 2.3, 5.2, 4., TEAL), (-34.5, 7.4, 2.2, 4.4, 3.6, RED), (10.8, 7.2, 2.3, 4.4, 3.6, TEAL), (21.2, 6., 2.3, 5., 4., RED), (36.5, 8, 2.0, 4.6, 3.6, TEAL), (-13.5, 19.5, 7.9, 4.6, 3.4, TEAL), (14.2, 19.6, 7.9, 4.6, 3.4, RED), (-20, 31, 14.2, 5., 3.4, RED), (18.5, 31.4, 14.2, 5., 3.4, TEAL)):
        canopy(k, x, y, z, w, d, c)
    bridge(k, (-7.8, 13.5, 11.6), (-17.6, 15.5, 11.2))
    bridge(k, (7.8, 13.5, 11.6), (17.4, 16., 11.8))
    bridge(k, (-5.5, 24., 20.4), (-21, 30, 18.2), 2.)
    bridge(k, (5.5, 24., 20.4), (23, 28, 19.4), 2.)
    bridge(k, (-23, 18, 9.6), (-34, 19, 8.6))
    bridge(k, (25, 18, 9.4), (36, 18.5, 8.4))
    string(k, (-9.6, 4.5, 11.2), (-27, 6, 9.6), 2.2, 7)
    string(k, (9.8, 4.5, 11.2), (27.5, 6, 9.8), 2.2, 7)
    string(k, (-27, 6, 9.2), (-42, 6, 5.0), 1.6, 6)
    string(k, (27.5, 6, 9.2), (43, 7, 5.0), 1.6, 6)
    # The pennant rides above the whale.
    k.pole([(0, 22, 21), (0, 22, 32)], [.24, .14], "beam", k.pick(7, 4), (1., .84, .74))
    x = np.linspace(.15, 6.2, k.pick(8, 4))
    for flip in (False, True):
        wave = .55 * np.sin(x * 1.25) * x / 6
        p = np.stack([np.stack([x, 21.9 + wave, z - .1 * x + 0 * x], 1) for z in (28., 31.8)])
        k.grid(p, "paint", x[None], np.array([[0], [1]]), np.array(RED) * [.9, .6, .7], flip=flip)
    k.card((3.0, 21.9 + .55 * np.sin(3.75) * .5 - .28, 29.6), (1, -.12, -.1), (0, 0, 1), 3.2, 3.2, trim.ROUND, (1., .9, .75), inside=.05)
    figurehead(k)
    island(k)
    wet_sand(k)
