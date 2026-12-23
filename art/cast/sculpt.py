"""Sculpting with distance fields. A model is a list of strokes: add a form, cut a form, melt it in with a soft edge.

Everything is a function of the place, so the same sculpt gives the dense mesh for pictures, the exact surface and
color for every pixel of a texture, and the soft shade. Axes as in the game: x right, y up, +z is the front.
The slow part is in sculpt.c, which is built with the system's C compiler on first use.
"""
import ctypes, hashlib, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
os.environ.setdefault("OPENBLAS_NUM_THREADS", "1"); os.environ.setdefault("VECLIB_MAXIMUM_THREADS", "1")
import numpy as np

F, I = np.float32, np.int32
WORKERS = 4

sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib"))  # last, because some names exist in both folders
from cache import private_cache

def _build():
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sculpt.c")
    with open(src, "rb") as f: lib = os.path.join(private_cache("sculpt"), hashlib.sha256(f.read()).hexdigest() + ".so")
    if not os.path.exists(lib):
        part = f"{lib}.{os.getpid()}"; subprocess.check_call(["cc", "-O3", "-ffast-math", "-fno-finite-math-only", "-shared", "-fPIC", src, "-o", part, "-lm"]); os.replace(part, lib)
    return ctypes.CDLL(lib)
C = _build()
OP = np.dtype([("how", I), ("kind", I), ("mat", I), ("mirror", I), ("n", I), ("off", I), ("end", I), ("pad", I), ("k", F), ("p", F, 23)])
_ptr = lambda a: a.ctypes.data_as(ctypes.c_void_p) if a is not None else None
def _split(n, size=40000):
    return [(i, min(i + size, n)) for i in range(0, n, size)]
def _spread(job, n, size=40000):
    parts = _split(n, size)
    if len(parts) == 1: job(*parts[0])
    elif parts:
        with ThreadPoolExecutor(WORKERS) as pool: list(pool.map(lambda r: job(*r), parts))

def vec(*a): return np.array(a, F)
def dot(a, b): return np.einsum("...i,...i->...", a, b)
def length(a): return np.sqrt(np.maximum(dot(a, a), 1e-20))
def norm(a): return a / length(a)[..., None]
def clamp(x, a=0.0, b=1.0): return np.minimum(np.maximum(x, a), b)
def smooth(a, b, x):
    t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t)
def mix(a, b, t): return a + (b - a) * t


# ---------------------------------------------------------------- forms: (kind, numbers, line of points)
def _row(*a): return np.concatenate([np.atleast_1d(np.asarray(x, F)).ravel() for x in a])
def ball(at, r, turn=None):
    """An ellipsoid. `turn` is a 3x3 matrix whose rows are its axes."""
    return 0, _row(at, r if np.ndim(r) else (r, r, r), turn if turn is not None else np.eye(3), 1.0 if turn is not None else 0.0), None
def limb(a, b, ra, rb):
    """A cone with round ends."""
    return 1, _row(a, b, ra, rb), None
def curve(points, n=24):
    """A smooth line through points (Catmull-Rom). Rows may have more than three numbers, all are smoothed."""
    p = np.array(points, F); m = len(p); out = []
    for t in np.linspace(0, m - 1, n):
        i = min(int(t), m - 2); f = t - i
        p1, p2 = p[i], p[i + 1]; p0 = p[i - 1] if i else 2 * p1 - p2; p3 = p[i + 2] if i + 2 < m else 2 * p2 - p1
        out.append(0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f ** 3))
    return np.array(out, F)
def tube(points, radius, n=16, flat=1.0, face=(0, 1, 0), ridges=0, depth=0.0, twist=0.0):
    """A soft tube along a line. radius(t) may change. flat < 1 makes it a ribbon that lies toward `face`.
    ridges and depth (share of the radius) cut fine grooves along it, as in a lock of hair."""
    c = curve(points, n)[:, :3]; t = np.linspace(0, 1, n, dtype=F); r = radius(t) if callable(radius) else np.full(n, radius, F)
    return 2, _row(flat, face, ridges, depth, twist), np.concatenate([c, r[:, None]], 1).astype(F)
def ring(at, axis, r, thick, flat=1.0): return 3, _row(at, norm(vec(*axis)), r, thick, flat), None
def box(at, half, edge, turn=None):
    return 4, _row(at, half, edge, turn if turn is not None else np.eye(3), 1.0 if turn is not None else 0.0), None
def plane(at, out, bend=0.0, across=(1, 0, 0), wave=0.0, waves=3, phase=0.0):
    """Everything behind a plane. It may bend and its edge may run in waves around the y axis."""
    return 5, _row(at, norm(vec(*out)), across, bend, wave, waves, phase), None

def scaled(form, middle, size):
    """The same form, larger or smaller around a place."""
    kind, nums, line = form; nums = nums.copy(); c = vec(*middle); at = lambda i: c + (nums[i:i + 3] - c) * size
    if kind != 2: nums[:3] = at(0)
    if kind == 0: nums[3:6] *= size
    if kind == 1: nums[3:6] = at(3); nums[6:8] *= size
    if kind == 2: line = line * size; line[:, :3] += c * (1 - size)
    if kind == 3: nums[6:8] *= size
    if kind == 4: nums[3:7] *= size
    return kind, nums, line

def axes(x=None, y=None, z=None):
    """A turn from two directions. The third is found."""
    if z is not None and y is not None: z = norm(vec(*z)); x = norm(np.cross(vec(*y), z)); y = np.cross(z, x)
    elif x is not None and y is not None: x = norm(vec(*x)); z = norm(np.cross(x, vec(*y))); y = np.cross(z, x)
    return np.stack([x, y, z]).astype(F)
def turned(rx=0, ry=0, rz=0):
    cx, sx, cy, sy, cz, sz = np.cos(rx), np.sin(rx), np.cos(ry), np.sin(ry), np.cos(rz), np.sin(rz)
    X = np.array([[1, 0, 0], [0, cx, -sx], [0, sx, cx]]); Y = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]]); Z = np.array([[cz, -sz, 0], [sz, cz, 0], [0, 0, 1]])
    return (Y @ X @ Z).T.astype(F)


# ---------------------------------------------------------------- noise
def noise(p, size=1.0, seed=0):
    """Soft noise from -1 to 1. `size` is the width of one bump in metres."""
    p = np.ascontiguousarray(p, F); o = np.empty(len(p), F)
    _spread(lambda a, b: C.noise(_ptr(p[a:b]), b - a, ctypes.c_float(size), seed, _ptr(o[a:b])), len(p)); return o
def fbm(p, size, octaves=4, seed=0, gain=0.5):
    o, a, t = 0, 1.0, 0.0
    for k in range(octaves): o = o + a * noise(p, size / 2 ** k, seed + k); t += a; a *= gain
    return o / t
def cells(p, size, seed=0):
    """Distances to the nearest and second nearest scattered point, and a number for the cell."""
    p = np.ascontiguousarray(p, F); a, b, t = np.empty((3, len(p)), F)
    _spread(lambda i, j: C.cells(_ptr(p[i:j]), j - i, ctypes.c_float(size), seed, _ptr(a[i:j]), _ptr(b[i:j]), _ptr(t[i:j])), len(p)); return a, b, t


# ---------------------------------------------------------------- the sculpt
class Sculpt:
    """Strokes in order. `mat` names what a form is made of; the outermost form gives the material of a place."""
    def __init__(self):
        self.rows, self.pool, self.names, self.skin, self._ready = [], [], [], None, None
        self.combed = {}  # what a look needs again and again about its strokes
        self.frame = None  # (middle, size): all forms put in now are scaled around that place
    def _mat(self, mat):
        if mat is None: return -1
        if mat not in self.names: self.names.append(mat)
        return self.names.index(mat)
    def _put(self, how, form, mat, k, mirror=0):
        r = np.zeros((), OP); r["how"], r["k"], r["mat"], r["mirror"] = how, k, self._mat(mat), mirror; self._ready = None
        if form is not None:
            kind, nums, line = form if self.frame is None else scaled(form, *self.frame); r["kind"] = kind; r["p"][:len(nums)] = nums
            if line is not None: r["off"], r["n"] = sum(len(x) for x in self.pool), len(line); self.pool.append(line.ravel())
        self.rows.append(r); return len(self.rows) - 1
    def add(self, form, mat=None, k=0.0, both=False):
        self._put(0, form, mat, k)
        if both: self._put(0, form, mat, k, 1)
        return self
    def cut(self, form, mat=None, k=0.0, both=False):
        self._put(1, form, mat, k)
        if both: self._put(1, form, mat, k, 1)
        return self
    def keep(self, form, mat=None): self._put(4, form, mat, 0.0); return self
    def group(self, k=0.0):
        """`with s.group(): ...` builds one form of its own, which then joins the rest."""
        s = self
        class G:
            def __enter__(g): g.at = s._put(2, None, None, 0.0); return s
            def __exit__(g, *_): s.rows[g.at]["end"] = s._put(3, None, None, k)
        return G()
    def only(self, a, b):
        """A sculpt of the strokes a to b alone. It keeps the names of the materials."""
        q = Sculpt(); q.names, q.pool, q.skin = self.names, self.pool, self.skin
        for r in self.rows[a:b]: r = r.copy(); r["end"] = max(int(r["end"]) - a, 0); q.rows.append(r)
        return q
    def mat(self, name): return self.names.index(name) if name in self.names else -9

    def field(self, p, more=False, run=64):
        """Distance and material of places (N, 3). `more` also gives the share along a tube and the number of the stroke."""
        if self._ready is None:
            rows = [r.copy() for r in self.rows]
            for r in [r for r in rows if r["how"] == 2 and not r["end"]][::-1]:  # a group may still be open while its parts are measured
                r["end"] = len(rows); q = np.zeros((), OP); q["how"] = 3; rows.append(q)
            self._ready = (np.array(rows, OP), np.concatenate(self.pool) if self.pool else np.zeros(4, F))
        ops, pool = self._ready; p = np.ascontiguousarray(p, F); n = len(p); d, w = np.empty(n, F), np.empty(n, F); m, o = np.empty(n, I), np.empty(n, I)
        _spread(lambda a, b: C.field(_ptr(ops), len(ops), _ptr(pool), _ptr(p[a:b]), b - a, run, _ptr(d[a:b]), _ptr(m[a:b]), _ptr(w[a:b]), _ptr(o[a:b])), n, max(run * 64, 20000 // run * run))
        return (d, m, w, o) if more else (d, m)
    def full(self, p):
        """Distance with the fine relief of `skin(places, materials)`."""
        d, m = self.field(p)
        if self.skin is not None:
            near = np.nonzero(np.abs(d) < 0.03)[0]
            if len(near): d[near] -= self.skin(p[near], m[near]).astype(F)
        return d, m
    def normal(self, p, e=0.0012, plain=False):
        o = np.zeros_like(p); f = self.field if plain else self.full
        for s in ((1, -1, -1), (-1, -1, 1), (-1, 1, -1), (1, 1, 1)): v = vec(*s); o += v * f(p + v * e)[0][:, None]
        return norm(o)
    def hit(self, a, way, far=0.5):
        """Where a ray from `a` meets the sculpt so far."""
        a, way, t = vec(*a), norm(vec(*way)), 0.0
        for _ in range(60): t += float(self.field((a + way * t)[None])[0][0]) * 0.9
        return a + way * min(t, far)
    def settle(self, p, steps=3, e=0.0012, plain=False):
        """Moves places onto the surface."""
        f = self.field if plain else self.full
        for _ in range(steps): p = (p - self.normal(p, e, plain) * clamp(f(p)[0], -0.02, 0.02)[:, None] * 0.9).astype(F)
        return p
    def shade(self, p, n, reach=0.06, steps=5):
        """Soft shade from the forms around a place: 1 open, 0 in a deep fold."""
        o = np.zeros(len(p), F); w = 0.0
        for i in range(1, steps + 1):
            h = reach * (i / steps) ** 1.5; k = 0.72 ** i; o += k * clamp((h - self.field(p + n * h)[0]) / h, 0, 1.6); w += k
        return clamp(1 - o / w * 0.95)


# ---------------------------------------------------------------- mesh of the surface
def mesh(s, lo, hi, h, log=print):
    """A dense net over the surface with cells of size h. Returns places and quads."""
    lo = vec(*lo); B = 8; n = np.ceil((vec(*hi) - lo) / (h * B)).astype(int); H = h * B
    blocks = np.stack(np.meshgrid(*[np.arange(k) for k in n], indexing="ij"), -1).reshape(-1, 3)
    blocks = blocks[np.abs(s.field((lo + (blocks + 0.5) * H).astype(F), run=4)[0]) < H * 1.6]
    o = np.stack(np.meshgrid(*[np.arange(B + 1)] * 3, indexing="ij"), -1).reshape(-1, 3)
    pos, keys, quads = [], [], []; N = (n * B + 2).astype(np.int64)
    K = lambda c: c[..., 0] * (N[1] * N[2]) + c[..., 1] * N[2] + c[..., 2]
    edges = [(a, b) for a in range(8) for b in range(a + 1, 8) if bin(a ^ b).count("1") == 1]
    Q = np.array([[c >> 2 & 1, c >> 1 & 1, c & 1] for c in range(8)])
    for i in range(0, len(blocks), 1500):
        b = blocks[i:i + 1500]; p = (lo + (b[:, None] * B + o[None]).reshape(-1, 3) * h).astype(F)
        d = s.field(p, run=len(o))[0].reshape(len(b), B + 1, B + 1, B + 1)
        cor = np.stack([d[:, x:x + B, y:y + B, z:z + B] for x, y, z in Q], -1); ins = cor < 0; both = ins.any(-1) & ~ins.all(-1)
        w = np.argwhere(both); v = cor[both]; acc = np.zeros((len(v), 3), F); cnt = np.zeros(len(v), F)
        for a, e in edges:
            x = (v[:, a] < 0) != (v[:, e] < 0); t = np.where(x, v[:, a] / np.where(x, v[:, a] - v[:, e], 1), 0)[:, None]
            acc += np.where(x[:, None], Q[a] + (Q[e] - Q[a]) * t, 0); cnt += x
        cell = b[w[:, 0]] * B + w[:, 1:]; pos.append(lo + (cell + acc / cnt[:, None]) * h); keys.append(K(cell.astype(np.int64)))
        for ax in range(3):
            e = np.eye(3, dtype=int)[ax]; f0 = d[:, :B, :B, :B] < 0; f1 = d[:, e[0]:B + e[0], e[1]:B + e[1], e[2]:B + e[2]] < 0; w = np.argwhere(f0 != f1)
            if not len(w): continue
            g = (b[w[:, 0]] * B + w[:, 1:]).astype(np.int64); u, v_ = np.eye(3, dtype=np.int64)[(ax + 1) % 3], np.eye(3, dtype=np.int64)[(ax + 2) % 3]
            q = np.stack([K(g - u - v_), K(g - v_), K(g), K(g - u)], -1); fl = f1[tuple(w.T)]; q[fl] = q[fl][:, ::-1]; quads.append(q)
    pos = np.concatenate(pos).astype(F); keys = np.concatenate(keys); order = np.argsort(keys); keys = keys[order]; pos = pos[order]
    q = np.concatenate(quads); j = np.minimum(np.searchsorted(keys, q), len(keys) - 1); ok = (keys[j] == q).all(-1)
    log(f"  net: {len(pos)} places, {ok.sum()} quads, {(~ok).sum()} open"); return pos, j[ok]
