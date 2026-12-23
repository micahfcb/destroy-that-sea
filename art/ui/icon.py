"""The app icon: Big Puff, caught in a bubble under the sunny surface.

It needs the picture boss-puffer.webp in the output folder: open /dev/art.html?only=boss-puffer&size=1024 with the
dev server and save it there.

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
import numpy as np
from things import ball, dress, film, skin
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


def cut_out(path):
    """The colors run on past the edge. Otherwise a light line stands around the fish."""
    image = bpy.data.images.load(path)
    image.alpha_mode = "CHANNEL_PACKED"
    w, h = image.size
    a = np.empty(w * h * 4, np.float32)
    image.pixels.foreach_get(a)
    a = a.reshape(h, w, 4)
    known, color = (a[..., 3] > 0.97).astype(np.float32), a[..., :3].copy()
    for _ in range(8):
        near = sum(np.roll(known, step, axis) for step, axis in ((1, 0), (-1, 0), (1, 1), (-1, 1)))
        spread = sum(np.roll(color * known[..., None], step, axis) for step, axis in ((1, 0), (-1, 0), (1, 1), (-1, 1)))
        new = (known == 0) & (near > 0)
        color[new] = (spread / np.maximum(near, 1)[..., None])[new]
        known = np.maximum(known, new)
    a[..., :3] = color ** 0.86
    image.pixels.foreach_set(a.ravel())
    return image


def puffer():
    """The boss as the game draws it. The picture comes from its own model, so both always look the same."""
    bpy.ops.mesh.primitive_plane_add(size=1.46, location=(0, 0, 0.01), rotation=(math.pi / 2, 0, 0))
    card = bpy.context.object
    material, n, node = skin("puffer", Roughness=1.0)
    picture = n.add("ShaderNodeTexImage")
    picture.image = cut_out(os.path.join(OUT, "boss-puffer.webp"))
    node.inputs["Base Color"].default_value = (0, 0, 0, 1)
    node.inputs["Specular IOR Level"].default_value = 0
    n.put(node.inputs["Emission Color"], picture.outputs["Color"])
    n.put(node.inputs["Alpha"], picture.outputs["Alpha"])
    node.inputs["Emission Strength"].default_value = 1.0
    dress(card, material)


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
