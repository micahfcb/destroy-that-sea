"""Makes public/models/swimmer-<look>.glb. Use: python swimmer.py <output folder> <look> [size of the maps]"""
import sys, time
import kid, kidrobot
from sculpt import *
from wrap import parts, wrap
import bake

def make(out, name, size=1024):
    t0, who = time.time(), kidrobot if name == "robot" else kid; s, look, lofts = who.build(name); w = wrap(lofts, s, size, gap=7)
    def paint(q, p, n, m, share, o): c, g, _ = who.paint(q, look, p, n, m, share, o); return c, g
    c, r = bake.maps(w, s, paint, size); m, share = np.zeros(len(w.p), I), np.zeros(len(w.p), F)
    for i, l in enumerate(lofts): k = w.own == i; _, m[k], share[k], _ = l.s.field(w.p[k], True)
    b, v = who.bones(s, look, w.p, m, share, np.array([l.name for l in lofts])[w.own])
    net = parts(w, "swimmer", dict(bone=b, weight=v)); net[0]["images"] = (bake.picture(c, 86), bake.picture(bake.half(r), 86, False)); kb = bake.glb(f"{out}/swimmer-{name}.glb", net, press=True); print("  kB", kb // 1024, "seconds", round(time.time() - t0))

if __name__ == "__main__": make(sys.argv[1], sys.argv[2], *map(int, sys.argv[3:]))
