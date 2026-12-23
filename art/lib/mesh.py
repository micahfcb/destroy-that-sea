"""A sculpt as plain numbers, and the way from the dense sculpt to a light game mesh.

`Surface` holds the dense mesh and answers what a painter asks: how steep, how hollow, how high.
The rest wraps the few Blender tools that are needed: reduce, unwrap, shade.
"""
import os
import subprocess
import tempfile

import bpy
import numpy as np
from mathutils.kdtree import KDTree

F = np.float32


def unit(v):
    return v / np.maximum(np.sqrt(np.einsum("ij,ij->i", v, v)), 1e-12)[:, None]


class Surface:
    """Dense mesh: p places, faces (quads or triangles), n normals. Extra numbers per vertex may be hung on it."""

    def __init__(self, p, faces):
        self.p, self.faces = np.asarray(p, F), np.asarray(faces, np.int64)
        self._edges = None
        self.shade()

    def shade(self):
        a, b, c = (self.p[self.faces[:, i]] for i in range(3))
        d = self.p[self.faces[:, -1]]
        flat = np.cross(c - a, d - b) if self.faces.shape[1] == 4 else np.cross(b - a, c - a)
        n = np.zeros_like(self.p)
        for axis in range(3):
            n[:, axis] = sum(np.bincount(self.faces[:, i], flat[:, axis], len(self.p)) for i in range(self.faces.shape[1]))
        self.n = unit(n)
        return self

    @property
    def edges(self):
        if self._edges is None:
            f = self.faces
            e = np.concatenate([np.stack([f[:, i], f[:, (i + 1) % f.shape[1]]], 1) for i in range(f.shape[1])])
            self._edges = np.concatenate([e, e[:, ::-1]])
            self._share = 1 / np.maximum(np.bincount(self._edges[:, 0], minlength=len(self.p)), 1)
        return self._edges

    def blur(self, value, rounds=1):
        """Spreads numbers over the surface."""
        e = self.edges
        value = np.asarray(value, F)
        for _ in range(rounds):
            if value.ndim == 1:
                value = (0.4 * value + 0.6 * np.bincount(e[:, 0], value[e[:, 1]], len(self.p)) * self._share).astype(F)
            else:
                value = np.stack([(0.4 * value[:, i] + 0.6 * np.bincount(e[:, 0], value[e[:, 1], i], len(self.p)) * self._share) for i in range(value.shape[1])], 1).astype(F)
        return value

    def hollow(self, rounds=6):
        """Above 0 in grooves, below 0 on edges, in metres. More rounds see wider forms."""
        return np.einsum("ij,ij->i", self.blur(self.p, rounds) - self.p, self.n)

    def push(self, height):
        """Raises the surface along its normals: the fine layers of a sculpt."""
        self.p = self.p + self.n * np.asarray(height, F)[:, None]
        return self.shade()

    def smooth(self, rounds=1):
        self.p = self.blur(self.p, rounds)
        return self.shade()

    def whole(self, least=None):
        """Drops loose crumbs: only the largest connected piece stays, or every piece with at least this share of the corners."""
        e = self.edges[:len(self.edges) // 2]
        name = np.arange(len(self.p))
        while True:
            new = name.copy()
            np.minimum.at(new, e[:, 0], name[e[:, 1]])
            np.minimum.at(new, e[:, 1], name[e[:, 0]])
            new = new[new]
            if (new == name).all():
                break
            name = new
        count = np.bincount(name)
        good = count == count.max() if least is None else count >= least * len(name)
        return self.keep(good[name[self.faces[:, 0]]])[0]

    def keep(self, faces):
        """Only these faces (a mask), without loose vertices. Returns the kept vertices so that other numbers can follow."""
        used = np.unique(self.faces[faces])
        where = np.full(len(self.p), -1)
        where[used] = np.arange(len(used))
        kept = Surface(self.p[used], where[self.faces[faces]])
        return kept, used


def join(parts):
    """Several (Surface, dict of arrays) in one."""
    p, faces, extra, start = [], [], {}, 0
    for s, more in parts:
        f = s.faces if s.faces.shape[1] == 4 else np.concatenate([s.faces, s.faces[:, -1:]], 1)
        p.append(s.p)
        faces.append(f + start)
        start += len(s.p)
        for k, v in more.items():
            extra.setdefault(k, []).append(v)
    return Surface(np.concatenate(p), np.concatenate(faces)), {k: np.concatenate(v) for k, v in extra.items()}


# ---------- Blender ----------

def fresh():
    """An empty scene that draws with Cycles, on the graphics chip when there is one."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    try:
        prefs.compute_device_type = "METAL"
        prefs.get_devices()
        for d in prefs.devices:
            d.use = True
        scene.cycles.device = "GPU"
    except TypeError:
        pass
    return scene


def put(name, p, faces, normals=None):
    """Plain numbers into a Blender object. A quad with its last two corners alike is a triangle."""
    faces = np.asarray(faces, np.int32)
    mesh = bpy.data.meshes.new(name)
    if faces.shape[1] == 4:
        three = faces[:, 2] == faces[:, 3]
        size = np.where(three, 3, 4)
        flat = faces.reshape(-1)[np.stack([np.ones_like(three)] * 3 + [~three], 1).reshape(-1)]
    else:
        size, flat = np.full(len(faces), 3), faces.reshape(-1)
    mesh.vertices.add(len(p))
    mesh.vertices.foreach_set("co", np.asarray(p, F).reshape(-1))
    mesh.loops.add(len(flat))
    mesh.loops.foreach_set("vertex_index", flat)
    mesh.polygons.add(len(faces))
    mesh.polygons.foreach_set("loop_start", np.concatenate([[0], np.cumsum(size)[:-1]]).astype(np.int32))
    mesh.polygons.foreach_set("use_smooth", np.ones(len(faces), bool))
    mesh.update(calc_edges=True)
    mesh.validate()
    if normals is not None:
        mesh.normals_split_custom_set_from_vertices(normals)
    o = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(o)
    return o


def pick(*objects):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objects:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objects[-1]


def modify(o, kind, **values):
    pick(o)
    m = o.modifiers.new(kind.lower(), kind)
    for k, v in values.items():
        setattr(m, k, v)
    bpy.ops.object.modifier_apply(modifier=m.name)


def triangles(o):
    return sum(len(f.vertices) - 2 for f in o.data.polygons)


def fewer(p, tri, count, numbers=None, weight=1.0):
    """Down to about `count` triangles, returned as numbers of the same vertices. The outline survives, flat places lose the most.

    numbers: what else should change as little as possible, for example the map places (n, 2).
    """
    numbers = np.zeros((len(p), 0), F) if numbers is None else np.asarray(numbers, F)
    with tempfile.TemporaryDirectory() as folder:
        a, b = os.path.join(folder, "in"), os.path.join(folder, "out")
        with open(a, "wb") as f:
            f.write(np.array([len(p), len(tri), count, numbers.shape[1]], np.uint32).tobytes() + np.array([weight], F).tobytes())
            f.write(np.ascontiguousarray(p, F).tobytes() + np.ascontiguousarray(numbers).tobytes() + np.ascontiguousarray(tri, np.uint32).tobytes())
        # Started inside the project, so that its own version of Node runs.
        subprocess.run(["node", "simplify.mjs", a, b], check=True, cwd=os.path.dirname(os.path.abspath(__file__)))
        return np.fromfile(b, np.uint32).reshape(-1, 3).astype(np.int64)


def tree_of(p):
    tree = KDTree(len(p))
    for i, q in enumerate(p):
        tree.insert(q, i)
    tree.balance()
    return tree


def nearest(tree, points):
    return np.array([tree.find(q)[1] for q in points])


def fit(p, tri, surface, rounds=3, limit=.1):
    """Moves the corners of a light mesh so that its flat triangles run through the middle of the round forms they stand for,
    not inside them. Without it thin branches starve and domes shrink."""
    tree = tree_of(surface.p)
    share = np.array([[1, 1, 1], [4, 1, 1], [1, 4, 1], [1, 1, 4], [1, 1, 0], [0, 1, 1], [1, 0, 1]], F)
    share /= share.sum(1, keepdims=True)
    p = p.copy()
    for _ in range(rounds):
        light = Surface(p, tri)
        a, b, c = (p[tri[:, i]] for i in range(3))
        face = unit(np.cross(b - a, c - a))
        pull, weight = np.zeros(len(p)), np.zeros(len(p))
        for w in share:
            q = a * w[0] + b * w[1] + c * w[2]
            i = nearest(tree, q)
            off = np.einsum("ij,ij->i", surface.p[i] - q, face)
            # A place on the other side of a thin wall does not count.
            ok = (np.abs(off) < limit) & (np.einsum("ij,ij->i", surface.n[i], face) > .2)
            for k in range(3):
                np.add.at(pull, tri[:, k], off * ok * w[k])
                np.add.at(weight, tri[:, k], ok * w[k])
        p = p + light.n * (pull / np.maximum(weight, 1e-6))[:, None].astype(F)
    return p


def even(p, tri, surface, rounds=12):
    """Slides the corners along the surface until the triangles are of even shape, without needles."""
    tree, p = tree_of(surface.p), p.copy()
    for _ in range(rounds):
        light = Surface(p, tri)
        move = light.blur(p, 1) - p
        move -= light.n * np.einsum("ij,ij->i", move, light.n)[:, None]
        q = p + move * .9
        i = nearest(tree, q)
        # Back onto the plane of the nearest place, not onto the place itself, so that corners do not stick.
        p = (q - surface.n[i] * np.einsum("ij,ij->i", q - surface.p[i], surface.n[i])[:, None]).astype(F)
    return p


def threes(faces):
    """Quads as triangles."""
    if faces.shape[1] == 3:
        return faces
    t = np.concatenate([faces[:, [0, 1, 2]], faces[:, [0, 2, 3]]])
    return t[(t[:, 0] != t[:, 2]) & (t[:, 1] != t[:, 2])]


def used(p, tri):
    """Only the vertices that the triangles use."""
    names, tri = np.unique(tri, return_inverse=True)
    return p[names], tri.reshape(-1, 3), names


def copy(o, name):
    c = o.copy()
    c.data = o.data.copy()
    c.name = name
    bpy.context.scene.collection.objects.link(c)
    return c


def points(o):
    out = np.empty(len(o.data.vertices) * 3, F)
    o.data.vertices.foreach_get("co", out)
    return out.reshape(-1, 3)


def corners(o):
    """Triangles as vertex numbers. The object must be triangulated."""
    out = np.empty(len(o.data.loops), np.int32)
    o.data.loops.foreach_get("vertex_index", out)
    return out.reshape(-1, 3)


def paint(o, name, color):
    """Colors or masks per vertex, linear numbers."""
    a = o.data.color_attributes.get(name) or o.data.color_attributes.new(name, "FLOAT_COLOR", "POINT")
    color = np.asarray(color, F)
    if color.ndim == 1:
        color = np.repeat(color[:, None], 3, 1)
    a.data.foreach_set("color", np.concatenate([color, np.ones((len(color), 1), F)], 1).reshape(-1))


def shade_of(o, ground=True, samples=24, reach=2.5, others=()):
    """Soft contact shade per vertex of the dense sculpt: 1 open, 0 closed. `ground` puts a floor at z = 0 under it."""
    scene = bpy.context.scene
    floor = None
    if ground:
        bpy.ops.mesh.primitive_plane_add(size=200)
        floor = bpy.context.object
    scene.world = scene.world or bpy.data.worlds.new("world")
    scene.world.light_settings.distance = reach
    a = o.data.color_attributes.get("shade") or o.data.color_attributes.new("shade", "FLOAT_COLOR", "POINT")
    o.data.color_attributes.active_color = a
    if not o.data.materials:
        o.data.materials.append(bpy.data.materials.new("plain"))
    pick(o)
    scene.cycles.samples = samples
    bpy.ops.object.bake(type="AO", target="VERTEX_COLORS")
    out = np.empty(len(a.data) * 4, F)
    a.data.foreach_get("color", out)
    if floor:
        bpy.data.objects.remove(floor)
    return out.reshape(-1, 4)[:, 0]
