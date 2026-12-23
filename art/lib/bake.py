"""From the dense sculpt to small maps, one square tile per model, and tiles to one shared atlas.

Every model is baked on its own into a tile, so a change to one model bakes only that one again.
Color (with shade) and glow come from numbers on the vertices of the sculpt, relief from its shape.
"""
import heapq

import bpy
import numpy as np

from mesh import corners, pick, points

F = np.float32


def charts(p, tri, wide=1.15, least=8):
    """Divides a mesh into pieces that can be laid flat: each grows from one triangle while its neighbours look the same way.

    wide: how far a triangle may turn away from its piece, in radians. Returns the piece of each triangle.
    """
    a, b, c = p[tri[:, 0]], p[tri[:, 1]], p[tri[:, 2]]
    big = np.cross(b - a, c - a)
    area = np.linalg.norm(big, axis=1) / 2
    n = big / np.maximum(area * 2, 1e-12)[:, None]
    middle = (a + b + c) / 3
    sides = {}
    for f, t in enumerate(tri):
        for i in range(3):
            sides.setdefault(tuple(sorted((int(t[i]), int(t[(i + 1) % 3])))), []).append(f)
    near = [[] for _ in tri]
    for (i, j), fs in sides.items():
        long = float(np.linalg.norm(p[i] - p[j]))
        for f in fs:
            near[f] += [(g, long) for g in fs if g != f]
    name, limit, whole = np.full(len(tri), -1), np.cos(wide), np.sqrt(area.sum())
    for seed in np.argsort(-area):
        if name[seed] >= 0:
            continue
        look, heap = big[seed].copy(), [(0., int(seed))]
        while heap:
            _, f = heapq.heappop(heap)
            way = look / max(np.linalg.norm(look), 1e-12)
            if name[f] >= 0 or n[f] @ way < limit:
                continue
            name[f] = seed
            look += big[f]
            for g, _ in near[f]:
                if name[g] < 0 and n[g] @ way > limit:
                    heapq.heappush(heap, (1.4 - n[g] @ way + .15 * np.linalg.norm(middle[g] - middle[seed]) / whole, g))
    # Crumbs join the neighbour with the longest common side.
    for _ in range(20):
        names, size = np.unique(name, return_counts=True)
        moved = False
        for k in names[np.argsort(size)]:
            mine = np.flatnonzero(name == k)
            if not 0 < len(mine) < least:
                continue
            border = {}
            for f in mine:
                for g, long in near[f]:
                    if name[g] != k:
                        border[name[g]] = border.get(name[g], 0) + long * max(n[g] @ n[f] + .3, .01)
            if border:
                name[mine] = max(border, key=border.get)
                moved = True
        if not moved:
            break
    return name


def unwrap(o, pixels, wide=1.15, gap=2.0):
    """Cuts the light mesh (triangles) into flat pieces and packs them into the unit square with room between them.
    Returns the piece of each triangle."""
    tri = corners(o)
    name = charts(points(o), tri, wide)
    seam = {}
    for f, t in enumerate(tri):
        for i in range(3):
            seam.setdefault(tuple(sorted((int(t[i]), int(t[(i + 1) % 3])))), set()).add(name[f])
    o.data.edges.foreach_set("use_seam", [len(seam[tuple(sorted(e.vertices))]) > 1 for e in o.data.edges])
    if not o.data.uv_layers:
        o.data.uv_layers.new(name="uv")
    pick(o)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.unwrap(method="CONFORMAL", margin=0)
    bpy.ops.uv.select_all(action="SELECT")
    bpy.ops.uv.average_islands_scale()
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=gap / pixels, shape_method="CONCAVE")
    bpy.ops.object.mode_set(mode="OBJECT")
    return name


def lay(near, far, pixels, gap=2.0):
    """Packs the charts of a made mesh (light.Light) into the unit square. The far shape follows its near one, chart by chart.
    Returns the map places of both, for each corner of each triangle."""
    from mesh import put
    o = put("lay", near.p, near.tri)
    o.data.uv_layers.new(name="uv")
    # Charts next to each other, so that none touches another.
    room = np.zeros(near.chart.max() + 1)
    at = 0.
    for k in np.unique(near.chart):
        mine = near.uv[near.chart == k]
        room[k] = at - mine[..., 0].min()
        at += np.ptp(mine[..., 0]) * 1.1
    uv = near.uv.copy()
    uv[..., 0] += room[near.chart][:, None]
    o.data.uv_layers.active.data.foreach_set("uv", uv.reshape(-1))
    pick(o)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.select_all(action="SELECT")
    bpy.ops.uv.pack_islands(rotate=True, scale=True, margin_method="FRACTION", margin=gap / pixels, shape_method="CONCAVE")
    bpy.ops.object.mode_set(mode="OBJECT")
    done = uv_of(o).reshape(-1, 3, 2)
    bpy.data.objects.remove(o)
    out = np.zeros_like(far.uv)
    piece = islands(near.uv, near.chart)
    for k in np.unique(far.chart):
        mine = np.flatnonzero(far.chart == k)
        names = np.unique(piece[near.chart == k])
        # Hidden triangles are gone, so a chart may have come apart, and each piece was turned on its own. A far triangle follows the piece that is nearest.
        middle = far.uv[mine].mean(1)
        away = np.stack([np.linalg.norm(middle[:, None] - near.uv[piece == i].mean(1)[None], axis=2).min(1) for i in names])
        for i, name in enumerate(names):
            a, b = near.uv[piece == name].reshape(-1, 2), done[piece == name].reshape(-1, 2)
            turn = np.linalg.lstsq(np.concatenate([a, np.ones((len(a), 1))], 1), b, rcond=None)[0]
            its = mine[away.argmin(0) == i]
            # The far outline may be a little wider than the chart.
            out[its] = np.clip(np.concatenate([far.uv[its].reshape(-1, 2), np.ones((len(its) * 3, 1))], 1) @ turn, b.min(0), b.max(0)).reshape(-1, 3, 2)
    return done, out


def islands(uv, chart):
    """A number for each triangle: the same for triangles of one chart that hang together on the map."""
    corner = np.concatenate([np.round(uv.reshape(-1, 2) * 1e4), np.repeat(chart, 3)[:, None]], 1).astype(np.int64)
    corner = np.unique(corner, axis=0, return_inverse=True)[1].reshape(-1, 3)
    name = np.arange(corner.max() + 1)
    while True:
        low = name[corner].min(1)
        new = name.copy()
        np.minimum.at(new, corner.reshape(-1), np.repeat(low, 3))
        if (new == name).all():
            return name[corner[:, 0]]
        name = new


def uv_of(o):
    a = np.empty(len(o.data.loops) * 2, F)
    o.data.uv_layers.active.data.foreach_get("uv", a)
    return a.reshape(-1, 2)


def _source(o, layer):
    m = bpy.data.materials.new(layer)
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    a, e = n.new("ShaderNodeVertexColor"), n.new("ShaderNodeEmission")
    a.layer_name = layer
    l.new(a.outputs[0], e.inputs[0])
    l.new(e.outputs[0], n["Material Output"].inputs[0])
    o.data.materials.clear()
    o.data.materials.append(m)


def tile(high, low, pixels, reach, fine=2, samples=4, cut=False):
    """Bakes one model. Returns color (linear), glow and relief, each (pixels, pixels, n) with the bottom row first, and the share of good pixels.

    reach: how far, in metres, the light mesh may lie away from the sculpt.
    cut: instead of the glow, return how much of each pixel the sculpt covers, for leaves with holes.
    """
    scene = bpy.context.scene
    big = pixels * fine
    m = bpy.data.materials.new("target")
    m.use_nodes = True
    node = m.node_tree.nodes.new("ShaderNodeTexImage")
    m.node_tree.nodes.active = node
    low.data.materials.clear()
    low.data.materials.append(m)
    scene.cycles.samples = samples
    out = {}
    for name, kind in (("color", "EMIT"), ("glow", "EMIT"), ("relief", "NORMAL")):
        image = bpy.data.images.new(name, big, big, alpha=True, float_buffer=True)
        image.colorspace_settings.name = "Non-Color"
        node.image = image
        if kind == "EMIT":
            _source(high, {"color": "paint", "glow": "shine"}[name])
        pick(high, low)
        bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=reach, max_ray_distance=reach * 2.5, margin=0, use_clear=True)
        a = np.empty(big * big * 4, F)
        image.pixels.foreach_get(a)
        out[name] = a.reshape(big, big, 4)
        bpy.data.images.remove(image)
    mask = covered(low, big)
    # Rays that found nothing leave holes. Their neighbours fill them, like the gaps between the pieces.
    # A normal that points away from the light mesh was found on the back of a thin wall, so it counts as a miss, too.
    good = mask & (np.abs(out["relief"][..., :3] * 2 - 1).max(-1) > .3) & (out["relief"][..., 2] > .55) & (out["color"][..., :3].sum(-1) > 1e-4)
    if cut:
        out["glow"] = np.repeat((good | ~mask)[..., None], 4, 2).astype(F)
        whole = out["glow"][..., 0].reshape(pixels, fine, pixels, fine).mean((1, 3))
    result = []
    for name, width in (("color", 3), ("glow", 1), ("relief", 3)):
        a = out[name][..., :width] * good[..., None]
        a, w = (x.reshape(pixels, fine, pixels, fine, -1).sum((1, 3)) for x in (a, good[..., None].astype(F)))
        result.append(spread(a / np.maximum(w, 1), w[..., 0] > 0))
    if cut:
        result[1] = whole[..., None] * mask.reshape(pixels, fine, pixels, fine).any((1, 3))[..., None]
    relief = result[2] * 2 - 1
    relief /= np.maximum(np.linalg.norm(relief, axis=-1, keepdims=True), 1e-6)
    result[2] = relief * .5 + .5
    return (*result, good.sum() / max(mask.sum(), 1), mask.mean())


def covered(o, size):
    """Which pixels the unwrapped triangles cover."""
    mask = np.zeros((size, size), bool)
    for t in uv_of(o).reshape(-1, 3, 2) * size:
        lo, hi = np.maximum(np.floor(t.min(0)).astype(int), 0), np.minimum(np.ceil(t.max(0)).astype(int) + 1, size)
        if (hi <= lo).any():
            continue
        x, y = np.meshgrid(np.arange(lo[0], hi[0]) + .5, np.arange(lo[1], hi[1]) + .5)
        e = [(t[(i + 1) % 3, 0] - t[i, 0]) * (y - t[i, 1]) - (t[(i + 1) % 3, 1] - t[i, 1]) * (x - t[i, 0]) for i in range(3)]
        mask[lo[1]:hi[1], lo[0]:hi[0]] |= ((e[0] >= 0) & (e[1] >= 0) & (e[2] >= 0)) | ((e[0] <= 0) & (e[1] <= 0) & (e[2] <= 0))
    return mask


def spread(a, known, rings=12):
    """Fills unknown pixels from their neighbours, ring by ring, then the rest with the mean."""
    a, known = a.copy(), known.copy()
    if not known.any():
        return a
    mean = a[known].mean(0)
    for _ in range(rings):
        if known.all():
            break
        total, count = np.zeros_like(a), np.zeros(known.shape, F)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            k = np.roll(known, (dy, dx), (0, 1))
            total += np.roll(a, (dy, dx), (0, 1)) * k[..., None]
            count += k
        new = ~known & (count > 0)
        a[new] = total[new] / count[new][:, None]
        known |= new
    a[~known] = mean
    return a


def arrange(sizes, width):
    """Places square tiles in an atlas, from the top. It may become twice as tall as wide. sizes: {name: pixels}. Returns {name: (x, y)}, or raises when they do not fit."""
    unit = int(np.gcd.reduce(list(sizes.values())))
    n = width // unit
    used, out = np.zeros((2 * n, n), bool), {}
    for name, size in sorted(sizes.items(), key=lambda s: (-s[1], s[0])):
        k = size // unit
        spot = next(((x, y) for y in range(2 * n - k + 1) for x in range(n - k + 1) if not used[y:y + k, x:x + k].any()), None)
        if spot is None:
            raise ValueError(f"no room for {name} ({size}) in {width}, {used.mean():.0%} used")
        x, y = spot
        used[y:y + k, x:x + k] = True
        out[name] = (x * unit, y * unit)
    rows = used.any(1).sum()
    print(f"atlas {width} x {rows * unit}: {used[:rows].mean():.0%} used", flush=True)
    return out
