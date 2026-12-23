"""Sharks: a heavy wedge with a hard brow. Use: python shark.py <output folder> blue [size of the picture]"""
from pack import *

COATS = {"blue": dict(back=0x1b3350, side=0x3f6a8c, belly=0x9aa8ae, fin=0x182c45, iris=0xe0912a)}
JAW = rig(jaw=lambda p: smooth(.34, .60, p[:, 2]))

def build(name):
    b = Beast(f"shark-{name}"); s = b.s
    def body(s):
        b.trunk([(1.60, .075, .02), (1.50, .08, .125), (1.28, .075, .235), (.98, .06, .37), (.60, .05, .485), (.18, .05, .515), (-.25, .05, .455), (-.68, .055, .325), (-1.08, .065, .19), (-1.40, .075, .105), (-1.62, .08, .055)], "skin", .93)
        s.add(ball((0, .125, 1.22), (.20, .125, .34)), "skin", .10)                                  # a blunt, wide snout
        s.add(limb((.13, .245, 1.16), (.33, .285, .70), .050, .075), "skin", .09, both=True)          # the brow over the eye
        s.add(ball((.30, -.07, .66), (.17, .19, .28)), "skin", .14, both=True)                        # cheek muscles
        s.add(ball((0, .34, .30), (.13, .17, .55)), "skin", .16)                                     # shoulders
        s.add(limb((.10, .085, -1.25), (.115, .085, -1.60), .045, .022), "skin", .06, both=True)     # keels before the tail
        s.cut(ball((.335, .165, .955), (.10, .085, .10)), None, .05, both=True)                       # sockets
        s.cut(ball((0, -.265, .93), (.315, .165, .50)), "gum", .025); s.cut(ball((0, -.22, .66), (.19, .12, .30)), "throat", .06)
        for i in range(5):                                                                           # gills
            z = .34 - i * .085; r = .505 - i * .006; pts = [(np.cos(a) * r * .95, .05 + np.sin(a) * r, z - np.cos(a * 2.2) * .05) for a in np.linspace(-.52 + .05 * i, .40 - .05 * i, 7)]; s.cut(tube(pts, lambda t: .016 * np.sin(np.pi * clamp(t, .06, .94)) + .001, 14), "gill", .022, both=True)
        s.cut(ball((.075, .035, 1.475), (.016, .010, .022)), "gill", .012, both=True)
    b.part("body", body, [(0, .075, 1.585), (0, .08, 1.2), (0, .10, .8), (0, .06, .1), (0, .06, -.9), (0, .08, -1.60)], [0, .012, .035, .065, .10, .14, .18, .22, .26, .30, .34, .38, .42, .47, .53, .60, .68, .76, .84, .90, .95, .985, 1], 26, (.75, .75), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, mid=(2, 1))
    def jaw(s):
        s.add(ball((0, -.315, .80), (.335, .150, .515)), "skin"); s.add(ball((0, -.33, 1.13), (.16, .085, .15)), "skin", .10); s.cut(ball((0, -.175, .89), (.265, .130, .44)), "gum", .022); s.add(ball((0, -.305, .84), (.13, .05, .30)), "tongue", .04)
    b.part("jaw", jaw, [(0, -.36, 1.30), (0, -.385, .85), (0, -.36, .30)], [0, .02, .06, .12, .2, .3, .42, .55, .7, .85, 1], 20, (.5, .32), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, rig=JAW, mid=(1, 1))
    # Teeth: flat blades in the curve of the mouth, leaning back.
    for i in range(8):
        a = .10 + i * .235; big = (1.0, .92, 1.05, .85, .95, .8, .8, .6)[i]; p = vec(.292 * np.sin(a), -.150 - .012 * np.sin(a), .945 + .43 * np.cos(a)); out = vec(np.sin(a), 0, np.cos(a)); tip = p + vec(0, -.105 * big, 0) - out * .018
        b.part("tooth", lambda s: s.add(tube([p + vec(0, .02, 0), mix(p, tip, .5), tip], lambda t: .036 * big * (1 - t) ** .8 + .002, 10, .5, out), "tooth"), [p + vec(0, .01, 0), tip], [0, .45, 1], 4, (.06, .04), out, (False, True), both=True, reach=.004, zoom=.8, hide=.05)
        if i < 7:
            a += .115; p = vec(.268 * np.sin(a), -.235, .895 + .405 * np.cos(a)); out = vec(np.sin(a), 0, np.cos(a)); tip = p + vec(0, .088 * big, 0) - out * .02
            b.part("tooth", lambda s: s.add(tube([p - vec(0, .02, 0), mix(p, tip, .5), tip], lambda t: .031 * big * (1 - t) ** .8 + .002, 10, .5, out), "tooth"), [p - vec(0, .01, 0), tip], [0, .45, 1], 4, (.06, .04), out, (False, True), both=True, reach=.004, zoom=.8, hide=.05, rig=JAW)
    b.fin("dorsal", [(0, .38, .46), (0, .74, .20), (0, 1.02, -.14), (0, 1.13, -.36)], [(0, .38, -.26), (0, .60, -.22), (0, .86, -.30), (0, 1.09, -.44)], thick=.10)
    b.fin("dorsal2", [(0, .18, -.86), (0, .29, -.96), (0, .37, -1.10)], [(0, .16, -1.08), (0, .24, -1.10), (0, .34, -1.17)], thick=.04, rings=6)
    b.fin("anal", [(0, -.10, -.92), (0, -.20, -1.02), (0, -.28, -1.14)], [(0, -.08, -1.12), (0, -.15, -1.14), (0, -.25, -1.20)], thick=.04, rings=6)
    b.fin("arm", [(.30, -.16, .52), (.72, -.27, .34), (1.10, -.40, .02), (1.36, -.52, -.34)], [(.30, -.18, .06), (.66, -.29, -.02), (1.00, -.42, -.20), (1.32, -.53, -.44)], (.28, 1, 0), .085, both=True, rings=10, rig=rig(fin=lambda p: smooth(.32, 1.25, np.abs(p[:, 0]))))
    b.fin("hip", [(.13, -.22, -.52), (.27, -.33, -.66), (.38, -.42, -.84)], [(.11, -.20, -.78), (.22, -.31, -.84), (.35, -.42, -.93)], (.7, 1, 0), .045, both=True, rings=6)
    flick = rig(trail=lambda p: -.35 * smooth(-1.35, -1.7, p[:, 2]))
    b.fin("tail", [(0, .04, -1.36), (0, .34, -1.58), (0, .70, -1.86), (0, 1.02, -2.16)], [(0, .06, -1.66), (0, .30, -1.80), (0, .62, -2.02), (0, .97, -2.24)], thick=.075, rig=flick); b.fin("tail", [(0, .10, -1.36), (0, -.14, -1.56), (0, -.42, -1.80), (0, -.64, -2.04)], [(0, .08, -1.66), (0, -.10, -1.76), (0, -.36, -1.92), (0, -.59, -2.12)], thick=.07, rig=flick)
    b.eye((.300, .165, .955), .074, (.80, .10, .60), .30)
    # Keep more rings where the head and the swimming fins show in silhouette.
    for loft in b.l:
        if loft.name in ("arm", "tail", "eye", "lid"): loft.mid = (1, 2)
    return b

def skin(p, m):
    """Scars and the roughness of the skin."""
    q = p * vec(1, 1, 1); o = 0.0016 * fbm(q, .05, 3, 2)
    for a, z in ((((.40, .30, .48), (.30, .47, .20)), 1), (((.43, .26, .42), (.33, .45, .14)), 1), (((.22, .17, 1.28), (.20, .02, 1.12)), 1)):
        a, e = vec(*a[0]), vec(*a[1]); t = clamp(((q - a) @ (e - a)) / dot(e - a, e - a)); o -= .007 * smooth(.012, 0, length(q - (a + (e - a) * t[:, None]))) * np.sin(np.pi * clamp(t, .05, .95))
    return o

def painter(b, coat):
    L = {k: lin(v) for k, v in coat.items()}
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .45, F); k = np.isin(m, [s.mat("skin"), s.mat("fin"), s.mat("lid")]); q = p[k]; x, y, z = np.abs(q[:, 0]), q[:, 1], q[:, 2]
        # The dark back runs down in soft clouds, the border to the belly is one sharp, torn line.
        cloud = fbm(q, .22, 3, 5); high = smooth(-.02, .40, y + .10 * n[k][:, 1] + .10 * cloud); col = mix(L["side"], L["back"], high[:, None]); col = col * (1 + .16 * cloud + .07 * noise(q, .018, 9))[:, None]
        edge = y + .085 - .06 * np.sin(z * 2.4 + .5) - .10 * smooth(.7, 1.4, z) - .035 * noise(q * vec(1, 1, .5), .09, 7) - .012 * noise(q, .022, 8) + .10 * smooth(-.9, -1.5, z)
        fin_ = m[k] == s.mat("fin"); col = np.where((edge < 0)[:, None] & ~fin_[:, None], L["belly"] * (1 + .05 * cloud)[:, None], col); under = fin_ & (n[k][:, 1] < -.35) & (x > .2)
        col = np.where(fin_[:, None], mix(L["side"], L["fin"], smooth(-.2, .5, cloud + (np.where(x > .2, x - .5, np.abs(y) - .4)))[:, None]), col); col = np.where(under[:, None], L["belly"] * .92, col); tipped = under & (x > 1.12 + .04 * cloud); col = np.where(tipped[:, None], L["fin"], col)
        scar = -skin(q, None) + .0016 * fbm(q, .05, 3, 2); col = mix(col, L["belly"] * .8, (clamp(scar / .006) * .75)[:, None]); c[k] = col; c[m == s.mat("lid")] *= .8
        for name, color, gloss in (("gum", 0x8c2f38, .8), ("throat", 0x23090f, .2), ("gill", 0x0c1826, .2), ("tongue", 0xb5545a, .8), ("tooth", 0xf3efdf, .9), ("dark", 0x05070b, .3)):
            j = m == s.mat(name); c[j] = lin(color); g[j] = gloss
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], lin(0x10141a), L["iris"], size=.86, pupil=.42, slit=.55); g[j] = 1
        return c, g
    return paint

if __name__ == "__main__":
    b = build(sys.argv[2]); b.s.skin = skin
    size = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
    pack(b, sys.argv[1], painter(b, COATS[sys.argv[2]]), size, plain=("tooth", "eye"))
