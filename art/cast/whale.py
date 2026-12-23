"""The old humpback: huge, slow and kind. Nothing on it is sharp and nothing is warm, because it is no target: it is only in the way.
Its skin tells its age: barnacles, rake marks, a torn tail. In the dark a field of cold stars wakes on its back.
Use: python whale.py <output folder> hump [size of the picture]"""
from pack import *

EYE, LOOK = (1.53, -.10, 2.80), (.90, .02, .42)
BODY = [(5.15, .10, .22), (4.70, .14, .52), (3.90, .20, .88), (2.70, .22, 1.22), (1.20, .20, 1.46), (-.30, .20, 1.42), (-1.80, .22, 1.10), (-3.30, .25, .70), (-4.70, .25, .37), (-5.70, .22, .22), (-6.10, .21, .17)]
MOUTH = [(0, -.22), (14, -.20), (30, -.15), (46, -.14), (58, -.22), (68, -.37), (75, -.54)]   # a long calm smile: degrees around the jaw, height
def lips(p):
    """Height above the mouth, and the direction around the jaw in degrees."""
    phi = np.degrees(np.arctan2(np.abs(p[:, 0]), p[:, 2] - 2.55)); return p[:, 1] - np.interp(phi, *zip(*MOUTH)), phi
AXIS = vec(0, 0, 2.55)

def barnacle(b, l, at, out, r, both=False):
    """A small crater of lime, on the whole sculpt and on the one of its loft."""
    at, out = vec(*at), norm(vec(*out))
    for s in {id(b.s): b.s, id(l.s): l.s}.values() if l else (b.s,):
        s.add(limb(at - out * r * .4, at + out * r * .55, r, r * .62), "lime", r * .25, both=both); s.cut(ball(at + out * r * 1.05, r * .42), "hole", r * .1, both=both)

def hump():
    b = Beast("whale-hump"); s = b.s; rng = np.random.default_rng(5)
    def side(phi, y):
        """The place on the skin in this direction from the middle of the head."""
        way = vec(np.sin(np.radians(phi)), 0, np.cos(np.radians(phi))); return s.hit(AXIS + way * 5 + vec(0, y, 0), -way, 9)
    def body(s):
        b.trunk(BODY, "skin", 1.10)
        s.add(ball((0, -.66, 2.55), (1.50, 1.02, 2.75)), "skin", .50); s.add(ball((0, -.36, 4.55), (.92, .42, 1.12)), "skin", .35)                    # the pleated sack of the throat, and the long lower lip
        s.add(tube([(0, .52, 2.3), (0, .44, 3.6), (0, .20, 5.05)], lambda t: 1.18 - .62 * t ** 1.4, 24, .34, (0, 1, 0)), "skin", .30)               # the flat upper jaw
        s.add(limb((0, .72, 3.3), (0, .40, 4.95), .15, .09), "skin", .22); s.add(ball((0, .86, 2.75), (.22, .16, .34)), "skin", .14)               # its keel, and the blowhole
        s.cut(tube([(.045, 1.02, 2.92), (.085, 1.05, 2.74), (.05, 1.03, 2.58)], .035, 8), "hole", .05, both=True)
        s.add(ball((1.36, .06, 2.78), (.32, .30, .50)), "skin", .30, both=True)                                                                 # the cheek around the eye
        s.add(ball((0, 1.42, -1.75), (.20, .34, .72), turned(-.35)), "skin", .40)
        for z in (-3.0, -3.55, -4.05, -4.5): y = float(np.interp(-z, [-q[0] for q in BODY], [q[1] + q[2] for q in BODY])); s.add(ball((0, y - .02, z), (.10, .10, .20)), "skin", .14)   # knuckles of the spine
        for p, y, r in ((9, .16, .075), (22, .17, .08), (35, .16, .085), (47, .12, .08), (58, .07, .075), (16, .36, .07), (30, .40, .075), (44, .40, .07)): q = side(p, y); s.add(ball(q, r), "knob", r * .8, both=True)
        for z in (4.75, 4.35, 3.95, 3.55): q = s.hit((0, 3, z), (0, -1, 0), 5); s.add(ball(q, .075), "knob", .06)
        for p, y in ((8, -.34), (20, -.40), (34, -.42), (48, -.48)): q = side(p, y); s.add(ball(q, .07), "knob", .06, both=True)
        s.cut(ball((1.66, -.10, 2.86), (.15, .20, .25)), None, .09, both=True)
        for p, y, n in ((3, -.52, 7), (62, -.74, 6), (26, .30, 4), (86, .42, 5), (100, -.55, 5)):   # barnacles grow in clumps
            for i in range(n): q = side(p + rng.normal() * 3.4, y + rng.normal() * .10); out = q - AXIS * vec(0, 0, 1) - vec(0, 0, max(q[2] - 2.55, 0) * .5); barnacle(b, None, q, out, .045 + .045 * rng.random(), True)
    top, end = 5.55, -6.05
    b.part("body", body, [(0, -.30, top), (0, -.16, 4.6), (0, -.12, 3.0), (0, .05, .8), (0, .2, -1.6), (0, .25, -4.2), (0, .21, end)], [0, *rings(top, end, 5.50, 5.38, 5.20, 4.95, 4.62, 4.24, 3.84, 3.44, 3.06, 2.70, 2.32, 1.86, 1.36, .84, .30, -.26, -.80, -1.24, -1.62, -2.00, -2.44, -2.95, -3.50, -4.08, -4.70, -5.35, -5.85), 1], 44, (2.6, 2.6), (0, 1, 0), (True, True), level=(0, 0, -1), reach=.13, even=True, hide=.12, mid=(2, 1), rig=rig())
    b.fin("arm", [(1.28, -.72, 2.35), (2.45, -1.12, 1.98), (3.65, -1.50, 1.10), (4.72, -1.78, -.28)], [(1.25, -.80, .95), (2.15, -1.14, .72), (3.35, -1.50, .06), (4.60, -1.80, -.62)], (.30, 1, 0), .26, both=True, rings=13, sides=10, rig=rig(fin=lambda p: smooth(1.4, 4.6, np.abs(p[:, 0]))), root=.25)
    arm = b.l[-1]; edge = curve([(1.55, -.84, 2.28), (2.45, -1.12, 1.98), (3.65, -1.50, 1.10), (4.62, -1.76, -.16)], 11)
    for i, q in enumerate(edge[1:-1]):
        for t in (b.s, arm.s): t.add(ball(q + vec(-.02, 0, -.06), .125 - .006 * i), "fin", .13)
        if i % 3 != 1:
            for j in range(3): barnacle(b, arm, q + vec(*(rng.normal(size=3) * vec(.10, .02, .04))) + vec(0, .05, .02), (.1, .7, .7), .040 + .030 * rng.random())
    b.fin("fluke", [(0, .20, -5.35), (.90, .24, -5.60), (1.90, .32, -6.35), (2.55, .40, -7.22)], [(0, .20, -6.62), (.72, .22, -6.86), (1.62, .29, -6.98), (2.50, .39, -7.36)], (0, 1, 0), .18, both=True, rings=12, sides=10, rig=rig(), root=.0)
    fluke = b.l[-1]; fluke.even = False
    for x, z, r in ((1.18, -7.02, .12), (1.98, -7.18, .09), (.52, -6.92, .07)):
        for t in (b.s, fluke.s): t.cut(ball((x, .26, z), r), "fin", .03)
    b.fin("dorsal", [(0, 1.42, -1.52), (0, 1.76, -1.92), (0, 1.86, -2.28)], [(0, 1.22, -2.36), (0, 1.48, -2.36), (0, 1.76, -2.44)], thick=.17, rings=7, rig=rig())
    b.eye(EYE, .215, LOOK, .10, side=14, under=.62)
    return b

def folds(p):
    """The pleats of the throat, 0 to 1 in the grooves. They run from the chin to the belly."""
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; a = np.arctan2(x, -(y + .02)); here = smooth(1.42, 1.22, a) * smooth(-1.15, -.5, z - .35 * a) * smooth(5.45, 5.15, z + .25 * a)
    return here * smooth(.55, 1.0, np.cos(a * 27 + .45 * noise(p * vec(1, 1, .4), .8, 3))), here
RAKES = [((1.05, 1.02, 1.6), (1.35, .55, .4)), ((1.12, .98, 1.75), (1.45, .48, .52)), ((1.20, .92, 1.90), (1.52, .40, .66)), ((.55, 1.15, -1.3), (.95, .62, -2.3)), ((.62, 1.12, -1.15), (1.02, .56, -2.15)), ((.35, .72, 4.3), (.75, .52, 3.5)), ((1.62, .30, -.2), (1.40, -.10, -1.5)), ((2.6, -.98, 1.5), (3.1, -1.1, .7)), ((.9, .36, -6.0), (1.5, .4, -6.7))]
def whale_skin(s):
    lime = [s.mat("lime"), s.mat("hole")]
    def skin(p, m):
        f, _ = folds(p); up, phi = lips(p); seam = smooth(.075, .015, np.abs(up)) * smooth(77, 71, phi); lipped = smooth(.20, .09, np.abs(up)) * smooth(80, 70, phi); far = length((np.abs(p) * vec(1, 0, 0) + p * vec(0, 1, 1)) - vec(*EYE)); wrinkle = smooth(.62, .30, far) * smooth(.20, .27, far) * np.sin(far * 70 + 2 * noise(p, .25, 4))
        return np.where(np.isin(m, lime), .010 * np.sin(np.arctan2(p[:, 1], p[:, 0]) * 40) * noise(p, .03, 5), -.026 * f - .036 * seam + .012 * lipped + .007 * wrinkle + .007 * fbm(p, .30, 3, 2) + .004 * noise(p * vec(1, 1, .35), .06, 8) - .016 * gouges(p, RAKES, .045)).astype(F)
    return skin

def whale_paint(b):
    L = lin; NIGHT, BLUE, PALE, SHADE, LIME, STAR, BLUSH = L(0x14202f), L(0x2f4c66), L(0xc8d2cf), L(0x6f8794), L(0xd8ccb0), L(0x8ff0ff), L(0x9a8f92)
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.full(len(p), .05, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud, small, fine = fbm(p, 1.0, 4, 5), fbm(p, .26, 3, 6), noise(p, .05, 9); f, here = folds(p); fin = m == s.mat("fin")
        col = mix(BLUE, NIGHT, smooth(-.1, 1.15, y + .35 * n[:, 1] + .55 * cloud)[:, None]) * (1 + .22 * small + .08 * fine)[:, None]
        # Keep the throat border smooth at a distance and leave the mottling on the flank.
        line = y + .44 - .20 * np.sin(z * .75 - .6) + .06 * np.maximum(-z - 1.5, 0) - .10 * noise(p * vec(1, 1, .6), .42, 7) - .025 * noise(p, .10, 8); lip, phi = lips(p); line = mix(lip - .02, line, smooth(62, 88, phi - 12 * noise(p, .5, 12)))
        pale = (PALE * (1 + .10 * small)[:, None]); pale = mix(pale, SHADE, clamp(smooth(.1, .6, cloud + .5 * small) * .75)[:, None]); pale = mix(pale, NIGHT, (f * .72)[:, None]); body = mix(pale, col, smooth(-.023, .023, line)[:, None]); specks = smooth(.66, .77, noise(p, .18, 31)) * smooth(.75, .14, line) * smooth(2.75, 1.75, z) * (line > 0); body = mix(body, PALE * .8, (specks * .58)[:, None])
        # Fins: dark above with a white front, white below with dark clouds.
        t = np.where(x > 1.2, 1, 0) * (z > -4); below = n[:, 1] < -.1; lead = smooth(.28, .55, n[:, 2] + .4 * small); far = np.where(t > 0, (x - 1.3) / 3.4, x / 2.5); f_ = np.where(below[:, None], mix(PALE, NIGHT, smooth(.12, .22, small + .35 * cloud - .06)[:, None]), mix(col, PALE, clamp(lead * t + smooth(.86, .95, far + .1 * small) * .8)[:, None])); body = np.where(fin[:, None], f_, body)
        body = mix(body, L(0x152430), (smooth(.048, .018, np.abs(lip)) * smooth(77, 71, phi) * ~fin)[:, None]); scar = gouges(p, RAKES, .045); body = mix(body, PALE, (scar * .8)[:, None]); near = length(np.stack([x, y, z], 1) - vec(*EYE)); body = mix(body, NIGHT, (smooth(.50, .24, near) * .75)[:, None]); body = mix(body, SHADE, (smooth(.05, .0, np.abs(near - .42)) * smooth(-.05, -.2, y) * .5)[:, None])
        # Cold stars in drifting bands along the back.
        d, _, tone = cells(p, .25, 41); band = smooth(-.05, .30, np.sin(z * 1.15 + y * 1.6 + 1.2 * cloud) * .5 + .25 + .4 * cloud) * smooth(.20, .55, y) * ~fin; star = smooth(.12 + .14 * tone, .06 + .08 * tone, d) * band * (tone > .05); mist = band * .12; body = mix(body, STAR, clamp(star)[:, None]); body = mix(body, L(0x2a86a0), (mist * .5)[:, None]); glow = np.maximum(star * .85, mist)
        k = np.isin(m, [s.mat("skin"), s.mat("knob"), s.mat("fin"), s.mat("lid")]); c[k] = body[k]; a[k] = np.maximum(.05, glow)[k]; k = m == s.mat("knob"); c[k] = mix(c[k], SHADE, .38)
        k = m == s.mat("lid"); c[k] = mix(BLUE, NIGHT, .55) * (1 + .3 * small[k])[:, None]; a[k] = .05
        k = m == s.mat("lime"); c[k] = LIME * (.80 + .5 * small[k] + .15 * np.sin(fine[k] * 20))[:, None]; a[k] = .06; k = m == s.mat("hole"); c[k] = L(0x20262c); a[k] = 0; k = m == s.mat("dark"); c[k] = L(0x05080c); a[k] = 0
        j = m == s.mat("eye")
        if j.any(): c[j] = eye_paint(b, p[j], L(0xb8b0a2), L(0x6a4426), size=.86, pupil=.44); a[j] = .35
        return c, a
    return paint

MAKE = {"hump": (hump, whale_skin, whale_paint)}
if __name__ == "__main__":
    make, skin, paint = MAKE[sys.argv[2]]; b = make(); b.s.skin = skin(b.s); pack(b, sys.argv[1], paint(b), int(sys.argv[3]) if len(sys.argv) > 3 else 1536, 74, shade=.35, plain=("eye",))
