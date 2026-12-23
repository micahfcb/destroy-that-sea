"""The two sharks of the later water. Their body says how to beat them.
tiger: a face of old bone plates that bubbles bounce off. Behind them the flank is bare and glows like embers: shoot there.
hammer: a lean racer. It charges twice, then its gills burn: it is out of breath.
Warm light on an animal always means "here". Use: python sharks.py <output folder> tiger|hammer [size of the picture]"""
from pack import *
from fish import rays

JAW = rig(jaw=lambda p: smooth(.34, .60, p[:, 2]))
FLICK = rig(trail=lambda p: -.35 * smooth(-1.35, -1.7, p[:, 2]))
FLAP = rig(fin=lambda p: smooth(.32, 1.25, np.abs(p[:, 0])))

def grin(b, high, low, z=.945, wide=.292, deep=.43, y=-.150, dy=-.235, size=1.0):
    """Two rows of flat blades in the curve of the mouth, leaning back. high, low: how long each tooth is."""
    step = 1.75 / max(len(high) - 1, 1)
    def blade(p, tip, out, thick, **more): b.part("tooth", lambda s: s.add(tube([p + (p - tip) * .2, mix(p, tip, .5) + out * .008, tip], lambda t: thick * (1 - t) ** .8 + .002, 10, .5, out), "tooth"), [p + (p - tip) * .1, tip], [0, .45, 1], 4, (.07, .045), out, (False, True), both=True, reach=.004, zoom=.8, hide=.05, **more)
    for i, k in enumerate(high):
        a = .10 + i * step; out = vec(np.sin(a), 0, np.cos(a)); p = vec(wide * out[0], y - .012 * out[0], z + deep * out[2]); blade(p, p + vec(0, -.105 * k * size, 0) - out * .018, out, .038 * k * size)
    for i, k in enumerate(low):
        a = .215 + i * step; out = vec(np.sin(a), 0, np.cos(a)); p = vec((wide - .024) * out[0], dy, z - .05 + (deep - .025) * out[2]); blade(p, p + vec(0, .088 * k * size, 0) - out * .02, out, .033 * k * size, rig=JAW)

def tail_fins(b, high=1.02, low=.64, far=-2.16, thick=.075):
    b.fin("tail", [(0, .04, -1.36), (0, .34, -1.58), (0, high * .69, -1.86), (0, high, far)], [(0, .06, -1.66), (0, .30, -1.80), (0, high * .61, -2.02), (0, high - .05, far - .08)], thick=thick, rig=FLICK)
    b.fin("tail", [(0, .10, -1.36), (0, -.14, -1.56), (0, -low * .66, -1.80), (0, -low, -2.04)], [(0, .08, -1.66), (0, -.10, -1.76), (0, -low * .56, -1.92), (0, -low + .05, -2.12)], thick=thick * .93, rig=FLICK)

# ---------------------------------------------------------------- tiger
BODY = [(1.58, .06, .03), (1.49, .065, .15), (1.28, .07, .265), (.98, .065, .385), (.60, .06, .485), (.20, .06, .515), (-.25, .05, .465), (-.68, .055, .345), (-1.08, .065, .205), (-1.40, .075, .115), (-1.62, .08, .06)]
LEAN = -.30  # the plates lie back at the top, like the visor of a helmet
# Each plate: where it begins and ends at the height of the eye line, how low it reaches, and how far it stands off at its start and end.
PLATES = [(.76, 1.70, -.035, .075, .030), (.30, .84, -.30, .098, .030), (-.13, .40, -.20, .088, .025)]
def edge(z): return plane((0, .06, z), (0, LEAN, -1))

def plate(b, i, mat):
    back, front, low, off, on = PLATES[i]; s = b.s; z = np.array([r[0] for r in BODY], F); lift = np.interp(z, [back - .15, back, front], [off, off, on])
    fine = curve(BODY, 60); lift = np.interp(fine[:, 0], [back, front], [off, on]); rows = [(float(q[0]), float(q[1]), float(max(q[2], .004) + l)) for q, l in zip(fine[::4], lift[::4])]
    if i == 0: rows[0] = (1.60, .070, .06)
    with s.group():
        b.trunk(rows, mat, .97)
        s.cut(plane((0, .06, back), (0, -LEAN, 1)), mat, .035)
        if front < 1.6: s.cut(edge(front), mat, .02)
        s.cut(plane((0, low, back), (0, 1, .14 if i else .10)), mat, .035)

def tiger():
    b = Beast("shark-tiger"); s = b.s
    def body(s):
        b.trunk(BODY, "skin", .95)
        s.add(ball((.30, -.07, .66), (.17, .19, .28)), "skin", .14, both=True); s.add(ball((.25, .02, -.42), (.20, .24, .46)), "skin", .12, both=True)       # cheeks, and the round bare flank
        s.add(limb((.10, .085, -1.25), (.115, .085, -1.60), .050, .024), "skin", .06, both=True)
        for i in (2, 1, 0): plate(b, i, f"plate{i}")
        s.add(limb((0, .335, 1.30), (0, .545, .74), .040, .060), "plate0", .07); s.add(limb((.12, .225, 1.27), (.395, .385, .78), .050, .096), "plate0", .035, both=True); s.add(limb((.385, .385, .80), (.535, .535, .54), .088, .016), "plate0", .03, both=True)   # the keel of the skull, and hard brows that end in horns
        s.add(limb((0, .565, .62), (0, .60, .34), .035, .055), "plate1", .06); s.add(ball((.40, .02, .50), (.10, .13, .17)), "plate1", .08, both=True)
        for z, r in ((-.42, .085), (-.62, .072), (-.80, .058)): y = float(np.interp(-z, [-q[0] for q in BODY], [q[1] + q[2] for q in BODY])); s.add(ball((0, y - .005, z), (r * .8, r * .7, r * 1.35), turned(-.30)), "plate2", .012)  # studs along the back
        for x, y, z, r in ((.33, .47, .30, .05), (.545, .16, .30, .038), (.46, .30, -.13, .055), (.15, .57, -.13, .040), (.545, -.03, -.13, .042)): s.cut(ball((x, y, z + LEAN * (y - .06)), r), "skin", .012, both=True)   # old bites in the rims
        s.cut(ball((.345, .160, 1.00), (.120, .088, .120)), "socket", .03, both=True)
        s.cut(ball((0, -.275, .94), (.315, .165, .50)), "gum", .025); s.cut(ball((0, -.23, .66), (.19, .12, .30)), "throat", .06)
        for i in range(3): z = -.205 - i * .085; r = .475 - i * .012; pts = [(np.cos(a) * r * .98, .04 + np.sin(a) * r, z - np.cos(a * 2.2) * .05) for a in np.linspace(-.50 + .05 * i, .36 - .05 * i, 7)]; s.cut(tube(pts, lambda t: .019 * np.sin(np.pi * clamp(t, .06, .94)) + .001, 14), "gill", .022, both=True)
        s.cut(ball((.075, .045, 1.555), (.018, .012, .024)), "socket", .012, both=True)
    top, end = 1.625, -1.60; cut = lambda z: (z + .010, z - .035)
    b.part("body", body, [(0, .075, top), (0, .07, 1.2), (0, .065, .8), (0, .055, .1), (0, .055, -.9), (0, .08, end)], [0, *rings(top, end, 1.60, 1.54, 1.44, 1.32, 1.19, 1.06, .94, .84, *cut(.76), .60, .46, *cut(.30), .16, .02, *cut(-.13), -.26, -.40, -.56, -.73, -.90, -1.07, -1.24, -1.40, -1.52), 1], 28, (.80, .80), (0, 1, 0), (True, True), reach=.045, even=True, mid=(2, 1),
           level=lambda t: (0, LEAN * float(smooth(.10, .26, t) * smooth(.75, .55, t)), -1))
    def jaw(s):
        s.add(ball((0, -.325, .80), (.345, .160, .525)), "skin"); s.add(ball((0, -.335, 1.14), (.18, .095, .16)), "skin", .10)
        with s.group(): s.add(ball((0, -.335, .82), (.375, .185, .560)), "plate3"); s.cut(plane((0, 0, .72), (0, -.2, 1)), "plate3", .03); s.cut(plane((0, -.255, 1), (0, -1, .10)), "plate3", .03)   # a guard of bone under the chin
        s.add(limb((0, -.50, .84), (0, -.44, 1.28), .030, .045), "plate3", .06); s.cut(ball((0, -.175, .89), (.265, .130, .44)), "gum", .022); s.add(ball((0, -.305, .84), (.13, .05, .30)), "tongue", .04)
    b.part("jaw", jaw, [(0, -.36, 1.40), (0, -.39, .85), (0, -.36, .30)], [0, .02, .06, .12, .2, .3, .42, .55, .64, .70, .85, 1], 20, (.55, .36), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, rig=JAW)
    grin(b, (1.0, 1.15, .85, 1.1, .85, .7), (1.0, 1.2, .8, 1.0, .7), size=1.12)
    b.fin("dorsal", [(0, .48, .38), (0, .80, .16), (0, 1.02, -.12), (0, 1.10, -.36)], [(0, .42, -.30), (0, .62, -.24), (0, .84, -.31), (0, 1.05, -.45)], thick=.13)
    b.fin("dorsal2", [(0, .18, -.92), (0, .29, -1.02), (0, .36, -1.14)], [(0, .15, -1.12), (0, .23, -1.14), (0, .33, -1.21)], thick=.045, rings=6); b.fin("anal", [(0, -.10, -.94), (0, -.20, -1.04), (0, -.28, -1.16)], [(0, -.08, -1.14), (0, -.15, -1.16), (0, -.25, -1.22)], thick=.045, rings=6)
    b.fin("arm", [(.32, -.17, .50), (.72, -.29, .32), (1.06, -.42, .02), (1.28, -.53, -.34)], [(.30, -.19, .0), (.66, -.31, -.08), (.98, -.44, -.24), (1.24, -.54, -.44)], (.28, 1, 0), .11, both=True, rings=10, rig=FLAP)
    b.fin("hip", [(.13, -.22, -.62), (.27, -.33, -.76), (.38, -.42, -.94)], [(.11, -.20, -.88), (.22, -.31, -.94), (.35, -.42, -1.03)], (.7, 1, 0), .05, both=True, rings=6)
    tail_fins(b, .96, .60, -2.14, .085); b.eye((.310, .160, 1.000), .088, (.70, .06, .72), .38); return b

SCARS = [((.09, .47, 1.22), (.24, .40, .93)), ((.13, .47, 1.20), (.28, .39, .90)), ((.17, .46, 1.17), (.31, .38, .88)), ((.53, .22, .66), (.55, -.05, .46)), ((.54, .17, .72), (.56, -.10, .52)), ((.30, .52, .24), (.44, .38, .02)), ((-.10, .43, 1.30), (-.02, .50, 1.02)), ((.20, .55, .60), (.36, .48, .44)), ((.14, -.50, .95), (.26, -.42, 1.12))]
def flank(p):
    """The bare side: 1 in the middle, 0 outside."""
    q = (length(np.stack([(p[:, 2] + .50) / .60, (p[:, 1] - .035) / .285, p[:, 0] * 0], 1)) + .10 * noise(p, .16, 21)) ; return smooth(1.0, .45, q) * (np.abs(p[:, 0]) > .06)
def stripes(p):
    """Bent dark bands, above 0 inside. They are widest on the back and end in points."""
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; return np.sin((z + .12 * y + .05 * np.sin(y * 9)) * 27 + .9 * noise(p, .20, 4)) - .20 - 1.6 * smooth(.18, -.20, y) + .25 * noise(p, .06, 6)

def tiger_skin(s):
    bony = [s.mat(f"plate{i}") for i in range(4)]
    def skin(p, m):
        hard = np.isin(m, bony); a, a2, _ = cells(p, .34, 5); lie = p[:, 2] + LEAN * p[:, 1]; pits = smooth(.34, .10, cells(p, .028, 9)[0])
        bone = .008 * smooth(.0, .055, a2 - a) + .0026 * np.sin(lie * 95 + 2.5 * noise(p, .22, 7)) * smooth(-.3, .3, noise(p, .3, 8)) - .0045 * pits * smooth(-.1, .4, noise(p, .12, 14)) + .004 * fbm(p, .12, 3, 2) - .016 * gouges(p, SCARS, .017)
        return np.where(hard, bone, np.where(m == s.mat("skin"), .0022 * fbm(p, .05, 3, 2) + .006 * flank(p) * np.sin(p[:, 2] * 27 + 1), 0)).astype(F)
    return skin

def tiger_paint(b):
    L = lin; BACK, SIDE, BELLY, INK, FIN = L(0x24342f), L(0x5d6b4e), L(0xb9ab86), L(0x0e1413), L(0x26332e); BONE, OLD, RIM, DIRT = L(0x7d8685), L(0x4a5355), L(0xd6cbae), L(0x1c2220); EMBER, CORE, COAL = L(0xff4a12), L(0xffb648), L(0x8a1c0a)
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.full(len(p), .05, F); y, z = p[:, 1], p[:, 2]; cloud, fine = fbm(p, .22, 3, 5), noise(p, .018, 9)
        k = np.isin(m, [s.mat("skin"), s.mat("fin")]); fin = m == s.mat("fin"); col = mix(SIDE, BACK, smooth(-.02, .34, y + .12 * cloud)[:, None]) * (1 + .18 * cloud + .08 * fine)[:, None]
        band = stripes(p); col = np.where((band > 0)[:, None] & (z < .5)[:, None], INK * (1 + .3 * cloud)[:, None], col)
        line = y + .145 - .05 * np.sin(z * 2.4 + .5) - .03 * noise(p * vec(1, 1, .5), .09, 7) - .012 * noise(p, .022, 8) + .10 * smooth(-.9, -1.5, z); col = np.where((line < 0)[:, None] & ~fin[:, None], BELLY * (1 + .06 * cloud)[:, None], col)
        # The bare flank: hot in the middle, crossed by cooling dark stripes.
        f = flank(p) * ~fin; hot = smooth(.25, .95, f + .15 * cloud); warm = mix(mix(COAL, EMBER, smooth(.05, .5, f)[:, None]), CORE, hot[:, None]); cool = smooth(-.05, .22, band + .25) * .80; warm = mix(warm, COAL * .35, cool[:, None]); t = smooth(.02, .22, f); col = mix(col, warm, t[:, None]); glow = t * (.25 + .75 * f) * (1 - cool * .92)
        root = np.where(np.abs(p[:, 0]) > .2, (np.abs(p[:, 0]) - .3) / 1.0, np.where(z < -1.3, (np.abs(y - .05)) / .95, (y - .45) / .65)); ray = rays(p, (0, .1, 1.4), 60); col = np.where(fin[:, None], mix(SIDE * .8, FIN, smooth(-.1, .5, root + .3 * cloud)[:, None]) * (1 + .10 * ray + .1 * cloud)[:, None], col); col = np.where((fin & (root > .86 + .05 * ray))[:, None], INK, col)
        c[k] = col[k]; a[k] = np.maximum(.05, glow)[k]
        # Bone: worn pale on every edge, dirt in cracks and pits, bright scratches.
        k = np.isin(m, [s.mat(f"plate{i}") for i in range(4)]); q = p[k]; bend = clamp((s.field(q - n[k] * .040)[0] + .040) / .026); worn = smooth(.30, .75, bend + .22 * noise(q, .05, 12) + .10 * cloud[k]); d, d2, tone = cells(q, .34, 5); crack = smooth(.055, .012, d2 - d); ring = np.sin((q[:, 2] + LEAN * q[:, 1]) * 95 + 2.5 * noise(q, .22, 7)); pit = smooth(.34, .10, cells(q, .028, 9)[0]) * smooth(-.1, .4, noise(q, .12, 14)); scar = gouges(q, SCARS, .017)
        col = mix(OLD, BONE, clamp(.50 + .7 * cloud[k] + .45 * (tone - .5) + .35 * n[k][:, 1] + .10 * ring)[:, None]); col = mix(col, RIM, (worn * .85)[:, None]); col = mix(col, DIRT, clamp(crack * .85 + pit * .5)[:, None]); col = mix(col, RIM * 1.05, (scar * .95)[:, None]); moss = smooth(.15, .5, fbm(q, .30, 3, 17) + .3 * n[k][:, 1] - .15); c[k] = mix(col, L(0x3f5a48), (moss * .45)[:, None]) * (1 + .10 * fine[k])[:, None]
        for name, color, light in (("gum", 0x7c2a30, .05), ("throat", 0x1d070b, 0), ("gill", 0xff8a2a, .95), ("tongue", 0xa84a50, .05), ("tooth", 0xf0e8d0, .10), ("dark", 0x05070b, 0), ("socket", 0x0c100f, 0), ("lid", 0x3a4440, .04)): j = m == s.mat(name); c[j] = L(color); a[j] = light
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], L(0x14100c), L(0xffa21a), size=.90, pupil=.40, slit=.50); a[j] = .9
        return c, a
    return paint

# ---------------------------------------------------------------- hammer
LEAN_BODY = [(1.40, .06, .05), (1.30, .06, .10), (1.05, .05, .20), (.78, .04, .315), (.42, .04, .43), (.05, .045, .455), (-.35, .045, .395), (-.78, .05, .275), (-1.14, .06, .16), (-1.42, .075, .095), (-1.62, .08, .055)]
def hammer():
    b = Beast("shark-hammer"); s = b.s
    wing = [(-.90, .125, 1.045), (-.62, .095, 1.225), (-.30, .075, 1.335), (0, .065, 1.375), (.30, .075, 1.335), (.62, .095, 1.225), (.90, .125, 1.045)]
    def body(s):
        b.trunk(LEAN_BODY, "skin", .90)
        with s.group(.10):   # the hammer: a thick wing with a waved front edge
            s.add(tube(wing, lambda t: .175 - .045 * np.abs(t * 2 - 1) ** 2 + .035 * smooth(.80, 1, np.abs(t * 2 - 1)), 40, .56, (0, 1, 0)), "skin")
            for x, z in ((.165, 1.545), (.50, 1.450)): s.cut(limb((x, -.2, z), (x, .3, z), .055, .055), "skin", .09, both=True)
            s.add(ball((.85, .130, 1.055), (.125, .135, .150)), "skin", .06, both=True); s.add(limb((.70, .205, 1.17), (.93, .215, 1.02), .035, .045), "skin", .05, both=True)
        s.add(ball((0, .30, .12), (.12, .17, .50)), "skin", .16); s.add(ball((.26, -.05, .42), (.14, .17, .30)), "skin", .14, both=True)
        s.add(limb((.10, .085, -1.25), (.115, .085, -1.60), .045, .022), "skin", .06, both=True)
        s.cut(ball((.945, .125, 1.095), (.090, .080, .090)), "socket", .02, both=True); s.cut(tube([(.70, .075, 1.345), (.80, .085, 1.265), (.86, .09, 1.20)], .012, 8), "socket", .02, both=True)
        s.cut(ball((0, -.225, .87), (.250, .140, .37)), "gum", .025); s.cut(ball((0, -.20, .66), (.16, .10, .24)), "throat", .05)
        for i in range(5): z = .30 - i * .098; r = .425 - i * .003; pts = [(np.cos(a) * r * .93, .045 + np.sin(a) * r, z - np.cos(a * 2.2) * .06) for a in np.linspace(-.62 + .05 * i, .56 - .05 * i, 7)]; s.cut(tube(pts, lambda t: .027 * np.sin(np.pi * clamp(t, .06, .94)) + .001, 14), "gill", .030, both=True)
    top, end = 1.42, -1.60
    b.part("body", body, [(0, .06, top), (0, .05, 1.0), (0, .04, .5), (0, .045, -.2), (0, .05, -.9), (0, .08, end)], [0, *rings(top, end, 1.36, 1.24, 1.12, 1.00, .88, .76, .64, .52, .40, .28, .16, .04, -.08, -.20, -.34, -.50, -.68, -.86, -1.04, -1.22, -1.40, -1.52), 1], 24, (lambda t: .24 if t < .15 else .70, .70), (0, 1, 0), (True, True), level=(0, 0, -1), reach=.03, even=True, mid=(2, 1))
    b.l.append(Loft("wing", b.l[0].s, [(0, .068, 1.370), (.30, .075, 1.335), (.62, .095, 1.220), (.865, .135, 1.030)], [0, .09, .18, .28, .38, .48, .58, .67, .75, .83, .90, .96, 1], 16, (.15, .26), (0, 0, 1), (False, True), level=lambda t: (1, 0, -.80 * float(smooth(.05, .7, t))), both=True, reach=.03, mid=(2, 2)))
    def jaw(s):
        s.add(ball((0, -.265, .78), (.270, .120, .40)), "skin"); s.add(ball((0, -.275, 1.02), (.14, .070, .13)), "skin", .08); s.cut(ball((0, -.150, .84), (.205, .105, .335)), "gum", .022); s.add(ball((0, -.255, .80), (.10, .045, .24)), "tongue", .04)
    b.part("jaw", jaw, [(0, -.29, 1.17), (0, -.31, .80), (0, -.29, .38)], [0, .03, .10, .2, .32, .46, .6, .75, .88, 1], 18, (.42, .28), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, rig=JAW)
    grin(b, (1.0, .9, 1.0, .8, .8, .6), (1.0, .85, .9, .8, .6), z=.865, wide=.225, deep=.325, y=-.125, dy=-.195, size=.86)
    b.fin("dorsal", [(0, .40, .34), (0, .78, .14), (0, 1.16, -.18), (0, 1.40, -.56)], [(0, .38, -.22), (0, .62, -.17), (0, .98, -.32), (0, 1.35, -.64)], thick=.10, rings=10)   # tall and swept: made for speed
    b.fin("dorsal2", [(0, .18, -.90), (0, .29, -1.00), (0, .36, -1.16)], [(0, .15, -1.12), (0, .22, -1.13), (0, .33, -1.24)], thick=.04, rings=6); b.fin("anal", [(0, -.08, -.92), (0, -.20, -1.02), (0, -.29, -1.18)], [(0, -.06, -1.14), (0, -.14, -1.15), (0, -.26, -1.25)], thick=.04, rings=6)
    b.fin("arm", [(.27, -.15, .40), (.68, -.25, .20), (1.06, -.38, -.16), (1.30, -.48, -.58)], [(.27, -.16, -.02), (.60, -.26, -.10), (.94, -.39, -.34), (1.25, -.49, -.66)], (.28, 1, 0), .08, both=True, rings=10, rig=FLAP)
    b.fin("hip", [(.12, -.18, -.58), (.26, -.29, -.72), (.36, -.38, -.92)], [(.10, -.16, -.84), (.20, -.27, -.90), (.33, -.38, -1.01)], (.7, 1, 0), .045, both=True, rings=6)
    tail_fins(b, 1.16, .60, -2.24, .07); b.eye((.895, .125, 1.085), .092, (.72, .04, .70), .38); return b

SLASHES = [((.10, 1.46), (.40, 1.19)), ((.27, 1.43), (.57, 1.14))]   # two on each side of the head: two charges
FLANK = [((.02, .40), (-.30, .17)), ((-.17, .36), (-.47, .13))]      # and two on each side of the back (z, y)
def slashes(p):
    """The pale double mark, above 0 inside."""
    def dash(u, v, a, e): a, e = np.array(a, F), np.array(e, F); q = np.stack([u, v], 1) - a; t = clamp(q @ (e - a) / ((e - a) @ (e - a))); return .025 * np.sin(np.pi * clamp(t, .03, .97)) ** .6 * (1.2 - .7 * t) - np.hypot(*(q - (e - a) * t[:, None]).T)
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; o = np.full(len(p), -1, F)
    for a, e in SLASHES: o = np.where((z > .9) & (y > .05), np.maximum(o, dash(x, z, a, e)), o)
    for a, e in FLANK: o = np.where((z < .5) & (x < .45), np.maximum(o, dash(z, y, a, e)), o)
    return o
NICKS = [((.42, .30, .52), (.36, .40, .30)), ((.44, .24, .48), (.40, .35, .24)), ((.60, .19, 1.30), (.72, .20, 1.10)), ((.66, .19, 1.30), (.77, .20, 1.12)), ((.30, .22, -.60), (.24, .24, -.86))]
def hammer_skin(s):
    def skin(p, m): soft = m == s.mat("skin"); return np.where(soft, .0018 * fbm(p, .05, 3, 2) - .007 * gouges(p, NICKS, .012) + .0012 * smooth(.35, .1, cells(p, .030, 5)[0]) * (p[:, 2] > .95), 0).astype(F)
    return skin
def hammer_paint(b):
    L = lin; BACK, SIDE, BELLY, FIN, TIP, MARK, HEAT = L(0x1f1a2c), L(0x564b6c), L(0xc9b9ae), L(0x272036), L(0x0e0b14), L(0x9fd4e6), L(0xc23a3a)
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.full(len(p), .05, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud, fine = fbm(p, .22, 3, 5), noise(p, .018, 9); fin = m == s.mat("fin"); k = np.isin(m, [s.mat("skin"), s.mat("fin")])
        col = mix(SIDE, BACK, smooth(-.02, .36, y + .10 * n[:, 1] + .12 * cloud)[:, None]) * (1 + .16 * cloud + .07 * fine)[:, None]
        front = smooth(.85, 1.05, z); line = y + .12 - .05 * np.sin(z * 2.4 + .5) - .035 * noise(p * vec(1, 1, .5), .09, 7) - .012 * noise(p, .022, 8) + .10 * smooth(-.9, -1.5, z); line = mix(line, y - .055 + .03 * n[:, 1] - .02 * noise(p, .09, 7), front); col = np.where((line < 0)[:, None] & ~fin[:, None], BELLY * (1 + .06 * cloud)[:, None], col)
        # Hot blood behind the gills. It burns when the shark is out of breath, because the glow of the whole animal rises then.
        heat = smooth(1, .35, np.hypot((z - .10) / .34, (y - .03) / .30) + .15 * noise(p, .12, 21)) * (x > .1) * ~fin; col = mix(col, HEAT, (heat * .75)[:, None])
        root = np.where(x > .2, (x - .3) / 1.0, np.where(z < -1.3, np.abs(y - .05) / 1.1, (y - .40) / 1.0)); ray = rays(p, (0, .1, 1.4), 60); col = np.where(fin[:, None], mix(SIDE * .85, FIN, smooth(-.1, .5, root + .3 * cloud)[:, None]) * (1 + .10 * ray + .1 * cloud)[:, None], col); col = np.where((fin & (n[:, 1] < -.35) & (x > .2))[:, None], BELLY * .9, col); col = np.where((fin & (root > .84 + .05 * ray))[:, None], TIP, col)
        d = slashes(p) - .006 * noise(p, .03, 3); mark = (d > 0) & ~fin; col = np.where((d > -.010)[:, None] & ~fin[:, None], col * .45, col); col = np.where(mark[:, None], MARK, col); scar = gouges(p, NICKS, .012); col = mix(col, BELLY, (scar * .7 * ~fin)[:, None])
        c[k] = col[k]; a[k] = np.maximum(np.where(mark, .30, .05), heat * .22)[k]
        for name, color, light in (("gum", 0x8c2f38, .05), ("throat", 0x23090f, 0), ("gill", 0xff7a1e, .55), ("tongue", 0xb5545a, .05), ("tooth", 0xf3efdf, .10), ("dark", 0x05070b, 0), ("socket", 0x120c16, 0), ("lid", 0x3c2c48, .04)): j = m == s.mat(name); c[j] = L(color); a[j] = light
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], L(0x14100c), L(0xffb422), size=.90, pupil=.40, slit=.50); a[j] = .9
        return c, a
    return paint

MAKE = {"tiger": (tiger, tiger_skin, tiger_paint), "hammer": (hammer, hammer_skin, hammer_paint)}
if __name__ == "__main__":
    make, skin, paint = MAKE[sys.argv[2]]; b = make(); b.s.skin = skin(b.s); pack(b, sys.argv[1], paint(b), int(sys.argv[3]) if len(sys.argv) > 3 else 1024, 76, plain=("tooth", "eye"))
