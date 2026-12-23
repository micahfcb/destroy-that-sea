"""From a sculpt to a game model: a light mesh, two maps that carry the detail, one GLB file.

The light mesh comes from wrap.py. The maps are not photographed from a dense mesh. For every pixel the exact place on the sculpt is found and asked for
its color, its shade and its direction, so borders are as sharp as the picture allows.
"""
import json, os, shutil, struct, subprocess, tempfile
from sculpt import *
from sculpt import C, _ptr
import bpy


def srgb(c): c = clamp(c); return np.where(c <= 0.0031308, c * 12.92, 1.055 * np.maximum(c, 1e-9) ** (1 / 2.4) - 0.055)

def maps(w, full, paint, size, shade=0.06, dark=0.62, log=print):
    """Color (with soft shade, alpha as the material says) and relief, both (size, size, 4) from 0 to 1. w: a net from `wrap`."""
    p, n, uv, tri = w.p, w.n, w.uv, w.tri; T, B = np.empty(size * size, I), np.zeros((size * size, 3), F); C.raster(_ptr((uv * size).astype(F)), _ptr(np.ascontiguousarray(tri)), len(tri), size, _ptr(T), _ptr(B)); px = np.nonzero(T >= 0)[0]; t, b = tri[T[px]], B[px]
    at = lambda a: (a[t] * b[:, :, None]).sum(1); P, N = at(p).astype(F), norm(at(n)).astype(F); c, a, G, lost = np.zeros((len(px), 3), F), np.zeros(len(px), F), N.copy(), 0
    for i, l in enumerate(w.lofts):
        k = np.nonzero(w.of[T[px]] == i)[0]
        if not len(k): continue
        # From just outside, walk onto the sculpt of this part along the direction of the light net.
        s, r = l.s, l.reach; q = P[k] + N[k] * r; gone = np.zeros(len(q), F)
        for _ in range(14): d = s.full(q)[0] * 0.8; step = np.where(gone + d > 2.2 * r, 0, d); q = (q - N[k] * step[:, None]).astype(F); gone += step
        miss = np.abs(s.full(q)[0]) > 0.002; q[miss] = P[k][miss]; q = s.settle(q, 3); d, m, share, o = s.field(q, True); lost += int((np.abs(d) > 0.004).sum())
        G[k] = s.normal(q, 0.0009); c[k], a[k] = paint(s, q, G[k], m, share, o + l.tag); sh = full.shade(q, s.normal(q, 0.003, plain=True), shade); c[k] *= (1 - dark + dark * sh)[:, None]
    # The inverse of `relieved` in kit.ts, for each triangle.
    e1, e2 = p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]; u1, u2 = uv[t[:, 1]] - uv[t[:, 0]], uv[t[:, 2]] - uv[t[:, 0]]; g = np.cross(e1, e2); A = np.maximum(dot(g, g), 1e-16)[:, None]
    gu = (np.cross(e2, g) * u1[:, :1] + np.cross(g, e1) * u2[:, :1]) / A; gv = (np.cross(e2, g) * u1[:, 1:] + np.cross(g, e1) * u2[:, 1:]) / A
    k = np.maximum(np.maximum(length(gu), length(gv)), 1e-6)[:, None]; M = np.stack([gu / k, -gv / k, N], -1); ok = np.abs(np.linalg.det(M)) > 0.02
    lean = np.tile(vec(0, 0, 1), (len(px), 1)); lean[ok] = np.linalg.solve(M[ok], G[ok][..., None])[..., 0]; lean[:, 2] = np.maximum(lean[:, 2], 0.15); lean = norm(lean)
    out = [np.zeros((size * size, 4), F) for _ in range(2)]; out[0][px, :3] = srgb(c); out[0][px, 3] = a; out[1][px, :3] = lean * 0.5 + 0.5; out[1][px, 3] = 1; out[1][T < 0] = (0.5, 0.5, 1, 1)
    full = (T >= 0).reshape(size, size); out = [x.reshape(size, size, 4) for x in out]
    for _ in range(10):  # colors run over the borders, so small copies of the picture stay clean
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            r = np.roll(full, (dy, dx), (0, 1)) & ~full
            for x in out: x[r] = np.roll(x, (dy, dx), (0, 1))[r]
            full |= r
    log(f"  maps: {len(px) / size ** 2:.0%} used, {lost} pixels found no sculpt, {(a < 0).sum()} black"); return out

def half(a): h, w = a.shape[:2]; return a.reshape(h // 2, 2, w // 2, 2, -1).mean((1, 3))

def picture(a, quality, color=True):
    # Where alpha is 0, WebP throws the color away.
    a = np.concatenate([a[..., :3], np.maximum(a[..., 3:], 0.012)], -1); h, w = a.shape[:2]; im = bpy.data.images.new("m", w, h, alpha=True); im.alpha_mode = "CHANNEL_PACKED"
    if not color: im.colorspace_settings.name = "Non-Color"
    im.pixels.foreach_set(a[::-1].astype(F).ravel()); im.file_format = "WEBP"
    with tempfile.TemporaryDirectory() as d:  # made with mkdtemp: only this user can look inside
        f = os.path.join(d, "map.webp"); im.save(filepath=f, quality=quality); bpy.data.images.remove(im)
        with open(f, "rb") as r: return r.read()

def glb(path, parts, press=False):
    """parts: dicts with name, p, n, uv, tri and, when wanted, bone, weight, rig, images (color, relief as bytes) or `like` (the name of a part whose maps it shares).
    press: packs the shapes to about half with art/lib/press.mjs."""
    bin_, views, acc, meshes, nodes, mats, tex, img, mat_of = bytearray(), [], [], [], [], [], [], [], {}
    def view(b):
        while len(bin_) % 4: bin_.append(0)
        views.append({"buffer": 0, "byteOffset": len(bin_), "byteLength": len(b)}); bin_.extend(b); return len(views) - 1
    def put(a, kind, comp, normal=False, box=False):
        row = pad(a).tobytes() if press and kind == "VEC3" and a.itemsize % 4 else a.tobytes()  # packed rows are a whole number of words
        x = {"bufferView": view(row), "componentType": comp, "count": len(a), "type": kind}
        if normal: x["normalized"] = True
        if box: x["min"], x["max"] = a.min(0).tolist(), a.max(0).tolist()
        if press and kind != "SCALAR": views[-1]["byteStride"] = len(row) // len(a)
        acc.append(x); return len(acc) - 1
    def pad(a): return np.concatenate([a, np.zeros((len(a), 1), a.dtype)], 1)
    for q in parts:
        at = {"POSITION": put(q["p"].astype(F), "VEC3", 5126, box=True), "NORMAL": put(np.round(clamp(q["n"], -1, 1) * 32767).astype(np.int16), "VEC3", 5122, True)}
        if q.get("uv") is not None: at["TEXCOORD_0"] = put(np.round(clamp(q["uv"]) * 65535).astype(np.uint16), "VEC2", 5123, True)
        if q.get("bone") is not None: at["JOINTS_0"] = put(q["bone"].astype(np.uint8), "VEC4", 5121); at["WEIGHTS_0"] = put(np.round(q["weight"] * 255).astype(np.uint8), "VEC4", 5121, True)
        if q.get("rig") is not None: at["COLOR_0"] = put(np.round(clamp(q["rig"], -1, 1) * 32767).astype(np.int16), "VEC4", 5122, True)
        if "images" in q:
            for b in q["images"]: img.append({"bufferView": view(b), "mimeType": "image/webp"}); tex.append({"extensions": {"EXT_texture_webp": {"source": len(img) - 1}}})
            m = {"name": q["name"], "pbrMetallicRoughness": {"baseColorTexture": {"index": len(tex) - len(q["images"])}, "metallicFactor": 0}}
            if len(q["images"]) > 1: m["normalTexture"] = {"index": len(tex) - 1}
            mats.append(m); mat_of[q["name"]] = len(mats) - 1
        i = q["tri"]; small = len(q["p"]) < 65536; pr = {"attributes": at, "indices": put(i.astype(np.uint16 if small else np.uint32).ravel(), "SCALAR", 5123 if small else 5125)}
        k = mat_of.get(q.get("like", q["name"]))
        if k is not None: pr["material"] = k
        meshes.append({"name": q["name"], "primitives": [pr]}); nodes.append({"name": q["name"], "mesh": len(meshes) - 1})
    while len(bin_) % 4: bin_.append(0)
    j = {"asset": {"version": "2.0"}, "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": meshes, "accessors": acc, "bufferViews": views, "buffers": [{"byteLength": len(bin_)}]}
    if mats: j.update(materials=mats, textures=tex, images=img, extensionsUsed=["EXT_texture_webp"])
    if press: j["extensionsRequired"] = []
    t = json.dumps(j, separators=(",", ":")).encode(); t += b" " * (-len(t) % 4); os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    with open(path, "wb") as f: f.write(struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(t) + 8 + len(bin_)) + struct.pack("<I4s", len(t), b"JSON") + t + struct.pack("<I4s", len(bin_), b"BIN\0") + bin_)
    if press:
        with tempfile.TemporaryDirectory() as d: small = os.path.join(d, "small.glb"); subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib", "press.mjs"), path, small, "--whole"], check=True); shutil.copyfile(small, path)
    return os.path.getsize(path)
