"""Three laser bars that take turns: the middle one is off, and that is the way through.
Usage: laser_rows.py ON.webp OFF.webp OUT.webp, with the two single bars that dev/obstacles.html renders."""
import sys
from PIL import Image

on, off = (Image.open(p).convert("RGBA") for p in sys.argv[1:3])
box = on.getbbox()
rows = Image.new("RGBA", on.size)
step = 61
for i, bar in enumerate((on, off, on)):
    part = bar.crop(box)
    rows.alpha_composite(part, ((on.width - part.width) // 2, on.height // 2 + (i - 1) * step - part.height // 2))
rows.save(sys.argv[3], quality=86, method=6)
