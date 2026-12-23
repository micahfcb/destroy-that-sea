"""Makes public/models/flippers0-3.glb and bubbles0-3.glb, the bought things. Use: python gear.py <output folder>"""
import sys
from sculpt import *
from studio import lin
from wrap import Loft, wrap
import bake
from kid import BONES

INK, SHELL, AMBER, TEAL, GOLD, STEEL = map(lin, (0x0e1626, 0xf1ede2, 0xf08a24, 0x1d9fb0, 0xd9a13a, 0x93a4b4))
LIT = lin(0x6ff2ea)
# Material: color, light of its own.
FINS = [lin(c) for c in (0xffa91a, 0x8fcf2e, 0x23b7d8, 0xe0509a)]
PAINT = {**{f"boot{i}": (c * .85, .10) for i, c in enumerate(FINS)}, **{f"sole{i}": (c * .42, 0) for i, c in enumerate(FINS)}, **{f"blade{i}": (c, .14) for i, c in enumerate(FINS)}, **{f"rail{i}": (mix(c, vec(1, 1, 1), .35 * (i > 1)), (0, 0, .7, .9)[i]) for i, c in enumerate(FINS)}, "vein": (lin(0xffd0ea), .9), "strap": (AMBER, 0),
         "shell": (SHELL, 0), "band": (INK, 0), "gold": (GOLD, 0), "steel": (STEEL, 0), "glass": (lin(0x8fe9f2), .45), "lamp": (LIT, 1.0), "hose": (TEAL, 0), "foam": (lin(0xffffff), .8)}
LONG, WIDE = (.25, .34, .42, .50), (.078, .094, .108, .124)

def flipper(level, X=.1):
    """A closed boot with a strap, and a blade between two rails. Higher steps: longer, then split, then with veins of light."""
    s, out, L, W = Sculpt(), [], LONG[level], WIDE[level]
    s.add(limb((X, -.655, -.004), (X, -.79, .010), .053, .050), f"boot{level}"); s.add(ball((X, -.815, .010), (.058, .062, .036)), f"boot{level}", .03); s.add(limb((X, -.70, -.030), (X, -.735, -.028), .034, .030), f"boot{level}", .03)
    s.add(ring((X, -.648, -.003), (0, 1, -.06), .049, .0085), f"sole{level}", .003); s.add(ring((X, -.735, -.004), (0, 1, -.55), .055, .0100, 1.0), f"sole{level}", .002); s.add(ball((X + .056, -.722, .012), (.009, .015, .013)), "gold", .002)
    a = len(s.rows); out.append(Loft("boot", s.only(0, a), [(X, -.648, -.004), (X, -.76, .003), (X, -.868, .012)], [0, .08, .16, .28, .37, .46, .56, .72, .86, .95, 1], 16, (.09, .09), (0, 0, 1), (True, True), hollow=False, zoom=1.0))
    halves = (0,) if level < 2 else (-1, 1)
    for h in halves:
        b = len(s.rows); lean = h * W * .42; line = lambda t, off=0.0: (X + lean * (.35 + t * .85) + off, -.80 - (L + .02) * t, .012 - .006 * t); w = W * (1.0 if not h else .62)
        shape = lambda t: w * (.50 + .50 * np.sin(np.minimum(t * 1.35, 1) * np.pi / 2)) * np.sqrt(np.maximum(1 - np.maximum((t - .80) / .20, 0) ** 2.4, 0.0009))
        s.add(tube([line(t) for t in np.linspace(0, 1, 8)], lambda t: shape(t), 24, .085, (0, 0, 1)), f"blade{level}", .004)
        for e in (-1, 1): s.add(tube([line(t, e * float(shape(np.array(t))) * .93) for t in np.linspace(0, .93, 9)], lambda t: .0100 - .0055 * t, 18), f"rail{level}", .003)
        ribs = (0,) if h else (-.33, .33)
        for r in ribs: s.add(tube([line(t, r * float(shape(np.array(t)))) for t in np.linspace(.0, .72, 6)], lambda t: .0072 - .0050 * t, 12), "vein" if level == 3 else f"rail{level}", .004)
        out.append(Loft("blade", s.only(b, len(s.rows)), [line(0), line(.5), line(1.0)], [0, .12, .25, .38, .50, .62, .74, .84, .91, .96, .99, 1], 12, (w * 1.25, .03), (0, 0, 1), (False, True), reach=.008))
    if level == 3:
        b = len(s.rows); s.add(limb((X, -.70, -.070), (X, -.775, -.066), .017, .024), "shell"); s.cut(ball((X, -.80, -.066), (.018, .022, .018)), "lamp", .002); s.add(ring((X, -.735, -.068), (0, 1, 0), .0225, .005), "gold", .001)
        out.append(Loft("jet", s.only(b, len(s.rows)), [(X, -.690, -.070), (X, -.786, -.066)], [0, .15, .45, .55, .65, .85, 1], 12, (.05, .05), (0, 0, -1), (True, True), hollow=False))
    return s, out

def bubbles(level):
    """A wand ring, then a wrist blaster, then one tank and two tanks on the back."""
    s, out, W, Y = Sculpt(), [], -.645, .42
    def part(name, make, *loft, **more): a = len(s.rows); make(); out.append(Loft(name, s.only(a, len(s.rows)), *loft, **more))
    def hoop(name, at, axis, r, thick, mat, sides=24):
        a = vec(*axis); u = norm(np.cross(a, (0, 0, 1) if abs(a[2]) < .9 else (0, 1, 0))); v = np.cross(a, u); at = vec(*at); line = [at + r * (np.cos(q) * u + np.sin(q) * v) for q in np.linspace(0, 2 * np.pi, 25)]
        part(name, lambda: s.add(ring(at, axis, r, thick), mat), line, sides + 1, 7, (thick * 2, thick * 2), axis, reach=.004)
    if level == 0:
        hoop("wand", (W - .150, Y - .01, .085), (0, .25, 1), .052, .0085, "gold"); part("stick", lambda: s.add(limb((W - .03, Y - .025, .045), (W - .105, Y - .018, .078), .0085, .0075), "strap"), [(W - .03, Y - .025, .045), (W - .105, Y - .018, .078)], 5, 8, (.02, .02), (0, 1, 0), (True, True), reach=.004)
        return s, out
    k = 1 + (level - 1) * .16; y = Y + .060 * k
    for x in (.050, .125): part("band", lambda x=x: s.add(ring((W + x, Y, 0), (1, 0, 0), .044, .0125, 1.0), "band"), [(W + x - .018, Y, 0), (W + x + .018, Y, 0)], [0, .2, .5, .8, 1], 14, (.09, .09), (0, 1, 0), hollow=True)
    def gun():
        s.add(limb((W + .150, y, 0), (W + .055, y, 0), .024 * k, .034 * k), "shell"); s.add(limb((W + .055, y, 0), (W - .035, y, 0), .034 * k, .028 * k), "shell", .004)
        s.add(ring((W + .055, y, 0), (1, 0, 0), .0335 * k, .0060), "gold", .001); s.add(limb((W + .035, y, 0), (W - .012, y, 0), .0375 * k, .0355 * k), "glass", .001); s.add(limb((W - .040, y, 0), (W - .072, y, 0), .027 * k, .041 * k), "hose", .006); s.cut(ball((W - .118 , y, 0), (.05, .036 * k, .036 * k)), "lamp", .002); s.add(ball((W + .100, y + .030 * k, 0), (.018, .010, .013)), "lamp", .002)
    part("gun", gun, [(W + .178, y, 0), (W - .060, y, 0)], [0, .05, .15, .30, .44, .51, .57, .62, .70, .79, .86, .93, 1], 16, (.07, .07), (0, 1, 0), (True, True))
    for x in ((), (), (0,), (-.056, .056))[level]:
        r, z = (.060 if level == 2 else .050), -.168
        def tank(): s.add(limb((x, .15, z), (x, .335, z), r, r), "glass"); s.add(limb((x, .345, z), (x, .365, z), r * 1.04, r * .86), "shell", .003); s.add(limb((x, .125, z), (x, .140, z), r * .92, r * 1.04), "shell", .003); s.add(ring((x, .318, z), (0, 1, 0), r, .0062), "gold", .001); s.add(ring((x, .172, z), (0, 1, 0), r, .0062), "gold", .001); s.add(limb((x, .40, z), (x, .435, z), .014, .017), "steel", .004)
        part("tank", tank, [(x, .058, z), (x, .455, z)], [0, .04, .10, .18, .27, .31, .5, .63, .68, .73, .80, .87, .90, .97, 1], 16, (.10, .10), (0, 0, -1), (True, True))
        for dx, dy, b in ((.020, .06, .011), (-.018, .105, .014), (.008, .135, .008)): part("drop", lambda: s.add(ball((x + dx, .15 + dy, z - r * .93), b), "foam"), [(x + dx, .15 + dy - b * .6, z - r * .93), (x + dx, .15 + dy + b * .6, z - r * .93)], 4, 8, (.03, .03), (0, 0, -1), (True, True), reach=.003, zoom=.8)
    if level > 1:
        part("plate", lambda: s.add(box((0, .27, -.118), (.070, .030, .020), .012), "band"), [(-.072, .27, -.118), (.072, .27, -.118)], [0, .1, .5, .9, 1], 12, (.05, .06), (0, 0, -1), (True, True))
        hose = [(-.04, .43, -.170), (-.085, .485, -.135), (-.135, .475, -.045), (-.155, .455, .02)]; part("hose", lambda: s.add(tube(hose, .0115, 20), "hose"), hose, 10, 8, (.03, .03), (0, 1, 0), (True, True), reach=.004)
    return s, out

def paint(s, p, n, m, share, o):
    c, a = np.ones((len(p), 3), F), np.zeros(len(p), F)
    for name, (color, light) in PAINT.items():
        k = m == s.mat(name)
        if k.any(): c[k] = color * (1 + .10 * noise(p[k], .02, 3) + .05 * noise(p[k], .004, 5))[:, None]; a[k] = light
    return c, a

def finish(folder, kind, i):
    """One file for each step, so that only what is worn is loaded."""
    s, lofts = (flipper if kind == "flippers" else bubbles)(i); size, B = 256 if kind == "flippers" or i < 2 else 512, BONES.index
    w = wrap(lofts, s, size); c, r = bake.maps(w, s, paint, size, shade=.03); bone, weight = np.zeros((len(w.p), 4), I), np.zeros((len(w.p), 4), F); both = [(w.p, w.n, bone, w.tri)]
    if kind == "flippers":
        t = smooth(-.80, -.80 - LONG[i] * .8, w.p[:, 1]); bone[:] = (B("footL"), B("tipL"), 0, 0); weight[:, 0], weight[:, 1] = 1 - t, t
        m = vec(-1, 1, 1); q = bone.copy(); q[:, 0], q[:, 1] = B("footR"), B("tipR"); both.append((w.p * m, w.n * m, q, w.tri[:, ::-1]))
    else: bone[:, 0] = np.where(np.abs(w.p[:, 0]) > .4, B("handR") if i == 0 else B("foreR"), B("chest")); weight[:, 0] = 1
    k = len(w.p); n = len(both); join = lambda j: np.concatenate([b[j] for b in both])
    net = dict(name=f"{kind}{i}", p=join(0), n=join(1), uv=np.tile(w.uv, (n, 1)), bone=join(2), weight=np.tile(weight, (n, 1)), tri=np.concatenate([b[3] + j * k for j, b in enumerate(both)]), images=(bake.picture(c, 84), bake.picture(bake.half(r), 84, False)))
    print(f"  {kind}{i} kB", bake.glb(f"{folder}/{kind}{i}.glb", [net]) // 1024)

if __name__ == "__main__":
    for kind in ("flippers", "bubbles"):
        for i in range(4): finish(sys.argv[1], kind, i)
