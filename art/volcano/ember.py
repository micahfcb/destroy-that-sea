"""The hot fish: a body of black plates with fire in the seams, and flames for fins. Use: python ember.py <output folder>

It must never look like the round, striped clown: blunt head with an underbite, a crest of single flames, a torn tail.
"""
import os
import sys

sys.path[:0] = [os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", d) for d in ("cast", "lib")]
from fish import *  # noqa: E402, F403  the tools of all fish

#: From the root of a flame to its tip.
FLAME = (0x6a0f0a, 0xd8300c, 0xff7a14, 0xffd45a)


def plates(p):
    """How near the next seam is (0 in it), and a number for each plate."""
    one, two, name = cells(p * vec(.75, 1, .85) + .05 * np.stack([noise(p, .3, 3), noise(p, .3, 5), noise(p, .3, 7)], 1), .19, 21)[:3]
    return two - one, name


def ember():
    b = Beast("volcano-ember")
    def body(s):
        b.trunk([(.50, -.06, .07), (.44, -.05, .17), (.33, -.02, .255), (.16, .02, .325), (-.04, .03, .325), (-.22, .02, .225), (-.36, .01, .125), (-.46, 0, .085), (-.54, 0, .07)], "skin", .80)
        s.add(ball((0, -.15, .36), (.17, .10, .17)), "skin", .06)
        s.add(ball((.13, .13, .30), (.075, .055, .12)), "skin", .05, both=True)
    b.part("body", body, [(0, -.07, .54), (0, -.02, .3), (0, .01, -.2), (0, 0, -.53)], [0, .03, .07, .12, .18, .25, .33, .42, .52, .62, .72, .82, .91, 1], 18, (.45, .45), (0, 1, 0), (True, True), level=(0, 0, -1), even=True, reach=.03)
    mouth(b, (0, -.105, .505), .075, .022, .020, .05)
    for side in (-1, 1): b.part("tooth", lambda s, x=side * .042: s.add(tube([(x, -.13, .505), (x * 1.05, -.085, .525), (x * 1.1, -.045, .52)], lambda t: .017 * (1 - t) ** .7 + .002, 10), "tooth"), [(side * .042, -.13, .50), (side * .046, -.045, .52)], [0, .5, 1], 5, (.04, .04), (0, 0, 1), (False, True), reach=.004, zoom=.8, rig=hold)
    def flame(name, root, tip, wide, bend, across=(1, 0, 0), both=False, move=None, thick=.045):
        """One tongue: broad at the root, bent, and thin at the tip."""
        root, tip, bend, wide = vec(*root), vec(*tip), vec(*bend), vec(*wide); mid = (root + tip) / 2 + bend
        b.fin(name, [root + wide, mid + wide * .85, mix(mid, tip, .6) + wide * .3, tip], [root - wide, mid - wide * .35, mix(mid, tip, .6) - wide * .12, tip - vec(0, .004, .006)], across, thick, both=both, rings=7, sides=8, rig=move)
    # The crest: five flames, the second one is the highest.
    for z, high, back, w in ((.24, .20, .10, .055), (.10, .33, .16, .075), (-.05, .28, .20, .07), (-.18, .20, .20, .055)):
        y = .30 - .9 * max(0, -.02 - z)
        flame("top", (0, y - .05, z), (0, y + high, z - back), (0, 0, w), (0, .02, .05), move=trail(.3, .1, -.4))
    flame("low", (0, -.27, .02), (0, -.50, -.16), (0, 0, .07), (0, -.02, .05), move=trail(.2, .1, -.4)); flame("low", (0, -.17, -.20), (0, -.36, -.40), (0, 0, .055), (0, -.02, .04), move=trail(.3, .0, -.5))
    for y, z, up, w in ((.05, -.98, .30, .05), (0, -.86, 0, .055), (-.05, -.94, -.28, .05)):
        flame("tail", (0, y, -.49), (0, up, z), (0, w, 0), (0, up * .18, 0), move=trail(.6, -.42, -.9))
    flame("arm", (.24, -.05, .10), (.56, .10, -.20), (.0, .075, .03), (.03, .06, .02), (.5, .1, .8), both=True, move=flap(.24, .5)); flame("arm", (.23, -.12, .06), (.46, -.20, -.20), (.0, .05, .03), (.03, .0, .0), (.5, .1, .8), both=True, move=flap(.24, .5))
    b.eye((.142, .060, .345), .078, (.74, .06, .66), .52, under=.4)

    def skin(p, m):
        seam, name = plates(p); on = m == b.s.mat("skin")
        return np.where(m == b.s.mat("fin"), .003 * noise(p * vec(1, 1, .4), .06, 4), on * (.022 * smooth(.0, .16, seam) + .010 * name + .004 * fbm(p, .06, 3, 4))).astype(F)
    def paint(s, p, n, m, share, o):
        L = lin; c, g = np.ones((len(p), 3), F) * .5, np.zeros(len(p), F); y, z = p[:, 1], p[:, 2]
        k = m == s.mat("skin"); seam, name = plates(p); hot = (1 - smooth(.03, .13, seam)) * (.55 + .45 * smooth(.35, -.2, y))
        col = mix(L(0x2a1d2c), L(0x6a4e58), np.clip(name * .7 + .5 * smooth(-.1, .3, y) - .1, 0, 1)[:, None]); col = mix(col, L(0xb89a94), (smooth(.10, .2, seam) * smooth(.12, .30, y) * .35)[:, None])
        fire = np.stack([np.interp(hot, (0, .4, .75, 1), [L(f)[i] for f in FLAME]) for i in range(3)], 1); c[k] = mix(col, fire, smooth(.05, .3, hot)[:, None])[k]; g[k] = hot[k]
        # The fire of a fin runs from a dark root to a bright tip.
        k = m == s.mat("fin"); x = np.abs(p[:, 0]); out = np.where(x > .14, (x - .22) / .32, np.where(z < -.48, (-z - .48) / .46, (np.abs(y) - .24) / .32)) + .16 * noise(p, .09, 8)
        fire = np.stack([np.interp(out, (0, .3, .65, 1), [L(f)[i] for f in FLAME]) for i in range(3)], 1); c[k] = fire[k]; g[k] = (.35 + .6 * smooth(0, .8, out))[k]
        c, _ = rest(b, s, p, m, c, np.zeros(len(p), F), lip=0x4a3038, lid=0x33242e, iris=0xff9a1e, white=0xffe07a, size=.90, pupil=.34)
        for part, power in (("eye", .55), ("dark", .5), ("tooth", .1)): g[m == s.mat(part)] = power
        c[m == s.mat("dark")] = L(0xe8480f); c[m == s.mat("tooth")] = L(0xf4dcc0)
        return c, g
    b.s.skin = skin
    for l in b.l:
        if l.name not in ("eye", "tooth"): setattr(l.s, "skin", skin)
    return b, paint


if __name__ == "__main__":
    b, paint = ember()
    b.finish(sys.argv[1], paint, 384, 80)
