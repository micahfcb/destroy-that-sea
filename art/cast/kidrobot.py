"""The robot swimmer: painted metal on the skeleton of the child. Every piece hangs on one bone, and balls hide the joints.

It has the same three functions as kid.py: build, paint, bones.
"""
from sculpt import *
import kid
from kidsuits import Made
from studio import lin
from wrap import Loft

Y, WRIST = kid.ARM_Y, kid.WRIST
# The colors are a little deeper than on screen, because the sun of the game adds light.
COLORS = {"shell": 0xbcc6d4, "blue": 0x1e52b0, "red": 0xbe2632, "yellow": 0xdc9a1c, "dark": 0x1a2238, "steel": 0x46526c, "screen": 0x060a14, "lamp": 0x4ff2ff, "glow": 0xff5a48}


def build(_name):
    s = Sculpt(); m = Made(s); kid.hand(s, "steel", 1.16); skin = s.only(0, len(s.rows)); a = m.out
    for side in (1, -1): kid.hand_loops(lambda *q, **more: a.append(Loft(*q, **more)), skin, side)
    def block(name, forms, line, rings, sides, size, up=(0, 0, 1), caps=(True, True), **more):
        """A piece from several strokes: (form, material, softness), and "cut" as a fourth for what is taken away."""
        row = len(s.rows)
        with s.group():
            for f, mat, k, *cut in forms: (s.cut if cut else s.add)(f, mat, k)
        m.net(name, s.only(row, len(s.rows)), line, rings, sides, size, up, caps, **{"hide": .03, "reach": .010, **more})
    B, flat = lambda *q: box(*q), dict(level=(0, 1, 0)); even = lambda n: [0, .02, *np.linspace(.08, .92, n), .98, 1]
    # Head: a soft box with a dark window, lamps for ears, a spring for a neck.
    block("hood", [(B((0, .742, -.004), (.200, .168, .178), .085), "shell", 0), (B((0, .730, .176), (.158, .112, .040), .050), "dark", .006, 1), (B((0, .905, -.010), (.060, .016, .120), .014), "blue", .004), (B((0, .744, -.182), (.128, .078, .014), .012), "blue", .003)],
          [(0, .560, 0), (0, .930, 0)], even(12), 32, (.30, .28), **flat)
    m.part("hood", B((0, .730, .138), (.150, .104, .030), .048), "screen", [(0, .730, .130), (0, .730, .180)], [0, .3, .6, .8, .92, 1], 26, (.20, .20), (0, 1, 0), level=(0, 0, 1), reach=.006)
    for side in (1, -1):
        X = lambda x, y, z: (x * side, y, z)
        m.part("hood", limb(X(.190, .738, -.004), X(.222, .738, -.004), .060, .052), "red", [X(.185, .738, -.004), X(.280, .738, -.004)], [0, .3, .5, .7, .85, .95, 1], 16, (.075, .075), (0, 1, 0))
        m.part("hood", limb(X(.268, .738, -.004), X(.276, .738, -.004), .026, .022), "yellow", [X(.262, .738, -.004), X(.302, .738, -.004)], [0, .4, .75, 1], 12, (.034, .034), (0, 1, 0))
    m.part("hood", limb((0, .905, -.030), (0, 1.010, -.034), .0085, .0065), "steel", [(0, .905, -.030), (0, 1.010, -.034)], [0, .5, 1], 7, (.015, .015), (0, 0, 1), (False, False)); m.part("hood", ball((0, 1.026, -.034), .030), "glow", [(0, 1.000, -.034), (0, 1.056, -.034)], [0, .15, .4, .65, .88, 1], 11, (.036, .036), (0, 0, 1), (True, True))
    m.part("neck", limb((0, .440, -.004), (0, .590, 0), .062, .058), "dark", [(0, .450, -.004), (0, .590, 0)], 6, 14, (.08, .08), caps=(False, False), hide=9)
    # Trunk: a wide chest, a spring, the hips. The heart of light on the back is what the player sees most.
    block("pack", [(B((0, .318, -.004), (.172, .150, .122), .062), "shell", 0), (B((0, .446, -.006), (.128, .030, .098), .024), "blue", .004), (B((0, .315, .124), (.082, .056, .014), .012), "steel", .003), (ring((0, .330, -.126), (0, 0, 1), .064, .017), "steel", .003), (ball((0, .330, -.120), (.055, .055, .020)), "lamp", .002),
                   *[(B((0, .232 - i * .026, -.122), (.066 - i * .010, .0085, .010), .007), "yellow", .002) for i in range(3)], *[(B((x, .388, -.118), (.026, .046, .020), .012), "red", .003) for x in (.118, -.118)]], [(0, .160, 0), (0, .482, 0)], even(13), 34, (.26, .20), **flat)
    m.part("belly", limb((0, .060, 0), (0, .200, 0), .108, .108), "dark", [(0, .070, 0), (0, .195, 0)], 7, 20, (.15, .15), caps=(False, False), hide=9)
    block("hip", [(B((0, -.035, 0), (.148, .088, .112), .052), "blue", 0), (B((0, .040, 0), (.124, .018, .100), .014), "steel", .003), (B((0, -.020, -.112), (.050, .034, .010), .009), "yellow", .003)], [(0, -.135, 0), (0, .068, 0)], even(7), 26, (.22, .18), **flat)
    ball_ = lambda name, at, r, mat="steel": m.part(name, ball(at, r), mat, [vec(*at) - vec(0, r, 0), vec(*at) + vec(0, r, 0)], [0, .12, .3, .5, .7, .88, 1], 14, (r * 1.2, r * 1.2), caps=(True, True), hide=.05)
    for side in (1, -1):
        X = lambda x, y, z: (x * side, y, z); along = lambda x0, x1: [X(x0, Y, 0), X(x1, Y, 0)]; flat_x = dict(level=(side, 0, 0))
        # The elbow ball and the forearm rotate around the same centre.
        ball_("upper", X(.184, Y, 0), .076); ball_("lower", X(.420, Y, 0), .055)
        block("upper", [(limb(X(.255, Y, 0), X(.345, Y, 0), .062, .054), "shell", 0), (ring(X(.248, Y, 0), (1, 0, 0), .056, .014), "blue", .003), (plane(X(.392, Y, 0), X(-1, 0, 0)), "dark", .004, 1)], along(.215, .400), even(6), 16, (.09, .09), (0, 1, 0), **flat_x)
        block("lower", [(limb(X(.480, Y, 0), X(.590, Y, 0), .052, .066), "shell", 0), (ring(X(.622, Y, 0), (1, 0, 0), .058, .015), "red", .003), (plane(X(.640, Y, 0), X(-1, 0, 0)), "dark", .004, 1), (B(X(.540, Y + .056, 0), (.036, .010, .018), .008), "blue", .003)], along(.425, .645), even(8), 16, (.10, .10), (0, 1, 0), **flat_x)
        down = lambda x0, y0, x1, y1: [X(x0, y0, 0), X(x1, y1, .004)]
        ball_("thigh", X(.088, -.095, 0), .088); ball_("shin", X(.095, -.360, .010), .062)
        block("thigh", [(limb(X(.090, -.185, 0), X(.094, -.275, .003), .080, .070), "shell", 0), (ring(X(.090, -.160, 0), (0, 1, 0), .074, .014), "blue", .003), (plane(X(.094, -.325, 0), (0, 1, 0)), "dark", .004, 1)], down(.089, -.110, .094, -.335), even(7), 18, (.12, .12), **flat)
        block("shin", [(limb(X(.096, -.445, .002), X(.100, -.600, 0), .064, .070), "shell", 0), (ring(X(.100, -.635, 0), (0, 1, 0), .062, .015), "red", .003), (plane(X(.100, -.655, 0), (0, 1, 0)), "dark", .004, 1), (B(X(.095, -.358, .050), (.036, .042, .018), .016), "blue", .004)], down(.095, -.372, .100, -.662), even(8), 18, (.12, .12), **flat)
        m.part("ankle", limb(X(.100, -.62, 0), X(.100, -.72, 0), .036, .036), "steel", [X(.100, -.63, 0), X(.100, -.72, 0)], 3, 10, (.06, .06), caps=(False, False), hide=9)
    s.skin = lambda p, mat: relief(s, p, mat); return s, {}, m.out


def _lines(p, m, s):
    """Seams between the plates, 1 in the middle of a line: where metal sheets meet."""
    line = lambda v, w=0.0016: np.exp(-(v / w) ** 2); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; o = np.zeros(len(p), F); k = m == s.mat("shell")
    head = k & (y > .55); o[head] = np.maximum.reduce([line(x - .092) * (z < .1), line(y - .640) * (z < .11), line(z + .040) * (x > .09)])[head]
    body = k & (y > .15) & (y < .50) & (x < .175); o[body] = np.maximum.reduce([line(x - .104), line(y - .262) * (x > .104), line(z)])[body]
    arm = k & (y > .30) & (x > .20); o[arm] = np.maximum.reduce([line(p[:, 1] - Y) * (z > 0), line(x - .325), line(x - .575)])[arm]
    leg = k & (y < 0); o[leg] = np.maximum.reduce([line(y + .285), line(y + .560), line(z)])[leg]; return o
def _bolts(p):
    """Distance to the nearest bolt on the head and the chest."""
    x, y = np.abs(p[:, 0]), p[:, 1]; return np.minimum.reduce([np.hypot(x - a, y - b) + 9 * (p[:, 2] * c < 0) for a, b, c in ((.150, .840, -1), (.150, .620, -1), (.140, .250, -1), (.140, .250, 1), (.140, .400, 1), (.176, .850, 1), (.176, .610, 1))])

def relief(s, p, m):
    o = -0.0026 * _lines(p, m, s); k = m == s.mat("shell"); o[k] += 0.0022 * smooth(.0085, .0065, _bolts(p[k])); k = m == s.mat("dark"); up = np.where(np.abs(p[:, 0]) > .2, np.abs(p[:, 0]), p[:, 1]); o[k] += 0.0050 * np.sin(up[k] * 2 * np.pi / .024); return o

def paint(s, look, p, n, m, w, o):
    """Painted metal: worn at the edges, a little dirty in the seams. The second value is not gloss here, but how much a place shines."""
    c, shine = np.full((len(p), 3), .2, F), np.isin(m, [s.mat("lamp"), s.mat("glow")]).astype(F)
    for name, color in COLORS.items(): c[m == s.mat(name)] = lin(color)
    def tint(k, col, a=1.0): c[k] = mix(c[k], col, np.asarray(a, F)[..., None] if np.ndim(a) else a)
    painted = np.isin(m, [s.mat(q) for q in ("shell", "blue", "red", "yellow")]); q = p[painted]; e = 0.007
    edge = clamp(s.field((q - n[painted] * e).astype(F))[0] / e + 1, 0, 1)   # above 0 where the metal turns away on both sides
    worn = smooth(.10, .30, edge) * smooth(-.15, .25, noise(q, .018, 3)); dirt = _lines(q, m[painted], s) + .30 * smooth(0, .6, fbm(q, .10, 3, 5)); scratch = smooth(.86, .96, noise(q * vec(1, .12, 1), .010, 7))
    tint(painted, lin(0x59647a), clamp(.75 * worn + .35 * scratch)); tint(painted, lin(0x2a3040), .45 * clamp(dirt))
    k = m == s.mat("shell"); tint(k, lin(0x46526c), smooth(.0085, .0065, _bolts(p[k])))
    # The face of light: two eyes and a smile, with fine lines of a screen.
    k = m == s.mat("screen"); q = p[k]; x, y = np.abs(q[:, 0]), q[:, 1] - .748; rows = .82 + .18 * np.sin(q[:, 1] * 2 * np.pi / .0065)
    eye = length(np.stack([np.maximum(np.abs(x - .064) - .012, 0), np.maximum(np.abs(y) - .020, 0), 0 * x], 1)) - .017; smile = np.where(x < .046, np.abs(np.hypot(x, y - .016) - .078) - .0065, .1) + .1 * (y > 0); light = np.minimum(eye, smile)
    tint(k, lin(0x0e3a50), .55 * smooth(.030, 0, light)); tint(k, lin(0x4ff2ff), smooth(.0012, -.0012, light) * rows); tint(k, vec(.75, 1, 1), smooth(-.006, -.014, eye) * .7); shine[k] = smooth(.0012, -.0012, light)
    k = m == s.mat("lamp"); tint(k, vec(.85, 1, 1), smooth(.045, .010, np.hypot(p[k][:, 0], p[k][:, 1] - .330)))
    k = m == s.mat("steel"); q = p[k]; front = (q[:, 2] > .10) & (q[:, 1] > .2)
    for x0, col in ((-.042, 0xe0403a), (0, 0xf0b428), (.042, 0x3ae0f0)): r = np.hypot(q[:, 0] - x0, q[:, 1] - .325); d = np.zeros(len(p), bool); d[k] = front & (r < .0165); tint(d, vec(.01, .015, .03)); d[k] = front & (r < .0130); tint(d, lin(col)); shine[d] = .8
    d = np.zeros(len(p), bool); d[k] = front & (np.abs(q[:, 1] - .284) < .006) & (np.abs(q[:, 0]) < .055) & (np.mod(q[:, 0] + .2, .016) < .010); tint(d, lin(0x4ff2ff)); shine[d] = 1
    k = (m == s.mat("blue")) & (p[:, 2] < -.17) & (p[:, 1] > .6); q = p[k]; r = np.hypot(np.abs(np.abs(q[:, 0]) - .035) - .035, q[:, 1] - .744); d = np.zeros(len(p), bool); d[k] = r < .021; tint(d, lin(0x1a2238)); d[k] = r < .0155; tint(d, lin(0x4ff2ff)); shine[d] = 1
    return c, shine, np.zeros(len(p), F)

def bones(s, look, p, m, share, names):
    """Rigid pieces; only the springs of the neck and the waist, and the hands, bend like the child."""
    return kid.bones(s, dict(suit="robot", hair="tuft", sleeve=2), p, m, share, names)
