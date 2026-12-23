"""Sculpting with distance fields: a shape is a function of points in space, so forms can melt, cut and warp each other.

Points are float32 arrays (n, 3), metres, z up. A field returns the distance to the surface, negative inside.
`carve` turns a field into a dense smooth mesh. It looks only near the surface, so voxels may be small.
"""
import os

from cache import private_cache

os.environ["NUMBA_CACHE_DIR"] = private_cache("numba")
os.environ.setdefault("NUMBA_NUM_THREADS", "4")
import numpy as np
from numba import njit, prange

F = np.float32
_N = 64
_rng = np.random.default_rng(77)
_grad = _rng.normal(size=(_N ** 3, 3)).astype(F)
_grad /= np.linalg.norm(_grad, axis=1, keepdims=True)
_dots = _rng.random((_N ** 3, 4)).astype(F)
_quick = njit(parallel=True, fastmath=True, cache=True)


def vec(*a):
    return np.array(a, F)


def length(p):
    return np.sqrt(np.einsum("ij,ij->i", p, p))


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mix(a, b, t):
    return a + (b - a) * t


# ---------- noise ----------

@_quick
def _noise(p, size, move, grad):
    out = np.empty(len(p), np.float32)
    for i in prange(len(p)):
        x, y, z = p[i, 0] / size[0] + move, p[i, 1] / size[1] + move, p[i, 2] / size[2] + move
        a, b, c = np.floor(x), np.floor(y), np.floor(z)
        x, y, z, a, b, c = x - a, y - b, z - c, int(a), int(b), int(c)
        u, v, w = (x * x * x * (x * (x * 6 - 15) + 10), y * y * y * (y * (y * 6 - 15) + 10), z * z * z * (z * (z * 6 - 15) + 10))
        total = 0.0
        for da in (0, 1):
            for db in (0, 1):
                for dc in (0, 1):
                    k = (((a + da) & 63) << 12) + (((b + db) & 63) << 6) + ((c + dc) & 63)
                    weight = (u if da else 1 - u) * (v if db else 1 - v) * (w if dc else 1 - w)
                    total += weight * (grad[k, 0] * (x - da) + grad[k, 1] * (y - db) + grad[k, 2] * (z - dc))
        out[i] = total * 1.7
    return out


def _three(size):
    return np.broadcast_to(np.asarray(size, F), 3).copy()


def noise(p, size=1.0, seed=0):
    """Soft waves between about -1 and 1. `size` is the width of one wave in metres, one number or three."""
    return _noise(np.ascontiguousarray(p, F), _three(size), seed * 7.313 + .37, _grad)


def fbm(p, size=1.0, octaves=4, seed=0, keep=0.5):
    """Several layers of noise, each half as wide."""
    out, amp, total, size = 0, 1.0, 0.0, np.asarray(size, F)
    for o in range(octaves):
        out = out + noise(p, size, seed + o * 3.1) * F(amp)
        total += amp
        amp *= keep
        size = size / 2.03
    return out / F(total)


@_quick
def _cells(p, size, move, jitter, dots):
    out = np.empty((3, len(p)), np.float32)
    for i in prange(len(p)):
        x, y, z = p[i, 0] / size[0] + move, p[i, 1] / size[1] + move, p[i, 2] / size[2] + move
        a, b, c = np.floor(x), np.floor(y), np.floor(z)
        x, y, z, a, b, c = x - a, y - b, z - c, int(a), int(b), int(c)
        one, two, name = 9.0, 9.0, 0.0
        for da in (-1, 0, 1):
            for db in (-1, 0, 1):
                for dc in (-1, 0, 1):
                    k = (((a + da) & 63) << 12) + (((b + db) & 63) << 6) + ((c + dc) & 63)
                    d = (da + .5 + (dots[k, 0] - .5) * jitter - x) ** 2 + (db + .5 + (dots[k, 1] - .5) * jitter - y) ** 2 + (dc + .5 + (dots[k, 2] - .5) * jitter - z) ** 2
                    if d < one:
                        one, two, name = d, one, dots[k, 3]
                    elif d < two:
                        two = d
        out[0, i], out[1, i], out[2, i] = np.sqrt(one), np.sqrt(two), name
    return out


def cells(p, size=1.0, seed=0, jitter=0.9):
    """Cells like foam or cracked mud: distance to the nearest middle, to the second, and a random number for each cell."""
    return _cells(np.ascontiguousarray(p, F), _three(size), seed * 5.71 + .5, jitter, _dots)


@_quick
def _facets(p, size, move, tilt, soft, dots):
    out = np.empty((2, len(p)), np.float32)
    for i in prange(len(p)):
        x, y, z = p[i, 0] / size[0] + move, p[i, 1] / size[1] + move, p[i, 2] / size[2] + move
        a, b, c = np.floor(x), np.floor(y), np.floor(z)
        x, y, z, a, b, c = x - a, y - b, z - c, int(a), int(b), int(c)
        one, two = 9.0, 9.0
        for turn in (0, 1):
            total, weight = 0.0, 0.0
            for da in (-1, 0, 1):
                for db in (-1, 0, 1):
                    for dc in (-1, 0, 1):
                        k = (((a + da) & 63) << 12) + (((b + db) & 63) << 6) + ((c + dc) & 63)
                        u, v, w = da + .5 + (dots[k, 0] - .5) * .85 - x, db + .5 + (dots[k, 1] - .5) * .85 - y, dc + .5 + (dots[k, 2] - .5) * .85 - z
                        d = np.sqrt(u * u + v * v + w * w)
                        if turn == 0:
                            if d < one:
                                one, two = d, one
                            elif d < two:
                                two = d
                        else:
                            share = np.exp(-(d - one) / soft)
                            m = (k * 7 + 13) & 262143
                            total += share * (dots[k, 3] * 2 - 1 + tilt * ((dots[m, 0] - .5) * u + (dots[m, 1] - .5) * v + (dots[m, 2] - .5) * w))
                            weight += share
        out[0, i], out[1, i] = total / weight, two - one
    return out


def facets(p, size=1.0, seed=0, tilt=1.6, soft=.05):
    """Stone as a chisel leaves it: flat faces, each at its own depth and tilt (about -1 to 1), and how far the next edge is."""
    return _facets(np.ascontiguousarray(p, F), _three(size), seed * 3.93 + .5, tilt, soft, _dots)


def warp(p, size, amount, seed=0):
    """Bends space, so that straight forms become grown ones."""
    return p + np.stack([noise(p, size, seed + 11), noise(p, size, seed + 23), noise(p, size, seed + 37)], 1) * np.asarray(amount, F)


# ---------- forms ----------

def sphere(p, at, r):
    return length(p - vec(*at)) - F(r)


def egg(p, at, radii):
    """An ellipsoid."""
    q = p - vec(*at)
    r = vec(*radii)
    a, b = length(q / r), length(q / (r * r))
    return a * (a - 1) / np.maximum(b, 1e-6)


def box(p, half, soft=0.0):
    q = np.abs(p) - vec(*half) + F(soft)
    return length(np.maximum(q, 0)) + np.minimum(q.max(1), 0) - F(soft)


def disc(p, r, half, soft=0.0):
    """A flat cylinder around z."""
    a = np.hypot(p[:, 0], p[:, 1]) - F(r) + F(soft)
    b = np.abs(p[:, 2]) - F(half) + F(soft)
    return np.minimum(np.maximum(a, b), 0) + np.hypot(np.maximum(a, 0), np.maximum(b, 0)) - F(soft)


def limb(p, a, b, ra, rb):
    """A round stick from a to b that gets thinner or thicker."""
    a, b = vec(*a), vec(*b)
    ba = b - a
    t = np.clip(((p - a) @ ba) / max(float(ba @ ba), 1e-9), 0, 1)
    return length(p - a - t[:, None] * ba) - mix(F(ra), F(rb), t)


@_quick
def _limbs(p, a, b, ra, rb, k, reach, lo, size, count, start, items):
    out, who = np.empty(len(p), np.float32), np.full(len(p), -1, np.int32)
    for i in prange(len(p)):
        c0, c1, c2 = int((p[i, 0] - lo[0]) / size), int((p[i, 1] - lo[1]) / size), int((p[i, 2] - lo[2]) / size)
        out[i] = reach
        if c0 < 0 or c1 < 0 or c2 < 0 or c0 >= count[0] or c1 >= count[1] or c2 >= count[2]:
            continue
        cell = (c0 * count[1] + c1) * count[2] + c2
        low, total = reach, 0.0
        for n in range(start[cell], start[cell + 1]):
            m = items[n]
            x, y, z = b[m, 0] - a[m, 0], b[m, 1] - a[m, 1], b[m, 2] - a[m, 2]
            u, v, w = p[i, 0] - a[m, 0], p[i, 1] - a[m, 1], p[i, 2] - a[m, 2]
            t = min(max((u * x + v * y + w * z) / max(x * x + y * y + z * z, 1e-9), 0.0), 1.0)
            d = np.sqrt((u - t * x) ** 2 + (v - t * y) ** 2 + (w - t * z) ** 2) - (ra[m] + (rb[m] - ra[m]) * t)
            if d < low:
                low, who[i] = d, m
            total += np.exp(-d / k)
        if who[i] >= 0:
            out[i] = min(-k * np.log(total), reach)
    return out, who


def limbs(p, a, b, ra, rb, k=0.02, reach=None):
    """Many round sticks at once, melted together over k metres. Returns the distance, and which stick is nearest (-1: none).

    a, b: ends (m, 3). ra, rb: thickness at the ends (m,). Only sticks close to a point are looked at, so thousands are fine.
    """
    a, b, ra, rb = (np.ascontiguousarray(x, F) for x in (a, b, ra, rb))
    reach = reach or max(float(max(ra.max(), rb.max())), .02) * 2.5 + k * 6
    wide = np.maximum(ra, rb)[:, None] + reach
    low, high = np.minimum(a, b) - wide, np.maximum(a, b) + wide
    lo = low.min(0)
    size = max(float((high - low).max(1).mean()) * .5, float((high.max(0) - lo).max()) / 90)
    count = np.floor((high.max(0) - lo) / size).astype(np.int64) + 1
    first, last = np.floor((low - lo) / size).astype(int), np.floor((high - lo) / size).astype(int)
    where, items = [], []
    for m, (f, g) in enumerate(zip(first, last)):
        x, y, z = np.meshgrid(*[np.arange(f[n], g[n] + 1) for n in range(3)], indexing="ij")
        c = ((x * count[1] + y) * count[2] + z).reshape(-1)
        where.append(c)
        items.append(np.full(len(c), m))
    where, items = np.concatenate(where), np.concatenate(items)
    order = np.argsort(where, kind="stable")
    start = np.concatenate([[0], np.cumsum(np.bincount(where, minlength=int(count.prod())))])
    return _limbs(np.ascontiguousarray(p, F), a, b, ra, rb, k, reach, lo, size, count, start, items[order])


@_quick
def _gem(p, n, h, k):
    out = np.empty(len(p), np.float32)
    for i in prange(len(p)):
        top = -1e9
        for j in range(len(n)):
            top = max(top, p[i, 0] * n[j, 0] + p[i, 1] * n[j, 1] + p[i, 2] * n[j, 2] - h[j])
        total = 0.0
        for j in range(len(n)):
            total += np.exp((p[i, 0] * n[j, 0] + p[i, 1] * n[j, 1] + p[i, 2] * n[j, 2] - h[j] - top) / k)
        out[i] = top + k * np.log(total) - .7 * k
    return out


def gem(p, normals, heights, k=0.05):
    """A block with flat sides and soft edges, the start of a rock with character."""
    return _gem(np.ascontiguousarray(p, F), np.asarray(normals, F), np.asarray(heights, F), k)


# ---------- joining ----------

def melt(a, b, k):
    h = np.maximum(k - np.abs(a - b), 0) / k
    return np.minimum(a, b) - h * h * F(k * 0.25)


def cut(a, b, k=0.01):
    """a without b."""
    h = np.maximum(k - np.abs(a + b), 0) / k
    return np.maximum(a, -b) + h * h * F(k * 0.25)


def turn(p, yaw=0.0, pitch=0.0, roll=0.0, at=(0, 0, 0)):
    """The point as a part sees it that stands at `at` and is turned by these angles."""
    return (p - vec(*at)) @ matrix(yaw, pitch, roll)


def matrix(yaw=0.0, pitch=0.0, roll=0.0):
    cy, sy, cp, sp, cr, sr = np.cos(yaw), np.sin(yaw), np.cos(pitch), np.sin(pitch), np.cos(roll), np.sin(roll)
    z = np.array([[cy, -sy, 0], [sy, cy, 0], [0, 0, 1]])
    x = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]])
    y = np.array([[cr, 0, sr], [0, 1, 0], [-sr, 0, cr]])
    return (z @ x @ y).astype(F)


def trace(field, start, way, far, steps=40):
    """Walks from places inside a form along directions until its surface. For light meshes that must fit a sculpt."""
    start, way = np.asarray(start, F), np.asarray(way, F)
    r = np.zeros(len(start), F)
    for _ in range(steps):
        r = np.clip(r - field(start + way * r[:, None]) * F(.8), 0, far)
    return start + way * r[:, None]


# ---------- from field to mesh ----------

def carve(field, lo, hi, voxel, slack=1.6):
    """The surface of a field inside a box, as smooth quads: (vertices, faces).

    slack: how much the field may overstate distances. Raise it when warps tear holes.
    """
    lo, hi = vec(*lo), vec(*hi)
    blocks = np.ceil((hi - lo) / voxel / 16).astype(int) + 1
    grid = np.full(blocks * 16 + 1, 1.0, F)
    # Which blocks can hold surface: ask at their middles, first large ones, then their eighths.
    live, step = np.stack(np.meshgrid(*[np.arange(x) for x in blocks], indexing="ij"), -1).reshape(-1, 3), 16
    while True:
        middle = _ask(field, lo, (live + .5) * step, voxel)
        reach = step * voxel * .87 * slack
        for i in live[middle < -reach] * step:
            grid[i[0]:i[0] + step + 1, i[1]:i[1] + step + 1, i[2]:i[2] + step + 1] = -1
        live = live[np.abs(middle) <= reach]
        if step == 4:
            break
        step //= 2
        live = (live[:, None] * 2 + np.array(list(np.ndindex(2, 2, 2)))[None]).reshape(-1, 3)
    wanted = np.zeros(grid.shape, bool)
    for o in np.ndindex(5, 5, 5):
        i = live * 4 + o
        wanted[i[:, 0], i[:, 1], i[:, 2]] = True
    at = np.argwhere(wanted)
    grid[wanted] = _ask(field, lo, at, voxel)
    return nets(grid, lo, voxel)


def nets(grid, lo, voxel):
    """Surface nets: one vertex in each cell that the surface crosses, in the middle of its crossings."""
    inside = grid < 0
    count = np.zeros(np.array(grid.shape) - 1, np.int8)
    for a in (0, 1):
        for b in (0, 1):
            for c in (0, 1):
                count += inside[a:grid.shape[0] - 1 + a, b:grid.shape[1] - 1 + b, c:grid.shape[2] - 1 + c]
    cell = np.argwhere((count > 0) & (count < 8)).astype(np.int32)
    where = np.full(count.shape, -1, np.int32)
    where[cell[:, 0], cell[:, 1], cell[:, 2]] = np.arange(len(cell))
    total, hits = np.zeros((len(cell), 3), F), np.zeros(len(cell), F)
    corners = [np.array(c) for c in np.ndindex(2, 2, 2)]
    for c in corners:
        for axis in range(3):
            if c[axis]:
                continue
            e = c.copy()
            e[axis] = 1
            p, q = cell + c, cell + e
            dp, dq = grid[p[:, 0], p[:, 1], p[:, 2]], grid[q[:, 0], q[:, 1], q[:, 2]]
            hit = (dp < 0) != (dq < 0)
            t = np.where(hit, dp / np.where(hit, dp - dq, 1), 0)
            total += hit[:, None] * (c.astype(F) + (np.arange(3) == axis) * t[:, None])
            hits += hit
    points = lo + (cell + total / hits[:, None]) * voxel
    faces = []
    for axis in range(3):
        u, v = (axis + 1) % 3, (axis + 2) % 3
        a = [slice(None)] * 3
        z = [slice(None)] * 3
        a[axis], z[axis] = slice(None, -1), slice(1, None)
        first = inside[tuple(a)]
        for flip in (False, True):
            e = np.argwhere(first & ~inside[tuple(z)] if not flip else ~first & inside[tuple(z)]).astype(np.int32)
            e = e[(e[:, u] > 0) & (e[:, v] > 0) & (e[:, u] < count.shape[u]) & (e[:, v] < count.shape[v])]
            quad = []
            for du, dv in ((1, 1), (0, 1), (0, 0), (1, 0)):
                c = e.copy()
                c[:, u] -= du
                c[:, v] -= dv
                quad.append(where[c[:, 0], c[:, 1], c[:, 2]])
            quad = np.stack(quad, 1)
            faces.append(quad[:, ::-1] if flip else quad)
    faces = np.concatenate(faces)
    return points.astype(F), faces[(faces >= 0).all(1)]


def _ask(field, lo, at, voxel):
    return np.concatenate([field((lo + part.astype(F) * voxel).astype(F)) for part in np.array_split(at, len(at) // 300000 + 1)]).astype(F)
