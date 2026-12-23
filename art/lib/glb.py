"""Writes game files: meshes with small numbers, materials that may share maps, WebP maps inside."""
import json
import struct
import numpy as np

KIND = {np.dtype("f4"): 5126, np.dtype("u2"): 5123, np.dtype("i1"): 5120, np.dtype("u1"): 5121, np.dtype("u4"): 5125}


def weld(*per_corner):
    """Vertices from triangle corners that share everything. Returns the first corner of each vertex, and the triangles."""
    keys = np.concatenate([np.round(np.asarray(a, np.float64) * 1e5).astype(np.int64).reshape(len(a), -1) for a in per_corner], 1)
    _, first, back = np.unique(keys, axis=0, return_index=True, return_inverse=True)
    return first, back.reshape(-1, 3)


def weld_places(p, tri, back=False):
    """The same mesh with one vertex for each place, whatever else differs there. `back`: the new number of each old vertex instead."""
    _, first, where = np.unique(np.round(p, 5), axis=0, return_index=True, return_inverse=True)
    where = where.reshape(-1)
    return where if back else (p[first], where[tri])


def write(path, meshes, materials, images=()):
    """meshes: [dict(name, material, p, n, uv, tri)] in Blender axes, `material` counts in `materials`. `color` (n, 4; 0 to 1) is
    optional, without `n` the game works the directions out itself, and `repeats=True` keeps map places outside 0 to 1, for pictures that repeat.
    materials: [dict(name, color, relief, gloss, double)], where color and relief count in `images`. images: [webp bytes]."""
    blob, views, accessors = bytearray(), [], []

    def view(data, **more):
        while len(blob) % 4:
            blob.append(0)
        views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(data), **more})
        blob.extend(data)
        return len(views) - 1

    def accessor(a, kind, index=False, **more):
        a = np.ascontiguousarray(a)
        row = a.dtype.itemsize * (1 if index else a.shape[1])
        pad = 0 if index else -row % 4
        data = np.concatenate([a.view(np.uint8).reshape(len(a), -1), np.zeros((len(a), pad), np.uint8)], 1) if pad else a
        where = {"target": 34963} if index else {"target": 34962, "byteStride": row + pad}
        accessors.append({"bufferView": view(data.tobytes(), **where), "componentType": KIND[a.dtype], "count": len(a), "type": kind, **more})
        return len(accessors) - 1

    used = ["KHR_mesh_quantization"]
    doc = {"asset": {"version": "2.0", "generator": "art/lib/glb.py"}, "scene": 0, "extensionsUsed": used, "extensionsRequired": ["KHR_mesh_quantization"]}
    if images:
        used.append("EXT_texture_webp")
        doc["images"] = [{"bufferView": view(i), "mimeType": "image/webp"} for i in images]
        doc["textures"] = [{"extensions": {"EXT_texture_webp": {"source": i}}} for i in range(len(images))]
    doc["materials"] = []
    for m in materials:
        entry = {"name": m["name"], "doubleSided": bool(m.get("double")), "pbrMetallicRoughness": {"metallicFactor": 0, "roughnessFactor": 1 - m.get("gloss", .4)}}
        if m.get("color") is not None:
            entry["pbrMetallicRoughness"]["baseColorTexture"] = {"index": m["color"]}
        if m.get("relief") is not None:
            entry["normalTexture"] = {"index": m["relief"]}
        doc["materials"].append(entry)
    turn = lambda v: np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1)
    doc["meshes"], doc["nodes"] = [], []
    for m in meshes:
        p = turn(m["p"]).astype("f4")
        attributes = {
            "POSITION": accessor(p, "VEC3", min=p.min(0).tolist(), max=p.max(0).tolist()),
            **({"NORMAL": accessor(np.round(turn(m["n"]) * 127).astype("i1"), "VEC3", normalized=True)} if m.get("n") is not None else {}),
            "TEXCOORD_0": accessor((np.round(np.stack([m["uv"][:, 0], 1 - m["uv"][:, 1]], 1) * 4096) / 4096).astype("f4"), "VEC2") if m.get("repeats") else accessor(np.round(np.clip(np.stack([m["uv"][:, 0], 1 - m["uv"][:, 1]], 1), 0, 1) * 8191.875).astype("u2") * np.uint16(8), "VEC2", normalized=True),
        }
        if m.get("color") is not None:
            attributes["COLOR_0"] = accessor(np.round(np.clip(m["color"], 0, 1) * 255).astype("u1"), "VEC4", normalized=True)
        index = accessor(m["tri"].reshape(-1).astype("u2" if len(p) < 65536 else "u4"), "SCALAR", index=True)
        doc["meshes"].append({"name": m["name"], "primitives": [{"attributes": attributes, "indices": index, "material": m.get("material", 0)}]})
        doc["nodes"].append({"name": m["name"], "mesh": len(doc["meshes"]) - 1})
    while len(blob) % 4:
        blob.append(0)
    doc.update(accessors=accessors, bufferViews=views, buffers=[{"byteLength": len(blob)}], scenes=[{"nodes": list(range(len(doc["nodes"])))}])
    text = json.dumps(doc, separators=(",", ":")).encode()
    text += b" " * (-len(text) % 4)
    with open(path, "wb") as f:
        f.write(struct.pack("<III", 0x46546C67, 2, 28 + len(text) + len(blob)) + struct.pack("<II", len(text), 0x4E4F534A) + text + struct.pack("<II", len(blob), 0x004E4942) + blob)
