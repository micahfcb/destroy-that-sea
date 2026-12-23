"""A soft body from an outline: a heart, a star, a drop. Round on both sides, front to -Y."""
import bpy
import numpy as np
from inflate import fill, inflate


def smooth_line(points, steps=14):
    """A closed smooth line through all points."""
    p, out = [np.array(q, float) for q in points], []
    for i in range(len(p)):
        a, b, c, d = p[i - 1], p[i], p[(i + 1) % len(p)], p[(i + 2) % len(p)]
        for t in np.linspace(0, 1, steps + 1)[:-1]:
            out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return out


def pillow(name, line, puff=0.6, depth=0.06, cells=520, smooth=6):
    """`line` in units inside -1.1 to 1.1. puff 1 is a full round body."""
    px = 2.3 / cells
    pixels = [(x / px + cells / 2, y / px + cells / 2) for x, y in line]
    mask = fill([pixels], (cells, cells))
    high = inflate(mask) * px * puff + depth
    at = -np.ones(mask.shape, int)
    ys, xs = np.nonzero(mask)
    at[ys, xs] = np.arange(len(xs))
    n = len(xs)
    x, z, y = (xs + 0.5 - cells / 2) * px, (ys + 0.5 - cells / 2) * px, high[ys, xs]
    points = np.concatenate([np.stack([x, -y, z], 1), np.stack([x, y, z], 1)])
    quads = np.stack([at[:-1, :-1], at[:-1, 1:], at[1:, 1:], at[1:, :-1]], -1).reshape(-1, 4)
    quads = quads[(quads >= 0).all(1)]
    faces = [tuple(q) for q in quads] + [tuple(q[::-1] + n) for q in quads]
    # Close the rim: an edge that belongs to one face only gets a wall.
    edges = np.concatenate([quads[:, [i, (i + 1) % 4]] for i in range(4)])
    known = set(map(tuple, edges))
    faces += [(b, a, a + n, b + n) for a, b in known if (b, a) not in known]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points.tolist(), [], [tuple(map(int, f)) for f in faces])
    thing = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(thing)
    bpy.context.view_layer.objects.active = thing
    bpy.ops.object.select_all(action="DESELECT")
    thing.select_set(True)
    for kind, settings in (("REMESH", {"mode": "VOXEL", "voxel_size": 0.014}), ("SMOOTH", {"iterations": smooth, "factor": 0.5})):
        modifier = thing.modifiers.new(kind, kind)
        for key, value in settings.items():
            setattr(modifier, key, value)
        bpy.ops.object.modifier_apply(modifier=kind)
    bpy.ops.object.shade_smooth()
    return thing
