"""Builds all metal of the robot sea into one file: build.py <output folder> [--no-shade]

Every machine is made of exact shapes with the bands of trims.py on them, so nothing is reduced or unwrapped. Blender only
adds the soft shade in the corners, one number for each vertex. BLENDER_PYTHON needs bpy 5 and numpy, and Node presses the file."""
import os
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "lib")
sys.path[:0] = [LIB, HERE, os.path.join(HERE, "..", "reef")]

import numpy as np

import floor
import forge
import glb
import mesh
import trims
from kit import Kit
from machines import MACHINES
from paint import srgb
from props import PROPS

#: They do not stand on the ground.
FLOATS = {"bot", "tube", "glass", "pod"}
#: The shade must not hide what a machine is, only seat its parts.
DARKEST = .42
#: Blender has z up and the front at -y.
upright = lambda v: np.stack([v[:, 0], -v[:, 2], v[:, 1]], 1)


def shaded(name, m):
    mesh.fresh()
    o = mesh.put(name, upright(m["p"] + m["n"] * .012), m["tri"])
    if len(o.data.polygons) != len(m["tri"]):
        raise ValueError(f"{name}: doubled or empty triangles")
    shade = np.clip(mesh.shade_of(o, name not in FLOATS, 32, 1.6), 0, 1)
    # What shines needs no shade.
    row = m["uv"][:, 1] * trims.SIZE
    first, rows = trims.ROWS["glow"]
    shade[(row > first) & (row < first + rows)] = 1
    out = m["color"].copy()
    out[:, :3] *= (DARKEST + (1 - DARKEST) * shade)[:, None]
    return out


def main():
    out = sys.argv[1]
    floor.make(out)
    color, light, relief = trims.sheet()
    meshes = []
    for group in (PROPS, MACHINES):
        for name, make in group.items():
            sizes = []
            for end, far in (("", False), ("_far", True)):
                k = Kit(far)
                make(k)
                m = k.mesh()
                bad = ~np.isfinite(m["p"]).all(1) | ~np.isfinite(m["uv"]).all(1)
                if bad.any():
                    raise ValueError(f"{name}: {bad.sum()} places are no numbers")
                a, b, c = (m["p"][m["tri"][:, i]] for i in range(3))
                m["tri"] = m["tri"][np.linalg.norm(np.cross(b - a, c - a), axis=1) > 1e-7]
                # The animals' part of the scene keeps other numbers in the color of a corner, so dangers have none.
                shade = None if group is MACHINES else m["color"] if "--no-shade" in sys.argv else shaded(name, m)
                meshes.append(dict(name=name + end, p=upright(m["p"]), n=upright(m["n"]), uv=m["uv"] * [1, -1] + [0, 1], tri=m["tri"], color=shade, repeats=True))
                sizes.append(len(m["tri"]))
            print(f"{name}: {sizes[0]} / {sizes[1]}", flush=True)
    with tempfile.TemporaryDirectory() as work:
        picture = lambda a, quality: forge._webp(a.astype("f4"), quality, work)
        maps = [picture(np.concatenate([srgb(color), light[..., None]], -1), 74), picture(relief, 70)]
        plain = os.path.join(work, "plain.glb")
        glb.write(plain, meshes, [dict(name="metal", color=0, relief=1, gloss=.6)], maps)
        subprocess.run(["node", "press.mjs", plain, os.path.abspath(os.path.join(out, "robot-works.glb")), "--whole"], cwd=LIB, check=True)
    print("maps", [len(m) // 1000 for m in maps], "kB, file", os.path.getsize(os.path.join(out, "robot-works.glb")) // 1000, "kB")


main()
