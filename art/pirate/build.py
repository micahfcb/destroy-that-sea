"""Builds the ships and things of the pirate sea into one file: build.py <output folder> <work folder>
--lamps prints the lanterns of the harbor for pirateTown.ts instead."""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "lib")
sys.path[:0] = [HERE, LIB]
sys.dont_write_bytecode = True

import bpy  # noqa: E402
import numpy as np  # noqa: E402

import forge  # noqa: E402
import glb  # noqa: E402
import harbor  # noqa: E402  as things.py, it puts its model beside those of ships.py
import mesh  # noqa: E402
import things  # noqa: E402, F401
import trim  # noqa: E402
from kit import Kit  # noqa: E402
from ships import MODELS  # noqa: E402

#: These hang or stand free, so the ground does not shade them.
FREE = {"hull", "hull_left", "hull_right", "spar", "boom", "barrel", "rope", "net", "sail", "harbor"}
#: Metres that a shape is lifted over its root. What the swimmer has passed shrinks into its root, so the root lies far below.
LIFT = {"hull": 20, "hull_left": 20, "hull_right": 20, "spar": 6.6, "boom": 7}


def shaded(name, level):
    """One model with soft shade in its corners. Light bounces in the sea, so the shade is never black and a little violet."""
    m = MODELS[name]
    k = Kit(level, seed=7)
    m(k)
    a = k.done()
    o = mesh.put(name, a["p"], a["tri"])
    open_ = mesh.shade_of(o, ground=name not in FREE, samples=128, reach=5 if name == "harbor" else 1.8)
    bpy.data.objects.remove(o)
    dark = (1 - np.clip(open_, 0, 1))[:, None] ** 1.1
    c = a["c"] * (1 - dark * np.array([.72, .74, .62]))
    # Rounded numbers pack to half the size. The game works out the directions of the surface itself.
    c, uv = np.round(np.clip(c, 0, 1) * 12) / 12, np.stack([np.round(a["uv"][:, 0] * 128) / 128, np.round(a["uv"][:, 1] * 1024) / 1024], 1)
    return dict(name=name + ("_far" if level else ""), p=a["p"] + [0, 0, LIFT.get(name, 0)], uv=uv, tri=a["tri"], repeats=True, color=np.concatenate([c, np.ones((len(c), 1))], 1))


def main():
    out, work = sys.argv[1:3]
    os.makedirs(work, exist_ok=True)
    bpy.context.scene.render.engine = "CYCLES"
    color, relief = trim.sheet()
    if "--lamps" in sys.argv:
        harbor.harbor(Kit(0, seed=7))
        return print(", ".join(f"[{x:.1f}, {z:.1f}, {-y:.1f}]" for x, y, z in harbor.LAMPS))
    images = [forge._webp(color, 76, work), forge._webp(relief, 54, work)]
    meshes = [shaded(name, level) for name in MODELS for level in (0, 1)]
    for a, b in zip(meshes[::2], meshes[1::2]):
        size = np.ptp(a["p"], axis=0)
        print(f"{a['name']:12} {len(a['tri']):6} {len(b['tri']):6}   {size[0]:5.1f} {size[1]:5.1f} {size[2]:5.1f}")
    plain = os.path.join(work, "pirate-world.glb")
    glb.write(plain, meshes, [dict(name="ship", color=0, relief=1, gloss=.4)], images)
    done = os.path.join(out, "pirate-world.glb")
    subprocess.run(["node", os.path.join(LIB, "press.mjs"), plain, done, "--whole"], check=True)
    print("maps", [len(i) // 1000 for i in images], "kB, file", os.path.getsize(done) // 1000, "kB")


main()
