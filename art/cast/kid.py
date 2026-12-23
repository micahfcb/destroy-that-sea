"""The swimmer: one child body with exchangeable hair (kidhair.py), faces, colors (kidlooks.py) and clothes, standing with the arms straight out.

The joints are those of src/scene/creatures/swimmer/bones.ts, so the movement in the game fits.
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sculpt import *
from studio import lin
from wrap import Loft
from kidhair import BIG, SKULL, STYLES, coils, strands, swing
from kidlooks import BADGES, FACES, LOOKS
import kidsuits

WRIST, ARM_Y = 0.645, 0.42
EYE, EYE_R = (0.062, 0.690, 0.108), 0.049
SLEEVE = {0: 0.138, 1: 0.290, 2: 0.598}   # where the sleeve ends
LEG = {0: -0.130, 1: -0.225, 2: -0.618}   # and the leg of the shorts


def bare(s, g=1.0, skin="skin"):
    """Arms, legs, neck and trunk of a sturdy child. `g` is the build: 1 is the middle."""
    a = lambda f, k=0.03: s.add(f, skin, k, both=True)
    # The trunk and the hips are always under cloth, so they are only a hint that never comes through.
    s.add(ball((0, 0.33, -0.002), (0.115 * g, 0.12, 0.080 * g)), skin)
    # Neck: set a little forward, with the slope of the shoulders.
    s.add(limb((0, 0.42, -0.014), (0, 0.60, 0.006), 0.050 * g, 0.044), skin, 0.05)
    a(limb((0.02, 0.462, -0.024), (0.135, 0.420, -0.008), 0.038 * g, 0.040 * g), 0.05)
    # Arm: a round shoulder, then a clear taper: strong upper arm, bony elbow, full forearm, thin wrist.
    y = ARM_Y
    a(ball((0.176, y + 0.002, -0.002), (0.066 * g, 0.060 * g, 0.060 * g)), 0.03)
    a(limb((0.19, y, 0), (0.40, y, 0), 0.046 * g, 0.034 * g), 0.03)
    a(ball((0.285, y - 0.004, 0.014), (0.082, 0.042 * g, 0.040 * g)), 0.02); a(ball((0.290, y + 0.002, -0.018), (0.090, 0.040 * g, 0.036 * g)), 0.02)
    a(ball((0.408, y, -0.022), (0.022, 0.020, 0.020)), 0.018)
    a(limb((0.40, y, -0.002), (0.62, y, 0), 0.034 * g, 0.0245), 0.02)
    a(ball((0.476, y + 0.004, 0.006), (0.078, 0.041 * g, 0.042 * g)), 0.025)
    a(limb((0.59, y, 0), (0.66, y, 0), 0.025, 0.027), 0.02)
    # Leg: strong thigh, a knee with a flat cap, the calf high behind the bone, a thin ankle.
    a(limb((0.090, -0.14, 0.0), (0.094, -0.33, 0.004), 0.074 * g, 0.046 * g), 0.03)
    a(ball((0.093, -0.20, 0.018), (0.068 * g, 0.12, 0.062 * g)), 0.03); a(ball((0.090, -0.20, -0.022), (0.062 * g, 0.12, 0.056 * g)), 0.03)
    a(box((0.095, -0.355, 0.028), (0.024 * g, 0.028, 0.018), 0.016), 0.022)
    a(limb((0.095, -0.36, 0.002), (0.1, -0.665, -0.006), 0.044 * g, 0.028), 0.02)
    a(ball((0.106, -0.455, -0.022), (0.040 * g, 0.088, 0.042 * g)), 0.025); a(ball((0.086, -0.465, -0.020), (0.036 * g, 0.092, 0.040 * g)), 0.025)
    # There are no feet: the boots of the fins are always on.

def hand(s, mat="skin", glove=1.0):
    """Palm down, fingers a little curled and spread. Chunky, so that it reads from far away."""
    y, w = ARM_Y, WRIST; a = lambda f, k: s.add(f, mat, k, both=True); G = 1.12 * glove
    a(ball((w + 0.054, y - 0.002, 0.000), (0.053, 0.0245 * G, 0.043 * G)), 0.026)
    a(ball((w + 0.036, y - 0.012, 0.026), (0.036, 0.021 * G, 0.024 * G)), 0.018)
    for z, long, bend in ((0.034, 0.056, 0.010), (0.0118, 0.065, 0.007), (-0.0112, 0.060, 0.010), (-0.0335, 0.046, 0.015)):
        x = w + 0.088 - abs(z) * 0.18; fan = z * 0.32
        a(tube([(x - 0.012, y + 0.001, z * 0.94), (x + long * 0.5, y + 0.003, z + fan * 0.5), (x + long, y - bend, z + fan)], lambda t: (0.0152 - 0.0028 * t + 0.0008 * np.cos(t * 12.6)) * glove, 9), 0.005)
    a(tube([(w + 0.016, y - 0.006, 0.034), (w + 0.052, y - 0.013, 0.066), (w + 0.092, y - 0.018, 0.084)], lambda t: (0.0190 - 0.0035 * t) * glove, 9), 0.014)

def head(s, face, skin="skin", ears=True):
    """A wide skull over full cheeks and a small chin: a child that is up to something. Returns the lines of the lashes and
    brows, which get a net of their own, because the picture alone is too coarse for them."""
    a = lambda f, k=0.03: s.add(f, skin, k, both=True); s.frame = BIG; ex, ey, ez = EYE; drawn = []
    s.add(ball((0, 0.752, -0.018), (0.150, 0.142, 0.156)), skin, 0.02)
    s.add(ball((0, 0.664, 0.030), (0.124, 0.096, 0.110)), skin, 0.07)
    size = lambda key, *r: tuple(x * face.get(key, 1.0) for x in r)
    a(ball((0.070, 0.642, 0.074), size("cheeks", 0.054, 0.048, 0.048)), 0.05)
    s.add(ball((0, 0.590, 0.092), size("chin", 0.038, 0.028, 0.034)), skin, 0.055)
    s.add(limb((-0.05, 0.750, 0.118), (0.05, 0.750, 0.118), 0.026, 0.026), skin, 0.05)
    s.cut(ball((ex + 0.004, ey - 0.002, 0.172), (0.046, 0.038, 0.034)), None, 0.03, both=True)
    s.add(ball(EYE, EYE_R), "eye", 0, both=True)
    # Lids: two shells around the eye. The upper one hangs a little, which gives the calm, sly look.
    open_, slant, bend = face.get("open", 0.021), face.get("slant", 0.10), face.get("arch", -3.4)
    for side in (1, -1):
        c = vec(ex * side, ey, ez); n_ = norm(vec(-slant * side, 1, 0.10)); at = c + vec(0, open_, 0.03); R = EYE_R + 0.0055
        with s.group(0.005): s.add(ball(c, R), skin); s.cut(plane(at, n_, bend), None, 0.003)
        with s.group(0.010): s.add(ball(c, EYE_R + 0.0025), skin); s.cut(plane(c + vec(0, -0.033, 0.03), (0, -1, 0.1), -3.0), None, 0.003)
        edge = []
        for u in np.linspace(-0.040, 0.047, 9):  # the rim of the lid, found on the shell
            x = u * side; y = 0.02
            for _ in range(12): z = np.sqrt(max(R * R - x * x - y * y, 1e-6)); y = open_ - (n_[0] * x + n_[2] * (z - 0.03) + bend * x * x) / n_[1]
            edge.append(c + vec(x, y, z) * 1.01)
        edge.append(edge[-1] + vec(0.007 * side, 0.004, -0.007)); drawn.append(("lash", len(s.rows), edge))
        s.add(tube(edge, lambda t: 0.0014 + 0.0030 * face.get("lashes", 1.0) * np.sin(np.pi * clamp(t * 0.8 + 0.12)), 16), "lash", 0.001)
        # Brows: thick soft strokes that sit on the bone.
        big = lambda x, y: (s.hit((vec(x, y, 0.4) - vec(*BIG[0])) * BIG[1] + vec(*BIG[0]), (0, 0, -1)) - vec(*BIG[0])) / BIG[1] + vec(*BIG[0])
        b = face.get("brow", (0.752, 0.769, 0.757)); pts = [big(x * side, y) + vec(0, 0, 0.0015) for x, y in ((0.020, b[0]), (0.058, b[1]), (0.100, b[2]))]
        drawn.append(("brow", len(s.rows), pts)); s.add(tube(pts, lambda t: 0.0088 * (1 - 0.62 * t), 10, 0.6, (0.3 * side, 0.2, 1), 5, 0.12), "brow", 0.002)
    # Nose: a small button with wings.
    s.add(limb((0, 0.704, 0.132), (0, 0.664, 0.156), *size("nose", 0.012, 0.0165)), skin, 0.024)
    a(ball((0.0150 * face.get("nose", 1.0), 0.656, 0.147), size("nose", 0.0115, 0.010, 0.012)), 0.012)
    s.cut(ball((0.0085, 0.648, 0.156), (0.0045, 0.0035, 0.006)), None, 0.004, both=True)
    # Mouth: a smile, or a laugh that shows the upper teeth.
    m, wide = curve(face["mouth"], 14), face.get("laugh", 0); fall = lambda t: np.sqrt(np.sin(np.pi * clamp(t, .04, .96)))
    s.add(tube(m + vec(0, -0.0125 - 0.0085 * wide, -0.0035), lambda t: 0.0082 * fall(t), 14), "lip", 0.014)
    s.add(tube(m + vec(0, 0.0075, -0.0035), lambda t: 0.0056 * fall(t), 14), "lip", 0.012)
    s.cut(tube(m[1:-1] + vec(0, -0.0055 * wide, 0.0045), lambda t: (0.0052 + 0.0070 * wide) * fall(t), 14), "mouth", 0.006)
    if wide: s.add(tube(m[2:-2] + vec(0, 0.0030, -0.0045), lambda t: 0.0058 * fall(t), 12), "teeth", 0.0005)
    # Ears.
    T = turned(0.15, -0.5, 0)
    if ears: drawn.append(("ear", len(s.rows), None))
    if not ears: s.frame = None; return drawn
    a(ball((0.152, 0.684, -0.016), (0.017, 0.041, 0.028), T), 0.010)
    s.cut(ball((0.171, 0.687, -0.003), (0.010, 0.025, 0.015), T), None, 0.010, both=True)
    a(ball((0.160, 0.678, -0.008), (0.006, 0.010, 0.006)), 0.008)
    s.frame = None; return drawn

# ---------------------------------------------------------------- clothes
def folds(p, seed, size=0.07, stretch=(1, 1, 1)):
    """Soft cloth folds with sharp valleys, from -1 to 1. `stretch` makes them run along one way."""
    q = p * vec(*stretch); q = q + 0.35 * size * noise(q, size * 1.7, seed + 9)[:, None]
    return 1 - 2 * np.abs(noise(q, size, seed)) ** 0.8

def shirt(s, look):
    """A loose swim shirt, or the upper half of a swimsuit. The hem and the sleeves are hollow, so the edges are real cloth."""
    g, sleeve, loose, mat, hem, end = look["girth"], look["sleeve"], look["legs"] == 1, "shirt", -0.080, SLEEVE[look["sleeve"]]
    with s.group(0 if loose else 0.03):
        s.add(ball((0, 0.335, -0.004), (0.164 * g, 0.140, 0.104 * g)), mat)
        s.add(ball((0, 0.14, 0.000), (0.116 * g, 0.20, 0.090 * g)), mat, 0.08)
        if loose: s.add(tube([(0, 0.08, 0), (0, hem - 0.04, 0)], lambda t: (0.112 + 0.080 * t ** 0.8) * g, 8, 0.80, (0, 0, 1)), mat, 0.05)
        else: s.add(ball((0, 0.055, 0.000), (0.142 * g, 0.160, 0.098 * g)), mat, 0.06)  # a child has no waist
        s.add(limb((0.03, 0.428, -0.014), (0.155, 0.424, -0.004), 0.050 * g, 0.060 * g), mat, 0.04, both=True)
        if sleeve == 1: s.add(limb((0.14, 0.420, 0), (end + 0.05, 0.416, 0), 0.062 * g, 0.066 * g), mat, 0.03, both=True)
        if sleeve == 2: s.add(ball((0.288, 0.420, -0.001), (0.105, 0.053 * g, 0.066 * g)), mat, 0.02, both=True); s.add(limb((0.14, 0.420, 0), (0.40, 0.420, 0), 0.062 * g, 0.049 * g), mat, 0.03, both=True); s.add(limb((0.40, 0.420, 0), (end + 0.04, 0.420, 0), 0.049 * g, 0.036), mat, 0.02, both=True); s.add(ball((0.476, 0.424, 0.006), (0.085, 0.050 * g, 0.050 * g)), mat, 0.02, both=True)
        s.add(limb((-0.045, 0.452, -0.048), (0.045, 0.452, -0.048), 0.037, 0.037), mat, 0.03)  # up to the collar behind
        s.add(limb((-0.030, 0.440, 0.034), (0.030, 0.440, 0.034), 0.034, 0.034), mat, 0.03)
        # Shoulder blades and the long muscles beside the spine carry the back.
        s.add(ball((0.074, 0.345, -0.078), (0.042, 0.070, 0.030), turned(0, 0, 0.25)), mat, 0.022, both=True)
        s.add(ball((0.050, 0.17, -0.066), (0.034, 0.13, 0.026)), mat, 0.03, both=True)
        s.cut(limb((0, 0.41, -0.126), (0, 0.05, -0.108), 0.014, 0.012), None, 0.045)
        if loose: s.cut(plane((0, hem, 0), (0, 1, -0.10)), None, 0.006); s.cut(ball((0, hem, 0), (0.158 * g, 0.022, 0.124 * g)), "dark", 0.004)
        # Without a sleeve only the hole for the arm is cut, because the hem and the hips are wider than the shoulders.
        s.cut(plane((end, 0.42, 0), (-1, 0.12, 0)) if sleeve else box(*ARMHOLE), None, 0.006, both=True)
        if sleeve: r = (0.052, 0.060) if sleeve == 1 else (0.029, 0.030); s.cut(limb((end - 0.025, 0.417, 0), (end + 0.06, 0.417, 0), *(x * (g if sleeve == 1 else 1) for x in r)), "dark", 0.004, both=True)
        s.cut(limb((0, 0.46, 0.004), (0, 0.62, 0.012), 0.056, 0.064), None, 0.008)
    s.add(ring((0, 0.480, -0.003), (0, 1, 0.24), 0.0650 * max(g, 1), 0.0095), "trim", 0.004)

ARMHOLE = (SLEEVE[0] + 0.10, 0.42, 0), (0.10, 0.125, 0.20), 0.04   # of a shirt without sleeves: middle, half size, round edge
HIGH = {0: 0.55, 1: 0.12, 2: 0.0}   # how much the edge of a leg rises to the outside
def shorts(s, look, mat="shorts"):
    """The lower half. A swimsuit gets a piping around each leg. Returns it as (first stroke, line) for a net of its own."""
    g, legs, end = look["girth"], look["legs"], LEG[look["legs"]]
    with s.group():
        s.add(ball((0, -0.04, -0.002), (0.122 * g, 0.092, 0.092 * g)), mat)
        s.add(ball((0.056, -0.070, -0.044), (0.070 * g, 0.068, 0.056 * g)), mat, 0.055, both=True)
        if legs < 2: s.add(limb((0.080, -0.10, 0), (0.104, -0.255, 0.006), 0.086 * g, (0.100 if legs else 0.086) * g), mat, 0.026 if legs else 0.05, both=True)
        else:
            s.add(limb((0.082, -0.10, 0), (0.095, -0.355, 0.004), 0.086 * g, 0.060 * g), mat, 0.026, both=True); s.add(limb((0.095, -0.355, 0.004), (0.1, -0.66, -0.005), 0.060 * g, 0.043), mat, 0.02, both=True)
            s.add(ball((0.092, -0.200, 0.000), (0.080 * g, 0.150, 0.092 * g)), mat, 0.03, both=True); s.add(ball((0.097, -0.455, -0.020), (0.057 * g, 0.105, 0.055 * g)), mat, 0.025, both=True)
        s.cut(plane((0.1, end, 0), (-HIGH[legs], 1, -0.06)), None, 0.006, both=True)
        r = {0: (0.054, 0.074), 1: (0.076, 0.092), 2: (0.032, 0.034)}[legs]
        s.cut(limb((0.096, end + 0.035, 0.003), (0.105, end - 0.05, 0.006), *(x * (g if legs < 2 else 1) for x in r)), "dark", 0.004, both=True)
    lines = []
    for side in (1, -1) if legs == 0 else ():
        line = []
        for t in np.linspace(0, 2 * np.pi, 29)[:-1]:
            way = vec(np.sin(t), 0, np.cos(t)); at = lambda r: (lambda q: vec(q[0] * side, end + 0.004 + HIGH[0] * (q[0] - 0.1) + 0.06 * q[2], q[2]))(vec(0.092, 0, 0) + way * r)
            far = 0.16 if way[0] >= 0 else min(0.16, 0.084 / max(-way[0], 1e-3)); rays = np.stack([at(r) for r in np.linspace(far, 0.03, 80)]); line.append(rays[(s.field(rays)[0] < 0).argmax()])
        lines.append((len(s.rows), line + line[:1])); s.add(tube(lines[-1][1], 0.0058, 57), "trim", 0.002)
    return lines

# ---------------------------------------------------------------- swim goggles, pushed up into the hair
def _on_skull(x, y, grow):
    r = vec(0.150, 0.143, 0.156) * grow; h = clamp((y - SKULL[1]) / r[1], -0.98, 0.98); return r, np.sqrt(1 - h * h)
def goggles(s, front, back):
    """Two lenses in soft rubber on a band. Returns the loops of the net, in the measure of the small head."""
    s.frame = BIG; o = []; line = []
    for a in np.linspace(0, 2 * np.pi, 25):
        y = 0.782 + 0.066 * np.cos(a); r, k = _on_skull(0, y, back + (front - back) * (0.5 + 0.5 * np.cos(a)) ** 3 + 0.012); line.append((np.sin(a) * r[0] * k, y, SKULL[2] + np.cos(a) * r[2] * k))
    s.add(tube(line, 0.0098, 60), "strap", 0.002); o.append(("strap", line, 25, 6, (.018, .018), (0, 1, 0), (False, False)))
    for side in (1, -1):
        r, k = _on_skull(0, 0.848, front); x = 0.054; at = vec(x * side, 0.848, SKULL[2] + r[2] * np.sqrt(max(k * k - (x / r[0]) ** 2, 0))); n = norm(vec(0.24 * side, 0.60, 0.80)); at = at + n * 0.010
        u = norm(np.cross(vec(0, 1, 0), n)); v = np.cross(n, u); loop = [at + (u * np.cos(a) * 1.16 + v * np.sin(a) * 0.90) * 0.039 for a in np.linspace(-np.pi / 2, 1.5 * np.pi, 25)]
        with s.group(0.004): s.add(tube([at - n * 0.016, at + n * 0.004], 0.036, 4), "rubber"); s.cut(plane(at + n * 0.002, -n), None, 0.002)
        s.add(ball(at + n * 0.002, (0.040, 0.031, 0.012), np.stack([u, v, n])), "glass", 0.001); s.add(tube(loop, 0.0098, 50), "rubber", 0.002)
        o.append(("rim", loop, 21, 7, (.019, .019), n, (False, False))); o.append(("glass", [at - n * 0.004, at + n * 0.012], [0, .45, .8, 1], 14, (.036, .028), v, (False, True)))
    s.frame = None; return o


def build(name):
    """The whole sculpt, its colors, and the lofts of the light net."""
    look = LOOKS[name]; s = Sculpt()
    bare(s, look["girth"]); hand(s, "glove" if "suit" in look else "skin", 1.08 if "suit" in look else 1.0)
    with s.group(0.016): drawn = head(s, FACES[name], ears="suit" not in look)
    marks = [len(s.rows)]; piping = shorts(s, look); marks.append(len(s.rows)); shirt(s, look); marks.append(len(s.rows)); s.frame = BIG; hair = STYLES[look["hair"]](s); s.frame = None; marks.append(len(s.rows))
    worn = goggles(s, *look.get("over", (1.075, 1.075))) if "goggles" in look else []; marks.append(len(s.rows)); made = kidsuits.SUITS[look["suit"]](s, look) if "suit" in look else []
    give_relief(s, look); return s, look, lofts(s, look, marks, hair, worn, drawn, piping) + made

def hand_loops(put, sculpt, side):
    """Loops around the palm and every finger of one hand. `put` takes what a `Loft` takes."""
    S = lambda *q: (q[0] * side, q[1], q[2]); y, w = ARM_Y, WRIST
    put("palm", sculpt, [S(w - .005, y - .002, 0), S(w + .108, y - .003, 0)], 6, 12, (.056, .034), (0, 1, 0), (False, True), reach=.006, zoom=1.1)
    for z, long, bend in ((.034, .056, .010), (.0118, .065, .007), (-.0112, .060, .010), (-.0335, .046, .015)):
        x = w + .088 - abs(z) * .18; fan = z * .32
        put("finger", sculpt, [S(x - .012, y + .001, z * .94), S(x + long * .5, y + .003, z + fan * .5), S(x + long, y - bend, z + fan)], [0, .35, .7, .95, 1], 7, (.0125, .019), (0, 1, 0), (False, True), reach=.003, zoom=.9)
    put("thumb", sculpt, [S(w + .016, y - .006, .034), S(w + .052, y - .013, .066), S(w + .092, y - .018, .084)], [0, .3, .65, .95, 1], 8, (.024, .024), (0, 1, 0), (False, True), reach=.004, zoom=.9)

def lofts(s, look, marks, locks, worn, drawn, piping):
    """Loops around every limb, garment, finger and lock."""
    a, b, c, d, e_ = marks; skin, short, top, hair, gear = s.only(0, a), s.only(a, b), s.only(b, c - 1), s.only(c, d), s.only(d, e_); out = []; up = lambda p: (vec(*p) - vec(*BIG[0])) * BIG[1] + vec(*BIG[0]); y, w = ARM_Y, WRIST
    sleeve, legs = look["sleeve"], look["legs"]
    def put(*args, **more): out.append(Loft(*args, **more))
    # The head: rings from the throat to the crown. More of them, and more corners, where the face is.
    # The first ring lies inside the neck, so the chin is closed below.
    small = lambda wide: lambda t: .044 if t < .0005 else wide
    put("head", skin, [up((0, .572, .012)), up((0, .66, .0)), up((0, .75, -.01)), up((0, .86, -.018))], [0, .001, .05, .10, .15, .19, .225, .26, .29, .32, .35, .38, .41, .44, .47, .50, .53, .56, .59, .63, .68, .75, .84, .93, 1], 38, (small(.2), small(.23)), (0, 0, 1), (False, True), front=1.0, zoom=2.5, level=(0, 1, 0), reach=0.008, soft=0.0022)
    put("neck", s.only(0, 4), [(0, .455, -.012), (0, .592, .005)], 6, 14, (.085, .085), (0, 0, 1), zoom=.9)  # up into the head
    ear = next((row for name, row, _ in drawn if name == "ear"), None)
    for name, row, line in drawn: line and put(name, s.only(row, row + 1), [up(q) for q in line], 9 if name == "lash" else 7, 6, (.012, .012) if name == "lash" else (.022, .022), (0, 0, 1), (True, True), reach=.003, hide=.02)
    for side in (1, -1):
        S = lambda *q: (q[0] * side, q[1], q[2]); e = up((.143 * side, .684, -.018))
        if ear is not None: put("ear", s.only(ear, ear + 6), [e, up((.180 * side, .690, -.006))], [0, .45, .8, 1], 12, (.055, .055), (0, 1, 0), (False, True), zoom=1.1, reach=.004)
        if sleeve == 2: put("arm", skin, [S(.575, y, 0), S(w + .02, y, 0)], 4, 12, (.09, .09), (0, 1, 0), zoom=.9)
        else: put("arm", skin, [S(.20 if sleeve else .125, y, 0), S(.42, y, 0), S(w + .02, y, 0)], 11 if sleeve else 14, 12, (.09, .09), (0, 1, 0), zoom=.9)
        hand_loops(put, skin, side)
        if legs == 2: put("leg", skin, [S(.1, -.59, -.008), S(.1, -.70, -.006)], 4, 12, (.10, .10), (0, 0, 1), zoom=.8)
        else: put("leg", skin, [S(.092, -.17 if legs else -.085, .004), S(.095, -.36, .004), S(.1, -.60, -.008), S(.1, -.70, -.006)], 13 if legs else 15, 14, (.10, .10), (0, 0, 1), zoom=.8)
        # Each leg of the shorts alone, with a smooth wall inside. Together they melt into one shape, and its cut would be all splinters.
        half = s.only(a, piping[0][0] if piping else b); half.cut(plane((.004 * side, 0, 0), (side, 0, 0)), None, .014)
        line, rings = {0: ([S(.075, -.050, 0), S(.098, -.129, .004)], [0, .4, .7, .9, 1]), 1: ([S(.088, -.095, .001), S(.1035, -.2245, .006)], [0, .3, .6, .8, .92, 1]),
                       2: ([S(.084, -.095, .001), S(.095, -.355, .004), S(.0995, -.55, -.002), S(.1, -.6175, -.004)], [0, .1, .2, .3, .4, .48, .56, .66, .76, .86, .94, .98, 1])}[legs]
        put("trouser", half, line, rings, 20 if legs < 2 else 16, (.14, .14), (0, 0, 1), (False, True), hollow=True, hide=9, level=lambda t, side=side: (HIGH[legs] * side * t, -1, .06 * t))
        # The sleeve starts near the neck: it is the shoulder that turns with the arm, and the trunk ends inside it.
        end, rings, sides, wide = {0: ((.1375, .420, 0), [0, .3, .6, .88, 1], 18, .115), 1: ((.2885, .416, 0), [0, .12, .24, .36, .50, .64, .78, .88, .95, 1], 16, .11), 2: ((.597, .418, 0), [0, .06, .12, .18, .26, .34, .45, .55, .62, .69, .78, .88, .96, 1], 14, .105)}[sleeve]
        put("sleeve", top, [S(.070, .422, -.004), S(.140, .422, -.002), *([S(.42, .420, 0)] if sleeve == 2 else []), S(*end)], rings, sides, (wide, wide), (0, 1, 0), (False, True), hollow=True, level=lambda t, side=side: (side, -.12 * t, 0))
    for row, line in piping: put("piping", s.only(row, row + 1), line, 25, 6, (.012, .012), (0, 1, 0), reach=.003, hide=9)
    collar, tilt = vec(0, .480, -.003), norm(vec(0, 1, .24)); r = .065 * max(look["girth"], 1); ahead = np.cross(vec(1, 0, 0), tilt)
    put("collar", s.only(c - 1, c), [collar + (vec(np.sin(a), 0, 0) - ahead * np.cos(a)) * r for a in np.linspace(0, 2 * np.pi, 29)], 25, 7, (.018, .018), tilt, (False, False), reach=.004)
    neckline = [(0, .492, -.006), (0, .43, -.008), (0, .30, -.004)]
    if legs == 1:
        # Closed below: when the legs move apart, nothing shines through between them.
        put("seat", short, [(0, .04, -.004), (0, -.175, -.006)], [*np.linspace(0, .97, 11), 1], 28, (.24, .16), (0, 0, 1), (False, True), level=lambda t: (0, -1, 0), hide=9)
        put("shirt", top, [*neckline, (0, -.079, 0)], [0, .03, .07, .11, .16, .22, .29, .36, .44, .52, .60, .68, .76, .83, .90, .95, .985, 1], 30, (lambda t: .150 if t < .4 else .24, .2), (0, 0, 1), (True, True), level=lambda t: (0, -1, .10 * smooth(.6, 1, t)), reach=.016, zoom=1.1, hollow=True)
    else: put("shirt", s.only(a, c - 1), [*neckline, (0, .06, 0), (0, -.175, -.006)], [0, .025, .055, .09, .13, .18, .24, .30, .37, .44, .51, .58, .65, .72, .79, .86, .93, .98, 1], 30, (lambda t: .150 if t < .33 else .24, .2), (0, 0, 1), (True, True), level=lambda t: (0, -1, 0), reach=.012, zoom=1.1, hide=9, hollow=True)
    # Hair and goggles come in the measure of the small head.
    large = lambda f: (lambda t: f(t) * BIG[1]) if callable(f) else f * BIG[1]
    # A band around a tail has its own sculpt, so that its color does not run into the hair.
    bands, tie = hair.only(0, len(hair.rows)), s.mat("tie"); bands.rows = [r for r in hair.rows if r["mat"] == tie]; hair.rows = [r for r in hair.rows if r["mat"] != tie]
    for sculpt, loops in ((hair, locks), (gear, worn)):
        for name, line, rings, sides, size, face, caps in loops: put(name, bands if name == "tie" else sculpt, [up(q) for q in line], rings, sides, tuple(large(x) for x in size), face, caps, reach=.012 if name == "cap" else .010, hide=9 if name in ("tail", "braid") else .008, zoom=.8 if name == "cap" else 1.0, **(dict(level=(0, 1, 0)) if name == "cap" else {}))
    return out

def panel_edge(q, g):
    """Below 0 on the back and the belly, above 0 on the side panels of a shirt."""
    y = q[:, 1]; return np.minimum(np.abs(q[:, 0]) - (0.112 - 0.046 * np.sin(clamp(y, 0, 0.42) * 7.2) + 0.9 * np.maximum(0.02 - y, 0)) * g, 0.385 - y)

def give_relief(s, look):
    """Fine relief of the cloth and the hair. Pores are left to the light."""
    seams = look["panel"] != look["shirt"]
    cloth = [s.mat("shirt"), s.mat("shorts")]
    def skin(p, m):
        o = np.zeros(len(p), F); c = np.isin(m, cloth)
        if c.any():
            q = p[c]; arm = smooth(0.13, 0.2, np.abs(q[:, 0])) * (q[:, 1] > 0.2); low = smooth(0.20, -0.04, q[:, 1]) * (1 - arm)
            pull = folds(q, 3, 0.075, (0.7, 1.6, 0.7)) * (0.25 + 0.75 * low) * (1 - arm)
            big = folds(q, 7, 0.16, (1.3, 0.45, 1.3)) * low * (m[c] == cloth[0])
            tight = 1.0 if look["legs"] == 1 else 0.8 if "suit" in look else 0.45
            o[c] = tight * (0.0034 * pull + 0.006 * big) + (0.0036 if look["sleeve"] == 1 else 0.0024) * arm * folds(q, 5, 0.055, (1.8, 0.6, 0.6))
            if seams: o[c] -= 0.0014 * np.exp(-(panel_edge(q, look["girth"]) / 0.0022) ** 2) * (1 - arm)
        k = m == s.mat("hair")
        if k.any(): o[k] = 0.0020 * strands(s, p[k], look["hair"])
        k = m == s.mat("coil")
        if k.any(): o[k] = 0.0018 * coils(p[k])
        k = m == s.mat("tie")
        if k.any(): o[k] = 0.0012 * np.sin(p[k] @ vec(420, 260, 330))
        return o + kidsuits.relief(s, look, p, m) if "suit" in look else o
    s.skin = skin


# ---------------------------------------------------------------- color
def paint(s, look, p, n, m, w, o):
    """Color (light values), gloss and softness of places on the surface."""
    L = {k: lin(v) for k, v in look.items() if isinstance(v, int)}; N = len(p); c = np.ones((N, 3), F) * 0.5; gloss = np.full(N, 0.45, F); soft = np.zeros(N, F)
    def tint(mask, col, k=1.0): c[mask] = mix(c[mask], col, np.asarray(k, F)[..., None] if np.ndim(k) else k)
    ax = np.abs(p[:, 0]); mid, big = vec(*BIG[0]), BIG[1]; h = (p - mid) / big + mid; hx = np.abs(h[:, 0]); is_ = lambda n_: m == s.mat(n_)
    k = is_("skin")
    if k.any():
        c[k] = np.where((p[k][:, 1] < 0.555)[:, None], L["glove"], L["skin"]) if "suit" in look else L["skin"]; q, hq = p[k], h[k]; spot = lambda at, r, src: smooth(r, 0, length(np.stack([np.abs(src[:, 0]), src[:, 1], src[:, 2]], -1) - vec(*at)))
        red = 0.75 * spot((0.088, 0.645, 0.105), 0.055, hq) + 0.55 * spot((0, 0.655, 0.165), 0.032, hq) + 0.6 * spot((0.168, 0.69, -0.01), 0.045, hq) + 0.35 * spot((0.095, -0.36, 0.06), 0.07, q) + 0.5 * smooth(WRIST + 0.09, WRIST + 0.16, np.abs(q[:, 0])) + 0.3 * spot((0.42, 0.42, -0.04), 0.06, q)
        # The skin under the edge of the hair is dark already, so the hairline is soft.
        if "cap" in s.combed: a, b = s.combed["cap"]; tint(k, L["hair_dark"], smooth(-0.014, 0.002, np.minimum((hq - vec(*a[0])) @ norm(vec(*a[1])), (hq - vec(*b[0])) @ norm(vec(*b[1]))) + 0.005 * noise(hq, 0.006, 8)) * (hx[k] < 0.147) * (hq[:, 1] > 0.57) * 0.85)
        tint(k, L["blush"], clamp(red) * 0.62); c[k] *= (1 + 0.05 * fbm(q, 0.03, 3, 2))[:, None]; gloss[k] = 0.42 + 0.12 * spot((0, 0.665, 0.17), 0.03, hq); soft[k] = 0.35
        if "freckles" in look:
            f = np.zeros(len(q), F)
            for i, (x, y_) in enumerate(((.052, .646), (.066, .652), (.082, .648), (.098, .655), (.060, .636), (.075, .637), (.091, .640), (.108, .646), (.006, .686), (-.009, .679), (.070, .627), (-.046, .650), (-.063, .645), (-.078, .653), (-.094, .646), (-.070, .634), (-.086, .637), (-.103, .651), (-.058, .656))):
                f = np.maximum(f, smooth(0.0052, 0.0030, np.hypot(hq[:, 0] - x, hq[:, 1] - y_)) * (0.55 + 0.4 * ((i * 7) % 5) / 5))
            tint(k, L["freckles"], f * (hq[:, 2] > 0.04))
    k = is_("shirt")
    if k.any():
        q = p[k]; c[k] = L["shirt"]; end, x, y = SLEEVE[look["sleeve"]], np.abs(q[:, 0]), q[:, 1]; loose = look["legs"] == 1
        if look["panel"] != look["shirt"]: e = panel_edge(q, look["girth"]); body = ((x < (0.172 if look["sleeve"] else 0.2)) | (y < 0.24)) & (y < 0.40); tint(k, L["panel"], (e > 0) & body); tint(k, L["trim"], (np.abs(e) < 0.0032) & body)
        out = np.maximum(np.abs(np.stack([x, y, q[:, 2]], 1) - vec(*ARMHOLE[0])) - vec(*ARMHOLE[1]) + ARMHOLE[2], 0)
        tint(k, L["trim"], (x > end - 0.016) & (y > 0.27) if look["sleeve"] else np.abs(length(out) - ARMHOLE[2] - 0.008) < 0.005)
        if loose: tint(k, L["trim"], y < -0.064)
        # The mark: large on the back, where it is seen while swimming, and small on the chest.
        for area, middle, size in (((q[:, 2] < -0.03) & (x < 0.13), (0, 0.270), 0.100), ((q[:, 2] > 0.03) & (x < 0.13), (0.052, 0.345) if loose else (0.034, 0.350), 0.036 if loose else 0.028)):
            if "badge" in look and area.any(): mark = np.zeros(len(q), F); mark[area] = BADGES[look["badge"]]((q[area, 0] - middle[0]) / size, (q[area, 1] - middle[1]) / size) < 0; tint(k, L["badge_color"], mark)
        gloss[k] = 0.04; c[k] *= (1 + 0.04 * noise(q, 0.0035, 4))[:, None]
    k = is_("shorts")
    if k.any():
        q = p[k]; c[k] = L["shorts"]; x = np.abs(q[:, 0]); z = q[:, 2] - 0.004; legs = look["legs"]
        if legs != 1: e = panel_edge(q, look["girth"]); tint(k, L["panel"], e > 0); tint(k, L["trim"], np.abs(e) < 0.0032)
        if legs: tint(k, L["stripe"], np.where(x > 0.10, np.abs(z), 1.0) < 0.011)
        if legs == 2: tint(k, L["trim"], q[:, 1] < LEG[2] + 0.014)
        gloss[k] = 0.04; c[k] *= (1 + 0.04 * noise(q, 0.0035, 4))[:, None]
    for name, col, gl in (("trim", L["trim"], 0.35), ("dark", L["dark"] * 0.35, 0.0), ("teeth", lin(0xf0ebe0), 0.7), ("tie", L.get("tie", L["trim"]), 0.2), ("rubber", L.get("goggles", L["trim"]), 0.6), ("strap", L.get("goggles", L["trim"]) * 0.55, 0.35), ("lip", mix(L["skin"], lin(0xc2453f), 0.42), 0.6), ("mouth", lin(0x5a1a1c), 0.4), ("brow", mix(L["hair_dark"], L["hair_light"], 0.25), 0.35), ("lash", lin(0x1c0f0c), 0.4)):
        k = is_(name)
        if k.any(): c[k] = col; gloss[k] = gl
    k = is_("lip"); soft[k] = 0.3
    k = is_("coil")
    if k.any(): c[k] = mix(L["hair_dark"], L["hair_light"], clamp(0.30 + 0.40 * coils(p[k]) + 0.25 * n[k][:, 1])[:, None]); gloss[k] = 0.2
    k = is_("glass")
    if k.any():  # the sky above in it, the dark hair below, and a bright bar of light
        q = h[k]; t = smooth(0.812, 0.882, q[:, 1]); bar = np.abs(q[:, 1] - 0.856 - 0.7 * (np.abs(q[:, 0]) - 0.050)); c[k] = mix(lin(0x0e3a58), lin(0x9fe4f4), t[:, None]); tint(k, vec(1, 1, 1), 0.85 * (bar < 0.0042) + 0.5 * (np.abs(bar - 0.011) < 0.0016)); gloss[k] = 1.0
    k = is_("hair")
    if k.any():
        t = w[k]; q = p[k]; line = strands(s, q, look["hair"], t, o[k]); tone = np.sin(o[k] * 12.9898) * 43758.5; tone -= np.floor(tone)
        k2 = clamp(0.12 + 0.55 * smooth(0.15, 0.95, t) + 0.28 * line + 0.22 * (tone - 0.5) + 0.22 * smooth(-0.2, 0.8, n[k][:, 1])); c[k] = mix(L["hair_dark"], L["hair_light"], k2[:, None]); gloss[k] = 0.20
    k = is_("eye")
    if k.any():
        q = h[k]; side = np.sign(q[:, 0]); e = q - np.stack([side * EYE[0], np.full(len(q), EYE[1]), np.full(len(q), EYE[2])], -1); d = norm(e); look_ = norm(np.stack([side * 0.05, np.full(len(q), -0.03), np.ones(len(q))], -1))
        a = np.arccos(clamp(dot(d, look_), -1, 1)); ang = np.arctan2(d[:, 1], d[:, 0]); col = np.tile(lin(0xf4f1ea), (len(q), 1))
        fiber = 0.75 + 0.25 * noise(np.stack([np.cos(ang) * 6, np.sin(ang) * 6, a * 1.5], -1), 0.5, 3); iris = L["iris"] * (0.55 + 1.5 * smooth(0.18, 0.5, a) * smooth(0.6, -0.8, np.sin(ang)))[:, None] * fiber[:, None]
        r, pup = look.get("iris_size", 0.56), 0.27; col = np.where((a < r)[:, None], iris, col); col = np.where((np.abs(a - r) < 0.045)[:, None], L["iris"] * 0.16, col); col = np.where((a < pup)[:, None], vec(0.004, 0.004, 0.007), col)
        for at, rr in (((-0.26, 0.30, 0.92), 0.15), ((0.20, -0.22, 0.95), 0.07)): col = np.where((np.arccos(clamp(dot(d, norm(vec(*at))), -1, 1)) < rr)[:, None], vec(1, 1, 1), col)
        c[k] = col * (0.45 + 0.55 * smooth(0.034, 0.006, e[:, 1] - 0.0))[:, None]; gloss[k] = 1.0
    if "suit" in look: kidsuits.paint(s, look, p, n, m, w, L, c, gloss, tint)
    return c, gloss, soft


# ---------------------------------------------------------------- bones
HAIR = ("cap", "lock", "tail", "puff", "braid", "tie")
BONES = ["hips", "chest", "head", "hairA", "hairB", "armL", "foreL", "handL", "armR", "foreR", "handR", "thighL", "shinL", "footL", "tipL", "thighR", "shinR", "footR", "tipR"]
def bones(s, look, p, m, share, names):
    """How much each bone moves a place. The figure stands with straight limbs, so the place alone says it. names: the loop that each place belongs to."""
    w = np.zeros((len(p), len(BONES)), F); B = BONES.index; x, y = np.abs(p[:, 0]), p[:, 1]; left = p[:, 0] > 0; hair = np.isin(names, HAIR); high = smooth(0.26, 0.34, y) * smooth(0.545, 0.500, y) * ~hair  # head and hair are as wide as the shoulders, but no arm pulls them
    cloth = np.isin(m, [s.mat("shirt"), s.mat("dark"), s.mat("trim")]) & (y > -0.12)
    arm = smooth(0.105, 0.215, x) * high * (1 - 0.7 * (cloth & (look["sleeve"] == 0))); fore = smooth(0.375, 0.465, x) * high; hand_ = smooth(0.625, 0.665, x) * high
    leg = smooth(-0.02, -0.15, y) * (1 - cloth * 0.75); shin = smooth(-0.31, -0.41, y); foot = smooth(-0.65, -0.71, y); up = smooth(0.0, 0.24, y); neck = np.maximum(smooth(0.500, 0.565, y), hair)
    for side, mask in (("L", left), ("R", ~left)):
        w[:, B("arm" + side)] = mask * arm * (1 - fore); w[:, B("fore" + side)] = mask * fore * (1 - hand_); w[:, B("hand" + side)] = mask * hand_
        mid = smooth(-0.035, 0.035, p[:, 0] if side == "L" else -p[:, 0])  # both legs pull at the middle of the shorts
        w[:, B("thigh" + side)] = mid * leg * (1 - shin); w[:, B("shin" + side)] = mask * shin * (1 - foot); w[:, B("foot" + side)] = mask * foot
    rest = (1 - arm) * (1 - leg); w[:, B("hips")] = rest * (1 - up); w[:, B("chest")] = rest * up * (1 - neck); w[:, B("head")] = rest * up * neck
    A, Bb = np.zeros((2, len(p)), F)
    for name in HAIR:
        k = names == name
        if k.any(): A[k], Bb[k] = swing(look["hair"], name, p[k], share[k])
    w[:, :B("hairA")] *= (1 - A - Bb)[:, None]; w[:, B("hairA")], w[:, B("hairB")] = A, Bb
    if "suit" in look: kidsuits.carry(names, p, w, B)
    o = np.argsort(-w, 1)[:, :4]; v = np.take_along_axis(w, o, 1); return o, v / v.sum(1, keepdims=True)
