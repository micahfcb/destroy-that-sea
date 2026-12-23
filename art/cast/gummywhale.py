"""The gummy whale at radius 1 with its mouth toward +z, and its heart: a shell of two halves around a glowing core.
The alpha of the color map says how thick the jelly is there: thin places let the light through.
Use: python gummywhale.py <output folder> [size of the whale's map, 1024]"""
from beast import *

# Kinds of parts. The shader in src/scene/bosses/gummywhale/whale.ts knows the same numbers.
SKIN, HOLD, EYE, LID, FIN = range(5)
SIDE = 4  # the file keeps places from -1 to 1, so they are divided by this
def on(kind, at=(0, 0, 0)):
    row = np.array([kind / 16, *(np.array(at) / SIDE)], F); return lambda p: np.tile(row, (len(p), 1))

WIDE = .80
def smile(x): return -.23 + .30 * (np.abs(x) / WIDE) ** 2.2
C = vec(0, -.05, 0)
EYE_AT, EYE_R, LOOK = (.78, .235, .575), .15, (.44, .04, .90)

def hump(t): return np.sin(np.pi * clamp(t, .001, .999))

def march(s, a, way, far=3.0, inside=True):
    """From each place along its way to the first surface. inside: the way begins in the solid."""
    a, way = a.astype(F), norm(way.astype(F)); t = np.zeros(len(a), F); sign = -1 if inside else 1
    for _ in range(90): t = np.minimum(t + np.maximum(s.field((a + way * t[:, None]).astype(F))[0] * sign, 0) * .85, far)
    return (a + way * t[:, None]).astype(F)

class Grid(Loft):
    """A loft whose corners are found by a function: rings from the throat over the lips and the face to the tail."""
    def __init__(self, name, sculpt, sides, find, rings, **more): super().__init__(name, sculpt, [(0, 0, 0), (0, 0, 1)], rings, sides, (1, 1), **more); self.find = find
    def build(self): return self.find(np.linspace(-np.pi, np.pi, self.sides + 1).astype(F)).astype(F)

ROWS = [(1.02, -.12, .05), (.985, -.12, .30), (.90, -.12, .53), (.72, -.10, .73), (.40, -.07, .87), (0, -.05, .93), (-.5, -.02, .88), (-1.0, .03, .72), (-1.6, .12, .47), (-2.2, .20, .29), (-2.7, .26, .185), (-3.02, .29, .14)]
def middle(z): r = np.array(ROWS[::-1]); return np.interp(z, r[:, 0], r[:, 1])

def build():
    b = Beast("gummywhale"); s = b.s
    b.trunk(ROWS, "skin", 1.13)
    s.add(ball((0, -.47, .36), (.86, .44, .62)), "skin", .22)                                   # the greedy lower jaw
    s.add(ball((.70, -.17, .40), (.36, .33, .38)), "skin", .20, both=True)                       # cheeks
    s.add(ball((0, .16, .44), (.90, .68, .66)), "skin", .18)                                    # the forehead, one great soft ball
    s.add(ball((.74, .40, .50), (.22, .13, .22), turned(0, .5, -.25)), "skin", .16, both=True)    # heavy brows
    s.cut(ball(EYE_AT, .16), None, .05, both=True)
    s.cut(ball((.07, .93, -.02), (.028, .06, .07)), "dark", .05, both=True)                      # blowholes
    s.add(tube([(0, .72, -.62), (0, .86, -1.05), (0, .82, -1.42)], lambda t: .05 + .13 * hump(t), 16, .7, (1, 0, 0)), "skin", .20)
    face = s.only(0, len(s.rows))
    xs = np.linspace(-1.02, 1.02, 29).astype(F) * WIDE; zf = march(face, np.stack([xs, smile(xs), xs * 0], 1), np.tile(vec(0, 0, 1), (29, 1)))[:, 2]
    front = lambda x: np.interp(x, xs, zf)
    lip = lambda up: [(x, smile(x) + up, front(x) - .015) for x in np.linspace(-WIDE * .97, WIDE * .97, 15)]
    s.add(tube(lip(.062), lambda t: .030 + .030 * hump(t) ** .5, 40), "lip", .075); s.add(tube(lip(-.068), lambda t: .030 + .042 * hump(t) ** .5, 40), "lip", .075)
    deep = lambda f: [(x * f, smile(x * f), front(x) * f) for x in np.linspace(-WIDE, WIDE, 15)]
    for f in np.linspace(1.10, .16, 34): s.cut(tube(deep(f), lambda t: .012 + .020 * hump(t) ** .6, 30), "gum", .012)  # a real mouth, only very flat
    whole = s.only(0, len(s.rows))

    def find(a):
        sa, ca = np.sin(a), np.cos(a); x = WIDE * sa; y = smile(x); z = front(x); rows = []; one = np.ones_like(a)
        for f in (.17, .36, .56, .76, .92): rows.append(march(whole, np.stack([x * f, smile(x * f), z * f], 1), np.stack([sa * .10, ca, one * 0], 1), .05, inside=False))
        rows[0][:] = rows[0].mean(0)
        slit = np.stack([x, y, z], 1); far = lambda d: march(whole, C + d * 2.6, -d, 3, inside=False)
        for e, w, wide in ((.055, 0, 0), (.098, 0, 0), (.150, .02, .3), (.215, .10, .42), (.31, .28, .60), (.43, .52, .82), (.58, .78, 1.03), (.70, .94, 1.24), (.8, 1, 1.45)):
            d = norm(slit + np.stack([sa * e * .7, ca * e, one * 0], 1) - C); round_ = np.stack([np.sin(wide) * sa, np.sin(wide) * ca, one * np.cos(wide)], 1); rows.append(far(norm(mix(d, round_, w))))
        for zz in (-.10, -.34, -.60, -.88, -1.17, -1.48, -1.80, -2.12, -2.42, -2.68, -2.88): rows.append(march(whole, np.stack([one * 0, one * middle(zz), one * zz], 1), np.stack([sa * 1.13, ca, one * 0], 1)))
        rows.append(np.tile(vec(0, middle(-3), -3.14), (len(a), 1))); return np.array([np.concatenate([r[:-1], r[:1]]) for r in rows])
    upper = lambda p: np.stack([p[:, 0] * 0, np.where(p[:, 1] >= smile(p[:, 0]), 1.0, -1.0), clamp((front(p[:, 0]) - p[:, 2]) * (face.field(p.astype(F))[0] < -.02) * (np.abs(p[:, 1] - smile(p[:, 0])) < .075)), p[:, 0] * 0], 1).astype(F)  # above or below the mouth, how deep in it
    b.l.append(Grid("body", whole, 48, find, 26, hide=9, even=True, reach=.03, rig=upper))
    b.eye(EYE_AT, EYE_R, LOOK, .30, side=12, under=.70)
    for l in b.l[-3:]: l.rig = on(EYE if l.name == "eye" else LID if l.name == "lid" else HOLD, EYE_AT)
    b.fin("fin", [(.80, -.44, .16), (1.30, -.74, .10), (1.80, -1.02, -.20), (2.06, -1.13, -.58)], [(.76, -.46, -.42), (1.18, -.76, -.62), (1.62, -1.02, -.84), (1.98, -1.13, -1.00)], (.48, .88, 0), .21, both=True, rings=11, sides=10, rig=on(FIN, (.80, -.44, -.10)), zoom=.8)
    b.fin("fluke", [(.0, .29, -2.72), (.46, .37, -2.86), (.98, .47, -3.22), (1.28, .52, -3.62)], [(.0, .29, -3.18), (.36, .35, -3.36), (.80, .45, -3.58), (1.20, .52, -3.90)], (-.18, .98, 0), .17, both=True, rings=10, sides=10, rig=on(SKIN), zoom=.8)
    return b

def pleats(p): return np.cos(np.arctan2(p[:, 0], -(p[:, 1] - .12)) * 26)
def throat(p): return smooth(-.30, -.52, p[:, 1] - .10 * smooth(.2, -1.4, p[:, 2])) * smooth(-1.5, -1.0, p[:, 2]) * smooth(.95, .80, p[:, 2])

def skin(s):
    def f(p, m):
        k = m == s.mat("skin"); o = np.zeros(len(p), F); q = p[k]; o[k] = .020 * throat(q) * (np.abs(pleats(q)) ** .6 * np.sign(pleats(q))) + .006 * fbm(q, .28, 2, 4); return o
    return f

def thick(s, p, n, steps=(.04, .09, .16, .26, .40, .60)):
    """How much jelly lies under a place, 0 to 1."""
    o, k = np.zeros(len(p), F), np.ones(len(p), bool)
    for h in steps: k = k & (s.field((p - n * h).astype(F))[0] < 0); o += k
    return o / len(steps)

RASP, BERRY, ORANGE, HONEY = lin(0xe0143c), lin(0xb00a3a), lin(0xff7a1c), lin(0xffb43c)
def whale_paint(b):
    def paint(s, p, n, m, share, o):
        x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud = fbm(p, .5, 3, 5)
        low = y - .10 * z * (z < 0) * -.6; c = mix(BERRY, RASP, smooth(.75, .25, low + .15 * cloud)[:, None]); c = mix(c, ORANGE, smooth(.18, -.42, low + .20 * cloud)[:, None]); c = mix(c, HONEY, smooth(-.45, -.95, low + .1 * cloud)[:, None])
        c = mix(c, ORANGE, (smooth(-1.9, -3.2, z) * .9)[:, None]); c = mix(c, HONEY, (smooth(-3.2, -3.8, z))[:, None])
        fin = m == s.mat("fin"); out = np.where(z < -2.5, x / 1.25, (x - .8) / 1.3); c[fin] = mix(mix(RASP, ORANGE, smooth(.0, .55, out[fin])[:, None]), HONEY, smooth(.5, 1, out[fin])[:, None])
        c *= (1 - .30 * throat(p) * smooth(-.2, -.9, pleats(p)))[:, None]; k = m == s.mat("lip"); c[k] = mix(c[k], RASP, .6)
        k = m == s.mat("gum"); d = np.sqrt(p[k][:, 0] ** 2 + p[k][:, 2] ** 2); rib = .5 + .5 * np.cos(d * 30); c[k] = mix(mix(RASP, ORANGE, smooth(.85, .45, d)[:, None]), HONEY, smooth(.5, .15, d)[:, None]) * (.45 + .55 * rib)[:, None]
        k = m == s.mat("dark"); c[k] = BERRY * .3; k = m == s.mat("lid"); c[k] = mix(BERRY, RASP, .6)
        a = thick(b.s, p, n); a[m == s.mat("gum")] = .35; a[fin] = thick(s, p[fin], n[fin], (.02, .04, .06, .09, .13, .18)) * .55
        j = m == s.mat("eye"); a[j] = 1
        if j.any(): c[j] = eye_paint(b, p[j], lin(0xfff0d0), lin(0xf0a020), size=.78, pupil=.40)
        return c, a
    return paint

# ---------------------------------------------------------------- the heart
def heart_form(s, k=1.0, mat="shell"):
    with s.group(): s.add(limb(vec(.40, .34, 0) * k, vec(.03, -.86, 0) * k, .56 * k, .13 * k), mat); s.add(limb(vec(-.40, .34, 0) * k, vec(-.03, -.86, 0) * k, .56 * k, .13 * k), mat, .07 * k)

def heart():
    """The right half of the shell and the right half of the core. The other halves are mirrored."""
    b = Beast("gummyheart"); line = curve([(0, -.10, 0), (.30, .08, 0), (.60, .26, 0), (1.0, .32, 0)], 40)
    def half(s, k, xs, dish):
        def find(a):
            sa, ca, one = np.sin(a), np.cos(a), np.ones_like(a); rows = []; way = np.stack([one * 0, ca, sa * .8], 1); ring = lambda x: march(s, np.stack([one * x, one * np.interp(x, line[:, 0] * k, line[:, 1] * k), one * 0], 1) + way * 1.8, -way, 1.8, inside=False)
            rim = ring(.012); mid = vec(.012, -.02 * k, 0)
            if dish:
                for f in (0, .30, .58, .80, .92): q = mid + (rim - mid) * f; q[:, 0] = -.3; rows.append(march(s, q, np.tile(vec(1, 0, 0), (len(a), 1)), inside=False))
            for x in xs: rows.append(ring(x * k))
            rows.append(np.tile(march(s, vec(.5 * k, .32 * k, 0)[None], vec(1, 0, 0)[None])[0], (len(a), 1))); return np.array([np.concatenate([r[:-1], r[:1]]) for r in rows])
        return find
    row = len(b.s.rows)
    with b.s.group(): heart_form(b.s); b.s.cut(plane((.006, 0, 0), (1, 0, 0)), "rim", .02); b.s.cut(ball((-.02, -.02, 0), (.30, .60, .33)), "dish", .03)
    shell = b.s.only(row, len(b.s.rows)); shell.skin = lambda p, m: .016 * fbm(p, .16, 3, 8) * (m == shell.mat("shell")) + .014 * (m == shell.mat("dish")) * np.cos(np.arctan2(p[:, 1] + .02, p[:, 2]) * 12)
    xs = (.012, .03, .10, .22, .34, .48, .62, .75, .85, .92); b.l.append(Grid("shell", shell, 32, half(shell, 1, xs, True), 16, both=True, hide=9, reach=.03, rig=on(1)))
    core = Sculpt(); core.names = b.s.names; heart_form(core, .80, "core"); core.skin = lambda p, m: .012 * fbm(p, .2, 2, 3); b.l.append(Grid("core", core, 20, half(core, .80, (0, .10, .24, .42, .60, .76, .89), False), 8, both=True, hide=9, reach=.03, rig=on(0), zoom=.7)); return b

def heart_paint(b):
    def paint(s, p, n, m, share, o):
        cloud = fbm(p, .3, 3, 5); c = mix(lin(0x7a0a4a), lin(0xa80a3c), smooth(-.5, .5, cloud)[:, None]); a = np.full(len(p), .9, F)
        c = mix(c, lin(0xe02048), (smooth(.10, .0, np.abs(p[:, 0])) * .8)[:, None])
        k = m == s.mat("rim"); c[k] = lin(0xff6a3a); a[k] = .35; k = m == s.mat("dish"); r = length(p[k] * vec(0, .8, 1.2)); c[k] = mix(lin(0xffb040), lin(0xf0305a), smooth(.1, .6, r)[:, None]) * (.75 + .25 * np.cos(np.arctan2(p[k][:, 1] + .02, p[k][:, 2]) * 12))[:, None]; a[k] = .3
        k = m == s.mat("core"); c[k] = mix(lin(0xffc850), lin(0xff7a30), smooth(-.1, .6, length(p[k] * vec(1, .8, 1)) + .3 * cloud[k])[:, None]); a[k] = .2
        return c, a
    return paint

if __name__ == "__main__":
    size = int(sys.argv[2]) if len(sys.argv) > 2 else 1024
    if "heart" not in sys.argv: b = build(); b.s.skin = b.l[0].s.skin = skin(b.s); b.name = "boss-gummywhale"; b.finish(sys.argv[1], whale_paint(b), size, 82, shade=.10)
    if "whale" not in sys.argv: b = heart(); b.name = "boss-gummywhale-heart"; b.finish(sys.argv[1], heart_paint(b), 256, 84, shade=.08)
