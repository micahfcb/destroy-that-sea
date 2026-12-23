#!/bin/sh
# Builds all scenery of the first sea, checks it, and writes it into a folder: art/reef/build.sh public/models
# Sculpting takes some minutes. Finished models are kept in the work folder, and only changed recipes are made again.
# After a change to shared code (art/lib, colonies.py) add --force. BLENDER_PYTHON: a Python that has bpy 5, numpy and numba.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
out=${1:?"usage: build.sh <output folder> [--force]"}
shift
mkdir -p "$out"
out=$(cd "$out" && pwd)
"${BLENDER_PYTHON:-python3}" "$here/build.py" "$out" "${REEF_WORK:-$HOME/.cache/destroy-that-sea/art/reef}" "$@"
cd "$here/../lib"
node check.mjs "$out"/reef-*.glb
