"""Builds the scenery of the volcano sea into a folder: build.py <output folder> <work folder> [names] [--force]"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "lib")
sys.path[:0] = [LIB, HERE, os.path.join(HERE, "..", "reef")]

import forge
import mesh
import basalt, vents  # noqa: E401, F401  they put their models into forge.MODELS

NAMES = ["columns", "palisade", "chimney", "bomb"]
LOOKS = {"stone": dict(maps="stone", width=1408, gloss=.3, quality=(60, 60), half=True)}


def main():
    words = [a for a in sys.argv[1:] if not a.startswith("--")]
    out, work, only = words[0], words[1], words[2].split(",") if len(words) > 2 else None
    forge.forge([n for n in NAMES if not only or n in only], work, "--force" in sys.argv)
    if only:
        return
    mesh.fresh()
    os.makedirs(out, exist_ok=True)
    plain, done = os.path.join(work, "volcano-rocks.glb"), os.path.join(out, "volcano-rocks.glb")
    for row in forge.pack(NAMES, work, plain, dict(LOOKS)):
        print("| " + " | ".join(str(x) for x in row) + " |")
    # The plain file is for Blender, which cannot read packed meshes.
    subprocess.run(["node", "press.mjs", os.path.abspath(plain), os.path.abspath(done), "--whole"], cwd=LIB, check=True)
    subprocess.run(["node", "check.mjs", os.path.abspath(done)], cwd=LIB, check=True)


main()
