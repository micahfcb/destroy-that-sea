"""Builds the ice of the second sea into a folder: build.py <output folder> <work folder> [names] [--force]"""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "lib")
sys.path[:0] = [LIB, HERE, os.path.join(HERE, "..", "reef")]

import bergs  # noqa: F401  it puts its models into forge.MODELS
import floor
import forge
import mesh

LOOKS = {"ice": dict(maps="ice", width=1280, gloss=.8, quality=(56, 60), half=True, steps=12)}
FILES = {"ice-things": "things", "ice-land": "land"}


def main():
    words = [a for a in sys.argv[1:] if not a.startswith("--")]
    out, work, only = words[0], words[1], words[2].split(",") if len(words) > 2 else None
    names = list(forge.MODELS)
    forge.forge([n for n in names if not only or n in only], work, "--force" in sys.argv)
    if only:
        return
    mesh.fresh()
    os.makedirs(out, exist_ok=True)
    for file, group in FILES.items():
        plain = os.path.join(work, f"{file}.glb")
        for row in forge.pack([n for n in names if forge.MODELS[n]["group"] == group], work, plain, dict(LOOKS)):
            print("| " + " | ".join(str(x) for x in (file, *row)) + " |")
        subprocess.run(["node", "press.mjs", os.path.abspath(plain), os.path.abspath(os.path.join(out, f"{file}.glb")), "--whole"], cwd=LIB, check=True)
    floor.make(out)


main()
