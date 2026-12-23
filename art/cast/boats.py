"""Three boats, seen mostly from below: hull, keel, rudder and propeller carry the picture. The bow points to +z, the water line is y = 0.
What swims past them has worked for years: paint wears off at the edges, weed hangs at the water line, barnacles sit where nobody scrubs.
Use: python boats.py <output folder> fisher|sail|speed [size of the picture]"""
from pack import *

SPIN = rig(trail=1); STILL = rig()

def cube(b, name, at, half, mat, edge=.04, turn=None, zoom=1.0, both=False, more=None):
    """A box with rounded edges. Its corners stay corners in the light shapes too."""
    at, h = vec(*at), vec(*half); T = turn if turn is not None else np.eye(3, dtype=F); x, y = h[0] * 1.5, h[1] * 1.5; spokes = [(-x, -y), (0, -y), (x, -y), (x, 0), (x, y), (0, y), (-x, y), (-x, 0), (-x, -y)]
    def make(s):
        s.add(box(at, half, edge, turn), mat)
        if more: more(s)
    e = min(edge / h[2] * .5, .2); b.part(name, make, [at - T[2] * h[2] * .999, at + T[2] * h[2] * .999], [0, e * .5, e, .5, 1 - e, 1], 8, (float(h[0]), float(h[1])), T[1], (True, True), spokes=spokes, reach=.05, zoom=zoom, hide=.05, both=both, rig=STILL, level=T[2])

def ending(line, r, rings):
    """Shares for a round bar: full thickness right behind both ends, then even steps."""
    e = min(r * .8 / float(np.sum(np.linalg.norm(np.diff(np.array(line, float), axis=0), axis=1))), .12); return [0, e, *np.linspace(e, 1 - e, max(rings - 2, 2))[1:-1], 1 - e, 1]

def rope(b, name, line, r, mat, sides=6, rings=8, both=False, flat=1.0, face=(0, 1, 0), ends=True, zoom=1.0, rig=STILL):
    if ends: b.part(name, lambda s: s.add(tube(line, r, 30, flat, face), mat), line, ending(line, r(.5) if callable(r) else r, rings), sides, ((lambda t: (r(t) if callable(r) else r) * 1.8, lambda t: (r(t) if callable(r) else r) * 1.8 * flat)), face, (True, True), both=both, reach=.04, zoom=zoom, hide=.04, rig=rig); return
    b.part(name, lambda s: s.add(tube(line, r, 30, flat, face), mat), line, rings, sides, ((lambda t: (r(t) if callable(r) else r) * 1.8, lambda t: (r(t) if callable(r) else r) * 1.8 * flat)), face, (ends, ends), both=both, reach=.04, zoom=zoom, hide=.04, rig=rig)

def screw(b, y, z, r, blades=3, mat="brass"):
    """Broad twisted blades around a hub at (0, y)."""
    for i in range(blades):
        a = i / blades * 2 * np.pi + .3; out = vec(np.cos(a), np.sin(a), 0); round_ = vec(-np.sin(a), np.cos(a), 0); face = norm(vec(0, 0, 1) + round_ * .75)
        line = [vec(0, y, z) + out * r * k + round_ * r * s + vec(0, 0, -.10 * k * k * r) for k, s in ((.10, 0), (.40, .03), (.75, .07), (1.0, .16))]
        b.part("blade", lambda s: s.add(tube(line, lambda t: r * (.13 + .27 * np.sin(np.pi * clamp(t * .80 + .10)) ** 1.2) * np.sqrt(np.maximum(1 - np.maximum((t - .80) / .20, 0) ** 2, .02)), 20, .13, face), mat), line, [0, .15, .35, .55, .75, .90, .97, 1], 8, (r * .62, r * .12), face, (False, True), reach=.03, hide=.05, rig=SPIN)
    b.part("hub", lambda s: (s.add(limb((0, y, z + .22), (0, y, z - .10), r * .20, r * .19), mat), s.add(ball((0, y, z - .16), (r * .15, r * .15, r * .32)), mat, .03)), [(0, y, z + .30), (0, y, z - .32)], [0, .1, .3, .5, .7, .85, 1], 10, (r * .4, r * .4), (0, 1, 0), (True, True), reach=.03, hide=.05, rig=SPIN)

def growth(b, l, places, seed, r=(.040, .092), clump=6, wide=.18):
    """Barnacles in clumps on a loft. places: a point outside and the way to the boat."""
    rng = np.random.default_rng(seed)
    for at, way in places:
        for _ in range(clump):
            q = vec(*at) + rng.normal(size=3).astype(F) * wide * (1 - np.abs(norm(vec(*way)))); p = l.s.hit(q, way, 4); k = r[0] + (r[1] - r[0]) * rng.random() ** 2; out = -norm(vec(*way))
            for s in (b.s, l.s): s.add(limb(p - out * k * .4, p + out * k * .6, k, k * .62), "lime", k * .2, both=True); s.cut(ball(p + out * k * 1.1, k * .42), "hole", k * .1, both=True)

def hull(b, rows, flat, deck, stern, stem, line, more=None, sides=30, places=(), seed=3, clump=6):
    """rows: (z, y, half height) from the bow to the stern. deck: (height, where it is lowest, how fast it rises). stem: (height, z, how wide the bow opens, how far it leans). line: heights of the middle."""
    def make(s):
        b.trunk(rows, "hull", flat); s.cut(plane((0, deck[0], deck[1]), (0, -1, 0), deck[2], (0, 0, 1)), "deck", .02); s.cut(plane((0, stem[0], stem[1]), (-1, stem[2] * stem[3], -stem[2])), "hull", .06, both=True); s.cut(plane((0, 0, stern[0]), (0, stern[1], 1)), "stern", .05)
        if more: more(s)
    top, end = min(rows[0][0] + .02, stem[1] + stem[3] * (line[0] - stem[0]) - .05), stern[0]; z = np.linspace(0, 1, 7); b.part("hull", make, [(0, float(np.interp(k, z, line)), top + (end - top) * float(k)) for k in z], [0, .012, .035, .07, .12, .18, .25, .33, .42, .51, .60, .69, .78, .86, .93, .985, 1], sides, (2.4, 2.4), (0, 1, 0), (True, True), level=(0, 0, -1), reach=.07, even=True, hide=.06, mid=(2, 2), rig=STILL)
    b.hull = b.l[-1]; growth(b, b.hull, places, seed, clump=clump)
def shell(b, z, y, off=0.0):
    """The place on the left side of the hull at this height."""
    q = b.hull.s.hit((4, y, z), (-1, 0, 0), 8); return vec(q[0] + off, y, z)
def band(b, name, zs, y, r, mat, off=0.0, **more): rope(b, name, [shell(b, z, y(z) if callable(y) else y, off) for z in zs], r, mat, both=True, rings=12, **more)

# ---------------------------------------------------------------- fisher: round, wooden, tired and trusty
def fisher():
    b = Beast("boat-fisher"); rows = [(4.62, 1.22, .05), (4.30, 1.02, .40), (3.60, .76, .86), (2.50, .52, 1.30), (1.00, .36, 1.60), (-.60, .30, 1.66), (-2.20, .33, 1.58), (-3.50, .44, 1.36), (-4.80, .62, 1.10)]
    rail = lambda z: .86 + .034 * (z + 1) ** 2
    hull(b, rows, 1.0, (.62, -1, .032), (-4.42, -.12), (1.12, 4.70, .64, .40), (.95, .45, .05, -.10, -.10, -.05, .10), sides=32, seed=4, places=[((.25, -4, 2.2), (0, 1, 0)), ((.55, -4, .5), (0, 1, 0)), ((.3, -4, -1.6), (0, 1, 0)), ((.75, -4, -2.7), (0, 1, 0)), ((3, -.45, -3.4), (-1, 0, 0)), ((3, -.35, 1.6), (-1, 0, 0)), ((3, -.7, -.6), (-1, 0, 0))])
    rope(b, "keel", [(0, 1.66, 4.84), (0, 1.12, 4.66), (0, .48, 4.28), (0, -.14, 3.58), (0, -.82, 2.48), (0, -1.28, 1.05), (0, -1.43, -.5), (0, -1.45, -2.2), (0, -1.44, -3.9)], .14, "beam", sides=8, rings=16, flat=.62, face=(1, 0, 0)); growth(b, b.l[-1], [((.3, -1.40, z), (-1, 0, 0)) for z in (1.2, -.8, -2.6)], 9, clump=5)
    cube(b, "wood", (0, -1.12, -2.62), (.075, .34, 1.02), "beam", .05, zoom=.7)
    band(b, "bilge", (2.2, 1.0, -.4, -1.8, -2.9), -.78, .055, "beam", .02); band(b, "strake", (4.30, 3.6, 2.5, 1.0, -.8, -2.6, -4.3), lambda z: .34 + .026 * (z + 1) ** 2, .075, "beam")
    line = [shell(b, z, .56 + .030 * (z + 1) ** 2) + vec(.0, .16, 0) for z in (4.42, 3.8, 2.7, 1.2, -.6, -2.4, -3.9)]; line[0][0] = .06; line[-1] = line[-1] + vec(-.05, .06, -.46)
    b.part("wall", lambda s: (s.add(tube(line, .20, 40, .32, (1, 0, .12)), "side"), s.add(tube([p + vec(0, .20, 0) for p in line], .070, 40), "beam", .01)), line, ending(line, .15, 14), 8, (.14, .36), (0, 1, 0), (True, True), both=True, reach=.05, hide=.05, rig=STILL)
    cube(b, "board", (0, 1.10, -4.33), (1.12, .24, .055), "side", .03, zoom=.7)
    # The stern gear, best seen by a swimmer.
    rope(b, "shaft", [(0, -.72, -3.1), (0, -.85, -3.95)], .085, "iron", rings=3, sides=8); b.part("bracket", lambda s: s.add(tube([(0, -.72, -3.72), (0, -1.50, -3.86)], .16, 8, .30, (1, 0, 0)), "iron"), [(0, -.72, -3.72), (0, -1.50, -3.86)], 4, 6, (.08, .3), (0, 0, 1), reach=.03, rig=STILL)
    screw(b, -.85, -4.16, .56)
    b.fin("rudder", [(0, .10, -4.52), (0, -.60, -4.55), (0, -1.46, -4.60)], [(0, .10, -4.80), (0, -.60, -5.02), (0, -1.46, -5.06)], thick=.10, mat="beam", rings=8, rig=STILL); rope(b, "post", [(0, 1.05, -4.50), (0, -1.50, -4.58)], .055, "iron", rings=4)
    # Above the water: a wheelhouse with light in it, a mast, and the work of the day.
    b.part("house", lambda s: (s.add(box((0, 1.36, -.95), (.86, .78, 1.02), .10), "house"), s.cut(box((0, 1.64, .08), (.64, .25, .06), .05), "pane", .01), s.cut(box((.87, 1.62, -.72), (.05, .24, .50), .04), "pane", .01, both=True), s.cut(box((0, 1.34, -1.98), (.30, .56, .04), .04), "beam", .01)), [(0, 1.36, .08), (0, 1.36, -1.98)], [0, .03, .06, .5, .94, .97, 1], 8, (.9, .8), (0, 1, 0), (True, True), spokes=[(-1.3, -1.2), (0, -1.2), (1.3, -1.2), (1.3, 0), (1.3, 1.2), (0, 1.2), (-1.3, 1.2), (-1.3, 0), (-1.3, -1.2)], reach=.09, hide=.05, rig=STILL, level=(0, 0, -1), zoom=.8)
    cube(b, "roof", (0, 2.20, -.86), (1.04, .075, 1.26), "roof", .05, zoom=.6); rope(b, "funnel", [(.36, 2.2, -1.5), (.36, 3.02, -1.56)], .15, "iron", 8, 4, zoom=.7)
    rope(b, "mast", [(0, .7, 1.45), (0, 2.2, 1.45), (0, 3.55, 1.40)], lambda t: .095 - .035 * t, "beam", 7, 5, zoom=.7); rope(b, "boom", [(0, 1.7, 1.5), (0, 2.6, 2.7), (0, 3.15, 3.55)], .05, "beam", 6, 4, zoom=.6); rope(b, "stay", [(0, 3.45, 1.4), (0, 3.15, 3.5), (0, 1.75, 4.75)], .018, "iron", 4, 4, zoom=.5)
    b.part("lamp", lambda s: s.add(ball((0, 3.62, 1.40), .13), "lamp"), [(0, 3.50, 1.40), (0, 3.75, 1.40)], [0, .2, .5, .8, 1], 8, (.2, .2), (0, 0, 1), (True, True), reach=.02, rig=STILL)
    for x, z, c, k in ((-.62, -3.2, "crate0", .30), (.40, -3.05, "crate1", .33), (.05, -3.72, "crate0", .27)): cube(b, "crate", (x, .90 + k * .3, z), (k, k * .72, k * .85), c, .03, turned(0, x * .5, 0), .6)
    for z in (-2.5, -.7, 1.1): q = shell(b, z, .42, .10); b.part("tire", lambda s: s.add(ring(q, (1, 0, 0), .25, .095), "rubber"), [q + .25 * vec(0, np.cos(a), np.sin(a)) for a in np.linspace(0, 2 * np.pi, 17)], 11, 6, (.17, .17), (1, 0, 0), both=True, reach=.02, hide=.09, zoom=.6, rig=STILL)
    return b

# ---------------------------------------------------------------- sail: slim and clean, on a deep blade with lead at its foot
def sail():
    b = Beast("boat-sail"); rows = [(4.58, .86, .04), (4.15, .72, .28), (3.25, .50, .58), (1.85, .30, .86), (.30, .20, .97), (-1.40, .22, .91), (-3.00, .36, .70), (-4.70, .56, .44)]
    hull(b, rows, 1.34, (.58, -.8, .020), (-4.30, .30), (.86, 4.60, .56, .45), (.80, .35, .05, -.05, .0, .15, .35), sides=28, seed=6, clump=4, places=[((.3, -4, 1.4), (0, 1, 0)), ((.25, -4, -2.2), (0, 1, 0)), ((3, -.30, -.6), (-1, 0, 0))])
    b.part("keel", lambda s: (s.add(tube([(0, -.55, -.10), (0, -1.30, -.28), (0, -2.02, -.42)], lambda t: 1.02 - .30 * t, 20, .11, (1, 0, 0)), "keel"), s.add(tube([(0, -2.04, .98), (0, -2.08, .10), (0, -2.06, -1.25)], lambda t: .245 * np.sin(np.pi * clamp(.10 + t * .86)) ** .6, 24), "lead", .05)), [(0, -.55, -.10), (0, -1.30, -.28), (0, -2.06, -.40)], [0, .2, .45, .68, .84], 14, (.14, 1.35), (0, 0, 1), reach=.05, hide=.05, rig=STILL); blade = b.l[-1]
    b.part("bulb", lambda s: s.add(tube([(0, -2.04, .98), (0, -2.08, .10), (0, -2.06, -1.25)], lambda t: .245 * np.sin(np.pi * clamp(.10 + t * .86)) ** .6, 24), "lead"), [(0, -2.04, 1.04), (0, -2.08, .10), (0, -2.06, -1.32)], [0, .04, .12, .25, .42, .6, .78, .92, 1], 12, (.35, .35), (0, 1, 0), (True, True), reach=.04, rig=STILL); growth(b, blade, [((.8, -1.0, .1), (-1, 0, 0)), ((.8, -1.55, -.5), (-1, 0, 0))], 12, clump=4)
    b.fin("rudder", [(0, -.02, -3.62), (0, -.60, -3.68), (0, -1.26, -3.84)], [(0, -.02, -4.22), (0, -.62, -4.18), (0, -1.26, -4.14)], thick=.11, mat="keel", rings=8, rig=STILL)
    line = [shell(b, z, .53 + .019 * (z + .8) ** 2) + vec(-.02, .10, 0) for z in (4.30, 3.5, 2.3, .8, -.9, -2.6, -3.8)]; line[0][0] = .05; line[-1] = line[-1] + vec(-.05, .05, -.46)
    b.part("wall", lambda s: (s.add(tube(line, .12, 40, .30, (1, 0, .12)), "side"), s.add(tube([p + vec(0, .12, 0) for p in line], .055, 40), "beam", .01)), line, ending(line, .1, 14), 8, (.12, .24), (0, 1, 0), (True, True), both=True, reach=.05, hide=.05, rig=STILL)
    band(b, "strake", (4.2, 3.3, 1.9, .3, -1.4, -3.0, -4.2), lambda z: .42 + .016 * (z + .8) ** 2, .035, "gold", .0, zoom=.7)
    cube(b, "house", (0, .82, .62), (.58, .24, 1.05), "house", .14, zoom=.8, more=lambda s: [s.cut(ball((.60, .86, z), (.05, .10, .19)), "pane", .01, both=True) for z in (1.2, .62, .04)])
    rope(b, "mast", [(0, .6, .75), (0, 4.0, .72), (0, 7.45, .60)], lambda t: .095 - .035 * t, "beam", 7, 6, zoom=.6); rope(b, "boom", [(0, 1.62, .72), (.16, 1.60, -1.2), (.34, 1.58, -3.1)], .07, "beam", 7, 4, zoom=.6)
    rope(b, "stay", [(0, 6.6, .66), (0, 4.0, 2.5), (0, 1.20, 4.42)], .014, "iron", 4, 3, zoom=.4)
    b.fin("main", [(0, 1.74, .60), (.02, 3.2, .60), (.02, 5.4, .56), (0, 7.2, .50)], [(.34, 1.70, -3.05), (.42, 3.3, -2.35), (.26, 5.5, -1.10), (.04, 7.2, .18)], (1, 0, .14), .10, "cloth", rings=11, sides=8, zoom=.75, rig=STILL)
    b.fin("jib", [(0, 1.30, 4.25), (0, 2.6, 3.40), (0, 4.4, 2.20), (0, 6.1, 1.06)], [(.30, 1.46, 1.05), (.36, 2.7, 1.05), (.22, 4.4, 1.00), (.02, 6.1, .86)], (1, 0, .10), .09, "cloth", rings=10, sides=8, zoom=.75, rig=STILL)
    b.part("lamp", lambda s: s.add(ball((0, 7.52, .60), .10), "lamp"), [(0, 7.43, .60), (0, 7.62, .60)], [0, .3, .7, 1], 6, (.16, .16), (0, 0, 1), (True, True), reach=.02, rig=STILL); return b
def sail_skin(s):
    base = wood_skin(s, False)
    def skin(p, m): k = m == s.mat("cloth"); f = np.arctan2(p[:, 1] - 1.6, .7 - p[:, 2]); return base(p, m) + np.where(k, .010 * smooth(.93, 1, np.abs(((p[:, 1] * .95 + .1 * p[:, 2]) % 1) * 2 - 1)) + .007 * np.sin(f * 24) * smooth(3.4, 1.7, p[:, 1]), 0).astype(F)
    return skin

def sail_paint(b):
    base = boat_paint(b, 0x2b628f, 0xd9a13a, 0xe6e2d4, 0x8a5630, dict(keel=(0x2b628f, .16), lead=(0xc98a34, .18), gold=(0xd9a13a, .08), house=(0xe6e0cc, .05), pane=(0xff8a34, .50), cloth=(0xf2ead8, .10), lamp=(0xffb866, 1.0)), wood=False)
    def paint(s, p, n, m, share, o):
        c, a = base(s, p, n, m, share, o)
        blade, ballast = m == s.mat("keel"), m == s.mat("lead")
        grain = fbm(p, .24, 3, 3)
        slime = smooth(-.4, .25, grain + .35 * smooth(-.75, -1.9, p[:, 1]))
        c[blade] = mix(c[blade], lin(0x35655d), (slime[blade] * .52)[:, None])
        worn = smooth(.15, .72, n[:, 2] + .24 * grain)
        oxide = mix(lin(0x687052), lin(0xbba273), worn[:, None])
        c[ballast] = (oxide * (1 + .24 * grain)[:, None])[ballast]
        a[ballast] = .10 + .08 * worn[ballast]
        return c, a
    return paint

# ---------------------------------------------------------------- speed: a sharp V that cuts the water, with cold light under the stern
def speed():
    b = Beast("boat-speed"); rows = [(4.62, 1.02, .05), (4.20, .90, .42), (3.40, .72, .80), (2.10, .56, 1.12), (.40, .48, 1.26), (-1.60, .46, 1.27), (-4.60, .46, 1.24)]
    v = lambda s: (s.cut(plane((0, -.80, -3.2), (-.40, 1, 0), -.0200, (0, 0, 1)), "hull", .025, both=True))
    hull(b, rows, 1.22, (.66, -1.4, .013), (-4.32, .10), (1.02, 4.64, .72, .60), (.88, .50, .18, .02, .0, .0, .0), more=v, sides=32, seed=8, clump=3, places=[((.35, -4, -3.4), (0, 1, 0)), ((.8, -4, -1.0), (0, 1, 0))])
    for y0, zs in ((.34, (2.9, 1.8, .4, -1.2, -2.8, -4.2)), (.72, (2.3, 1.2, 0, -1.6, -3.0, -4.2))): rope(b, "spray", [b.hull.s.hit((y0, -4, z), (0, 1, 0), 8) for z in zs], .042, "side", both=True, rings=9, sides=5, zoom=.7)   # rails that throw the spray aside
    rope(b, "keel", [*[tuple(b.hull.s.hit((0, y, 6), (0, 0, -1), 8)) for y in (.96, .74, .52)], *[tuple(b.hull.s.hit((0, -4, z), (0, 1, 0), 8)) for z in (3.2, 1.8, .2, -1.8, -4.2)]], .050, "motor", rings=12, sides=6, zoom=.7)
    glow_ = [shell(b, z, -.17, .0) for z in (-1.6, -2.6, -3.5, -4.15)]; rope(b, "neon", glow_, .038, "neon", both=True, rings=6, sides=6, zoom=.7); rope(b, "neon", [b.hull.s.hit((.55, -4, z), (0, 1, 0), 8) for z in (.6, -.9, -2.6, -4.1)], .040, "neon", both=True, rings=6, sides=6, zoom=.7)
    for x in (.42, .86): b.part("lens", lambda s: s.add(ball((x, -.26, -4.36), (.09, .075, .05)), "neon"), [(x, -.26, -4.30), (x, -.26, -4.42)], [0, .5, .8, 1], 8, (.14, .12), (0, 1, 0), (False, True), both=True, reach=.02, zoom=.8, rig=STILL)
    # The drive: an engine behind the stern, a leg, and a bullet with the propeller.
    cube(b, "engine", (0, .98, -4.62), (.44, .40, .36), "motor", .16, turned(.10), .8, more=lambda s: s.cut(box((0, 1.10, -4.98), (.30, .05, .05), .02), "neon", .01)); b.fin("leg", [(0, .62, -4.40), (0, -.10, -4.44), (0, -.72, -4.42), (0, -1.12, -4.62)], [(0, .62, -4.90), (0, -.10, -4.84), (0, -.72, -4.86), (0, -1.12, -4.84)], thick=.17, mat="motor", rings=9, rig=STILL)
    rope(b, "bullet", [(0, -.72, -4.24), (0, -.72, -4.52), (0, -.72, -4.88)], lambda t: .135 * np.sin(np.pi * clamp(.14 + t * .60)) ** .6, "motor", 10, 7); cube(b, "plate", (0, -.36, -4.70), (.26, .022, .30), "motor", .015, zoom=.6); cube(b, "flap", (.86, -.30, -4.50), (.28, .022, .20), "steel", .015, turned(-.10), .6, both=True); screw(b, -.72, -5.02, .42, 4, "steel")
    line = [shell(b, z, .64 + .0125 * (z + 1.4) ** 2) + vec(-.03, .05, 0) for z in (4.30, 3.5, 2.3, .8, -.9, -2.6, -3.8)]; line[0] = vec(.05, line[0][1], 4.50); line[-1] = line[-1] + vec(-.05, .05, -.46)
    b.part("wall", lambda s: s.add(tube(line, .10, 40, .55, (1, 0, .12)), "motor"), line, ending(line, .1, 13), 6, (.12, .16), (0, 1, 0), (True, True), both=True, reach=.05, hide=.05, zoom=.8, rig=STILL)
    b.part("nose", lambda s: s.add(tube([(0, .60, .35), (0, .86, 1.6), (0, .98, 3.2), (0, 1.06, 4.2)], lambda t: 1.18 - .95 * t ** 1.6, 24, .24, (0, 1, 0)), "side"), [(0, .70, .1), (0, .86, 1.6), (0, .98, 3.2), (0, 1.08, 4.45)], [0, .1, .25, .4, .55, .7, .85, .95, 1], 12, (1.7, .5), (0, 1, 0), (True, True), reach=.05, hide=.06, zoom=.7, rig=STILL)
    cube(b, "glass", (0, 1.10, .16), (.50, .25, .022), "glass", .02, turned(-.62), .8); cube(b, "glass", (.74, 1.07, -.16), (.36, .23, .022), "glass", .02, turned(-.62, .95), .8, both=True)
    rope(b, "frame", [(1.00, 1.24, -.72), (.86, 1.28, -.42), (.50, 1.31, .01), (0, 1.32, .02), (-.50, 1.31, .01), (-.86, 1.28, -.42), (-1.00, 1.24, -.72)], .035, "motor", 5, 11, zoom=.6)
    rope(b, "arch", [(1.12, .70, -2.35), (1.00, 1.62, -2.62), (0, 1.94, -2.72), (-1.00, 1.62, -2.62), (-1.12, .70, -2.35)], .085, "motor", 8, 13, zoom=.7)
    for x in (-.52, .52): cube(b, "seat", (x, .86, -1.45), (.36, .16, .34), "seat", .10, zoom=.6); cube(b, "back", (x, 1.20, -1.80), (.36, .32, .09), "seat", .07, turned(-.18), .6)
    cube(b, "bench", (0, .84, -3.35), (1.0, .18, .40), "seat", .12, zoom=.6); b.part("lamp", lambda s: s.add(ball((.44, 1.02, 3.62), (.12, .06, .12)), "lamp"), [(.44, .98, 3.50), (.44, 1.06, 3.76)], [0, .3, .7, 1], 6, (.18, .12), (0, 1, 0), (True, True), both=True, reach=.03, rig=STILL); return b
def speed_paint(b):
    base = boat_paint(b, 0x5c7088, 0xff5a2c, 0xdfe5e6, 0x6b4a30, dict(motor=(0x1b2028, .05), steel=(0xaab4ba, .20), seat=(0xb8452c, .05), glass=(0x1c4a5c, .14), neon=(0x66e4ff, 1.0), lamp=(0xffeec0, 1.0)), wood=False, weeds=.35)
    def paint(s, p, n, m, share, o):
        c, a = base(s, p, n, m, share, o); k = np.isin(m, [s.mat("hull"), s.mat("side"), s.mat("stern")]) & (p[:, 1] > .22); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]   # a slash of coral toward the bow, with a dark edge
        d = (y - .30) - (z + 3.6) * .115; hot = k & (d < 0) & (d > -.34); edge = k & (d >= 0) & (d < .05); c[hot] = c[hot] * lin(0xff5a2c) * 1.15; c[edge] = lin(0x1b2028); return c, a
    return paint

def coat(p):
    """Planks: how far around the hull, the height, and the grooves between them (0 to 1)."""
    x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; a = np.arctan2(x, .9 - y); row = a * 9.5 + .03 * noise(p, .5, 3); n = np.floor(row); end = (z + n * 1.37) / 2.3; joint = smooth(.985, .995, np.abs((end % 1) * 2 - 1)); return a, y, np.maximum(smooth(.90, .98, np.abs((row % 1) * 2 - 1)), joint), n
def wood_skin(s, wood=True):
    def skin(p, m):
        o = .003 * fbm(p, .20, 3, 2); k = np.isin(m, [s.mat(q) for q in ("hull", "side", "stern")])
        if wood and k.any(): o[k] -= .015 * coat(p[k])[2]; o[k] += .003 * noise(p[k] * vec(3, 3, .25), .10, 6)
        k = m == s.mat("hull"); weed = smooth(.30, .02, np.abs(p[:, 1] + .06)) * smooth(.0, .5, noise(p * vec(1, .35, 1), .07, 17)); o[k] += (.016 * weed)[k]; k = m == s.mat("lime"); o[k] = .004 * noise(p[k], .02, 5)
        k = m == s.mat("beam"); o[k] += .006 * noise(p[k] * vec(3, 3, .3), .08, 6); return o.astype(F)
    return skin
def boat_paint(b, under, stripe, side, trim, extra, wood=True, weeds=1.0):
    """under: the paint against growth. stripe: at the water line. side: above it. extra: more colors by material: (color, light). weeds: how much grows on it."""
    L = lin; UNDER, STRIPE, SIDE, TRIM, WEED, SLIME, LIME, RUST, BARE, FOAM = map(L, (under, stripe, side, trim, 0x64863a, 0x38482a, 0xd2c8ae, 0x8a4a22, 0x9a7a55 if wood else 0x9aa4ab, 0xe8f6f4))
    def paint(s, p, n, m, share, o):
        c, a = np.ones((len(p), 3), F) * .4, np.full(len(p), .05, F); x, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]; cloud, small, fine = fbm(p, .9, 4, 5), fbm(p, .20, 3, 6), noise(p, .035, 9)
        k = np.isin(m, [s.mat(q) for q in ("hull", "stern", "side")]); q = p[k]; _, _, gap, row = coat(q); w = y[k] + .012 * noise(q, .15, 8); tone = np.sin(row * 7.3) if wood else 0 * w
        col = np.where((w < .04)[:, None], UNDER * (1 + .12 * tone)[:, None], np.where((w < .20)[:, None], STRIPE, SIDE * (1 + .08 * tone)[:, None])); wear = smooth(.40, .50, .6 * small[k] + .5 * cloud[k] + .3 * noise(q * vec(1, 1, .3), .10, 21) + (.12 if wood else -.05)); col = mix(col, BARE, (wear * .80)[:, None]) * (1 + .22 * small[k] + .10 * fine[k])[:, None]
        # Slime grows toward the keel, weed hangs under the water line, rust and dirt run down from the deck.
        slime = smooth(-.1, .5, cloud[k] + .5 * small[k] + .5 * smooth(-.4, -1.3, w) - .15) * (w < .0); col = mix(col, SLIME, (slime * .62 * weeds)[:, None]); hang = weeds * .22 + weeds * .20 * noise(q * vec(1, 0, 1), .11, 15) + .12 * noise(q * vec(1, 0, 1), .035, 16); weed = smooth(-hang - .06, -hang + .05, w) * smooth(.07, .02, w); col = mix(col, WEED * (1 + .5 * fine[k])[:, None], (weed * .85)[:, None])
        foam = smooth(.055, .02, np.abs(w - .075 - .03 * noise(q, .22, 19))) * smooth(-.4, .1, noise(q, .12, 20)); streak = smooth(.45, .8, noise(q * vec(1, .10, 1), .06, 23)) * smooth(.15, .8, w) * .6; col = mix(col, RUST, (streak * .7)[:, None]); col = mix(col, L(0x0f1512), (gap * (.70 if wood else 0))[:, None]); col = mix(col, FOAM, (foam * .75 * np.sqrt(weeds))[:, None]); c[k] = col; a[k] = np.maximum(.06 + .12 * smooth(.05, -.10, w), foam * .30)   # a little light of its own, because the sun never reaches the belly
        def wash(name, color, light=.05, rough=.18): j = m == s.mat(name); c[j] = L(color) * (1 + rough * small[j] + .10 * fine[j])[:, None]; a[j] = light
        wash("deck", 0x8a6848); wash("beam", trim); wash("lime", 0xe2dac2, .20); wash("hole", 0x1c211e, 0); wash("iron", 0x4c5358); wash("rubber", 0x14171a); wash("brass", 0xc8923e, .18); wash("rope", 0xb59a68)
        j = m == s.mat("beam"); grime = smooth(.0, .5, cloud + .4 * small) * (y < 0); a[j] += .10 * (y[j] < 0); c[j] = mix(c[j], SLIME, (grime * .6)[j][:, None]); j = m == s.mat("brass"); c[j] = mix(c[j], L(0x3f8a74), (smooth(.05, .45, small + .3 * cloud) * .55)[j][:, None])
        j = m == s.mat("iron"); c[j] = mix(c[j], RUST, (smooth(-.1, .3, small + .3 * cloud) * .75)[j][:, None])
        for name, (color, light) in extra.items(): wash(name, color, light, .10 if light < .3 else 0)
        return c, a
    return paint

MAKE = {"sail": (sail, sail_skin, sail_paint),
    "speed": (speed, lambda s: wood_skin(s, False), speed_paint), "fisher": (fisher, wood_skin, lambda b: boat_paint(b, 0xb8412c, 0xe9dfc6, 0x1c6d70, 0x6b4a30, dict(house=(0xd9d0b8, .05), roof=(0xa3362a, .05), pane=(0xff8a34, .50), lamp=(0xffb866, 1.0), crate0=(0xb98a3c, .05), crate1=(0x2f6f9a, .05))))}
if __name__ == "__main__":
    make, skin, paint = MAKE[sys.argv[2]]; b = make(); b.s.skin = skin(b.s); pack(b, sys.argv[1], paint(b), int(sys.argv[3]) if len(sys.argv) > 3 else 1024, 76, shade=.22, plain=("lamp", "neon", "lens"))
