"""The iron shark, at radius 1 with its nose toward +z, and the two things it fires: a friendly rocket and a thorned bomb.
It is built like a machine: every part is stiff and moves on a joint. The shader in src/scene/bosses/roboshark/body.ts
knows the same kinds and joints. Use: python roboshark.py <output folder> [size of the picture] [body|things]"""
from beast import *

TORSO, HEAD, JAW, EYE, LID, LOW, BROW, PISTON, NECK, SIDE, DORSAL, SEG, DOOR, CORE, THROAT, POD = range(16)
def on(kind, at=(0, 0, 0)):
    """The kind of a part and its joint, packed from -1 to 1. A part between two others has its share in the place of y."""
    def make(p): o = np.zeros((len(p), 4), F); o[:, 0] = kind / 16; o[:, 1:] = (at(p) if callable(at) else np.array(at, F)) / 3; return o
    return make

HINGE, NECK_AT, HEART = (0, -.10, .50), (0, .06, .42), vec(0, -.41, -.22)
EYE_AT, LOOK = (.50, .43, .98), (.22, .02, .975)
SEGS = [(-1.10, .50), (-1.50, .385), (-1.86, .285), (-2.18, .20), (-2.44, .13)]
share_of = lambda p, a, b: np.stack([p[:, 0] * 0, clamp((p - vec(*a)) @ (vec(*b) - vec(*a)) / dot(vec(*b) - vec(*a), vec(*b) - vec(*a))), p[:, 0] * 0], 1)

def head(b):
    def skull(s):
        b.trunk([(1.70, .06, .10), (1.62, .08, .24), (1.42, .11, .36), (1.10, .13, .50), (.78, .14, .60), (.36, .12, .62)], "skull", 1.12)
        s.cut(plane((0, .565, .72), (0, -.955, -.30)), "skull", .03); s.cut(plane((.655, .10, .72), (-.95, -.10, -.30)), "skull", .03, both=True)   # flat plates
        s.cut(plane((.50, .50, .80), (-.70, -.68, -.20)), "skull", .03, both=True)
        s.cut(plane((0, -.10, 0), (0, 1, 0)), "roof", .02)
        s.add(box((0, .445, 1.05), (.135, .055, .62), .03, turned(.31)), "steel", .012)                       # the ridge over the nose
        for z in (.62, .84, 1.06, 1.28): s.cut(box((0, .515 - (z - 1.05) * .32, z), (.080, .035, .055), .015, turned(.31)), "vent", .01)
        s.add(box((0, .03, 1.655), (.30, .105, .085), .05), "steel", .015); s.cut(box((.13, .05, 1.76), (.075, .025, .06), .02), "dark", .012, both=True)
        s.cut(plane((0, 0, .385), (0, 0, 1)), "dark", .01)
    b.part("skull", skull, [(0, .06, 1.76), (0, .14, 1.2), (0, .15, .37)], [0, .012, .05, .10, .17, .25, .33, .42, .51, .60, .70, .80, .90, .985, 1], 32, (.95, .95), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, hide=9, rig=on(HEAD))
    def jaw(s):
        s.add(box((0, -.355, 1.00), (.555, .20, .64), .13), "jaw"); s.add(box((0, -.40, 1.56), (.33, .17, .16), .10), "chin", .06)
        s.cut(plane((.56, 0, 1.16), (-.80, 0, -.60)), "jaw", .05, both=True); s.cut(plane((0, -.565, 1.0), (0, .97, -.22)), "jaw", .04)
        s.cut(box((0, -.12, .98), (.385, .17, .60), .10), "roof", .02); s.add(ball(HINGE_AT, .15), "brass", .01, both=True)
    HINGE_AT = (.575, -.16, .52)
    b.part("jaw", jaw, [(0, -.33, 1.77), (0, -.37, 1.35), (0, -.42, .9), (0, -.40, .34)], [0, .02, .07, .15, .25, .37, .50, .63, .76, .88, .98, 1], 28, (.95, .5), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, hide=9, rig=on(JAW))
    # The jaw bites over the lip: its teeth stand outside and make a grin when it is shut.
    low = [(.150, 1.68, .235), (.395, 1.50, .30), (.500, 1.20, .235), (.520, .92, .20)]; high = [(.0, 1.62, .15), (.25, 1.54, .20), (.375, 1.30, .22), (.430, 1.04, .18)]
    for rows, y, way, kind in ((low, -.20, 1, JAW), (high, -.07, -1, HEAD)):
        for x, z, tall in rows:
            out = norm(vec(x * 1.4, 0, max(z - 1.0, .02))); p = vec(x, y, z); tip = p + vec(0, way * tall, 0) - out * .02
            b.part("tooth", lambda s: s.add(tube([p - vec(0, way * .05, 0), mix(p, tip, .5), tip], lambda t: .088 * (1 - t) ** .85 + .006, 12, .55, out), "tooth"), [p - vec(0, way * .03, 0), tip], [0, .5, 1], 5, (.15, .12), out, (False, True), both=x > 0, reach=.01, zoom=.8, hide=9, rig=on(kind))
    # A camera in a round housing on each side, with steel shutters.
    b.eye(EYE_AT, .215, LOOK, .34, side=16, under=.50); at, look = vec(*EYE_AT), norm(vec(*LOOK))
    ball_, lid, low_ = b.l[-3:]; b.l.remove(ball_); b.part("eye", lambda s: s.add(ball(at, .215), "eye"), [at - look * .21, at + look * .21], [0, .13, .3, .5, .7, .87, 1], 14, (.3, .3), (0, 1, 0), (True, True), both=True, zoom=1.8, reach=.02, hide=9, rig=on(EYE, at)); lid.rig, low_.rig = on(LID, at), on(LOW, at)
    lid.hide = low_.hide = 9
    b.part("housing", lambda s: (s.add(limb(at - look * .34, at - look * .06, .20, .235), "housing"), s.add(ring(at - look * .045, look, .235, .045), "brass", .01), s.cut(ball(at, .222), "dark", .006)), [at - look * .46, at + look * .02], [0, .15, .45, .72, .86, .96], 18, (.4, .4), (0, 1, 0), (True, False), both=True, hide=9, reach=.03, rig=on(HEAD))
    b.part("brow", lambda s: (s.add(box((.505, .700, 1.02), (.245, .042, .165), .035, turned(.10, .20, .10)), "brow"), s.add(ball((.44, .735, .98), .040), "brass", .01), s.add(ball((.60, .725, .98), .040), "brass", .01)), [(.25, .715, 1.06), (.76, .675, .97)], [0, .06, .35, .65, .94, 1], 8, (.3, .12), (0, 1, 0), (True, True), both=True, hide=9, reach=.03, rig=on(BROW, (.50, .66, .90)))
    # The piston that shuts the jaw. Its rod runs from the cheek to the jaw and gets longer when the mouth opens.
    a, e = (.665, .20, .62), (.625, -.27, 1.02)
    b.part("piston", lambda s: (s.add(limb(a, mix(vec(*a), vec(*e), .52), .085, .085), "steel"), s.add(limb(a, e, .040, .040), "rod"), s.add(ball(e, .075), "brass", .01)), [a, e], [-.0, .10, .50, .56, .84, .92, 1], 8, (.14, .14), (1, 0, 0), (True, True), both=True, hide=9, reach=.02, rig=on(PISTON, lambda p: share_of(p * vec(1, 1, 1), a, e)))

def torso(b):
    def hull(s):
        b.trunk([(.56, .06, .50), (.40, .06, .585), (.05, .06, .70), (-.32, .06, .725), (-.70, .06, .63), (-1.16, .05, .46)], "hull", 1.10)
        s.cut(plane((0, -.655, -.2), (0, 1, 0)), "hull", .04); s.cut(plane((.735, .06, -.2), (-1, 0, 0)), "hull", .04, both=True)
        s.add(box((0, .70, -.10), (.17, .06, .55), .04), "steel", .02)
        s.cut(box(HEART + vec(0, -.13, 0), (.40, .36, .46), .16), "cavity", .02)
        for i in range(3): s.cut(tube([(.80, .30, .20 - i * .17), (.84, .06, .13 - i * .17), (.80, -.20, .16 - i * .17)], lambda t: .036 * np.sin(np.pi * clamp(t, .08, .92)) + .004, 10), "vent", .015, both=True)
    b.part("hull", hull, [(0, .05, .57), (0, .05, -1.17)], [0, .01, .06, .125, .165, .22, .30, .38, .46, .54, .62, .69, .735, .80, .90, .985, 1], 32, (1.1, 1.1), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.04, hide=9, rig=on(TORSO))
    b.part("core", lambda s: (s.add(ball(HEART, .27), "core"), [s.add(ring(HEART, (np.cos(a), 0, np.sin(a)), .27, .024), "cage", .004) for a in (0, 1.047, 2.094)], s.add(ring(HEART, (0, 1, 0), .27, .030), "cage", .004)), [HEART + vec(0, .30, 0), HEART - vec(0, .30, 0)], [0, .12, .28, .44, .56, .72, .88, 1], 14, (.36, .36), (0, 0, 1), (True, True), hide=9, reach=.05, zoom=1.7, rig=on(CORE, HEART))
    mid = vec(.215, -.715, -.22)
    b.part("door", lambda s: (s.add(box(mid, (.205, .036, .47), .025, turned(0, 0, .10)), "door"), s.add(box(mid + vec(.0, -.035, 0), (.10, .022, .30), .02, turned(0, 0, .10)), "steel", .01)), [mid + vec(0, 0, .50), mid - vec(0, 0, .50)], [0, .04, .3, .7, .96, 1], 10, (.32, .10), (0, -1, 0), (True, True), both=True, hide=9, reach=.03, zoom=1.2, rig=on(DOOR, (.42, -.70, -.22)))
    pod = vec(1.02, .24, 0)
    b.part("pod", lambda s: (s.add(limb(pod + vec(0, 0, -.42), pod + vec(0, 0, .30), .17, .235), "pod"), s.cut(plane(pod + vec(0, 0, .42), (0, 0, -1)), "pod", .02), s.add(ring(pod + vec(0, 0, .40), (0, 0, 1), .215, .045), "steel", .01), s.cut(ball(pod + vec(0, 0, .46), (.165, .165, .22)), "muzzle", .012)), [pod + vec(0, 0, -.68), pod + vec(0, 0, .43)], [0, .05, .2, .5, .8, .92, .985], 16, (.4, .4), (0, 1, 0), (True, True), both=True, hide=9, reach=.05, rig=on(POD, pod))
    b.part("arm", lambda s: s.add(box((.80, .20, -.10), (.20, .06, .20), .03), "steel"), [(.62, .20, -.10), (.98, .20, -.10)], [0, 1], 8, (.3, .12), (0, 1, 0), both=True, hide=9, reach=.03, rig=on(TORSO))
    b.part("neck", lambda s: s.add(tube([(0, .06, .20), (0, .06, .74)], lambda t: .475 + .035 * np.cos(t * 9 * 2 * np.pi), 60), "rubber"), [(0, .06, .24), (0, .06, .70)], [0, .14, .29, .43, .57, .71, .86, 1], 14, (.7, .7), (0, 1, 0), hide=9, reach=.05, rig=on(NECK, lambda p: share_of(p, (0, .06, .40), (0, .06, .62))))
    b.fin("side", [(.62, -.06, .30), (1.12, -.20, .12), (1.62, -.40, -.26), (2.00, -.58, -.74)], [(.62, -.10, -.36), (1.06, -.24, -.44), (1.52, -.44, -.66), (1.94, -.60, -.90)], (.30, 1, 0), .15, both=True, rings=10, sides=10, rig=on(SIDE, (.68, -.10, -.02)))
    b.fin("dorsal", [(0, .66, .18), (0, 1.04, -.04), (0, 1.40, -.40), (0, 1.58, -.72)], [(0, .66, -.62), (0, .98, -.62), (0, 1.30, -.74), (0, 1.54, -.86)], thick=.19, rings=9, sides=8, rig=on(DORSAL, (0, .72, -.55)))

def tail(b):
    for i, ((z, r), (z2, r2)) in enumerate(zip(SEGS, SEGS[1:])):
        def seg(s): s.add(tube([(0, .05, z + .06), (0, .05, z2 - .02)], lambda t: mix(r * 1.06, r2 * .92, t), 12, 1.05, (1, 0, 0)), "seg"); s.cut(plane((0, 0, z + .03), (0, 0, -1)), "seg", .02); s.cut(plane((0, 0, z2 - .01), (0, 0, 1)), "seg", .02); s.add(ring((0, .05, z - .01), (0, 0, 1), r * 1.03, .035), "steel", .01)
        b.part("seg", seg, [(0, .05, z + .04), (0, .05, z2 - .03)], [0, .03, .16, .28, .97, 1], 18, (r * 1.7, r * 1.7), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, hide=9, reach=.03, rig=on(SEG, (0, .05, z)))
    b.fin("tail", [(0, .06, -2.30), (0, .40, -2.52), (0, .80, -2.84), (0, 1.12, -3.14)][:4], [(0, .04, -2.62), (0, .32, -2.80), (0, .70, -3.00), (0, 1.07, -3.22)], thick=.12, rings=8, sides=8, rig=on(SEG, (0, .05, -2.44)))
    b.fin("tail", [(0, .06, -2.30), (0, -.24, -2.50), (0, -.56, -2.76), (0, -.78, -2.98)], [(0, .06, -2.62), (0, -.16, -2.74), (0, -.46, -2.88), (0, -.72, -3.06)], thick=.11, rings=7, sides=8, rig=on(SEG, (0, .05, -2.44)))
    b.fin("hip", [(.26, -.14, -1.52), (.52, -.30, -1.70), (.74, -.42, -1.94)], [(.22, -.14, -1.82), (.44, -.30, -1.94), (.70, -.43, -2.04)], (.6, 1, 0), .08, both=True, rings=6, sides=6, rig=on(SEG, (0, .05, -1.50)))

def build():
    b = Beast("boss-roboshark"); head(b); torso(b); tail(b); return b

# ---------------------------------------------------------------- plates, grooves and rivets
ROW, STEP, SIZE = .060, .150, .030
def seam(v, along, places, one=False):
    """Grooves where v is one of the places, and a row of rivets beside each."""
    g, r = np.zeros(len(v), F), np.zeros(len(v), F)
    for x in places:
        d = v - x; g = np.maximum(g, smooth(.020, .008, np.abs(d))); du = (along / STEP - np.round(along / STEP)) * STEP
        for side in ((1,) if one else (1, -1)): r = np.maximum(r, np.sqrt(clamp(1 - (du * du + (d - side * ROW) ** 2) / SIZE ** 2)))
    return g, r
def plates(s, p, m):
    g, r = np.zeros(len(p), F), np.zeros(len(p), F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    def lay(name, *seams):
        k = m == s.mat(name)
        if not k.any(): return
        for v, along, places, one in seams: a, c = seam(v[k], along[k], places, one); g[k] = np.maximum(g[k], a); r[k] = np.where(a > 0, 0, np.maximum(r[k], c))
    turn = np.arctan2(x, y - .05); lay("hull", (z, turn * .7, (.20, -.42, -.90), False), (turn * .7, z, (.42, 1.12), True)); lay("skull", (z, np.where(y > .40, x, y), (.70, 1.36), False), (y, z, (.04,), True))
    lay("jaw", (z, np.where(y < -.48, x, y), (.80, 1.24), False)); lay("chin", (x, y, (.20,), True)); lay("seg", *[(z, turn * r0 + .04, (z0 - .075,), True) for z0, r0 in SEGS[:4]]); lay("pod", (z, np.arctan2(x - 1.02, y - .24) * .26, (.24, -.24), True)); lay("door", (x, z, (.36,), True))
    lay("brow", (z, x, (.93,), True)); k = m == s.mat("fin"); f = p[k]; w = np.where(x[k] > .6, x[k], np.where(z[k] > -1.3, y[k], np.abs(y[k] - .05) + .4)); a, c = seam(w, z[k] + .3 * w, (1.02, 1.42), True); g[k], r[k] = a, np.where(a > 0, 0, c)
    return g, r
def skin(b):
    def f(p, m):
        s = b.s; g, r = plates(s, p, m); o = .013 * r - .014 * g + .0016 * fbm(p, .09, 3, 4); k = m == s.mat("lid"); o[k] = -.012 * smooth(.35, .75, np.abs(((p[k][:, 1] * 15) % 1) * 2 - 1)); k = m == s.mat("cavity"); o[k] = .010 * np.cos(p[k][:, 2] * 60); return o
    return f

def paint_of(b):
    L = lin; TEAL, DEEP, STEEL, GUN, PALE, BRASS, DARK = L(0x1b9087), L(0x0b4250), L(0x66757f), L(0x34414c), L(0xb4c0c4), L(0xb87f30), L(0x0b1116)
    COAT = dict(steel=GUN, housing=GUN, rod=PALE, brass=BRASS, rubber=L(0x151b20), dark=DARK, roof=L(0x1a2028), cavity=L(0x4a3a30), cage=L(0x2c2622), muzzle=DARK, tooth=L(0xd5d9cf), jaw=STEEL * .82, chin=STEEL, door=PALE * .75, pod=DEEP, lid=L(0x46545f), brow=DEEP, vent=L(0xffb43c))
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.zeros(len(p), F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud = fbm(p, .30, 3, 5); fine = noise(p * vec(1, 1, .25), .016, 9)
        for name, color in COAT.items(): c[m == s.mat(name)] = color
        turn = np.arctan2(x, y - .05); enamel = np.isin(m, [s.mat(q) for q in ("skull", "hull", "seg", "fin", "pod", "brow")])
        # Paint above, bare pale steel below, with one straight border, as on a ship.
        def two(k, line): c[k] = np.where((line[k] > .02)[:, None], mix(TEAL, DEEP, clamp(smooth(.05, .62, line[k]) + .25 * cloud[k])[:, None]), np.where((line[k] > -.02)[:, None], PALE, STEEL))
        two(m == s.mat("skull"), y - .04 - .10 * smooth(1.2, 1.7, z)); two(m == s.mat("hull"), 1.12 * .7 - turn * .7); two(m == s.mat("seg"), y - .02)
        k = m == s.mat("fin"); w = np.where(x > .6, (x - .6) / 1.4, np.where(z > -1.3, (y - .66) / .92, (np.abs(y - .05)) / 1.05)); c[k] = np.where((w[k] > .80)[:, None], PALE, np.where((w[k] > .74)[:, None], DARK, mix(TEAL, DEEP, clamp(1 - w[k] * 1.2 + .3 * cloud[k])[:, None])))
        k = (m == s.mat("pod")) & (np.abs(z - .10) < .055); c[k] = PALE; k = (m == s.mat("chin")); c[k] = STEEL
        k = m == s.mat("door"); stripe = ((z + x * 1.0) * 5.2) % 1 < .5; c[k & stripe & (n[:, 1] < -.5)] = L(0xe0a030); c[k & ~stripe & (n[:, 1] < -.5)] = DARK * 2; c[k & (n[:, 1] > -.5)] = GUN
        # Wear: paint is gone on edges and in flakes, dirt sits in the grooves and runs down from the rivets.
        bend = clamp((s.field(p - n * .032)[0] + .032) / .020); chip = smooth(.42, .62, bend + .30 * noise(p, .11, 12) + .16 * noise(p, .04, 13) + .06); flake = smooth(.47, .50, .62 * noise(p + .05 * noise(p, .05, 4)[:, None], .34, 31) + .30 * noise(p, .09, 32) + .16 * noise(p, .035, 33))
        k = enamel; c[k] = mix(c[k], PALE * .80, clamp(np.maximum(chip, flake * .85))[k][:, None]); k = np.isin(m, [s.mat(q) for q in ("jaw", "chin", "steel", "housing", "door")]); c[k] = mix(c[k], PALE, (chip * .75)[k][:, None])
        g, r = plates(s, p, m); q = p + vec(0, .05, 0); _, above = plates(s, q, m); rust = smooth(.1, .8, above) * smooth(-.1, .4, cloud); c = mix(c, L(0x7a4420), (rust * .45 * (n[:, 1] < .7))[:, None]); c = mix(c, PALE * .9, (smooth(.05, .5, r) * .8)[:, None]); c = mix(c, DARK, (g * .85)[:, None]); c *= (1 + .16 * cloud + .10 * fine)[:, None]
        for name in ("vent",): k = m == s.mat(name); c[k] = COAT[name]; a[k] = 1
        k = m == s.mat("core")
        if k.any(): d = norm(p[k] - HEART); hot = .5 + .5 * fbm(d, .55, 3, 3); c[k] = mix(L(0xf06a08), L(0xffb840), smooth(.25, .75, hot)[:, None]); a[k] = 1
        k = m == s.mat("muzzle"); far = np.hypot(x[k] - 1.02, y[k] - .24); c[k] = np.where((np.abs(far - .115) < .018)[:, None], PALE * .6, DARK)
        k = m == s.mat("roof"); ribs = .5 + .5 * np.cos(p[k][:, 2] * 34); c[k] = mix(L(0x12161c), L(0x45161a), (ribs * smooth(.45, .1, x[k]))[:, None]); a[k] = .5 * ribs * smooth(.45, .1, x[k])
        k = m == s.mat("eye")
        if k.any():  # two lenses back to back: a calm blue one and an angry red one. It turns around to change its mood
            q = p[k] * np.where(p[k][:, :1] < 0, vec(-1, 1, 1), vec(1, 1, 1)); d = norm(q - b.eye_at); f = d @ b.eye_look; t = np.arccos(clamp(np.abs(f), 0, 1)); X = norm(np.cross((0, 1, 0), b.eye_look)); u, v = d @ X, d @ np.cross(b.eye_look, X); cold = f > 0
            lens, deep, white = np.where(cold[:, None], L(0x35d6ff), L(0xff3020)), np.where(cold[:, None], L(0x0a4f86), L(0x6a0610)), np.where(cold[:, None], L(0xe8fcff), L(0xffd8c8)); blade = np.cos(np.arctan2(v, u) * 7 + t * 9) > .75
            q = np.where((t < .20)[:, None], white, np.where((t < .27)[:, None], DARK, np.where((t < .78)[:, None], mix(lens, deep, (smooth(.35, .78, t) * .6 + .4 * blade)[:, None]), np.where((t < .92)[:, None], DARK, STEEL)))); shine = np.hypot(u * np.sign(f) + .28, v - .34) < .11; c[k] = np.where(shine[:, None], vec(1, 1, 1), q); a[k] = np.where(shine | (t < .20), 1, np.where((t > .27) & (t < .78), .8, 0))
        return c, a
    return paint

# ---------------------------------------------------------------- what it fires
def rocket():
    """Blue, long and round, with a face: somebody who wants to be caught."""
    b = Beast("robo-rocket"); soft = rig(light=lambda p: .5)
    def body(s): b.trunk([(1.36, 0, .03), (1.22, 0, .14), (.92, 0, .34), (.45, 0, .49), (-.10, 0, .50), (-.60, 0, .37), (-.82, 0, .30)], "body", 1.0); s.add(limb((0, 0, -.80), (0, 0, -.98), .20, .32), "nozzle", .01); s.cut(plane((0, 0, -1.04), (0, 0, 1)), "nozzle", .01)
    b.part("body", body, [(0, 0, 1.37), (0, 0, -1.06)], [0, .04, .14, .30, .50, .68, .85, .97, 1], 12, (.8, .8), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, hide=9, reach=.04, rig=soft)
    for i in range(3):
        a = i * 2.0944; w = lambda r, z: (np.sin(a) * r, np.cos(a) * r, z); b.fin("fin", [w(.34, -.12), w(.70, -.40), w(.92, -.86)], [w(.24, -.78), w(.62, -.94), w(.90, -1.12)], (np.cos(a), -np.sin(a), 0), .13, rings=6, sides=6, rig=soft)
    def paint(s, p, n, m, share, o):
        L = lin; c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .9, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = m == s.mat("body")
        col = np.where((np.abs(z - .06) < .09)[:, None], L(0xf4fbff), np.where((z < -.42)[:, None], L(0x1546b8), mix(L(0x1f6ff0), L(0x3f9cff), smooth(-.3, .5, y)[:, None]))); tip = z > 1.10; eye = np.hypot(x - .19, (y - .17) * .85); front = z > .45
        col = np.where(((eye < .150) & front)[:, None], L(0xffffff), col); col = np.where(((np.hypot(x - .165, y - .165) < .075) & front)[:, None], L(0x0a1838), col); col = np.where(((np.hypot(x - .19, y - .20) < .026) & front)[:, None], L(0xffffff), col)
        col = np.where(tip[:, None], L(0xf4fbff), col); col = np.where((np.abs(z - 1.10) < .03)[:, None], L(0x0a2a78), col); far = np.hypot(p[:, 0], y - .03); col = np.where(((np.abs(far - .22) < .030) & (y < -.085) & front & ~tip)[:, None], L(0x0a1838), col); c[k] = col[k]
        k = m == s.mat("fin"); c[k] = np.where((length(p[k][:, :2]) > .66)[:, None], L(0xf4fbff), L(0x18b8e8)); k = m == s.mat("nozzle"); c[k] = L(0xb8c6d0); c[k & (z < -1.02)] = L(0x9fe8ff); return c, g
    return b, paint

def bomb():
    """Round, red and full of thorns, with a glowing crack around it. Leave it alone."""
    b = Beast("robo-bomb"); ember = rig(light=lambda p: .25 + .75 * smooth(1.02, 1.32, length(p)))
    b.part("ball", lambda s: (s.add(ball((0, 0, 0), .70), "ball"), s.cut(ring((0, 0, 0), (0, 1, 0), .70, .055), "crack", .02), s.cut(ring((0, 0, 0), (1, 0, 0), .70, .055), "crack", .02)), [(0, -.75, 0), (0, .75, 0)], [0, .1, .28, .46, .54, .72, .9, 1], 12, (.85, .85), (0, 0, 1), (True, True), hide=9, reach=.07, rig=ember)
    for i in range(14):
        h = 1 - ((i + .5) / 14) * 2; a = i * 2.39996; r = np.sqrt(1 - h * h); d = vec(r * np.cos(a), h, r * np.sin(a)); b.part("thorn", lambda s: (s.add(limb(d * .55, d * .74, .19, .19), "nut"), s.add(tube([d * .6, d * .95, d * 1.36], lambda t: .150 * (1 - t) ** .9 + .006, 12), "thorn", .01)), [d * .62, d * 1.36], [0, .24, .32, 1], 5, (.3, .3), (0, 1, 0) if abs(h) < .9 else (0, 0, 1), (False, True), hide=9, reach=.03, zoom=.7, rig=ember)
    def paint(s, p, n, m, share, o):
        L = lin; c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .8, F); far = length(p); cloud = fbm(p, .3, 3, 5); k = m == s.mat("ball"); c[k] = (L(0xa80f1c) * (1 + .5 * cloud)[:, None])[k]; k = m == s.mat("crack"); c[k] = L(0xff5a24); k = m == s.mat("nut"); c[k] = L(0x3a1016)
        k = m == s.mat("thorn"); c[k] = mix(L(0x5a0a14), L(0xff6a4a), smooth(.88, 1.25, far)[:, None])[k]; return c, g
    return b, paint

if __name__ == "__main__":
    folder, size, what = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 1024, sys.argv[3] if len(sys.argv) > 3 else ""
    if what != "things":
        b = build(); b.s.skin = skin(b)
        for l in b.l: l.s.skin = b.s.skin if l.name not in ("eye", "core", "tooth") else None
        net = b.finish(folder, paint_of(b), size, 84, shade=.14, keep=True)[:1]; print("  kB", bake.glb(f"{folder}/boss-roboshark.glb", net, press=True) // 1024)
    if what != "body": (r, rp), (m, mp) = rocket(), bomb(); half = size // 4; atlas(folder, "boss-roboshark-things", [(r, rp, 0, 0, half), (m, mp, half, 0, half)], half * 2, 84)
