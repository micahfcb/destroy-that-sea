"""The two sharks of the later water. Their body says how to beat them.
tiger: it wears a round toy helmet that bubbles bounce off. Behind it the flank is bare and warm: shoot there.
hammer: a lean racer with silly eyes. It charges twice (two pale dots), then its gills glow: it is out of breath.
Warm light on an animal always means "here". Use: python sharks.py <output folder> tiger|hammer [size of the picture]"""
from pack import *
from fish import rays
from shark import MOUTH, calm_eyes, chompers, smile

JAW = rig(jaw=lambda p: smooth(.34, .60, p[:, 2]))
FLICK = rig(trail=lambda p: -.35 * smooth(-1.35, -1.7, p[:, 2]))
FLAP = rig(fin=lambda p: smooth(.32, 1.25, np.abs(p[:, 0])))

def tail_fins(b, high=1.02, low=.64, far=-2.16, thick=.075):
    b.fin("tail", [(0, .04, -1.36), (0, .34, -1.58), (0, high * .69, -1.86), (0, high, far)], [(0, .06, -1.66), (0, .30, -1.80), (0, high * .61, -2.02), (0, high - .05, far - .08)], thick=thick, rig=FLICK)
    b.fin("tail", [(0, .10, -1.36), (0, -.14, -1.56), (0, -low * .66, -1.80), (0, -low, -2.04)], [(0, .08, -1.66), (0, -.10, -1.76), (0, -low * .56, -1.92), (0, -low + .05, -2.12)], thick=thick * .93, rig=FLICK)

# ---------------------------------------------------------------- tiger
BODY = [(1.58, .06, .03), (1.49, .065, .15), (1.28, .07, .265), (.98, .065, .385), (.60, .06, .485), (.20, .06, .515), (-.25, .05, .465), (-.68, .055, .345), (-1.08, .065, .205), (-1.40, .075, .115), (-1.62, .08, .06)]
LEAN = -.30  # the plates lie back at the top, like the visor of a helmet
# Each plate: where it begins and ends at the height of the eye line, how low it reaches, and how far it stands off at its start and end.
PLATES = [(.76, 1.70, -.035, .075, .030), (.30, .84, -.30, .098, .030), (-.13, .40, -.20, .088, .025)]
TIGER_EYE, TIGER_LOOK = (.235, .325, 1.06), (.34, .06, .94)
RIVETS = ((.42, .36, .42), (.50, .02, .42), (.40, .36, 0), (.50, .02, 0))
def edge(z): return plane((0, .06, z), (0, LEAN, -1))

def plate(b, i, mat):
    back, front, low, off, on = PLATES[i]; s = b.s; z = np.array([r[0] for r in BODY], F); lift = np.interp(z, [back - .15, back, front], [off, off, on])
    fine = curve(BODY, 60); lift = np.interp(fine[:, 0], [back, front], [off, on]); rows = [(float(q[0]), float(q[1]), float(max(q[2], .004) + l)) for q, l in zip(fine[::4], lift[::4])]
    if i == 0: rows[0] = (1.60, .075, .085)
    with s.group():
        b.trunk(rows, mat, .97)
        s.cut(plane((0, .06, back), (0, -LEAN, 1)), mat, .06)
        if front < 1.6: s.cut(edge(front), mat, .05)
        s.cut(plane((0, low, back), (0, 1, .14 if i else .10)), mat, .06)

def tiger():
    b = Beast("shark-tiger"); s = b.s
    def body(s):
        b.trunk(BODY, "skin", .95)
        s.add(ball((.30, -.07, .66), (.17, .19, .28)), "skin", .14, both=True); s.add(ball((.25, .02, -.42), (.20, .24, .46)), "skin", .12, both=True)       # cheeks, and the round bare flank
        s.add(limb((.10, .085, -1.25), (.115, .085, -1.60), .050, .024), "skin", .06, both=True)
        for i in (2, 1, 0): plate(b, i, f"plate{i}")
        s.add(ball((TIGER_EYE[0] * .92, TIGER_EYE[1] - .07, TIGER_EYE[2] - .13), (.175, .165, .19)), "plate0", .10, both=True); s.add(ball((0, .13, 1.32), (.22, .15, .28)), "plate0", .12)   # the helmet swells around the eyes, and its nose is round
        for z, r in ((-.42, .080), (-.62, .068), (-.80, .055)): y = float(np.interp(-z, [-q[0] for q in BODY], [q[1] + q[2] for q in BODY])); s.add(ball((0, y - .005, z), (r * .8, r * .7, r * 1.35), turned(-.30)), "plate2", .02)  # buttons along the back
        for x, y, z in RIVETS: s.add(ball(s.hit((x * 3, .06 + (y - .06) * 3, z), (-x, .06 - y, 0), 3), .042), "rivet", .008, both=True)
        s.cut(ball((0, -.275, .94), (.315, .165, .50)), "gum", .025); s.cut(ball((0, -.23, .66), (.19, .12, .30)), "throat", .06)
        smile(s, [(-.175, .90), (-.13, .74), (-.045, .60), (.04, .54)], .026)
        s.cut(ball((.105, .180, 1.485), (.022, .015, .028)), "gill", .012, both=True)
    top, end = 1.625, -1.60; cut = lambda z: (z + .010, z - .035)
    b.part("body", body, [(0, .075, top), (0, .07, 1.2), (0, .065, .8), (0, .055, .1), (0, .055, -.9), (0, .08, end)], [0, *rings(top, end, 1.60, 1.54, 1.44, 1.32, 1.19, 1.06, .94, .84, *cut(.76), .60, .46, *cut(.30), .16, .02, *cut(-.13), -.26, -.40, -.56, -.73, -.90, -1.07, -1.24, -1.40, -1.52), 1], 28, (.80, .80), (0, 1, 0), (True, True), reach=.045, even=True, mid=(2, 1),
           level=lambda t: (0, LEAN * float(smooth(.10, .26, t) * smooth(.75, .55, t)), -1))
    def jaw(s):
        s.add(ball((0, -.325, .80), (.345, .160, .525)), "skin"); s.add(ball((0, -.335, 1.14), (.15, .080, .12)), "skin", .10)
        with s.group(): s.add(ball((0, -.335, .82), (.375, .185, .560)), "plate3"); s.cut(plane((0, 0, .72), (0, -.2, 1)), "plate3", .05); s.cut(plane((0, -.285, 1), (0, -1, .10)), "plate3", .05)   # a round chin guard
        s.cut(ball((0, -.175, .89), (.265, .130, .44)), "gum", .022); s.add(ball((0, -.305, .86), (.165, .065, .31)), "tongue", .03)
    b.part("jaw", jaw, [(0, -.36, 1.40), (0, -.39, .85), (0, -.36, .30)], [0, .02, .06, .12, .2, .3, .42, .55, .64, .70, .85, 1], 20, (.55, .36), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, rig=JAW)
    chompers(b, ((.27, 1.15), (.86, 1.05)), ((.55, .8),))
    b.fin("dorsal", [(0, .48, .38), (0, .80, .16), (0, 1.02, -.12), (0, 1.10, -.36)], [(0, .42, -.30), (0, .62, -.24), (0, .84, -.31), (0, 1.05, -.45)], thick=.13)
    b.fin("dorsal2", [(0, .18, -.92), (0, .29, -1.02), (0, .36, -1.14)], [(0, .15, -1.12), (0, .23, -1.14), (0, .33, -1.21)], thick=.045, rings=6); b.fin("anal", [(0, -.10, -.94), (0, -.20, -1.04), (0, -.28, -1.16)], [(0, -.08, -1.14), (0, -.15, -1.16), (0, -.25, -1.22)], thick=.045, rings=6)
    b.fin("arm", [(.32, -.17, .50), (.72, -.29, .32), (1.06, -.42, .02), (1.28, -.53, -.34)], [(.30, -.19, .0), (.66, -.31, -.08), (.98, -.44, -.24), (1.24, -.54, -.44)], (.28, 1, 0), .11, both=True, rings=10, rig=FLAP)
    b.fin("hip", [(.13, -.22, -.62), (.27, -.33, -.76), (.38, -.42, -.94)], [(.11, -.20, -.88), (.22, -.31, -.94), (.35, -.42, -1.03)], (.7, 1, 0), .05, both=True, rings=6)
    tail_fins(b, .96, .60, -2.14, .085); b.eye(TIGER_EYE, .170, TIGER_LOOK, 1.9, under=.75, roll=.55); calm_eyes(b); return b

def flank(p):
    """The bare side: 1 in the middle, 0 outside."""
    return smooth(1.0, .45, np.hypot((p[:, 2] + .50) / .60, (p[:, 1] - .035) / .285)) * (np.abs(p[:, 0]) > .06)
def stripes(p):
    """Soft round bands, above 0 inside. They hang down from the back and end round."""
    y, z = p[:, 1], p[:, 2]; return np.sin((z + .10 * y) * 21) - .25 - 1.7 * smooth(.20, -.16, y)

def tiger_skin(s):
    def skin(p, m): return np.where(m == s.mat("skin"), .0010 * fbm(p, .09, 2, 2), 0).astype(F)
    return skin

def tiger_paint(b):
    L = lin; BACK, SIDE, BELLY, INK, FIN = L(0x129c8c), L(0x35cdb0), L(0xfff0d2), L(0x0b6e76), L(0x0f8f86); STEEL, SHINE, RIM, BAND = L(0x86aaf0), L(0xbcd4ff), L(0x4f74d6), L(0x2f5fd8); EMBER, CORE, COAL = L(0xff6a1e), L(0xffc04a), L(0xe2521a)
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.full(len(p), .16, F); y, z = p[:, 1], p[:, 2]; cloud = fbm(p, .30, 2, 5)
        k = np.isin(m, [s.mat("skin"), s.mat("fin")]); fin = m == s.mat("fin"); col = mix(SIDE, BACK, smooth(-.02, .34, y)[:, None]) * (1 + .06 * cloud)[:, None]
        band = stripes(p); col = mix(col, INK, (smooth(-.05, .05, band) * (z < .5))[:, None])
        line = y + .145 - .05 * np.sin(z * 2.4 + .5) + .10 * smooth(-.9, -1.5, z); col = mix(col, BELLY, (smooth(.008, -.008, line) * ~fin)[:, None])
        # The bare flank: bright in the middle, crossed by soft darker stripes.
        f = flank(p) * ~fin; warm = mix(EMBER, CORE, smooth(.25, .95, f)[:, None]); cool = smooth(-.05, .10, band + .25) * .75; warm = mix(warm, COAL, cool[:, None]); t = smooth(.02, .16, f); col = mix(col, warm, t[:, None]); glow = t * (.35 + .65 * f) * (1 - cool * .55)
        root = np.where(np.abs(p[:, 0]) > .2, (np.abs(p[:, 0]) - .3) / 1.0, np.where(z < -1.3, (np.abs(y - .05)) / .95, (y - .45) / .65)); ray = rays(p, (0, .1, 1.4), 60); col = np.where(fin[:, None], mix(SIDE, FIN, smooth(-.1, .5, root)[:, None]) * (1 + .05 * ray)[:, None], col); col = mix(col, INK, (smooth(.84, .88, root) * fin)[:, None])
        c[k] = col[k]; a[k] = np.maximum(.16, glow)[k]
        # The helmet: smooth pale steel, a darker rim along every edge but none by the eyes, where it would look like a frown, one blue band over the middle.
        k = np.isin(m, [s.mat(f"plate{i}") for i in range(4)]); q = p[k]; bend = clamp((s.field(q - n[k] * .050)[0] + .050) / .030); col = mix(STEEL, SHINE, smooth(-.2, .9, n[k][:, 1] + .2 * cloud[k])[:, None]); col = mix(col, BAND, (smooth(.105, .090, np.abs(q[:, 0])) * (q[:, 1] > .1))[:, None]); a[k] = .10; c[k] = mix(col, RIM, (smooth(.35, .75, bend) * smooth(.92, .84, q[:, 2]))[:, None])
        c[(m == s.mat("skin")) & (z > 1.18) & (y < -.2)] = STEEL   # the tip of the chin
        for name, color, light in (*((k, v, .16 if k == "smile" else .3) for k, v in MOUTH.items()), ("gill", 0x3f62b8, .1), ("dark", 0x0f8f86, .2), ("rivet", 0xf4f8ff, .3), ("lid", 0x9ab8f4, .12)): j = m == s.mat(name); c[j] = L(color); a[j] = light
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], L(0xffffff), L(0xe0782a), size=.66, pupil=.38); a[j] = .4
        return c, a
    return paint

# ---------------------------------------------------------------- hammer
LEAN_BODY = [(1.40, .06, .05), (1.30, .06, .10), (1.05, .05, .20), (.78, .04, .315), (.42, .04, .43), (.05, .045, .455), (-.35, .045, .395), (-.78, .05, .275), (-1.14, .06, .16), (-1.42, .075, .095), (-1.62, .08, .055)]
HAMMER_EYE, HAMMER_LOOK = (.870, .165, 1.10), (.16, .06, .98)
def hammer():
    b = Beast("shark-hammer"); s = b.s
    wing = [(-.90, .125, 1.045), (-.62, .095, 1.225), (-.30, .075, 1.335), (0, .065, 1.375), (.30, .075, 1.335), (.62, .095, 1.225), (.90, .125, 1.045)]
    def body(s):
        b.trunk(LEAN_BODY, "skin", .90)
        with s.group(.10):   # the hammer: a thick, smooth wing
            s.add(tube(wing, lambda t: .175 - .045 * np.abs(t * 2 - 1) ** 2 + .035 * smooth(.80, 1, np.abs(t * 2 - 1)), 40, .56, (0, 1, 0)), "skin")
            s.add(ball((HAMMER_EYE[0] - .03, HAMMER_EYE[1] - .02, HAMMER_EYE[2] - .09), (.150, .150, .160)), "skin", .08, both=True)
        s.add(ball((0, .30, .12), (.12, .17, .50)), "skin", .16); s.add(ball((.26, -.05, .42), (.14, .17, .30)), "skin", .14, both=True)
        s.add(limb((.10, .085, -1.25), (.115, .085, -1.60), .045, .022), "skin", .06, both=True)
        s.cut(ball((0, -.225, .87), (.250, .140, .37)), "gum", .025); s.cut(ball((0, -.20, .66), (.16, .10, .24)), "throat", .05)
        for i in range(5): z = .30 - i * .098; r = .425 - i * .003; pts = [(np.cos(a) * r * .93, .045 + np.sin(a) * r, z - np.cos(a * 2.2) * .06) for a in np.linspace(-.62 + .05 * i, .56 - .05 * i, 7)]; s.cut(tube(pts, lambda t: .027 * np.sin(np.pi * clamp(t, .06, .94)) + .001, 14), "gill", .030, both=True)
        smile(s, [(-.135, .80), (-.10, .66), (-.03, .55), (.045, .50)], .022)
    top, end = 1.42, -1.60
    b.part("body", body, [(0, .06, top), (0, .05, 1.0), (0, .04, .5), (0, .045, -.2), (0, .05, -.9), (0, .08, end)], [0, *rings(top, end, 1.36, 1.24, 1.12, 1.00, .88, .76, .64, .52, .40, .28, .16, .04, -.08, -.20, -.34, -.50, -.68, -.86, -1.04, -1.22, -1.40, -1.52), 1], 24, (lambda t: .24 if t < .15 else .70, .70), (0, 1, 0), (True, True), level=(0, 0, -1), reach=.03, even=True, mid=(2, 1))
    b.l.append(Loft("wing", b.l[0].s, [(0, .068, 1.370), (.30, .075, 1.335), (.62, .095, 1.220), (.865, .135, 1.030)], [0, .09, .18, .28, .38, .48, .58, .67, .75, .83, .90, .96, 1], 16, (.15, .26), (0, 0, 1), (False, True), level=lambda t: (1, 0, -.80 * float(smooth(.05, .7, t))), both=True, reach=.03, mid=(2, 2)))
    def jaw(s):
        s.add(ball((0, -.265, .78), (.270, .120, .40)), "skin"); s.add(ball((0, -.275, 1.02), (.14, .070, .13)), "skin", .08); s.cut(ball((0, -.150, .84), (.205, .105, .335)), "gum", .022); s.add(ball((0, -.255, .80), (.125, .055, .245)), "tongue", .03)
    b.part("jaw", jaw, [(0, -.29, 1.17), (0, -.31, .80), (0, -.29, .38)], [0, .03, .10, .2, .32, .46, .6, .75, .88, 1], 18, (.42, .28), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, rig=JAW)
    chompers(b, ((.30, 1.05), (.95, .95)), ((.60, .7),), z=.865, wide=.225, deep=.325, y=-.120, dy=-.195)
    b.fin("dorsal", [(0, .40, .34), (0, .78, .14), (0, 1.16, -.18), (0, 1.40, -.56)], [(0, .38, -.22), (0, .62, -.17), (0, .98, -.32), (0, 1.35, -.64)], thick=.10, rings=10)   # tall and swept: made for speed
    b.fin("dorsal2", [(0, .18, -.90), (0, .29, -1.00), (0, .36, -1.16)], [(0, .15, -1.12), (0, .22, -1.13), (0, .33, -1.24)], thick=.04, rings=6); b.fin("anal", [(0, -.08, -.92), (0, -.20, -1.02), (0, -.29, -1.18)], [(0, -.06, -1.14), (0, -.14, -1.15), (0, -.26, -1.25)], thick=.04, rings=6)
    b.fin("arm", [(.27, -.15, .40), (.68, -.25, .20), (1.06, -.38, -.16), (1.30, -.48, -.58)], [(.27, -.16, -.02), (.60, -.26, -.10), (.94, -.39, -.34), (1.25, -.49, -.66)], (.28, 1, 0), .08, both=True, rings=10, rig=FLAP)
    b.fin("hip", [(.12, -.18, -.58), (.26, -.29, -.72), (.36, -.38, -.92)], [(.10, -.16, -.84), (.20, -.27, -.90), (.33, -.38, -1.01)], (.7, 1, 0), .045, both=True, rings=6)
    tail_fins(b, 1.16, .60, -2.24, .07); b.eye(HAMMER_EYE, .165, HAMMER_LOOK, 1.9, under=.80, roll=.55); calm_eyes(b); return b

DOTS = ((.02, .37, .055), (-.17, .345, .045))   # (z, y, half size): two dots on each side of the back, for two charges
def dots(p):
    """Above 0 inside a dot."""
    return np.max([r - np.hypot(p[:, 2] - z, p[:, 1] - y) for z, y, r in DOTS], 0)
def hammer_skin(s):
    def skin(p, m): return np.where(m == s.mat("skin"), .0010 * fbm(p, .09, 2, 2), 0).astype(F)
    return skin
def hammer_paint(b):
    L = lin; BACK, SIDE, BELLY, FIN, TIP, MARK, HEAT = L(0x8646f4), L(0xae7cff), L(0xfff0e0), L(0x7038e0), L(0x4f25b8), L(0xe8dcff), L(0xff7a5a)
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.full(len(p), .16, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud = fbm(p, .30, 2, 5); fin = m == s.mat("fin"); k = np.isin(m, [s.mat("skin"), s.mat("fin")])
        col = mix(SIDE, BACK, smooth(-.02, .36, y + .10 * n[:, 1])[:, None]) * (1 + .06 * cloud)[:, None]
        front = smooth(.85, 1.05, z); line = y + .12 - .05 * np.sin(z * 2.4 + .5) + .10 * smooth(-.9, -1.5, z); line = mix(line, y - .035 + .03 * n[:, 1], front); col = mix(col, BELLY, (smooth(.008, -.008, line) * ~fin)[:, None])
        # Warm gills. They glow when the shark is out of breath, because the light of the whole animal rises then.
        heat = smooth(1, .35, np.hypot((z - .10) / .34, (y - .03) / .30)) * (x > .1) * ~fin; col = mix(col, HEAT, (heat * .75)[:, None])
        root = np.where(x > .2, (x - .3) / 1.0, np.where(z < -1.3, np.abs(y - .05) / 1.1, (y - .40) / 1.0)); ray = rays(p, (0, .1, 1.4), 60); col = np.where(fin[:, None], mix(SIDE, FIN, smooth(-.1, .5, root)[:, None]) * (1 + .05 * ray)[:, None], col); col = np.where((fin & (n[:, 1] < -.35) & (x > .2))[:, None], BELLY * .95, col); col = mix(col, TIP, (smooth(.82, .86, root) * fin)[:, None])
        col = mix(col, MARK, (smooth(-.004, .004, dots(p)) * ~fin)[:, None]); c[k] = col[k]; a[k] = np.maximum(.16, heat * .35)[k]
        for name, color, light in (*((k, v, .16 if k == "smile" else .3) for k, v in MOUTH.items()), ("gill", 0xff9a2a, .65), ("dark", 0x7038e0, .2), ("lid", 0x7a3ff0, .22)): j = m == s.mat(name); c[j] = L(color); a[j] = light
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], L(0xffffff), L(0x2a9ae0), size=.62, pupil=.34); a[j] = .4
        return c, a
    return paint

MAKE = {"tiger": (tiger, tiger_skin, tiger_paint), "hammer": (hammer, hammer_skin, hammer_paint)}
if __name__ == "__main__":
    make, skin, paint = MAKE[sys.argv[2]]; b = make(); b.s.skin = skin(b.s); pack(b, sys.argv[1], paint(b), int(sys.argv[3]) if len(sys.argv) > 3 else 1024, 76, plain=("tooth", "eye"))
