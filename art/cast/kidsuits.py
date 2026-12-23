"""Funny suits for the swimmer: a shark, a dinosaur and an astronaut. The child looks out of the hood.

A suit is a soft overall (see kid.py) with things on it. Each function puts its strokes into the sculpt and returns `Loft`s. The name of
a loft says what carries it: hood, visor and tooth sit on the head, pack on the chest, band on the place where it is, tail swings.
"""
from sculpt import *
from kidhair import BIG, SKULL
from wrap import Loft

UP = lambda q: (vec(*q) - vec(*BIG[0])) * BIG[1] + vec(*BIG[0])   # from the measure of the small head


class Made:
    """The strokes and nets of one suit. Things on the head are given in the measure of the small head."""
    def __init__(self, s): self.s, self.out = s, []
    def part(self, name, form, mat, line, rings, sides, size, up=(0, 0, 1), caps=(False, True), k=0.0, head=False, **more):
        """One form with a net of its own."""
        a = len(self.s.rows); self.s.frame = BIG if head else None; self.s.add(form, mat, k); self.s.frame = None
        self.net(name, self.s.only(a, a + 1), line, rings, sides, size, up, caps, head, **more)
    def net(self, name, sculpt, line, rings, sides, size, up=(0, 0, 1), caps=(False, True), head=False, **more):
        big = BIG[1] if head else 1; grow = lambda f: (lambda t: f(t) * big) if callable(f) else f * big
        self.out.append(Loft(name, sculpt, [UP(q) if head else q for q in line], rings, sides, tuple(grow(x) for x in size), up, caps, **{"reach": .006, "hide": .02, **more}))
    def spike(self, name, mat, a, b, r, across, flat=1.0, head=False, sides=8, rings=(0, .3, .6, .85, 1), bend=None, round_=0.6):
        """A tooth, a plate, a fin: thick at a, ending at b. flat: how thin it is toward `across`."""
        a, b = vec(*a), vec(*b); line = [a, (a + b) / 2 if bend is None else vec(*bend), b]
        self.part(name, tube(line, lambda t: r * np.maximum(1 - t, 0) ** round_ + 0.0015, 14, flat, across), mat, line, list(rings), sides, (r * 1.15, max(r * flat * 1.3, .003)), across, (False, True), head=head, reach=max(r * flat * .4, .002))
    def loop(self, name, mat, at, axis, r, thick, sides=6, rings=21, head=False, flat=1.0):
        at, n = vec(*at), norm(vec(*axis)); x = norm(np.cross(n, vec(0.31, 0.95, 0.2))); y = np.cross(n, x)
        self.part(name, ring(at, n, r, thick, flat), mat, [at + (x * np.cos(a) + y * np.sin(a)) * r for a in np.linspace(0, 2 * np.pi, 25)], rings, sides, (thick * 1.8, thick * 1.8 * max(flat, .5)), n, (False, False), head=head, reach=thick * .4, hide=9)

    def hood(self, shell, hole, mat, rim, thick, top=0.95, sides=34):
        """A hood around the head with an opening for the face. shell: forms that melt together, as (form, softness).
        hole: middle and radii of the ball that opens it. A thick rim of the material `rim` runs around the opening. Returns the line of the rim."""
        s = self.s; s.frame = BIG; row = len(s.rows)
        with s.group():
            for form, k in shell: s.add(form, mat, k)
        shape = s.only(row, len(s.rows)); c, r = vec(*hole[0]), vec(*hole[1]); line = []
        for a in np.linspace(0, 2 * np.pi, 41)[:-1]:  # where the ball leaves the shell, seen from the front
            t = np.linspace(0, np.pi, 90)[:, None]; q = c + r * np.concatenate([np.sin(a) * np.sin(t), np.cos(a) * np.sin(t), -np.cos(t)], 1); inside = shape.field(np.stack([UP(x) for x in q]))[0] < 0; line.append(q[len(q) - 1 - inside[::-1].argmax()] if inside.any() else q[45])
        line = np.array(line); line = (np.roll(line, 1, 0) + 2 * line + np.roll(line, -1, 0)) / 4; line = np.concatenate([line, line[:1]])
        # The group is built again with the hole in it.
        del s.rows[row:]; s._ready = None
        with s.group():
            for form, k in shell: s.add(form, mat, k)
            s.cut(ball(*hole), "lining", 0.006)
        s.frame = None; whole = s.only(row, len(s.rows))
        self.net("hood", whole, [(0, .500, -.040), (0, .62, -.040), (0, .80, -.035), (0, top, -.030)], [0, .06, .12, .18, .24, .30, .36, .42, .48, .54, .60, .66, .72, .78, .84, .90, .95, .98, 1], sides, (.30, .36), (0, 0, 1), (True, True), True, front=.5, level=(0, 1, 0), zoom=1.0, hide=.03, reach=.012)
        self.part("hood", tube(line, thick, 80), rim, line, 41, 7, (thick * 1.7, thick * 1.7), (0, 0, 1), (False, False), head=True, hide=.03, reach=thick * .4)
        return line

    def eyes(self, at, r, look, brow):
        """Two eyes of the animal on the hood, with lids of cloth. look: where they look."""
        for side in (1, -1):
            c, w = vec(at[0] * side, at[1], at[2]), norm(vec(look[0] * side, look[1], look[2]))
            self.part("hood", ball(c, r), "bulb", [c - w * r * .2, c + w * r], [0, .3, .6, .85, 1], 12, (r * 1.2, r * 1.2), (0, 1, 0), head=True, reach=r * .2)
            s = self.s; a = len(s.rows); s.frame = BIG
            with s.group(): s.add(ball(c, r * 1.16), "hood"); s.cut(plane(c + vec(0, r * brow, 0), norm(vec(-.25 * side, 1, .18))), None, r * .1)
            s.frame = None; self.net("hood", s.only(a, len(s.rows)), [c + vec(0, r * brow, 0), c + vec(0, r * 1.2, 0)], [0, .02, .3, .6, .85, 1], 12, (r * 1.3, r * 1.3), (0, 0, 1), (True, True), True, reach=r * .15, level=(0, 1, 0))
    def teeth(self, line, share, size, count, lean=0.0):
        """Teeth along a part of the rim. share: from and to, 0 is the top of the opening, .5 the chin."""
        n = len(line) - 1; mid = line[:-1].mean(0)
        for t in np.linspace(*share, count):
            at = line[int(round(t * n)) % n]; inward = mid - at; inward = norm(vec(inward[0] * 0.35, inward[1], lean)); s_ = size * (1 - 0.35 * abs(t - np.mean(share)) / max((share[1] - share[0]) / 2, 1e-3))
            self.spike("tooth", "tooth", at, at + inward * s_, s_ * .42, (0, 0, 1), .7, True, 6, (0, .4, .8, 1), round_=.8)


def shark(s, look):
    """A blue hood with the open mouth of a shark around the face, a big fin on the back and a tail."""
    m = Made(s); B = lambda *a: ball(*a)
    line = m.hood([(B(SKULL + vec(0, .004, -.012), (.196, .180, .190)), 0), (B((0, .610, -.018), (.172, .118, .150)), .07), (B((0, .868, .115), (.128, .058, .172)), .07), (B((0, .885, .235), (.060, .038, .060)), .05), (B((0, .560, .070), (.092, .036, .095)), .04)],
                  ((0, .690, .205), (.128, .126, .170)), "hood", "gum", .013)
    m.teeth(line, (-.17, .17), .046, 8, .12); m.teeth(line, (.40, .60), .034, 5, .10)
    m.eyes((.128, .875, .100), .036, (.75, .12, .65), .28)
    m.spike("pack", "fin", (0, .335, -.070), (0, .140, -.370), .130, (1, 0, 0), .24, sides=12, rings=(0, .15, .3, .45, .6, .75, .88, .96, 1), bend=(0, .330, -.235))
    s_ = [(0, -.015, -.050), (0, -.115, -.165), (0, -.235, -.245), (0, -.325, -.290)]
    m.part("tail", tube(s_, lambda t: .078 * (1 - t) ** .8 + .018, 20), "shirt", s_, 9, 12, (.12, .12), (1, 0, 0), (True, True), k=.0, hide=9)
    for side in (1, -1):
        m.spike("tail", "fin", (0, -.285, -.272), (.215 * side, -.440, -.345), .052, (0, .55, -.83), .30, sides=10, rings=(0, .2, .4, .6, .8, .93, 1), bend=(.110 * side, -.315, -.300))
        m.spike("band", "fin", (.470 * side, .420, -.030), (.565 * side, .418, -.150), .052, (0, 1, 0), .22, sides=8, bend=(.500 * side, .420, -.105))
    return m.out

def dino(s, look):
    """A green hood with a broad snout and eyes on top, and a row of soft plates down to the tail."""
    m = Made(s); B = lambda *a: ball(*a)
    line = m.hood([(B(SKULL + vec(0, .006, -.012), (.198, .182, .192)), 0), (B((0, .610, -.018), (.172, .118, .150)), .07), (B((0, .885, .125), (.112, .066, .165)), .07), (B((.046, .925, .250), (.030, .026, .030)), .025), (B((-.046, .925, .250), (.030, .026, .030)), .025),
                   (B((.092, .948, .040), (.054, .050, .054)), .03), (B((-.092, .948, .040), (.054, .050, .054)), .03), (B((0, .560, .066), (.090, .034, .090)), .04)], ((0, .692, .205), (.128, .128, .170)), "hood", "gum", .012, .97)
    m.teeth(line, (-.15, .15), .032, 6, .12); m.teeth(line, (.44, .56), .026, 2, .10)
    m.eyes((.096, .965, .070), .042, (.30, .16, .92), .38)
    def plate(name, at, out, size, head=False):
        a, o = vec(*at), norm(vec(*out)); m.spike(name, "plate", a - o * size * .25, a + o * size, size * .60, (1, 0, 0), .34, head, 9, (0, .25, .5, .75, .92, 1), round_=.55)
    for at, out, size in (((0, .935, -.035), (0, .9, -.4), .085), ((0, .885, -.140), (0, .55, -.85), .105), ((0, .775, -.200), (0, .15, -1), .110), ((0, .655, -.180), (0, -.1, -1), .090)): plate("hood", at, out, size, True)
    for at, size in (((0, .410, -.085), .105), ((0, .275, -.085), .125), ((0, .130, -.080), .115)): plate("pack", at, (0, .12, -1), size)
    s_ = [(0, -.010, -.040), (0, -.130, -.165), (0, -.285, -.245), (0, -.450, -.265)]
    m.part("tail", tube(s_, lambda t: .100 * (1 - t) ** .75 + .010, 20), "shirt", s_, 10, 12, (.15, .15), (1, 0, 0), (True, True), hide=9)
    for at, out, size in (((0, -.045, -.150), (0, .55, -.85), .095), ((0, -.165, -.235), (0, .45, -.9), .080), ((0, -.300, -.285), (0, .2, -1), .062)): plate("tail", at, out, size)
    return m.out

def astro(s, look):
    """White and orange, with a helmet, a golden visor pushed up over the brow, and a pack with two jets."""
    m = Made(s); B = lambda *a: ball(*a); y = .42
    m.hood([(B((0, .735, -.006), (.215, .205, .215)), 0), (B((0, .575, -.020), (.150, .060, .145)), .03)], ((0, .700, .215), (.158, .140, .190)), "helmet", "rim", .018, .96, sides=28)
    # The visor: a slice of a larger ball over the brow.
    a = len(s.rows); s.frame = BIG
    with s.group(): s.add(B((0, .735, -.006), (.229, .219, .231)), "visor"); s.cut(plane((0, .838, .150), (0, .90, -.10)), None, .008); s.cut(plane((0, .80, .010), (0, .25, 1)), None, .008)
    s.frame = None; m.net("hood", s.only(a, len(s.rows)), [(0, .842, .10), (0, .97, .05)], [0, .12, .30, .50, .70, .87, 1], 22, (.26, .26), (0, 0, 1), (True, True), True, level=(0, 1, -.13), reach=.008)
    for side in (1, -1):
        X = lambda q: (q[0] * side, *q[1:]); c = X((.212, .735, -.010))
        m.part("hood", limb(X((.190, .735, -.010)), X((.222, .735, -.010)), .046, .040), "rim", [X((.190, .735, -.010)), X((.262, .735, -.010))], [0, .3, .5, .62, .75, .9, 1], 14, (.06, .06), (0, 1, 0), head=True)
        m.part("hood", B(X((.262, .735, -.010)), .020), "lamp", [X((.255, .735, -.010)), X((.283, .735, -.010))], [0, .4, .8, 1], 10, (.026, .026), (0, 1, 0), head=True)
        for x, r in ((.250, .066), (.592, .046)): m.loop("band", "rim", X((x, y, 0)), (side, 0, 0), r, .014, sides=5, rings=14)
        for h, r, x in ((-.215, .092, .094), (-.600, .056, .0995)): m.loop("band", "rim", X((x, h, 0)), (0, 1, 0), r, .015, sides=5, rings=14)
        # Jets below the pack, with a hose to the front.
        m.part("pack", limb(X((.070, .150, -.150)), X((.070, .085, -.158)), .034, .046), "steel", [X((.070, .165, -.150)), X((.070, .038, -.160))], [0, .2, .4, .6, .78, .9, 1], 12, (.055, .055), (0, 0, -1), head=False)
        h_ = [X((.083, .395, -.120)), X((.100, .475, -.067)), X((.097, .477, .043)), X((.074, .415, .082))]
        m.part("pack", tube(h_, .0125, 24), "hose", h_, 10, 6, (.02, .02), (side, .2, 0), (False, False), hide=9)
    m.loop("pack", "steel", (0, .500, -.004), (0, 1, .10), .105, .020, 6, 20)
    m.part("pack", box((0, .275, -.140), (.118, .135, .062), .040), "shell", [(0, .275, -.060), (0, .275, -.205)], [0, .2, .45, .62, .74, .83, .90, .95, 1], 24, (.19, .19), (0, 1, 0), level=(0, 0, -1), hide=.03, reach=.010)
    m.part("pack", box((0, .372, -.196), (.066, .020, .014), .009), "rim", [(0, .372, -.190), (0, .372, -.214)], [0, .5, .85, 1], 16, (.10, .10), (0, 1, 0), level=(0, 0, -1))
    m.loop("pack", "steel", (0, .262, -.202), (0, 0, 1), .044, .010, 5, 16); m.part("pack", B((0, .262, -.198), (.042, .042, .016)), "lamp", [(0, .262, -.200), (0, .262, -.216)], [0, .4, .8, 1], 14, (.05, .05), (0, 1, 0))
    m.part("pack", box((0, .300, .094), (.062, .046, .024), .014), "steel", [(0, .300, .080), (0, .300, .120)], [0, .4, .7, .9, 1], 20, (.10, .10), (0, 1, 0), level=(0, 0, 1))
    return m.out

SUITS = {"shark": shark, "dino": dino, "astro": astro}


# ---------------------------------------------------------------- relief and color
def belly(q):
    """Below 0 on the pale front of an animal."""
    x, y = np.abs(q[:, 0]), q[:, 1]; return np.maximum(x - 0.100 + 0.05 * smooth(0.25, 0.44, y) + 0.12 * smooth(0.02, -0.10, y), np.maximum(y - 0.435, 0.022 - q[:, 2]))
def relief(s, look, p, m):
    """The skin of the suit: ribs on a belly, scales on a dinosaur, bellows on an astronaut."""
    o = np.zeros(len(p), F); suit = look["suit"]; cloth = np.isin(m, [s.mat(n) for n in ("shirt", "shorts", "hood")]); x, y = np.abs(p[:, 0]), p[:, 1]
    if suit == "astro":
        k = np.isin(m, [s.mat("shirt"), s.mat("shorts")]); joint = np.maximum(smooth(.075, .050, np.abs(x - .420)) * (y > .3), smooth(.075, .050, np.abs(y + .360))); o += k * joint * 0.0050 * np.sin(np.where(y > .3, x, y) * 2 * np.pi / 0.026)
        o += np.isin(m, [s.mat("shirt"), s.mat("shorts")]) * 0.005 * smooth(.022, .016, np.abs(y - .050)); g = (p - vec(*BIG[0])) / BIG[1] + vec(*BIG[0]); k = m == s.mat("helmet")   # a belt, and the seams of the helmet
        o -= k * 0.0022 * np.maximum(np.exp(-((np.abs(g[:, 0]) - .034) / .0022) ** 2), np.exp(-((g[:, 1] - .735) / .0022) ** 2) * (np.abs(g[:, 0]) > .034) * (g[:, 2] < .06))
        k = m == s.mat("shell"); o -= k * 0.0022 * np.exp(-((np.abs(y - .275) - .075) / .0022) ** 2); k = m == s.mat("hose"); o += k * 0.0020 * np.sin((y + p[:, 2]) * 520); return o
    e = belly(p); body = np.isin(m, [s.mat("shirt"), s.mat("shorts")]); o -= body * 0.0016 * np.exp(-(e / 0.0022) ** 2)
    if suit == "dino":
        o -= body * (e < 0) * 0.0032 * np.exp(-((np.mod(y, 0.052) - 0.026) / 0.0042) ** 2); k = cloth & (e > 0) | (m == s.mat("hood"))
        if k.any(): a, b, _ = cells(p[k], 0.020, 4); o[k] += 0.0016 * (smooth(0, 0.22, b - a) - 1)
    if suit == "shark":
        k = m == s.mat("hood"); g = (p - vec(*BIG[0])) / BIG[1] + vec(*BIG[0]); o -= k * (np.abs(g[:, 0]) > .12) * (np.abs(g[:, 1] - .665) < .055) * 0.006 * np.maximum.reduce([np.exp(-((g[:, 2] - z - .10 * (g[:, 1] - .665)) / .0040) ** 2) for z in (-.035, -.065, -.095)])
        k = m == s.mat("fin"); o += k * 0.0012 * np.sin(p[:, 0] * 0 + (p[:, 1] * 1.3 - p[:, 2]) * 190)
    return o

def paint(s, look, p, n, m, w, L, c, gloss, tint):
    """Colors of everything that only a suit has, and of its cloth."""
    suit = look["suit"]; is_ = lambda name: m == s.mat(name); h = (p - vec(*BIG[0])) / BIG[1] + vec(*BIG[0])
    for name, col, gl in (("hood", "shirt", .06), ("lining", "lining", .0), ("gum", "gum", .35), ("tooth", "tooth", .5), ("fin", "shirt", .10), ("plate", "plate", .08), ("helmet", "shirt", .45), ("shell", "shirt", .40), ("rim", "trim", .45), ("steel", "steel", .7), ("hose", "steel", .3), ("lamp", "lamp", 1.0), ("visor", "visor", 1.0), ("glove", "glove", .10)):
        k = is_(name)
        if k.any(): c[k] = L[col]; gloss[k] = gl
    cloth = is_("shirt") | is_("shorts")
    if suit != "astro":
        e = belly(p); tint(cloth & (e < 0), L["belly"]); tint(cloth & (np.abs(e) < .0030), L["seam"]); k = is_("glove"); tint(k & (n[:, 1] < -.35), L["belly"])
        k = is_("fin") | is_("plate"); tint(k, L["tip"], smooth(.45, .75, w[k]))
        k = is_("hood") | cloth & (e > .004); tint(k, L["seam"], .45 * smooth(-.1, .7, fbm(p[k], .11, 3, 21) + .5 * smooth(-.02, -.12, p[k][:, 2])))   # darker along the back
        k = is_("hood"); under = np.maximum(h[:, 1] - .612 + .25 * np.maximum(.06 - h[:, 2], 0), -.01 - h[:, 2]); tint(k & (under < 0), L["belly"]); tint(k & (np.abs(under) < .003), L["seam"])
    if suit == "dino":
        k = is_("hood") | is_("shirt") & (belly(p) > .004) | is_("shorts") & (belly(p) > .004); a, _, t = cells(p[k], .085, 9); tint(k, L["spot"], .8 * smooth(.36, .30, a) * (t > .35))
    if suit == "astro":
        k = is_("helmet") & ((h[:, 1] > .70) | (h[:, 2] < 0)); tint(k & (np.abs(h[:, 0]) < .034), L["trim"]); tint(k & (np.abs(np.abs(h[:, 0]) - .046) < .0035), L["steel"])   # the side that the player sees most
        dots = np.hypot(np.abs(h[:, 0]) - .110, h[:, 1] - .690); tint(k & (h[:, 2] < 0) & (dots < .017), L["steel"]); tint(k & (h[:, 2] < 0) & (dots < .011), L["lamp"]); tint(cloth & (np.abs(p[:, 1] - .050) < .020), L["trim"])
        k = is_("visor"); q = h[k]; tint(k, L["glow"], smooth(.86, .94, q[:, 1]) * .8); tint(k, vec(1, 1, 1), .7 * (np.abs(q[:, 1] - .872 - .25 * q[:, 0]) < .005))
        k = is_("steel") & (p[:, 2] > .112)  # three buttons on the chest
        for x, col in ((-.030, 0xe0403a), (0, 0xf0b428), (.030, 0x3ac0dc)):
            r = np.hypot(p[:, 0] - x, p[:, 1] - .300); tint(k & (r < .0115), vec(.02, .03, .05)); tint(k & (r < .0092), np.array([((col >> i & 255) / 255) ** 2.2 for i in (16, 8, 0)], F))
        k = is_("steel") & (p[:, 2] < -.12) & (p[:, 1] < .05) & (np.hypot(np.abs(p[:, 0]) - .070, p[:, 2] + .158) < .030); tint(k, L["lamp"])
    k = is_("bulb")
    if k.any():
        q = h[k]; at, r, look_, slit = look["bulb"]; side = np.sign(q[:, 0]); d = norm(q - np.stack([side * at[0], np.full(len(q), at[1]), np.full(len(q), at[2])], 1)); t = norm(np.stack([side * look_[0], np.full(len(q), look_[1]), np.full(len(q), look_[2])], 1)); a = np.arccos(clamp(dot(d, t), -1, 1)); x = norm(np.cross(np.tile(vec(0, 1, 0), (len(q), 1)), t)); wide = np.hypot(np.arcsin(clamp(dot(d, x), -1, 1)) / slit, np.arcsin(clamp(dot(d, np.cross(t, x)), -1, 1)))
        col = np.where((a < .78)[:, None], L["iris2"], L["white2"]); col = np.where((np.abs(a - .78) < .06)[:, None], L["iris2"] * .2, col); col = np.where((wide < .42)[:, None], vec(.004, .004, .007), col); shine = norm(t + vec(-.35, .55, .1)); col = np.where((dot(d, shine) > .975)[:, None], vec(1, 1, 1), col); c[k] = col; gloss[k] = 1.0


# What one bone carries whole. A star stands for the side, L or R.
CARRIED = {"hood": "head", "tooth": "head", "pack": "chest", "hip": "hips", "upper": "arm*", "lower": "fore*", "thigh": "thigh*", "shin": "shin*", "ankle": "foot*"}
def carry(names, p, w, B):
    """Things that one bone carries whole, and the tail, which swings on the second hair bone."""
    for name, bone in CARRIED.items():
        for side, half in (("L", p[:, 0] > 0), ("R", p[:, 0] <= 0)): k = (names == name) & half; w[k] = 0; w[k, B(bone.replace("*", side))] = 1
    k = names == "tail"; t = smooth(-.075, -.150, p[k, 2]); w[k] = 0; w[k, B("hairB")] = t; w[np.nonzero(k)[0], B("hips")] = 1 - t
