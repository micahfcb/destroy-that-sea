"""Pictures to judge a model by: clay, sunny water, and the dark with only glow and a lamp.

    show(out, [objects...], light="sun")      one picture of objects that already stand where they should
    grid(out, {name: [objects]}, light=...)   a contact sheet, each entry on its own patch of sand

`light` is "clay", "sun" or "deep". Objects carry colors on their vertices ("paint" and "shine"; Blender keeps the name "color" for itself) or have maps (see bake.py).
"""
import math
import os
import tempfile

import bpy
import numpy as np
from mathutils import Vector

from mesh import paint, put

HAZE = {"sun": ((.06, .42, .50), 38.0), "deep": ((.004, .016, .06), 13.0), "clay": ((.20, .23, .27), 90.0)}


def _dress(o, light, relief=True):
    """A material for this light: hazy with distance, as in the game."""
    old = o.data.materials[0] if o.data.materials else None
    maps = {k: bpy.data.images.get(old[k]) for k in ("map", "relief") if old is not None and k in old}
    m = bpy.data.materials.new(f"{o.name} {light}")
    m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]
    b.inputs["Roughness"].default_value = .62
    b.inputs["Specular IOR Level"].default_value = .35
    if maps.get("map"):
        i = n.new("ShaderNodeTexImage")
        i.image = maps["map"]
        color, glow = i.outputs[0], i.outputs[1]
        if old.get("cut"):
            edge = n.new("ShaderNodeMath")
            edge.operation = "GREATER_THAN"
            edge.inputs[1].default_value = .5
            l.new(glow, edge.inputs[0])
            l.new(edge.outputs[0], b.inputs["Alpha"])
            glow = edge.outputs[0]
        if relief and maps.get("relief"):
            r = n.new("ShaderNodeTexImage")
            r.image = maps["relief"]
            nm = n.new("ShaderNodeNormalMap")
            l.new(r.outputs[0], nm.inputs["Color"])
            l.new(nm.outputs[0], b.inputs["Normal"])
    else:
        a, g = n.new("ShaderNodeVertexColor"), n.new("ShaderNodeVertexColor")
        a.layer_name, g.layer_name = "paint", "shine"
        color, glow = a.outputs[0], g.outputs[0]
    if light == "clay":
        b.inputs["Base Color"].default_value = (.55, .52, .49, 1)
        b.inputs["Roughness"].default_value = .8
    else:
        l.new(_sun_pattern(m, color) if light == "sun" else color, b.inputs["Base Color"])
    if light == "deep":
        up = n.new("ShaderNodeMath")
        up.operation = "MULTIPLY"
        up.inputs[1].default_value = 5.0
        l.new(glow, up.inputs[0])
        l.new(color, b.inputs["Emission Color"])
        l.new(up.outputs[0], b.inputs["Emission Strength"])
    # Haze: the farther away, the more of the water color.
    haze, reach = HAZE[light]
    path, d, e = n.new("ShaderNodeCameraData"), n.new("ShaderNodeMath"), n.new("ShaderNodeMath")
    d.operation, e.operation = "DIVIDE", "EXPONENT"
    d.inputs[1].default_value = -reach
    l.new(path.outputs["View Distance"], d.inputs[0])
    l.new(d.outputs[0], e.inputs[0])
    air, mx = n.new("ShaderNodeEmission"), n.new("ShaderNodeMixShader")
    air.inputs[0].default_value = (*haze, 1)
    l.new(e.outputs[0], mx.inputs[0])
    l.new(air.outputs[0], mx.inputs[1])
    l.new(b.outputs[0], mx.inputs[2])
    end = mx.outputs[0]
    if b.inputs["Alpha"].is_linked:
        # Where the leaf is not, there is no haze either.
        clear, both = n.new("ShaderNodeBsdfTransparent"), n.new("ShaderNodeMixShader")
        l.new(b.inputs["Alpha"].links[0].from_socket, both.inputs[0])
        l.new(clear.outputs[0], both.inputs[1])
        l.new(end, both.inputs[2])
        end = both.outputs[0]
    l.new(end, n["Material Output"].inputs[0])
    o.data.materials.clear()
    o.data.materials.append(m)


def _sand(size, light):
    n = 200
    x, y = np.meshgrid(np.linspace(-size, size, n), np.linspace(-size, size, n))
    z = .03 * np.sin(y * 5 + np.sin(x * .8) * 1.4 + x * .5) + .08 * np.sin(x * .33 + 1) * np.sin(y * .41) - .05
    i = np.arange(n * n).reshape(n, n)
    o = put("sand", np.stack([x, y, z], -1).reshape(-1, 3), np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4))
    paint(o, "paint", np.tile([.60, .43, .25], (n * n, 1)))
    paint(o, "shine", np.zeros(n * n))
    _dress(o, light)
    return o


def _sun_pattern(m, color):
    """The moving net of light under a sea surface, laid on what looks up."""
    n, l = m.node_tree.nodes, m.node_tree.links
    geo, turn, noise, add, v, r, up, soft, mx = (n.new(f"ShaderNode{k}") for k in ("NewGeometry", "Mapping", "TexNoise", "VectorMath", "TexVoronoi", "MapRange", "SeparateXYZ", "MapRange", "Mix"))
    turn.inputs["Scale"].default_value = (.8, .8, .25)
    v.feature = "SMOOTH_F1"
    v.inputs["Scale"].default_value, v.inputs["Smoothness"].default_value, noise.inputs["Scale"].default_value = 1, .3, .9
    l.new(geo.outputs["Position"], turn.inputs[0])
    l.new(turn.outputs[0], noise.inputs[0])
    l.new(turn.outputs[0], add.inputs[0])
    l.new(noise.outputs[1], add.inputs[1])
    l.new(add.outputs[0], v.inputs[0])
    for node, values in ((r, (.40, .80, .72, 1.9)), (soft, (-.1, .6, 0, 1))):
        for i, x in enumerate(values):
            node.inputs[i + 1].default_value = x
    l.new(v.outputs[0], r.inputs[0])
    l.new(geo.outputs["Normal"], up.inputs[0])
    l.new(up.outputs[2], soft.inputs[0])
    mx.inputs[2].default_value = 1
    l.new(soft.outputs[0], mx.inputs[0])
    l.new(r.outputs[0], mx.inputs[3])
    scale = n.new("ShaderNodeVectorMath")
    scale.operation = "SCALE"
    l.new(color, scale.inputs[0])
    l.new(mx.outputs[0], scale.inputs[3])
    return scale.outputs[0]


def _lights(light, eye):
    s = bpy.context.scene
    s.world = w = bpy.data.worlds.new("water")
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (*HAZE[light][0], 1)
    sun = bpy.data.lights.new("sun", "SUN")
    o = bpy.data.objects.new("sun", sun)
    s.collection.objects.link(o)
    o.rotation_euler = (math.radians(38), math.radians(-6), math.radians(-38))
    sun.angle = .06
    if light == "sun":
        sun.energy, sun.color, bg.inputs[1].default_value = 6.5, (1, .87, .66), 1.0
    elif light == "clay":
        sun.energy, bg.inputs[1].default_value = 3.6, .9
    else:
        sun.energy, sun.color, bg.inputs[1].default_value = .10, (.35, .55, 1), .8
        lamp = bpy.data.lights.new("lamp", "SPOT")
        o = bpy.data.objects.new("lamp", lamp)
        s.collection.objects.link(o)
        o.location, lamp.energy, lamp.color, lamp.spot_size, lamp.spot_blend, lamp.shadow_soft_size = eye, 420, (1, .93, .78), 1.0, 1, .2
        o.rotation_euler = s.camera.rotation_euler


def show(out, objects, light="sun", eye=(0, -7, 2.4), to=(0, 0, 1.0), size=(1280, 800), samples=48, fov=50, sand=40, relief=True):
    s = bpy.context.scene
    before = set(bpy.data.objects)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))
    s.collection.objects.link(cam)
    s.camera = cam
    cam.data.angle = math.radians(fov)
    cam.location = eye
    cam.rotation_euler = (Vector(to) - Vector(eye)).to_track_quat("-Z", "Y").to_euler()
    keep = [list(o.data.materials) for o in objects]
    for o in objects:
        _dress(o, light, relief)
    if sand:
        _sand(sand, light)
    _lights(light, eye)
    s.cycles.samples, s.cycles.use_denoising = samples, True
    s.render.resolution_x, s.render.resolution_y = size
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast" if light != "clay" else "None"
    s.render.filepath = str(out)
    s.render.image_settings.file_format = "PNG"
    bpy.ops.render.render(write_still=True)
    for o in set(bpy.data.objects) - before:
        bpy.data.objects.remove(o)
    for o, mats in zip(objects, keep):
        o.data.materials.clear()
        for m in mats:
            o.data.materials.append(m)


def grid(out, entries, light="sun", across=5, cell=(420, 380), samples=32, pitch=.24, relief=True, yaw=.35):
    """Each entry (name -> list of objects around the origin) in its own picture, then all in one sheet, in reading order."""
    tiles, every = [], [o for group in entries.values() for o in group]
    with tempfile.TemporaryDirectory() as folder:
        for k, group in enumerate(entries.values()):
            for o in every:
                o.hide_render = o not in group
            p = np.concatenate([np.array([o.matrix_world @ v.co for v in o.data.vertices]) for o in group])
            p = p[p[:, 2] > -.1]
            lo, hi = p.min(0), p.max(0)
            mid, r = (lo + hi) / 2, max(np.linalg.norm(hi[:2] - lo[:2]) * .46, (hi[2] - lo[2]) * .6, .05)
            away = r / math.tan(math.radians(20)) * 1.05
            eye = mid + away * np.array([math.sin(yaw) * math.cos(pitch), -math.cos(yaw) * math.cos(pitch), math.sin(pitch)])
            f = os.path.join(folder, f"{k}.png")
            show(f, group, light, tuple(eye), tuple(mid), cell, samples, fov=44, sand=max(6, r * 6), relief=relief)
            tiles.append(picture(f))
    for o in every:
        o.hide_render = False
    sheet(out, tiles, across)
    print("sheet", out, list(entries), flush=True)


def picture(path):
    """An image file as numbers, top row first."""
    i = bpy.data.images.load(str(path))
    a = np.empty(i.size[0] * i.size[1] * 4, np.float32)
    i.pixels.foreach_get(a)
    a = a.reshape(i.size[1], i.size[0], 4)[::-1]
    bpy.data.images.remove(i)
    return a


def save(path, a, kind="PNG", quality=90):
    """Numbers (top row first, 3 or 4 channels, as they should stand in the file) to an image file."""
    h, w, c = a.shape
    i = bpy.data.images.new("out", w, h, alpha=c == 4, float_buffer=False)
    i.colorspace_settings.name = "Non-Color"
    i.alpha_mode = "CHANNEL_PACKED"
    if c == 3:
        a = np.concatenate([a, np.ones((h, w, 1), np.float32)], 2)
    i.pixels.foreach_set(np.ascontiguousarray(a[::-1], np.float32).reshape(-1))
    i.file_format = kind
    i.filepath_raw = str(path)
    i.save(quality=quality)
    bpy.data.images.remove(i)


def sheet(out, tiles, across):
    h, w = tiles[0].shape[:2]
    a = np.zeros((math.ceil(len(tiles) / across) * h, across * w, 4), np.float32)
    for k, t in enumerate(tiles):
        y, x = divmod(k, across)
        a[y * h:(y + 1) * h, x * w:(x + 1) * w] = t
    a[..., 3] = 1
    save(out, a)
