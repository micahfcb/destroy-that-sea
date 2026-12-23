"""The four small fish. Use: python fish.py <output folder> clown|tang|puff|angler"""
from beast import *

def scales(p, size, k):
    """Overlapping scales seen from the side: 0 in the gaps, 1 on the round backs. Also a number for each scale."""
    v = p[:, 1] / size; u = -p[:, 2] / size * .8; best, tone = np.zeros(len(p), F), np.zeros(len(p), F)
    for row in (0, 1):
        r = np.round(v * 2 / 2 + row * .5 - .0) - row * .5; c = np.round(u - .5 * (row)) + .5 * row
        for d in (0, -1):
            du, dv = u - (c + d * 1.0) + .25, v - r; h = np.sqrt(np.maximum(1 - (du / .78) ** 2 - (dv / .62) ** 2, 0)); h = h * (du < .8); n = np.sin((c + d) * 12.99 + r * 78.2) * 43758.5; tone = np.where(h > best, n - np.floor(n), tone); best = np.maximum(best, h)
    return best * k, tone

def rays(p, root, count, deep=1.0):
    """Fine bones that fan out from a root, -1 to 1."""
    q = p - vec(*root); return np.cos(np.arctan2(q[:, 1], -q[:, 2]) * count) * deep

FANS = lambda p: np.where((np.abs(p[:, 0]) > .13), rays(p, (0, -.05, .24), 46), np.where(p[:, 2] < -.44, rays(p, (0, 0, -.30), 40), rays(p, (0, 0, .12), 58)))
flap = lambda a, b: rig(fin=lambda p: smooth(a, b, np.abs(p[:, 0])))
trail = lambda k, a=-.40, b=-.75: rig(trail=lambda p: -k * smooth(a, b, p[:, 2]))
hold = rig(trail=-.02)

def mouth(b, at, wide, tall, thick, deep=.05, only=None):
    """Two soft lips around a dark opening, with loops of their own."""
    at = vec(*at); z = vec(0, 0, 1)
    def make(s): s.add(ball(at - z * deep * .6, (wide * 1.25, tall * 1.5, deep)), "skin"); s.add(tube([at + vec(np.cos(a) * wide, np.sin(a) * tall, -abs(np.cos(a)) * wide * .35) for a in np.linspace(0, 2 * np.pi, 17)], thick, 40), "lip", thick * .8); s.cut(ball(at + z * thick, (wide * .75, tall * .55, thick * 2.2)), "dark", thick * .4)
    b.part("mouth", make, [at - z * deep * 1.2, at + z * thick * .4], [0, .3, .55, .74, .86, .94, 1], 16, (wide * 3, tall * 4), (0, 1, 0), (False, True), even=True, rig=hold, reach=.006, zoom=1.5)

def clown():
    b = Beast("fish-clown")
    def body(s):
        b.trunk([(.535, -.01, .04), (.47, 0, .135), (.36, .01, .225), (.18, .012, .315), (-.02, .01, .335), (-.22, .005, .265), (-.38, 0, .155), (-.50, 0, .10), (-.58, 0, .085)], "skin", .74)
        s.add(ball((.13, -.055, .32), (.085, .12, .13)), "skin", .07, both=True)
        s.cut(tube([(.20, .16, .235), (.245, .02, .175), (.21, -.15, .225)], .006, 14), "gill", .016, both=True); s.cut(ball((.145, .085, .375), (.05, .09, .09)), None, .03, both=True)
    b.part("body", body, [(0, -.03, .555), (0, 0, .3), (0, 0, -.2), (0, 0, -.575)], [0, .02, .05, .09, .14, .20, .26, .33, .41, .50, .60, .70, .79, .87, .94, 1], 18, (.42, .42), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02)
    mouth(b, (0, -.055, .545), .036, .020, .015)
    b.fin("top", [(0, .25, .26), (0, .44, .17), (0, .545, .02), (0, .56, -.12)], [(0, .20, -.27), (0, .32, -.33), (0, .42, -.35), (0, .49, -.31)], thick=.045, rings=9, sides=8)
    b.fin("low", [(0, -.24, .02), (0, -.38, -.08), (0, -.47, -.22)], [(0, -.16, -.28), (0, -.27, -.36), (0, -.40, -.38)], thick=.04, rings=7)
    b.fin("tail", [(0, .07, -.50), (0, .20, -.62), (0, .315, -.80), (0, .34, -.93)], [(0, -.03, -.54), (0, .04, -.74), (0, .15, -.88), (0, .28, -.97)], thick=.04, rig=trail(.4)); b.fin("tail", [(0, -.07, -.50), (0, -.20, -.62), (0, -.30, -.79), (0, -.33, -.91)], [(0, .03, -.54), (0, -.04, -.74), (0, -.15, -.87), (0, -.27, -.95)], thick=.04, rig=trail(.4))
    b.fin("arm", [(.205, -.03, .20), (.32, .01, .16), (.43, -.02, .04), (.47, -.06, -.04)], [(.20, -.15, .13), (.29, -.20, .02), (.38, -.18, -.06), (.45, -.11, -.09)], (.75, .1, .6), .030, both=True, rings=7, rig=flap(.2, .42))
    b.eye((.128, .080, .372), .088, (.80, .10, .60), .20, under=.62)
    def skin(p, m): body_ = (np.abs(p[:, 0]) > .02) & (p[:, 2] < .30) & (p[:, 2] > -.5); fins = m == b.s.mat("fin"); return np.where(fins, .0030 * FANS(p), .0045 * scales(p, .052, 1)[0] * body_ * (1 - smooth(.15, .32, p[:, 2]))).astype(F)
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .6, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = m == s.mat("skin"); h, tone = scales(p, .052, 1)
        red, wine, gold, cream, ink, sea = map(lin, (0xe83a5e, 0xa32a86, 0xffa63a, 0xffeec4, 0x3a1450, 0x35d0c4))
        col = mix(red, wine, smooth(.04, .34, y + .06 * noise(p, .10, 2))[:, None]); col = mix(col, gold, (smooth(-.04, -.30, y) * .85)[:, None]); col = col * (.82 + .22 * h + .16 * (tone - .5))[:, None]
        sash = np.abs(z - .05 - .11 * np.cos(y * 4.4)) - .080 - .012 * noise(p, .07, 6); col = np.where((sash < .022)[:, None], ink, col); col = np.where((sash < 0)[:, None], cream * (.86 + .16 * h)[:, None], col); c[k] = col[k]
        k = m == s.mat("fin")
        root = np.where(x > .13, (x - .2) / .25, np.where(z < -.5, (-z - .5) / .42, (np.abs(y) - .22) / .30)); f = FANS(p); fin = mix(red, gold, (smooth(.1, .7, root) * .8)[:, None]) * (.88 + .14 * f)[:, None]; fin = np.where((root > .72 + .04 * f)[:, None], ink, fin); fin = np.where((root > .78 + .04 * f)[:, None], sea, fin); c[k] = fin[k]
        return rest(b, s, p, m, c, g, lip=0xf0935e, lid=0xb8307a, iris=0x2f9fb8)
    return b, skin, paint

def rest(b, s, p, m, c, g, lip, lid, iris, white=0xf2eee2, **eye):
    for name, color, gloss in (("lip", lip, .7), ("dark", 0x22060f, .2), ("gill", 0x3a0f22, .2), ("lid", lid, .5)): j = m == s.mat(name); c[j] = lin(color); g[j] = gloss
    j = m == s.mat("eye"); c[j] = eye_paint(b, p[j], lin(white), lin(iris), **{**dict(size=.80, pupil=.46), **eye}) if j.any() else c[j]; g[j] = 1; return c, g

def tang():
    b = Beast("fish-tang")
    def body(s):
        b.trunk([(.60, -.055, .030), (.53, -.05, .072), (.44, -.03, .15), (.30, .0, .30), (.12, .02, .405), (-.08, .02, .425), (-.26, .01, .31), (-.40, 0, .15), (-.48, 0, .085), (-.56, 0, .075)], "skin", .39)
        s.add(ball((.07, -.02, .30), (.07, .16, .15)), "skin", .06, both=True)
        s.cut(tube([(.105, .17, .24), (.150, .02, .195), (.110, -.16, .23)], .005, 14), "gill", .014, both=True); s.cut(ball((.105, .075, .315), (.045, .085, .085)), None, .03, both=True)
    b.part("body", body, [(0, -.055, .605), (0, -.01, .3), (0, .01, -.1), (0, 0, -.555)], [0, .02, .05, .09, .14, .19, .25, .32, .40, .49, .58, .67, .76, .84, .92, 1], 18, (.30, .52), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02)
    mouth(b, (0, -.062, .600), .022, .015, .012, .04)
    b.fin("sail", [(0, .34, .20), (0, .60, .08), (0, .84, -.20), (0, .97, -.58), (0, .99, -.90)], [(0, .22, -.32), (0, .40, -.40), (0, .60, -.56), (0, .80, -.76), (0, .95, -.95)], thick=.04, rings=11, rig=trail(.25, -.2, -.9)); b.fin("keel", [(0, -.32, .12), (0, -.54, 0), (0, -.74, -.26), (0, -.82, -.60)], [(0, -.20, -.32), (0, -.37, -.40), (0, -.56, -.52), (0, -.76, -.68)], thick=.036, rings=9, rig=trail(.25, -.2, -.7))
    b.fin("tail", [(0, .06, -.49), (0, .19, -.60), (0, .29, -.76), (0, .35, -.92)], [(0, -.02, -.52), (0, .05, -.68), (0, .15, -.78), (0, .31, -.95)], thick=.034, rig=trail(.4)); b.fin("tail", [(0, -.06, -.49), (0, -.19, -.60), (0, -.29, -.76), (0, -.35, -.92)], [(0, .02, -.52), (0, -.05, -.68), (0, -.15, -.78), (0, -.31, -.95)], thick=.034, rig=trail(.4))
    b.fin("arm", [(.135, -.02, .16), (.25, .03, .10), (.35, .02, -.02), (.39, -.02, -.10)], [(.13, -.12, .09), (.22, -.15, 0), (.31, -.12, -.09), (.37, -.06, -.14)], (.75, .1, .6), .026, both=True, rings=7, rig=flap(.13, .34))
    b.eye((.084, .076, .318), .080, (.90, .08, .43), .18, under=.62)
    def skin(p, m): fins = m == b.s.mat("fin"); return np.where(fins, .0026 * FANS(p), .0032 * scales(p, .042, 1)[0] * (1 - smooth(.20, .36, p[:, 2])) * (p[:, 2] > -.48)).astype(F)
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .6, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = m == s.mat("skin"); h, tone = scales(p, .042, 1); f = FANS(p)
        lemon, amber, violet, pale, ink, lilac = map(lin, (0xffcf24, 0xf5922a, 0x5a30c8, 0xfff2b8, 0x24125a, 0xa98cff))
        col = mix(lemon, amber, smooth(.05, .42, y + .05 * noise(p, .1, 2))[:, None]); col = mix(col, pale, smooth(-.05, -.36, y)[:, None]) * (.84 + .20 * h + .14 * (tone - .5))[:, None]
        wob = .012 * noise(p, .08, 4); band = np.minimum(np.abs(z - .295 + y * .22 + .05 * np.cos(y * 5)) - .062, np.abs(z + .15 - y * .14 - .05 * np.cos(y * 4)) - .082) + wob; col = np.where((band < .012)[:, None], ink, col); col = np.where((band < 0)[:, None], violet * (.8 + .5 * h)[:, None], col); c[k] = np.where((z > .50 + .02 * noise(p, .05, 1))[:, None], lilac, col)[k]
        k = m == s.mat("fin"); root = np.where(x > .13, (x - .15) / .24, np.where((z < -.5) & (np.abs(y) < .36), (-z - .5) / .42, (np.abs(y) - .30) / .62)); fin = mix(amber, violet, smooth(.25, .85, root + .05 * f)[:, None]) * (.86 + .16 * f)[:, None]; c[k] = np.where((root > .90)[:, None], lilac, fin)[k]
        return rest(b, s, p, m, c, g, lip=0x8f72e0, lid=0x6a3fd0, iris=0xd84a86, white=0xf4ecc8)
    return b, skin, paint

GOLDEN = 2.39996
def puff(name="fish-puff", top=0x46b886, high=0x1f8478, belly=0xfaf0d2, dot_=0x0c3436, fin_=0xe0963a, edge=0xc24a26, *, companion=False):
    b = Beast(name)
    def body(s):
        b.trunk([(.435, .0, .05), (.385, .005, .155), (.28, .012, .25), (.08, .02, .305), (-.12, .015, .275), (-.28, .01, .175), (-.42, .01, .090), (-.54, .01, .065)], "skin", .98)
        if companion: s.cut(ball((0, -.029, .505), (.072, .056, .081)), "skin", .009)
        s.add(ball((.17, .13, .25), (.09, .075, .10)), "skin", .05, both=True); s.add(ball((.16, -.05, .30), (.09, .08, .09)), "skin", .06, both=True); s.cut(ball((.185, .125, .285), (.05, .085, .085)), None, .03, both=True)
    b.part("body", body, [(0, 0, .45), (0, .01, .2), (0, .01, -.2), (0, .01, -.535)], [0, .03, .08, .14, .20, .26, .33, .41, .50, .60, .70, .79, .87, .94, 1], 20, (.45, .45), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, mid=(2, 1) if companion else (2, 2))
    def lips(s):
        s.add(ball((0, -.03, .42), (.105, .080, .08)), "skin")
        s.add(ring((0, -.03, .475), (0, .1, 1), .058, .026), "lip", .02)
        s.cut(ball((0, -.03, .52), (.052, .030, .06)), "dark", .012)
        s.add(box((0, -.012, .470), (.030, .014, .012), .005), "tooth", .002)
        if not companion: s.add(box((0, -.047, .468), (.028, .012, .012), .005), "tooth", .002)
    b.part("lips", lips, [(0, -.03, .33), (0, -.03, .52)], [0, .25, .5, .68, .80, .88, .95, 1], 16, (.17, .15), (0, 1, 0), (False, True), even=True, rig=hold, reach=.008, zoom=1.3)
    for i in range(1, 34):
        h = 1 - (i / 34) * 2; a = i * GOLDEN; r = np.sqrt(1 - h * h); d = vec(r * np.cos(a), h, r * np.sin(a))
        if d[2] > .72 or d[2] < -.93: continue
        at = vec(0, .02, 0) + d * .02; b.part("thorn", lambda s: s.add(tube([at, at + d * .07, at + d * .145], lambda t: .030 * (1 - t) ** 1.3 + .0015, 10), "thorn"), [at, at + d * .14], [0, .45, 1], 4, (.05, .05), (0, 1, 0) if abs(d[1]) < .9 else (0, 0, 1), (False, True), reach=.004, zoom=.5, hide=9, rig=lambda p, d=d: np.tile(np.array([d[0], d[1], d[2] / 2, -.001], F), (len(p), 1)))
    b.fin("top", [(0, .24, -.10), (0, .34, -.18), (0, .40, -.29)], [(0, .15, -.30), (0, .23, -.36), (0, .35, -.38)], thick=.034, rings=6, rig=trail(.2)); b.fin("low", [(0, -.18, -.18), (0, -.26, -.25), (0, -.31, -.34)], [(0, -.10, -.32), (0, -.17, -.37), (0, -.27, -.40)], thick=.032, rings=6, rig=trail(.2))
    b.fin("tail", [(0, .075, -.49), (0, .10, -.60), (0, .16, -.70), (0, .185, -.79)], [(0, -.065, -.49), (0, -.09, -.60), (0, -.15, -.70), (0, -.175, -.79)], thick=.030, rings=7, sides=10, rig=trail(.5))
    b.fin("arm", [(.27, .05, .10), (.38, .11, .06), (.47, .08, -.03), (.51, .03, -.10)], [(.26, -.09, .02), (.35, -.12, -.05), (.44, -.08, -.12), (.49, -.02, -.14)], (.7, .1, .65), .028, both=True, rings=7, rig=flap(.26, .42))
    b.eye((.168, .120, .272), .092, (.70, .14, .70), .22, under=.62)
    def skin(p, m): fins = m == b.s.mat("fin"); sk = m == b.s.mat("skin"); a, _, _ = cells(p, .040, 3); return np.where(fins, .0026 * FANS(p), np.where(sk, .0045 * smooth(.55, .1, a) + .0015 * fbm(p, .02, 2, 4), 0)).astype(F)
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .5, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; k = m == s.mat("skin"); L = lin
        col = mix(L(top), L(high), smooth(.02, .30, y + .05 * noise(p, .1, 2))[:, None]); a, a2, t = cells(p * vec(1, 1, .9), .105, 11); spots = (a < .20 + .16 * t) & (y > .0 + .04 * noise(p, .06, 1)) & (z < .22); col = np.where(((a < .26 + .17 * t) & (y > .02) & (z < .24))[:, None], L(top) * (1.08 if companion else 1.5), col); col = np.where(spots[:, None], L(dot_), col)
        line = y + .055 - .02 * np.sin(z * 9) + .015 * noise(p, .05, 7); col = np.where((line < 0)[:, None], L(belly), col); blush = smooth(.10, .02, length(np.stack([x, y, z], 1) - vec(.215, -.045, .315))); c[k] = mix(col, L(0xd9604e), (blush * .7)[:, None])[k]
        k = m == s.mat("fin"); f = FANS(p); root = np.where(x > .2, (x - .27) / .24, np.where(z < -.5, (-z - .5) / .30, (np.abs(y) - .18) / .20)); c[k] = (np.where((root > .70 + .05 * f)[:, None], L(edge), mix(L(fin_), L(edge), (smooth(.2, .8, root) * .5)[:, None])) * (.86 + .16 * f)[:, None])[k]
        k = m == s.mat("thorn"); far = length(p - vec(0, .02, 0)); c[k] = mix(L(belly), L(0xe8a02c), smooth(.06, .13, far)[:, None])[k]; k = m == s.mat("tooth"); c[k] = L(0xf4eedc); return rest(b, s, p, m, c, g, lip=0xc96381 if companion else 0xd9705a, lid=high, iris=0x7a4fd0)
    return b, skin, paint

def angler():
    b = Beast("fish-angler"); glow = rig(light=1, trail=-.02)
    def body(s):
        b.trunk([(.40, .075, .10), (.30, .06, .215), (.12, .035, .315), (-.08, .02, .30), (-.24, .01, .20), (-.40, .01, .105), (-.55, .01, .065)], "skin", .92)
        s.add(ball((0, .13, .30), (.21, .13, .15)), "skin", .08); s.add(limb((.09, .225, .37), (.22, .235, .22), .040, .045), "skin", .05, both=True); s.cut(ball((0, -.105, .38), (.235, .115, .30)), "gum", .02); s.cut(ball((.18, .150, .315), (.05, .08, .08)), None, .03, both=True)
        for i in range(5): z = .10 - i * .115; s.add(ball(((.262, .285, .255, .175, .105)[i], .055 - i * .010, z), .021 - i * .002), "light", .006, both=True)
    b.part("body", body, [(0, .10, .42), (0, .08, .2), (0, .02, -.1), (0, .01, -.545)], [0, .03, .07, .12, .18, .24, .31, .39, .47, .56, .65, .74, .83, .92, 1], 20, (.45, .45), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03)
    b.l[-1].rig = rig(light=lambda p: (b.l[0].s.field(p)[1] == b.s.mat("light")) * 1.0)
    jaw = rig(jaw=lambda p: smooth(.0, .15, p[:, 2]))
    def under(s): s.add(ball((0, -.185, .26), (.285, .145, .315)), "skin"); s.add(ball((0, -.17, .50), (.15, .08, .09)), "skin", .08); s.cut(ball((0, -.055, .335), (.215, .105, .245)), "gum", .018); s.add(ball((0, -.150, .30), (.10, .035, .16)), "tongue", .03)
    b.part("jaw", under, [(0, -.20, .59), (0, -.24, .3), (0, -.20, -.04)], [0, .03, .08, .15, .24, .35, .48, .62, .76, .88, 1], 18, (.42, .28), (0, -1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, rig=jaw)
    for i in range(6):
        a = .13 + i * .30; big = (1.0, .6, 1.15, .65, .9, .55)[i]; out = vec(np.sin(a), 0, np.cos(a)); p = vec(.235, 0, 0) * out[0] + vec(0, -.105, .325 + .245 * out[2]); tip = p + vec(0, .155 * big, 0) + out * .02
        b.part("tooth", lambda s: s.add(tube([p - vec(0, .03, 0), mix(p, tip, .5) + out * .014, tip], lambda t: .022 * (1 - t) ** .7 + .002, 10), "tooth"), [p - vec(0, .02, 0), tip], [0, .5, 1], 4, (.04, .04), out, (False, True), both=True, reach=.004, zoom=.8, hide=.05, rig=rig(jaw=1))
        if i < 5: a += .15; out = vec(np.sin(a), 0, np.cos(a)); p = vec(.20, 0, 0) * out[0] + vec(0, .005, .285 + .15 * out[2]); tip = p + vec(0, -.10 * big, 0); b.part("tooth", lambda s: s.add(tube([p + vec(0, .03, 0), mix(p, tip, .5), tip], lambda t: .018 * (1 - t) ** .7 + .002, 10), "tooth"), [p + vec(0, .02, 0), tip], [0, .5, 1], 4, (.04, .04), out, (False, True), both=True, reach=.004, zoom=.8, hide=.05)
    b.fin("top", [(0, .24, -.06), (0, .40, -.16), (0, .48, -.32), (0, .47, -.44)], [(0, .13, -.32), (0, .25, -.38), (0, .36, -.46), (0, .43, -.50)], thick=.034, rings=7, rig=trail(.2)); b.fin("tail", [(0, .07, -.49), (0, .20, -.60), (0, .28, -.76), (0, .28, -.88)], [(0, -.07, -.49), (0, -.12, -.66), (0, -.18, -.76), (0, -.22, -.84)], thick=.034, sides=10, rig=trail(.5))
    b.fin("arm", [(.26, -.04, .03), (.37, .01, -.02), (.47, -.02, -.12), (.51, -.07, -.21)], [(.24, -.16, -.05), (.33, -.18, -.13), (.42, -.15, -.21), (.49, -.10, -.25)], (.7, .1, .65), .028, both=True, rings=7, rig=flap(.26, .42))
    stalk = [(0, .29, .20), (0, .50, .17), (0, .64, .30), (0, .62, .50), (0, .53, .615)]; b.part("stalk", lambda s: s.add(tube(stalk, lambda t: .026 - .015 * t, 20), "skin"), stalk, 10, 7, (.05, .05), (1, 0, 0), rig=hold, reach=.006); b.part("lamp", lambda s: (s.add(ball((0, .46, .63), (.066, .078, .066)), "light"), s.add(ball((0, .535, .625), (.032, .026, .032)), "skin", .01)), [(0, .565, .625), (0, .378, .63)], [0, .12, .25, .4, .55, .7, .85, .95, 1], 12, (.12, .12), (0, 0, 1), (True, True), rig=glow, reach=.006)
    b.eye((.180, .155, .300), .080, (.60, .08, .78), .42)
    def skin(p, m): fins = m == b.s.mat("fin"); sk = m == b.s.mat("skin"); return np.where(fins, .003 * FANS(p), np.where(sk, .005 * fbm(p, .05, 4, 4) + .004 * smooth(.35, .1, cells(p, .07, 3)[0]), 0)).astype(F)
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .65, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; L = lin; k = m == s.mat("skin"); cl = fbm(p, .12, 3, 5)
        col = mix(L(0x4a2f6e), L(0x1d1338), smooth(-.02, .26, y + .1 * cl)[:, None]); col = mix(col, L(0x7c3f6e), smooth(-.08, -.28, y)[:, None]); col = np.where((cells(p, .07, 3)[0] < .16)[:, None], L(0x8a5f9e), col); c[k] = (col * (1 + .25 * cl)[:, None])[k]
        k = m == s.mat("fin"); f = FANS(p); root = np.where(x > .2, (x - .25) / .26, np.where(z < -.5, (-z - .5) / .38, (y - .22) / .26)); c[k] = (mix(L(0x3c2460), L(0x2f9f9a), smooth(.35, 1, root + .06 * f)[:, None]) * (.85 + .2 * f)[:, None])[k]
        for name, color, gl in (("light", 0x8ff5e2, .6), ("gum", 0x7c1f38, .8), ("tongue", 0xa8485e, .8), ("tooth", 0xe4ecd8, .9)): j = m == s.mat(name); c[j] = L(color); g[j] = gl
        return rest(b, s, p, m, c, g, lip=0x5a2f5e, lid=0x2a1a4a, iris=0x9fd03a, white=0x1a1626, size=.92, pupil=.30)
    return b, skin, paint

MAKE = {"clown": clown, "tang": tang, "puff": puff, "angler": angler}
def make(name): b, skin, paint = MAKE[name](); b.s.skin = skin; [setattr(l.s, "skin", skin) for l in b.l if l.name not in ("eye", "tooth", "thorn", "lamp")]; return b, paint
if __name__ == "__main__": b, paint = make(sys.argv[2]); b.finish(sys.argv[1], paint, 512, 84)
