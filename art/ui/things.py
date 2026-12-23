"""The small treasures of the interface under the one light: coin, heart, star, bubble, glass.

python art/ui/things.py <output folder> [name,name] [size in px] [samples]
Pictures named in GLASS keep only their light (see art/ui/finish.py), so that the sea stays visible behind them.
"""
import math
import os
import sys
import bpy
import numpy as np

sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib"))
from pillow import pillow, smooth_line
from ui_light import Nodes, shoot, stage, view, waves

OUT = sys.argv[1]
SIZE = int(sys.argv[3]) if len(sys.argv) > 3 else 384
SAMPLES = int(sys.argv[4]) if len(sys.argv) > 4 else 128


def skin(name, **inputs):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    node = material.node_tree.nodes["Principled BSDF"]
    for key, value in inputs.items():
        node.inputs[key.replace("_", " ")].default_value = (*value, 1) if isinstance(value, tuple) and len(value) == 3 and "Radius" not in key else value
    return material, Nodes(material.node_tree), node


def dress(thing, material):
    thing.data.materials.clear()
    thing.data.materials.append(material)


def gold(name="gold", scratches=1.0):
    """Old treasure: warm in the hollows, polished on the edges, a few fine marks."""
    material, n, node = skin(name, Metallic=1.0)
    place = n.add("ShaderNodeTexCoord").outputs["Object"]
    wear = n.add("ShaderNodeTexNoise", place, None, 7.0, 8).outputs[0]
    edge = n.add("ShaderNodeNewGeometry").outputs["Pointiness"]
    base = n.ramp(edge, (0.41, (0.78, 0.40, 0.03)), (0.50, (1.0, 0.80, 0.20)), (0.57, (1.0, 0.95, 0.55)))
    n.put(node.inputs["Base Color"], n.mix(n.ramp(wear, (0.35, (0.22,) * 3), (0.55, (0, 0, 0))), base, (0.95, 0.52, 0.08)))
    n.put(node.inputs["Roughness"], n.ramp(wear, (0.3, (0.30,) * 3), (0.65, (0.15,) * 3)))
    node.inputs["Emission Color"].default_value = (1.0, 0.62, 0.06, 1)
    node.inputs["Emission Strength"].default_value = 0.10
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.12 * scratches, 0.03, None, n.add("ShaderNodeTexNoise", place, None, 34.0, 4).outputs[0]))
    return material


def star_line(points=5, outer=1.0, inner=0.52, turn=0.0):
    return [(math.sin(turn + i * math.pi / points) * (inner if i % 2 else outer), math.cos(turn + i * math.pi / points) * (inner if i % 2 else outer)) for i in range(points * 2)]


def lathe(name, line, sides=128):
    """A body of rings around Y, from (radius, y) pairs."""
    points = [(r * math.cos(i * 2 * math.pi / sides), y, r * math.sin(i * 2 * math.pi / sides)) for r, y in line for i in range(sides)]
    faces = [(j * sides + i, (j + 1) * sides + i, (j + 1) * sides + (i + 1) % sides, j * sides + (i + 1) % sides) for j in range(len(line) - 1) for i in range(sides)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(points, [], faces)
    mesh.shade_smooth()
    thing = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(thing)
    return thing


def coin():
    """A heavy sea coin: a rope of pearls at the rim and a star in the middle, as in the swim."""
    body = lathe("coin", [(0, -.105), (.60, -.105), (.66, -.10), (.70, -.14), (.745, -.19), (.80, -.205), (.93, -.20), (.985, -.175), (1.0, -.13), (1.0, .13), (.985, .175), (.93, .20), (0, .20)])
    material = gold()
    dress(body, material)
    star = pillow("star", smooth_line(star_line(5, 0.60, 0.31), 3), puff=0.55, depth=0.02, smooth=10)
    star.location.y = -0.10
    dress(star, material)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=14, radius=0.037)
    pearl = bpy.context.object
    pearl.data.shade_smooth()
    pearl.data.materials.append(material)
    for i in range(44):
        a = i * 2 * math.pi / 44
        one = bpy.data.objects.new("pearl", pearl.data)
        one.location = (0.865 * math.cos(a), -0.20, 0.865 * math.sin(a))
        bpy.context.collection.objects.link(one)
    pearl.location.y = 5
    waves(scale=0.8, strength=1.6, rest=0.8, phase=0.4)
    view(size=2.12, turn=-0.42, height=0.16)


HEART = [(0, -.92), (.42, -.58), (.80, -.12), (.95, .30), (.82, .68), (.50, .82), (.20, .70), (0, .44), (-.20, .70), (-.50, .82), (-.82, .68), (-.95, .30), (-.80, -.12), (-.42, -.58)]


def heart(empty=False):
    body = pillow("heart", smooth_line(HEART), puff=0.95, depth=0.03, smooth=14)
    if empty:
        return glass(body)
    material, n, node = skin("heart", Roughness=0.16, Subsurface_Weight=1.0, Subsurface_Radius=(0.55, 0.10, 0.08), Subsurface_Scale=0.5, Coat_Weight=1.0, Coat_Roughness=0.03)
    z = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeTexCoord").outputs["Object"]).outputs[2]
    n.put(node.inputs["Base Color"], n.ramp(n.math("MULTIPLY_ADD", z, 0.5, 0.5), (0.0, (0.50, 0.0, 0.05)), (0.5, (0.78, 0.004, 0.04)), (1.0, (0.92, 0.03, 0.05))))
    n.put(node.inputs["Emission Color"], n.ramp(n.math("MULTIPLY_ADD", z, 0.5, 0.5), (0.0, (1.0, 0.02, 0.16)), (1.0, (0.5, 0.0, 0.02))))
    node.inputs["Emission Strength"].default_value = 0.10
    dress(body, material)
    waves(scale=0.7, strength=0.8, rest=0.45)
    view(size=2.12, turn=-0.12, height=0.10)


def star(empty=False):
    body = pillow("star", smooth_line(star_line(5, 1.0, 0.55), 5), puff=0.9, depth=0.03, smooth=22)
    if empty:
        return glass(body)
    dress(body, gold(scratches=0.4))
    waves(scale=0.8, strength=1.6, rest=0.9, phase=1.2)
    view(size=2.16, turn=-0.16, height=0.14, aim=(0, 0, 0.06))


def glass(body, film=0.0, size=2.12, flat=False):
    """Clear glass, of which only the light is kept."""
    material, n, node = skin("glass", Roughness=0.05, IOR=1.36, Coat_Weight=1.0, Coat_Roughness=0.02)
    node.inputs["Base Color"].default_value = (0.0, 0.004, 0.010, 1)
    if film:
        node.inputs["Thin Film Thickness"].default_value = film
        node.inputs["Thin Film IOR"].default_value = 1.33
        node.inputs["IOR"].default_value = 1.55
        node.inputs["Coat Weight"].default_value = 0.0
    dress(body, material)
    waves(scale=0.8, strength=1.0, rest=0.8)
    view(size=size, flat=flat)


def ball(radius=1.0, place=(0, 0, 0), material=None, turn=(0, 0, 0), fine=96):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=fine, ring_count=fine * 5 // 8, radius=radius, location=place, rotation=turn)
    thing = bpy.context.object
    thing.data.shade_smooth()
    if material:
        dress(thing, material)
    return thing


def film(tint=None, strength=1.0, clear=False, body=0.35):
    """A soap skin: colors run in slow bands and gather at the rim. tint replaces the colors.
    clear lets things behind the skin show, for pictures with something inside."""
    material, n, node = skin("film", Roughness=0.0, IOR=1.5)
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    place = n.add("ShaderNodeTexCoord").outputs["Object"]
    swirl = n.add("ShaderNodeTexNoise", n.vector("MULTIPLY", place, (0.7, 0.7, 1.5)), None, 1.2, 1.5, None, None, 1.6).outputs[0]
    bands = tint or ((0.10, 0.75, 1.0), (0.10, 1.0, 0.72), (1.0, 0.72, 0.25), (1.0, 0.28, 0.55), (0.42, 0.32, 1.0), (0.10, 0.75, 1.0))
    color = n.ramp(swirl, *[(0.30 + 0.42 * i / (len(bands) - 1), c) for i, c in enumerate(bands)])
    rim = n.math("POWER", n.add("ShaderNodeLayerWeight", 0.5).outputs["Facing"], 3.2)
    thin = n.math("MULTIPLY", n.math("POWER", swirl, 2.4), body)
    # A bright patch of surface that the wet skin mirrors, and its small echo on the far wall.
    around = n.add("ShaderNodeNewGeometry")
    normal, front = around.outputs["Normal"], n.math("MULTIPLY_ADD", around.outputs["Backfacing"], -0.8, 1.0)
    toward = lambda way, near, full: n.ramp(n.vector("DOT_PRODUCT", normal, way), (near, (0, 0, 0)), (full, (1, 1, 1)))
    shine = n.math("ADD", toward((-0.52, -0.64, 0.565), 0.958, 1.0), n.math("MULTIPLY", toward((0.50, -0.62, -0.60), 0.982, 1.0), 0.28), clamp=True)
    shine = n.math("MULTIPLY", shine, front)
    # Before clear air the skin is thin where it is dark, and never black.
    lit = color if clear else n.mix(n.math("ADD", rim, thin, clamp=True), (0, 0, 0), color)
    n.put(node.inputs["Emission Color"], n.mix(shine, lit, (1.25, 1.25, 1.2)))
    node.inputs["Emission Strength"].default_value = 0.95 * strength
    if clear:
        see = n.add("ShaderNodeBsdfTransparent", (1, 1, 1, 1))
        share = n.math("ADD", n.math("MULTIPLY_ADD", n.math("ADD", rim, thin, clamp=True), 0.80, 0.03), shine, clamp=True)
        n.add("ShaderNodeOutputMaterial", n.add("ShaderNodeMixShader", share, see, node), is_active_output=True)
        for old in [o for o in material.node_tree.nodes if o.type == "OUTPUT_MATERIAL"][:-1]:
            material.node_tree.nodes.remove(old)
    return material


def bubble():
    """The breath button: a soap-thin skin with the colors of a film."""
    ball(1.0, (0, 0, 0), film(), fine=160)
    waves(scale=0.8, strength=1.0, rest=0.8)
    view(size=2.12)


def breath():
    """The light in the bubble button: glowing air that drifts in slow folds, with small bubbles in it."""
    air = ball(1.0, fine=128)
    material, n, node = skin("breath", Roughness=0.3)
    face = n.add("ShaderNodeLayerWeight", 0.35).outputs["Facing"]
    place = n.add("ShaderNodeTexCoord").outputs["Object"]
    z = n.add("ShaderNodeSeparateXYZ", place).outputs[2]
    drift = n.vector("ADD", n.vector("MULTIPLY", place, (0.8, 0.4, 1.25)), n.vector("MULTIPLY", n.add("ShaderNodeTexNoise", place, None, 1.1, 2).outputs[1], (0.9,) * 3))
    def fold(scale, thin):
        soft = n.add("ShaderNodeTexNoise", drift, None, scale, 2).outputs[0]
        return n.math("POWER", n.math("SUBTRACT", 1.0, n.math("MULTIPLY", n.math("ABSOLUTE", n.math("SUBTRACT", soft, 0.5)), thin), clamp=True), 2.4)
    net = n.math("ADD", n.math("MULTIPLY", fold(1.35, 7.0), 0.75), n.math("MULTIPLY", fold(2.7, 9.0), 0.35), clamp=True)
    body = n.ramp(n.math("MULTIPLY_ADD", z, 0.5, 0.5), (0.0, (0.004, 0.13, 0.27)), (0.5, (0.012, 0.33, 0.45)), (1.0, (0.12, 0.66, 0.70)))
    glow = n.mix(n.math("MULTIPLY", net, 0.62), body, (0.62, 1.0, 0.94))
    glow = n.mix(n.ramp(face, (0.45, (0, 0, 0)), (1.0, (1, 1, 1))), glow, (0.45, 0.98, 0.98))
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    node.inputs["Specular IOR Level"].default_value = 0
    n.put(node.inputs["Emission Color"], glow)
    node.inputs["Emission Strength"].default_value = 1.0
    dress(air, material)
    skin_ = film(((0.7, 1.0, 0.96), (0.8, 1.0, 1.0)), 1.1, clear=True)
    random = np.random.default_rng(8)
    for i in range(26):
        r = 0.035 + 0.10 * random.random() ** 2.4
        a, far = random.uniform(0, 6.28), 0.80 * random.random() ** 0.5
        x, up = far * math.cos(a), far * math.sin(a)
        ball(r, (x, -math.sqrt(max(0.05, 1 - x * x - up * up)) - r * 0.4, up), skin_, fine=40)
    waves()
    view(size=2.06)


def small_fish(place, size, turn, color, second):
    """A little round fish, for goals and goods."""
    body = pillow("fish", smooth_line([(.95, .02), (.72, .36), (.20, .56), (-.30, .38), (-.62, .10), (-1.0, .44), (-.90, .0), (-1.0, -.44), (-.62, -.10), (-.30, -.40), (.20, -.55), (.72, -.32)]), puff=0.75, depth=0.03, smooth=12)
    material, n, node = skin("fish", Roughness=0.25, Subsurface_Weight=0.4, Coat_Weight=1.0, Coat_Roughness=0.06)
    x = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeTexCoord").outputs["Object"]).outputs[0]
    n.put(node.inputs["Base Color"], n.ramp(n.math("MULTIPLY_ADD", x, 0.5, 0.5), (0.0, second), (0.18, color), (0.52, color), (0.56, second), (0.68, second), (0.72, color)))
    dress(body, material)
    white, _, _ = skin("white", Base_Color=(1, 1, 1), Roughness=0.1, Coat_Weight=1.0)
    black, _, _ = skin("black", Base_Color=(0.01, 0.012, 0.02), Roughness=0.05, Coat_Weight=1.0)
    parts = [body, ball(0.17, (0.56, -0.24, 0.12), white, fine=40), ball(0.105, (0.60, -0.34, 0.12), black, fine=40)]
    from mathutils import Matrix
    move = Matrix.Translation(place) @ Matrix.Rotation(turn, 4, "Y") @ Matrix.Scale(size, 4)
    for part in parts:
        part.matrix_world = move @ part.matrix_world
    return body


def rock(size, place, seed=0):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=1, location=place)
    thing = bpy.context.object
    thing.scale = size
    for name, kind, scale, strength in (("big", "VORONOI", 0.8, 0.35), ("mid", "CLOUDS", 0.3, 0.16), ("fine", "VORONOI", 0.12, 0.05)):
        texture = bpy.data.textures.new(name, kind)
        texture.noise_scale = scale
        modifier = thing.modifiers.new(name, "DISPLACE")
        modifier.texture, modifier.strength, modifier.texture_coords = texture, strength, "GLOBAL"
    thing.data.shade_smooth()
    material, n, node = skin("rock", Roughness=0.6, Coat_Weight=0.5, Coat_Roughness=0.2)
    spot = n.add("ShaderNodeNewGeometry")
    mottle = n.add("ShaderNodeTexNoise", spot.outputs["Position"], None, 4.0, 8).outputs[0]
    base = n.ramp(mottle, (0.35, (0.10, 0.12, 0.15)), (0.6, (0.42, 0.36, 0.30)))
    top = n.math("MULTIPLY", n.add("ShaderNodeSeparateXYZ", spot.outputs["Normal"]).outputs[2], mottle)
    n.put(node.inputs["Base Color"], n.mix(n.ramp(top, (0.30, (0, 0, 0)), (0.42, (0.8,) * 3)), base, (0.12, 0.32, 0.14)))
    dress(thing, material)
    return thing


def goal_arrive():
    """The city: a lighthouse on its rock, lamp on."""
    def upright(name, line, material):
        thing = lathe(name, line, 64)
        thing.rotation_euler.x = math.pi / 2
        dress(thing, material)
        return thing
    white, n, node = skin("plaster", Roughness=0.5)
    height = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeNewGeometry").outputs["Position"]).outputs[2]
    band = n.math("GREATER_THAN", n.math("SINE", n.math("MULTIPLY_ADD", height, 9.6, 1.9)), 0.0)
    n.put(node.inputs["Base Color"], n.mix(band, (0.92, 0.88, 0.78), (0.80, 0.055, 0.035)))
    dark, _, _ = skin("roof", Base_Color=(0.55, 0.035, 0.03), Roughness=0.35, Coat_Weight=0.6)
    lit, n, node = skin("lit", Base_Color=(1, 0.8, 0.4))
    node.inputs["Emission Color"].default_value, node.inputs["Emission Strength"].default_value = (1.0, 0.66, 0.22, 1), 5.0
    upright("tower", [(0, -0.62), (0.40, -0.62), (0.36, -0.5), (0.27, 0.1), (0.24, 0.36), (0.36, 0.39), (0.36, 0.45), (0.0, 0.45)], white)
    upright("lamp", [(0, 0.45), (0.19, 0.45), (0.19, 0.68), (0, 0.68)], lit)
    upright("roof", [(0.30, 0.66), (0.29, 0.70), (0.17, 0.86), (0.05, 0.94), (0.04, 1.0), (0, 1.02)], dark)
    rock((0.86, 0.6, 0.34), (0, 0.05, -0.80))
    waves(scale=0.8, strength=0.7, rest=0.75)
    view(size=2.16, height=0.10)


def lamp_skin(color=(1.0, 0.62, 0.16), strength=3.0):
    material, n, node = skin("line", Base_Color=color)
    node.inputs["Emission Color"].default_value, node.inputs["Emission Strength"].default_value = (*color, 1), strength
    return material


def goal_chain():
    """Three caught fish. One line of light runs through all of them."""
    spots = [(-0.52, 0.0, -0.40, 0.47), (0.52, 0.0, -0.40, 0.47), (0.0, 0.0, 0.50, 0.47)]
    around = film(None, 1.5, clear=True)
    for (x, y, z, r), color in zip(spots, ((1.0, 0.20, 0.02), (1.0, 0.55, 0.02), (0.95, 0.06, 0.16))):
        ball(r, (x, y, z), around)
        small_fish((x, 0, z), r * 0.60, -0.2 if x < 0 else 0.15, color, (1.0, 0.93, 0.80))
    wire = curved("wire", [(x, z) for x, _, z, _ in spots], dimensions="3D", bevel_depth=0.038, bevel_resolution=4)
    wire.location.y = 0.34
    dress(wire, lamp_skin((1.0, 0.72, 0.22), 3.4))
    waves(scale=0.8, strength=0.6, rest=0.9)
    view(size=2.06)


def goal_boss():
    """A crown with a red stone: the one who rules this sea."""
    metal = gold()
    points, high = 7, 0.62
    rows, sides = [], 280
    for k in range(9):
        t, row = k / 8, []
        for i in range(sides):
            a = i * 2 * math.pi / sides
            tooth = abs(((a * points / (2 * math.pi)) % 1) - 0.5) * 2  # 1 at the tips, 0 between them
            top = -0.02 + high * tooth ** 1.25
            z = -0.62 + t * (top + 0.62)
            r = 0.74 + 0.16 * max(0, z + 0.3)
            row.append((r * math.sin(a), -r * math.cos(a), z))
        rows.append(row)
    faces = [(j * sides + i, j * sides + (i + 1) % sides, (j + 1) * sides + (i + 1) % sides, (j + 1) * sides + i) for j in range(8) for i in range(sides)]
    mesh = bpy.data.meshes.new("crown")
    mesh.from_pydata([p for row in rows for p in row], [], faces)
    mesh.shade_smooth()
    crown = bpy.data.objects.new("crown", mesh)
    bpy.context.collection.objects.link(crown)
    thick = crown.modifiers.new("thick", "SOLIDIFY")
    thick.thickness = 0.07
    soft = crown.modifiers.new("soft", "BEVEL")
    soft.width, soft.segments = 0.02, 3
    dress(crown, metal)
    for z, wide in ((-0.60, 0.075), (-0.26, 0.05)):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.76, minor_radius=wide, major_segments=120, minor_segments=20, location=(0, 0, z))
        bpy.context.object.data.shade_smooth()
        dress(bpy.context.object, metal)
    ruby, n, node = skin("ruby", Base_Color=(0.42, 0.0, 0.02), Roughness=0.04, Coat_Weight=1.0)
    node.inputs["Emission Color"].default_value, node.inputs["Emission Strength"].default_value = (1.0, 0.0, 0.06, 1), 0.10
    blue, _, node = skin("blue", Base_Color=(0.0, 0.09, 0.34), Roughness=0.04, Coat_Weight=1.0)
    node.inputs["Emission Color"].default_value, node.inputs["Emission Strength"].default_value = (0.0, 0.35, 1.0, 1), 0.10
    for i in range(points):
        a = (i + 0.0) * 2 * math.pi / points
        ball(0.085, (0.86 * math.sin(a), -0.86 * math.cos(a), 0.66), metal, fine=40)
        gem = ball(0.13 if i else 0.17, (0.79 * math.sin(a), -0.79 * math.cos(a), -0.43), ruby if i % 2 == 0 else blue, fine=40)
    waves(scale=0.8, strength=0.9, rest=0.9)
    view(size=2.1, height=0.22, turn=0.0)


def goal_clever():
    """An idea: a glass bulb with a star of light in it."""
    clear = film(((1.0, 0.86, 0.55), (0.7, 0.95, 1.0), (1.0, 0.8, 0.5)), 1.0, clear=True)
    shape = [(0.27, -0.42), (0.30, -0.30), (0.42, -0.12), (0.60, 0.10), (0.685, 0.34), (0.66, 0.60), (0.52, 0.83), (0.30, 0.97), (0.0, 1.02)]
    bulb = lathe("bulb", [(r, z) for r, z in shape], 96)
    bulb.rotation_euler.x = math.pi / 2
    subdivided = bulb.modifiers.new("round", "SUBSURF")
    subdivided.levels = subdivided.render_levels = 2
    dress(bulb, clear)
    inner = pillow("light", smooth_line(star_line(5, 0.42, 0.22), 5), puff=0.8, depth=0.02, smooth=10)
    inner.location = (0, 0, 0.34)
    lit = gold(scratches=0.2)
    lit.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0.75
    dress(inner, lit)
    metal = gold()
    for i in range(4):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.27 - i * 0.012, minor_radius=0.062, major_segments=64, minor_segments=16, location=(0, 0, -0.44 - i * 0.105))
        bpy.context.object.data.shade_smooth()
        dress(bpy.context.object, metal)
    ball(0.20, (0, 0, -0.84), metal)
    halo = ball(0.98, (0, 0.8, 0.30))
    material, n, node = skin("halo")
    near = n.math("POWER", n.math("SUBTRACT", 1.0, n.add("ShaderNodeLayerWeight", 0.5).outputs["Facing"]), 3.0)
    glow = n.add("ShaderNodeEmission", (1.0, 0.62, 0.18, 1), 1.0)
    n.add("ShaderNodeOutputMaterial", n.add("ShaderNodeMixShader", n.math("MULTIPLY", near, 0.35), n.add("ShaderNodeBsdfTransparent"), glow), is_active_output=True)
    dress(halo, material)
    waves(scale=0.8, strength=0.6, rest=0.8)
    view(size=2.1, height=0.08)


FLIPPER = [(-.15, .98), (.15, .98), (.22, .78), (.20, .46), (.30, .05), (.44, -.42), (.52, -.86), (.36, -.97), (.17, -.90), (0, -.99), (-.17, -.90), (-.36, -.97), (-.52, -.86), (-.44, -.42), (-.30, .05), (-.20, .46), (-.22, .78)]


def flippers(level):
    """A pair of flippers. Each level is richer: rubber, then two colors with bright ribs, then gold and lit edges."""
    from mathutils import Matrix
    color, tip, rib = (((0.0, 0.16, 0.26), (0.0, 0.42, 0.46), (0.45, 0.85, 0.80)), ((0.62, 0.02, 0.02), (0.95, 0.30, 0.02), (1.0, 0.80, 0.42)), ((0.045, 0.012, 0.24), (0.22, 0.05, 0.62), (1.0, 0.7, 0.15)))[level - 1]
    rubber, n, node = skin("rubber", Roughness=0.32, Coat_Weight=0.8, Coat_Roughness=0.12, Subsurface_Weight=0.2)
    z = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeTexCoord").outputs["Object"]).outputs[2]
    n.put(node.inputs["Base Color"], n.ramp(n.math("MULTIPLY_ADD", z, 0.5, 0.5), (0.05, tip), (0.45, color), (0.9, color)))
    ribs = gold() if level == 3 else skin("rib", Base_Color=rib, Roughness=0.25, Coat_Weight=1.0)[0]
    dark = skin("dark", Base_Color=(0.02, 0.03, 0.05), Roughness=0.5)[0]
    for side in (-1, 1):
        parts = []
        body = pillow("flipper", smooth_line(FLIPPER, 8), puff=0.30, depth=0.03, smooth=8)
        dress(body, rubber)
        parts.append(body)
        for lean, foot in ((-0.30, -0.78), (0.0, -0.82), (0.30, -0.78)):
            rib_ = ball(1.0, (lean * 0.86, -0.165, (0.20 + foot) / 2), ribs, turn=(-0.04, math.atan(lean * 0.65 / 1.1), 0), fine=48)
            rib_.scale = (0.036, 0.055, 0.50)
            parts.append(rib_)
        # The shoe with its opening.
        shoe = ball(1.0, (0, -0.03, 0.62), rubber)
        shoe.scale = (0.25, 0.23, 0.40)
        hole = ball(1.0, (0, -0.12, 0.84), dark)
        hole.scale = (0.165, 0.17, 0.17)
        parts += [shoe, hole]
        if level > 1:
            strap = ball(0.075, (0, -0.27, 0.52), ribs, fine=40)
            parts.append(strap)
        bpy.context.view_layer.update()
        move = Matrix.Translation((side * 0.43, 0.12 * side, 0.0)) @ Matrix.Rotation(side * -0.20, 4, "Y") @ Matrix.Rotation(-0.16, 4, "X") @ Matrix.Rotation(side * 0.30, 4, "Z") @ Matrix.Scale(0.94, 4)
        for part in parts:
            part.matrix_world = move @ part.matrix_world
    waves(scale=0.8, strength=0.8, rest=0.9)
    view(size=2.16, height=0.12)


def power(level):
    """Bubble power: more and larger air with each level."""
    air = film(((0.10, 0.75, 1.0), (0.15, 1.0, 0.85), (0.7, 0.9, 1.0), (0.45, 0.45, 1.0), (0.10, 0.75, 1.0)), 1.7, clear=True, body=1.1)
    sets = {1: [(0, 0, 0, .50), (.52, -.1, -.42, .20), (-.44, -.2, .46, .15)],
            2: [(-.16, 0, .06, .66), (.60, -.1, -.40, .30), (.52, 0, .52, .22), (-.66, -.2, -.60, .20)],
            3: [(-.10, 0, .04, .80), (.72, -.2, -.44, .32), (.68, -.1, .52, .26), (-.74, -.3, -.64, .26), (-.72, -.2, .74, .19), (.20, -.5, -.80, .17)]}[level]
    for x, y, z, r in sets:
        ball(r, (x, y, z), air)
    waves(scale=0.8, strength=1.0, rest=0.8)
    view(size=2.1)


def air(kind):
    """The looks of the bubble, as they are in the swim."""
    if kind == "gold":
        ball(0.96, (0, 0, 0), film(((1.0, 0.45, 0.04), (1.0, 0.78, 0.22), (1.0, 0.93, 0.6), (1.0, 0.6, 0.1)), 1.7, clear=True, body=1.2))
        random = np.random.default_rng(3)
        for i in range(34):
            a, far = random.uniform(0, 6.28), 0.72 * random.random() ** 0.5
            ball(random.uniform(0.014, 0.045), (far * math.cos(a), random.uniform(-0.3, 0.3), far * math.sin(a)), lamp_skin((1.0, 0.70, 0.2), 1.8), fine=20)
    elif kind == "rainbow":
        ball(0.96, (0, 0, 0), film(((1.0, 0.05, 0.12), (1.0, 0.55, 0.02), (0.7, 1.0, 0.05), (0.05, 0.9, 1.0), (0.45, 0.15, 1.0), (1.0, 0.1, 0.6)), 2.0, clear=True, body=2.2))
    else:
        ball(0.96, (0, 0, 0), film(((0.5, 0.95, 1.0), (0.75, 1.0, 1.0)) if kind == "clear" else None, 1.4, clear=True))
    if kind == "star":
        inner = pillow("star", smooth_line(star_line(5, 0.58, 0.32), 5), puff=0.9, depth=0.03, smooth=16)
        dress(inner, gold(scratches=0.4))
    if kind == "heart":
        inner = pillow("heart", [(x * 0.56, y * 0.56) for x, y in smooth_line(HEART)], puff=0.95, depth=0.03, smooth=10)
        dress(inner, skin("pink", Base_Color=(1.0, 0.03, 0.18), Roughness=0.15, Coat_Weight=1.0, Subsurface_Weight=0.5)[0])
    waves(scale=0.8, strength=1.0, rest=0.8)
    view(size=2.1)


def goal_clam():
    """An open clam with its pearl."""
    from mathutils import Matrix
    outer, n, node = skin("shell", Roughness=0.35, Coat_Weight=0.8, Coat_Roughness=0.08, Subsurface_Weight=0.2)
    place = n.add("ShaderNodeTexCoord").outputs["Generated"]
    n.put(node.inputs["Base Color"], n.ramp(n.add("ShaderNodeSeparateXYZ", place).outputs[1], (0.0, (0.95, 0.80, 0.66)), (0.5, (0.72, 0.20, 0.30)), (0.75, (0.42, 0.07, 0.24)), (1.0, (0.90, 0.55, 0.50))))
    def half(lift, tilt):
        rows, columns, points = 40, 120, []
        for i in range(rows + 1):
            r = i / rows
            for j in range(columns + 1):
                a = math.radians(-100 + 200 * j / columns)
                rib = 1 + 0.075 * math.cos(a * 11) * r
                reach = 0.98 * r * rib * (0.62 + 0.38 * math.cos(a * 0.75))
                points.append((math.sin(a) * reach * 1.12, math.cos(a) * reach, 0.40 * (1 - r ** 2.2) * min(1, r * 3) * rib + 0.04 * math.cos(a * 11) * r))
        faces = [(i * (columns + 1) + j, i * (columns + 1) + j + 1, (i + 1) * (columns + 1) + j + 1, (i + 1) * (columns + 1) + j) for i in range(rows) for j in range(columns)]
        mesh = bpy.data.meshes.new("half")
        mesh.from_pydata(points, [], faces)
        mesh.shade_smooth()
        thing = bpy.data.objects.new("half", mesh)
        bpy.context.collection.objects.link(thing)
        thick = thing.modifiers.new("thick", "SOLIDIFY")
        thick.thickness = 0.05
        thing.matrix_world = Matrix.Translation((0, 0.45, -0.28)) @ Matrix.Rotation(math.pi, 4, "Z") @ Matrix.Rotation(tilt, 4, "X") @ Matrix.Diagonal((1, 1, lift, 1))
        dress(thing, outer)
    half(1, math.radians(62))
    half(-1, math.radians(-8))
    pearl, n, node = skin("pearl", Base_Color=(0.96, 0.90, 0.86), Roughness=0.12, Coat_Weight=1.0, Subsurface_Weight=0.4)
    node.inputs["Emission Color"].default_value, node.inputs["Emission Strength"].default_value = (1.0, 0.86, 0.66, 1), 0.35
    node.inputs["Thin Film Thickness"].default_value, node.inputs["Thin Film IOR"].default_value = 380, 1.5
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=40, radius=0.25, location=(0, -0.10, -0.17))
    bpy.context.object.data.shade_smooth()
    dress(bpy.context.object, pearl)
    waves(scale=0.8, strength=0.8, rest=0.8)
    view(size=2.2, height=0.22, aim=(0, 0, 0.0))


def goal_chests():
    """A chest that bursts with gold."""
    from mathutils import Matrix
    wood, n, node = skin("wood", Roughness=0.45, Coat_Weight=0.5, Coat_Roughness=0.15)
    place = n.add("ShaderNodeNewGeometry").outputs["Position"]
    grain = n.add("ShaderNodeTexNoise", n.vector("MULTIPLY", place, (1.0, 6.0, 9.0)), None, 2.2, 6).outputs[0]
    n.put(node.inputs["Base Color"], n.ramp(grain, (0.3, (0.10, 0.030, 0.010)), (0.6, (0.40, 0.15, 0.045))))
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.5, 0.03, None, grain))
    metal = gold()
    def box(size, spot, material, turn=0.0, bevel=0.04):
        bpy.ops.mesh.primitive_cube_add(size=1, location=spot, rotation=(turn, 0, 0))
        thing = bpy.context.object
        thing.scale = size
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        soft = thing.modifiers.new("soft", "BEVEL")
        soft.width, soft.segments = bevel, 5
        thing.data.shade_smooth()
        dress(thing, material)
        return thing
    box((1.60, 0.95, 0.66), (0, 0, -0.52), wood)
    for x in (-0.80, 0.80, -0.36, 0.36):
        box((0.13, 1.02, 0.72), (x, 0, -0.52), metal, bevel=0.03)
    box((1.68, 1.02, 0.10), (0, 0, -0.22), metal, bevel=0.03)
    box((0.26, 0.10, 0.30), (0, -0.52, -0.32), metal, bevel=0.05)
    lid = [(math.cos(a) * 0.50, math.sin(a) * 0.42) for a in np.linspace(0, math.pi, 40)]
    for wide, scale, material in ((1.58, 1.0, wood), (0.13, 1.07, metal)):
        for x in ((0,) if wide > 1 else (-0.80, 0.80, -0.36, 0.36)):
            curve = curved("lid", [(u * scale, v * scale) for u, v in lid], dimensions="2D", fill_mode="BOTH", extrude=wide / 2, bevel_depth=0.0)
            curve.matrix_world = Matrix.Translation((x, 0.46, -0.16)) @ Matrix.Rotation(math.radians(-68), 4, "X") @ Matrix.Translation((0, -0.46, 0)) @ Matrix.Rotation(math.pi / 2, 4, "Z") @ Matrix.Rotation(math.pi / 2, 4, "X")
            dress(curve, material)
    random = np.random.default_rng(2)
    disc = lathe("disc", [(0, -.03), (.11, -.03), (.13, -.02), (.13, .02), (.11, .03), (0, .03)], 32)
    dress(disc, metal)
    for i in range(130):
        one = bpy.data.objects.new("coin", disc.data)
        x, y = random.uniform(-0.66, 0.66), random.uniform(-0.40, 0.36)
        one.location = (x, y, -0.20 + 0.34 * (1 - (x / 0.8) ** 2) * (1 - ((y - 0.05) / 0.55) ** 2) + random.uniform(-0.03, 0.04))
        one.rotation_euler = (math.pi / 2 + random.normal() * 0.5, random.normal() * 0.5, random.uniform(0, 6))
        bpy.context.collection.objects.link(one)
    disc.location.y = 6
    waves(scale=0.8, strength=0.9, rest=0.8)
    view(size=2.14, turn=-0.36, height=0.34, aim=(0, 0, -0.08))


def outline(wide, high, round_):
    r, w, h = round_, wide / 2, high / 2
    return [(cx + r * math.cos(math.radians(start + a)), cz + r * math.sin(math.radians(start + a)))
            for cx, cz, start in ((w - r, h - r, 0), (-w + r, h - r, 90), (-w + r, -h + r, 180), (w - r, -h + r, 270)) for a in np.linspace(0, 90, 33)]


def curved(name, line, **settings):
    curve = bpy.data.curves.new(name, "CURVE")
    for key, value in settings.items():
        setattr(curve, key, value)
    spline = curve.splines.new("POLY")
    spline.points.add(len(line) - 1)
    for point, (x, z) in zip(spline.points, line):
        point.co = (x, z, 0, 1)
    spline.use_cyclic_u = True
    thing = bpy.data.objects.new(name, curve)
    thing.rotation_euler = (math.pi / 2, 0, 0)
    bpy.context.collection.objects.link(thing)
    bpy.context.view_layer.objects.active = thing
    bpy.ops.object.select_all(action="DESELECT")
    thing.select_set(True)
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.shade_smooth()
    return bpy.context.object


def capsule(name, wide, high, round_, depth, bevel):
    """A rounded slab that looks to -Y."""
    return curved(name, outline(wide, high, round_), dimensions="2D", fill_mode="BOTH", extrude=depth, bevel_depth=bevel, bevel_resolution=14, offset=-bevel)


def ring(name, wide, high, round_, thick):
    """A round wire along the outline."""
    return curved(name, outline(wide - thick, high - thick, round_ - thick / 2), dimensions="3D", bevel_depth=thick / 2, bevel_resolution=6)


def edge(wide, high, round_, thick):
    """A thin line of light in the rim of the glass: bright where the surface is, fading into the deep."""
    line = ring("edge", wide, high, round_, thick)
    line.location.y = -0.6
    material, n, node = skin("edge", Roughness=1.0)
    split = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeNewGeometry").outputs["Position"])
    share = n.math("ADD", n.math("MULTIPLY", split.outputs[2], 0.86 / high), n.math("MULTIPLY_ADD", split.outputs[0], -0.35 / wide, 0.5))
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    node.inputs["Specular IOR Level"].default_value = 0
    n.put(node.inputs["Emission Color"], n.ramp(share, (0.05, (0.06, 0.40, 0.55)), (0.35, (0.04, 0.20, 0.32)), (0.70, (0.30, 0.78, 0.84)), (1.0, (1.3, 1.5, 1.45))))
    node.inputs["Emission Strength"].default_value = 1.0
    dress(line, material)
    # It is a drawn edge. It must not light the glass under it.
    line.visible_glossy = line.visible_diffuse = line.visible_transmission = line.visible_shadow = False


def pebble():
    """The quiet round button."""
    body = lathe("pebble", [(0, -.34)] + [(math.sin(a), -.34 * math.cos(a) ** 0.8 if a < math.pi / 2 else 0.0) for a in np.linspace(0.02, math.pi / 2, 60)])
    edge(2.0, 2.0, 1.0, 0.045)
    glass(body, size=2.06, flat=True)


def go():
    """The main button: thick honey glass with a lamp behind its middle. The light thins out toward the rim."""
    body = capsule("go", 4.0, 1.9, 0.95, 0.06, 0.50)
    material, n, node = skin("honey", Roughness=0.16, IOR=1.42, Transmission_Weight=1.0, Coat_Weight=1.0, Coat_Roughness=0.03)
    node.inputs["Base Color"].default_value = (1.0, 0.84, 0.46, 1)
    dress(body, material)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0.75, -0.05), rotation=(math.pi / 2, 0, 0))
    lamp = bpy.context.object
    lamp.scale = (5.2, 3.2, 1)
    material, n, node = skin("lamp", Roughness=1.0)
    place = n.add("ShaderNodeNewGeometry").outputs["Position"]
    split = n.add("ShaderNodeSeparateXYZ", place)
    # How far from the middle line of the capsule, on every side the same.
    along = n.math("MAXIMUM", n.math("SUBTRACT", n.math("ABSOLUTE", split.outputs[0]), 0.95), 0.0)
    away = n.vector("LENGTH", n.add("ShaderNodeCombineXYZ", along, 0.0, split.outputs[2]))
    net = n.net(n.vector("MULTIPLY", place, (0.5, 1.0, 1.0)), 1.6, 0.5, 5.0)
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    n.put(node.inputs["Emission Color"], n.ramp(n.math("SUBTRACT", away, n.math("MULTIPLY", net, 0.10)), (0.0, (1.0, 0.88, 0.50)), (0.32, (0.98, 0.66, 0.17)), (0.62, (0.58, 0.26, 0.025)), (0.9, (0.16, 0.05, 0.005))))
    node.inputs["Emission Strength"].default_value = 1.75
    lamp.visible_camera = False
    dress(lamp, material)
    rim = ring("rim", 4.02, 1.92, 0.96, 0.045)
    rim.location.y = -0.20
    material, n, node = skin("rim", Roughness=1.0)
    height = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeNewGeometry").outputs["Position"]).outputs[2]
    n.put(node.inputs["Emission Color"], n.ramp(n.math("MULTIPLY_ADD", height, 0.5, 0.5), (0.0, (1.2, 0.80, 0.30)), (0.5, (1.1, 0.68, 0.18)), (1.0, (1.8, 1.65, 1.2))))
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    node.inputs["Emission Strength"].default_value = 1.0
    dress(rim, material)
    # The lamp must be the light here, not the sky.
    bpy.context.scene.world.node_tree.nodes["Background"].inputs[1].default_value = 0.22
    waves(scale=0.8, strength=0.0, rest=0.25)
    view(size=2.0, wide=4.1 / 2.0, flat=True)


def pane():
    """The rim of a large glass surface, to be stretched over any size."""
    edge(3.9, 3.9, 0.62, 0.030)
    glass(capsule("pane", 3.9, 3.9, 0.62, 0.02, 0.16), size=3.94, flat=True)


def ledge():
    """The shelf in the cave: worn stone, wet on top, with gold that fell between the goods."""
    material, n, node = skin("stone", Roughness=0.42, Coat_Weight=0.6, Coat_Roughness=0.24)
    spot = n.add("ShaderNodeNewGeometry")
    large = n.add("ShaderNodeTexNoise", spot.outputs["Position"], None, 1.1, 8).outputs[0]
    fine = n.add("ShaderNodeTexNoise", spot.outputs["Position"], None, 6.0, 8).outputs[0]
    layers = n.add("ShaderNodeTexWave", n.vector("ADD", spot.outputs["Position"], n.vector("MULTIPLY", n.add("ShaderNodeTexNoise", spot.outputs["Position"], None, 0.8, 3).outputs[1], (0.8,) * 3)), 2.2, 2.0, 3.0, bands_direction="Z").outputs[1]
    base = n.ramp(n.math("ADD", n.math("MULTIPLY", large, 0.8), n.math("MULTIPLY", layers, 0.25)), (0.25, (0.012, 0.016, 0.028)), (0.5, (0.060, 0.045, 0.042)), (0.8, (0.20, 0.13, 0.085)))
    base = n.mix(1.0, base, n.ramp(spot.outputs["Pointiness"], (0.44, (0.25, 0.30, 0.36)), (0.5, (1, 1, 1)), (0.56, (1.5, 1.4, 1.2))), "MULTIPLY")
    n.put(node.inputs["Base Color"], base)
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.7, 0.07, None, n.math("ADD", fine, n.math("MULTIPLY", layers, 0.35))))
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0.2, -0.52))
    slab = bpy.context.object
    slab.scale = (9.5, 1.9, 0.62)
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=True)
    soft = slab.modifiers.new("soft", "BEVEL")
    soft.width, soft.segments = 0.24, 5
    grid = slab.modifiers.new("grid", "REMESH")
    grid.mode, grid.voxel_size = "VOXEL", 0.03
    for name, kind, scale, strength in (("big", "CLOUDS", 1.3, 0.34), ("mid", "CLOUDS", 0.35, 0.14), ("fine", "VORONOI", 0.16, 0.05)):
        texture = bpy.data.textures.new(name, kind)
        texture.noise_scale = scale
        modifier = slab.modifiers.new(name, "DISPLACE")
        modifier.texture, modifier.strength, modifier.texture_coords = texture, strength, "GLOBAL"
    even = slab.modifiers.new("even", "SMOOTH")
    even.iterations, even.factor = 6, 0.5
    slab.data.shade_smooth()
    dress(slab, material)
    bpy.context.view_layer.update()
    solid = slab.evaluated_get(bpy.context.evaluated_depsgraph_get())
    metal, random = gold(), np.random.default_rng(12)
    disc = lathe("disc", [(0, -.022), (.10, -.022), (.125, -.03), (.145, -.02), (.145, .02), (.125, .03), (.10, .022), (0, .022)], 40)
    dress(disc, metal)
    for i in range(46):
        # Three small heaps, toward the front edge.
        x = (-3.9, -0.2, 3.6)[i % 3] + random.normal() * 0.34
        hit, point, normal, _ = solid.ray_cast((x, random.uniform(-0.62, 0.1), 3), (0, 0, -1))
        if not hit:
            continue
        one = bpy.data.objects.new("coin", disc.data)
        one.location = point + normal * (0.02 + 0.035 * random.random())
        one.rotation_euler = (math.pi / 2 + random.normal() * 0.28, random.normal() * 0.28, random.uniform(0, 6))
        bpy.context.collection.objects.link(one)
    disc.location.y = 9
    waves(scale=0.7, strength=1.8, rest=0.55)
    view(size=1.72, wide=6.0, height=0.30, aim=(0, 0, -0.32), lens=120)


def rounded(points, corner=0.26, steps=8):
    """The same outline with round corners. corner: the share of each side that the curve takes."""
    line = []
    for i, (x, y) in enumerate(points):
        (ax, ay), (bx, by) = points[i - 1], points[(i + 1) % len(points)]
        ax, ay, bx, by = x + (ax - x) * corner, y + (ay - y) * corner, x + (bx - x) * corner, y + (by - y) * corner
        for t in (k / steps for k in range(steps + 1)):
            line.append(((1 - t) ** 2 * ax + 2 * t * (1 - t) * x + t * t * bx, (1 - t) ** 2 * ay + 2 * t * (1 - t) * y + t * t * by))
    return line


def symbol(which):
    """The four signs of the puzzles, as pieces of lit sea glass. Outline and color always belong together."""
    around = lambda n, far, turn=0.0: [(far * math.sin(turn + i * 2 * math.pi / n), far * math.cos(turn + i * 2 * math.pi / n)) for i in range(n)]
    line, color = {
        "circle": (around(64, 0.92), (0.02, 0.50, 0.62)),
        "triangle": (rounded([(x, y - 0.20) for x, y in around(3, 1.24)], 0.24), (0.95, 0.44, 0.02)),
        "square": (rounded(around(4, 1.20, math.pi / 4), 0.22), (0.86, 0.07, 0.06)),
        "star": (smooth_line(star_line(5, 1.05, 0.56), 5), (0.50, 0.24, 0.95)),
    }[which]
    body = pillow("symbol", line, puff=0.8, depth=0.05, smooth=18)
    material, n, node = skin("symbol", Roughness=0.16, IOR=1.45, Coat_Weight=1.0, Coat_Roughness=0.03, Emission_Strength=0.2)
    node.inputs["Base Color"].default_value = node.inputs["Emission Color"].default_value = (*color, 1)
    dress(body, material)
    waves(scale=0.8, strength=1.5, rest=0.9, phase=0.6)
    view(size=2.16, turn=-0.12, height=0.12)


MAKE = {"ledge": ledge, "coin": coin, "heart": heart, "heart-empty": lambda: heart(True), "star": star, "star-empty": lambda: star(True), "bubble": bubble, "breath": breath, "goal-arrive": goal_arrive, "goal-chain": goal_chain, "goal-clam": goal_clam, "goal-chests": goal_chests, "goal-boss": goal_boss, "goal-clever": goal_clever,
        **{f"flippers-{i}": lambda i=i: flippers(i) for i in (1, 2, 3)}, **{f"bubbles-{i}": lambda i=i: power(i) for i in (1, 2, 3)},
        **{f"air-{kind}": lambda kind=kind: air(kind) for kind in ("clear", "rainbow", "gold", "star", "heart")}, "pebble": pebble, "go": go, "pane": pane,
        **{f"symbol-{which}": lambda which=which: symbol(which) for which in ("circle", "triangle", "square", "star")}}

for name in () if __name__ != "__main__" else (sys.argv[2].split(",") if len(sys.argv) > 2 and sys.argv[2] != "all" else MAKE):
    stage(SAMPLES, sand=0.85 if name in ("coin", "star", "goal-chests", "goal-boss", "goal-clever", "ledge") else 0.0)
    MAKE[name]()
    shoot(os.path.join(OUT, name + ".png"), SIZE)
