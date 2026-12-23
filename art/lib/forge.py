"""The way of every sculpted model: sculpt -> light meshes -> tile of the atlas -> game file.

    @model("brain", near=700, far=160, pixels=192, look="coral")
    def brain():
        ...
        return Sculpt(surface, color, glow)

`forge` makes the models that changed (the work folder keeps the others), `pack` puts tiles and meshes into one GLB.
"""
import hashlib
import inspect
import os
import sys
import time
from dataclasses import dataclass, field

import bpy
import numpy as np

import bake
import glb
import mesh
import studio
from light import Light, check, visible
from paint import shaded, srgb
from sdf import F

MODELS = {}
#: Materials whose alpha says where the leaf is.
CUT = {"leaf"}


@dataclass
class Sculpt:
    surface: mesh.Surface
    color: np.ndarray
    glow: np.ndarray = None
    #: How far in metres the light mesh may lie away from the sculpt.
    reach: float = .06
    #: Color of the shade, see paint.shaded.
    tint: int = 0x6a5fae
    #: False for things that do not stand on the ground.
    ground: bool = True
    #: How far shade reaches, in metres.
    shade: float = 1.5
    #: Faces of the light mesh lower than this are never seen.
    floor: float = -.12
    #: The light shapes, made from the same curves (light.Light). Without them the sculpt is a lump that can be reduced.
    near: Light = None
    far: Light = None
    #: For lumps: the same form without its fine layers, as a coarse surface. The light shape comes from it.
    plain: mesh.Surface = None
    #: True for a leaf with holes: the alpha of the map then says where it is, not what glows.
    cut: bool = False
    #: True when the light shapes have hard edges: corners at one place that belong to different faces keep their own normals.
    #: "all": every triangle is a flat face of its own, for ice and crystals.
    crisp: bool | str = False


@dataclass
class Sheet:
    """A light mesh that is made directly, for leaves: triangles as corners, and its tile painted in map space.

    near, far: dict(p, n, uv), three rows for each triangle. color is linear, all maps have the bottom row first.
    """
    near: dict
    far: dict
    color: np.ndarray
    glow: np.ndarray
    relief: np.ndarray


def model(name, near, far, pixels, look="coral", group="life", **more):
    def add(make):
        MODELS[name] = dict(make=make, name=name, near=near, far=far, pixels=pixels, look=look, group=group, **more)
        return make
    return add


def dense(name, made=None):
    """The dense sculpt as a Blender object with its final colors."""
    s = made or MODELS[name]["make"]()
    o = mesh.put(name, s.surface.p, s.surface.faces)
    shade = mesh.shade_of(o, s.ground, reach=s.shade)
    glow = np.zeros(len(s.surface.p), F) if s.glow is None else s.glow
    mesh.paint(o, "paint", np.clip(shaded(s.color, shade, s.tint), 0, 1))
    mesh.paint(o, "shine", np.clip(glow, 0, 1))
    return s, o


def _stamp(m):
    """What a finished model was made from: its own recipe and settings. After a change to shared code, build with --force."""
    text = inspect.getsource(m["make"]) + repr({k: v for k, v in m.items() if k != "make"})
    return hashlib.sha1(text.encode()).hexdigest()


def forge(names, work, force=False):
    os.makedirs(work, exist_ok=True)
    for name in names:
        m, path = MODELS[name], os.path.join(work, f"{name}.npz")
        if not force and os.path.exists(path) and str(np.load(path)["stamp"]) == _stamp(m):
            continue
        t = time.time()
        mesh.fresh()
        made = m["make"]()
        if isinstance(made, Sheet):
            save = {f"{level}_{k}": v for level in ("near", "far") for k, v in getattr(made, level).items()}
            np.savez_compressed(path, stamp=_stamp(m), color=srgb(made.color).astype("f2"), glow=made.glow.astype("f2"), relief=made.relief.astype("f2"), **save)
            print(f"{name}: near {len(made.near['p']) // 3}, far {len(made.far['p']) // 3}", flush=True)
            continue
        s, high = dense(name, made)
        near, far = (s.near, s.far) if s.near else lump(s, m)
        near, far = facing(near, s.surface), facing(far, s.surface)
        if s.near and not s.cut:
            near, far = visible(near, s.surface, s.reach * 1.4, s.floor), visible(far, s.surface, s.reach * 1.4, s.floor)
        near_uv, far_uv = bake.lay(near, far, m["pixels"])
        if s.crisp == "all":
            near, far = (Light(x.p[x.tri].reshape(-1, 3), np.arange(x.tri.size).reshape(-1, 3), x.uv, x.chart, x.span) for x in (near, far))
        save = {**_numbers("near", near, near_uv, s.crisp), **_numbers("far", far, far_uv, s.crisp)}
        low = mesh.put("near", near.p, near.tri)
        low.data.uv_layers.new(name="uv").data.foreach_set("uv", near_uv.reshape(-1))
        color, glow, relief, good, full = bake.tile(high, low, m["pixels"], s.reach, cut=s.cut)
        relief = stronger(relief, m.get("relief", 1.45))
        if s.cut:
            # Holes keep a value just below the border, so that far away, where the map gets small, the lace closes instead of vanishing.
            glow = np.maximum(glow, .40 * (glow_near(glow) > .02))
        faults = check(near, s.surface)
        report = f"{name}: sculpt {len(s.surface.faces)}, near {len(near.tri)}, far {len(far.tri)}, {len(np.unique(near.chart))} charts, tile {full:.0%} used, rays {good:.1%} good, faults {faults}"
        np.savez_compressed(path, stamp=_stamp(m), color=srgb(color).astype("f2"), glow=glow.astype("f2"), relief=relief.astype("f2"), **save)
        size = np.ptp(near.p, axis=0)
        print(f"{report}, size {size[0]:.2f} x {size[1]:.2f} x {size[2]:.2f} m, {time.time() - t:.0f} s", flush=True)


def stronger(relief, much):
    """Steeper small forms: the light mesh has lost their outline, so its relief may speak louder."""
    n = relief * 2 - 1
    n[..., :2] *= much
    return n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-6) * .5 + .5


def glow_near(a, rings=6):
    """The largest value within a few pixels."""
    for _ in range(rings):
        a = np.maximum.reduce([a] + [np.roll(a, d, x) for x in (0, 1) for d in (-1, 1)])
    return a


def lump(s, m):
    """The light shapes of a compact form: reduced from its smooth stage, then evened out."""
    base, stress = s.plain or s.surface, m.get("stress", lambda p: p)
    p, tri, _ = mesh.used(base.p, mesh.fewer(stress(base.p), mesh.threes(base.faces), m["near"]))
    p = mesh.fit(mesh.even(p, tri, base), tri, base, limit=s.reach * 1.5)
    p, tri, _ = mesh.used(p, tri[p[tri][:, :, 2].max(1) > s.floor])
    o = mesh.put("lump", p, tri)
    # Blender drops doubled triangles, so its list counts.
    p, tri = mesh.points(o), mesh.corners(o)
    name = bake.unwrap(o, m["pixels"], m.get("wide", 1.15))
    uv = bake.uv_of(o).reshape(-1, 3, 2)
    bpy.data.objects.remove(o)
    near = Light(p, tri, uv, np.unique(name, return_inverse=True)[1])
    # The far shape keeps the map of the near one. Its corners are a part of the near corners.
    first, few = glb.weld(p[tri.reshape(-1)], uv.reshape(-1, 2))
    q, t = p[tri.reshape(-1)][first], uv.reshape(-1, 2)[first]
    few = mesh.fewer(stress(q), few, m["far"], t, .5)
    whole, where = glb.weld_places(q, few)
    chart = near.chart[first[few[:, 0]] // 3]
    return near, Light(whole, where, t[few], chart)


def reduced(plain, near, far, reach, pixels=768, floor=-.12, wide=1.15, stress=None):
    """The light shapes (near, far) of a compact form that has no simple skeleton, such as a figure, from its smooth stage. They can stand
    beside other light meshes in `light.together`: their maps are in metres. stress(p): the places with important parts, such as a face,
    blown up, so that more triangles stay there."""
    m = dict(near=near, far=far, pixels=pixels, wide=wide, stress=stress or (lambda p: p))
    out = lump(Sculpt(plain, None, reach=reach, floor=floor), m)
    a, b, c = (out[0].p[out[0].tri[:, i]] for i in range(3))
    big = np.linalg.norm(np.cross(b - a, c - a), axis=1).sum()
    u, v = out[0].uv[:, 1] - out[0].uv[:, 0], out[0].uv[:, 2] - out[0].uv[:, 0]
    scale = F(np.sqrt(big / np.abs(u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]).sum()))
    span = int(max(x.chart.max() for x in out)) + 1
    return [Light(x.p, x.tri, x.uv * scale, x.chart, span) for x in out]


def facing(light, surface):
    """Turns charts that look inward. The sculpt knows where outside is."""
    middle = light.p[light.tri].mean(1)
    a, b, c = (light.p[light.tri[:, i]] for i in range(3))
    n = mesh.unit(np.cross(b - a, c - a))
    out = np.einsum("ij,ij->i", surface.n[mesh.nearest(mesh.tree_of(surface.p), middle)], n)
    tri, uv = light.tri.copy(), light.uv.copy()
    for k in np.unique(light.chart):
        mine = light.chart == k
        if out[mine].sum() < 0:
            tri[mine], uv[mine] = tri[mine][:, ::-1], uv[mine][:, ::-1]
    return Light(light.p, tri, uv, light.chart)


def _numbers(level, light, uv, crisp=False):
    n = mesh.Surface(light.p, light.tri).n if crisp else mesh.Surface(*glb.weld_places(light.p, light.tri)).n[glb.weld_places(light.p, light.tri, True)]
    i = light.tri.reshape(-1)
    return {f"{level}_p": light.p[i], f"{level}_n": n[i], f"{level}_uv": uv.reshape(-1, 2)}


def light_alpha(a, steps=8, soft=1.4):
    """The picture format keeps alpha without loss, and then it can weigh more than the colors. A little softness and few
    steps save half of that. The steps lie closer where it is dark. soft: in pixels."""
    k = np.exp(-np.arange(-4, 5) ** 2 / 2 / soft ** 2).astype(F)
    alpha = np.pad(a[..., 3], 4, mode="edge")
    for axis in (0, 1):
        alpha = np.apply_along_axis(np.convolve, axis, alpha, k / k.sum(), "valid")
    return np.concatenate([a[..., :3], np.maximum((np.round(np.sqrt(np.clip(alpha, 0, 1)) * steps) / steps) ** 2, 2 / 255)[..., None]], -1)


def _webp(a, quality, work, cut=False, steps=8):
    if a.shape[-1] == 4:
        # A cut-out needs its exact border.
        a = np.concatenate([a[..., :3], np.maximum(np.round(a[..., 3:] * 16) / 16, 2 / 255)], -1) if cut else light_alpha(a, steps)
    path = os.path.join(work, "map.webp")
    studio.save(path, a, "WEBP", quality)
    with open(path, "rb") as f:
        return f.read()


def pack(names, work, out, looks):
    """One GLB. looks: {look: dict(maps="name of its atlas", width, gloss, double, quality, half, steps)}. Looks with the same atlas share its maps.
    quality: of the color and the relief picture, 0 to 100. half: the relief picture is half as wide. steps: how many levels of glow there are."""
    data = {n: np.load(os.path.join(work, f"{n}.npz")) for n in names}
    kinds = [k for k in looks if any(MODELS[n]["look"] == k for n in names)]
    images, place, sizes = [], {}, {}
    for atlas in dict.fromkeys(looks[k]["maps"] for k in kinds):
        mine = [n for n in names if looks[MODELS[n]["look"]]["maps"] == atlas]
        width = next(looks[k]["width"] for k in kinds if looks[k]["maps"] == atlas)
        spots = bake.arrange({n: MODELS[n]["pixels"] for n in mine}, width)
        color, relief = np.full((2 * width, width, 4), .5, F), np.full((2 * width, width, 3), .5, F)
        color[..., 3], relief[..., 2] = 0, 1
        for n in mine:
            d, (x, y), k = data[n], spots[n], MODELS[n]["pixels"]
            color[y:y + k, x:x + k, :3], color[y:y + k, x:x + k, 3:], relief[y:y + k, x:x + k] = d["color"], d["glow"], d["relief"]
        # Rows at the end that no tile needs are cut off. All tiles start on a row that every second pixel shares.
        tall = max(spots[n][1] + MODELS[n]["pixels"] for n in mine)
        color, relief = color[:tall], relief[:tall]
        for n in mine:
            place[n], sizes[n] = spots[n], (width, tall)
        # A color under a fully clear alpha would be thrown away by the picture format.
        color[..., 3] = np.maximum(color[..., 3], 2 / 255)
        for k in kinds:
            if looks[k]["maps"] == atlas:
                looks[k] = {**looks[k], "color": len(images), "relief": len(images) + 1}
        look_name = next(k for k in kinds if looks[k]["maps"] == atlas)
        look = looks[look_name]
        quality = look.get("quality", (78, 76))
        if look.get("half"):
            n = relief.reshape(tall // 2, 2, width // 2, 2, 3).mean((1, 3)) * 2 - 1
            relief = n / np.maximum(np.linalg.norm(n, axis=-1, keepdims=True), 1e-6) * .5 + .5
        images += [_webp(color[::-1], quality[0], work, look_name in CUT, look.get("steps", 8)), _webp(relief[::-1], quality[1], work)]
    meshes, table = [], []
    for n in names:
        d, (x, y), k = data[n], place[n], MODELS[n]["pixels"]
        row = [n, MODELS[n]["look"]]
        for level, end in (("near", ""), ("far", "_far")):
            p, normal, uv = d[f"{level}_p"], d[f"{level}_n"], (d[f"{level}_uv"] * k + [x, y]) / np.array(sizes[n])
            first, tri = glb.weld(p, np.round(normal, 2), uv)
            meshes.append(dict(name=n + end, material=kinds.index(MODELS[n]["look"]), p=p[first], n=normal[first], uv=uv[first], tri=tri))
            row.append(len(tri))
        table.append(row + [round(float(v), 1) for v in np.ptp(d["near_p"], axis=0)[[0, 2, 1]]])
    glb.write(out, meshes, [dict(name=k, **looks[k]) for k in kinds], images)
    print(f"{out}: {os.path.getsize(out) / 1000:.0f} kB, maps {' + '.join(str(len(i) // 1000) for i in images)} kB, {sum(r[2] for r in table)} triangles near, {sum(r[3] for r in table)} far", flush=True)
    return table


def open_file(path):
    """A game file back in Blender with its maps, for the final pictures: {name: object}."""
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    out, dressed = {}, {}
    for o in set(bpy.data.objects) - before:
        out[o.name] = o
        old = o.data.materials[0]
        if old.name not in dressed:
            m = dressed[old.name] = bpy.data.materials.new("game")
            m["cut"] = old.name.split(".")[0] in CUT
            for n in old.node_tree.nodes:
                if n.type == "TEX_IMAGE":
                    n.image.alpha_mode = "CHANNEL_PACKED"
                    m["relief" if n.image.colorspace_settings.name == "Non-Color" else "map"] = n.image.name
        o.data.materials.clear()
        o.data.materials.append(dressed[old.name])
    return out
