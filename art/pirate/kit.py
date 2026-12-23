"""Builds ship parts from a few exact shapes. Every shape lies on a row of the surface sheet (trim.py), so no part needs a
picture of its own. Blender axes: z up, the front looks to -y. Metres."""
from contextlib import contextmanager

import numpy as np

import trim
from sdf import F

WHITE = (1., 1., 1.)
#: Where a row of the sheet stands, and how many metres of it are as high as the row.
PIXEL = trim.LONG / trim.SIZE


def tall(row):
    return trim.SPOT[row][1] * PIXEL


def unit(v):
    v = np.asarray(v, float)
    return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)


def turned(yaw=0., pitch=0., roll=0.):
    """yaw around z, pitch around x, roll around y."""
    cy, sy, cp, sp, cr, sr = np.cos(yaw), np.sin(yaw), np.cos(pitch), np.sin(pitch), np.cos(roll), np.sin(roll)
    return np.array([[cy, -sy, 0], [sy, cy, 0], [0, 0, 1]]) @ np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]]) @ np.array([[cr, 0, sr], [0, 1, 0], [-sr, 0, cr]])


class Kit:
    """level 0: near, 1: far away. Colors multiply the sheet, 1 leaves it as it is."""

    def __init__(self, level, seed=1):
        self.level, self.r = level, np.random.default_rng(seed)
        self.p, self.n, self.uv, self.c, self.tri, self.count = [], [], [], [], [], 0
        self.turn, self.move = np.eye(3), np.zeros(3)

    def pick(self, near, far):
        return far if self.level else near

    @contextmanager
    def at(self, x=0., y=0., z=0., yaw=0., pitch=0., roll=0., size=1.):
        old = self.turn, self.move
        self.move = self.move + self.turn @ np.array([x, y, z], float)
        self.turn = self.turn @ turned(yaw, pitch, roll) * size
        yield self
        self.turn, self.move = old

    def grid(self, p, row, u, v, color=WHITE, flip=False):
        """A net of places (rows, columns, 3). u: metres along the sheet, v: 0 to 1 across its row. Both as wide as the net."""
        p = np.asarray(p, float)
        rows, columns = p.shape[:2]
        u, v = np.broadcast_to(np.asarray(u, float), (rows, columns)), np.broadcast_to(np.asarray(v, float), (rows, columns))
        c = np.broadcast_to(np.asarray(color, float), (rows, columns, 3))
        i = np.arange(rows * columns).reshape(rows, columns)
        a, b, d, e = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel()
        tri = np.concatenate([np.stack([a, b, d], 1), np.stack([a, d, e], 1)])
        if flip:
            tri = tri[:, ::-1]
        q = p.reshape(-1, 3)
        big = np.cross(q[tri[:, 1]] - q[tri[:, 0]], q[tri[:, 2]] - q[tri[:, 0]])
        tri, big = tri[np.linalg.norm(big, axis=1) > 1e-7], big[np.linalg.norm(big, axis=1) > 1e-7]
        # Corners at the same place share their direction, so a closed ring shows no seam.
        _, same = np.unique(np.round(q, 4), axis=0, return_inverse=True)
        same = same.reshape(-1)
        n = np.zeros((same.max() + 1, 3))
        for k in range(3):
            np.add.at(n, same[tri[:, k]], big)
        self.raw(q, unit(n)[same], np.stack([u.ravel() / trim.LONG, trim.at(row, np.clip(v.ravel(), 0, 1))], 1), c.reshape(-1, 3), tri)

    def raw(self, p, n, uv, c, tri):
        self.p.append(p @ self.turn.T + self.move)
        self.n.append(unit(n @ self.turn.T))
        self.uv.append(uv)
        self.c.append(c)
        self.tri.append(tri + self.count)
        self.count += len(p)

    # ---------- shapes ----------

    def pole(self, line, r, row="beam", sides=8, color=WHITE, ends=(True, True), start=None, around=1):
        """A round thing along places. Wood shows its row once and mirrored, rope goes all the way around."""
        line = np.asarray(line, float)
        r = np.broadcast_to(np.asarray(r, float), len(line))
        way = unit(np.gradient(line, axis=0))
        side = np.cross(way[0], [0, 1, 0] if abs(way[0][1]) < .8 else [1, 0, 0])
        rings = []
        for w in way:
            side = unit(side - w * (side @ w))
            rings.append((side, np.cross(w, side)))
        a = np.linspace(0, 2 * np.pi, sides + 1)
        p = np.stack([line[i] + r[i] * (np.cos(a)[:, None] * s + np.sin(a)[:, None] * t) for i, (s, t) in enumerate(rings)])
        far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1))]) + (self.r.uniform(0, 6) if start is None else start)
        share = np.linspace(0, 1, sides + 1)
        v = share if row == "rope" else 1 - np.abs((share * 2 * around) % 2 - 1)
        c = np.asarray(color, float)
        c = c[:, None] if c.ndim == 2 else c
        self.grid(p.transpose(1, 0, 2), row, far[None], v[:, None], c.transpose(1, 0, 2) if c.ndim == 3 else c, flip=True)
        for end, i, out in ((ends[0], 0, True), (ends[1], -1, False)):
            if end and r[i] > .02:
                rim, mid = p[i], np.broadcast_to(line[i] + way[i] * r[i] * (-.25 if out else .25), p[i].shape)
                self.grid(np.stack([rim, mid]), row, (share * r[i] * 4)[None], np.array([[.1], [.9]]), (c[i] if c.ndim == 3 else c) * .8, flip=out)

    def box(self, at, half, row="beam", color=WHITE, turn=None, skip=""):
        """A board or a beam. Its row runs along its longest side. skip: sides that nobody sees, from "xXyYzZ" (small: minus)."""
        half, at = np.asarray(half, float), np.asarray(at, float)
        t = np.eye(3) if turn is None else turn
        long = int(np.argmax(half))
        for axis in range(3):
            for s, name in ((-1, "xyz"[axis]), (1, "XYZ"[axis])):
                if name in skip:
                    continue
                b, d = [k for k in range(3) if k != axis]
                if b != long:
                    b, d = d, b
                corner = np.zeros((2, 2, 3))
                for i in (0, 1):
                    for j in (0, 1):
                        corner[i, j, axis], corner[i, j, b], corner[i, j, d] = s * half[axis], (2 * j - 1) * half[b], (2 * i - 1) * half[d]
                e = np.zeros(3), np.zeros(3), np.zeros(3)
                e[0][b], e[1][d], e[2][axis] = 1, 1, s
                u0 = self.r.uniform(0, 6)
                high = min(2 * half[d] / tall(row), 1) if row != "beam" else 1
                self.grid(at + corner @ t.T, row, u0 + np.array([[0, 2 * half[b]]] * 2), np.array([[0, 0], [high, high]]), color, flip=np.cross(e[0], e[1]) @ e[2] < 0)

    def card(self, at, right, up, w, h, cell, color=WHITE, row="window", inside=.0):
        """One picture of the window row. right, up: directions as seen from outside."""
        right, up = unit(right) * w / 2, unit(up) * h / 2
        at = np.asarray(at, float)
        p = np.array([[at - right - up, at + right - up], [at - right + up, at + right + up]])
        step = trim.LONG / 8
        self.grid(p, row, np.array([[(cell + inside) * step, (cell + 1 - inside) * step]] * 2), np.array([[inside] * 2, [1 - inside] * 2]), color)

    def lathe(self, outline, row="gold", sides=16, color=WHITE, around=None, v=None):
        """Turns (radius, height) around z. The row goes around, once over the whole outline or as `v` says."""
        o = np.asarray(outline, float)
        a = np.linspace(0, 2 * np.pi, sides + 1)
        p = np.stack([np.stack([r * np.cos(a), r * np.sin(a), np.full_like(a, z)], 1) for r, z in o])
        far = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(o, axis=0), axis=1))])
        v = far / max(far[-1], 1e-6) if v is None else np.asarray(v, float)
        long = around or max(round(o[:, 0].max() * 2 * np.pi / .75), 1) * .75
        c = np.asarray(color, float)
        self.grid(p, row, (a / (2 * np.pi) * long)[None], v[:, None], c[:, None] if c.ndim == 2 else c)

    def ball(self, at, r, row="gold", rings=6, sides=10, color=WHITE, v=None):
        r = np.broadcast_to(np.asarray(r, float), 3)
        t = np.linspace(-np.pi / 2, np.pi / 2, rings + 1)
        a = np.linspace(0, 2 * np.pi, sides + 1)
        p = np.stack([np.stack([np.cos(k) * np.cos(a) * r[0], np.cos(k) * np.sin(a) * r[1], np.full_like(a, np.sin(k) * r[2])], 1) for k in t]) + np.asarray(at, float)
        self.grid(p, row, (a / (2 * np.pi) * max(round(r.max() * 6.28 / .75), 1) * .75)[None], (np.linspace(0, 1, rings + 1) if v is None else np.asarray(v, float))[:, None], color)

    def lamp(self, s=1.):
        """A ship's lantern that hangs from its top, at 0. Its glass shines."""
        dark, sides = (.85, .75, .7), self.pick(6, 4)
        glass = np.array([[1.5, 1.35, 1.1]] * 2)
        a = np.linspace(0, 2 * np.pi, sides + 1)
        step = trim.LONG / 8
        for i in range(sides):
            p = [[np.array([np.cos(a[k]) * q, np.sin(a[k]) * q, z]) * s for k in (i, i + 1)] for q, z in ((.17, -.78), (.23, -.30))]
            self.grid(p, "window", np.array([[2.27 * step, 2.73 * step]] * 2), np.array([[.2, .2], [.8, .8]]), glass[:, None])
        self.lathe(np.array([(0, -.90), (.13, -.88), (.22, -.80), (.17, -.77)]) * s, "gold", sides, dark)
        self.lathe(np.array([(.23, -.31), (.29, -.29), (.15, -.12), (.05, -.06), (.05, 0), (0, .01)]) * s, "gold", sides, dark)

    def done(self):
        p, n, uv, c, tri = (np.concatenate(a) for a in (self.p, self.n, self.uv, self.c, self.tri))
        return dict(p=p.astype(F), n=n.astype(F), uv=uv.astype(F), c=c.astype(F), tri=tri)


def curve(points, count):
    """A smooth line through points."""
    q = np.asarray(points, float)
    x = np.linspace(0, len(q) - 1, count)
    i = np.clip(x.astype(int), 0, len(q) - 2)
    t = (x - i)[:, None]
    ext = np.concatenate([[2 * q[0] - q[1]], q, [2 * q[-1] - q[-2]]])
    a, b, c, d = ext[i], ext[i + 1], ext[i + 2], ext[i + 3]
    return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3)
