"""Builds the scenery of the candy sea into a folder: build.py <output folder> <work folder> [names] [--force] [--draft]
--draft: small maps, for a first look."""
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, "..", "lib")
sys.path[:0] = [LIB, HERE, os.path.join(HERE, "..", "reef")]

import forge
import colonies, gardens, plants, stones  # noqa: E401, F401  forms that both seas share

forge.MODELS.clear()
import floor, places, small  # noqa: E401, F401, E402  they put their models into forge.MODELS
import mesh  # noqa: E402

LOOKS = {
    "rock": dict(maps="rock", width=384, gloss=.5, quality=(60, 52)), "grand": dict(maps="grand", width=1536, gloss=.5, quality=(54, 60), half=True),
    "sights": dict(maps="sights", width=1024, gloss=.5, quality=(54, 60), half=True), "coral": dict(maps="coral", width=1024, gloss=.6, quality=(60, 66), half=True),
    "leaf": dict(maps="leaf", width=256, gloss=.5, double=True, quality=(66, 66)),
}
FILES = {"candy-rocks": "rocks", "candy-life": "life", "candy-deep": "deep"}


def main():
    words = [a for a in sys.argv[1:] if not a.startswith("--")]
    out, work, only = words[0], words[1], words[2].split(",") if len(words) > 2 else None
    draft = "--draft" in sys.argv
    if draft:
        for m in forge.MODELS.values():
            m["pixels"] = m["pixels"] if m["look"] == "leaf" else m["pixels"] // 2
        for look in LOOKS.values():
            look["width"] = look["width"] if look["maps"] == "leaf" else look["width"] // 2
    names = list(forge.MODELS)
    forge.forge([n for n in names if not only or n in only], work, "--force" in sys.argv)
    if only:
        return
    mesh.fresh()
    os.makedirs(out, exist_ok=True)
    floor.make(out)
    rows = []
    for file, group in FILES.items():
        plain = os.path.join(work, f"{file}.glb")
        rows += [(file, *row) for row in forge.pack([n for n in names if forge.MODELS[n]["group"] == group], work, plain, dict(LOOKS))]
        subprocess.run(["node", "press.mjs", os.path.abspath(plain), os.path.abspath(os.path.join(out, f"{file}.glb")), "--whole"], cwd=LIB, check=True)
    for r in rows:
        print("| " + " | ".join(str(x) for x in r) + " |")


main()
