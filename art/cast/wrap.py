"""Light game meshes with clean loops, laid over a sculpt.

A model is a list of lofts: rings along a line, each corner sent outward until it meets the sculpt of that one part.
So a finger, a fin or a lock of hair keeps its rim, its loops and a straight picture, which no automatic reduction can do.
Parts may stand inside each other; triangles that nobody can see are taken out.
"""
from sculpt import *


class Loft:
    """line: places from start to end. rings: how many, or their shares (0 to 1). sides: corners in one ring.
    size: (across, up) how far a corner may go, numbers or functions of the share. up: where the second number points.
    caps: which ends close in one point on the surface. reach: how far the picture looks for the sculpt.
    front: more corners toward `up` (0 none, 1 many). zoom: size in the picture. hollow: open cloth, met from outside. hide: how deep a
    triangle must lie under everything to be left out; parts that a joint moves apart need more. even: left and right share their part of the picture. both: a mirrored copy
    is made at the end, by a flip like (1, 1, -1) if it is not the usual one. rig: moving numbers for places, see beast.py. level: turns the rings to one way, or to a function of the share.
    dome: how high to look. Then the first ring is the outline, `rings` are shares of the way from there to the middle, and the
    picture lies flat on it: for a coin, a heart, the end of a barrel. spokes: the way (across, up) and reach of every corner instead of sides and size.
    inside: the sculpt is a hollow place, such as a throat, and is seen from within.
    soft: how far apart the relief is measured. More makes small pits calm, as in a face.
    mid: (rings, corners) steps of a third shape between near and far, for the lowest tier near the camera. See `parts`."""
    def __init__(self, name, sculpt, line, rings, sides, size, up=(0, 0, 1), caps=(False, False), reach=0.012, front=0.0, zoom=1.0, tag=0, level=None, hollow=False, hide=0.03, even=False, both=False, rig=None, dome=0.0, spokes=None, inside=False, mid=(2, 2), soft=0.0009):
        self.name, self.s, self.up, self.caps, self.reach, self.zoom, self.tag, self.hollow, self.hide, self.even, self.both, self.rig = name, sculpt, vec(*up), caps, reach, zoom, tag, hollow, hide, even, both, rig
        self.t = np.linspace(0, 1, rings, dtype=F) if np.ndim(rings) == 0 else np.array(rings, F); self.sides, self.size, self.front, self.level = sides, size, front, level
        self.line = np.array(line, F); self.dome, self.inside, self.mid, self.fine = dome, inside, mid, soft; self.spokes = None if spokes is None else np.array(spokes, F); self.flip = vec(*(both if np.ndim(both) else (-1, 1, 1)))
        if spokes is not None: self.sides = len(spokes) - 1

    def _at(self, t):
        fine = curve(self.line, 200); far = np.concatenate([[0], np.cumsum(length(np.diff(fine, axis=0)))]); far /= far[-1]
        at = np.stack([np.interp(t, far, fine[:, i]) for i in range(3)], -1); e = 0.02
        way = norm(np.stack([np.interp(np.clip(t + e, 0, 1), far, fine[:, i]) - np.interp(np.clip(t - e, 0, 1), far, fine[:, i]) for i in range(3)], -1)); return at.astype(F), way.astype(F)

    def build(self):
        """Corners (rings, sides + 1, 3). The seam lies opposite to `up`, and its corners stand twice."""
        at, way = self._at(self.t)
        if self.level is not None: way = norm(np.array([self.level(t) if callable(self.level) else self.level for t in self.t], F))
        u = norm(self.up - way * (way @ self.up)[:, None]); x = np.cross(u, way); n = self.sides
        a = np.linspace(-np.pi, np.pi, n + 1); a = a - self.front * 0.5 * np.sin(a)
        num = lambda f: np.array([f(t) if callable(f) else f for t in self.t], F); sx, sy = num(self.size[0]), num(self.size[1])
        # Corners are spread over an ellipse, so that thin things keep corners on their rim.
        ray = x[:, None] * (np.sin(a)[None] * sx[:, None])[..., None] + u[:, None] * (np.cos(a)[None] * sy[:, None])[..., None]
        if self.spokes is not None: ray = np.tile(x[0] * self.spokes[:, :1] + u[0] * self.spokes[:, 1:], (len(self.t), 1, 1)).astype(F)
        if self.dome:
            rim = self._cast(np.repeat(at[:1], n + 1, 0), ray[0]); rim[-1] = rim[0]; self.flat = (x[0], u[0]); p = at[0] + (rim - at[0])[None] * (1 - self.t)[:, None, None]
            q = p[1:].reshape(-1, 3).astype(F); p[1:] = self._cast(q, np.tile(way[0] * self.dome, (len(q), 1)), skin=True).reshape(-1, n + 1, 3); return p.astype(F)
        p = self._cast(np.repeat(at[:, None], n + 1, 1).reshape(-1, 3), ray.reshape(-1, 3)).reshape(len(at), n + 1, 3); p[:, -1] = p[:, 0]
        for end, k in ((0, 0), (1, -1)):
            if self.caps[end]: far = max(sx[k], sy[k], 0.004) * 3; p[k] = self._cast(at[k][None], way[k][None] * (far if end else -far))[0]
            if self.caps[end] and self.hollow: p[k] = at[k] + way[k] * (-0.025 if end else 0.025)  # the dark inside
        return p

    def _cast(self, a, ray, steps=28, skin=False):
        """The first place on each ray where the sculpt ends, or the end of the ray."""
        field = self.s.full if skin else self.s.field; n = len(a); s = np.linspace(0, 1, steps + 1, dtype=F); d = field((a[:, None] + ray[:, None] * s[None, :, None]).reshape(-1, 3).astype(F))[0].reshape(n, -1)
        out = d > 0; first = np.where(out.any(1), out.argmax(1), steps)
        if self.hollow and len(a) > 1: last = steps - (~out[:, ::-1]).argmax(1); first = np.where(out.all(1), 0, np.minimum(last + 1, steps))
        lo, hi = s[np.maximum(first - 1, 0)], s[first]; lost = ~out[np.arange(n), first]
        for _ in range(9):
            m = (lo + hi) / 2; o = field((a + ray * m[:, None]).astype(F))[0] > 0; hi = np.where(o & ~lost, m, hi); lo = np.where(o | lost, lo, m)
        return (a + ray * np.where(lost, 1.0, (lo + hi) / 2)[:, None]).astype(F)


def _pack(sizes):
    """Places rectangles (w, h) in the smallest square. Returns their corners and the side of the square."""
    order = sorted(range(len(sizes)), key=lambda i: -max(sizes[i])); area = sum(w * h for w, h in sizes); side = area ** 0.5 * 1.04
    while True:
        line, out = [(0.0, 0.0, side)], {}  # skyline: (x, y, width)
        for i in order:
            w, h = sizes[i]; best = None
            for k in range(len(line)):
                x, y, room, j = line[k][0], 0.0, 0.0, k
                if x + w > side + 1e-9: continue
                while room < w - 1e-9: y = max(y, line[j][1]); room += line[j][2]; j += 1
                if y + h <= side + 1e-9 and (best is None or (y + h, x) < best[:2]): best = (y + h, x, y)
            if best is None: break
            top, x, y = best; out[i] = (x, y); new = []
            for a, b, c in line:
                if a < x: new.append((a, b, min(c, x - a)))
                if a + c > x + w: s = max(a, x + w); new.append((s, b, a + c - s))
            line = sorted([q for q in new if q[2] > 1e-9] + [(x, top, w)])
        if len(out) == len(sizes): return [out[i] for i in range(len(sizes))], side
        side *= 1.015


class Wrapped:
    """The finished net: p, n, uv, tri, and for each triangle its loft in `of`."""

def wrap(lofts, full, pixels, gap=3, log=print):
    """Builds all lofts, drops what lies too deep under the whole sculpt, and lays out the picture."""
    P, T, UV, OF, FAR, MID, sizes, base = [], [], [], [], [], [], [], 0
    for i, l in enumerate(lofts):
        g = l.build(); r, c = g.shape[:2]; idx = np.arange(r * c).reshape(r, c); q = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
        d1 = length(g.reshape(-1, 3)[q[:, 0]] - g.reshape(-1, 3)[q[:, 2]]); d2 = length(g.reshape(-1, 3)[q[:, 1]] - g.reshape(-1, 3)[q[:, 3]])
        t = np.where((d1 <= d2)[:, None, None], q[:, [[0, 1, 2], [0, 2, 3]]], q[:, [[0, 1, 3], [1, 2, 3]]]).reshape(-1, 3); flat = g.reshape(-1, 3)
        big = length(np.cross(flat[t[:, 1]] - flat[t[:, 0]], flat[t[:, 2]] - flat[t[:, 0]])); t = t[big > 1e-9]
        # From far away every second ring and every second corner is enough. They keep their place in the picture.
        def fewer(*steps):
            a, b = [np.unique(np.concatenate([np.arange(0, k, j), [k - 1]])) for k, j in zip((r, c), steps)]; x = idx[np.ix_(a, b)]; f = np.stack([x[:-1, :-1], x[:-1, 1:], x[1:, 1:], x[1:, :-1]], -1).reshape(-1, 4)[:, [[0, 1, 2], [0, 2, 3]]].reshape(-1, 3)
            return f[length(np.cross(flat[f[:, 1]] - flat[f[:, 0]], flat[f[:, 2]] - flat[f[:, 0]])) > 1e-9]
        far, mid_ = fewer(2, 2), fewer(*l.mid)
        # Deep inside: every corner and the middle.
        deep = full.field(flat)[0] < -l.hide; mid = full.field(flat[t].mean(1))[0] < -l.hide; t = t[~(deep[t].all(1) & mid)]; far, mid_ = far[~deep[far].all(1)], mid_[~deep[mid_].all(1)]
        if not len(t): sizes.append((0.001, 0.001)); P.append(flat[:0]); UV.append(np.zeros((0, 2), F)); T.append(np.zeros((0, 3), I)); OF.append(np.zeros(0, I)); FAR.append(np.zeros((0, 3), I)); MID.append(np.zeros((0, 3), I)); continue
        used = np.unique(t // c); r0, r1 = used.min(), used.max(); across = np.percentile(length(np.diff(g, axis=1)).sum(1)[r0:r1 + 1], 75); lens = length(np.diff(g, axis=0)).mean(1); v = np.concatenate([[0], np.cumsum(np.maximum(lens, 1e-5))]); v = v - v[r0]; tall = v[r1]
        turn = length(np.diff(g, axis=1))[r0:r1 + 1].mean(0); h = np.concatenate([[0], np.cumsum(turn)]) / max(turn.sum(), 1e-9)
        if l.even: h = np.abs(2 * np.linspace(0, 1, c) - 1) if l.front == 0 else np.abs(2 * h - 1); across /= 2
        uv = np.stack([np.tile(h, (r, 1)), np.tile((v / tall)[:, None], (1, c))], -1).reshape(-1, 2)
        if l.dome: uv = np.stack([flat @ a for a in l.flat], 1); uv -= uv.min(0); across, tall = uv.max(0); uv /= uv.max(0)
        keep, inv = np.unique(np.concatenate([t, far, mid_]), return_inverse=True); inv = inv.reshape(-1, 3).astype(I) + base; sizes.append((max(across, .002) * l.zoom, max(tall, .002) * l.zoom))
        P.append(flat[keep]); UV.append(uv[keep]); T.append(inv[:len(t)]); FAR.append(inv[len(t):len(t) + len(far)]); MID.append(inv[len(t) + len(far):]); OF.append(np.full(len(t), i, I)); base += len(keep)
    pad = 0.0
    for _ in range(3): at, side = _pack([(w + pad, h + pad) for w, h in sizes]); pad = side * gap / pixels
    out = Wrapped(); out.uv = np.concatenate([(vec(*a) + pad / 2 + u * vec(*z)) / side for a, u, z in zip(at, UV, sizes)]).astype(F); out.p, out.tri, out.of = np.concatenate(P), np.concatenate(T), np.concatenate(OF); out.lofts = lofts; out.far = np.concatenate(FAR); out.far_of = np.concatenate([np.full(len(f), i, I) for i, f in enumerate(FAR)]); out.mid = np.concatenate(MID); out.mid_of = np.concatenate([np.full(len(f), i, I) for i, f in enumerate(MID)])
    out.own = np.concatenate([np.full(len(p), i, I) for i, p in enumerate(P)]); out.n = np.zeros_like(out.p)
    for i, l in enumerate(lofts):
        k = out.own == i
        if k.any(): out.n[k] = l.s.normal(out.p[k], 0.004, plain=True)
    # All triangles must look outward.
    for tri, of in ((out.tri, out.of), (out.far, out.far_of), (out.mid, out.mid_of)):
        g = np.cross(out.p[tri[:, 1]] - out.p[tri[:, 0]], out.p[tri[:, 2]] - out.p[tri[:, 0]])
        for i in range(len(lofts)):
            k = of == i
            if k.any() and dot(g[k], out.n[tri[k]].mean(1)).sum() < 0: tri[k] = tri[k][:, ::-1]
    check(out, full, log); return out

def check(w, full, log=print):
    """Counts what a net must not have: triangles like needles, and open rims that anyone can see."""
    a = w.p[w.tri]; e = np.stack([length(a[:, i] - a[:, (i + 1) % 3]) for i in range(3)], 1); area = length(np.cross(a[:, 1] - a[:, 0], a[:, 2] - a[:, 0])) / 2; thin = (area / np.maximum(e.max(1) ** 2, 1e-12) < 0.02) & (e.max(1) > 0.012)
    key = np.unique(np.round(w.p * 2e5).astype(np.int64), axis=0, return_inverse=True)[1].ravel()[w.tri]; s = np.sort(np.concatenate([key[:, [0, 1]], key[:, [1, 2]], key[:, [2, 0]]]), 1) + w.of.repeat(3).reshape(-1, 3).T.reshape(-1, 1) * 0
    who = np.concatenate([w.tri[:, [0, 1]], w.tri[:, [1, 2]], w.tri[:, [2, 0]]]); own = np.tile(w.of, 3); _, inv, cnt = np.unique(np.concatenate([s, own[:, None]], 1), axis=0, return_inverse=True, return_counts=True); rim = who[cnt[inv.ravel()] == 1]
    bad = full.field(w.p[rim].mean(1))[0] > 0.0015 if len(rim) else np.zeros(0, bool); names = sorted({w.lofts[i].name for i in w.own[rim[bad][:, 0]]}) if bad.any() else []
    log(f"  net: {len(w.tri)} triangles, {len(w.p)} corners, {len(w.lofts)} parts, {thin.sum()} needles {sorted({w.lofts[i].name for i in w.of[thin]})[:6]}, {bad.sum()} open edges in sight {names[:8]}")


def parts(w, name, extra=None, far=True, mid=False):
    """The net as parts for `bake.glb`: near and far. Lofts with `both` get their mirrored copy. extra: more numbers for each corner.
    mid: also the shape between them, `_mid`, see `Loft`."""
    more = dict(extra or {}); n = len(w.p); out = []
    if any(l.rig for l in w.lofts):
        more["rig"] = np.zeros((n, 4), F)
        for i, l in enumerate(w.lofts):
            k = w.own == i
            if l.rig and k.any(): more["rig"][k] = l.rig(w.p[k])
    twice = np.array([bool(l.both) for l in w.lofts]); within = np.array([l.inside for l in w.lofts]); normal = np.where(within[w.own][:, None], -w.n, w.n); flip = np.array([l.flip for l in w.lofts], F)[w.own]
    for title, tri, of in [(name, w.tri, w.of)] + [(name + "_far", w.far, w.far_of)] * far + [(name + "_mid", w.mid, w.mid_of)] * mid:
        tri = np.where(within[of][:, None], tri[:, ::-1], tri); t = np.concatenate([tri, tri[twice[of]][:, ::-1] + n]); keep, inv = np.unique(t, return_inverse=True); two = lambda a, k=1: np.concatenate([a, a * k])[keep]
        d = dict(name=title, p=two(w.p, flip), n=two(normal, flip), uv=two(w.uv), tri=inv.reshape(-1, 3).astype(I), **{k: two(v) for k, v in more.items()}); out.append(d)
        if title != name: d["like"] = name
        print(f"  {title}: {len(t)} triangles")
    return out
