"""Big Puff, the king of the reef, at radius 1 with his mouth toward +z. A reef grows on his head and stands there like a crown.
Use: python puffer.py <output folder>"""
from beast import *

# Kinds of parts. The shader in src/scene/bosses/puffer/body.ts knows the same numbers.
SKIN, HOLD, THORN, EYE, LID, BROW, SIDE, TAIL, CROWN, PRONG, _, TOOTH, THROAT = range(13)
def on(kind, at=(0, 0, 0)):
    """The kind of a part and the place where it is fixed, packed from -1 to 1."""
    row = np.array([kind / 16, *(np.array(at) / 2)], F); return lambda p: np.tile(row, (len(p), 1))

M = norm(vec(0, -.2, .98)); UP = norm(vec(0, 1, 0) - M * M[1]); GOLDEN = 2.39996
CROWN_AT = vec(0, .90, .14)
FINS = lambda p: np.where(np.abs(p[:, 0]) > .7, np.cos(np.arctan2(p[:, 1] + .04, np.abs(p[:, 0]) - .55) * 34), np.cos(np.arctan2(p[:, 1] - .05, -p[:, 2] - .35) * 40))

def build():
    b = Beast("puffer")
    def body(s):
        b.trunk([(1.00, -.17, .04), (.95, -.15, .27), (.86, -.12, .47), (.70, -.08, .67), (.42, -.02, .86), (.05, .01, .93), (-.35, .03, .80), (-.72, .05, .52), (-1.02, .07, .27), (-1.24, .08, .17), (-1.34, .08, .13)], "skin", 1.03)
        s.add(ball(M * .90, (.36, .27, .20)), "skin", .14); s.add(ball((.52, -.12, .60), (.34, .31, .33)), "skin", .20, both=True); s.add(ball((0, -.62, .52), (.50, .30, .42)), "skin", .20)
        s.add(limb((.14, .53, .80), (.66, .50, .58), .10, .12), "skin", .14, both=True); s.add(ball((.44, .16, .80), (.20, .07, .14), turned(0, .4, 0)), "skin", .08, both=True)
        s.cut(ball((.425, .31, .83), (.20, .19, .20)), None, .06, both=True); s.cut(limb(M * .15, M * 1.2, .02, .135), "gum", .03)
        s.cut(ball((.065, .10, 1.0), (.022, .014, .05)), "dark", .03, both=True)
        for z, r in ((-.02, .90), (-.16, .875)): s.cut(tube([(np.cos(a) * r * 1.03, np.sin(a) * r, z - .10 * np.cos(a * 2)) for a in np.linspace(-.25, .30, 6)], lambda t: .020 * np.sin(np.pi * clamp(t, .05, .95)), 12), "dark", .05, both=True)
    front = lambda t: .24 if t < .004 else .38 if t < .015 else 1.3  # the first loops stay under the lips
    b.part("body", body, [M * .955, M * .80, (0, -.06, .45), (0, .02, -.2), (0, .07, -.9), (0, .08, -1.36)], [0, .008, .022, .045, .08, .12, .16, .20, .24, .285, .33, .38, .43, .49, .55, .61, .67, .73, .79, .85, .91, .96, 1], 36, (front, front), (0, 1, 0), (False, True), level=lambda t: norm(-M * (1 - smooth(0, .25, t)) + vec(0, 0, -1) * smooth(0, .25, t)), hollow=True, hide=9, even=True, reach=.05, rig=on(SKIN))
    turn = lambda a, r, z=1.0: M * z + vec(np.cos(a), 0, 0) * r * 1.12 + UP * np.sin(a) * r
    def lips(s): s.add(tube([turn(a, .190, .985) for a in np.linspace(0, 2 * np.pi, 25)], lambda t: .082 + .014 * np.sin(t * 2 * np.pi) * np.abs(np.sin(t * 2 * np.pi)) + .007 * np.cos(t * 12 * np.pi), 60), "lip")
    b.part("lips", lips, [turn(a, .190, .985) for a in np.linspace(0, 2 * np.pi, 17)], 29, 11, (.17, .17), M, level=lambda t: norm(-vec(np.sin(t * 2 * np.pi) * 1.12, 0, 0) + UP * np.cos(t * 2 * np.pi)), hide=9, reach=.02, zoom=1.2, rig=on(SKIN))
    hole = Sculpt(); hole.add(limb(M * .15, M * 1.2, .02, .135), "throat"); b.l.append(Loft("throat", hole, [M * .99, M * .16], [0, .1, .22, .36, .52, .70, .86, .95, 1], 26, (.3, .3), (0, 1, 0), (False, True), level=-M, hide=9, zoom=1.7, inside=True, rig=on(THROAT)))
    for y, up, wide, tall in ((.105, -1, .098, .080), (-.110, 1, .080, .062)):  # the beak: two plates above, two below
        at = M * 1.0 + UP * y; tip = at + UP * up * tall
        def tooth(s): s.add(box(at + UP * up * tall * .35, (wide, tall * .75, .034), .030, axes(y=UP, z=M)), "tooth"); s.cut(box(tip + M * .034, (.006, tall * 1.3, .016), .004, axes(y=UP, z=M)), "gum", .006)
        b.part("tooth", tooth, [at - UP * up * tall * .30, tip + UP * up * .01], [0, .4, .75, .92, 1], 12, (wide * 1.6, .07), M, (False, True), hide=9, reach=.01, zoom=1.5, rig=on(TOOTH, M * .99 + UP * y * 1.5))
    b.eye((.425, .315, .800), .215, (.34, .04, .94), .40, side=18, under=.62); at = (.425, .315, .800)
    for l in b.l[-3:]: l.rig = on(EYE if l.name == "eye" else LID if l.name == "lid" else HOLD, at)
    brow = [(.16, .565, .915), (.38, .640, .900), (.60, .600, .775), (.74, .510, .62)]; b.part("brow", lambda s: (s.add(tube(brow, lambda t: .066 * np.sin(np.pi * (.14 + t * .74)) + .012, 24, .8, (0, .5, 1)), "brow"), [s.add(ball(vec(*curve(brow, 9)[i]) + vec(0, .05, .03), .030 + .010 * (i % 2)), "brow", .03) for i in (2, 4, 6)]), brow, 11, 9, (.16, .16), (0, .4, 1), (True, True), both=True, hide=9, reach=.03, rig=on(BROW, (.42, .60, .84)))
    fan = dict(across=(.3, .2, 1), thick=.10); b.fin("side", [(.80, .14, .22), (1.12, .38, .18), (1.40, .40, .02), (1.56, .26, -.16)], [(.80, -.22, .02), (1.06, -.36, -.08), (1.32, -.34, -.18), (1.52, -.16, -.25)], **fan, rings=11, sides=10, both=True, rig=on(SIDE, (.84, -.04, .10)))
    b.fin("dorsal", [(0, .74, -.34), (0, 1.02, -.52), (0, 1.16, -.74), (0, 1.14, -.98)], [(0, .42, -.76), (0, .64, -.88), (0, .86, -.98), (0, 1.04, -1.06)], thick=.10, rings=10, sides=10, rig=on(TAIL, (0, .60, -.52))); b.fin("anal", [(0, -.52, -.62), (0, -.72, -.78), (0, -.80, -.96)], [(0, -.30, -.86), (0, -.50, -.98), (0, -.72, -1.06)], thick=.08, rings=8, rig=on(TAIL, (0, -.42, -.70)))
    b.fin("tail", [(0, .20, -1.22), (0, .42, -1.42), (0, .60, -1.70), (0, .64, -1.96)], [(0, -.04, -1.22), (0, -.22, -1.46), (0, -.42, -1.72), (0, -.48, -1.94)], thick=.10, rings=10, sides=14, rig=on(TAIL, (0, .08, -1.26)))
    skinned = b.l[0].s
    for i in range(1, 84):
        h = 1 - (i / 84) * 2; a = i * GOLDEN; r = np.sqrt(1 - h * h); d = vec(r * np.cos(a), h, r * np.sin(a))
        if d[2] > .60 or d[2] < -.9 or (d[1] > .62 and d[2] > -.25): continue
        at = skinned.hit(d * 1.7, -d, 1.6); side = (0, 1, 0) if abs(d[1]) < .9 else (0, 0, 1)
        horn = Sculpt(); horn.add(tube([at - d * .05, at + d * .16, at + d * .42], lambda t: .082 * (1 - t) ** 1.25 + .003, 14), "thorn")  # of its own, so that a drawn-in thorn leaves no shade on the skin
        b.l.append(Loft("thorn", horn, [at - d * .02, at + d * .42], [0, .3, .65, 1], 5, (.12, .12), side, (False, True), hide=9, reach=.01, zoom=.45, rig=on(THORN, at)))
    for i, d in enumerate(((.62, .66, .30), (.80, .42, .30), (.74, .62, .05), (-.70, .60, .28), (-.85, .36, .20), (-.58, .72, -.05), (.86, .10, .42), (-.90, .16, .30))):
        d = norm(vec(*d)); at = skinned.hit(d * 1.7, -d, 1.6); R = (.075, .055, .060, .082, .050, .060, .042, .046)[i]
        def shell(s): s.add(limb(at - d * .02, at + d * R * .75, R, R * .52), "barnacle"); s.cut(plane(at + d * R * 1.05, -d), None, .012); s.cut(ball(at + d * R * 1.1, R * .42), "dark", .012)
        b.part("barnacle", shell, [at - d * .01, at + d * R * 1.2], [0, .35, .7, .9, 1], 9, (R * 1.5, R * 1.5), (0, 1, 0), (False, True), hide=9, reach=.02, zoom=.9, rig=on(HOLD, at))
    crown(b); return b

def crown(b):
    """Seven horns of golden coral around his head. Two of them break off, one after each lost stage."""
    C = CROWN_AT; b.part("crust", lambda s: (s.add(ball(C, (.40, .085, .33), turned(.12, 0, 0)), "crust"), [s.add(ball(C + vec(np.cos(a) * .32, .0, np.sin(a) * .25), .085), "crust", .06) for a in np.linspace(0, 6.28, 8)[:-1]]), [C - vec(0, .04, 0), C + vec(0, .2, 0)], [0, .1, .28, .55, 1], 20, (.6, .5), (0, 0, 1), level=(0, 1, 0), dome=.3, hide=9, reach=.03, rig=on(CROWN, C))
    horns = [(0, .27, .62, CROWN), (.92, .30, .46, CROWN), (-.92, .30, .50, PRONG), (1.85, .30, .40, PRONG + 1), (-1.85, .28, .36, CROWN), (2.75, .22, .50, CROWN), (-2.75, .22, .56, CROWN)]
    for i, (a, r, tall, kind) in enumerate(horns):
        out = vec(np.sin(a) * 1.15, 0, np.cos(a) * .85); base = C + out * r - vec(0, .05, 0); lean = out * (.20 + .10 * np.sin(i * 2.1)) ; bow = vec(np.cos(a), 0, -np.sin(a)) * .07 * (-1) ** i
        top = base + vec(0, tall, 0) + lean; mid = mix(base, top, .5) + bow - out * .05; thick = .075 + .03 * tall
        def horn(s, line=(base, mid, top), t0=thick): s.add(tube(line, lambda t: t0 * (1 - .62 * t) + .006 * np.sin(t * 40), 20), "coral"); s.add(ball(line[-1], t0 * .50), "tip", .02)
        b.part("horn", horn, [base, mid, top + norm(top - mid) * thick * .45], [0, .15, .32, .5, .68, .84, .92, .97, 1], 9, (thick * 1.6, thick * 1.6), (0, 0, 1) if abs(a) > .1 else (1, 0, 0), (False, True), hide=9, reach=.02, rig=on(kind, C))
        for j, share in enumerate((.42, .66) if tall > .45 else (.5,)):
            at = curve([base, mid, top], 21)[int(share * 20)]; way = norm(vec(np.cos(a), 0, -np.sin(a)) * (1 if j ^ (i % 2) else -1) + vec(0, 1.1, 0) + out * .3); end = at + way * tall * (.36 - .08 * j); knee = mix(at, end, .5) + (way - vec(0, 1, 0)) * .03; b.part("twig", lambda s: horn(s, (at, knee, end), thick * .62), [at, knee, end + way * thick * .28], [0, .3, .6, .84, .94, 1], 7, (thick, thick), out, (False, True), hide=9, reach=.015, rig=on(kind, C))

def leopard(p):
    """Spots that grow toward the back: above 0 inside, and a rim around them."""
    q = p * vec(1, 1, .92); a, b, t = cells(q + .05 * noise(q, .25, 3)[:, None], .30, 21); size = (.27 + .20 * t) * smooth(-.05, .30, p[:, 1]) * smooth(.92, .55, p[:, 2]); return size - a, t

def skin(b):
    def f(p, m):
        s = b.s; o = np.zeros(len(p), F); k = np.isin(m, [s.mat("skin"), s.mat("brow"), s.mat("lid")]); q = p[k]; low = smooth(.0, -.22, q[:, 1] - .10); a, _, _ = cells(q, .085, 3); wrinkle = fbm(q, .06, 3, 4)
        o[k] = .012 * low * smooth(.42, .08, a) + .0045 * wrinkle + .007 * smooth(-.03, .05, leopard(q)[0]) * (1 - low); k = m == s.mat("fin"); o[k] = .012 * FINS(p[k])
        k = np.isin(m, [s.mat("coral"), s.mat("crust")]); a, _, _ = cells(p[k], .055, 8); o[k] = .012 * smooth(.45, .15, a) - .010 * smooth(.14, .05, a); k = m == s.mat("barnacle"); o[k] = .008 * np.sin(noise(p[k], .02, 3) * 9); k = m == s.mat("lip"); o[k] = .005 * np.cos(np.arctan2(p[k] @ UP - M @ UP * .98, p[k][:, 0]) * 38); return o
    return f

def paint_of(b):
    L = lin
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .5, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = np.isin(m, [s.mat("skin"), s.mat("brow"), s.mat("lid")])
        cloud = fbm(p, .22, 3, 5); col = mix(L(0xe8741c), L(0xa83a14), smooth(.25, .95, y + .16 * cloud - .3 * smooth(-.2, -1, z))[:, None]); col = mix(col, L(0xf0a83a), smooth(.30, -.05, y + .10 * cloud)[:, None]); spot, tone = leopard(p); col = np.where((spot > -.045)[:, None], L(0xf2a43c), col); col = np.where((spot > 0)[:, None], mix(L(0x4a1238), L(0x7a1f4a), tone[:, None]), col)
        edge = y + .13 - .11 * np.cos(p[:, 0] * 2.4) - .15 * smooth(.2, .9, z) + .035 * np.sin(x * 8 + z * 4) + .05 * noise(p, .12, 7); a, _, _ = cells(p, .085, 3); belly = mix(L(0xf6e3bc), L(0xd9a878), smooth(.18, .42, a)[:, None]); col = np.where((edge < .028)[:, None], L(0xc65a20), col); col = np.where((edge < 0)[:, None], belly, col)
        blush = smooth(.26, .06, length(np.stack([x, y, z], 1) - vec(.64, -.04, .74))); col = mix(col, L(0xd84a3a), (blush * .65)[:, None]) * (1 + .22 * fbm(p, .06, 3, 4))[:, None]; c[k] = col[k]
        k = m == s.mat("brow"); c[k] = L(0x5a1838) * (1 + .5 * fbm(p[k], .05, 3, 2))[:, None]; k = m == s.mat("lid"); c[k] = L(0xa8401a) * (1 + .3 * fbm(p[k], .05, 3, 2))[:, None]
        k = m == s.mat("fin"); f = FINS(p); out = np.where(x > .7, (x - .85) / .65, np.where(z < -1.2, (-z - 1.28) / .62, (np.abs(y) - .55) / .50)); c[k] = (mix(mix(L(0x6a1c44), L(0xc23a3a), smooth(.0, .5, out + .05 * f)[:, None]), L(0xf6b03c), smooth(.55, .95, out + .06 * f)[:, None]) * (.80 + .24 * f)[:, None])[k]
        k = m == s.mat("lip"); c[k] = L(0xb8324a) * (1 + .25 * fbm(p[k], .05, 3, 3))[:, None]; g[k] = .8; k = m == s.mat("tooth"); c[k] = mix(L(0xf2e6c4), L(0xb98a4a), smooth(.3, .8, fbm(p[k], .08, 3, 5) + .3)[:, None]); g[k] = .9
        k = m == s.mat("throat"); d = p[k] @ M; ribs = .5 + .5 * np.sin(d * 62 + .8 * noise(p[k] * 1.0, .1, 3)); col = mix(L(0x7a0f2a), L(0xf0561a), smooth(.92, .55, d)[:, None]); col = mix(col, L(0xffc860), smooth(.60, .25, d)[:, None]); c[k] = col * (.60 + .55 * ribs)[:, None]; g[k] = .8
        for name, color, gl in (("gum", 0x5a0f22, .7), ("dark", 0x1c0710, .2)): k = m == s.mat(name); c[k] = L(color); g[k] = gl
        k = m == s.mat("thorn"); far = length(p[k] - vec(0, .02, 0)); c[k] = mix(L(0x7a2a1a), L(0xffe2a0), clamp(share[k] * 1.25)[:, None]); g[k] = .7; k = m == s.mat("barnacle"); c[k] = mix(L(0xd8d0bc), L(0x7a8a88), smooth(-.2, .5, fbm(p[k], .05, 3, 6))[:, None]); g[k] = .1
        k = m == s.mat("crust"); a, _, t = cells(p[k], .055, 8); c[k] = mix(L(0x8a3a5c), L(0x2f8a84), smooth(.3, .6, fbm(p[k], .2, 3, 9) + .3)[:, None]) * (.6 + .7 * smooth(.5, .1, a))[:, None]; g[k] = .15
        k = m == s.mat("coral"); a, _, t = cells(p[k], .055, 8); high = clamp((p[k][:, 1] - .86) / .62); col = mix(L(0x9a3f1a), L(0xf0a02a), smooth(0, .6, high)[:, None]); col = mix(col, L(0xffe6a0), smooth(.6, 1, high)[:, None]); c[k] = col * (.55 + .55 * smooth(.08, .30, a))[:, None]; g[k] = .25; k = m == s.mat("tip"); c[k] = L(0xffdc8a); g[k] = .3
        j = m == s.mat("eye"); g[j] = 1
        if j.any(): c[j] = eye_paint(b, p[j], L(0xf6ecc8), L(0x1f9a86), size=.70, pupil=.36)
        return c, g
    return paint

def thorn_ball():
    """What he throws: a dark ball of thorns with embers in its cracks."""
    b = Beast("spike"); ember = rig(light=lambda p: smooth(.80, .55, length(p)))
    b.part("core", lambda s: s.add(ball((0, 0, 0), .62), "core"), [(0, -.7, 0), (0, .7, 0)], [0, .12, .3, .5, .7, .88, 1], 11, (.8, .8), (0, 0, 1), (True, True), hide=9, rig=ember, reach=.05)
    for i in range(16):
        h = 1 - ((i + .5) / 16) * 2; a = i * GOLDEN; r = np.sqrt(1 - h * h); d = vec(r * np.cos(a), h, r * np.sin(a)); b.part("thorn", lambda s: s.add(tube([d * .45, d * .85, d * 1.30], lambda t: .20 * (1 - t) ** 1.1 + .004, 12), "thorn"), [d * .52, d * 1.30], [0, .45, 1], 5, (.3, .3), (0, 1, 0) if abs(h) < .9 else (0, 0, 1), (False, True), hide=9, reach=.02, zoom=.8, rig=ember)
    def paint(s, p, n, m, share, o): a, a2, _ = cells(p, .34, 5); crack = smooth(.10, .02, a2 - a); c = mix(L_(0x5a1420), L_(0xff8a2a), crack[:, None]); k = m == s.mat("thorn"); c[k] = mix(L_(0xe0541c), L_(0xfff0c0), clamp(share[k] * 1.3 - .15)[:, None]); return c, np.full(len(p), .5, F)
    L_ = lin; return b, paint

if __name__ == "__main__":
    b = build(); b.s.skin = skin(b)
    for l in b.l: l.s.skin = b.s.skin if l.name not in ("throat", "eye", "tooth", "thorn") else None
    b.name = "boss-puffer"; b.finish(sys.argv[1], paint_of(b), 1024, 84, shade=.12); b, paint = thorn_ball(); b.name = "boss-spike"; b.finish(sys.argv[1], paint, 128, 86)
