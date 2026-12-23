"""The lettering "Destroy That Sea": carved in pale wet stone. SEA is the sea itself.

python art/ui/title.py <output folder> [height in px] [samples]
Writes title.png and light1.png, light2.png: the same lettering when the waves above have moved.
"""
import math
import os
import sys

sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "lib"))
from lettering import bubbles, build, grow, line, sea, stone
from ui_light import shoot, stage, view, waves

OUT = sys.argv[1]
HEIGHT = int(sys.argv[2]) if len(sys.argv) > 2 else 900
SAMPLES = int(sys.argv[3]) if len(sys.argv) > 3 else 96
WORK = os.environ.get("LOOK", "")  # set it to render only the first picture
WIDE, TALL, DEEP = 6.2, 3.3, 0.50

stage(SAMPLES, film="AgX", look="AgX - High Contrast")
bow = lambda t: math.sin(math.pi * t)
words = [
    *line("DESTROY", -2.95, 2.95, lambda t: 0.17 + 0.15 * bow(t), lambda t: 1.72 + 0.22 * abs(2 * t - 1)),
    *line("THAT", -2.93, -0.62, lambda t: -0.80 - 0.05 * t, lambda t: 1.24),
]
great = list(line("SEA", -0.52, 2.86, lambda t: -1.34 + 0.08 * bow(t), lambda t: 2.42 - 0.10 * t))
old = build("words", words, DEEP, 0.80, WIDE, TALL)
old.data.materials.append(stone())
grow(old, bare=lambda p: p.z < 0.02 and p.x < -0.5)
water = build("great", great, DEEP * 0.8, 0.85, WIDE, TALL)
water.data.materials.append(sea())
bubbles(water)

view(size=TALL, height=-0.16, turn=0.05, wide=WIDE / TALL, lens=60)
os.makedirs(OUT, exist_ok=True)
for name, phase in (("title", 0.0), ("light1", 0.55), ("light2", 1.1)):
    waves(scale=1.5, strength=2.4, rest=0.5, phase=phase)
    shoot(os.path.join(OUT, name + ".png"), HEIGHT)
    if WORK:
        break
