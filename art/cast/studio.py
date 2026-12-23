"""A small photo studio: puts dense meshes in front of soft water light and takes pictures with Cycles."""
import math, os
import numpy as np
import bpy

def lin(c):
    """A color such as 0xff8800 as light values."""
    v = np.array([(c >> 16 & 255), (c >> 8 & 255), c & 255], np.float32) / 255
    return np.where(v <= 0.04045, v / 12.92, ((v + 0.055) / 1.055) ** 2.4).astype(np.float32)

def start(samples=48):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = "CYCLES"
    p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "METAL"; p.get_devices()
    for d in p.devices: d.use = True
    s.cycles.device = "GPU"; s.cycles.samples = samples; s.cycles.use_denoising = True; s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast"
    return s

def to_blender(p): return np.stack([p[:, 0], -p[:, 2], p[:, 1]], -1)

def solid(name, pos, faces, color=None, rough=None, soft=None, glow=None, coat=0.0, clay=False):
    """A mesh with a color for each place. `soft` is how far light goes into it (skin, fins)."""
    me = bpy.data.meshes.new(name); faces = np.asarray(faces)
    me.vertices.add(len(pos)); me.vertices.foreach_set("co", to_blender(pos).ravel())
    k = faces.shape[1]; me.loops.add(faces.size); me.loops.foreach_set("vertex_index", faces.ravel().astype(np.int32))
    me.polygons.add(len(faces)); me.polygons.foreach_set("loop_start", np.arange(0, faces.size, k, dtype=np.int32))
    me.update(calc_edges=True); me.polygons.foreach_set("use_smooth", np.ones(len(faces), bool))
    mat = bpy.data.materials.new(name); mat.use_nodes = True; nt = mat.node_tree; b = nt.nodes["Principled BSDF"]
    def attr(key, data, kind):
        a = me.attributes.new(key, kind, "POINT"); a.data.foreach_set("color" if kind == "FLOAT_COLOR" else "value", data.ravel().astype(np.float32))
        n = nt.nodes.new("ShaderNodeAttribute"); n.attribute_name = key; return n
    if clay or color is None:
        b.inputs["Base Color"].default_value = (.42, .40, .39, 1); b.inputs["Roughness"].default_value = .55
    else:
        n = attr("tone", np.concatenate([color, np.ones((len(pos), 1))], 1), "FLOAT_COLOR"); nt.links.new(n.outputs["Color"], b.inputs["Base Color"])
        if rough is not None: nt.links.new(attr("rough", rough, "FLOAT").outputs["Fac"], b.inputs["Roughness"])
        if soft is not None:
            nt.links.new(attr("soft", soft, "FLOAT").outputs["Fac"], b.inputs["Subsurface Weight"]); b.inputs["Subsurface Radius"].default_value = (1, .35, .2); b.inputs["Subsurface Scale"].default_value = .012
        if glow is not None:
            nt.links.new(n.outputs["Color"], b.inputs["Emission Color"]); nt.links.new(attr("glow", glow, "FLOAT").outputs["Fac"], b.inputs["Emission Strength"])
        b.inputs["Coat Weight"].default_value = coat; b.inputs["Coat Roughness"].default_value = .12
    me.materials.append(mat); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o); return o

def lights(size=1.0, clear=False):
    """Sun through water from above and in front, blue from all sides, a cold edge from behind."""
    s = bpy.context.scene
    def area(at, aim, power, wide, color):
        l = bpy.data.lights.new("l", "AREA"); l.energy = power * size * size; l.size = wide * size; l.color = color; o = bpy.data.objects.new("l", l); s.collection.objects.link(o)
        from mathutils import Vector
        o.location = Vector(at) * size; o.rotation_euler = (Vector(aim) * size - o.location).to_track_quat("-Z", "Y").to_euler()
    area((-1.6, -2.4, 3.0), (0, 0, .1), 150, 1.2, (1, .90, .74)); area((2.6, -1.6, .6), (0, 0, 0), 36, 2.4, (.45, .80, 1)); area((1.2, 2.8, 1.8), (0, 0, .2), 130, 1.2, (.55, .9, 1)); area((-2.4, 1.8, .4), (0, 0, 0), 40, 1.4, (.5, .75, 1))
    w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = (.05, .16, .26, 1); bg.inputs[1].default_value = .55
    s.render.film_transparent = clear

def shoot(path, turn, up=0.12, aim=(0, 0, 0), wide=1.9, w=700, h=900, lens=70):
    """One picture. turn 0 is the front, 90 its left side seen from +x. `wide` metres fit in the height."""
    from mathutils import Vector
    s = bpy.context.scene; c = bpy.data.cameras.new("c"); c.lens = lens; c.sensor_fit = "VERTICAL"; c.sensor_height = 24
    far = wide / 2 / math.tan(c.angle_y / 2) if False else wide * lens / 24
    a = math.radians(turn); aim = Vector((aim[0], -aim[2], aim[1])); way = Vector((math.sin(a) * math.cos(up), -math.cos(a) * math.cos(up), math.sin(up)))
    o = bpy.data.objects.new("c", c); s.collection.objects.link(o); o.location = aim + way * far; o.rotation_euler = (-way).to_track_quat("-Z", "Y").to_euler()
    s.camera = o; s.render.resolution_x, s.render.resolution_y = w, h; s.render.filepath = path; s.render.image_settings.color_mode = "RGBA" if s.render.film_transparent else "RGB"
    bpy.ops.render.render(write_still=True)
