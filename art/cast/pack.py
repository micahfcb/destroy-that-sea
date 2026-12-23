"""The last step for the sea animals and boats: three shapes, two maps, packed small. The alpha of the color map says what shines (`mask: "glow"`)."""
from beast import *

def rings(top, end, *places):
    """Shares for a loft that runs from z = top to z = end, for rings at these places."""
    return [(top - z) / (top - end) for z in places]

def pack(b, folder, paint, size, quality=80, shade=.10, relief=82, plain=()):
    """plain: parts whose surface has no relief of its own."""
    for l in b.l: l.s.skin = None if l.name in plain else b.s.skin
    w = wrap(b.l, b.s, size); c, r = bake.maps(w, b.s, paint, size, shade=shade, dark=.5); net = parts(w, b.name, mid=True)
    net[0]["images"] = (bake.picture(c, quality), bake.picture(bake.half(r), relief, False)); print("  kB", bake.glb(f"{folder}/{b.name}.glb", net, press=True) // 1024, "maps", [len(i) // 1024 for i in net[0]["images"]])

def segment(p, a, e):
    """Distance to a line from a to e, and the share along it."""
    a, e = vec(*a), vec(*e); t = clamp(((p - a) @ (e - a)) / dot(e - a, e - a)); return length(p - (a + (e - a) * t[:, None])), t

def gouges(p, lines, wide=.012):
    """Old scratches: 0 to 1, deepest in the middle of each line. lines: (from, to)."""
    o = np.zeros(len(p), F)
    for a, e in lines: d, t = segment(p, a, e); o = np.maximum(o, smooth(wide, 0, d) * np.sin(np.pi * clamp(t, .06, .94)))
    return o
