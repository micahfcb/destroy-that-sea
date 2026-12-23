#!/bin/sh
# Renders every picture of the interface and the app icons, about ten minutes on a laptop with a graphics chip.
# Run:  sh art/ui/all.sh <python with bpy 5 and numpy> <empty work folder>
# One picture again:  <python> art/ui/things.py <work> coin 440 && <python> art/ui/finish.py <work> public/ui coin
# Everything alive (fish, sharks, boats, pets, shells, looks, the boss) comes from the models of the game: see dev/art.ts.
set -eu
cd "$(dirname "$0")/../.."
python=$1 work=$2
"$python" art/ui/title.py "$work" 1240 96
"$python" art/ui/names.py "$work" all 480 64
"$python" art/ui/things.py "$work" all 440 64
"$python" art/ui/things.py "$work" bubble,breath,go,pane 640 96
# The icon needs the picture of the boss first, see art/ui/icon.py.
if [ -f "$work/boss-puffer.webp" ]; then "$python" art/ui/icon.py "$work" 1024 96; fi
"$python" art/ui/finish.py "$work" public/ui
