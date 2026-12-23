"""Lettering that is sculpted, not set: Laila capitals, placed by hand, blown up like a soft body, each word in its own material.

line(...) places the letters, build(...) makes one mesh of them, and stone(), sea(), ... are the materials. All of it stands up and looks to -Y.
"""
import math
import os
import bpy
import numpy as np

from inflate import fill, inflate
from ui_light import Nodes

PX = 0.005
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ui", "title-font.woff")


def _font():
    return next((f for f in bpy.data.fonts if f.filepath == FONT), None) or bpy.data.fonts.load(FONT)


def letter(text, size, extrude=0.0):
    curve = bpy.data.curves.new(text, "FONT")
    curve.body, curve.font, curve.size, curve.align_x = text, _font(), size, "CENTER"
    curve.offset = size * 0.026
    curve.resolution_u = 16
    curve.extrude = extrude
    return bpy.data.objects.new(text, curve)


def widths(text, size):
    out = []
    for c in text:
        thing = letter(c, size)
        bpy.context.scene.collection.objects.link(thing)
        bpy.context.view_layer.update()
        out.append(thing.dimensions.x + size * 0.028)
        bpy.data.objects.remove(thing)
    return out


def line(text, left, right, foot, size):
    """Letters between two edges on a bent foot line. foot and size are functions of 0 to 1."""
    parts = [widths(c, size(i / max(1, len(text) - 1)))[0] for i, c in enumerate(text)]
    x, all_wide = left, sum(parts)
    for i, c in enumerate(text):
        wide = parts[i] * (right - left) / all_wide
        t = (x + wide / 2 - left) / (right - left)
        slope = (foot(t + 0.02) - foot(t - 0.02)) / (0.04 * (right - left))
        yield c, x + wide / 2, foot(t), size(i / max(1, len(text) - 1)), math.atan(slope) * 0.6
        x += wide


def build(name, letters, depth, puff, wide, tall):
    """One mesh: letters with round fronts. `puff` is the share of the full soft body."""
    shape = (int(tall / PX), int(wide / PX))
    mask, solid = np.zeros(shape, bool), []
    for text, x, z, size, turn in letters:
        flat = letter(text, size)
        flat.data.fill_mode = "NONE"
        flat.location, flat.rotation_euler = (x, z, 0), (0, 0, turn)
        bpy.context.scene.collection.objects.link(flat)
        bpy.context.view_layer.update()
        mesh = flat.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()
        # The font puts each letter by its own spacing. Here its body stands in the middle.
        middle = (min(v.co.x for v in mesh.vertices) + max(v.co.x for v in mesh.vertices)) / 2
        shift = flat.matrix_world.to_3x3() @ __import__("mathutils").Vector((middle, 0, 0))
        after = {}
        for a, b in (e.vertices for e in mesh.edges):
            after.setdefault(a, []).append(b)
            after.setdefault(b, []).append(a)
        points = [flat.matrix_world @ v.co - shift for v in mesh.vertices]
        left, loops = set(after), []
        while left:
            loop = [left.pop()]
            while True:
                more = [v for v in after[loop[-1]] if v in left]
                if not more:
                    break
                loop.append(more[0])
                left.remove(more[0])
            loops.append([((points[v].x + wide / 2) / PX, (points[v].y + tall / 2) / PX) for v in loop])
        mask |= fill(loops, shape)
        bpy.data.objects.remove(flat)
        body = letter(text, size, depth / 2)
        body.location, body.rotation_euler = (x - shift.x, z - shift.y, 0), (0, 0, turn)
        bpy.context.scene.collection.objects.link(body)
        solid.append(body)
    high = inflate(mask) * PX
    bpy.ops.object.select_all(action="DESELECT")
    for body in solid:
        body.select_set(True)
    bpy.context.view_layer.objects.active = solid[0]
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.join()
    thing = bpy.context.object
    thing.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for kind, settings in (("REMESH", {"mode": "VOXEL", "voxel_size": 0.0085}), ("SMOOTH", {"iterations": 5, "factor": 0.5})):
        modifier = thing.modifiers.new(kind, kind)
        for key, value in settings.items():
            setattr(modifier, key, value)
        bpy.ops.object.modifier_apply(modifier=kind)
    count = len(thing.data.vertices)
    at = np.empty(count * 3, np.float32)
    thing.data.vertices.foreach_get("co", at)
    at = at.reshape(-1, 3)
    x, y = np.clip((at[:, 0] + wide / 2) / PX - 0.5, 0, shape[1] - 2), np.clip((at[:, 1] + tall / 2) / PX - 0.5, 0, shape[0] - 2)
    x0, y0 = x.astype(int), y.astype(int)
    a, b = x - x0, y - y0
    h = (high[y0, x0] * (1 - a) + high[y0, x0 + 1] * a) * (1 - b) + (high[y0 + 1, x0] * (1 - a) + high[y0 + 1, x0 + 1] * a) * b
    front = np.clip((at[:, 2] / (depth / 2) - 0.2) / 0.7, 0, 1)
    at[:, 2] += h * puff * front
    # Stand up: the front looks to -Y.
    thing.data.vertices.foreach_set("co", np.stack([at[:, 0], -at[:, 2], at[:, 1]], 1).ravel())
    mark = thing.data.attributes.new("high", "FLOAT", "POINT")
    mark.data.foreach_set("value", (h * front).astype(np.float32))
    thing.data.update()
    bpy.ops.object.shade_smooth()
    print(name, len(thing.data.polygons), "faces", "highest", float(high.max()), flush=True)
    return thing


def stone():
    material = bpy.data.materials.new("stone")
    material.use_nodes = True
    n = Nodes(material.node_tree)
    skin = material.node_tree.nodes["Principled BSDF"]
    place = n.add("ShaderNodeTexCoord").outputs["Object"]
    height = n.add("ShaderNodeSeparateXYZ", place).outputs[2]
    face = n.add("ShaderNodeNewGeometry")
    noise = lambda scale, detail=6: n.add("ShaderNodeTexNoise", place, None, scale, detail).outputs[0]
    large, small = noise(2.6), noise(19.0, 8)
    # Layers of old sea floor run through the stone, a little bent.
    layers = n.add("ShaderNodeTexWave", n.vector("ADD", place, n.vector("MULTIPLY", n.add("ShaderNodeTexNoise", place, None, 1.3, 3).outputs[1], (0.5, 0.5, 0.5))), 3.1, 2.0, 3.0, bands_direction="Z").outputs[1]
    base = n.ramp(n.math("ADD", n.math("MULTIPLY", large, 0.8), n.math("MULTIPLY", layers, 0.22)),
                  (0.25, (0.46, 0.25, 0.11)), (0.45, (0.85, 0.56, 0.29)), (0.62, (0.96, 0.78, 0.50)), (0.8, (0.99, 0.90, 0.70)))
    # Cracks and pits keep the dark, edges are worn bright.
    base = n.mix(1.0, base, n.ramp(face.outputs["Pointiness"], (0.40, (0.16, 0.20, 0.24)), (0.49, (0.90, 0.90, 0.90)), (0.57, (1.35, 1.28, 1.15))), "MULTIPLY")
    # The lower parts have stood in the water: green, then blue shade.
    wet = n.math("ADD", n.math("MULTIPLY", n.add("ShaderNodeSeparateXYZ", face.outputs["Normal"]).outputs[2], -0.75), n.math("MULTIPLY", n.math("SUBTRACT", large, 0.5), 1.5))
    base = n.mix(n.ramp(wet, (0.30, (0, 0, 0)), (0.62, (0.85,) * 3)), base, (0.05, 0.25, 0.22))
    n.put(skin.inputs["Base Color"], base)
    skin.inputs["Roughness"].default_value = 0.42
    skin.inputs["Coat Weight"].default_value = 0.9
    skin.inputs["Coat Roughness"].default_value = 0.09
    skin.inputs["Subsurface Weight"].default_value = 0.12
    skin.inputs["Subsurface Radius"].default_value = (0.10, 0.07, 0.05)
    holes = n.math("MINIMUM", n.add("ShaderNodeTexVoronoi", place, None, 15.0).outputs["Distance"], 0.30)
    chips = n.math("MINIMUM", n.add("ShaderNodeTexVoronoi", place, None, 4.0, feature="DISTANCE_TO_EDGE").outputs["Distance"], 0.05)
    relief = n.math("ADD", n.math("ADD", n.math("MULTIPLY", small, 0.8), n.math("MULTIPLY", holes, 1.2)), n.math("ADD", n.math("MULTIPLY", chips, 5.0), n.math("MULTIPLY", layers, 0.25)))
    n.put(skin.inputs["Normal"], n.add("ShaderNodeBump", 0.55, 0.05, None, relief))
    return material


def sea():
    material = bpy.data.materials.new("water")
    material.use_nodes = True
    n = Nodes(material.node_tree)
    skin = material.node_tree.nodes["Principled BSDF"]
    place = n.add("ShaderNodeTexCoord").outputs["Object"]
    height = n.add("ShaderNodeSeparateXYZ", place).outputs[2]
    swell = n.math("MULTIPLY", n.math("SUBTRACT", n.add("ShaderNodeTexNoise", place, None, 1.6, 2).outputs[0], 0.5), 0.7)
    inside = n.ramp(n.math("MULTIPLY_ADD", n.math("ADD", height, swell), 0.60, 0.92),
                    (0.0, (0.000, 0.055, 0.15)), (0.30, (0.001, 0.13, 0.25)), (0.60, (0.004, 0.36, 0.44)), (0.84, (0.08, 0.80, 0.74)), (1.0, (0.75, 1.0, 0.88)))
    net = n.math("MULTIPLY", n.net(place, 2.3, 0.24, 2.0), n.ramp(height, (0.0, (0.12,) * 3), (0.45, (0.8,) * 3)))
    glow = n.mix(net, inside, (0.65, 1.0, 0.92))
    # The sides fall into the deep, so that the front stands alone.
    side = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeNewGeometry").outputs["Normal"]).outputs[1]
    glow = n.mix(n.ramp(n.math("ADD", side, 1.0), (0.45, (0, 0, 0)), (0.85, (1, 1, 1))), glow, (0.0, 0.055, 0.12))
    n.put(skin.inputs["Base Color"], glow)
    n.put(skin.inputs["Emission Color"], glow)
    skin.inputs["Emission Strength"].default_value = 0.75
    skin.inputs["Roughness"].default_value = 0.03
    skin.inputs["Coat Weight"].default_value = 1.0
    skin.inputs["Coat Roughness"].default_value = 0.015
    skin.inputs["Transmission Weight"].default_value = 0.35
    ripple = n.add("ShaderNodeTexNoise", place, None, 2.6, 2).outputs[0]
    n.put(skin.inputs["Normal"], n.add("ShaderNodeBump", 0.3, 0.14, None, ripple))
    return material


def paint(name, color, rough=0.45, light=0.0, tip=None):
    """A soft living skin. `tip` is the color at the end of the thing, in its own z."""
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    n = Nodes(material.node_tree)
    skin = material.node_tree.nodes["Principled BSDF"]
    if tip:
        z = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeTexCoord").outputs["Generated"]).outputs[2]
        n.put(skin.inputs["Base Color"], n.ramp(z, (0.35, color), (0.95, tip)))
    else:
        skin.inputs["Base Color"].default_value = (*color, 1)
    skin.inputs["Roughness"].default_value = rough
    skin.inputs["Coat Weight"].default_value = 0.7
    skin.inputs["Subsurface Weight"].default_value = 0.35
    skin.inputs["Subsurface Radius"].default_value = (0.05, 0.03, 0.02)
    return material


def lathe(name, line, sides, bumps=0.0):
    """A ring for each (radius, height) of the line. `bumps` makes ribs."""
    rows = [[(r * (1 + bumps * math.cos(i * math.pi)) * math.cos(i * 2 * math.pi / sides), r * (1 + bumps * math.cos(i * math.pi)) * math.sin(i * 2 * math.pi / sides), z) for i in range(sides)] for r, z in line]
    faces = [(j * sides + i, j * sides + (i + 1) % sides, (j + 1) * sides + (i + 1) % sides, (j + 1) * sides + i) for j in range(len(rows) - 1) for i in range(sides)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([p for row in rows for p in row], [], faces)
    mesh.shade_smooth()
    return mesh


def grow(thing, bare=lambda p: False, most=420):
    """Barnacles and small sponges sit in the lee of the letters, in groups with empty stone between them.
    bare(p) is True where the front must stay free, so that a small word is easy to read."""
    from mathutils import Vector, noise as field
    barnacle = lathe("barnacle", [(1.0, -0.1), (0.95, 0.15), (0.78, 0.55), (0.55, 0.85), (0.47, 0.90), (0.40, 0.84), (0.36, 0.5), (0.0, 0.42)], 18, 0.06)
    barnacle.materials.append(paint("barnacle", (0.62, 0.50, 0.42), 0.6, tip=(0.95, 0.90, 0.80)))
    sponge = lathe("sponge", [(0.62, -0.1), (0.66, 0.5), (0.80, 1.4), (0.86, 2.1), (0.80, 2.24), (0.66, 2.22), (0.55, 2.0), (0.45, 1.2), (0.0, 0.9)], 20)
    sponge.materials.append(paint("sponge", (0.55, 0.05, 0.10), 0.5, tip=(1.0, 0.34, 0.20)))
    random = np.random.default_rng(5)
    mesh, count, placed = thing.data, 0, []
    for i in random.permutation(len(mesh.polygons))[:90000]:
        face = mesh.polygons[i]
        p, way = face.center, face.normal
        small = bare(p)
        if way.y > 0.35 or (small and way.y < -0.15):
            continue  # the back, and the faces of the small word, which must stay easy to read
        cluster = field.noise(Vector((p.x * 1.25 + 4.0, p.y, p.z * 1.6))) + 0.45 * max(0, -way.z) - 0.25 * max(0, way.z)
        size = (0.018 + 0.040 * random.random() ** 2) * (0.45 if small else 1)
        if cluster < 0.36 or any((p - q).length < (size + r) * 0.92 for q, r in placed):
            continue
        soft = field.noise(Vector((p.x * 1.1 + 11.0, 3.0, p.z))) > 0.12
        placed.append((p.copy(), size))
        one = bpy.data.objects.new("life", sponge if soft else barnacle)
        one.location = p
        one.rotation_mode = "QUATERNION"
        lean = Vector((random.normal() * 0.25, -0.45 if soft else 0, random.normal() * 0.2 + (0.5 if soft else 0)))
        one.rotation_quaternion = (way + lean).to_track_quat("Z", "Y")
        one.scale = (size, size, size * (0.8 + 0.5 * random.random()))
        bpy.context.scene.collection.objects.link(one)
        count += 1
        if count > most:
            break
    print("life", count, flush=True)


def bubbles(thing):
    """Air that clings to the water letters."""
    glass = bpy.data.materials.new("air")
    glass.use_nodes = True
    skin = glass.node_tree.nodes["Principled BSDF"]
    skin.inputs["Base Color"].default_value = (0.75, 1, 1, 1)
    skin.inputs["Roughness"].default_value = 0.0
    skin.inputs["IOR"].default_value = 1.25
    skin.inputs["Transmission Weight"].default_value = 1.0
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20)
    ball = bpy.context.object
    ball.data.shade_smooth()
    ball.data.materials.append(glass)
    random = np.random.default_rng(11)
    mesh = thing.data
    for i in random.permutation(len(mesh.polygons))[:3000]:
        face = mesh.polygons[i]
        if face.normal.y > -0.3 or random.random() > 0.05 + 0.10 * (face.center.z < -0.9):
            continue
        one = bpy.data.objects.new("air", ball.data)
        one.location = face.center + face.normal * 0.01
        one.scale = [0.012 + 0.045 * random.random() ** 3] * 3
        bpy.context.scene.collection.objects.link(one)
    bpy.data.objects.remove(ball)
