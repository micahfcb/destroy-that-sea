"""The one light of all interface pictures: a warm sun through a moving sea surface, clear turquoise around, dark blue below.

Use:  scene = stage(); ...build things that look to -Y, about 2 units tall around the origin...; view(size=2.4); shoot("out.png", 512)
Colors in the arguments are linear.
"""
import math
import bpy

SUN = (-0.50, -0.62, 0.72)  # from the object to the sun: left, toward the viewer, up


def stage(samples=64, sand=0.0, film="Khronos PBR Neutral", look="None"):
    """An empty scene with the light in it. Everything is rendered on a transparent background.
    sand 1 puts sunny sand below instead of deep water: metal needs it to look warm.
    film: "Khronos PBR Neutral" keeps small things pure in color, "AgX" suits large scenes with strong light."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    cycles = bpy.context.preferences.addons["cycles"].preferences
    try:
        cycles.compute_device_type = "METAL"
        cycles.get_devices()
        for device in cycles.devices:
            device.use = True
        scene.cycles.device = "GPU"
    except TypeError:
        pass  # no graphics chip: the same picture, slower
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 10
    scene.cycles.transparent_max_bounces = 16
    scene.cycles.caustics_refractive = False
    scene.render.film_transparent = True
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    scene.render.image_settings.color_depth = "16"
    scene.view_settings.view_transform = film
    scene.view_settings.look = look
    _water(sand)
    _sun()
    return scene


class Nodes:
    """Short way to write a node tree."""

    def __init__(self, tree):
        self.tree = tree

    def add(self, kind, *inputs, **settings):
        node = self.tree.nodes.new(kind)
        for key, value in settings.items():
            setattr(node, key, value)
        for i, value in enumerate(inputs):
            if value is not None:
                self.put(node.inputs[i], value)
        return node

    def put(self, socket, value):
        if isinstance(value, bpy.types.NodeSocket):
            self.tree.links.new(value, socket)
        elif isinstance(value, bpy.types.Node):
            self.tree.links.new(value.outputs[0], socket)
        else:
            socket.default_value = value

    def math(self, operation, a, b=None, c=None, clamp=False):
        return self.add("ShaderNodeMath", a, b, c, operation=operation, use_clamp=clamp).outputs[0]

    def vector(self, operation, a, b=None):
        node = self.add("ShaderNodeVectorMath", a, b, operation=operation)
        return node.outputs["Value" if operation in ("DOT_PRODUCT", "LENGTH") else "Vector"]

    def ramp(self, value, *stops, smooth=True):
        """stops: (place, color)"""
        node = self.add("ShaderNodeValToRGB", value)
        ramp = node.color_ramp
        ramp.interpolation = "EASE" if smooth else "LINEAR"
        while len(ramp.elements) < len(stops):
            ramp.elements.new(0.5)
        for element, (place, color) in zip(ramp.elements, stops):
            element.position = place
            element.color = (*color, 1) if len(color) == 3 else color
        return node.outputs[0]

    def mix(self, share, a, b, blend="MIX"):
        node = self.tree.nodes.new("ShaderNodeMix")
        node.data_type, node.blend_type = "RGBA", blend
        for name, value in (("Factor_Float", share), ("A_Color", a), ("B_Color", b)):
            self.put(next(s for s in node.inputs if s.identifier == name), (*value, 1) if isinstance(value, tuple) and len(value) == 3 else value)
        return next(s for s in node.outputs if s.identifier == "Result_Color")

    def net(self, place, scale, width=0.22, phase=0.0):
        """The bright net that waves throw on a floor. 0 to 1."""
        warp = self.add("ShaderNodeTexNoise", noise_dimensions="4D")
        self.put(warp.inputs["Vector"], place)
        warp.inputs["Scale"].default_value, warp.inputs["W"].default_value = scale * 0.7, phase
        bent = self.vector("ADD", place, self.vector("MULTIPLY", self.vector("SUBTRACT", warp.outputs["Color"], (0.5,) * 3), (0.9 / scale,) * 3))
        cells = self.add("ShaderNodeTexVoronoi", feature="DISTANCE_TO_EDGE", voronoi_dimensions="4D")
        self.put(cells.inputs["Vector"], bent)
        cells.inputs["Scale"].default_value, cells.inputs["W"].default_value = scale, phase
        return self.math("POWER", self.math("SUBTRACT", 1.0, self.math("DIVIDE", cells.outputs["Distance"], width, clamp=True)), 2.6)


def _water(sand=0.0):
    """The sea around: bright moving surface above, a clear edge of light far behind, dark water or sunny sand below."""
    world = bpy.data.worlds.new("sea")
    bpy.context.scene.world = world
    world.use_nodes = True
    n = Nodes(world.node_tree)
    way = n.add("ShaderNodeTexCoord").outputs["Generated"]
    split = n.add("ShaderNodeSeparateXYZ", way)
    up, back = split.outputs[2], split.outputs[1]
    floor = lambda deep, warm: tuple(d + (w - d) * sand for d, w in zip(deep, warm))
    sky = n.ramp(n.math("MULTIPLY_ADD", up, 0.5, 0.5),
                 (0.0, floor((0.004, 0.018, 0.06), (0.95, 0.62, 0.26))), (0.40, floor((0.008, 0.07, 0.17), (0.60, 0.40, 0.18))),
                 (0.60, floor((0.03, 0.30, 0.42), (0.22, 0.20, 0.13))), (0.80, floor((0.20, 0.66, 0.74), (1.5, 1.35, 0.95))), (1.0, floor((0.75, 1.0, 0.95), (2.4, 2.2, 1.6))))
    # What lies behind the thing shows only at its edge, where it mirrors most.
    sky = n.mix(1.0, sky, n.ramp(n.math("MULTIPLY_ADD", back, 0.5, 0.5), (0.72, (0, 0, 0)), (1.0, floor((0.10, 0.75, 1.0), (0.45, 0.55, 0.50)))), "ADD")
    # Metal that looks at the viewer mirrors what lies behind them: for treasure, a bright beach.
    sky = n.mix(1.0, sky, n.ramp(n.math("MULTIPLY_ADD", back, 0.5, 0.5), (0.0, (1.5 * sand, 1.05 * sand, 0.50 * sand)), (0.30, (0, 0, 0))), "ADD")
    flat = n.vector("DIVIDE", way, n.add("ShaderNodeCombineXYZ", *[n.math("MAXIMUM", up, 0.22)] * 3).outputs[0])
    swell = n.add("ShaderNodeTexNoise", n.vector("MULTIPLY", flat, (0.8, 1.7, 1.0)), None, 1.5, 3, None, None, 1.1).outputs[0]
    crest = n.math("POWER", n.math("SUBTRACT", 1.0, n.math("MULTIPLY", n.math("ABSOLUTE", n.math("SUBTRACT", swell, 0.5)), 5.0), clamp=True), 2.2)
    ripple = n.math("MULTIPLY", crest, n.ramp(up, (0.2, (0, 0, 0)), (0.65, (1, 1, 1))))
    n.tree.links.new(n.mix(1.0, sky, n.mix(ripple, (0, 0, 0), (1.7, 1.65, 1.4)), "ADD"), n.tree.nodes["Background"].inputs[0])
    n.tree.nodes["Background"].inputs[1].default_value = 0.85


def _aim(thing, way):
    from mathutils import Vector
    thing.rotation_euler = Vector(way).to_track_quat("Z", "Y").to_euler()


def _sun():
    light = bpy.data.lights.new("sun", "SUN")
    light.energy, light.angle, light.color = 6.2, 0.03, (1.0, 0.84, 0.58)
    sun = bpy.data.objects.new("sun", light)
    _aim(sun, SUN)
    bpy.context.collection.objects.link(sun)
    # Cold light from behind and below draws a thin edge, as deep water does.
    for name, place, size, energy, color in (("edge", (3.4, 3.2, 1.2), 3.0, 420, (0.25, 0.85, 1.0)), ("under", (-1.5, -1.0, -4.0), 5.0, 60, (0.10, 0.45, 0.9))):
        area = bpy.data.lights.new(name, "AREA")
        area.energy, area.size, area.color = energy, size, color
        lamp = bpy.data.objects.new(name, area)
        lamp.location = place
        lamp.visible_glossy = False
        _aim(lamp, place)
        bpy.context.collection.objects.link(lamp)
    # A sheet between the sun and the object lets the light through as a net.
    bpy.ops.mesh.primitive_plane_add(size=60, location=[v * 9 for v in SUN])
    sheet = bpy.context.object
    sheet.name = "waves"
    _aim(sheet, SUN)
    sheet.visible_camera = sheet.visible_glossy = sheet.visible_diffuse = sheet.visible_transmission = False


def waves(scale=1.3, strength=2.2, rest=0.55, phase=0.0, width=0.20):
    """The light net on the things. `rest` is the even light between the bright lines."""
    sheet = bpy.data.objects["waves"]
    material = bpy.data.materials.get("waves") or bpy.data.materials.new("waves")
    material.use_nodes = True
    material.node_tree.nodes.clear()
    n = Nodes(material.node_tree)
    light = n.math("MULTIPLY_ADD", n.net(n.add("ShaderNodeTexCoord").outputs["Object"], scale, width, phase), strength, rest)
    n.add("ShaderNodeOutputMaterial", n.add("ShaderNodeBsdfTransparent", n.add("ShaderNodeCombineColor", light, light, light).outputs[0]))
    sheet.data.materials.clear()
    sheet.data.materials.append(material)


def view(size=2.4, turn=0.0, height=0.0, aim=(0, 0, 0), lens=85, wide=1.0, flat=False):
    """A camera with a long lens. `size` units fit in the height, `turn` and `height` are angles in radians.
    flat: no perspective, for surfaces that the game stretches."""
    from mathutils import Vector
    scene = bpy.context.scene
    data = bpy.data.cameras.new("camera")
    data.lens, data.sensor_fit, data.sensor_height = lens, "VERTICAL", 24
    away = size / 2 / (12 / lens)
    if flat:
        data.type, data.ortho_scale = "ORTHO", size
    camera = bpy.data.objects.new("camera", data)
    offset = Vector((math.sin(turn) * math.cos(height), -math.cos(turn) * math.cos(height), math.sin(height))) * away
    camera.location = Vector(aim) + offset
    _aim(camera, offset)
    scene.collection.objects.link(camera)
    scene.camera = camera
    scene["wide"] = wide


def shoot(path, height):
    scene = bpy.context.scene
    scene.render.resolution_x, scene.render.resolution_y = round(height * scene.get("wide", 1.0)), height
    scene.render.filepath = path
    bpy.ops.render.render(write_still=True)
