"""The blue shark, and the friendly face that all sharks share: round eyes, a wide smile, a few blunt teeth. Use: python shark.py <output folder> blue [size of the picture]"""
from pack import *

COATS = {"blue": dict(back=0x1478d4, side=0x3fb4f2, belly=0xfff0d2, fin=0x1268c0, iris=0x1f9a5a)}
EYE, LOOK = (.225, .315, 1.03), (.34, .06, .94)
MOUTH = {"gum": 0xff9cac, "throat": 0xf7869e, "tongue": 0xff9fae, "tooth": 0xfffaf0, "smile": 0x9c3f5e}
JAW = rig(jaw=lambda p: smooth(.34, .60, p[:, 2]))

def smile(s, places, thick=.024):
    """A soft groove from the corner of the mouth up over the cheek, with a dimple at its end. places: (y, z)."""
    pts = [s.hit((1.2, y, z), (-1, 0, 0), 2) for y, z in places]; s.cut(tube(pts, lambda t: thick * (1 - .45 * t), 16), "smile", .018, both=True)

def chompers(b, high, low, z=.945, wide=.292, deep=.43, y=-.145, dy=-.235, size=1.0):
    """A few blunt teeth in the curve of the mouth. high, low: (angle from the middle, size) on each side."""
    def stub(a, k, y, z, wide, deep, up, **more):
        k *= size; out = vec(np.sin(a), 0, np.cos(a)); p = vec(wide * out[0], y, z + deep * out[2]); tip = p + vec(0, .070 * k * up, 0)
        b.part("tooth", lambda s: s.add(tube([p - vec(0, .03 * up, 0), mix(p, tip, .5), tip], lambda t: k * (.072 - .036 * t), 10, .55, out), "tooth"), [p - vec(0, .02 * up, 0), tip + vec(0, .04 * k * up, 0)], [0, .5, .80, .94, 1], 6, (.11, .08), out, (False, True), both=True, reach=.006, zoom=.6, hide=.05, mid=(2, 1), **more)
    for a, k in high: stub(a, k, y, z, wide, deep, -1, rig=rig(light=.3))
    for a, k in low: stub(a, k, dy, z - .05, wide - .024, deep - .025, 1, rig=rig(jaw=1, light=.3))

def calm_eyes(b):
    """Round eyes stay round on the lowest tier."""
    for loft in b.l:
        if loft.name in ("eye", "lid", "low"): loft.mid = (2, 1)

def build(name):
    b = Beast(f"shark-{name}"); s = b.s
    def body(s):
        b.trunk([(1.59, .08, .05), (1.50, .085, .150), (1.28, .08, .255), (.98, .06, .375), (.60, .05, .485), (.18, .05, .515), (-.25, .05, .455), (-.68, .055, .325), (-1.08, .065, .19), (-1.40, .075, .105), (-1.62, .08, .055)], "skin", .95)
        s.add(ball((0, .12, 1.24), (.23, .16, .33)), "skin", .12)                                    # a round, wide snout
        s.add(ball((EYE[0] * .92, EYE[1] - .07, EYE[2] - .13), (.165, .155, .19)), "skin", .10, both=True)   # the head swells softly around the eyes
        s.add(ball((.32, -.05, .62), (.18, .17, .24)), "skin", .14, both=True)                        # round cheeks
        s.add(ball((0, .34, .30), (.13, .17, .55)), "skin", .16)                                     # shoulders
        s.add(limb((.10, .085, -1.25), (.115, .085, -1.60), .045, .022), "skin", .06, both=True)     # keels before the tail
        s.cut(ball((0, -.265, .93), (.315, .165, .50)), "gum", .025); s.cut(ball((0, -.22, .66), (.19, .12, .30)), "throat", .06)
        smile(s, [(-.165, .88), (-.12, .72), (-.03, .60), (.075, .545)])
        for i in range(3):                                                                           # gills
            z = .26 - i * .10; r = .505 - i * .006; pts = [(np.cos(a) * r * .95, .05 + np.sin(a) * r, z - np.cos(a * 2.2) * .05) for a in np.linspace(-.30, .34, 7)]; s.cut(tube(pts, lambda t: .018 * np.sin(np.pi * clamp(t, .10, .90)) + .003, 14), "gill", .03, both=True)
        s.cut(ball((.105, .175, 1.455), (.020, .014, .026)), "gill", .012, both=True)
    b.part("body", body, [(0, .075, 1.585), (0, .08, 1.2), (0, .10, .8), (0, .06, .1), (0, .06, -.9), (0, .08, -1.60)], [0, .012, .035, .065, .10, .14, .18, .22, .26, .30, .34, .38, .42, .47, .53, .60, .68, .76, .84, .90, .95, .985, 1], 26, (.75, .75), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, mid=(2, 1))
    def jaw(s):
        s.add(ball((0, -.315, .80), (.335, .150, .515)), "skin"); s.add(ball((0, -.33, 1.13), (.16, .085, .15)), "skin", .10); s.cut(ball((0, -.175, .89), (.265, .130, .44)), "gum", .022); s.add(ball((0, -.300, .86), (.165, .065, .31)), "tongue", .03)
    b.part("jaw", jaw, [(0, -.36, 1.30), (0, -.385, .85), (0, -.36, .30)], [0, .02, .06, .12, .2, .3, .42, .55, .7, .85, 1], 20, (.5, .32), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, rig=JAW, mid=(1, 1))
    chompers(b, ((.27, 1.1), (.86, 1)), ((.55, .75),))
    b.fin("dorsal", [(0, .38, .46), (0, .74, .20), (0, 1.02, -.14), (0, 1.13, -.36)], [(0, .38, -.26), (0, .60, -.22), (0, .86, -.30), (0, 1.09, -.44)], thick=.10)
    b.fin("dorsal2", [(0, .18, -.86), (0, .29, -.96), (0, .37, -1.10)], [(0, .16, -1.08), (0, .24, -1.10), (0, .34, -1.17)], thick=.04, rings=6)
    b.fin("anal", [(0, -.10, -.92), (0, -.20, -1.02), (0, -.28, -1.14)], [(0, -.08, -1.12), (0, -.15, -1.14), (0, -.25, -1.20)], thick=.04, rings=6)
    b.fin("arm", [(.30, -.16, .52), (.72, -.27, .34), (1.10, -.40, .02), (1.36, -.52, -.34)], [(.30, -.18, .06), (.66, -.29, -.02), (1.00, -.42, -.20), (1.32, -.53, -.44)], (.28, 1, 0), .085, both=True, rings=10, rig=rig(fin=lambda p: smooth(.32, 1.25, np.abs(p[:, 0]))))
    b.fin("hip", [(.13, -.22, -.52), (.27, -.33, -.66), (.38, -.42, -.84)], [(.11, -.20, -.78), (.22, -.31, -.84), (.35, -.42, -.93)], (.7, 1, 0), .045, both=True, rings=6)
    flick = rig(trail=lambda p: -.35 * smooth(-1.35, -1.7, p[:, 2]))
    b.fin("tail", [(0, .04, -1.36), (0, .34, -1.58), (0, .70, -1.86), (0, 1.02, -2.16)], [(0, .06, -1.66), (0, .30, -1.80), (0, .62, -2.02), (0, .97, -2.24)], thick=.075, rig=flick); b.fin("tail", [(0, .10, -1.36), (0, -.14, -1.56), (0, -.42, -1.80), (0, -.64, -2.04)], [(0, .08, -1.66), (0, -.10, -1.76), (0, -.36, -1.92), (0, -.59, -2.12)], thick=.07, rig=flick)
    b.eye(EYE, .170, LOOK, 1.9, under=.75, roll=.55); calm_eyes(b)
    # Keep more rings where the swimming fins show in silhouette.
    for loft in b.l:
        if loft.name == "tail": loft.mid = (1, 2)
    return b

def skin(p, m): return .0010 * fbm(p, .09, 2, 2)

def painter(b, coat):
    L = {k: lin(v) for k, v in coat.items()}
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .45, F); k = np.isin(m, [s.mat("skin"), s.mat("fin"), s.mat("lid")]); q = p[k]; x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]
        # A strong back, a light side and a cream belly. The border is one calm wave.
        cloud = fbm(q, .30, 2, 5); high = smooth(-.02, .38, y + .10 * n[k][:, 1] + .05 * cloud); col = mix(L["side"], L["back"], high[:, None]) * (1 + .06 * cloud)[:, None]
        edge = y + .085 - .05 * np.sin(z * 2.4 + .5) - .10 * smooth(.7, 1.4, z) + .10 * smooth(-.9, -1.5, z)
        fin_ = m[k] == s.mat("fin"); col = mix(col, L["belly"], (smooth(.008, -.008, edge) * ~fin_)[:, None]); under = fin_ & (n[k][:, 1] < -.35) & (x > .2)
        col = np.where(fin_[:, None], mix(L["side"], L["fin"], smooth(-.2, .5, .5 * cloud + (np.where(x > .2, x - .5, np.abs(y) - .4)))[:, None]), col); col = np.where(under[:, None], L["belly"] * .95, col); c[k] = col
        for name, color, gloss in (*((k, v, .7) for k, v in MOUTH.items()), ("gill", 0x0d5aa8, .3), ("dark", 0x0d5aa8, .3)): j = m == s.mat(name); c[j] = lin(color); g[j] = gloss
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], lin(0xffffff), L["iris"], size=.66, pupil=.38); g[j] = 1
        return c, g
    return paint

if __name__ == "__main__":
    b = build(sys.argv[2]); b.s.skin = skin
    size = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
    pack(b, sys.argv[1], painter(b, COATS[sys.argv[2]]), size, plain=("tooth", "eye"))
