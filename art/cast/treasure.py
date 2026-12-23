"""Everything worth swimming for: coin, chest, heart, pearl. Use: python treasure.py <output folder>"""
from beast import *

def gold(p, n, worn=1.0, seed=1):
    """Gold without a room to mirror: the ramp of its reflections is painted by direction, dark in the hollows."""
    t = clamp(.50 + .42 * n[:, 1] + .16 * n[:, 2] + .14 * noise(n + p * 1.5, .5, seed) + .05 * noise(p, .012, seed + 1)); stops = [(0, 0x4a1f08), (.28, 0x9c5512), (.48, 0xdb921f), (.62, 0xb8741a), (.80, 0xf0b43c), (1, 0xffdf8c)]; c = np.zeros((len(p), 3), F)
    for (a, ca), (b, cb) in zip(stops, stops[1:]): k = (t >= a) & (t <= b); c[k] = mix(lin(ca), lin(cb), smooth(a, b, t[k])[:, None])
    return c * (1 - .18 * worn * smooth(.2, .7, fbm(p, .05, 3, seed + 5)))[:, None]

def drum(s, a, b, r, mat, k=0.0):
    """A round piece with flat ends."""
    a, b = vec(*a), vec(*b); way = norm(b - a)
    with s.group(k): s.add(tube([a, b], r, 2), mat); s.cut(plane(b, -way), None, .006); s.cut(plane(a, way), None, .006)

BACK = (1, 1, -1)
def coin():
    """A heavy piece: a milled edge, a thick rim, a line of beads, and a star with a ridge on each arm."""
    b = Beast("coin"); R = .42; face = lambda s: drum(s, (0, 0, -.052), (0, 0, .052), R, "gold"); axis = [(0, 0, 0), (0, 0, .046)]
    b.part("edge", face, axis, 2, 30, (R * 1.2, R * 1.2), (0, 1, 0), both=BACK, level=(0, 0, 1), reach=.02, zoom=.36)
    b.part("face", face, [(0, 0, .046), (0, 0, .1)], [0, .025, .19, .225, .62, 1], 30, (R * 1.2, R * 1.2), (0, 1, 0), both=BACK, level=(0, 0, 1), reach=.03, dome=.06)
    def star(p): a = np.abs(np.mod(np.arctan2(p[:, 0], p[:, 1]) / (2 * np.pi) * 5 + .5, 1) - .5) * 2 * np.pi / 5; r = np.hypot(p[:, 0], p[:, 1]); x, y = r * np.cos(a), r * np.sin(a); return (.262 - x) * .5878 / 1.35 - y * .95, y  # inside > 0, and how far from the ridge
    def height(p):
        r = np.hypot(p[:, 0], p[:, 1]); way, side = star(p); a = np.arctan2(p[:, 0], p[:, 1]); bead = np.hypot((np.mod(a / (2 * np.pi) * 36, 1) - .5) * .053, r - .304)
        return np.where(np.abs(p[:, 2]) > .034, .034 * smooth(.338, .352, r) + .034 * smooth(-.004, .055, way) + .012 * smooth(.020, .006, bead), .016 + .006 * np.sin(a * 60)).astype(F) - .016
    def paint(s, p, n, m, share, o):
        r = np.hypot(p[:, 0], p[:, 1]); way, side = star(p); c = gold(p, n, .5); face = np.abs(p[:, 2]) > .030; field = face & (way < 0) & (r < .342) & (np.abs(r - .304) > .016)
        c = np.where(field[:, None], c * vec(.50, .38, .30), c); c = np.where((face & (np.abs(way) < .007))[:, None], c * .4, c); c = np.where((face & (way > 0))[:, None], c * (1.12 + .25 * smooth(.012, .002, side))[:, None], c); return c, np.where(field, .45, .95).astype(F)
    b.s.skin = lambda p, m: height(p)
    for l in b.l: l.s.skin = b.s.skin
    return b, paint

def heart():
    """A ruby, cut round, with light inside."""
    b = Beast("heart")
    def make(s): s.add(ball((.205, .145, 0), (.245, .235, .195), turned(0, 0, -.5)), "ruby", .03, both=True); s.add(limb((.185, .10, 0), (.006, -.375, 0), .245, .030), "ruby", .07, both=True); s.cut(limb((0, .44, 0), (0, .27, 0), .05, .012), None, .05)
    b.part("heart", make, [(0, -.03, 0), (0, -.03, .3)], [0, .025, .08, .17, .30, .48, .72, 1], 36, (.7, .7), (0, 1, 0), both=BACK, level=(0, 0, 1), reach=.02, dome=.3, rig=rig(light=.40))
    def paint(s, p, n, m, share, o):
        c = mix(lin(0xd81838), lin(0x5a0826), smooth(.22, -.42, p[:, 1])[:, None]); c = mix(c, lin(0xff5a50), (smooth(.36, .02, length((p - vec(0, -.05, 0)) * vec(1, 1, .3))) * .5)[:, None]); shine = lambda x, y, w, h: smooth(1.15, .85, np.hypot((p[:, 0] - x + (p[:, 1] - y) * .5) / w, (p[:, 1] - y) / h))
        return mix(c, lin(0xffd0c4), np.maximum(shine(-.25, .24, .050, .085), .7 * shine(-.315, .105, .020, .030))[:, None]), np.ones(len(p), F)
    return b, paint

def pearl():
    b = Beast("pearl"); b.part("pearl", lambda s: s.add(ball((0, 0, 0), .46), "pearl"), [(0, -.5, 0), (0, .5, 0)], [0, .1, .2, .32, .44, .56, .68, .8, .9, 1], 18, (.6, .6), (0, 0, 1), (True, True), rig=rig(light=.35))
    def paint(s, p, n, m, share, o): t = .5 + .5 * np.sin(n[:, 1] * 3.2 + n[:, 0] * 2.1 + 1.2 * noise(p, .5, 3)); return mix(mix(lin(0xe9ddd6), lin(0xc99ab8), smooth(.5, 1, t)[:, None]), lin(0x9fc4d6), smooth(.5, 0, t)[:, None]), np.ones(len(p), F)
    return b, paint

LID = rig(jaw=1); X, Z = .74, .50
plank = lambda q: np.where(q[:, 1] > .04, np.arctan2(q[:, 2], q[:, 1] - .03) / .42, q[:, 1] / .165 + .1)
grain = lambda q, k: np.sin(noise(np.stack([q[:, 0] * .35 + q[:, 2] * .35, q[:, 1] * 1.4 + k * 3.7, q[:, 2] * 1.4 - q[:, 0] * .2], 1).astype(F), .055, 7) * 9 + noise(q, .012, 2))
HEAP = lambda q: cells(q * vec(1, 1.7, 1), .125, 5)
def chest(great=False):
    """Old oak with iron bands and gold corners. The lid turns around its back edge. A heap of coins and three gems inside."""
    b = Beast("chest-big" if great else "chest")
    def box_(s):
        s.add(box((0, -.31, 0), (X, .33, Z), .02), "wood"); s.add(box((0, -.62, 0), (X + .03, .035, Z + .03), .014), "iron", .003)
        for x in (-.26, .26): s.add(box((x, -.31, 0), (.052, .33, Z + .026), .010), "iron", .003)
        for sx in (-1, 1):
            for sz in (-1, 1):
                s.add(box((sx * (X - .06), -.31, sz * (Z - .06)), (.105, .345, .105), .022), "gold", .003)
                for y in (-.50, -.31, -.12): s.add(ball((sx * (X - .045), y, sz * (Z + .045)), .024), "gold", .004); s.add(ball((sx * (X + .045), y, sz * (Z - .045)), .024), "gold", .004)
            for y in (-.48, -.31, -.14): s.add(ball((sx * .26, y, Z + .026), .020), "gold", .004)
        s.add(box((0, -.015, 0), (X + .045, .045, Z + .045), .016), "gold", .003); s.cut(box((0, .04, 0), (X - .07, .14, Z - .07), .02), "dark", .004)
    hx, hz = X + .047, Z + .047; back = [(0, -hz), (-.205, -hz), (-.315, -hz), (-.572, -hz), (-hx + .02, -hz)]; half_ = back + [(-hx, -hz + .02), (-hx, -.332), (-hx, 0)]; half_ += [(x, -z) for x, z in half_[-2::-1]]; around = np.array(half_ + [(-x, z) for x, z in half_[-2::-1]]) * 1.25
    b.part("box", box_, [(0, -.652, 0), (0, .028, 0)], [0, .03, .085, .5, .855, .875, .98, 1], 0, (1, 1), (0, 0, 1), (True, False), level=(0, 1, 0), reach=.05, hollow=True, hide=.1, spokes=around)
    b.part("heap", lambda s: (s.add(ball((0, -.24, 0), (.70, .32, .46)), "heap"), s.add(ball((.18, -.05, .02), (.30, .17, .24)), "heap", .12)), [(0, -.13, 0), (0, .16, 0)], [0, .10, .24, .42, .62, .82, 1], 24, (.75, .5), (0, 0, 1), level=(0, 1, 0), reach=.03, zoom=1.3, dome=.4, rig=rig(light=.30))
    for x, y, z, a, e in ((-.34, .05, .19, .5, .5), (.02, .10, .24, -.3, .75), (.33, .115, .12, .9, .3), (-.12, .11, -.06, .1, .2), (-.45, .0, -.05, -.8, .4), (.46, .02, -.10, .6, .1), (.14, .16, .02, 2.2, .6), (-.22, .055, .30, 1.4, .9)):
        axis = norm(vec(np.sin(a) * .5, 1.0 - e * .6, e)); at = vec(x, y, z)
        def one(s): drum(s, at - axis * .015, at + axis * .015, .105, "gold"); s.add(ring(at + axis * .014, axis, .088, .010), "gold", .003); s.add(ball(at + axis * .010, .04), "gold", .008)
        b.part("loose", one, [at - axis * .012, at + axis * .1], [0, .05, .22, 1], 16, (.16, .16), (0, 0, 1) if abs(axis[2]) < .8 else (0, 1, 0), level=axis, reach=.02, zoom=1.5, dome=.06, rig=rig(light=.15))
    for at, r, mat in (((-.10, .145, .16), .060, "ruby"), ((.27, .19, .20), .050, "jade"), ((-.36, .11, .03), .046, "sky")): b.part("gem", lambda s: s.add(ball(at, (r, r * .8, r)), mat), [vec(*at) - vec(0, r, 0), vec(*at) + vec(0, r, 0)], [0, .3, .62, .85, 1], 8, (r * 1.5, r * 1.5), (0, 0, 1), (True, True), reach=.006, rig=rig(light=.6))
    def lid(s):
        c = lambda x: (x, .03, 0); drum(s, c(-X), c(X), Z + .005, "wood")
        for x in (-.26, .26): drum(s, c(x - .052), c(x + .052), Z + .026, "iron")
        for x in (-1, 1): drum(s, c(x * (X + .012) if x < 0 else X - .16), c(x * (X - .16) if x < 0 else X + .012), Z + .045, "gold")
        for x in (-1, 1): s.cut(ball((x * (X + .012), .03, 0), (.022, Z - .06, Z - .06)), "wood", .004)
        s.cut(plane((0, .035, 0), (0, 1, 0)), "lining", .004); s.cut(box((0, .03, 0), (X - .08, .075, Z - .08), .02), "lining", .01)
        for x in (-X + .075, X - .075):
            for a in (.35, .95, 1.57, 2.2, 2.8): s.add(ball((x, .03 + np.sin(a) * (Z + .046), np.cos(a) * (Z + .046)), .024), "gold", .004)
    r = Z + .045; low = -.177; arch = [(0, low), (Z - .085, low), (Z - .06, low), (r - .012, low), (r, low + .012)] + [(np.cos(a) * r, -.18 + np.sin(a) * r) for a in np.linspace(.12, np.pi / 2, 8)]; arch += [(-x, y) for x, y in arch[-2::-1]]; arch = np.array(arch) * 1.2
    b.part("lid", lid, [(-X + .015, .21, 0), (X - .015, .21, 0)], [0, .054, .06, .110, .116, .290, .296, .357, .363, .637, .643, .704, .710, .884, .890, .94, .946, 1], 0, (1, 1), (0, 1, 0), level=(1, 0, 0), reach=.04, hide=9, rig=LID, spokes=arch)
    b.part("end", lid, [(X - .015, .21, 0), (X + .1, .21, 0)], [0, .02, .16, .20, 1], 0, (1, 1), (0, 1, 0), level=(1, 0, 0), reach=.03, hide=9, rig=LID, spokes=arch, both=True, dome=.06)
    def lock(s): s.add(box((0, .045, Z + .055), (.125, .145, .040), .030), "gold"); s.add(ring((0, .055, Z + .092), (0, 0, 1), .062, .014), "gold", .004); s.cut(ball((0, .068, Z + .11), (.024, .024, .05)), "dark", .003); s.cut(limb((0, .06, Z + .11), (0, .015, Z + .11), .010, .016), "dark", .003)
    b.part("lock", lock, [(0, .05, Z), (0, .05, Z + .09)], [0, .5, .85, .95, 1], 16, (.2, .23), (0, 1, 0), (False, True), reach=.03, zoom=1.6, rig=LID)
    if great:
        # A bright crest on the curved face stays visible when the small lock falls below the camera.
        at = (0, .285, .468)
        def crest(s):
            s.add(box(at, (.138, .138, .055), .036, turned(0, 0, np.pi / 4)), "gold")
            for side in (-1, 1):
                s.add(limb((.12 * side, .285, .467), (.40 * side, .292, .430), .061, .035), "gold", .027)
        b.part("crest", crest, [(0, .285, .454), (0, .285, .55)],
               [0, .1, .27, .5, .72, 1], 28, (.52, .25), (0, 1, 0), dome=.16, hide=9, rig=rig(jaw=1, light=.24))
        b.part("stone", lambda s: s.add(box((0, .285, .520), (.078, .078, .035), .018, turned(0, 0, np.pi / 4)), "sunstone"),
               [(0, .285, .520), (0, .285, .56)], [0, .3, .67, 1], 16, (.14, .14), (0, 1, 0), dome=.09, hide=9, rig=rig(jaw=1, light=.75))
    def skin(p, m):
        o = np.zeros(len(p), F); k = m == b.s.mat("wood"); q = p[k]; a = plank(q); gap = np.abs(a - np.round(a)); o[k] = -.016 * smooth(.42, .49, gap) + .0035 * grain(q, np.round(a)) + .003 * fbm(q, .08, 2, 3)
        if great: o[k] *= .45
        k = m == b.s.mat("heap"); d, _, t = HEAP(p[k]); o[k] = .022 * smooth(.62, .50, d) * (.6 + .5 * t) - .006 * smooth(.36, .30, d) * smooth(.2, .26, d); return o
    def paint(s, p, n, m, share, o):
        c, g = np.zeros((len(p), 3), F), np.full(len(p), .2, F); is_ = lambda x: m == s.mat(x); k = is_("wood"); q = p[k]; a = np.round(plank(q)); tone = np.sin(a * 12.9 + 4) * .5
        c[k] = mix(lin(0x552a15), lin(0xa05c2b), clamp(.40 + .28 * grain(q, a) + .5 * tone + .3 * fbm(q, .1, 3, 1))[:, None]); c[k] = mix(c[k], lin(0x3f6a5c), (smooth(.15, .5, fbm(q, .16, 3, 8)) * smooth(-.25, -.62, q[:, 1]) * .8)[:, None]); g[k] = .30
        k = is_("gold"); c[k] = gold(p[k], n[k], 1.2); g[k] = .9; k = is_("heap"); d, _, t = HEAP(p[k]); c[k] = gold(p[k], n[k]) * (.40 + .65 * smooth(.62, .5, d) * (.7 + .5 * t))[:, None]; g[k] = .8
        k = is_("iron"); c[k] = lin(0x3a4046) * (1 + .5 * fbm(p[k], .04, 3, 2))[:, None]; c[k] = mix(c[k], lin(0x7a3f1c), (smooth(.1, .5, fbm(p[k], .07, 3, 6)) * .6)[:, None]); g[k] = .6; k = is_("lining"); c[k] = lin(0x7e1a30) * (.8 + .4 * (.5 + .5 * np.sin(p[k][:, 0] * 40) * np.sin(p[k][:, 2] * 40)))[:, None]; k = is_("dark"); c[k] = lin(0x120806)
        for x, col in (("ruby", 0xd01836), ("jade", 0x1fae72), ("sky", 0x2f86e0)): k = is_(x); facet = np.sign(np.sin(np.arctan2(n[k][:, 0], n[k][:, 2]) * 4) * np.sin(n[k][:, 1] * 6)); c[k] = lin(col) * (.75 + .45 * facet)[:, None]; g[k] = 1
        if great:
            k = is_("wood"); q = p[k]; a = np.round(plank(q))
            c[k] = mix(lin(0x282c54), lin(0x55518e), clamp(.5 + .16 * grain(q, a) + .14 * np.sin(12.9 * a))[:, None])
            k = is_("iron"); c[k] = gold(p[k], n[k], 1.2) * .70; g[k] = .82
            k = is_("sunstone"); c[k] = mix(lin(0xda701a), lin(0xffea9d), smooth(.4, .98, n[k][:, 2])[:, None]); g[k] = 1
        return c, g
    b.s.skin = skin
    for l in b.l:
        if l.name in ("box", "lid", "heap"): l.s.skin = skin
    return b, paint

if __name__ == "__main__":
    if sys.argv[2:] == ["big"]:
        model, paint = chest(great=True)
        model.finish(sys.argv[1], paint, size=512, shade=.12, press=True)
    else:
        atlas(sys.argv[1], "treasure", [(*chest(), 0, 0, 512), (*coin(), 512, 0, 256), (*heart(), 768, 0, 256), (*pearl(), 512, 256, 128)], 1024, shade=.12)
