"""The captain, an old octopus at radius 1, looking toward +z. An upturned boat from a wreck is his hat. It is also his armor:
under it his head is soft and shines. One arm lies beside him, straight along z. The game bends it and shows it six times.
Use: python octopus.py <output folder> [size of the picture]"""
import copy
from beast import *

# Kinds of parts. src/scene/bosses/octopus/shape.ts knows the same numbers.
SKIN, HOLD, EYE, LID, BROW, MOUTH, CURL, HAT, MAST, FLAG, ANCHOR, DOME, LINING, HOOP = range(14)
def on(kind, at=(0, 0, 0)):
    """The kind of a part and the place where it is fixed, packed from -1 to 1."""
    row = np.array([kind / 16, *(np.array(at) / 2)], F); return lambda p: np.tile(row, (len(p), 1))

SOFT = norm(vec(0, .68, .73))   # where the soft place of the head looks
ROOTS = [(.70, -.66, -.12), (.72, -.88, .20), (.34, -1.02, .44)]
RIM = .17                       # height of the edge of the hat
DEEP = .12                      # its middle, front to back
LONG = 1.70
def hull(x): return 1.06 * np.maximum(1 - np.abs(np.asarray(x, F) / LONG) ** 2.5, 0) ** .75 + .02

ARM = vec(5, 0, 0); REACH = 5.0  # place and length of the arm in the sculpt
def thick(t): return .30 - .245 * np.asarray(t, F) ** .9
SUCKERS = [(i, .06 + .93 * (i / 24) ** .90) for i in range(24)]
RINGS = (.33, .47)

def head(b):
    def body(s):
        s.add(ball((0, .08, 0), (1.0, .94, .97)), "skin"); s.add(ball((0, .20, -.62), (.88, .74, .82)), "skin", .30)
        s.add(ball((0, -.44, .40), (.62, .40, .54)), "skin", .20); s.add(ball((.46, -.44, .56), (.31, .23, .29)), "skin", .14, both=True)
        s.add(ball((.43, -.19, .62), (.35, .33, .33)), "skin", .10, both=True)
        for r in ROOTS: r = vec(*r); s.add(limb(r * vec(.35, .55, .4), r, .44, .29), "skin", .12, both=True)
        s.cut(ball((.43, -.20, .90), (.215, .20, .16)), None, .05, both=True)
    b.part("head", body, [(0, -1.36, .16), (0, -.8, .14), (0, -.2, .06), (0, .4, -.12), (0, 1.02, -.30)], [0, .03, .08, .13, .18, .23, .28, .33, .38, .43, .48, .53, .58, .64, .70, .77, .85, .93, 1], 34, (1.7, 1.7), (0, 0, 1), (True, True), level=(0, 1, 0), front=.35, even=True, hide=9, reach=.05, rig=on(SKIN))
    b.eye((.415, -.20, .795), .235, (.24, .0, .97), .22, side=16, under=.70); at = (.415, -.20, .795)
    for l in b.l[-3:]: l.rig = on(EYE if l.name == "eye" else LID if l.name == "lid" else HOLD, at)
    brow = [(.13, .035, 1.03), (.33, .125, 1.07), (.57, .12, .96), (.76, -.02, .75)]
    b.part("brow", lambda s: s.add(tube(brow, lambda t: .078 * np.sin(np.pi * (.16 + t * .74)) + .010, 24, .85, (0, .5, 1)), "brow"), brow, 10, 8, (.18, .18), (0, .4, 1), (True, True), both=True, hide=9, reach=.03, rig=on(BROW, (.42, .06, .92)))
    b.part("mouth", lambda s: s.add(ball((0, -.77, .92), (.15, .10, .07)), "mouth"), [(0, -.77, .89), (0, -.77, 1.01)], [0, .4, .75, 1], 14, (.3, .3), (0, 1, 0), (False, True), hide=9, reach=.02, zoom=1.1, rig=on(MOUTH, (0, -.77, .94)))
    # His mustache is two short arms of their own. Pride curls it up.
    curl = [(.03, -.55, .99), (.22, -.63, 1.06), (.50, -.68, 1.00), (.78, -.62, .86), (.94, -.44, .80), (.86, -.29, .86), (.73, -.36, .92)]
    b.part("curl", lambda s: s.add(tube(curl, lambda t: .098 * (1 - .74 * t) * smooth(-.12, .16, t), 40), "curl"), curl, [0, .06, .16, .28, .40, .52, .63, .74, .84, .93, 1], 7, (.2, .2), (0, .3, 1), (True, True), both=True, hide=9, reach=.02, zoom=1.1, rig=on(CURL, (.05, -.55, .98)))
    hoop = vec(.985, -.36, .22); circle = [hoop + vec(np.cos(a) * .02 + .05, np.cos(a) * .135 - .12, np.sin(a) * .135) for a in np.linspace(0, 2 * np.pi, 17)]
    b.part("hoop", lambda s: s.add(tube(circle, .032, 40), "gold"), circle, 13, 5, (.07, .07), (1, 0, 0), hide=9, reach=.01, zoom=.8, rig=on(HOOP, hoop))
    # The soft place, and the fold of skin around it.
    b.part("dome", lambda s: s.add(ball(SOFT * .36, .75), "dome"), [SOFT * .70, SOFT * 1.14], [0, .22, .42, .60, .76, .90, 1], 22, (.8, .8), (0, 1, 0), (False, True), level=SOFT, hide=9, reach=.03, zoom=1.2, rig=on(DOME, SOFT * .70))
    x = vec(1, 0, 0); y = np.cross(SOFT, x); fold = [SOFT * .775 + (x * np.cos(a) + y * np.sin(a)) * .635 for a in np.linspace(0, 2 * np.pi, 25)]
    b.part("fold", lambda s: s.add(tube(fold, lambda t: .070 + .008 * np.cos(t * 14 * np.pi), 60), "fold"), fold, 21, 6, (.14, .14), SOFT, hide=9, reach=.02, rig=on(SKIN))

def hat(b):
    keel = [(x, RIM + hull(x) + .015, DEEP) for x in (-1.69, -1.5, -1.2, -.7, 0, .7, 1.2, 1.5, 1.69)]
    line = [(-LONG - .10, RIM, DEEP), (LONG + .10, RIM, DEEP)]
    def boat(s):
        with s.group():
            s.add(tube([(-LONG, RIM, DEEP), (LONG, RIM, DEEP)], lambda t: hull((t * 2 - 1) * LONG), 90), "wood"); s.cut(plane((0, RIM, 0), (0, 1, 0)), None, .01)
            # The hole that sank it, with splinters around.
            for at, half, a in (((-.80, .72, .88), (.17, .10, .30), .3), ((-.70, .62, .98), (.13, .09, .30), -.35), ((-.95, .60, .82), (.10, .07, .30), .5)): s.cut(box(at, half, .02, turned(-.5, .3, a)), "hole")
    b.part("boat", boat, [(0, RIM, DEEP), (0, RIM + 1.10, DEEP)], [0, .10, .24, .40, .56, .70, .82, .92, 1], 32, (1.9, 1.3), (0, 0, 1), (False, True), level=(0, 1, 0), hide=9, reach=.06, rig=on(HAT))
    inner = Sculpt(); inner.add(tube([(-LONG + .1, RIM, DEEP), (LONG - .1, RIM, DEEP)], lambda t: np.maximum(hull((t * 2 - 1) * LONG) - .09, .01), 90), "lining")
    b.l.append(Loft("lining", inner, [(0, RIM + .005, DEEP), (0, RIM + 1.0, DEEP)], [0, .25, .5, .72, .9, 1], 24, (1.9, 1.3), (0, 0, 1), (False, True), level=(0, 1, 0), hide=9, reach=.06, zoom=.8, inside=True, rig=on(LINING)))
    xs = np.sin(np.linspace(-np.pi / 2, np.pi / 2, 21)) * (LONG - .015); edge = [(x, RIM, DEEP + float(hull(x))) for x in xs] + [(x, RIM, DEEP - float(hull(x))) for x in xs[::-1][1:]]
    b.part("rail", lambda s: s.add(tube(edge, .075, 160), "brass"), edge, 33, 5, (.14, .14), (0, 1, 0), hide=9, reach=.02, zoom=.9, rig=on(HAT))
    stem = [(-1.93, RIM + .22, DEEP), (-1.80, RIM - .02, DEEP), *keel[1:-1], (1.80, RIM - .02, DEEP), (1.93, RIM + .22, DEEP)]
    b.part("keel", lambda s: s.add(tube(stem, lambda t: .070 + .012 * np.cos(t * 2 * np.pi), 90, .9, (0, 0, 1)), "brass"), stem, 21, 6, (.15, .15), (0, 0, 1), (True, True), hide=9, reach=.02, zoom=.9, rig=on(HAT))
    # Two boards that somebody nailed on.
    for x, y, a, half in ((.72, .60, -.22, .34), (-.30, .90, .30, .26)):
        h = float(hull(x)); up = (y - RIM) / h; out = norm(vec(.12 * np.sign(x), up, np.sqrt(max(1 - up * up, .05)))); at = vec(x, RIM, DEEP) + vec(0, up, np.sqrt(max(1 - up * up, .05))) * h; right = norm(np.cross(vec(0, 1, 0), out)); u = np.cross(out, right); long = right * np.cos(a) + u * np.sin(a)
        b.part("board", lambda s: s.add(box(at, (half, .095, .045), .018, axes(x=long, y=np.cross(out, long))), "board"), [at - long * half, at + long * half], [0, .06, .5, .94, 1], 8, (.2, .14), out, (True, True), hide=9, reach=.03, rig=on(HAT))
    # A gold anchor: every captain needs one.
    z = lambda y: DEEP + np.sqrt(max(float(hull(0)) ** 2 - (y - RIM) ** 2, .01)) + .035; A = vec(0, .60, z(.60)); put = lambda x, y, more=0: (x, y, z(y) - x * x * .3 + more)
    def gold(s, line, r): s.add(tube(line, r, 24), "gold")
    for line, r, n in (([put(0, .84), put(0, .60), put(0, .34)], lambda t: .040 + .012 * t, 5), ([put(-.15, .74, .01), put(0, .745, .01), put(.15, .74, .01)], .033, 5), ([put(-.27, .545), put(-.20, .40), put(0, .325), put(.20, .40), put(.27, .545)], lambda t: .030 + .035 * np.sin(np.pi * t), 11), ([put(np.cos(a) * .075, .905 + np.sin(a) * .07) for a in np.linspace(0, 2 * np.pi, 11)], .024, 11)):
        b.part("anchor", lambda s: gold(s, line, r), line, n, 6, (.1, .1), (0, .3, 1), (n < 11 or len(line) == 5, n < 11 or len(line) == 5), hide=9, reach=.035, zoom=1.1, rig=on(ANCHOR, A))
    M = vec(.36, 1.08, .10); mast = [M, M + vec(.05, .34, -.02), M + vec(.13, .74, -.05)]
    b.part("mast", lambda s: (s.add(tube(mast, lambda t: .068 - .012 * t, 20), "wood"), s.cut(plane(mast[-1], (-.5, -1, .2)), "splinter"), s.add(ring(vec(*mast[1]) - vec(0, .06, 0), (.15, 1, 0), .062, .026), "gold")), [*mast[:2], vec(*mast[2]) + vec(.01, .05, 0)], [0, .3, .42, .5, .9, 1], 7, (.14, .14), (0, 0, 1), (False, True), hide=9, reach=.03, rig=on(MAST, M))
    P = vec(*mast[1]) + vec(.03, .12, 0)
    b.part("flag", lambda s: s.add(box(P + vec(.30, .02, 0), (.32, .17, .012), .008), "flag"), [P + vec(-.02, .02, 0), P + vec(.62, .02, 0)], [0, .2, .4, .6, .8, 1], 6, (.04, .3), (0, 1, 0), (True, True), hide=9, reach=.03, zoom=1.1, rig=on(FLAG, P))

def arm(b):
    skin = lambda s: s.add(tube([ARM + vec(0, 0, z) for z in np.linspace(0, REACH, 9)], thick, 60, .92, (0, 1, 0)), "arm")
    b.part("arm", skin, [ARM, ARM + vec(0, 0, REACH + .10)], [*np.linspace(0, .955, 44), .985, 1], 16, (.5, .5), (0, 1, 0), (False, True), hide=9, reach=.04, zoom=.85, rig=on(0))
    for i, t in SUCKERS:
        r = float(thick(t)); a = .52 * (-1) ** i; out = vec(np.sin(a), np.cos(a), 0); at = ARM + vec(0, 0, t * REACH) + out * r * .90; size = r * .44
        def cup(s): s.add(ball(at, (size, size * .62, size), axes(y=out, z=(0, 0, 1))), "cup"); s.cut(ball(at + out * size * .66, size * .50), "well", size * .1)
        b.part("cup", cup, [at - out * size * .1, at + out * size * .62], [0, .72, 1], 7, (size * 1.6, size * 1.6), (0, 0, 1), (False, True), hollow=True, hide=9, reach=size * .5, zoom=.75, rig=on(0))
    for i, t in enumerate(RINGS):
        r = float(thick(t)) + .012; circle = [ARM + vec(np.sin(a) * r, np.cos(a) * r * .94, t * REACH) for a in np.linspace(0, 2 * np.pi, 13)]
        b.part("band", lambda s: s.add(tube(circle, .050, 40, 1.0), "gold"), circle, 13, 5, (.12, .12), (0, 0, 1), hide=9, reach=.02, zoom=.8, rig=on(1 + i))

def spots(p, size=.27):
    """Pale rings on the skin, as on the arms of the real animal. Above 0 inside."""
    q = p + .04 * noise(p, .2, 3)[:, None]; a, _, t = cells(q, size, 11); return .055 + .06 * t - a, t

def relief(b):
    s = b.s
    def f(p, m):
        o = np.zeros(len(p), F); k = np.isin(m, [s.mat(x) for x in ("skin", "arm", "brow", "lid", "curl", "fold")]); q = p[k]
        wart, _, _ = cells(q, .075, 5); o[k] = .006 * fbm(q, .10, 3, 4) + .007 * smooth(.45, .10, wart) * smooth(-.6, .5, noise(q, .35, 8)) + .006 * smooth(-.02, .02, spots(q)[0])
        k = m == s.mat("wood"); q = p[k]; h = strake(q); o[k] = .030 * (h % 1) - .012 * smooth(.06, .0, h % 1) + .003 * noise(q * vec(.12, 1, 1), .02, 6)
        k = np.isin(m, [s.mat("board"), s.mat("splinter")]); o[k] = .005 * noise(p[k] * vec(.15, 1, 1), .025, 6)
        k = m == s.mat("lining"); o[k] = .030 * smooth(.62, .80, np.abs(np.cos(p[k][:, 0] * 9)))
        k = np.isin(m, [s.mat("gold"), s.mat("brass")]); o[k] = .004 * noise(p[k], .05, 6); return o
    return f

def strake(p):
    """The boards of the boat, counted from the edge up."""
    return np.arctan2(p[:, 1] - RIM, np.abs(p[:, 2] - DEEP) + 1e-4) / (np.pi / 2) * 6.0 + .10

def paint_of(b):
    L = lin
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .6, F); kind = lambda *names: np.isin(m, [s.mat(x) for x in names])
        crimson, plum, rose, cream = L(0xb01a14), L(0x480e34), L(0xc84a34), L(0xc08a58)
        def skin(q, low, back):
            """low: how much it belongs to the pale side. back: how much to the dark side."""
            cloud = fbm(q, .30, 3, 5); col = mix(crimson, L(0x7a1024), smooth(-.2, .5, cloud)[:, None]); col = mix(col, plum, smooth(.35, .75, back + .35 * cloud)[:, None])
            d, t = spots(q); col = np.where((d > -.024)[:, None], plum * .8, col); col = np.where((d > 0)[:, None], mix(rose, L(0xe08a5e), t[:, None]), col)
            edge = low + .10 * noise(q, .16, 7); col = np.where((edge > .42)[:, None], L(0x8a2040), col); col = np.where((edge > .50)[:, None], mix(L(0xb8604a), cream, smooth(.5, .9, edge)[:, None]), col)
            return col * (1 + .22 * fbm(q, .06, 3, 4))[:, None]
        k = kind("skin", "fold"); q = p[k]; c[k] = skin(q, 0 * q[:, 1], smooth(.3, -1.1, q[:, 2]) + .3 * smooth(-.4, -1.0, q[:, 1]))
        blush = smooth(.27, .06, length(np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1) - vec(.56, -.42, .82))); c[k] = mix(c[k], L(0xff6a5a), (blush[k] * .6)[:, None])
        k = kind("fold"); c[k] = mix(L(0x7a1c4c), L(0xe05a58), smooth(-.3, .6, (p[k] @ SOFT) * 4 - 3.1)[:, None]) * (1 + .2 * fbm(p[k], .05, 3, 4))[:, None]
        k = kind("arm")
        if k.any():
            q = p[k] - ARM; t = clamp(q[:, 2] / REACH); up = q[:, 1] / thick(t); col = skin(p[k], smooth(.28, 1.25, up) * smooth(.02, .16, t), smooth(.2, -1.2, up) * .55 + .1)
            # The tip is pale, so that its glow is warm white and not red.
            tip = t + .025 * noise(p[k], .12, 9); col = np.where((tip > .80)[:, None], L(0xb83a24), col); col = np.where((tip > .82)[:, None], mix(L(0xd8782c), L(0xf0c070), smooth(.82, .94, tip)[:, None]) * np.where(np.sin(tip * 230) > .72, vec(.62), vec(1.0))[:, None], col); c[k] = col; g[k] = .8
        k = kind("cup"); c[k] = mix(L(0xe4c090), L(0xc07860), smooth(.0, .5, noise(p[k], .1, 3))[:, None]); g[k] = .8; k = kind("well"); c[k] = L(0x7a1c38); g[k] = .5
        k = kind("brow"); c[k] = L(0x5a1546) * (1 + .5 * fbm(p[k], .05, 3, 2))[:, None]; k = kind("lid"); q = p[k]; c[k] = mix(L(0xb0264a), L(0x74184e), smooth(-.1, .12, q[:, 1])[:, None]) * (1 + .3 * fbm(q, .05, 3, 2))[:, None]
        k = kind("curl"); stripe = np.sin(share[k] * 46); c[k] = np.where((share[k] > .86)[:, None], cream, np.where((stripe > .55)[:, None], L(0x8a2a5e), L(0x4a1040))); g[k] = .9
        k = kind("mouth"); c[k] = L(0x2a0618); g[k] = .7; k = kind("dark"); c[k] = L(0x1c0710); g[k] = .2
        k = kind("dome"); q = p[k]; w = np.arccos(clamp(norm(q - SOFT * .36) @ SOFT, -1, 1)); a, a2, _ = cells(q, .21, 4); vein = smooth(.030, .0, a2 - a)
        col = mix(L(0xfff2c0), L(0xffb83a), smooth(.05, .42, w)[:, None]); col = mix(col, L(0xf0641c), smooth(.42, .84, w)[:, None]); c[k] = col * (1 - .42 * vein)[:, None]; g[k] = .9
        k = kind("wood"); q = p[k]; h = strake(q); board = np.floor(h); r = np.sin(board * 12.99 + np.floor(q[:, 0] * 1.1 + board * .37) * 7.1) * .5 + .5; grain = noise(q * vec(.10, 1, 1), .022, 6); col = mix(L(0x5e3a26), L(0x8e6440), r[:, None]); col = mix(col, L(0x4f7f78), (.55 * smooth(.05, .55, fbm(q, .5, 3, 14)))[:, None])
        c[k] = col * (.85 + .22 * grain - .5 * smooth(.09, .0, h % 1))[:, None]; g[k] = .3
        k = kind("board"); c[k] = mix(L(0xc89a62), L(0x9a6c40), smooth(-.4, .5, noise(p[k] * vec(.12, 1, 1), .03, 6))[:, None]); g[k] = .25; k = kind("splinter"); c[k] = L(0xd8b078); g[k] = .1; k = kind("hole"); c[k] = L(0x22141a); g[k] = 0
        k = kind("lining"); q = p[k]; rib = smooth(.62, .80, np.abs(np.cos(q[:, 0] * 9))); c[k] = mix(L(0x5a2f34), L(0x9a6440), rib[:, None]) * (1 + .3 * noise(q * vec(.2, 1, 1), .04, 6))[:, None]; g[k] = .3
        k = kind("gold", "brass"); old = smooth(.05, .5, fbm(p[k], .16, 3, 9)); c[k] = mix(L(0xd89a30), L(0x8a5420), old[:, None]); g[k] = 1; k = kind("brass"); c[k] *= .82
        k = kind("flag")
        if k.any():
            q = p[k]; x, y = q[:, 0] - .42 - .30, q[:, 1] - 1.56; r = np.hypot(x, y); a = np.arctan2(y, x); spiral = np.abs(((r / .055 - a / (2 * np.pi)) % 1) - .5) < .22
            col = np.where((np.abs(y) > .125)[:, None], crimson, cream); c[k] = np.where((spiral & (r < .105))[:, None], L(0x8a1c40), col) * (1 + .15 * fbm(q, .08, 3, 3))[:, None]; g[k] = .1
        k = kind("eye"); g[k] = 1
        if k.any(): c[k] = eye_paint(b, p[k], L(0xf8f0d0), L(0x22b0a0), size=.80, pupil=.30, slit=1.9)
        return c, g
    return paint

def some(w, names):
    """The same net with these lofts only."""
    q = copy.copy(w); inside = np.array([l.name in names for l in w.lofts]); q.tri, q.of = w.tri[inside[w.of]], w.of[inside[w.of]]; q.far, q.far_of = w.far[inside[w.far_of]], w.far_of[inside[w.far_of]]; return q

if __name__ == "__main__":
    folder, size = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 1024
    b = Beast("boss-octopus"); head(b); hat(b); arm(b); b.s.skin = relief(b)
    for l in b.l: l.s.skin = b.s.skin if l.name not in ("eye", "dome", "cup", "mouth") else None
    w = wrap(b.l, b.s, size); color, lean = bake.maps(w, b.s, paint_of(b), size, shade=.12, dark=.5); of_arm = {"arm", "cup", "band"}
    net = parts(some(w, {l.name for l in b.l} - of_arm), "boss-octopus"); more = parts(some(w, of_arm), "arm")
    for d in more: d["p"] = d["p"] - ARM; d["like"] = "boss-octopus"
    net[0]["images"] = (bake.picture(color, 82), bake.picture(bake.half(lean), 80, False)); print("  kB", bake.glb(f"{folder}/boss-octopus.glb", net + more, press=True) // 1024)
