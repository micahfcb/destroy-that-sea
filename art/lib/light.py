"""Light meshes made on purpose, from the same curves as the sculpt. The sculpt is then baked onto them.

Counting triangles away works for lumps only. What is thin, hollow or branched has to be built: rings along a branch, a lip
that turns inward, a round tip. Every builder also lays its surface flat in metres, in pieces ("charts"), so the near and
the far shape of a model share one map.
"""
from dataclasses import dataclass

import numpy as np

from sdf import F, vec


@dataclass
class Light:
    p: np.ndarray      # places (n, 3)
    tri: np.ndarray    # (m, 3)
    uv: np.ndarray     # (m, 3, 2) metres, each chart on its own
    chart: np.ndarray  # (m,) name of the chart. The same number means the same chart in the near and the far shape.
    span: int = 1  # how many chart names it uses, the same for near and far

    def moved(self, at=(0, 0, 0), size=1.0, axes=None):
        p = self.p * F(size)
        return Light((p if axes is None else p @ np.asarray(axes, F).T) + vec(*at), self.tri, self.uv * F(size), self.chart, self.span)

    def snap(self, field, rounds=6, limit=.12, own=None):
        """Moves the corners onto the surface of the sculpt, along their own normals. own: which corners (mask)."""
        from mesh import Surface
        p, n = self.p.copy(), Surface(self.p, self.tri).n
        for _ in range(rounds):
            p -= n * np.clip(field(p), -limit / 3, limit / 3)[:, None] * .8
        far = np.linalg.norm(p - self.p, axis=1) > limit
        keep = far if own is None else far | ~own
        p[keep] = self.p[keep]
        return Light(p, self.tri, self.uv, self.chart, self.span)


def together(parts):
    """Several light meshes as one. Charts are numbered in this order, so keep the order for the far shape."""
    p, tri, uv, chart, start, names = [], [], [], [], 0, 0
    for k in parts:
        p.append(k.p)
        tri.append(k.tri + start)
        uv.append(k.uv)
        chart.append(k.chart + names)
        start += len(k.p)
        names += k.span
    return Light(np.concatenate(p), np.concatenate(tri), np.concatenate(uv), np.concatenate(chart), names)


def _quads(rows, columns, closed):
    """Triangles between rows of a net. Returns (row, column) of each corner; the last column of a closed net is the first one again."""
    r, c = np.meshgrid(np.arange(rows - 1), np.arange(columns if closed else columns - 1), indexing="ij")
    r, c = r.reshape(-1), c.reshape(-1)
    # The diagonal changes from quad to quad, so no direction stands out.
    even = (r + c) % 2 == 0
    a, b, d, e = (r, c), (r, c + 1), (r + 1, c + 1), (r + 1, c)
    pick = lambda x, y: np.stack([np.where(even, x[0], y[0]), np.where(even, x[1], y[1])], -1)
    one = np.stack([pick(a, a), pick(b, b), pick(d, e)], 1)
    two = np.stack([pick(a, b), pick(d, d), pick(e, e)], 1)
    return np.concatenate([one, two])


def frame(line):
    """Two directions across a curve at each of its places, without sudden turns."""
    way = np.gradient(line, axis=0)
    way /= np.maximum(np.linalg.norm(way, axis=1, keepdims=True), 1e-9)
    side = np.cross(way[0], [0, 1, 0] if abs(way[0][1]) < .8 else [1, 0, 0])
    out = []
    for w in way:
        side = side - w * (side @ w)
        side = side / np.linalg.norm(side)
        out.append(side)
    side = np.array(out)
    return way, side, np.cross(way, side)


def sweep(line, r, sides, end="round", inside=(), start=0., tip=2):
    """A tube along places (n, 3). r: thickness (n,) or (n, sides).

    end: "round" closes it with a soft tip, "lip" turns the wall inward: `inside` lists (metres below the lip, thickness) of
    the rings on the way down, and a floor closes it. start: angle of the seam.
    """
    line = np.asarray(line, F)
    r = np.asarray(r, F)
    r = r if r.ndim == 2 else np.repeat(r[:, None], sides, 1)
    way, side, face = frame(line)
    a = start + np.arange(sides) / sides * 2 * np.pi
    round_ = lambda i: side[i] * np.cos(a)[:, None] + face[i] * np.sin(a)[:, None]
    rings = [line[i] + round_(i) * r[i][:, None] for i in range(len(line))]
    along = [0.] + list(np.cumsum(np.linalg.norm(np.diff(line, axis=0), axis=1)))
    wide = float(r.mean() * 2 * np.pi)
    if end == "round":
        for t in np.linspace(0, 1, tip + 1)[1:-1] * np.pi / 2:
            rings.append(line[-1] + way[-1] * np.sin(t) * r[-1].mean() + round_(-1) * (r[-1] * np.cos(t))[:, None])
            along.append(along[-1] + r[-1].mean() * np.pi / 2 / tip)
        out = rings_of(rings, along, wide, 0, line[-1] + way[-1] * r[-1].mean())
        return out
    inner = [rings[-1]] + [line[-1] - way[-1] * deep + round_(-1) * (np.broadcast_to(thick, sides) * r[-1] / r[-1].mean())[:, None] for deep, thick in inside]
    return cup(rings, inner, inner[-1].mean(0))


def metres(rings):
    """How far each ring lies from the first one."""
    return np.concatenate([[0.], np.cumsum([np.linalg.norm(b - a, axis=1).mean() for a, b in zip(rings, rings[1:])])])


def around(ring):
    return float(np.linalg.norm(ring - np.roll(ring, 1, 0), axis=1).sum())


def cup(outside, inside, floor):
    """A vessel: rings up the outside, then rings down the inside, then a floor. The last outer ring is the first inner one."""
    sides, n = len(outside[0]), len(outside) - 1
    outer = rings_of(outside, metres(outside), max(around(r) for r in outside), 0, None)
    hole = rings_of(inside, metres(inside), around(inside[0]), 1, floor)
    # Both charts share the ring of the lip, so there is no gap.
    tri = np.where(hole.tri < sides, hole.tri + n * sides, hole.tri + len(outer.p) - sides)
    return Light(np.concatenate([outer.p, hole.p[sides:]]), np.concatenate([outer.tri, tri]), np.concatenate([outer.uv, hole.uv]), np.concatenate([outer.chart, hole.chart]), 2)


def rings_of(rings, along, wide, chart, pole, share=None):
    """A closed wall through rings of places, all with the same number of corners. along: metres from the first ring to each,
    wide: metres around, both for the map. pole: a place that closes the end, or None. share: where each column stands on the
    way around, 0 to 1 (one more than there are columns). Needed when columns are uneven, so that near and far maps agree."""
    sides, rows = len(rings[0]), len(rings)
    p = np.concatenate(rings)
    q = _quads(rows, sides, True)
    tri = q[..., 0] * sides + q[..., 1] % sides
    share = np.arange(sides + 1) / sides if share is None else np.asarray(share)
    uv = np.stack([share[q[..., 1]] * wide, np.asarray(along)[q[..., 0]]], -1)
    if pole is not None:
        i = np.arange(sides)
        cap = np.stack([(rows - 1) * sides + i, (rows - 1) * sides + (i + 1) % sides, np.full(sides, len(p))], 1)
        top = along[-1] + float(np.linalg.norm(rings[-1] - pole, axis=1).mean())
        cap_uv = np.stack([np.stack([i / sides * wide, np.full(sides, along[-1])], -1), np.stack([(i + 1) / sides * wide, np.full(sides, along[-1])], -1), np.stack([(i + .5) / sides * wide, np.full(sides, top)], -1)], 1)
        p, tri, uv = np.concatenate([p, [pole]]), np.concatenate([tri, cap]), np.concatenate([uv, cap_uv])
    return Light(p.astype(F), tri, uv.astype(F), np.full(len(tri), chart))


def dome(place, rings, sides, chart=0, flip=False, squeeze=1.0):
    """A round net from the middle outward: place(t, a) gives the places for t 0 (middle) to 1 (rim) and the angle a.

    It lies flat as one disc. rings: number of rings, or the t of each. More sides outside: rings with `sides` a list."""
    t = np.linspace(0, 1, rings + 1)[1:] if np.isscalar(rings) else np.asarray(rings, float)
    a = np.arange(sides) / sides * 2 * np.pi
    middle = place(np.zeros(1), np.zeros(1))[0]
    net = [place(np.full(sides, x), a) for x in t]
    far = np.cumsum([np.linalg.norm(net[0] - middle, axis=1).mean()] + [np.linalg.norm(y - x, axis=1).mean() for x, y in zip(net, net[1:])]) * squeeze
    p = np.concatenate([[middle]] + net)
    q = _quads(len(t), sides, True)
    tri = 1 + q[..., 0] * sides + q[..., 1] % sides
    flat = np.stack([np.cos(a), np.sin(a)], -1)
    uv = far[q[..., 0]][..., None] * flat[q[..., 1] % sides]
    i = np.arange(sides)
    fan = np.stack([np.zeros(sides, int), 1 + i, 1 + (i + 1) % sides], 1)
    fan_uv = np.stack([np.zeros((sides, 2)), far[0] * flat, far[0] * flat[(i + 1) % sides]], 1)
    # Net rows run outward, so their quads look down where the fan looks up.
    tri, uv = np.concatenate([fan, tri[:, ::-1]]), np.concatenate([fan_uv, uv[:, ::-1]])
    if flip:
        tri, uv = tri[:, ::-1], uv[:, ::-1]
    return Light(p.astype(F), tri, uv.astype(F), np.full(len(tri), chart))


def sheet(place, across, up, chart=0, flip=False):
    """A bent sheet: place(u, v) for u, v from 0 to 1. Lies flat as it is wide and high in the middle."""
    v, u = np.meshgrid(np.linspace(0, 1, up + 1), np.linspace(0, 1, across + 1), indexing="ij")
    net = place(u.reshape(-1), v.reshape(-1)).reshape(up + 1, across + 1, 3)
    wide = np.linalg.norm(np.diff(net, axis=1), axis=2).sum(1).max()
    high = np.linalg.norm(np.diff(net, axis=0), axis=2).sum(0).max()
    q = _quads(up + 1, across + 1, False)
    tri = q[..., 0] * (across + 1) + q[..., 1]
    uv = np.stack([q[..., 1] / across * wide, q[..., 0] / up * high], -1)
    if flip:
        tri, uv = tri[:, ::-1], uv[:, ::-1]
    return Light(net.reshape(-1, 3).astype(F), tri, uv.astype(F), np.full(len(tri), chart))


def inside(points, surface):
    """How deep places lie inside a sculpt, in metres. Below 0: outside."""
    from mesh import nearest, tree_of
    i = nearest(tree_of(surface.p), points)
    return -np.einsum("ij,ij->i", points - surface.p[i], surface.n[i])


def visible(light, surface, deep, floor):
    """Without the triangles that lie wholly inside the sculpt, such as the start of a branch inside its stem, or below the floor."""
    d = inside(np.concatenate([light.p, light.p[light.tri].mean(1)]), surface)
    hidden = (d[:len(light.p)][light.tri] > deep).all(1) & (d[len(light.p):] > deep)
    hidden |= (light.p[light.tri][:, :, 2] < floor).all(1)
    used, tri = np.unique(light.tri[~hidden], return_inverse=True)
    return Light(light.p[used], tri.reshape(-1, 3), light.uv[~hidden], light.chart[~hidden])


def check(light, surface, ground=.05):
    """What makes a light mesh look cheap, as numbers: open edges that can be seen, needles, faces folded over their neighbours."""
    from mesh import unit
    tri = np.unique(np.round(light.p, 5), axis=0, return_inverse=True)[1].reshape(-1)[light.tri]
    a, b, c = (light.p[light.tri[:, i]] for i in range(3))
    big = np.cross(b - a, c - a)
    n = unit(big)
    long = np.max([np.linalg.norm(b - a, axis=1), np.linalg.norm(c - b, axis=1), np.linalg.norm(a - c, axis=1)], 0)
    thin = np.linalg.norm(big, axis=1) / np.maximum(long, 1e-9) ** 2
    e = np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]])
    f = np.tile(np.arange(len(tri)), 3)
    key = np.sort(e, 1)
    order = np.lexsort(key.T)
    key, f, mid = key[order], f[order], np.concatenate([(a + b) / 2, (b + c) / 2, (c + a) / 2])[order]
    same = (key[1:] == key[:-1]).all(1)
    alone = np.flatnonzero(~np.concatenate([[False], same]) & ~np.concatenate([same, [False]]))
    alone = mid[alone][mid[alone][:, 2] > ground]
    seen = int((inside(alone, surface) < .01).sum()) if len(alone) else 0
    pairs = np.flatnonzero(same)
    folded = np.einsum("ij,ij->i", n[f[pairs]], n[f[pairs + 1]]) < -.7
    return dict(open=seen, needles=int((thin < .06).sum()), folded=int(folded.sum()))
