"""Turns the big renders into the small pictures of the game: size, last color, WebP.

python art/ui/finish.py <folder with renders> <public/ui> [name,name]
The app icons go to the folder "icons" beside it.
"""
import os
import sys
import bpy
import numpy as np

FROM, TO = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3].split(",") if len(sys.argv) > 3 else None
# name: (height in px, quality, richness of color, kind). "light" keeps only what glass mirrors, white on nothing.
# "glass" is the same over clear dark water, so that words on it can be read above bright sand.
PICTURES = {
    "title": (620, 74, 1.22, "solid"), "light1": (240, 50, 1.0, "gain"), "light2": (240, 50, 1.0, "gain"),
    **{"name-" + city: (208, 62, 1.12, "solid") for city in ("beach", "ice", "pirate", "volcano", "robot", "candy", "fireice", "candypirate", "robovolcano", "crazy")},
    "coin": (128, 86, 1.0, "solid"), "heart": (128, 86, 1.0, "solid"), "heart-empty": (128, 80, 1.0, "glass"),
    "star": (192, 86, 1.0, "solid"), "star-empty": (192, 80, 1.0, "glass"), "bubble": (380, 66, 1.5, "light"),
    "breath": (272, 66, 1.1, "light"), "breath-low": (200, 60, 1.0, "danger"),
    **{"goal-" + name: (160, 86, 1.0, "solid") for name in ("arrive", "chain", "clam", "chests", "hearts", "clever", "boss")},
    **{f"flippers-{i}": (240, 72, 1.0, "solid") for i in (1, 2, 3)}, **{f"bubbles-{i}": (200, 66, 1.1, "solid") for i in (1, 2, 3)},
    **{"air-" + name: (184, 66, 1.1, "solid") for name in ("clear", "rainbow", "gold", "star", "heart")},
    **{"symbol-" + name: (128, 84, 1.1, "solid") for name in ("circle", "triangle", "square", "star")},
    "ledge": (180, 64, 1.1, "solid"), "pebble": (192, 84, 1.0, "glass"), "go": (240, 88, 1.12, "lamp"), "pane": (384, 84, 1.0, "glass"),
}


def load(name):
    image = bpy.data.images.load(os.path.join(FROM, name + ".png"))
    w, h = image.size
    data = np.empty(w * h * 4, np.float32)
    image.pixels.foreach_get(data)
    return data.reshape(h, w, 4)


def soft(a):
    """Blender hands the renders over in linear light. Most pictures keep that: it makes them deeper and richer. A face needs its soft shades back."""
    a[..., :3] = np.clip(a[..., :3], 0, 1) ** (1 / 1.9)
    return a


def shrink(a, high):
    """An even mean over boxes, with the color weighted by how solid it is."""
    a = a.copy()
    a[..., :3] *= a[..., 3:]
    for axis, size in ((0, high), (1, round(a.shape[1] * high / a.shape[0]))):
        n = a.shape[axis]
        if size == n:
            continue
        total = np.concatenate([np.zeros_like(np.take(a, [0], axis)), np.cumsum(a, axis, dtype=np.float64)], axis)
        edge = np.arange(size + 1) * n / size
        low = np.minimum(edge.astype(int), n - 1)
        part = (edge - low).reshape([-1 if k == axis else 1 for k in range(3)])
        at = np.take(total, low, axis) * (1 - part) + np.take(total, low + 1, axis) * part
        a = np.diff(at, axis=axis) * size / n
    a[..., :3] /= np.maximum(a[..., 3:], 1e-5)
    return a.astype(np.float32)


def rich(a, much):
    gray = a[..., :3] @ np.array([0.30, 0.59, 0.11], np.float32)
    a[..., :3] = np.clip(gray[..., None] + (a[..., :3] - gray[..., None]) * much, 0, 1)
    return a


def light_only(a):
    """Black glass before nothing: how bright it is becomes how solid it is."""
    bright = np.maximum(a[..., :3].max(-1) - 0.03, 0) * a[..., 3]
    out = np.empty_like(a)
    out[..., :3] = np.clip(a[..., :3] / np.maximum(a[..., :3].max(-1, keepdims=True), 1e-4), 0, 1)
    out[..., 3] = np.clip(bright * 1.15, 0, 1)
    return out


def over_water(light, solid, much=0.60):
    """The light in front of dark water that lets 1 - much of the sea through."""
    top, below = light[..., 3:], solid[..., None] * much
    alpha = top + below * (1 - top)
    color = (light[..., :3] * top + np.array([0.012, 0.13, 0.27], np.float32) * below * (1 - top)) / np.maximum(alpha, 1e-5)
    return np.concatenate([color, alpha], -1)


def lamp(a):
    """The hot middle that a camera would let bloom."""
    h, w = a.shape[:2]
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    x = np.maximum(np.abs(x - w / 2) - 0.13 * w, 0) / h
    y = (y - 0.52 * h) / h
    hot = np.exp(-(x * x * 9 + y * y * 14))[..., None] * np.array([1.0, 0.82, 0.42], np.float32)
    core = np.exp(-(x * x * 26 + y * y * 60))[..., None] * np.array([1.0, 0.94, 0.72], np.float32)
    a[..., :3] = 1 - (1 - a[..., :3]) * (1 - 0.62 * hot) * (1 - 0.55 * core)
    return a


def save(a, name, quality):
    h, w = a.shape[:2]
    image = bpy.data.images.new(name, w, h, alpha=True)
    image.pixels.foreach_set(np.clip(a, 0, 1).astype(np.float32).ravel())
    image.file_format, image.filepath_raw = "WEBP", os.path.join(TO, name + ".webp")
    image.save(quality=quality)
    print(name, w, h, os.path.getsize(image.filepath_raw) // 1024, "kB", flush=True)


def png(a, path):
    """Without an alpha channel: iOS shows clear pixels black."""
    h, w = a.shape[:2]
    scene = bpy.context.scene
    scene.render.image_settings.file_format, scene.render.image_settings.color_mode, scene.render.image_settings.compression = "PNG", "RGB", 100
    scene.view_settings.view_transform = "Standard"
    image = bpy.data.images.new(path, w, h, alpha=False)
    image.pixels.foreach_set(np.clip(a, 0, 1).astype(np.float32).ravel())
    image.save_render(path, scene=scene)
    print(path, w, h, os.path.getsize(path) // 1024, "kB", flush=True)


os.makedirs(TO, exist_ok=True)
if (not ONLY or "icon" in ONLY) and os.path.exists(os.path.join(FROM, "icon.png")):
    for size, name in ((512, "icon-512"), (192, "icon-192"), (180, "apple-touch-icon")):
        png(rich(shrink(soft(load("icon")), size), 1.15), os.path.join(TO, "..", "icons", name + ".png"))
SAME = {"breath-low": "breath", "goal-hearts": "heart"}  # pictures made from the render of another one
for name, (high, quality, much, kind) in PICTURES.items():
    source = SAME.get(name, name)
    if (ONLY and name not in ONLY) or not os.path.exists(os.path.join(FROM, source + ".png")):
        continue
    a = load(source)
    if kind == "gain":
        base = load("title")
        gain = np.maximum(a[..., :3] - base[..., :3], 0).max(-1) / np.maximum(1 - base[..., :3].min(-1), 0.2)
        a = np.concatenate([np.ones_like(a[..., :3]) * np.array([1.0, 0.97, 0.86], np.float32), (np.clip(gain * 1.6, 0, 1) * a[..., 3])[..., None]], -1)
    elif kind == "light":
        a = light_only(a)
    elif kind == "danger":
        a = light_only(a)[..., [2, 1, 0, 3]] * np.array([1.0, 0.36, 0.42, 1.0], np.float32)
    elif kind == "soft":
        a = soft(a)
    elif kind == "lamp":
        a = lamp(a)
    elif kind == "glass":
        a = over_water(light_only(a), a[..., 3])
    save(rich(shrink(a, high), much), name, quality)
