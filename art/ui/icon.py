"""The app icon: a grumpy puffer fish, caught in a bubble under the sunny surface.

python art/ui/icon.py <output folder> [size in px] [samples]
Writes icon.png.
"""
import math
import os
import sys

OUT = sys.argv[1]
SIZE = int(sys.argv[2]) if len(sys.argv) > 2 else 1024
SAMPLES = int(sys.argv[3]) if len(sys.argv) > 3 else 128
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
import bpy
from mathutils import Vector
from things import ball, dress, film, pillow, skin, smooth_line
from ui_light import shoot, stage, view, waves


def water():
    """Deep blue below, sun from the upper left, soft beams."""
    bpy.ops.mesh.primitive_plane_add(size=9, location=(0, 3.0, 0), rotation=(math.pi / 2, 0, 0))
    wall = bpy.context.object
    material, n, node = skin("water", Roughness=1.0)
    split = n.add("ShaderNodeSeparateXYZ", n.add("ShaderNodeNewGeometry").outputs["Position"])
    x, z = split.outputs[0], split.outputs[2]
    high = n.math("ADD", n.math("MULTIPLY", z, 0.36), n.math("MULTIPLY_ADD", x, -0.16, 0.5))
    base = n.ramp(high, (0.0, (0.0, 0.022, 0.10)), (0.38, (0.0, 0.10, 0.27)), (0.72, (0.006, 0.42, 0.52)), (1.0, (0.35, 0.95, 0.82)))
    # Beams fan out from the sun outside the picture.
    angle = n.math("ARCTAN2", n.math("ADD", x, 2.4), n.math("SUBTRACT", 4.6, z))
    beam = n.add("ShaderNodeTexNoise", n.add("ShaderNodeCombineXYZ", n.math("MULTIPLY", angle, 7.0), 0.0, 0.0), None, 1.0, 2).outputs[0]
    beam = n.math("MULTIPLY", n.ramp(beam, (0.48, (0, 0, 0)), (0.72, (1, 1, 1))), n.ramp(high, (0.25, (0, 0, 0)), (1.0, (0.65,) * 3)))
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    node.inputs["Specular IOR Level"].default_value = 0
    n.put(node.inputs["Emission Color"], n.mix(beam, base, (0.75, 1.0, 0.86), "ADD"))
    node.inputs["Emission Strength"].default_value = 1.0
    dress(wall, material)
    wall.visible_glossy = wall.visible_diffuse = False


def stroke(points, thick, y, material):
    curve = bpy.data.curves.new("stroke", "CURVE")
    curve.dimensions, curve.bevel_depth, curve.bevel_resolution, curve.use_fill_caps = "3D", thick, 6, True
    spline = curve.splines.new("NURBS")
    spline.points.add(len(points) - 1)
    for point, (x, z) in zip(spline.points, points):
        point.co = (x, y, z, 1)
    spline.use_endpoint_u, spline.order_u = True, 3
    curve.materials.append(material)
    bpy.context.collection.objects.link(bpy.data.objects.new("stroke", curve))


def puffer():
    R = 0.50
    body = ball(R, (0, 0, 0), fine=128)
    hide, n, node = skin("hide", Roughness=0.30, Coat_Weight=0.9, Coat_Roughness=0.10, Subsurface_Weight=0.35, Subsurface_Radius=(0.20, 0.09, 0.04))
    place = n.add("ShaderNodeNewGeometry").outputs["Position"]
    high = n.math("MULTIPLY_ADD", n.add("ShaderNodeSeparateXYZ", place).outputs[2], 1.0, 0.5)
    back = n.ramp(high, (0.20, (1.0, 0.84, 0.58)), (0.36, (1.0, 0.46, 0.03)), (0.72, (1.0, 0.20, 0.008)), (1.0, (0.62, 0.05, 0.02)))
    spots = n.ramp(n.add("ShaderNodeTexNoise", place, None, 7.0, 1).outputs[0], (0.60, (0, 0, 0)), (0.66, (1, 1, 1)))
    n.put(node.inputs["Base Color"], n.mix(n.math("MULTIPLY", spots, n.ramp(high, (0.62, (0, 0, 0)), (0.80, (0.8,) * 3))), back, (0.42, 0.02, 0.02)))
    dress(body, hide)
    tip = skin("tip", Base_Color=(1.0, 0.62, 0.10), Roughness=0.25, Coat_Weight=1.0)[0]
    count = 95
    for i in range(count):
        # Spikes stand evenly all around and leave the face free.
        z = 1 - 2 * (i + 0.5) / count
        turn = i * math.pi * (3 - math.sqrt(5))
        way = Vector((math.cos(turn) * math.sqrt(1 - z * z), math.sin(turn) * math.sqrt(1 - z * z), z))
        if way.y < -0.52 and way.z < 0.62:
            continue
        bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=0.055, radius2=0.004, depth=0.17, location=way * (R + 0.06))
        spike = bpy.context.object
        spike.rotation_mode, spike.rotation_quaternion = "QUATERNION", way.to_track_quat("Z", "Y")
        spike.data.shade_smooth()
        dress(spike, tip)
    fin = skin("fin", Base_Color=(1.0, 0.055, 0.12), Roughness=0.3, Coat_Weight=0.8, Subsurface_Weight=0.4)[0]
    for side in (-1, 1):
        one = pillow("fin", smooth_line([(0, -.06), (.10, -.17), (.27, -.15), (.24, .0), (.29, .15), (.12, .17), (0, .07)]), puff=0.35, depth=0.02, smooth=6)
        one.location, one.rotation_euler = (side * 0.45, -0.14, -0.05), (0, 0 if side > 0 else math.pi, side * -0.35)
        dress(one, fin)
    white = skin("white", Base_Color=(1, 1, 1), Roughness=0.08, Coat_Weight=1.0)[0]
    sea = skin("iris", Base_Color=(0.0, 0.42, 0.50), Roughness=0.1, Coat_Weight=1.0)[0]
    dark = skin("dark", Base_Color=(0.02, 0.008, 0.015), Roughness=0.12, Coat_Weight=1.0)[0]
    for side in (-1, 1):
        eye = Vector((side * 0.175, -0.40, 0.10))
        ball(0.150, eye, white, fine=64)
        look = Vector((-side * 0.16, -1.0, -0.06)).normalized()
        ball(0.098, eye + look * 0.075, sea, fine=64)
        ball(0.066, eye + look * 0.114, dark, fine=48)
        ball(0.021, eye + look * 0.165 + Vector((-0.030, -0.01, 0.036)), white, fine=24)
        # The brow comes down to the middle: it did not plan this.
        stroke([(side * 0.045, 0.165), (side * 0.17, 0.235), (side * 0.335, 0.285)], 0.036, -0.555, dark)
    lip = skin("lip", Base_Color=(1.0, 0.10, 0.16), Roughness=0.2, Coat_Weight=1.0, Subsurface_Weight=0.3)[0]
    bpy.ops.mesh.primitive_torus_add(major_radius=0.066, minor_radius=0.034, major_segments=48, minor_segments=20, location=(0, -0.50, -0.135), rotation=(math.pi / 2 - 0.2, 0, 0))
    bpy.context.object.scale.x = 1.25
    bpy.context.object.data.shade_smooth()
    dress(bpy.context.object, lip)
    ball(0.06, (0, -0.47, -0.135), dark, fine=32)


stage(SAMPLES)
water()
puffer()
ball(0.82, (0, 0, 0), film(None, 1.05, clear=True, body=0.06), fine=160)
air = film(None, 1.3, clear=True)
for x, z, r in ((0.76, 0.72, 0.12), (0.90, 0.50, 0.055), (-0.80, -0.72, 0.10), (-0.62, -0.88, 0.05)):
    ball(r, (x, -0.2, z), air)
waves(scale=0.9, strength=1.0, rest=0.9)
view(size=1.94)
shoot(os.path.join(OUT, "icon.png"), SIZE)
