"""The surfaces of everything that was once a ship, as rows in one picture: planks, a round beam, carved gold, rope, iron,
sailcloth, windows, painted boards, growth, coins. Each row repeats along the ship, so a hull of any length stays sharp.
Six metres of planks are as wide as the picture. Rows are written with the top row first."""
import numpy as np

from paint import hexed, lay, ramp, srgb
from sdf import F, mix, smooth

SIZE, GAP = 1024, 8
#: Name and height in pixels, from the top.
ROWS = [("planks", 256), ("beam", 80), ("gold", 64), ("rope", 32), ("iron", 40), ("sail", 128), ("window", 128), ("paint", 64), ("growth", 64), ("coins", 80)]
#: Metres along the ship that the picture covers.
LONG = 6.0
#: The pictures in the window row, each 128 pixels wide.
LIT, ARCH, SMALL, DARK, LID, SKULL, ROUND, PLAIN = range(8)

SPOT, _y = {}, GAP // 2
for _name, _h in ROWS:
    SPOT[_name] = (_y, _h)
    _y += _h + GAP
assert _y <= SIZE

GOLDEN = ((0, 0x3a1a20), (.3, 0x8a4a1c), (.55, 0xd8922c), (.8, 0xffc84e), (1, 0xffedae))
WOOD = ((0, 0x2c1a2e), (.25, 0x5e3436), (.5, 0x93593c), (.75, 0xc98d58), (1, 0xf0cc96))


def waves(h, w, wide, tall, seed, keep=.55, octaves=4):
    """Noise that repeats on all sides, about -1 to 1. wide, tall: pixels of the largest wave."""
    rng, out = np.random.default_rng(seed), np.zeros((h, w))
    fx, fy = np.fft.fftfreq(w)[None], np.fft.fftfreq(h)[:, None]
    for o in range(octaves):
        k = 2.0 ** o
        r = np.sqrt((fx * wide / k) ** 2 + (fy * tall / k) ** 2)
        band = np.exp(-((r - 1) / .55) ** 2)
        n = np.fft.ifft2(np.fft.fft2(rng.normal(size=(h, w))) * band).real
        out += n / max(n.std(), 1e-9) * keep ** o
    return (out / out.std() * .5).astype(F)


def blur(a, r):
    """Soft, repeats on all sides."""
    fx, fy = np.fft.fftfreq(a.shape[1])[None], np.fft.fftfreq(a.shape[0])[:, None]
    return np.fft.ifft2(np.fft.fft2(a) * np.exp(-2 * (np.pi * r) ** 2 * (fx ** 2 + fy ** 2))).real.astype(F)


def painted(tone, stops):
    return ramp(np.clip(tone, 0, 1).reshape(-1), *stops).reshape(*tone.shape, 3)


def over(c, col, mask):
    return lay(c.reshape(-1, 3), col, mask.reshape(-1)).reshape(c.shape)


def grid(h, w=SIZE):
    y, x = np.mgrid[0:h, 0:w].astype(F)
    return x + .5, y + .5


def board(x, v, h, seed, joints=2, nails=True):
    """One board h pixels high: tone 0 to 1, height in pixels. v runs from 0 at the upper edge to 1."""
    rng = np.random.default_rng(seed)
    n = lambda wide, tall, s, **k: waves(h, SIZE, wide, tall, seed * 31 + s, **k)
    bend = n(420, 60, 1) * 5
    grain = n(300, 7, 2, keep=.7, octaves=3)
    rings = np.sin((v * h * .55 + bend) * 1.1) * .5
    up = 3.2 * (1 - np.abs(2 * v - 1) ** 7) + .5 * grain + .35 * rings
    tone = .50 + .10 * grain + .09 * rings + .10 * n(260, 40, 3) + rng.uniform(-.09, .09)
    # Weather opens the wood along the grain.
    crack = np.clip(np.abs(n(240, 9, 4, octaves=2)) * 9, 0, 1) * 1.
    open_ = (1 - crack) * smooth(.15, .6, n(330, 50, 5))
    up -= 2.0 * open_
    tone -= .30 * open_
    at = np.sort(rng.uniform(0, SIZE / joints, joints) + np.arange(joints) * SIZE / joints)
    for a in at:
        d = np.abs((x - a + SIZE / 2) % SIZE - SIZE / 2)
        up -= 3.2 * (1 - smooth(1., 3.2, d))
        tone -= .35 * (1 - smooth(1., 4, d)) - .08 * (1 - smooth(4, 12, d)) * smooth(3, 5, d)
        side = np.where((x - a + SIZE / 2) % SIZE < SIZE / 2, -1, 1)
        tone += .05 * side * (1 - smooth(0, 200, d))
        if nails:
            for dx in (-11, 11):
                for vy in (.26, .74):
                    r = np.hypot((x - a - dx + SIZE / 2) % SIZE - SIZE / 2, (v - vy) * h)
                    up += 1.3 * (1 - smooth(1.8, 3.2, r)) - .7 * (1 - smooth(2.6, 5.5, r))
                    tone -= .34 * (1 - smooth(2.2, 3.4, r)) + .14 * (1 - smooth(3, 9, r)) * smooth(.4, .9, (v - vy) * h / 9 + .5)
    edge = np.minimum(v, 1 - v) * h
    tone += .13 * np.exp(-((edge - 5) / 3) ** 2) * (.6 + .6 * n(90, 20, 6))
    up -= 3 * (1 - smooth(.6, 3, edge))
    return tone, up


def planks(h):
    n, k = 4, h // 4
    tone, up = np.zeros((h, SIZE), F), np.zeros((h, SIZE), F)
    for i in range(n):
        x, y = grid(k)
        tone[i * k:(i + 1) * k], up[i * k:(i + 1) * k] = board(x, y / k, k, 40 + i)
    # A step lighter than real old wood: in the shade of the water dark boards would turn black.
    c = painted(tone + .13, WOOD)
    wet = waves(h, SIZE, 300, 160, 7)
    c = over(c, 0x2f6a62, smooth(.35, .75, wet) * .42)
    c = over(c, 0xf6dcae, smooth(.55, .95, -wet) * .28)
    return c, up, np.zeros((h, SIZE), F), .3


def beam(h):
    """A mast or a rib, half of the way around: the other half is its mirror."""
    x, y = grid(h)
    v = y / h
    grain, ring = waves(h, SIZE, 340, 9, 3, keep=.7), waves(h, SIZE, 240, 40, 5)
    split = (1 - np.clip(np.abs(waves(h, SIZE, 420, 14, 8, octaves=2)) * 8, 0, 1)) * smooth(.0, .5, waves(h, SIZE, 300, 30, 9))
    tone = .60 + .12 * grain + .12 * ring - .42 * split
    up = .8 * grain - 3.2 * split
    c = painted(tone, WOOD)
    return over(c, 0x2f6a62, smooth(.5, .95, waves(h, SIZE, 200, 60, 12)) * .35), up, np.zeros((h, SIZE), F), .3


def gold(h):
    """Two twisted cords, and between them shells and leaves in turn."""
    x, y = grid(h)
    v, up = y / h, np.zeros((h, SIZE), F)
    for a, b in ((0, .2), (.8, 1)):
        q = np.clip((v - a) / (b - a), 0, 1)
        inside = (v >= a) & (v < b)
        round_ = np.sqrt(np.clip(1 - (2 * q - 1) ** 2, 0, 1))
        up = np.where(inside, 5 * round_ * (.72 + .28 * np.abs(np.sin((x + q * 11 * (1 if a == 0 else -1)) * np.pi / 16))), up)
    cell, mid = 128, h / 2
    px = (x % cell) - cell / 2
    # A shell: ribs fan out from its foot.
    dy = (h * .76) - y
    r, a = np.hypot(px, dy), np.arctan2(px, dy)
    shell = (np.abs(a) < 1.45) & (r < h * .52)
    up = np.where(shell, np.maximum(up, 6.5 * smooth(h * .54, h * .42, r) * smooth(1.45, 1.3, np.abs(a)) * (.62 + .38 * np.abs(np.cos(a * 5.5))) * smooth(-2, 10, r)), up)
    # A leaf scroll on both sides of it.
    qx = np.abs(np.abs(px) - cell / 2)
    for s in (-1, 1):
        r2, a2 = np.hypot(qx - 13, (y - mid) - s * 6), np.arctan2((y - mid) - s * 6, qx - 13)
        arm = np.abs(r2 - (4.5 + (a2 * s + np.pi) * 1.5))
        up = np.where((v > .2) & (v < .8), np.maximum(up, 5 * smooth(3.4, .6, arm)), up)
    flat = np.where((v > .2) & (v < .8), 1.2, 0)
    up = np.maximum(up, flat) + .25 * waves(h, SIZE, 30, 30, 4)
    worn = waves(h, SIZE, 120, 50, 6)
    tone = .20 + .115 * up + .05 * worn
    c = painted(tone, GOLDEN)
    c = over(c, 0x2f7a6c, smooth(3.0, .8, up) * smooth(-.1, .5, worn) * .55)
    return c, up * 1.3, np.full((h, SIZE), .02, F), .12


def rope(h):
    x, y = grid(h)
    a = (x / 32 + y / h) * 2 * np.pi
    up = 4.5 * np.abs(np.sin(a)) ** .7 + .7 * np.sin(a * 6 + np.sin(a) * 2)
    tone = .16 + .13 * up + .10 * waves(h, SIZE, 160, 32, 2)
    c = painted(tone, ((0, 0x33222c), (.3, 0x7a5238), (.6, 0xc79a5c), (1, 0xf6dfae)))
    return c, up * 1.4, np.zeros((h, SIZE), F), .2


def iron(h):
    x, y = grid(h)
    v, n = y / h, waves(h, SIZE, 60, 30, 3)
    up = 3 * (1 - np.abs(2 * v - 1) ** 8) + .5 * n
    r = np.hypot((x % 64) - 32, y - h / 2)
    up += 3.6 * np.sqrt(np.clip(1 - (r / 7.5) ** 2, 0, 1)) - 1.2 * (1 - smooth(7, 11, r))
    c = painted(.42 + .10 * n + .05 * up - .22 * (1 - smooth(6.5, 9, r)) * smooth(5, 7.5, r), ((0, 0x15142a), (.4, 0x3d4258), (.7, 0x737c90), (1, 0xb6c2cc)))
    c = over(c, 0xb0562a, smooth(.25, .75, waves(h, SIZE, 110, 40, 5)) * .75)
    return c, up, np.zeros((h, SIZE), F), .25


def sail(h):
    """The whole height of a sail: cloths sewn together, patched, stained by the sea."""
    x, y = grid(h)
    v, up = y / h, .35 * np.sin(x * 1.4) * np.sin(y * 1.4)
    d = np.abs((x + 40) % 80 - 40)
    tone = .78 + .10 * waves(h, SIZE, 260, 70, 3) - .20 * (1 - smooth(.6, 2.2, d)) + .06 * np.exp(-((d - 4) / 2) ** 2)
    up += 1.4 * (1 - smooth(1.5, 5, d)) - 1.6 * (1 - smooth(.4, 1.4, d))
    for row in (.0, .33, .66, 1.):
        e = np.abs(v - row) * h
        tone -= .16 * (1 - smooth(.6, 2.2, e))
        up += 1.2 * (1 - smooth(2, 5, e))
        # Short cords to tie the sail up hang from each seam.
        cord = np.abs((x + 20) % 40 - 20)
        tone -= .25 * (1 - smooth(.8, 2, cord)) * ((v - row) * h > 0) * ((v - row) * h < 11)
    up += 1.6 * waves(h, SIZE, 150, 100, 9)
    c = painted(tone, ((0, 0x4a3040), (.4, 0x9a7468), (.7, 0xdcb98e), (1, 0xffefcf)))
    c = over(c, 0x5a7a72, smooth(.35, .9, waves(h, SIZE, 180, 60, 14) + .5 * smooth(.5, 1, v)) * .5)
    for px, py, w, t, col in ((150, 40, 26, 22, 0xb04a3a), (610, 78, 30, 20, 0x3f7a80), (860, 30, 22, 24, 0xd89a4a)):
        q = np.maximum(np.abs(x - px) / w, np.abs(y - py) / t)
        c = over(c, col, smooth(1, .94, q) * .85)
        c = over(c, 0xfff0d0, smooth(.93, .89, q) * smooth(.80, .85, q) * ((x + y) % 7 > 3) * .9)
    return c, up, np.zeros((h, SIZE), F), .15


def window(h):
    """Eight pictures side by side, all in a gilded frame: what shines has a glow near 1."""
    w = 128
    C, U, G = np.zeros((h, SIZE, 3), F), np.zeros((h, SIZE), F), np.zeros((h, SIZE), F)
    tone, base = board(*(lambda x, y: (x, (y / 43) % 1))(*grid(h)), h, 90, 1, False)
    ground = painted(tone * .85, WOOD)
    for k in range(8):
        x, y = grid(h, w)
        q, p = x - w / 2, y - h / 2
        c, up, g = ground[:, k * w:(k + 1) * w].copy(), base[:, k * w:(k + 1) * w].copy(), np.zeros((h, w), F)

        def frame(d, thick, col=GOLDEN):
            """d: pixels outside of the opening."""
            nonlocal c, up
            on = (d > 0) & (d < thick)
            r = np.sqrt(np.clip(1 - (2 * d / thick - 1) ** 2, 0, 1))
            c = np.where(on[..., None], painted(.28 + .5 * r + .1 * (p < 0), col), c)
            up = np.where(on, 7 * r + 1, up)
            c = over(c, 0x24122a, (1 - smooth(0, 9, d - thick)) * (d >= thick) * .55)

        def glass(d, bars, warm=1.):
            """Panes in lead with a room full of candles behind."""
            nonlocal c, up, g
            inside = d < 0
            light = np.exp(-((q / 44) ** 2 + ((p + 4) / 46) ** 2)) * .8 + .32 + .12 * waves(h, w, 60, 40, 50 + k)
            glow = painted(light * warm, ((0, 0x5a2030), (.35, 0xd2601c), (.7, 0xffab38), (1, 0xfff0b4)))
            c = np.where(inside[..., None], glow, c)
            up = np.where(inside, -4 + .8 * waves(h, w, 24, 24, 60 + k), up)
            g = np.where(inside, np.clip(light, .35, 1) * warm, g)
            dark = np.zeros_like(q)
            for a in bars:
                dark = np.maximum(dark, 1 - smooth(1.3, 2.6, a))
            dark = dark * inside
            c = over(c, 0x2a1420, dark)
            up = np.where(dark > .3, 1., up)
            g = g * (1 - dark)
            shade = inside * (1 - smooth(-9, 0, d) * 0) * np.exp(np.minimum(d, 0) / 5) * .6
            c = over(c, 0x4a1a20, shade)

        diamond = [np.abs(((q + p) + 9) % 18 - 9) * .7, np.abs(((q - p) + 9) % 18 - 9) * .7]
        cross = [np.abs(q), np.abs(p + 10), np.abs(p - 18)]
        if k in (LIT, DARK, SMALL):
            half = (44, 50) if k != SMALL else (30, 38)
            d = np.maximum(np.abs(q) - half[0], np.abs(p) - half[1])
            if k == DARK:
                glass(d, diamond, .12)
                g *= 0
                c = np.where((d < 0)[..., None], painted(.4 + .3 * smooth(20, -40, p + q) - .3 * (np.minimum(*diamond) < 2), ((0, 0x140f26), (.6, 0x35486a), (1, 0x7fa0b0))), c)
            else:
                glass(d, diamond if k == LIT else cross)
            frame(d, 11)
        elif k == ARCH:
            d = np.where(p < -8, np.hypot(q, p + 8) - 42, np.maximum(np.abs(q) - 42, p - 52))
            glass(d, cross + [np.abs(q - 21), np.abs(q + 21)])
            frame(d, 11)
        elif k == ROUND:
            d = np.hypot(q, p) - 40
            glass(d, [np.abs(q), np.abs(p)])
            frame(d, 15)
            a = np.arctan2(p, q)
            knob = np.hypot((np.abs(((a / (np.pi / 4)) + .5) % 1 - .5)) * np.pi / 4 * 48, np.hypot(q, p) - 47.5)
            up += 4 * np.sqrt(np.clip(1 - (knob / 4.5) ** 2, 0, 1))
            c = over(c, 0xffeeb8, smooth(4.5, 3, knob))
        elif k == LID:
            # A red lid over a gun, with a ring in a lion's mouth.
            d = np.maximum(np.abs(q) - 46, np.abs(p) - 46)
            red = painted(.52 + .10 * waves(h, w, 60, 12, 71) - .4 * (np.abs((p + 46) % 31 - 1) < 1.6), ((0, 0x3a0c1c), (.5, 0xb02a24), (1, 0xf0664a)))
            c, up = np.where((d < 0)[..., None], red, c), np.where(d < 0, 3., up)
            frame(d, 9)
            r = np.abs(np.hypot(q, p - 6) - 15)
            c, up = over(c, 0xf0b63c, smooth(4.4, 3, r)), up + 5 * np.sqrt(np.clip(1 - (r / 4.4) ** 2, 0, 1))
            r = np.hypot(q, p + 10)
            c, up = over(c, 0xffd060, smooth(9, 7.6, r)), up + 6 * np.sqrt(np.clip(1 - (r / 9) ** 2, 0, 1))
        elif k == SKULL:
            c = painted(.5 + .1 * waves(h, w, 60, 14, 81), ((0, 0x2a0a18), (.5, 0x8e1c22), (1, 0xd8443a)))
            up = np.zeros((h, w), F)
            head = np.minimum(np.hypot(q / 1.12, p + 12) - 27, np.maximum(np.abs(q) - 15, np.abs(p - 18) - 11))
            bone = 99 * np.ones_like(q)
            for s in (-1, 1):
                along, off = (q + s * (p - 14)) / 1.4142, np.abs(q - s * (p - 14)) / 1.4142
                bone = np.minimum(bone, np.maximum(off - 5, np.abs(along) - 50))
                for e in (-1, 1):
                    bone = np.minimum(bone, np.hypot(along - e * 50, off - 5) - 7)
            face = np.minimum(head, np.where(head > 5, bone, 99))
            holes = np.minimum(np.minimum(np.hypot(np.abs(q) - 11.5, p + 9) - 8, np.maximum(np.abs(q) * 1.6 + p - 9, -p + 1)), np.where(p > 17, np.abs(q % 7 - 3.5) - .0 + 1.2 - 2.2, 99))
            white = smooth(1, -1, face) * smooth(-1, 1, holes)
            c = over(c, 0xfff3d8, white)
            up += 4 * white
            g = .12 + .2 * white
        s = slice(k * w, (k + 1) * w)
        C[:, s], U[:, s], G[:, s] = c, up, g
    return C, U, G, .25


def paint(h):
    """Boards that were white once. The color of the mesh gives them theirs. They shine a little: paint marks what one must see early."""
    x, y = grid(h)
    tone, up = board(x, y / h, h, 120)
    flake = waves(h, SIZE, 70, 22, 5, keep=.75) + .5 * waves(h, SIZE, 400, 60, 6)
    on = smooth(-.95, -.80, flake)
    c = mix(painted(tone, WOOD), painted(.75 + .4 * (tone - .5) + .06 * flake, ((0, 0x7a6a70), (.5, 0xd8ccc4), (1, 0xffffff))), on[..., None])
    return c, up + 1.1 * on, .14 * on, .3


def dabs(h, count, small, large, seed, round_=1.):
    """Round things that lie on each other. Returns height, and for each pixel which one lies there and where in it (-1 to 1)."""
    rng = np.random.default_rng(seed)
    x, y = grid(h)
    up, who, u, v = np.zeros((h, SIZE), F), np.full((h, SIZE), -1), np.zeros((h, SIZE), F), np.zeros((h, SIZE), F)
    for i in range(count):
        cx, cy, r, tilt, a = rng.uniform(0, SIZE), rng.uniform(0, h), rng.uniform(small, large), rng.uniform(-.45, .45), rng.uniform(0, np.pi)
        dx, dy = (x - cx + SIZE / 2) % SIZE - SIZE / 2, (y - cy + h / 2) % h - h / 2
        p, q = (dx * np.cos(a) + dy * np.sin(a)) / r, (dy * np.cos(a) - dx * np.sin(a)) / r / round_
        top = i / count * 5 + tilt * r * p * .5 + 2.5
        on = (p * p + q * q < 1) & (top > up - 2.5)
        up, who, u, v = np.where(on, top, up), np.where(on, i, who), np.where(on, p, u), np.where(on, q, v)
    return up, who, u, v


def growth(h):
    up, who, u, v = dabs(h, 900, 4, 11, 5)
    r = np.sqrt(u * u + v * v)
    kind = (who * 7) % 10
    bump = np.where(kind < 6, np.sqrt(np.clip(1 - r * r, 0, 1)) * 4, np.where(r > .42, (1.25 - r) * 6, .5))
    tone = .40 + .09 * bump + .02 * up
    c = np.where((kind < 3)[..., None], painted(tone, ((0, 0x1c1636), (.5, 0x5a3a86), (1, 0xc79adf))), painted(tone, ((0, 0x1c2030), (.5, 0xa88a78), (1, 0xfff0d8))))
    c = np.where(((kind >= 3) & (kind < 6))[..., None], painted(tone, ((0, 0x0e2a34), (.5, 0x2c8f82), (1, 0x9ff0c0))), c)
    c = np.where(((kind == 9) & (who % 3 == 0))[..., None], painted(tone, ((0, 0x4a1026), (.5, 0xe2543c), (1, 0xffc49a))), c)
    c = np.where((who < 0)[..., None], hexed(0x1c1a30), c)
    return c, up * .6 + bump, np.where((kind >= 3) & (kind < 6) & (r < .5), .30, .0).astype(F), .5


def coins(h):
    up, who, u, v = dabs(h, 620, 11, 17, 8, .72)
    r = np.sqrt(u * u + v * v)
    rim = smooth(.70, .76, r) - smooth(.93, 1, r)
    star = np.cos(np.arctan2(v, u) * 5) * .16 + .36
    face = smooth(star + .05, star - .05, r)
    bump = 2 * rim + 1.6 * face
    c = painted(.42 + .16 * rim + .16 * face + .05 * ((who * 5) % 5 - 2) - .3 * smooth(.9, 1, r) + .05 * waves(h, SIZE, 60, 60, 3), GOLDEN)
    for n, col in ((41, 0xe0304a), (67, 0x28b8a0), (97, 0x4a78f0)):
        gem = (who % n == 5) & (r < .8)
        c = np.where(gem[..., None], painted(.5 + .5 * smooth(.3, -.4, u + v) + .2 * (np.abs(u) < .1), ((0, 0x100818), (.55, col), (1, 0xffffff))), c)
    return c, up + bump, np.where(who >= 0, .035, 0).astype(F), .30


MAKE = dict(planks=planks, beam=beam, gold=gold, rope=rope, iron=iron, sail=sail, window=window, paint=paint, growth=growth, coins=coins)


def sheet():
    """Color with the shade of its own small forms and the glow behind it (srgb, 4), and the relief (3)."""
    color, glow, relief = np.zeros((SIZE, SIZE, 3), F), np.zeros((SIZE, SIZE), F), np.zeros((SIZE, SIZE, 3), F)
    relief[...] = (.5, .5, 1)
    for name, h in ROWS:
        c, up, g, deep = MAKE[name](h)
        c, up, g = (np.asarray(a, F) for a in (c, up, g))
        # Shade gathers where a place lies lower than what is around it.
        low = np.clip((blur(up, 5) - up) * deep * .16, 0, .75) + np.clip((blur(up, 14) - up) * deep * .07, 0, .4)
        c = mix(c, c * hexed(0x5a3f86)[None, None] * .7, np.clip(low, 0, .85)[..., None])
        dx, dy = (np.roll(up, -1, 1) - np.roll(up, 1, 1)) / 2, np.gradient(up, axis=0)
        n = np.stack([-dx, dy, np.full_like(up, 1.35)], -1)
        n /= np.linalg.norm(n, axis=-1, keepdims=True)
        y, _ = SPOT[name]
        rows = np.arange(y - GAP // 2, y + h + GAP // 2)
        take = np.clip(rows - y, 0, h - 1)
        color[rows], glow[rows], relief[rows] = c[take], g[take], n[take] * .5 + .5
    return np.concatenate([srgb(color), np.clip(glow, 0, 1)[..., None]], -1), relief


def at(name, v):
    """The map height (from the bottom, 0 to 1) for v from 0 at the lower to 1 at the upper edge of a row."""
    y, h = SPOT[name]
    inside = .8
    return 1 - (y + h - inside - np.asarray(v, float) * (h - 2 * inside)) / SIZE
