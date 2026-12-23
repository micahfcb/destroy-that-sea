"""The walrus king at radius 1, looking toward +z. His armor is ice from the glacier, each piece on a bone of its own, so
that it can burst off him. Under the helmet he wears a small knitted cap.
Use: python walrus.py <output folder>"""
from beast import *

# The bones. src/scene/bosses/walrus/bones.ts knows the same numbers. A pair counts left, right: the mirrored copy gets the next one.
CHEST, HIPS, TAIL, HEAD, JAW, TONGUE, PAD, _, EYE, _, LID, _, BROW, _, ARM, _, HAND, _, HIND, _, CAP, HELMET, SHOULDER, _, PLATE, BACK1, BACK2, BACK3 = range(28)
PAIRS = {PAD, EYE, LID, BROW, ARM, HAND, HIND, SHOULDER}

def on(a, b=0, share=0.0, glow=0.0):
    """Hangs a part on bone a. `share` (number or function of the places) goes to bone b."""
    def make(p): o = np.zeros((len(p), 4), F); o[:, 0], o[:, 1] = a, b; o[:, 2] = share(p) if callable(share) else share; o[:, 3] = glow; return o
    return make

NECK = vec(0, .14, .62)
WAY = norm(vec(0, .30, .95))  # from the chest to the head
def trunk_bones(p):
    """The barrel bends in three places: neck, hips and tail."""
    o = np.zeros((len(p), 4), F); z = p[:, 2]; neck = smooth(.52, .92, (p - vec(0, 0, 0)) @ WAY); hips = smooth(-.30, -.95, z); tail = smooth(-1.05, -1.6, z)
    front = z > -.3; o[:, 0] = np.where(front, CHEST, np.where(z > -1.05, CHEST, HIPS)); o[:, 1] = np.where(front, HEAD, np.where(z > -1.05, HIPS, TAIL)); o[:, 2] = np.where(front, neck * .8, np.where(z > -1.05, hips, tail)); o[:, 3] = smooth(-.14, .06, belly(p)); return o

TRUNK = [(1.02, .30, .30), (.86, .24, .53), (.62, .13, .74), (.34, .02, .90), (0, -.04, .97), (-.36, -.05, .95), (-.72, -.03, .82), (-1.06, .01, .62), (-1.38, .04, .42), (-1.68, .05, .26), (-1.92, .05, .17)]
FOLDS = ((.90, .53, .085), (.74, .665, .095), (.56, .79, .10))

def polygon(at, out, up, corners, thick, lean=.32):
    """A block of ice with flat sides. corners: (right, up) in turn around it. It is a little smaller in front."""
    at, out = vec(*at), norm(vec(*out)); up = norm(vec(*up) - out * dot(norm(vec(*out)), vec(*up))); right = np.cross(up, out); far = max(np.hypot(*c) for c in corners)
    def make(s):
        with s.group():
            s.add(ball(at, far * 1.3), "ice")
            s.cut(plane(at + out * thick, -out), None, .02); s.cut(plane(at - out * thick, out), None, .02)
            for i, (x, y) in enumerate(corners):
                u, v = corners[(i + 1) % len(corners)]; mid = at + right * (x + u) / 2 + up * (y + v) / 2; n = norm(right * (v - y) - up * (u - x)); n = n if dot(n, mid - at) > 0 else -n
                s.cut(plane(mid, -norm(n + out * lean)), None, .018)
                # A second, flatter cut takes the edge off, as if the ice had been split by hand.
                s.cut(plane(mid + out * thick * .55 - n * .02, -norm(n * .8 + out * (1 + .3 * (i % 2)))), None, .012)
    return make, right, up, far

def slab(b, name, at, out, up, corners, thick, bone, both=False, sides=12):
    make, right, up, far = polygon(at, out, up, corners, thick); at, out = vec(*at), norm(vec(*out))
    b.part(name, make, [at - out * thick, at + out * thick], [0, .10, .5, .74, .93, 1], sides, (far * 1.6, far * 1.6), up, (True, True), both=both, hide=9, reach=.03, zoom=1.25, rig=on(bone, glow=.16))

def crystal(b, name, base, tip, r, bone, both=False, bend=(0, 0, 0), sides=6):
    """An icicle that grew upward: waves run around it."""
    base, tip = vec(*base), vec(*tip); mid = mix(base, tip, .5) + vec(*bend)
    b.part(name, lambda s: s.add(tube([base, mid, tip], lambda t: r * (1 - t) ** .8 * (1 + .10 * np.sin(t * 26)) + .004, 26), "spike"), [base, mid, tip], [0, .28, .56, .82, 1], sides, (r * 2, r * 2), (0, 0, 1) if abs(norm(tip - base)[2]) < .8 else (0, 1, 0), (False, True), both=both, hide=9, reach=.03, zoom=1.1, rig=on(bone, glow=.26))

def head(b):
    def skull(s):
        s.add(ball((0, .46, 1.00), (.47, .43, .46)), "skin"); s.add(ball((0, .30, 1.24), (.36, .25, .26)), "skin", .16); s.add(ball((.27, .27, 1.12), (.22, .21, .24)), "skin", .14, both=True)
        s.add(limb((.10, .72, 1.27), (.36, .68, 1.14), .085, .075), "skin", .10, both=True)           # the brow bone
        s.add(ball((0, .42, 1.42), (.165, .12, .14)), "skin", .10)
        s.cut(ball((.235, .585, 1.36), (.135, .12, .12)), None, .06, both=True)                      # sockets
        s.cut(ball((0, .125, 1.30), (.185, .12, .20)), "gum", .03)
    b.part("head", skull, [(0, .50, 1.50), (0, .48, 1.1), (0, .42, .62)], [0, .05, .11, .18, .26, .34, .43, .53, .64, .76, .88, 1], 26, (.85, .85), (0, 1, 0), (True, False), level=(0, 0, -1), even=True, hide=.25, reach=.04, zoom=1.25, rig=on(HEAD))
    b.part("nose", lambda s: (s.add(ball((0, .435, 1.545), (.125, .080, .072)), "nose"), s.cut(ball((.050, .425, 1.612), (.026, .019, .03)), "dark", .015, both=True)), [(0, .435, 1.48), (0, .435, 1.64)], [0, .35, .7, 1], 12, (.2, .2), (0, 1, 0), (False, True), hide=9, reach=.03, zoom=1.2, rig=on(HEAD))
    b.eye((.235, .585, 1.300), .145, (.20, .02, .98), .30, side=14, under=.55); at = (.235, .585, 1.300)
    for l in b.l[-3:]: l.rig = on(EYE, glow=.34) if l.name == "eye" else on(LID) if l.name == "lid" else on(HEAD)
    # The pads of his mustache with dimples where the bristles grow.
    pad = vec(.165, .265, 1.475); dimples = [(x, y) for y, row in ((.085, 3), (.0, 4), (-.085, 3)) for x in (np.arange(row) - (row - 1) / 2) * .085]
    def pads(s):
        s.add(ball(pad, (.215, .175, .165)), "pad"); s.add(ball(pad + vec(.09, -.05, -.03), (.15, .14, .14)), "pad", .06)
        for x, y in dimples: q = pad + vec(x + .02, y, 0); s.cut(ball(q + vec(0, 0, .168 * np.sqrt(max(1 - (x / .23) ** 2 - (y / .185) ** 2, .1))), .011), "dark", .02)
    b.part("pad", pads, [pad - vec(0, 0, .14), pad + vec(.01, 0, .18)], [0, .25, .5, .72, .9, 1], 14, (.36, .36), (0, 1, 0), (False, True), both=True, hide=9, reach=.03, zoom=1.25, rig=on(PAD))
    # Bristles: few and thick, they hang like the mustache of an old general.
    for i, (x, y, long, side) in enumerate(((.03, -.11, .30, .10), (.12, -.10, .36, .34), (.19, -.06, .40, .62), (.215, .00, .38, .86), (.20, .06, .30, 1.0))):
        a = pad + vec(x, y, .07 - .03 * i); way = norm(vec(side, -.75 + .16 * i, .22 - .05 * i)); mid = a + way * long * .6 + vec(.03, .06, .02); end = a + way * long * 1.2 + vec(0, -.14, 0)
        b.part("bristle", lambda s: s.add(tube([a, mid, end], lambda t: .036 * (1 - t) ** .6 + .004, 14), "bristle"), [a, mid, end], [0, .3, .55, .8, 1], 4, (.08, .08), (0, 0, 1), (False, True), both=True, hide=9, reach=.01, zoom=.6, rig=on(PAD))
    brow = [(.055, .735, 1.47), (.18, .785, 1.49), (.33, .770, 1.41), (.48, .67, 1.25)]
    b.part("brow", lambda s: (s.add(tube(brow, lambda t: .066 * np.sin(np.pi * (.20 + t * .70)) + .012, 22, .8, (0, .3, 1), 7, .30, 2.0), "hair"),), brow, 9, 8, (.2, .2), (0, .3, 1), (True, True), both=True, hide=9, reach=.03, zoom=1.2, rig=on(BROW))
    # Tusks: the left one is whole, the right one broke in a fight long ago.
    for side, end in ((1, 1.0), (-1, .66)):
        line = curve([(side * .145, .20, 1.40), (side * .185, -.10, 1.50), (side * .225, -.46, 1.52), (side * .215, -.82, 1.42)], 40)[:int(40 * end)]; line = line[::3] if end == 1 else line[::2]; blunt = end < 1
        def tusk(s, line=line, blunt=blunt):
            s.add(tube(line, lambda t: .092 * (1 - .28 * t) if blunt else .092 * (1 - t ** 1.6 * .82), 28), "tusk")
            if blunt: s.cut(plane(line[-1] - vec(0, .005, 0), (-.35 * side, 1, .30)), "dark", .012)
        b.part("tusk", tusk, [*line[::2], line[-1] + norm(line[-1] - line[-2]) * (.02 if blunt else .015)], [0, .14, .3, .5, .7, .86, .95, 1], 9, (.18, .18), (0, 0, 1), (False, True), hide=9, reach=.02, zoom=.95, rig=on(HEAD, glow=.10))
    def jaw(s): s.add(ball((0, .075, 1.24), (.215, .105, .225)), "pad"); s.add(ball((0, .03, 1.34), (.12, .075, .10)), "pad", .06); s.cut(ball((0, .165, 1.25), (.165, .075, .185)), "gum", .02)
    b.part("jaw", jaw, [(0, .03, 1.48), (0, .04, 1.2), (0, .06, 1.0)], [0, .12, .3, .55, .8, 1], 14, (.36, .24), (0, -1, 0), (True, True), level=(0, 0, -1), hide=9, even=True, reach=.03, rig=on(JAW))
    b.part("tongue", lambda s: (s.add(ball((0, .115, 1.26), (.105, .035, .17)), "tongue"), s.cut(tube([(0, .155, 1.14), (0, .155, 1.44)], .010, 6), None, .03)), [(0, .115, 1.42), (0, .115, 1.09)], [0, .2, .5, .8, 1], 10, (.2, .1), (0, 1, 0), (True, True), level=(0, 0, -1), hide=9, even=True, reach=.02, rig=on(TONGUE))

def cap(b):
    """Knitted, with a thick rim and a bobble."""
    c = vec(0, .80, .92); up = norm(vec(0, 1, -.12))
    def knit(s):
        s.add(ball(c, (.40, .34, .40)), "wool"); s.cut(plane(c + up * .0, up), None, .02); s.add(ring(c + up * .035, up, .385, .068, 1.25), "rim", .015)
    b.part("cap", knit, [c - up * .04, c + up * .40], [0, .10, .2, .30, .42, .62, .82, .94, 1], 18, (.62, .62), (0, 0, 1), (False, True), level=up, hide=9, reach=.04, rig=on(CAP, glow=.04))
    d = c + up * .42; b.part("bobble", lambda s: s.add(ball(d, .125), "bobble"), [d - up * .12, d + up * .13], [0, .12, .3, .5, .7, .88, 1], 12, (.2, .2), (0, 0, 1), (True, True), hide=9, reach=.04, rig=on(CAP, glow=.06))

def armor(b):
    c = vec(0, .68, .92); up = norm(vec(0, 1, -.22))
    def helmet(s):
        with s.group():
            s.add(ball(c, (.60, .60, .585)), "ice"); s.cut(ball(c, (.52, .54, .51)), "deep")
            s.cut(plane(c + up * .19, up), None, .02)
            for i in range(9): a = (i + .5) / 9 * 2 * np.pi; n = vec(np.sin(a), .55 + .2 * (i % 2), np.cos(a)); s.cut(plane(c + norm(n) * (.555 + .012 * (i % 3)), -n), None, .012)
            s.cut(plane(c + up * .575, -up), None, .02)
            with s.group(.01):  # a heavy band with a point between the eyes
                s.add(ring(c + up * .225, up, .565, .085, 1.35), "band")
                s.add(box(c + up * .215 + vec(0, 0, .565), (.085, .16, .07), .02, axes(y=(0, 1, .1), z=(0, .1, 1)) @ turned(0, 0, np.pi / 4)), "band", .02)
    b.part("helmet", helmet, [c + up * .10, c + up * .60], [0, .06, .14, .26, .40, .52, .68, .86, 1], 18, (.95, .95), (0, 0, 1), (False, True), level=up, hollow=True, hide=9, reach=.05, zoom=1.2, rig=on(HELMET, glow=.16))
    gem = c + up * .225 + vec(0, .015, .655); b.part("gem", lambda s: s.add(box(gem, (.055, .055, .055), .012, turned(.6, .0, np.pi / 4)), "gem"), [gem - vec(0, 0, .05), gem + vec(0, 0, .09)], [0, .5, 1], 4, (.12, .12), (0, 1, 0), (False, True), hide=9, reach=.03, zoom=1.0, rig=on(HELMET, glow=.9))
    # His crown grew out of the ice: high in the middle, low at the sides.
    for a, tall, r in ((0, .66, .115), (.62, .46, .095), (-.62, .50, .095), (1.25, .36, .085), (-1.25, .32, .085), (2.2, .34, .085), (-2.2, .38, .085)):
        out = vec(np.sin(a), 0, np.cos(a) * .92); base = c + up * .33 + out * .47; crystal(b, "crown", base, base + up * tall + out * tall * .30, r, HELMET, bend=out * -.03)
    slab(b, "shoulder", (.80, .44, .20), (.80, .66, .24), (-.5, .8, .1), [(-.40, -.20), (-.34, .20), (0, .40), (.34, .22), (.42, -.18), (.04, -.38)], .13, SHOULDER, both=True)
    crystal(b, "spur", (.92, .55, .16), (1.40, 1.06, .02), .10, SHOULDER, both=True, bend=(.04, -.05, 0)); crystal(b, "spur", (.78, .66, -.02), (1.02, 1.12, -.20), .08, SHOULDER, both=True)
    slab(b, "plate", (0, -.46, .94), (0, -.50, .86), (0, 1, 0), [(-.50, .30), (0, .38), (.50, .30), (.40, -.18), (0, -.52), (-.40, -.18)], .115, PLATE)
    mark = vec(0, -.46, .94) + norm(vec(0, -.50, .86)) * .10; b.part("sign", lambda s: s.add(box(mark, (.115, .115, .055), .014, axes(y=(0, .86, .50), z=(0, -.50, .86)) @ turned(0, 0, np.pi / 4)), "gem"), [mark - norm(vec(0, -.50, .86)) * .05, mark + norm(vec(0, -.50, .86)) * .08], [0, .55, 1], 4, (.24, .24), (0, 1, 0), (False, True), hide=9, reach=.03, zoom=1.0, rig=on(PLATE, glow=.9))
    for i, (z, y, wide, tall, bone) in enumerate(((.16, .90, .50, .30, BACK1), (-.42, .90, .54, .33, BACK2), (-1.00, .64, .42, .30, BACK3))):
        out = norm(vec(0, 1, -.10 - .28 * i)); slab(b, "back", (0, y, z), out, (0, 0, 1), [(-wide, -tall * .6), (-wide * .8, tall * .7), (0, tall), (wide * .8, tall * .7), (wide, -tall * .6), (0, -tall * 1.15)], .12, bone)
        crystal(b, "fin", (0, y + .06, z), (.02 * (-1) ** i, y + .60 - .12 * i, z - .26), .125 - .012 * i, bone)

def build():
    b = Beast("walrus")
    def body(s):
        b.trunk(TRUNK, "skin", 1.05)
        s.add(ball((0, -.34, .42), (.60, .50, .46)), "skin", .22)                                    # chest
        s.add(ball((.62, .10, .36), (.30, .36, .34)), "skin", .20, both=True)                        # shoulders
        for d, r, t in FOLDS: s.add(ring(vec(0, .02, 0) + WAY * d, WAY, r - .07, t, 1.0), "skin", .07)
    b.part("body", body, [(0, .32, 1.0), (0, .18, .7), (0, 0, .2), (0, -.04, -.4), (0, .02, -1.1), (0, .05, -1.95)], [0, .035, .07, .105, .14, .175, .21, .25, .30, .35, .41, .47, .53, .59, .65, .71, .77, .83, .89, .94, .98, 1], 36, (1.5, 1.5), (0, 1, 0), (False, True), level=lambda t: norm(-WAY * (1 - smooth(.05, .40, t)) + vec(0, 0, -1) * smooth(.05, .40, t)), even=True, hide=.35, reach=.05, rig=trunk_bones)
    # Paddles with five long fingers in them.
    front, back_ = [(.66, .16, .42), (1.10, .16, .47), (1.52, .00, .42), (1.86, -.34, .30)], [(.60, -.46, .30), (.98, -.62, .30), (1.36, -.86, .26), (1.70, -.98, .20)]
    mid = [(mix(vec(*a), vec(*c), .5)) for a, c in zip(front, back_)]
    def paddle(s):
        a, c = curve(front, 14), curve(back_, 14); m = (a + c) / 2; half = length(a - c) / 2; s.add(tube(m, lambda t: np.interp(t, np.linspace(0, 1, 14), half) * (1 - .45 * smooth(.80, 1.0, t)), 26, .27, (.10, .15, 1)), "fin")
        for i in range(5):
            k = .08 + i * .20; line = [mix(a[j], c[j], .5 + (k - .5) * w) for j, w in ((3, .5), (7, .85), (11, 1.0), (13, 1.02))]; line.append(line[-1] + norm(line[-1] - line[-2]) * (.17 - .035 * abs(i - 1.5))); s.add(tube(line, lambda t: .070 + .018 * np.sin(t * np.pi) - .012 * t, 20, .9), "fin", .045)
            tip = line[-1] + vec(0, 0, .038); s.add(ball(tip, (.052, .052, .040)), "nail", .01)
    reach = lambda p: smooth(.95, 1.45, p[:, 0])
    b.part("arm", paddle, [*mid, mid[-1] + (mid[-1] - mid[-2]) * .62], [0, .16, .30, .43, .55, .66, .76, .84, .90, .95, .985, 1], 24, (.8, .30), (.10, .15, 1), (False, True), both=True, hide=9, reach=.04, rig=on(ARM, HAND, reach))
    b.fin("hind", [(.06, .10, -1.66), (.34, .12, -1.86), (.66, .10, -2.12), (.90, .06, -2.44)], [(.0, .0, -1.86), (.06, .02, -2.16), (.20, .0, -2.46), (.42, -.02, -2.66)], (.05, 1, .1), .13, rings=10, sides=12, both=True, rig=on(HIND))
    head(b); cap(b); armor(b); return b

def fingers(p):
    """Waves across a paddle or a tail fan: high on a finger, low between two."""
    x = np.abs(p[:, 0]); return np.where(p[:, 2] < -1.5, np.cos(np.arctan2(x + .05, -p[:, 2] - 1.3) * 21), np.cos(np.arctan2(p[:, 1] + .10, x - .1) * 22))

def cracks(p):
    """How far a place is from the next crack in the ice, and a number for its block."""
    a, a2, tone = cells(p + .05 * noise(p, .15, 6)[:, None], .30, 11); return a2 - a, tone

def skin(b):
    """Fine relief: folds that run around the neck, a hide like old leather, and the grain of ice and wool."""
    s = b.s; hide = [s.mat("skin"), s.mat("pad")]
    def f(p, m):
        o = np.zeros(len(p), F); k = np.isin(m, hide); q = p[k]; along = q @ WAY
        wave = np.sin(along * 34 + 1.6 * noise(q, .30, 3) + .8 * noise(q, .10, 5)); thick = smooth(.15, .75, along) * smooth(1.35, 1.0, q[:, 2]) + .35
        a, a2, _ = cells(q * vec(1, 1, .7), .085, 4); o[k] = .0055 * wave * thick + .009 * fbm(q, .09, 3, 7) + .006 * smooth(.02, .16, a2 - a)
        k = m == s.mat("fin"); o[k] = .012 * fingers(p[k]) + .004 * fbm(p[k], .05, 3, 2)
        k = np.isin(m, [s.mat("ice"), s.mat("band"), s.mat("spike")]); q = p[k]; o[k] = -.014 * smooth(.05, .0, cracks(q)[0]) + .006 * fbm(q, .13, 3, 9)
        k = np.isin(m, [s.mat("wool"), s.mat("rim")]); q = p[k]; ang = np.arctan2(q[:, 0], q[:, 2] - .92); o[k] = .013 * np.abs(np.sin(ang * 15)) * np.abs(np.sin(q[:, 1] * 34 + np.sin(ang * 30) * .7))
        k = m == s.mat("bobble"); o[k] = .022 * fbm(p[k], .035, 2, 3); k = m == s.mat("tusk"); o[k] = .003 * np.sin(np.arctan2(p[k][:, 2] - 1.45, p[k][:, 0]) * 9 + noise(p[k], .3, 2) * 3)
        return o
    return f

def belly(p):
    """Above 0 inside the soft patch of his belly. It is the place to shoot at, so its border is crisp and round."""
    return .74 - np.sqrt(p[:, 0] ** 2 + ((p[:, 2] + .10) / .98) ** 2) - 2 * smooth(-.30, -.05, p[:, 1]) + .025 * np.sin(np.arctan2(p[:, 0], p[:, 2] + .1) * 7)

def paint_of(b):
    L = lin; left = lambda p: p * np.where(p[:, :1] < 0, vec(-1, 1, 1), vec(1, 1, 1))
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .4, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud = fbm(p, .28, 3, 5); fine = fbm(p, .06, 3, 4)
        edge = smooth(-.034, -.012, s.field((p - n * .036).astype(F))[0])
        # Hide: cinnamon, dark along the back, rosy where it is thin.
        col = mix(L(0xb5653c), L(0x6b3226), smooth(.0, .85, y + .22 * cloud - .25 * smooth(.5, 1.2, z))[:, None]); col = mix(col, L(0xd98e66), smooth(.05, -.75, y + .2 * cloud)[:, None])
        col = mix(col, L(0xe07a5c), (smooth(.42, .10, length(left(p) - vec(.34, .34, 1.32))) * .6)[:, None]); along = p @ WAY; fold = np.sin(along * 34 + 1.6 * noise(p, .30, 3) + .8 * noise(p, .10, 5)); col = col * (1 + .22 * fine + .10 * fold * smooth(.15, .7, along))[:, None]
        a, _, t = cells(p + .03 * fine[:, None], .17, 31); col = np.where(((a < .30 * t) & (y > .1) & (z < .9))[:, None], col * .72, col)
        for q0, q1 in (((.50, .72, .55), (.72, .42, .70)), ((.42, .78, .50), (.66, .50, .70)), ((-.70, .52, .40), (-.88, .16, .52))):  # old scars, long healed
            q0, q1 = vec(*q0), vec(*q1); d = q1 - q0; h = clamp(((p - q0) @ d) / (d @ d)); col = mix(col, L(0xe9b394), (smooth(.024, .012, length(p - q0 - d * h[:, None])) * .8)[:, None])
        patch = belly(p); d = np.sqrt(p[:, 0] ** 2 + (z + .12) ** 2); warm = mix(L(0xe8a050), L(0xc8702e), smooth(.10, .74, d)[:, None]) * (1 + .10 * fine)[:, None]; warm = mix(warm, L(0x7a2c18), smooth(.095, .065, d)[:, None])
        col = np.where((patch > -.035)[:, None], L(0x8a4228), col); col = np.where((patch > 0)[:, None], warm, col)
        k = m == s.mat("skin"); c[k] = col[k]; g[k] = .45
        k = m == s.mat("pad"); c[k] = mix(L(0xe2a27c), L(0xc47a58), smooth(.0, .5, cloud + .3)[:, None])[k] * (1 + .15 * fine[k])[:, None]; g[k] = .5
        k = m == s.mat("fin"); f = fingers(p); far = np.where(z < -1.5, smooth(-1.7, -2.6, z), smooth(.8, 1.9, x)); c[k] = (mix(L(0xb0623e), L(0x6e3328), (far * .85)[:, None]) * (.80 + .28 * f + .15 * fine)[:, None])[k]
        # Ice: deep blue inside, pale at the edges, frost on all that looks up, dark cracks with a white rim.
        gap, tone = cracks(p); up = smooth(.35, .85, n[:, 1] + .25 * fbm(p, .10, 3, 8)); body = mix(L(0x2f86c8), L(0x9fe0f2), clamp(.35 + .5 * tone + .35 * cloud)[:, None]); body = mix(body, L(0xe8fbff), np.maximum(np.maximum(edge * .85, smooth(.13, .05, gap) * .6), up * .75)[:, None]); body = mix(body, L(0x174a86), smooth(.045, .02, gap)[:, None])
        k = m == s.mat("ice"); c[k] = body[k]; g[k] = (1 - .7 * up)[k]; k = m == s.mat("band"); c[k] = mix(L(0x1f62a8), L(0xc8f2fc), np.maximum(edge, up * .8)[:, None])[k]; g[k] = 1
        k = m == s.mat("spike"); c[k] = mix(L(0x3c94d2), L(0xf2fdff), smooth(.05, .85, share + .15 * cloud)[:, None])[k]; g[k] = 1
        k = m == s.mat("wool"); ang = np.arctan2(p[:, 0], z - .92); zig = np.abs(((ang * 7.5 / np.pi) % 1) - .5) * .09; stripe = np.abs(y - .985 - zig) < .032; c[k] = (np.where(stripe[:, None], L(0xf6ead2), L(0xc22f38)) * (.80 + .5 * np.abs(np.sin(y * 34)))[:, None])[k]; g[k] = .05
        k = np.isin(m, [s.mat("rim"), s.mat("bobble")]); c[k] = L(0xf6ead2) * (1 + .5 * fine[k])[:, None]; g[k] = .05
        k = m == s.mat("tusk"); c[k] = mix(L(0xb98a52), L(0xfff3d6), smooth(.02, .45, share + .1 * cloud)[:, None])[k] * (1 + .1 * fine[k])[:, None]; g[k] = .9
        for name, color, gl in (("gum", 0x4a1018, .7), ("dark", 0x2a1010, .3), ("deep", 0x123a66, .4), ("nose", 0x2c1518, 1), ("nail", 0xe6c79a, .8), ("tongue", 0xe0586a, .9), ("lid", 0x9a4e34, .4)): k = m == s.mat(name); c[k] = L(color); g[k] = gl
        k = m == s.mat("gem"); c[k] = mix(L(0x35c8ff), L(0xeaffff), edge[:, None])[k]; g[k] = 1
        k = m == s.mat("bristle"); c[k] = mix(L(0xe8c898), L(0xf4feff), smooth(.35, .75, share)[:, None])[k]; g[k] = .8  # frost at the ends
        k = m == s.mat("hair"); c[k] = mix(L(0xf4e6cc), L(0xc9ab86), smooth(-.2, .3, fine)[:, None])[k]; g[k] = .3
        j = m == s.mat("eye"); g[j] = 1
        if j.any(): c[j] = eye_paint(b, p[j], L(0xfbf3dc), L(0x2f8fd8), size=.74, pupil=.38)
        return c, g
    return paint

def icicle(b):
    """What he throws: a spear of ice, its point toward the swimmer (+z), about 2 long. It shares the picture of the body."""
    b.part("icicle", lambda s: (s.add(tube([(0, 0, -.95), (0, .02, 0), (0, 0, 1.15)], lambda t: (.40 * (1 - t) ** .75 + .004) * (1 + .10 * np.sin(t * 30)), 30), "spike"), s.cut(plane((0, 0, -.90), (.25, .1, 1)), "ice", .02)), [(0, 0, -.95), (0, .02, 0), (0, 0, 1.15)], [0, .06, .2, .42, .66, .86, 1], 7, (.9, .9), (0, 1, 0), (True, True), hide=9, reach=.05, rig=on(0, glow=.5))

def finish(b, extra, folder, name, size, quality):
    """One file with the body, its bones, the spear and two maps for both."""
    small = size // 8; w = wrap(b.l, b.s, size - small); color, relief = np.zeros((2, size, size, 4), F); relief[:] = (.5, .5, 1, 1); net = []
    # The body takes the large square, the spear a small one in the corner beside it.
    for q, side, at in ((b, size - small, 0), (extra, small, size - small)):
        w = w if q is b else wrap(q.l, q.s, side); c, r = bake.maps(w, q.s, paint_of(q), side, shade=.14, dark=.5); color[at:at + side, at:at + side], relief[at:at + side, at:at + side] = c, r; w.uv = (w.uv * side + at) / size
        d = parts(w, q.name, far=False)[0]; first = len(np.unique(w.tri)); r = d.pop("rig"); bone = np.zeros((len(r), 4), np.uint8); bone[:, :2] = np.round(r[:, :2]); pair = np.isin(bone, list(PAIRS)); pair[:first] = False; bone[pair] += 1
        weight, glow = np.zeros((2, len(r), 4), F); weight[:, 1] = np.round(clamp(r[:, 2]) * 255) / 255; weight[:, 0] = 1 - weight[:, 1]; glow[:, 0] = r[:, 3]; d.update(bone=bone, weight=weight, rig=glow); net.append(d)
    net[1]["like"] = net[0]["name"]; net[0]["images"] = (bake.picture(color, quality), bake.picture(bake.half(relief), 82, False)); print("  kB", bake.glb(f"{folder}/{name}.glb", net, press=True) // 1024)

if __name__ == "__main__":
    b = build(); b.s.skin = skin(b); spear = Beast("icicle"); icicle(spear)
    for l in b.l: l.s.skin = b.s.skin if l.name not in ("eye", "bristle", "nose", "tongue", "gem", "sign") else None
    finish(b, spear, sys.argv[1], "boss-walrus", int(sys.argv[2]) if len(sys.argv) > 2 else 1024, 80)
