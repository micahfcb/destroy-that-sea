"""Builds the scenery of the first sea into a folder: build.py <output folder> <work folder> [names] [--force]"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "lib")
sys.path[:0] = [LIB, HERE]

import corals, fans, gardens, gate, plants, seabed, small, statue, stones, toys, wreck  # noqa: E401, F401  they put their models into forge.MODELS
import forge
import mesh

#: What each kind of surface is, for the materials of the file, and which map it uses.
LOOKS = {
    "stone": dict(maps="stone", width=768, gloss=.25, quality=(60, 52)), "grand": dict(maps="grand", width=1536, gloss=.3, quality=(54, 64), half=True),
    "sights": dict(maps="sights", width=1536, gloss=.3, quality=(52, 62), half=True), "lamp": dict(maps="sights", width=1536, gloss=.4), "gate": dict(maps="gate", width=640, gloss=.0, quality=(60, 62)),
    "toy": dict(maps="toy", width=768, gloss=.5, quality=(66, 60), half=True), "coral": dict(maps="coral", width=1024, gloss=.4, quality=(60, 68), half=True), "leaf": dict(maps="leaf", width=576, gloss=.35, double=True, quality=(66, 66)),
}
#: The first three come before the first swim. `reef-deep` comes while the first metres are swum.
FILES = {"reef-rocks": "rocks", "reef-life": "life", "reef-toys": "toys", "reef-deep": "deep"}


def main():
    words = [a for a in sys.argv[1:] if not a.startswith("--")]
    out, work, only = words[0], words[1], words[2].split(",") if len(words) > 2 else None
    names = list(forge.MODELS)
    forge.forge([n for n in names if not only or n in only], work, "--force" in sys.argv)
    if only:
        return
    mesh.fresh()
    os.makedirs(out, exist_ok=True)
    rows = []
    for file, group in FILES.items():
        plain = os.path.join(work, f"{file}.glb")
        for row in forge.pack([n for n in names if forge.MODELS[n]["group"] == group], work, plain, dict(LOOKS)):
            rows.append((file, *row))
        # The plain file is for Blender, which cannot read packed meshes.
        subprocess.run(["node", "press.mjs", os.path.abspath(plain), os.path.abspath(os.path.join(out, f"{file}.glb")), "--whole"], cwd=LIB, check=True)
    seabed.make(out)
    for r in rows:
        print("| " + " | ".join(str(x) for x in r) + " |")


main()
