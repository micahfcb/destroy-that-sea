"""The lava eel at radius 1, looking toward +z: plates of black glass over a molten body, and a haircut that he is proud of.
One picture holds all pieces: the head, one ring of the body that is used again and again, the tail and a stone from the roof.
The skin of the tunnel is a tiling picture of its own.
Use: python eel.py <output folder> [size of the picture]"""
from beast import *

# Kinds of parts. src/scene/bosses/eel/shape.ts knows the same numbers.
SKULL, JAW, MOUTH, EYE, LID, BROW, SIDE, QUIFF, LOCK, _, TONGUE, BEARD, BODY = range(13)
def on(kind, at=(0, 0, 0)):
    """The kind of a part and the place where it is fixed, packed from -1 to 1."""
    row = np.array([kind / 16, *(np.array(at) / 2)], F); return lambda p: np.tile(row, (len(p), 1))
def lining(p):
    """The upper half of the mouth hangs on the skull, the lower half on the jaw, and the cheeks stretch between them."""
    o = np.zeros((len(p), 4), F); o[:, 0] = MOUTH / 16; o[:, 1] = smooth(-.02, -.32, p[:, 1]); return o

L = lin
EYE_AT, EYE_R, EYE_LOOK = (.44, .50, .60), .285, (.20, .03, .98)
UPPER = [(.74, -.13, -.10), (.70, -.07, .34), (.55, -.02, .84), (.30, .02, 1.16), (0, .03, 1.27), (-.30, .02, 1.16), (-.55, -.02, .84), (-.70, -.07, .34), (-.74, -.13, -.10)]
LOWER = [(.70, -.20, -.12), (.66, -.23, .34), (.53, -.25, .82), (.30, -.24, 1.14), (0, -.23, 1.25), (-.30, -.24, 1.14), (-.53, -.25, .82), (-.66, -.23, .34), (-.70, -.20, -.12)]

def head():
    b = Beast("eel-head")
    def skull(s):
        s.add(ball((0, .20, -.10), (.84, .64, .86)), "plate"); s.add(ball((0, .14, .62), (.62, .33, .60)), "plate", .24)
        s.add(ball((.46, .04, .50), (.30, .20, .46)), "hot", .14, both=True)                     # round cheeks
        s.add(limb((.14, .74, .56), (.66, .62, .30), .13, .13), "plate", .12, both=True)          # the bone over the eyes
        s.add(limb((0, .02, -.40), (0, .0, -1.30), .80, .74), "plate", .16)
        s.add(ball((0, .22, 1.10), (.20, .10, .14)), "plate", .14)                                # nose
        s.cut(ball(EYE_AT, EYE_R * 1.02), "dark", .05, both=True)
        s.cut(ball((0, -.40, .70), (.62, .42, 1.02)), "gum", .05); s.cut(box((0, -.62, .52), (1.2, .50, .86), .06), "gum", .04)
        s.add(tube(UPPER, .088, 40), "lip", .05)
        s.cut(ball((.105, .255, 1.22), (.034, .018, .06), turned(0, 0, .6)), "dark", .025, both=True)
    b.part("skull", skull, [(0, .14, 1.34), (0, .17, .9), (0, .20, .3), (0, .10, -.4), (0, 0, -1.08)], [0, .03, .07, .12, .18, .25, .33, .41, .50, .60, .71, .85, 1], 28, (1.1, 1.0), (0, 1, 0), (True, False), level=(0, 0, -1), even=True, hide=9, reach=.05, rig=on(SKULL))
    def jaw(s):
        with s.group():  # so that its cuts leave the skull alone
            s.add(ball((0, -.36, .36), (.70, .27, .84)), "hot"); s.add(ball((0, -.40, .98), (.38, .22, .28)), "plate", .10)      # a strong chin
            s.add(limb((0, -.30, -.10), (0, -.12, -.60), .56, .60), "hot", .15)
            s.cut(ball((0, -.10, .46), (.55, .20, .84)), "gum", .03); s.cut(box((0, .32, .4), (1.2, .52, 1.4), .02), "gum", .03)
            s.add(tube(LOWER, .078, 40), "lip", .05)
    b.part("jaw", jaw, [(0, -.38, 1.33), (0, -.42, .8), (0, -.42, .2), (0, -.34, -.42)], [0, .05, .12, .22, .35, .52, .72, 1], 20, (1.0, .5), (0, -1, 0), (True, False), level=(0, 0, -1), even=True, hide=9, reach=.05, zoom=.8, rig=on(JAW))
    hole = Sculpt(); hole.add(ball((0, -.15, .40), (.62, .19, .84)), "throat"); hole.add(limb((0, -.15, .2), (0, -.12, -.72), .24, .20), "throat", .15)
    b.l.append(Loft("throat", hole, [(0, -.14, 1.19), (0, -.15, .5), (0, -.13, -.86)], [0, .05, .12, .22, .36, .52, .70, .88, 1], 20, (.9, .5), (0, 1, 0), (False, True), level=(0, 0, -1), hide=9, zoom=1.3, inside=True, rig=lining))
    # Teeth: two proud ones in front, small ones beside them.
    for x, y, z, wide, tall, up in ((.115, -.04, 1.20, .095, .17, -1), (.34, -.05, 1.07, .060, .11, -1), (.52, -.08, .80, .055, .10, -1), (.24, -.20, 1.13, .058, .11, 1), (.46, -.21, .88, .055, .10, 1)):
        at = vec(x, y, z); tip = at + vec(0, up * tall, 0)
        b.part("tooth", lambda s: s.add(box(at + vec(0, up * tall * .4, 0), (wide, tall * .72, .040), .036, turned(0, np.arctan2(x, z) * 1.3, 0)), "tooth"), [at - vec(0, up * .05, 0), tip + vec(0, up * .02, 0)], [0, .62, 1], 6, (wide * 1.7, .09), (0, 0, 1), (False, True), both=True, hide=9, reach=.012, zoom=1.0, rig=on(SKULL if up < 0 else JAW))
    b.part("tongue", lambda s: (s.add(tube([(0, -.24, .05), (0, -.17, .5), (0, -.16, .92)], lambda t: .22 * (1 - .25 * t ** 3), 16, .36, (0, 1, 0)), "tongue"), s.cut(tube([(0, -.09, .1), (0, -.07, .9)], .016, 8), None, .05)), [(0, -.15, 1.12), (0, -.17, .5), (0, -.24, -.05)], [0, .08, .25, .5, .8, 1], 8, (.4, .2), (0, 1, 0), (True, False), level=(0, 0, -1), even=True, hide=9, reach=.03, zoom=.7, rig=on(TONGUE))
    b.eye(EYE_AT, EYE_R, EYE_LOOK, .30, side=14, under=.62)
    for l in b.l[-3:]: l.rig = on(EYE if l.name == "eye" else LID if l.name == "lid" else SKULL, EYE_AT)
    brow = [(.13, .82, .80), (.32, .92, .78), (.56, .88, .64), (.76, .70, .42)]
    b.part("brow", lambda s: s.add(tube(brow, lambda t: .085 * np.sin(np.pi * (.16 + t * .74)) + .012, 22, .75, (0, .5, 1), 5, .20, .6), "coal"), brow, 8, 8, (.2, .2), (0, .4, 1), (True, True), both=True, hide=9, reach=.03, zoom=1.1, rig=on(BROW, (.44, .84, .70)))
    # The haircut: one great wave that rolls over the forehead, and a lock on each side of it.
    wave = [(0, .66, .10), (0, 1.10, .02), (0, 1.52, .20), (0, 1.66, .58), (0, 1.46, .90), (0, 1.22, .84), (0, 1.22, .66)]; thick = lambda t: .30 * (1 - t) ** .62 * (1 + .30 * np.sin(np.pi * t)) + .022
    at = (0, .76, .06)
    b.part("quiff", lambda s: s.add(tube(wave, thick, 46, 1.45, (1, 0, 0), 9, .13, .5), "flame"), wave, [0, .10, .20, .31, .42, .53, .63, .73, .83, .92, 1], 11, (.62, .5), (1, 0, 0), (False, True), hide=9, reach=.05, rig=on(QUIFF, at))
    back = [(0, .70, -.18), (0, 1.16, -.34), (0, 1.40, -.74), (0, 1.34, -1.14)]
    b.part("nape", lambda s: s.add(tube(back, lambda t: .24 * (1 - t) ** .7 + .015, 24, 1.3, (1, 0, 0), 7, .15, .4), "flame"), back, [0, .2, .45, .7, .9, 1], 8, (.5, .4), (1, 0, 0), (False, True), hide=9, reach=.04, zoom=.8, rig=on(QUIFF, at))
    for side in (1, -1):
        lock = [(side * .34, .66, .16), (side * .56, 1.06, .16), (side * .80, 1.28, .02), (side * 1.02, 1.20, -.20)]
        b.part("lock", lambda s: s.add(tube(lock, lambda t: .20 * (1 - t) ** .7 + .012, 26, 1.0, (0, 0, 1), 6, .16, .6), "flame"), lock, [0, .2, .42, .64, .84, 1], 8, (.36, .36), (0, 0, 1), (False, True), hide=9, reach=.04, zoom=.8, rig=on(LOCK + (side < 0), (side * .36, .70, .14)))
    # Gills of fire: three tongues on each side, the upper one is the longest.
    for i, (y, up, far, long) in enumerate(((.34, .62, .62, .80), (.02, .16, .70, .72), (-.26, -.24, .50, .52))):
        gill = [(.66, y, -.30), (.66 + far * .55, y + up * .45, -.38), (.66 + far, y + up, -.40 - long * .75)]
        b.part("gill", lambda s: s.add(tube(gill, lambda t: (.19 - .03 * i) * (1 - t) ** .6 * (1 + .5 * np.sin(np.pi * t)) + .010, 24, .42, (.5, .1, 1), 5, .14, .3), "flame"), gill, [0, .2, .42, .64, .84, 1], 7, (.42, .3), (.3, .1, 1), (False, True), both=True, hide=9, reach=.03, zoom=.8, rig=on(SIDE, (.70, .02, -.32)))
    beard = [(.24, .10, 1.24), (.52, .02, 1.36), (.84, .06, 1.34), (1.08, .24, 1.24), (1.08, .42, 1.20), (.96, .42, 1.20)]   # curled like the mustache of a dandy
    b.part("beard", lambda s: s.add(tube(beard, lambda t: .052 * (1 - t) ** .5 + .010, 30), "flame"), beard, 9, 5, (.1, .1), (0, 0, 1), (False, True), both=True, hide=9, reach=.02, zoom=.6, rig=on(BEARD, (.24, .10, 1.24)))
    return b

def ring():
    """One ring of the body, from z 0 to -1. Its end fits its beginning."""
    b = Beast("eel-ring"); b.part("ring", lambda s: s.add(limb((0, 0, 3), (0, 0, -4), 1, 1), "plate"), [(0, 0, 0), (0, 0, -1)], [0, .06, .16, .50, .84, .94, 1], 14, (1.4, 1.4), (0, 1, 0), hide=9, reach=.16, even=True, rig=on(BODY))
    b.part("sail", lambda s: s.add(tube([(0, 1.12, .5), (0, 1.12, -1.5)], lambda t: .40 + .10 * np.sin(np.pi * ((t * 2 - .5) % 1)), 41, .13, (1, 0, 0)), "flame"), [(0, 1.12, 0), (0, 1.12, -1)], [0, .25, .5, .75, 1], 6, (.6, .12), (1, 0, 0), hide=9, reach=.03, rig=on(BODY)); return b

def tail():
    b = Beast("eel-tail"); b.part("end", lambda s: s.add(tube([(0, 0, .6), (0, 0, 0), (0, 0, -1.4)], lambda t: np.interp(t, [0, .3, 1], [1, 1, .05]), 30), "plate"), [(0, 0, 0), (0, 0, -1.42)], [0, .3, .65, .9, 1], 10, (1.3, 1.3), (0, 1, 0), (False, True), hide=9, reach=.12, even=True, zoom=.6, rig=on(BODY))
    for up in (1, -1): b.fin("flame", [(0, up * .3, -.3), (0, up * 1.15, -1.1), (0, up * 1.9, -2.1), (0, up * 2.3, -3.2)], [(0, up * .02, -1.2), (0, up * .20, -1.8), (0, up * .75, -2.6), (0, up * 1.7, -3.4)], thick=.18, mat="flame", rings=8, sides=8, rig=on(BODY))
    return b

def stone():
    """A lump of the roof: broken faces, and it is still hot between them."""
    b = Beast("eel-stone"); rng = np.random.default_rng(8)
    def make(s):
        with s.group():
            s.add(ball((0, 0, 0), 1.12), "rock")
            for i in range(13):
                h = 1 - ((i + .5) / 13) * 2; a = i * 2.4; r = np.sqrt(1 - h * h); d = norm(vec(r * np.cos(a), h, r * np.sin(a)) + rng.normal(size=3) * .16); s.cut(plane(d * rng.uniform(.80, .98), -d), None, .05)
    b.part("stone", make, [(0, -1.1, 0), (0, 1.1, 0)], [0, .10, .26, .46, .66, .86, 1], 9, (1.3, 1.3), (0, 0, 1), (True, True), hide=9, reach=.07, rig=on(BODY)); return b

# ---------------------------------------------------------------- surface
def plates(p, size, seed):
    """Broken glass: height of the plates, how deep in a crack, and a number for each plate."""
    q = p + .05 * noise(p, .3, seed)[:, None] * vec(1, .6, 1); a, b2, t = cells(q, size, seed); return smooth(.015, .085, b2 - a), t
def around(p): return np.arctan2(np.abs(p[:, 0]), p[:, 1])
def bands(p):
    """The ring: large overlapping plates above, soft molten folds below. Returns height, how open the crack is, and the share that is plate."""
    t = np.mod(-p[:, 2], 1.0); a = around(p); top = smooth(2.30, 2.12, a); ramp = smooth(0, .10, t) * smooth(1.0, .93, t) * (.45 + .55 * t)
    seams = np.min(np.abs(a[:, None] - vec(.62, 1.40)[None] - .05 * np.sin(t * 6.28)[:, None]), 1); gap = np.minimum(smooth(.01, .065, seams), smooth(0, .05, np.minimum(t, 1 - t))); fold = np.abs(np.sin(t * np.pi * 2)) ** .5
    return top * ramp * gap * .15 + (1 - top) * .05 * fold, gap, top

def skin(b):
    s = b.s; ids = lambda m, *n: np.isin(m, [s.mat(x) for x in n]); body = b.name in ("eel-ring", "eel-tail")
    def f(p, m):
        o = np.zeros(len(p), F); k = ids(m, "plate"); q = p[k]
        if body: o[k] = bands(q)[0] - .05 + .006 * fbm(q, .3, 3, 4)
        else: h, _ = plates(q, .46, 5); o[k] = .055 * h - .012 + .010 * np.abs(noise(q, .34, 9)) * h
        k = ids(m, "hot"); a, _, _ = cells(p[k], .10, 3); o[k] = .012 * smooth(.48, .10, a); k = ids(m, "lip"); o[k] = .006 * np.sin(noise(p[k], .10, 3) * 8)
        k = ids(m, "rock"); h, _ = plates(p[k], .80, 12); o[k] = .06 * h - .06 + .02 * fbm(p[k], .3, 4, 2); return o
    return f

def glass(p, tone, size=.5):
    """Black volcanic glass: nearly black, with a violet and a steel blue sheen and pale broken edges."""
    c = mix(L(0x17131f), L(0x3a3052), smooth(-.2, .6, noise(p, size, 31))[:, None]); c = mix(c, L(0x35506e), (.55 * smooth(.15, .6, noise(p, size * .8, 37)))[:, None]); return c * (.75 + .6 * tone)[:, None]
def fire(t): return np.stack([np.interp(t, [0, .35, .7, 1], [L(c)[i] for c in (0x7a1208, 0xe03a0a, 0xff8412, 0xffd070)]) for i in range(3)], 1).astype(F)

def paint_of(b):
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .3, np.zeros(len(p), F); is_ = lambda *names: np.isin(m, [s.mat(x) for x in names])
        k = is_("plate")
        if k.any():
            q = p[k]
            if b.name in ("eel-ring", "eel-tail"):
                _, gap, top = bands(q); t = np.mod(-q[:, 2], 1.0); edge = smooth(.74, .92, t) * smooth(.98, .93, t); col = glass(q, cells(q * vec(1, 1, 0) + vec(0, 0, .3), .9, 2)[2]); col = mix(col, L(0x9a86b8), (edge * top * .7)[:, None])
                belly = mix(L(0xb82a0a), L(0xff8a24), smooth(2.2, 3.1, around(q))[:, None]) * (.62 + .5 * np.abs(np.sin(t * np.pi * 2)))[:, None]; col = mix(belly, col, top[:, None]); hot = (1 - gap) * top; col = mix(col, fire(.25 + .5 * hot), smooth(.2, .8, hot)[:, None]); glow = np.maximum(hot * .8, (1 - top) * .34)
            else:
                h, tone = plates(q, .46, 5); col = glass(q, tone); col = mix(col, L(0x9a86b8), (.6 * smooth(.45, .9, h) * smooth(1.0, .9, h))[:, None]); hot = 1 - smooth(.0, .55, h); col = mix(col, fire(.25 + .5 * hot), smooth(.2, .8, hot)[:, None]); glow = hot * .8
            c[k], g[k] = col, glow
        k = is_("hot"); a, _, _ = cells(p[k], .10, 3); c[k] = mix(L(0xc8340e), L(0xf87a22), smooth(.45, .1, a)[:, None]) * (.85 + .25 * fbm(p[k], .3, 3, 6))[:, None]; g[k] = .16
        k = is_("lip"); c[k] = L(0x8a1626) * (1 + .3 * fbm(p[k], .1, 3, 3))[:, None]; g[k] = .10
        k = is_("throat"); d = clamp((1.15 - p[k][:, 2]) / 1.7); ribs = .5 + .5 * np.sin(d * 44 + .6 * noise(p[k], .15, 3)); c[k] = np.stack([np.interp(d, [0, .25, .6, 1], [L(x)[i] for x in (0xb02408, 0xf4600e, 0xffa628, 0xfff0a8)]) for i in range(3)], 1) * (.68 + .42 * ribs)[:, None]; g[k] = 1
        k = is_("flame"); far = clamp(share[k] if b.name == "eel-head" else np.where(b.name == "eel-ring", (p[k][:, 1] - .85) / .75, length(p[k]) / 3.6)); lines = .5 + .5 * np.sin((p[k] @ vec(3, 1, 2)) * 22 + 2 * noise(p[k], .25, 5)); c[k] = fire(.10 + .74 * far + .10 * lines) * (.72 + .35 * lines)[:, None]; g[k] = .12 + .30 * far
        k = is_("tongue"); c[k] = L(0xe0406a) * (1 + .3 * fbm(p[k], .08, 3, 3))[:, None]; g[k] = .35
        k = is_("tooth"); c[k] = L(0xf6ead0); g[k] = .07
        k = is_("lid"); c[k] = mix(L(0x5a2a8a), L(0xb04ac0), smooth(-.4, .5, noise(p[k], .12, 3))[:, None]); g[k] = .22   # he paints his eyelids
        for name, col, gl in (("gum", 0x7a1410, .25), ("dark", 0x120810, 0)): k = is_(name); c[k] = L(col); g[k] = gl
        k = is_("coal"); c[k] = glass(p[k], np.full(k.sum(), .8, F), .3); g[k] = .03
        k = is_("rock"); h, tone = plates(p[k], .80, 12); q = p[k]; col = glass(q, tone, .8) * 1.25; hot = 1 - smooth(0, .7, h); c[k] = mix(col, fire(.4 + .6 * hot), smooth(.1, .6, hot)[:, None]); g[k] = hot
        k = is_("eye"); g[k] = .5
        if k.any(): c[k] = eye_paint(b, p[k], L(0xfff2cc), L(0xf0a010), size=.62, pupil=.27)
        return c, g
    return paint

def build(folder, size=1024, quality=80):
    q = size // 4; color, relief = np.zeros((size, size, 4), F), np.zeros((size, size, 4), F); relief[:] = (.5, .5, 1, 1); net = []
    for b, x, y, side in ((head(), 0, 0, 3 * q), (ring(), 3 * q, 0, q), (stone(), 3 * q, q, q), (tail(), 3 * q, 2 * q, q)):
        b.s.skin = skin(b)
        for l in b.l: l.s.skin = b.s.skin if l.name not in ("throat", "eye", "tooth") else None
        w = wrap(b.l, b.s, side); c, r = bake.maps(w, b.s, paint_of(b), side, shade=.12, dark=.45); color[y:y + side, x:x + side], relief[y:y + side, x:x + side] = c, r; w.uv = (w.uv * side + vec(x, y)) / size; new = parts(w, b.name, far=b.name == "eel-ring")
        for d in new: d["like"] = "eel-head"
        net += new
    net[0].pop("like"); net[0]["images"] = (bake.picture(color, quality), bake.picture(bake.half(relief), 82, False)); print("  kB", bake.glb(f"{folder}/boss-eel.glb", net, press=True) // 1024)

# ---------------------------------------------------------------- the tunnel
def waves(size, low, high, seed):
    """Noise that repeats at its borders, from waves that fit `low` to `high` times into the picture."""
    f = np.fft.fftfreq(size) * size; k = np.hypot(f[:, None], f[None]); band = smooth(low * .7, low, k) * (1 - smooth(high, high * 1.4, k)) / np.maximum(k, 1)
    a = np.fft.ifft2(np.fft.fft2(np.random.default_rng(seed).normal(size=(size, size))) * band).real; return (a / a.std() / 2.2).astype(F)
def wall(folder, N=512):
    """Lava that froze in plates, with thin veins that still burn. Alpha says where."""
    rng = np.random.default_rng(3); y, x = np.mgrid[0:N, 0:N].astype(F); wx, wy = waves(N, 2, 12, 1) * 15, waves(N, 2, 12, 2) * 15; far = np.full((N, N, 2), 1e9, F); name = np.zeros((N, N), int)
    for i, (a, b) in enumerate(rng.uniform(0, N, (34, 2))):
        d = np.hypot((x + wx - a + N / 2) % N - N / 2, (y + wy - b + N / 2) % N - N / 2); near = d < far[..., 0]; far[..., 1] = np.where(near, far[..., 0], np.minimum(far[..., 1], d)); far[..., 0] = np.where(near, d, far[..., 0]); name[near] = i
    gap = far[..., 1] - far[..., 0]; plate = smooth(2, 16, gap); tone = rng.random(34)[name]; broad, fine, grain = waves(N, 2, 8, 4), waves(N, 14, 60, 5), waves(N, 60, 240, 6); high = plate * (12 + 9 * tone) + broad * 5 + np.abs(fine) * 5 + grain * .5
    # Only some of the cracks burn. The others have gone cold.
    alive = smooth(.15, .7, waves(N, 1, 5, 7)); hot = smooth(7, 1, gap) * alive; stone = glass(np.stack([x, y, x * 0], -1).reshape(-1, 3).astype(F) / 60, tone.ravel(), 1.0).reshape(N, N, 3) * (1.5 + .5 * fine + .25 * grain)[..., None]; stone = mix(stone, L(0x4a2430), (.5 * smooth(.2, .7, broad))[..., None])
    soft = np.fft.ifft2(np.fft.fft2(high) * np.exp(-((np.fft.fftfreq(N)[:, None] ** 2 + np.fft.fftfreq(N)[None] ** 2) * (6 * 3.14) ** 2))).real; c = stone * np.clip(1 + (high - soft) * .07, .35, 1.3)[..., None]; c = mix(c, fire(.35 + .6 * hot.ravel()).reshape(N, N, 3), smooth(.05, .5, hot)[..., None])
    dx, dy = (np.roll(high, -1, 1) - np.roll(high, 1, 1)) * .16, (np.roll(high, -1, 0) - np.roll(high, 1, 0)) * .16; n = norm(np.stack([-dx, dy, np.ones_like(dx)], -1).astype(F))
    for title, a, quality in (("wall", np.concatenate([bake.srgb(c), hot[..., None]], -1), 62), ("wall-relief", np.concatenate([bake.half(n * .5 + .5), np.ones((N // 2, N // 2, 1), F)], -1), 70)):
        data = bake.picture(a.astype(F), quality, title == "wall"); print("  kB", title, len(data) // 1024)
        with open(f"{folder}/boss-eel-{title}.webp", "wb") as f: f.write(data)

if __name__ == "__main__": wall(sys.argv[1]); build(sys.argv[1], *map(int, sys.argv[2:3]))
