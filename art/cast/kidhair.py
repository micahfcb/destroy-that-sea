"""Heads of hair for the swimmer, each with the loops of its light net and the way it swings.

A style puts its strokes into the sculpt and returns its loops: (name, line, rings, sides, size, up, caps). All places are
in the measure of the head before it is made large, see BIG. The name says how the hair swings, see `swing`.
"""
from sculpt import *

BIG = ((0, 0.565, 0.0), 1.13)   # a child's head is large
SKULL = vec(0, 0.752, -0.018)
TIP = [0, .12, .24, .36, .48, .60, .71, .81, .90, .96, 1]

def cap(s, line=(0.782, 0.055), nape=0.560, grow=1.0, mat="hair"):
    """The hair on the skull with a free face. line: height and depth of the hairline at the brow."""
    with s.group():
        s.add(ball(SKULL + vec(0, 0.010, -0.014), (0.155 * grow, 0.146 * grow, 0.160 * grow)), mat)
        edges = ((0, line[0], line[1]), (0, 0.62, -0.70)), ((0, nape, 0), (0, 1, 0.42)); s.combed["cap"] = edges
        s.cut(plane(*edges[0]), None, 0.02); s.cut(plane(*edges[1]), None, 0.03)
CAP = ("cap", [(0, .565, -.05), (0, .93, -.03)], 13, 22, (.186, .204), (0, 0, -1), (False, True))

def lock(s, pts, wide, belly=0.45, k=0.022, flat=0.60, name="lock", rings=TIP, sides=8, mat="hair", tip=0.0025, face=None, fine=40):
    """One large lock. belly: the share of its length where it is widest. flat: its thickness toward `face`, which may
    never point along the line. Without a face that is the way out of the head."""
    r = lambda t: wide * np.where(t < belly, 0.45 + 0.55 * np.sin(np.minimum(t / belly, 1) * np.pi / 2), np.maximum(1 - np.maximum((t - belly) / (1 - belly), 0) ** 1.9, 0) ** 0.75) + tip
    face = vec(*pts[len(pts) // 2]) - SKULL if face is None else vec(*face); s.add(tube(pts, r, fine, flat, face), mat, k)
    return name, pts, rings, sides, (wide * 1.5, wide * 1.5 * max(flat, .63)), face, (False, True)

def both(pts): return pts, [(-x, y, z) for x, y, z in pts]

def tie(s, at, axis, r, thick):
    """A soft band around a tail. It is a loop, so its net runs around it."""
    at, n = vec(*at), norm(vec(*axis)); s.add(ring(at, n, r, thick), "tie", 0.003); x = norm(np.cross(n, vec(0.3, 1, 0.2))); y = np.cross(n, x)
    return "tie", [at + (x * np.cos(a) + y * np.sin(a)) * r for a in np.linspace(0, 2 * np.pi, 21)], 15, 7, (thick * 1.8, thick * 1.8), n, (False, False)


# ---------------------------------------------------------------- styles
def tousled(s):
    """Swept back by the water: one mass from the brow over the crown, that ends in a few pointed waves."""
    cap(s); return [CAP] + [lock(s, *a) for a in [
        ([(0.00, 0.885, -0.05), (-0.015, 0.835, -0.175), (-0.030, 0.700, -0.210), (-0.012, 0.570, -0.180), (0.028, 0.455, -0.195)], 0.100),
        ([(0.04, 0.885, -0.03), (0.105, 0.810, -0.135), (0.125, 0.690, -0.165), (0.108, 0.575, -0.145), (0.142, 0.475, -0.165)], 0.086),
        ([(-0.04, 0.885, -0.04), (-0.110, 0.810, -0.130), (-0.130, 0.700, -0.155), (-0.112, 0.590, -0.140), (-0.158, 0.500, -0.165)], 0.084),
        ([(0.06, 0.880, 0.02), (0.140, 0.805, -0.020), (0.158, 0.705, -0.045), (0.150, 0.620, -0.070), (0.185, 0.560, -0.110)], 0.062),
        ([(-0.06, 0.880, 0.01), (-0.142, 0.805, -0.020), (-0.160, 0.710, -0.045), (-0.155, 0.640, -0.070), (-0.195, 0.590, -0.115)], 0.060),
        ([(-0.05, 0.880, -0.02), (-0.030, 0.915, 0.075), (0.050, 0.875, 0.140), (0.125, 0.800, 0.128), (0.185, 0.745, 0.085)], 0.070),
        ([(-0.02, 0.885, -0.01), (-0.080, 0.890, 0.070), (-0.130, 0.820, 0.105), (-0.165, 0.745, 0.070), (-0.190, 0.690, 0.030)], 0.058),
        ([(0.01, 0.870, -0.08), (0.020, 0.935, -0.125), (0.050, 0.945, -0.195), (0.090, 0.915, -0.265)], 0.052, 0.40)]]

def ponytail(s):
    """Combed back over the ears into one high tail, with two loose strands at the brow."""
    cap(s, nape=0.585); o = [CAP]; knot = (0, 0.822, -0.215)
    for pts, w in [([(0.030, 0.868, 0.092), (0.060, 0.905, 0.010), (0.055, 0.895, -0.110), (0.012, 0.835, -0.200)], 0.062), ([(0.108, 0.828, 0.078), (0.148, 0.812, -0.005), (0.115, 0.812, -0.120), (0.018, 0.822, -0.200)], 0.056),
                   ([(0.138, 0.745, 0.020), (0.150, 0.715, -0.050), (0.105, 0.745, -0.150), (0.012, 0.805, -0.202)], 0.052), ([(0.080, 0.625, -0.100), (0.070, 0.680, -0.160), (0.045, 0.750, -0.190), (0.004, 0.800, -0.205)], 0.050)]:
        for q in both(pts): o.append(lock(s, q, w, k=0.016, rings=[0, .2, .4, .6, .8, 1], tip=.012))
    o.append(lock(s, [(-0.020, 0.880, 0.070), (-0.085, 0.872, 0.128), (-0.148, 0.795, 0.112), (-0.172, 0.715, 0.062), (-0.166, 0.640, 0.040)], 0.034))
    o.append(lock(s, [(0.000, 0.882, 0.072), (0.060, 0.880, 0.126), (0.125, 0.815, 0.122), (0.166, 0.745, 0.075)], 0.030))
    o.append(tie(s, knot, (0, 0.30, -1), 0.036, 0.016))
    for pts, w in [([(0, 0.822, -0.215), (0, 0.815, -0.315), (-0.005, 0.690, -0.375), (0.005, 0.520, -0.360), (0.050, 0.350, -0.290)], 0.056), ([(0.010, 0.822, -0.215), (0.045, 0.790, -0.320), (0.066, 0.660, -0.365), (0.072, 0.520, -0.345), (0.118, 0.410, -0.300)], 0.038),
                   ([(-0.010, 0.822, -0.215), (-0.045, 0.795, -0.315), (-0.064, 0.670, -0.360), (-0.060, 0.500, -0.350), (-0.040, 0.370, -0.325)], 0.038)]: o.append(lock(s, pts, w, 0.42, flat=1.5, name="tail", face=(1, 0, 0)))
    return o

def puffs(s):
    """Tight curls, parted in the middle and tied into two round puffs."""
    cap(s, nape=0.590, grow=0.985); o = [(*CAP[:2], 15, 26, *CAP[4:])]
    s.cut(tube([(0, 0.90, 0.10), (0, 0.925, 0.00), (0, 0.90, -0.11), (0, 0.80, -0.19)], 0.010, 14), None, 0.012)
    for side in (1, -1):
        S = lambda x, y, z: (x * side, y, z); m = vec(*S(0.172, 0.925, -0.062)); s.add(ball(m, 0.086), "coil", 0.012); n = 70
        for i in range(n):
            h = 1 - (i + 0.5) / n * 2; r = (1 - h * h) ** 0.5; a = i * 2.39996; s.add(ball(m + vec(r * np.cos(a) * side, h, r * np.sin(a)) * (0.080 + 0.005 * np.sin(i * 2.3)), 0.0185 + 0.0045 * np.sin(i * 1.7)), "coil", 0.010)
        o.append(tie(s, S(0.112, 0.862, -0.046), S(0.70, 0.72, -0.05), 0.040, 0.015))
        o.append(("puff", [S(0.118, 0.868, -0.048), S(0.172, 0.925, -0.062), S(0.250, 1.006, -0.082)], [0, .12, .24, .36, .48, .6, .72, .84, .93, 1], 20, (.135, .135), (0, 0, 1), (False, True)))
    return o

def braids(s):
    """Parted in the middle, over the ears, into two thick braids that lie on the shoulders."""
    cap(s, nape=0.575); o = [CAP]
    for pts, w in [([(0.012, 0.882, 0.082), (0.078, 0.868, 0.092), (0.136, 0.796, 0.066), (0.158, 0.700, 0.004), (0.156, 0.640, -0.045)], 0.040), ([(0.012, 0.895, 0.000), (0.090, 0.876, 0.010), (0.144, 0.790, -0.030), (0.158, 0.690, -0.055), (0.156, 0.635, -0.060)], 0.050),
                   ([(0.010, 0.880, -0.090), (0.080, 0.840, -0.130), (0.135, 0.745, -0.130), (0.154, 0.665, -0.090), (0.156, 0.625, -0.066)], 0.054), ([(0.006, 0.780, -0.185), (0.050, 0.720, -0.180), (0.110, 0.660, -0.135), (0.156, 0.625, -0.075)], 0.054)]:
        for q in both(pts): o.append(lock(s, q, w, k=0.014, rings=[0, .16, .32, .48, .64, .82, 1], tip=.020))
    way = curve([(0.160, 0.640, -0.062), (0.180, 0.565, -0.030), (0.172, 0.490, 0.050), (0.158, 0.405, 0.092), (0.156, 0.320, 0.098)], 25)
    for side in (1, -1):
        S = lambda q: (q[0] * side, q[1], q[2])
        for i in range(11):  # strands that lie over each other, left and right in turn
            at, lean = way[int(0.5 + i * 2.05)], 1 if i % 2 else -1; w = 0.0345 - 0.0008 * i; down = norm(way[min(int(2.5 + i * 2.05), 24)] - at)
            x = norm(np.cross(down, vec(0, 0, 1))); s.add(ball(S(at + x * lean * w * 0.40), (w * 0.72, w * 1.22, w * 0.84), axes(y=(vec(*S(x)) * lean * -0.85 + vec(*S(down))), z=(0, 0.1, 1))), "hair", 0.003)
        o.append(("braid", [S(q) for q in way[::3]], 27, 9, (.062, .058), (0, 0, 1), (False, False)))
        end = way[-3]; o.append(tie(s, S(end + vec(0, -0.004, 0.001)), S(way[-1] - way[-5]), 0.018, 0.0115))
        o.append(lock(s, [S(end), S(end + vec(0.006, -0.040, 0.012)), S(end + vec(0.012, -0.085, 0.012)), S(end + vec(0.004, -0.125, -0.004))], 0.034, 0.40, name="braid", k=0.004, rings=[0, .25, .5, .72, .9, 1]))
    return o

def bob(s):
    """A smooth round bell to the chin with a straight fringe."""
    with s.group():
        s.add(ball(SKULL + vec(0, 0.008, -0.010), (0.174, 0.162, 0.180)), "hair"); s.add(ball((0, 0.655, -0.022), (0.186, 0.105, 0.172)), "hair", 0.05)
        s.cut(plane((0, 0.578, 0), (0, 1, 0.16)), None, 0.020)
        s.cut(ball((0, 0.655, 0.190), (0.118, 0.118, 0.215)), None, 0.012)
    o = [("cap", [(0, .575, -.062), (0, .66, -.060), (0, .80, -.045), (0, .935, -.012)], [0, .02, .07, .13, .19, .25, .31, .37, .43, .49, .55, .61, .67, .73, .79, .85, .91, .96, 1], 38, (.24, .24), (0, 0, 1), (True, True))]
    for x in (-0.085, -0.030, 0.028, 0.082): o.append(lock(s, [(x * 0.35, 0.895, 0.050), (x * 0.80, 0.876, 0.112), (x * 1.12, 0.826, 0.146 - x * x * 3), (x * 1.24, 0.770, 0.150 - x * x * 3.4)], 0.034, 0.62, k=0.012, tip=.010, rings=[0, .25, .5, .7, .86, .96, 1]))
    for q in both([(0.120, 0.850, 0.080), (0.156, 0.775, 0.066), (0.162, 0.675, 0.062), (0.148, 0.595, 0.076), (0.124, 0.566, 0.096)]): o.append(lock(s, q, 0.032, 0.5, k=0.014))
    return o

def curls(s):
    """Wild and tall: commas of hair that stand up at the brow and roll down behind."""
    cap(s, nape=0.590); o = [CAP]; c = SKULL
    def comma(yaw, high, r, w, turn, lift=0.0):
        """A curl that stands on the skull and rolls to one side. yaw 0 is the front, high 1 the crown."""
        up_ = high * np.pi / 2; n = vec(np.sin(yaw) * np.cos(up_), np.sin(up_), np.cos(yaw) * np.cos(up_)); root = c + n * vec(0.146, 0.138, 0.152); x = norm(np.cross(n, vec(np.cos(turn), 0.2, np.sin(turn)))); n = norm(n + vec(0, lift, 0))
        pts = [root + n * (r * (0.95 - 1.0 * np.cos(a) * (1 - 0.20 * i / 5))) + x * (r * np.sin(a) * (1 - 0.20 * i / 5)) for i, a in enumerate(np.linspace(-0.2, 4.4, 6))]
        o.append(lock(s, [tuple(p) for p in pts], w, 0.42, k=0.010, flat=1.0, fine=90, rings=[0, .14, .28, .42, .56, .70, .84, .95, 1], sides=8, face=np.cross(n, x)))
    for a in [(-0.62, .60, .042, .034, 0.4, .5), (-0.22, .68, .048, .037, 0.2, .5), (0.20, .66, .050, .037, 2.9, .5), (0.60, .60, .042, .034, 3.3, .5)]: comma(*a)
    n = 37
    for i in range(n):  # the rest spread evenly over the hair, each rolled another way
        h = 1 - (i + 0.5) / n * 1.42; yaw = np.mod(i * 2.39996 + np.pi, 2 * np.pi) - np.pi
        if h > 0.97 or np.cos(yaw) > (0.10 if h < 0.80 else 0.45): continue
        comma(yaw, np.arcsin(h) * 2 / np.pi, 0.039 + 0.007 * np.sin(i * 1.9), 0.035 + 0.004 * np.sin(i * 2.7), i * 1.3, 0.25 * h)
    return o

def tuft(s):
    """A few locks over the brow. The rest is under a hood."""
    return [lock(s, *a) for a in [([(-0.030, 0.892, 0.030), (0.010, 0.898, 0.090), (0.060, 0.850, 0.128), (0.092, 0.795, 0.122)], 0.040), ([(0.000, 0.892, 0.030), (-0.030, 0.892, 0.095), (-0.072, 0.842, 0.122), (-0.100, 0.800, 0.105)], 0.034), ([(0.000, 0.895, 0.040), (0.000, 0.888, 0.105), (0.012, 0.842, 0.138), (0.034, 0.800, 0.146)], 0.032)]]

STYLES = {"tuft": tuft, "tousled": tousled, "ponytail": ponytail, "puffs": puffs, "braids": braids, "bob": bob, "curls": curls}


# ---------------------------------------------------------------- strands and swing
COMBED = {"ponytail": (0, 0.34, -0.94), "puffs": (0.72, 0.68, -0.10), "braids": (0.93, -0.25, -0.26), "bob": (0, 0.97, -0.24)}   # where the strands come together, seen from the middle of the head
def _around(p, style):
    q = (p - vec(*BIG[0])) / BIG[1] + vec(*BIG[0]) - SKULL; to = COMBED.get(style, (0, 0.74, -0.67)); axis = norm(vec(*to))
    if to[0]: q = np.stack([np.abs(q[:, 0]), q[:, 1], q[:, 2]], 1)
    x = norm(np.cross(axis, vec(0, 0.3, 1))); y = np.cross(axis, x); return np.arctan2(q @ x, q @ y), q @ axis

def _along(line):
    """Two directions across a line that never turn over, also where the line curls."""
    way = norm(np.gradient(line, axis=0)); x = norm(np.cross(way[0], vec(0.31, 0.83, 0.46))); o = []
    for t in way: x = norm(x - t * (x @ t)); o.append(np.concatenate([x, np.cross(t, x)]))
    return np.array(o, F)

def strands(s, p, style, share=None, stroke=None):
    """Fine strands, -1 to 1. In a lock they run along it, on the skull along the comb."""
    if share is None: _, _, share, stroke = s.field(p, True)
    a, far = _around(p, style); r = np.full(len(p), 0.155, F)
    for i in np.unique(stroke):
        row = s.rows[i]
        if row["kind"] != 2: continue
        if i not in s.combed: line = np.concatenate(s.pool)[row["off"]:row["off"] + row["n"] * 4].reshape(-1, 4); s.combed[i] = line, _along(line[:, :3])
        line, sides = s.combed[i]; k = stroke == i; t = clamp(share[k]) * (len(line) - 1); at = np.minimum(t.astype(int), len(line) - 2); f = (t - at)[:, None]
        q = p[k] - mix(line[at, :3], line[at + 1, :3], f); x = mix(sides[at], sides[at + 1], f); a[k] = np.arctan2(dot(q, x[:, :3]), dot(q, x[:, 3:])); far[k] = share[k] * 0.3 + i * 1.7; r[k] = line[:, 3].max()
    many = np.round(r * 230); turn = np.stack([np.cos(a) * r, np.sin(a) * r, far * 0.16], 1).astype(F)
    return 0.55 * np.sin(noise(turn, 0.05, 3) * 5 + a * many) + 0.45 * noise(turn * vec(1, 1, 0.35), 0.0075, 5)

def coils(p):
    """Tight small curls, -1 to 1."""
    a, b, _ = cells(p + 0.004 * np.stack([noise(p, .012, i) for i in (1, 2, 3)], 1), 0.0125, 7); return clamp((b - a) / 0.45) * 1.6 - 0.8 + 0.2 * np.sin(a * 2600)

def swing(style, name, p, share):
    """How much of a place the two hair bones carry. A lock stays on the head at its root and swings at its end.
    The joints of the bones are in src/scene/creatures/swimmer/hair.ts."""
    left = (p[:, 0] > 0).astype(F)
    if name == "tail" or style == "ponytail" and name == "tie": low = smooth(0.70, 0.48, p[:, 1]) * (name == "tail"); return 1 - low, low
    if name in ("puff", "braid", "tie"): k = smooth(0.66, 0.60, p[:, 1]) if style == "braids" else 1.0; return k * left, k * (1 - left)
    k = (p[:, 2] < 0.06) * smooth(0.30, 1.0, share) * 0.5; side = smooth(-0.20, 0.20, p[:, 0]); return k * side, k * (1 - side)
