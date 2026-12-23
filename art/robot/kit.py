"""Builds machines from few exact shapes: pipes, turned parts, boxes with a bright worn edge, round pictures. Axes of the game:
x right, y up, z to the eye, in metres. Every shape names the band of trims.py that covers it.

`motion` of a part, for the shader (see src/scene/cities/robotSea.ts): 1 stands still, 0 to .8 turns around z at ten times this height,
.86 hovers, .94 runs along z.
"""
import numpy as np

from paint import hexed
from trims import CAPS, LIGHTS, ROWS, SIZE

LONG = 8.
STILL, HOVERS, RUNS = 1., .86, .94


def unit(v):
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def turned(x=0., y=0., z=0.):
    """A turn around x, then y, then z, in radians."""
    (a, b, c), (d, e, f) = np.cos([x, y, z]), np.sin([x, y, z])
    return np.array([[c, -f, 0], [f, c, 0], [0, 0, 1]]) @ np.array([[b, 0, e], [0, 1, 0], [-e, 0, b]]) @ np.array([[1, 0, 0], [0, a, -d], [0, d, a]])


class Kit:
    """One machine. `far` asks for the light shape: fewer sides, no worn edges, and small parts are left out."""

    def __init__(self, far=False):
        self.far, self.near = far, not far
        self.p, self.n, self.uv, self.c, self.tri, self.count = [], [], [], [], [], 0
        self.tint, self.motion, self.frame, self.shift = np.ones(3), STILL, np.eye(3), np.zeros(3)

    def paint(self, tint=0xffffff, motion=STILL):
        self.tint, self.motion = hexed(tint), motion
        return self

    def at(self, x=0., y=0., z=0., turn=None):
        """Where the next shapes stand."""
        self.shift, self.frame = np.array([x, y, z], float), np.eye(3) if turn is None else turn
        return self

    def put(self, p, n, uv, tri):
        p, n = np.asarray(p, float).reshape(-1, 3), np.asarray(n, float).reshape(-1, 3)
        self.p.append(p @ self.frame.T + self.shift)
        self.n.append(unit(n @ self.frame.T))
        self.uv.append(np.asarray(uv, float).reshape(-1, 2))
        self.c.append(np.tile([*self.tint, self.motion], (len(p), 1)))
        self.tri.append(np.asarray(tri).reshape(-1, 3) + self.count)
        self.count += len(p)

    def grid(self, p, n, uv, flip=False):
        """A net of (rows, columns) corners."""
        a, b = p.shape[:2]
        i = np.arange(a * b).reshape(a, b)
        q = np.stack([i[:-1, :-1], i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 4)
        tri = np.concatenate([q[:, [0, 1, 2]], q[:, [0, 2, 3]]])
        pts = p.reshape(-1, 3)
        # The first face that has a size tells which way round the net runs.
        flat = np.cross(pts[tri[:, 1]] - pts[tri[:, 0]], pts[tri[:, 2]] - pts[tri[:, 0]])
        good = np.linalg.norm(flat, axis=1) > 1e-9
        tri, flat = tri[good], flat[good]
        if np.einsum("ij,ij->", flat, n.reshape(-1, 3)[tri[:, 0]]) < 0:
            tri = tri[:, ::-1]
        self.put(p, n, uv, tri)

    @staticmethod
    def band(name, low=0., high=1.):
        """v of a band: from its upper edge (low) to its lower edge (high)."""
        first, rows = ROWS[name]
        return (first + 1.5 + (rows - 3) * low) / SIZE, (first + 1.5 + (rows - 3) * high) / SIZE

    def face(self, a, b, c, d, band="panel", u=0., span=(0., 1.), wide=None, steps=None):
        """A flat field. a lower left, b lower right, c upper right, d upper left, seen from outside. u: where the picture begins, in metres."""
        a, b, c, d = (np.asarray(q, float) for q in (a, b, c, d))
        w = np.linalg.norm(b - a) if wide is None else wide
        top, low = self.band(band, *span)
        n = unit(np.cross(b - a, d - a))
        m = steps or (1 if self.far else max(1, round(np.linalg.norm(b - a) / 2.4)))
        t = np.linspace(0, 1, m + 1)[None, :, None]
        p = np.concatenate([a + (b - a) * t, d + (c - d) * t])
        uv = np.stack([np.stack([(u + w * t[0, :, 0]) / LONG, np.full(m + 1, v)], -1) for v in (low, top)])
        self.grid(p, np.tile(n, (2, m + 1, 1)), uv)

    def light(self, a, b, c, d, color="cyan"):
        """A field that only shines."""
        self.face(a, b, c, d, "glow", LIGHTS.index(color) * 2 + .5, wide=1., steps=1)

    def box(self, x, y, z, w, h, d, band="panel", u=0., span=(0., 1.), edge=.05, back=False, skip="", top="rim"):
        """A box around its middle. `edge`: width of the worn slope around each side. `skip`: sides nobody sees: l r t b f k."""
        e = 0. if self.far else min(edge, w / 3, h / 3, d / 3)
        i, j, k = w / 2, h / 2, d / 2
        side = {"f": ((-i, -j, k), (i, -j, k), (i, j, k), (-i, j, k)), "k": ((i, -j, -k), (-i, -j, -k), (-i, j, -k), (i, j, -k)),
                "r": ((i, -j, k), (i, -j, -k), (i, j, -k), (i, j, k)), "l": ((-i, -j, -k), (-i, -j, k), (-i, j, k), (-i, j, -k)),
                "t": ((-i, j, k), (i, j, k), (i, j, -k), (-i, j, -k)), "b": ((-i, -j, -k), (i, -j, -k), (i, -j, k), (-i, -j, k))}
        if not back:
            skip += "k"
        o = np.array([x, y, z], float)
        inner = {}
        for name, corners in side.items():
            q = np.array(corners, float)
            axis = {"f": 2, "k": 2, "r": 0, "l": 0, "t": 1, "b": 1}[name]
            q -= e * np.sign(q) * (np.arange(3) != axis)
            inner[name] = q + o
            if name not in skip:
                self.face(*inner[name], top if name in "tb" else band, u + (i if name in "rl" else 0), span)
        if not e:
            return
        v0, v1 = self.band("rim", .1, .5)
        for m, s in ((m, s) for m in range(8) for s in range(3)):
            # Each of the twelve edges once: it runs along axis s from the corner where that sign is below 0.
            sign = np.array([1 if m >> t & 1 else -1 for t in range(3)], float)
            if sign[s] > 0:
                continue
            t, r = (s + 1) % 3, (s + 2) % 3
            names = {0: "lr", 1: "bt", 2: "kf"}
            one, two = names[t][int(sign[t] > 0)], names[r][int(sign[r] > 0)]
            if one in skip and two in skip:
                continue
            half = np.array([i, j, k])
            p = np.zeros((2, 2, 3))
            for g, end in enumerate((-1, 1)):
                q = sign * half
                q[s] = end * (half[s] - e)
                p[0, g], p[1, g] = q, q
                p[0, g, r] -= e * sign[r]
                p[1, g, t] -= e * sign[t]
            n = np.zeros((2, 2, 3))
            n[0, :, t], n[1, :, r] = sign[t], sign[r]
            long = 2 * half[s] / LONG
            self.grid(p + o, unit(n + .45 * n[::-1]), np.array([[[0, v0], [long, v0]], [[0, v1], [long, v1]]]) + [u / LONG, 0])

    def pipe(self, points, radius, sides=10, band="pipe", u=0., ends=False, smooth=True, up=(0, 1, 0)):
        """A tube through points; corners are rounded. radius: one number, or one for each point."""
        q = np.asarray(points, float)
        r = np.broadcast_to(np.asarray(radius, float), len(q)).copy()
        if self.far:
            sides = max(4, sides // 2)
        if smooth and len(q) > 2:
            m = 2 if self.far else 4
            path, wide = [q[:1]], [r[:1]]
            for i in range(1, len(q) - 1):
                a, b = q[i - 1], q[i + 1]
                cut = min(np.linalg.norm(q[i] - a), np.linalg.norm(b - q[i])) * .45
                s, e = q[i] + unit(a - q[i]) * cut, q[i] + unit(b - q[i]) * cut
                t = np.linspace(0, 1, m)[:, None]
                path.append(s * (1 - t) ** 2 + 2 * q[i] * t * (1 - t) + e * t ** 2)
                wide.append(np.full(m, r[i]))
            path.append(q[-1:]), wide.append(r[-1:])
            q, r = np.concatenate(path), np.concatenate(wide)
        way = unit(np.gradient(q, axis=0))
        ref = np.asarray(up, float)
        right = []
        for w in way:
            a = np.cross(w, ref)
            if np.linalg.norm(a) < .2:
                a = right[-1] if right else np.cross(w, (0, 0, 1) if abs(w[2]) < .8 else (1, 0, 0))
            right.append(unit(a - w * (a @ w)))
        right = np.array(right)
        over = np.cross(right, way)
        a = np.linspace(0, 1, sides + 1)
        # The middle of the picture, with the light of the sky on it, lies on top.
        out = -np.cos(a * 2 * np.pi)[None, :, None] * over[:, None] + np.sin(a * 2 * np.pi)[None, :, None] * right[:, None]
        far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))])
        low, high = self.band(band)
        uv = np.stack(np.broadcast_arrays(((u + far) / LONG)[:, None], low + (high - low) * a[None]), -1)
        self.grid(q[:, None] + out * r[:, None, None], out, uv)
        if ends:
            for i, s in ((0, -1), (-1, 1)):
                self.cap(q[i], way[i] * s, r[i], "disc", sides)

    def lathe(self, outline, sides=16, band="panel", axis="y", spin=None, repeats=None, sharp=True, u=0.):
        """Turns a list of (radius, height, band or None, v from, v to) around y or z. The entry says what covers the way up to it.
        sharp: each step has its own edge."""
        if self.far:
            sides = max(6, sides // 2)
        a = np.linspace(0, 2 * np.pi, sides + 1)
        # Seen from the front, the seam lies behind.
        ring = np.stack([-np.sin(a), 0 * a, -np.cos(a)], -1)
        for (r0, y0, *_), (r1, y1, *more) in zip(outline[:-1], outline[1:]):
            name = more[0] if more and more[0] else band
            v = self.band(name, *(more[1:3] if len(more) > 2 else (1, 0)))
            slope = unit(np.array([y1 - y0, r0 - r1]))
            p = np.stack([ring * r0 + [0, y0, 0], ring * r1 + [0, y1, 0]])
            n = np.tile(ring * slope[0] + [0, slope[1], 0], (2, 1, 1))
            times = repeats or max(1, round(2 * np.pi * max(r0, r1) / LONG * 4)) / 4
            if name == "glow":
                t = np.full_like(a, (LIGHTS.index(more[3] if len(more) > 3 else "cyan") * 2 + 1) / LONG)
            else:
                t = u / LONG + a / 2 / np.pi * times
            uv = np.stack([np.stack([t, np.full_like(a, w)], -1) for w in v])
            if axis == "z":
                p, n = p[..., [0, 2, 1]] * [1, -1, 1], n[..., [0, 2, 1]] * [1, -1, 1]
            self.grid(p, n, uv)

    def cap(self, at, way, r, name="disc", sides=14, ring=0.):
        """A round picture on a flat end. ring: how far its rim stands out."""
        if self.far:
            sides = max(6, sides // 2)
        way = unit(np.asarray(way, float))
        right = unit(np.cross((0, 1, 0), way)) if abs(way[1]) < .9 else np.array([1., 0, 0])
        over = np.cross(way, right)
        a = np.linspace(0, 2 * np.pi, sides, endpoint=False)
        flat = np.stack([np.cos(a), np.sin(a)], -1)
        middle = np.array([(CAPS.index(name) + .5) * 96, ROWS["caps"][0] + 48]) / SIZE
        p = np.concatenate([[np.zeros(3)], flat[:, :1] * right + flat[:, 1:] * over]) * r + at + way * .004
        uv = np.concatenate([[middle], middle + flat * [1, -1] * 44 / SIZE])
        i = np.arange(sides)
        self.put(p, np.tile(way, (sides + 1, 1)), uv, np.stack([0 * i, i + 1, (i + 1) % sides + 1], 1))

    def torus(self, at, r, thick, axis="y", sides=20, round_=8, band="pipe", color=None, share=(0., 1.)):
        """A ring. With a color it shines."""
        if self.far:
            sides, round_ = max(8, sides // 2), 4
        a, b = np.linspace(share[0], share[1], sides + 1) * 2 * np.pi, np.linspace(0, 1, round_ + 1)
        ring = np.stack([np.sin(a), 0 * a, np.cos(a)], -1)
        c, s = -np.cos(b * 2 * np.pi), np.sin(b * 2 * np.pi)
        n = ring[:, None] * s[None, :, None] + np.array([0, 1, 0]) * c[None, :, None]
        p = ring[:, None] * r + n * thick
        if color:
            low, high = self.band("glow")
            u = np.full((sides + 1, round_ + 1), (LIGHTS.index(color) * 2 + 1) / LONG)
        else:
            low, high = self.band(band)
            u = np.tile((a / 2 / np.pi * max(1, round(2 * np.pi * r / LONG)))[:, None], (1, round_ + 1))
        uv = np.stack([u, low + (high - low) * np.tile(b, (sides + 1, 1))], -1)
        if axis == "z":
            p, n = p[..., [0, 2, 1]] * [1, -1, 1], n[..., [0, 2, 1]] * [1, -1, 1]
        self.grid(p + np.asarray(at, float), n, uv)

    def ball(self, at, r, band="panel", sides=12, rows=6, color=None, stretch=(1, 1, 1), low=-1.):
        """A round body. low: where it is cut off, -1 whole, 0 a dome."""
        if self.far:
            sides, rows = max(6, sides // 2), max(3, rows // 2)
        a, b = np.linspace(0, 2 * np.pi, sides + 1), np.linspace(np.arccos(np.clip(low, -1, 1)), 0, rows + 1)
        n = np.stack([-np.sin(a) * np.sin(b)[:, None], np.repeat(np.cos(b)[:, None], sides + 1, 1), -np.cos(a) * np.sin(b)[:, None]], -1)
        v0, v1 = self.band("glow" if color else band, .02, .98)
        u = np.full_like(n[..., 0], (LIGHTS.index(color) * 2 + 1) / LONG) if color else np.tile(a / 2 / np.pi * max(1, round(2 * np.pi * r / LONG * 2)) / 2, (rows + 1, 1))
        uv = np.stack([u, np.repeat((v1 + (v0 - v1) * np.linspace(0, 1, rows + 1))[:, None], sides + 1, 1)], -1)
        s = np.asarray(stretch, float)
        self.grid(n * r * s + np.asarray(at, float), unit(n / s), uv)

    def mesh(self):
        return dict(p=np.concatenate(self.p), n=np.concatenate(self.n), uv=np.concatenate(self.uv), color=np.concatenate(self.c), tri=np.concatenate(self.tri))
