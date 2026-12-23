"""Singing shells and the pearl clam. Use: python song.py <output folder>."""
from beast import *

TONES = (
    ("fan", -.56, (.25, .39), 0xa32c4c, 0xfab19f, 0xffd3bd),
    ("drop", -.70, (.17, .29), 0xc67515, 0xf0b641, 0xffdda7),
    ("heart", -.79, (.30, .29), 0x1c8f77, 0x63d8a5, 0xc2ffdc),
    ("star", -.60, (.20, .33), 0x3158ba, 0x79b1fb, 0xd5eaff),
)
JAW = rig(jaw=1)
RINGS = [0, .035, .11, .22, .38, .57, .78, 1]


def tone(i):
    shape, bottom, eye, dark, bright, nacre = TONES[i]
    b = Beast(f"tone{i}")
    for front in (False, True):
        scale = .76 if front else 1
        z = .055 if front else -.06
        dz = .155 if front else .225

        def make(s):
            def add(x, y, rx, ry, rz=1, k=.06):
                s.add(ball((x * scale, y * scale + bottom * (1 - scale), z),
                           (rx * scale, ry * scale, dz * rz)), "shell", k)
            if shape == "fan":
                add(0, .12, .76, .65)
                add(0, -.28, .39, .29)
            elif shape == "drop":
                add(0, -.16, .59, .52)
                add(0, .26, .38, .55)
                add(0, .65, .17, .29, .7)
            elif shape == "heart":
                add(0, -.18, .61, .42)
                add(-.39, .28, .43, .40)
                add(.39, .28, .43, .40)
                add(0, -.51, .34, .29, .8)
            else:
                add(0, .06, .53, .51)
                for angle in np.linspace(0, 2 * np.pi, 5, endpoint=False):
                    x, y = np.sin(angle), np.cos(angle)
                    a = vec(.33 * x * scale, (.06 + .30 * y) * scale + bottom * (1 - scale), z)
                    tip = vec(.78 * x * scale, (.06 + .76 * y) * scale + bottom * (1 - scale), z)
                    s.add(limb(a, tip, .20 * scale, .08 * scale), "shell", .085)

        start = (0, .05 * scale + bottom * (1 - scale), z)
        row = len(b.s.rows)
        with b.s.group():
            make(b.s)
        valve = b.s.only(row, len(b.s.rows))
        for direction in (-1, 1):
            valve_rig = rig(jaw=int(front), light=.08 if (direction > 0) != front else .2)
            b.l.append(Loft("valve", valve, [start, (start[0], start[1], z + direction * .35)],
                            RINGS, 40, (1.25, 1.25), (0, 1, 0),
                            dome=.44, hide=9, reach=.045, rig=valve_rig))
    b.eye((*eye, .112), .12, (.12, .06, 1), cover=.19, lid="lid", side=12)
    b.part("note", lambda s: s.add(ball((0, -.18, -.01), (.20, .18, .12)), "note"),
           [(0, -.37, -.01), (0, .01, -.01)], 6, 12, (.25, .18),
           caps=(True, True), hide=9, rig=rig(light=.8))

    def ridge(p):
        x, y = p[:, 0], p[:, 1] - bottom
        a = np.arctan2(x, y)
        r = np.hypot(x, y)
        if shape == "drop":
            return np.cos(27 * r + .6 * np.cos(a * 6))
        if shape == "heart":
            return np.cos(23 * r + 1.8 * np.cos(a * 3))
        if shape == "star":
            a = np.arctan2(x, p[:, 1] - .06)
            return np.cos(15 * a)
        return np.cos(a * 26 + .22 * np.sin(r * 30))

    def skin(p, m):
        return (m == b.s.mat("shell")) * (.0035 * ridge(p) + .0015 * fbm(p, .032, 3, i + 7))

    def paint(s, p, n, m, share, o):
        base, light, inside = map(lin, (dark, bright, nacre))
        lines = smooth(-.45, .85, ridge(p))
        bands = smooth(.20, .75, np.sin(np.hypot(p[:, 0], p[:, 1] - bottom) * 22))
        facing_in = ((p[:, 2] > -.06) & (n[:, 2] < 0)) | ((p[:, 2] < .055) & (n[:, 2] > 0))
        c = mix(base, light, clamp(.19 + .30 * lines + .18 * bands + .3 * n[:, 1])[:, None])
        c[facing_in] = mix(light, inside, (.45 + .45 * lines[facing_in])[:, None])
        g = np.where(facing_in, .80, .52).astype(F)
        for mat, col in (("lid", base), ("note", inside)):
            k = m == s.mat(mat)
            c[k] = col
        k = m == s.mat("eye")
        c[k] = eye_paint(b, p[k], lin(0xffeee2), lin(0x6144a5), pupil=.29)
        g[k] = .95
        return c, g

    b.s.skin = skin
    for loft in b.l:
        loft.s.skin = skin
    return b, paint


def clam():
    b = Beast("clam")
    for top in (False, True):
        way = 1 if top else -1
        y = way * .045
        jaw = JAW if top else rig()
        row = len(b.s.rows)
        with b.s.group():
            b.s.add(ball((0, y, .04), (1.93 if top else 2, .87 if top else .95, 1.52)), "shell")
            b.s.add(ball((0, y, -1.20), (1.11, .35, .37)), "shell", .19)
            for a in np.linspace(-1.25, 1.25, 7):
                edge = (1.76 * np.sin(a), y + way * .10, .06 + 1.31 * np.cos(a))
                b.s.add(ball(edge, (.28, .23, .25)), "shell", .12)
            b.s.cut(plane((0, way * .008, 0), (0, way, 0)), "lip", .06)
        face = b.s.only(row, len(b.s.rows))
        for side in (-1, 1):
            b.l.append(Loft("valve", face, [(0, y, .03), (0, y + side, .03)],
                            [0, .035, .08, .15, .25, .38, .54, .74, 1], 48, (2.4, 1.85), (0, 0, 1),
                            dome=1.3, hide=9, reach=.09, rig=jaw, soft=.010))

    b.part("mantle", lambda s: s.add(ball((0, -.12, .10), (1.47, .30, 1.05)), "mantle"),
           [(0, -.4, .10), (0, .04, .10)], 7, 24, (1.58, 1.2),
           caps=(True, True), hide=9, rig=rig(light=.24))
    b.eye((.51, .66, .83), .235, (.18, .2, 1), cover=.28, lid="lid", side=14, under=.32)
    for part, kind in zip(b.l[-3:], (1, 2, 0)):
        part.rig = rig(jaw=1, part=kind, trail=-.02 if not kind else 0)

    def ribs(p):
        a = np.arctan2(p[:, 0], p[:, 2] + 1.25)
        return np.cos(a * 19) * smooth(.22, .76, np.hypot(p[:, 0], p[:, 2] + 1.25))

    def skin(p, m):
        return (m == b.s.mat("shell")) * (.014 * ribs(p) + .004 * fbm(p, .09, 3, 11))

    def paint(s, p, n, m, share, o):
        sweep = np.hypot(p[:, 0] / 1.85, (p[:, 2] + .2) / 1.7)
        stripes = smooth(-.20, .70, np.cos(31 * sweep + .6 * ribs(p)))
        color = mix(lin(0x514393), lin(0xa797e1), (.30 + .17 * ribs(p) + .32 * stripes)[:, None])
        color = mix(color, lin(0x477e86), (.55 * smooth(.42, .70, fbm(p, .30, 3, 20)))[:, None])
        gloss = np.full(len(p), .48, F)
        for name, low, high in (("lip", 0xa88bc5, 0xffd4e6), ("mantle", 0x863ab4, 0xf8a8d7), ("lid", 0x594daa, 0xa797e1)):
            k = m == s.mat(name)
            color[k] = mix(lin(low), lin(high), (.55 + .36 * stripes[k])[:, None])
            gloss[k] = .76
        k = m == s.mat("eye")
        color[k] = eye_paint(b, p[k], lin(0xfff5ec), lin(0x6036ba), pupil=.29)
        gloss[k] = .95
        return color, gloss

    b.s.skin = skin
    for loft in b.l:
        loft.s.skin = skin
    return b, paint


if __name__ == "__main__":
    models = [(*tone(i), 512 + (i % 2) * 256, (i // 2) * 256, 256) for i in range(4)]
    atlas(sys.argv[1], "song", [(*clam(), 0, 0, 512), *models], 1024, shade=.08, press=True)
