"""The three friends beside the swimmer. They are seen from close by and all the time, so each has big calm eyes, a smile and a clear outline.
turtle: a dome of amber plates, slow flippers. dolphin: a smooth blue arrow. puffer: the pink cousin of the small puffer in the sea.
Use: python pets.py <output folder> turtle|dolphin|puffer [size of the picture]"""
from pack import *
from fish import FANS, flap, hold, puff, rest, trail

# The plates of the shell: a row along the back and four on each side, as places (x, z).
PLATES = np.array([(0, .36), (0, .17), (0, -.05), (0, -.27), (0, -.46), *[(k * x, z) for k in (1, -1) for x, z in ((.21, .29), (.27, .06), (.26, -.17), (.19, -.37))]], F)
def scute(p):
    """How far inside its plate each place lies (0 in the gap), a number for the plate, and the direction from its middle."""
    q = np.stack([p[:, 0], p[:, 2]], 1); d = np.sqrt(((q[:, None] - PLATES[None]) ** 2).sum(2)); i = d.argmin(1); two = np.sort(d, 1); v = q - PLATES[i]; return two[:, 1] - two[:, 0], np.sin(i * 7.1) * .5 + .5, np.arctan2(v[:, 1], v[:, 0]), two[:, 0]

def turtle():
    b = Beast("pet-turtle"); round_ = np.linspace(0, 2 * np.pi, 41)
    b.part("shell", lambda s: (s.add(ball((0, .0, -.05), (.445, .335, .535)), "shell"), s.cut(plane((0, -.045, 0), (0, 1, 0)), "belly", .03)), [(0, .09, .49), (0, .10, .2), (0, .10, -.3), (0, .08, -.59)], [0, .03, .09, .17, .26, .36, .46, .56, .66, .75, .84, .92, .97, 1], 22, (.62, .42), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03, rig=hold, hide=.05, mid=(2, 1))
    # The rim is a row of soft knobs, turned up a little at the sides.
    rim = [(.465 * np.sin(a), -.020 + .018 * np.sin(a) ** 2, -.05 + .555 * np.cos(a)) for a in round_]
    b.part("rim", lambda s: s.add(tube(rim, lambda t: .046 + .008 * np.abs(np.sin(t * np.pi * 22)), 200, .80, (0, 1, 0)), "rim"), rim, 33, 6, (.09, .08), (0, 1, 0), reach=.02, rig=hold, hide=.06)
    b.part("plate", lambda s: s.add(ball((0, -.055, -.05), (.375, .105, .475)), "belly"), [(0, -.07, .43), (0, -.07, -.53)], [0, .05, .15, .3, .5, .7, .85, .95, 1], 14, (.55, .2), (0, 1, 0), (True, True), level=(0, 0, -1), reach=.02, rig=hold, hide=.03)
    def head(s):
        s.add(limb((0, -.005, .30), (0, .06, .50), .115, .105), "skin"); s.add(ball((0, .095, .565), (.155, .140, .165)), "skin", .06); s.add(ball((0, .045, .675), (.088, .075, .085)), "skin", .05); s.add(ball((.082, .030, .600), (.078, .066, .080)), "skin", .04, both=True)
        s.cut(tube([(.0, .009, .742), (.049, .009, .739), (.090, .018, .700), (.116, .036, .651)], lambda t: .0035 + .0025 * np.sin(t * np.pi), 20), "smile", .007, both=True)     # the smile
        s.cut(ball((.022, .078, .752), (.008, .009, .014)), "dark", .006, both=True); s.cut(ball((.130, .108, .630), (.05, .085, .085)), None, .03, both=True)
    b.part("head", head, [(0, .035, .775), (0, .06, .6), (0, .05, .45), (0, -.01, .28)], [0, .03, .08, .15, .23, .32, .41, .50, .60, .72, .86, 1], 20, (.30, .30), (0, 1, 0), (True, False), level=(0, 0, -1), even=True, reach=.015, rig=hold, zoom=1.3)
    b.eye((.112, .108, .612), .088, (.72, .12, .69), .16, under=.70)
    b.fin("arm", [(.24, -.03, .38), (.44, .01, .46), (.68, -.01, .38), (.92, -.06, .10)], [(.24, -.05, .12), (.42, -.04, .16), (.62, -.05, .12), (.88, -.07, .0)], (0, 1, 0), .075, both=True, rings=11, sides=8, rig=flap(.24, .80), zoom=1.2)
    b.fin("leg", [(.19, -.05, -.32), (.33, -.05, -.40), (.43, -.07, -.58)], [(.10, -.05, -.46), (.22, -.06, -.58), (.36, -.08, -.69)], (0, 1, 0), .060, both=True, rings=8, rig=rig(fin=lambda p: .6 * smooth(.15, .6, np.abs(p[:, 0]))))
    b.part("tail", lambda s: s.add(limb((0, -.03, -.52), (0, -.045, -.70), .055, .014), "skin"), [(0, -.03, -.54), (0, -.045, -.715)], [0, .5, .85, 1], 7, (.09, .09), (0, 1, 0), (False, True), reach=.01, rig=hold)
    def skin(p, m):
        gap, _, _, mid = scute(p); a, a2, _ = cells(p, .062, 5); shell = m == b.s.mat("shell"); soft = np.isin(m, [b.s.mat("skin"), b.s.mat("fin")])
        return np.where(shell, .014 * smooth(.0, .055, gap) + .0022 * np.sin(mid * 190) * smooth(.02, .06, gap), np.where(soft, .0030 * smooth(.02, .22, a2 - a), 0)).astype(F)
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .55, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; L = lin; soft = fbm(p, .09, 3, 4)
        gap, tone, a, mid = scute(p); ray = np.sin(a * 9 + tone * 20 + 3 * noise(p, .10, 8)); k = m == s.mat("shell")
        col = mix(L(0x2f9a68), L(0x1d6f5c), (tone * .8)[:, None]); col = mix(col, L(0xf0b04a), (smooth(.22, .92, ray + .38 * soft) * smooth(.0, .06, gap) * .63)[:, None]); col = mix(col, L(0xa8e08a), (smooth(.07, .0, mid) * .55)[:, None]); col = mix(col, L(0x0f3a34), smooth(.028, .008, gap)[:, None]); c[k] = (col * (1 + .15 * soft)[:, None])[k]; g[k] = .85
        k = m == s.mat("rim"); knob = np.abs(np.sin(np.arctan2(p[:, 0], z + .05) * 11)); c[k] = mix(L(0x55402a), L(0xbd8b45), (smooth(.04, .48, knob) * (.7 + .3 * n[:, 1]) + .12 * soft)[:, None])[k]; g[k] = .65
        cel, cel2, t = cells(p, .062, 5); edge_ = cel2 - cel; under = smooth(-.01, -.06, y - .03 * (z > .45) + .02 * soft)
        k = np.isin(m, [s.mat("skin"), s.mat("fin")]); col = mix(L(0xc2d896), mix(L(0x5fb45e), L(0x3c8f58), t[:, None]), smooth(.05, .20, edge_)[:, None]); down = np.where(m == s.mat("fin"), smooth(.1, -.4, n[:, 1]), under); col = mix(col, L(0xf6eccb), (down * .92)[:, None]); blush = smooth(.075, .015, length(np.stack([x, y, z], 1) - vec(.140, .035, .640))); c[k] = mix(col, L(0xf08a6a), (blush * .55)[:, None])[k]
        k = m == s.mat("belly"); seam = np.minimum(np.abs(p[:, 0]), np.abs(((z + .05) * 5.2 + .5) % 1 - .5) / 5.2); c[k] = mix(L(0xc99a52), L(0xf8ecc4), smooth(.004, .016, seam)[:, None])[k]
        c[m == s.mat("smile")] = L(0x76533d)
        return rest(b, s, p, m, c, g, lip=0xf0b48a, lid=0x4fa45c, iris=0x6a4a1c, size=.86, pupil=.60)
    return b, skin, paint

def dolphin():
    b = Beast("pet-dolphin"); EYE = (.158, .042, .420)
    def body(s):
        b.trunk([(.60, .0, .055), (.54, .015, .125), (.42, .03, .182), (.22, .022, .226), (-.02, .02, .216), (-.26, .02, .158), (-.48, .03, .098), (-.66, .04, .058), (-.76, .042, .038)], "skin", .90)
        s.add(ball((0, .090, .490), (.112, .092, .118)), "skin", .06); s.add(tube([(0, -.030, .50), (0, -.048, .65), (0, -.040, .800)], lambda t: .092 - .048 * t, 20, .72, (0, 1, 0)), "skin", .035); s.add(ball((.105, -.030, .465), (.070, .065, .090)), "skin", .05, both=True)
        s.cut(tube([(.0, -.056, .836), (.040, -.053, .797), (.058, -.052, .705), (.083, -.049, .600), (.122, -.039, .534)], lambda t: .003 + .002 * np.sin(t * np.pi), 24), "smile", .006, both=True)
        s.cut(ball((0, .256, .30), (.020, .014, .012)), "dark", .008); s.cut(ball((.180, .044, .432), (.045, .075, .080)), None, .03, both=True)
    b.part("body", body, [(0, -.040, .845), (0, -.03, .65), (0, .02, .4), (0, .02, 0), (0, .03, -.5), (0, .042, -.755)], [0, .02, .05, .09, .13, .17, .205, .24, .28, .33, .39, .46, .54, .62, .70, .78, .86, .94, 1], 20, (.34, .34), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.02, mid=(2, 1))
    b.eye(EYE, .072, (.84, .10, .53), .18, under=.66)
    b.fin("top", [(0, .20, .13), (0, .32, .04), (0, .41, -.08), (0, .435, -.20)], [(0, .18, -.15), (0, .27, -.135), (0, .35, -.165), (0, .42, -.225)], thick=.050, rings=9)
    b.fin("arm", [(.14, -.09, .29), (.26, -.15, .24), (.37, -.20, .12), (.43, -.225, -.01)], [(.13, -.11, .12), (.23, -.16, .07), (.33, -.20, .01), (.42, -.23, -.04)], (.45, 1, 0), .042, both=True, rings=9, rig=flap(.14, .42))
    b.fin("fluke", [(0, .042, -.62), (.12, .045, -.69), (.24, .050, -.79), (.325, .055, -.92)], [(0, .042, -.80), (.09, .045, -.825), (.20, .050, -.865), (.315, .055, -.94)], (0, 1, 0), .046, both=True, rings=9, root=.0); b.l[-1].even = False
    def skin(p, m): return (.0008 * fbm(p, .03, 2, 3)).astype(F)
    def paint(s, p, n, m, share, o):
        c, g = np.ones((len(p), 3), F) * .5, np.full(len(p), .80, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; L = lin; soft = fbm(p, .16, 3, 4); deep, blue, pale, white = map(L, (0x1f5a9c, 0x3f8fd0, 0xa4d8f0, 0xfaf8ee)); k = m == s.mat("skin")
        cape = y - .075 + .055 * np.cos((z + .06) * 6.0) + .012 * soft; col = mix(blue, deep, smooth(-.02, .05, cape)[:, None]); blaze = smooth(.035, .0, np.abs(y - .005 - .16 * (-z - .02) * (z < 0) + .02 * np.sin(z * 8)) - .018) * smooth(-.62, -.20, z) * smooth(.34, .12, z); col = mix(col, pale, (blaze * .85)[:, None])     # a dark cape, and a pale brush stroke along the flank
        low = y + .052 - .045 * np.sin(z * 5 + .4) + .008 * soft; low = np.where(z > .50, y + .052, low); col = mix(col, white, smooth(.012, -.006, low)[:, None]); ring_ = length(np.stack([x, y, z], 1) - vec(*EYE)); col = mix(col, deep * .8, (smooth(.108, .085, ring_) * .75)[:, None])
        blush = smooth(.070, .015, length(np.stack([x, y, z], 1) - vec(.150, -.040, .465))); col = mix(col, L(0xf59a9a), (blush * .60)[:, None]); c[k] = (col * (1 + .08 * soft)[:, None])[k]
        k = m == s.mat("fin"); tip = np.maximum(smooth(.30, .45, y), np.maximum(smooth(.28, .45, x) * (z > -.3), smooth(.16, .34, x) * (z < -.5))); col = mix(deep, blue, (tip * .8)[:, None]); col = np.where(((n[:, 1] < -.2) & (z < .35) & (y < .1))[:, None], mix(blue, pale, .5), col); c[k] = (col * (1 + .10 * soft)[:, None])[k]
        c[m == s.mat("smile")] = L(0x35537d)
        return rest(b, s, p, m, c, g, lip=0x9fd0e8, lid=0x2a68ac, iris=0x3a2a5a, size=.86, pupil=.62)
    return b, skin, paint

def puffer(): return puff("pet-puffer", top=0xff86bf, high=0xd8489a, belly=0xfff2dc, dot_=0x8e2272, fin_=0xffc24a, edge=0xff7a3c, companion=True)

def three(make):
    """The same beast for all its steps: the sculpt, its relief and its paint."""
    made = []; return lambda: (made.append(make()), made[-1][0])[1], lambda s: made[-1][1], lambda b: made[-1][2]
MAKE = {"turtle": three(turtle), "dolphin": three(dolphin), "puffer": three(puffer)}
if __name__ == "__main__":
    make, skin, paint = MAKE[sys.argv[2]]; b = make(); b.s.skin = skin(b.s); pack(b, sys.argv[1], paint(b), int(sys.argv[3]) if len(sys.argv) > 3 else 512, 82, plain=("eye", "thorn"))
