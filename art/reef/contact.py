"""Contact sheets of the finished game files: contact.py <picture folder> <model folder> <file,file> [lights] [names]

`far` as a light shows the far shapes in the sun.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path[:0] = [os.path.join(HERE, "..", "lib"), HERE]

import forge
import mesh
import studio

out, folder, files = sys.argv[1], sys.argv[2], sys.argv[3].split(",")
lights = (sys.argv[4] if len(sys.argv) > 4 else "clay,sun,deep").split(",")
only = sys.argv[5].split(",") if len(sys.argv) > 5 else None
mesh.fresh()
every = {}
for f in files:
    every.update(forge.open_file(os.path.join(folder, f"{f}.glb")))
for light in lights:
    end = "_far" if light == "far" else ""
    shown = {n: [every[n + end]] for n in every if not n.endswith("_far") and n + end in every and (not only or n in only)}
    for n, o in every.items():
        o.hide_render = True
    studio.grid(os.path.join(out, f"{files[0]}-{light}.png"), shown, "sun" if light == "far" else light, across=4, samples=32, cell=(480, 400))
