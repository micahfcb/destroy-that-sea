#!/bin/sh
# Builds the scenery of the candy sea, checks it, and writes it into a folder: art/candy/build.sh public/models
# Finished models are kept in the work folder. After a change to sweets.py or shared code add --force.
# BLENDER_PYTHON: a Python that has bpy 5, numpy and numba.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
out=${1:?"usage: build.sh <output folder> [--force]"}
shift
mkdir -p "$out"
out=$(cd "$out" && pwd)
"${BLENDER_PYTHON:-python3}" "$here/build.py" "$out" "${CANDY_WORK:-$HOME/.cache/destroy-that-sea/art/candy}" "$@"
cd "$here/../lib"
node check.mjs "$out"/candy-*.glb
