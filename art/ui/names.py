"""The names of the cities, each made of what its place is made of.

python art/ui/names.py <output folder> [city,city] [height in px] [samples]
"""
import math
import os
import sys
import bpy
import numpy as np

sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib"))
from lettering import bubbles, build, grow, line, sea, stone
from ui_light import Nodes, shoot, stage, view, waves

OUT = sys.argv[1]
HEIGHT = int(sys.argv[3]) if len(sys.argv) > 3 else 480
SAMPLES = int(sys.argv[4]) if len(sys.argv) > 4 else 64
TALL, DEEP = 1.96, 0.42


def surface(name, **inputs):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    node = material.node_tree.nodes["Principled BSDF"]
    for key, value in inputs.items():
        node.inputs[key.replace("_", " ")].default_value = value
    n = Nodes(material.node_tree)
    return material, n, node, n.add("ShaderNodeTexCoord").outputs["Object"]


def fleck(n, place, scale, detail=4):
    return n.add("ShaderNodeTexNoise", place, None, scale, detail).outputs[0]


def upward(n):
    return n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeNewGeometry").outputs["Normal"]).outputs[2]


def ice():
    """Old blue ice with cracks inside and snow on every ledge."""
    material, n, node, place = surface("ice", Coat_Weight=1.0, Coat_Roughness=0.03, Subsurface_Weight=0.6, Subsurface_Radius=(0.05, 0.16, 0.24), Transmission_Weight=0.25, IOR=1.31)
    bent = n.vector("ADD", place, n.vector("MULTIPLY", n.add("ShaderNodeTexNoise", place, None, 2.2, 3).outputs[1], (0.5,) * 3))
    cracks = n.math("SUBTRACT", 1.0, n.math("DIVIDE", n.add("ShaderNodeTexVoronoi", bent, None, 2.6, feature="DISTANCE_TO_EDGE").outputs["Distance"], 0.055, clamp=True))
    cloud = fleck(n, place, 2.0)
    high = n.add("ShaderNodeSeparateXYZ", place).outputs[2]
    base = n.ramp(n.math("ADD", n.math("MULTIPLY_ADD", high, 0.42, 0.40), n.math("MULTIPLY", n.math("SUBTRACT", cloud, 0.5), 0.6)), (0.0, (0.004, 0.10, 0.30)), (0.45, (0.05, 0.40, 0.66)), (0.9, (0.48, 0.86, 0.95)))
    base = n.mix(n.math("MULTIPLY", cracks, 0.8), base, (0.85, 1.0, 1.0))
    snow = n.ramp(n.math("ADD", upward(n), n.math("MULTIPLY", n.math("SUBTRACT", fleck(n, place, 6.0), 0.5), 0.9)), (0.52, (0, 0, 0)), (0.66, (1, 1, 1)))
    n.put(node.inputs["Base Color"], n.mix(snow, base, (0.95, 0.98, 1.0)))
    n.put(node.inputs["Emission Color"], n.mix(snow, base, (0, 0, 0)))
    node.inputs["Emission Strength"].default_value = 0.35
    n.put(node.inputs["Roughness"], n.ramp(snow, (0.0, (0.06,) * 3), (1.0, (0.7,) * 3)))
    relief = n.math("ADD", n.math("MULTIPLY", snow, 1.6), n.math("ADD", n.math("MULTIPLY", cracks, -0.35), n.math("MULTIPLY", fleck(n, place, 9.0), 0.35)))
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.6, 0.06, None, relief))
    return material


def wood():
    """Dark ship planks with worn golden edges."""
    material, n, node, place = surface("wood", Coat_Weight=0.55, Coat_Roughness=0.16)
    grain = n.add("ShaderNodeTexNoise", n.vector("MULTIPLY", place, (1.4, 4.0, 15.0)), None, 1.5, 7, None, None, 0.8).outputs[0]
    split = n.add("ShaderNodeSeparateXYZ", place).outputs[2]
    planks = n.math("PINGPONG", n.math("ADD", split, 0.03), 0.17)
    gap = n.math("SUBTRACT", 1.0, n.math("DIVIDE", planks, 0.020, clamp=True))
    base = n.ramp(grain, (0.28, (0.045, 0.014, 0.006)), (0.50, (0.26, 0.10, 0.032)), (0.70, (0.56, 0.27, 0.09)))
    base = n.mix(gap, base, (0.006, 0.003, 0.002))
    edge = n.ramp(n.add("ShaderNodeNewGeometry").outputs["Pointiness"], (0.515, (0, 0, 0)), (0.56, (1, 1, 1)))
    n.put(node.inputs["Base Color"], n.mix(edge, base, (1.0, 0.66, 0.16)))
    n.put(node.inputs["Metallic"], edge)
    n.put(node.inputs["Roughness"], n.ramp(edge, (0.0, (0.42,) * 3), (1.0, (0.22,) * 3)))
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.7, 0.05, None, n.math("SUBTRACT", n.math("MULTIPLY", grain, 0.6), gap)))
    return material


def lava():
    """Black rock with fire in its cracks."""
    material, n, node, place = surface("lava", Coat_Weight=0.4, Coat_Roughness=0.2)
    bent = n.vector("ADD", place, n.vector("MULTIPLY", n.add("ShaderNodeTexNoise", place, None, 2.4, 4).outputs[1], (0.42,) * 3))
    far = n.add("ShaderNodeTexVoronoi", bent, None, 2.5, feature="DISTANCE_TO_EDGE").outputs["Distance"]
    high = n.add("ShaderNodeSeparateXYZ", place).outputs[2]
    hot = n.math("SUBTRACT", 1.0, n.math("DIVIDE", far, n.math("MULTIPLY_ADD", high, -0.060, 0.075), clamp=True))
    n.put(node.inputs["Base Color"], n.ramp(fleck(n, place, 6.0, 8), (0.3, (0.012, 0.010, 0.014)), (0.7, (0.13, 0.095, 0.095))))
    n.put(node.inputs["Emission Color"], n.ramp(hot, (0.0, (0.05, 0.002, 0.0)), (0.35, (0.9, 0.025, 0.0)), (0.7, (1.0, 0.16, 0.0)), (1.0, (1.0, 0.46, 0.03))))
    n.put(node.inputs["Emission Strength"], n.math("MULTIPLY_ADD", hot, 1.9, 0.10))
    n.put(node.inputs["Roughness"], n.ramp(fleck(n, place, 11.0), (0.3, (0.55,) * 3), (0.7, (0.28,) * 3)))
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.85, 0.09, None, n.math("ADD", n.math("MULTIPLY", n.math("MINIMUM", far, 0.14), 5.0), n.math("MULTIPLY", fleck(n, place, 9.0, 8), 0.7))))
    return material


def metal():
    """Brushed plates with a seam of cold light."""
    material, n, node, place = surface("metal", Metallic=1.0)
    brushed = n.add("ShaderNodeTexNoise", n.vector("MULTIPLY", place, (1.0, 12.0, 40.0)), None, 2.0, 5).outputs[0]
    split = n.add("ShaderNodeSeparateXYZ", place)
    n.put(node.inputs["Base Color"], n.mix(n.ramp(fleck(n, place, 3.0, 7), (0.52, (0, 0, 0)), (0.66, (0.75,) * 3)), (0.55, 0.66, 0.74), (0.72, 0.32, 0.12)))
    node.inputs["Metallic"].default_value = 0.75
    n.put(node.inputs["Roughness"], n.math("MULTIPLY_ADD", brushed, 0.30, 0.12))
    seam = n.math("SUBTRACT", 1.0, n.math("DIVIDE", n.math("ABSOLUTE", n.math("ADD", split.outputs[2], 0.02)), 0.030, clamp=True))
    groove = n.math("SUBTRACT", 1.0, n.math("DIVIDE", n.math("PINGPONG", n.math("ADD", split.outputs[2], 0.5), 0.27), 0.012, clamp=True))
    n.put(node.inputs["Emission Color"], n.mix(n.math("POWER", seam, 0.5), (0, 0, 0), (0.10, 0.95, 1.0)))
    n.put(node.inputs["Emission Strength"], n.math("MULTIPLY", seam, 5.0))
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.6, 0.05, None, n.math("SUBTRACT", n.math("MULTIPLY", brushed, 0.10), n.math("ADD", seam, groove))))
    return material


def candy():
    """Pulled sugar: pink and cream in one twist, wet with syrup."""
    material, n, node, place = surface("candy", Roughness=0.16, Coat_Weight=1.0, Coat_Roughness=0.03, Subsurface_Weight=0.5, Subsurface_Radius=(0.16, 0.05, 0.06))
    split = n.add("ShaderNodeSeparateXYZ", place)
    slant = n.math("ADD", n.math("ADD", split.outputs[0], split.outputs[2]), n.math("MULTIPLY", n.math("SUBTRACT", fleck(n, place, 1.2, 2), 0.5), 0.35))
    band = n.math("PINGPONG", slant, 0.15)
    pink = n.ramp(n.math("MULTIPLY_ADD", split.outputs[2], 0.6, 0.5), (0.0, (0.60, 0.004, 0.14)), (0.6, (0.95, 0.045, 0.25)), (1.0, (1.0, 0.20, 0.40)))
    n.put(node.inputs["Base Color"], n.mix(n.ramp(band, (0.070, (0, 0, 0)), (0.085, (1, 1, 1))), pink, (1.0, 0.86, 0.78)))
    n.put(node.inputs["Normal"], n.add("ShaderNodeBump", 0.25, 0.05, None, fleck(n, place, 2.4, 2)))
    return material


def gold():
    material, n, node, place = surface("gold", Metallic=1.0, Roughness=0.2)
    n.put(node.inputs["Base Color"], n.ramp(n.add("ShaderNodeNewGeometry").outputs["Pointiness"], (0.42, (0.55, 0.20, 0.01)), (0.5, (1.0, 0.52, 0.08)), (0.57, (1.0, 0.78, 0.32))))
    node.inputs["Emission Color"].default_value, node.inputs["Emission Strength"].default_value = (1.0, 0.42, 0.03, 1), 0.22
    return material


def dream():
    """The sea when it has gone mad: every color of a soap film."""
    material = sea()
    n, node = Nodes(material.node_tree), material.node_tree.nodes["Principled BSDF"]
    place = n.add("ShaderNodeTexCoord").outputs["Object"]
    drift = n.add("ShaderNodeTexNoise", n.vector("MULTIPLY", place, (0.5, 0.5, 1.0)), None, 1.4, 2, None, None, 1.2).outputs[0]
    color = n.ramp(n.math("MULTIPLY_ADD", n.add("ShaderNodeSeparateXYZ", place).outputs[2], 0.10, drift), (0.30, (0.01, 0.04, 0.50)), (0.42, (0.0, 0.34, 0.46)), (0.50, (0.02, 0.50, 0.14)), (0.58, (0.95, 0.30, 0.01)), (0.66, (0.80, 0.01, 0.13)), (0.78, (0.20, 0.01, 0.60)))
    net = n.math("MULTIPLY", n.net(place, 2.3, 0.24, 2.0), 0.4)
    for socket in ("Base Color", "Emission Color"):
        n.put(node.inputs[socket], n.mix(net, color, (1.0, 1.0, 0.92)))
    node.inputs["Emission Strength"].default_value = 0.16
    node.inputs["Transmission Weight"].default_value = 0.0
    return material


def pins(thing, materials, count, size, seed=3, flat=0.5):
    """Nail heads, rivets or sugar pearls, spread evenly over the front faces."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=12)
    ball = bpy.context.object
    ball.data.shade_smooth()
    kinds = []
    for material in materials:
        kinds.append(ball.data.copy())
        kinds[-1].materials.append(material)
    bpy.data.objects.remove(ball)
    random, placed, mesh = np.random.default_rng(seed), [], thing.data
    for i in random.permutation(len(mesh.polygons))[:40000]:
        face = mesh.polygons[i]
        if face.normal.y > -0.90 or any((face.center - p).length < 0.23 for p in placed):
            continue
        placed.append(face.center.copy())
        one = bpy.data.objects.new("pin", kinds[len(placed) % len(kinds)])
        one.location = face.center
        one.rotation_mode, one.rotation_quaternion = "QUATERNION", face.normal.to_track_quat("Z", "Y")
        one.scale = (size, size, size * flat)
        bpy.context.scene.collection.objects.link(one)
        if len(placed) >= count:
            break


def icicles(thing):
    """They hang from the lower edges."""
    random, placed, mesh = np.random.default_rng(4), [], thing.data
    glass = surface("icicle", Base_Color=(0.45, 0.85, 1.0, 1), Roughness=0.03, Coat_Weight=1.0, Subsurface_Weight=0.4, Transmission_Weight=0.4, IOR=1.31)[0]
    for i in random.permutation(len(mesh.polygons))[:60000]:
        face = mesh.polygons[i]
        if face.normal.z > -0.93 or face.center.y > 0.02 or random.random() > 0.10 or any((face.center - p).length < 0.085 for p in placed):
            continue
        placed.append(face.center.copy())
        long, thick = 0.07 + 0.17 * random.random() ** 2, random.uniform(0.018, 0.034)
        bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=thick, radius2=0.002, depth=long, location=face.center + face.normal * (long / 2 - 0.012), rotation=(math.pi, 0, 0))
        bpy.context.object.data.shade_smooth()
        bpy.context.object.data.materials.append(glass)
        if len(placed) > 60:
            break


def plain(color, rough=0.25, metallic=0.0):
    return surface("plain", Base_Color=(*color, 1), Roughness=rough, Metallic=metallic, Coat_Weight=1.0 - metallic)[0]


# The material of a word, and what sits on it.
MATERIAL = {
    "stone": (stone, lambda t: grow(t, bare=lambda p: p.y < -0.20, most=300)), "ice": (ice, icicles), "lava": (lava, None), "gold": (gold, None), "dream": (dream, bubbles),
    "wood": (wood, lambda t: pins(t, [gold()], 60, 0.030)), "metal": (metal, lambda t: pins(t, [plain((0.75, 0.85, 0.9), 0.2, 1.0)], 70, 0.027)),
    "candy": (candy, lambda t: pins(t, [plain(c) for c in ((1, 1, 1), (0.1, 0.75, 0.9), (1.0, 0.62, 0.05))], 60, 0.026, flat=0.8)),
}
# Words with their material, and how wide the whole name is.
NAMES = {
    "beach": ([("BEACH", "stone"), ("CITY", "stone")], 7.6), "ice": ([("ICE", "ice"), ("CITY", "ice")], 5.8), "pirate": ([("PIRATE", "wood"), ("CITY", "wood")], 8.0),
    "volcano": ([("FIRE", "lava"), ("CITY", "lava")], 6.4), "robot": ([("ROBOT", "metal"), ("CITY", "metal")], 7.6), "candy": ([("CANDY", "candy"), ("CITY", "candy")], 7.6),
    "fireice": ([("FIRE", "lava"), ("AND", "gold"), ("ICE", "ice")], 7.6), "candypirate": ([("CANDY", "candy"), ("PIRATES", "wood")], 9.4),
    "robovolcano": ([("ROBOT", "metal"), ("FIRE", "lava")], 7.6), "crazy": ([("CRAZY", "dream"), ("SEA", "dream")], 7.0),
}


def name(city):
    words, wide = NAMES[city]
    stage(SAMPLES, film="AgX", look="AgX - High Contrast")
    share = lambda word: (0.62 if word == "AND" else 1.0) * (len(word) - 0.35 * word.count("I"))
    gap, x = 0.36, -wide / 2 + 0.20
    unit = (wide - 0.40 - gap * (len(words) - 1)) / sum(share(word) for word, _ in words)
    for word, kind in words:
        size, right = 0.62 if word == "AND" else 1.0, x + unit * share(word)
        at = lambda t: x + (right - x) * t
        # The name bends like an old sign, and its letters grow a little toward both ends.
        foot = lambda t: -0.68 + 0.16 * math.cos(math.pi * at(t) / wide) + (0.26 if size < 1 else 0)
        placed = list(line(word, x, right, foot, lambda t: size * (1.74 + 0.20 * abs(2 * at(t) / wide))))
        make, dress = MATERIAL[kind]
        thing = build(word, placed, DEEP, 0.85, wide, TALL)
        thing.data.materials.append(make())
        if dress:
            dress(thing)
        x = right + gap
    waves(scale=1.5, strength=2.2, rest=0.55)
    view(size=TALL, height=-0.12, wide=wide / TALL, lens=170)
    shoot(os.path.join(OUT, f"name-{city}.png"), HEIGHT)


os.makedirs(OUT, exist_ok=True)
for city in (sys.argv[2].split(",") if len(sys.argv) > 2 and sys.argv[2] != "all" else NAMES):
    name(city)
