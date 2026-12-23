"""What all animals share: a body from a profile, fins from two edges, eyes that move, lids that close.

Every corner of an animal carries four numbers for `swimming` in build/bend.ts, packed so that they fit from -1 to 1:
jaw, fin, half of (1 eye, 2 lid, below 0.5: light of its own / 2.5), trail (below 0: behind the wave).
"""
import sys
from sculpt import *
from studio import lin
from wrap import Loft, parts, wrap
import bake

def rig(jaw=0, fin=0, part=0, trail=0, light=0):
    """Numbers for the corners of a loft. Each is a number or a function of the places."""
    f = lambda v, p: v(p) if callable(v) else v
    def make(p): o = np.zeros((len(p), 4), F); o[:, 0], o[:, 1], o[:, 3] = f(jaw, p), f(fin, p), f(trail, p); o[:, 2] = (f(part, p) if part else f(light, p) * 0.4) / 2; return o
    return make

class Beast:
    def __init__(self, name): self.name, self.s, self.l = name, Sculpt(), []
    def part(self, name, make, *loft, **more):
        """Sculpts with `make(s)` and puts loops around what it made."""
        a = len(self.s.rows); make(self.s); self.l.append(Loft(name, self.s.only(a, len(self.s.rows)), *loft, **more))
    def trunk(self, rows, mat, flat=0.92, k=0.0):
        """rows: (z, y, half height). flat: width through height."""
        c = curve(rows, 90); z, y, r = c[:, 0], c[:, 1], np.maximum(c[:, 2], 0.004); t = np.linspace(0, 1, 90)
        self.s.add(tube(np.stack([np.zeros(90), y, z], 1), lambda u: np.interp(u, t, r), 90, flat, (1, 0, 0)), mat, k)
    def fin(self, name, front, back, across=(1, 0, 0), thick=0.05, mat="fin", rings=9, sides=8, both=False, rig=None, zoom=1.0, root=0.06):
        """A blade between a front and a back edge: thick in front of the middle, sharp behind."""
        a, b = curve(front, 14), curve(back, 14); mid = (a + b) / 2; way = norm(np.gradient(mid, axis=0)); chord = a - b; half = length(chord - way * dot(chord, way)[:, None]) / 2; half = np.maximum(half, 0.006); half[-1] *= 0.5
        t = np.linspace(0, 1, 14); wide = lambda u: np.interp(u, t, half); mean = float(half.mean()); f = thick / 2 / mean
        row = len(self.s.rows); self.s.add(tube(mid, wide, 26, f, across), mat); start = mid[0] - way[0] * root
        self.l.append(Loft(name, self.s.only(row, len(self.s.rows)), [mid[0], *mid[1:-1:3], mid[-1]], [0, *np.linspace(.12, .86, rings - 4), .94, .985, 1], sides, (lambda u: wide(u) * 1.5, lambda u: wide(u) * f * 2.0), across, (False, True), both=both, rig=rig, zoom=zoom, reach=max(thick * .3, .006), even=not both))
    def eye(self, at, r, look, cover=0.36, lid="lid", side=12, under=0, roll=0):
        """A ball that turns and a lid that closes. Only the left one, the right one is its mirror.
        roll: turns the upper lid around the look. Above 0 its outer end hangs lower, which looks kind, below 0 it looks angry."""
        at, look = vec(*at), norm(vec(*look)); self.eye_at, self.eye_look, self.eye_r = at, look, r
        self.part("eye", lambda s: s.add(ball(at, r), "eye"), [at - look * r * .3, at + look * r * .98], [0, .3, .55, .75, .9, 1], side, (r * 1.5, r * 1.5), (0, 1, 0), (False, True), both=True, rig=rig(part=1), zoom=2.2, reach=r * .1)
        up = norm(vec(0, 1, 0) - look * look[1]); n = norm(up - look * cover); n = n * np.cos(roll) - np.cross(look, n) * np.sin(roll) + look * dot(look, n) * (1 - np.cos(roll)); R = r * 1.10
        def make(s):
            with s.group(): s.add(ball(at, R), lid); s.cut(ball(at, r * .98), "dark"); s.cut(plane(at + n * r * .02, n), "dark", r * .05)
        self.part("lid", make, [at + n * R * .8, at + n * r * .03], [0, .25, .5, .7, .85, .95, 1], side + 2, (R * 1.4, R * 1.4), look, (True, True), both=True, rig=rig(part=2), hollow=True, zoom=1.0, reach=r * .1, level=-n)
        if not under: return
        # The lower lid does not move. With it the eye sits in the head and not on it.
        n = -norm(up + look * under); R = r * 1.085
        def low(s):
            with s.group(): s.add(ball(at, R), lid); s.cut(ball(at, r * .98), "dark"); s.cut(plane(at + n * r * .02, n), "dark", r * .05)
        self.part("low", low, [at + n * R * .8, at + n * r * .03], [0, .35, .7, .92, 1], side, (R * 1.4, R * 1.4), look, (True, True), both=True, rig=rig(trail=-.02), hollow=True, zoom=.8, reach=r * .1, level=-n)
    def finish(self, folder, paint, size=512, quality=80, shade=0.10, keep=False, press=False):
        w = wrap(self.l, self.s, size); c, r = bake.maps(w, self.s, paint, size, shade=shade, dark=.5); net = parts(w, self.name); net[0]["images"] = (bake.picture(c, quality), bake.picture(bake.half(r), 82, False))
        if keep: return net
        print("  kB", bake.glb(f"{folder}/{self.name}.glb", net, press=press) // 1024)

def atlas(folder, name, models, size, quality=82, shade=.10, press=False):
    """Several small models with one picture. models: (beast, paint, x, y, side) with the place of each in the picture."""
    color, relief = np.zeros((size, size, 4), F), np.zeros((size, size, 4), F); relief[:] = (.5, .5, 1, 1); net = []
    for b, paint, x, y, side in models:
        w = wrap(b.l, b.s, side); c, r = bake.maps(w, b.s, paint, side, shade=shade, dark=.5); color[y:y + side, x:x + side], relief[y:y + side, x:x + side] = c, r
        w.uv = (w.uv * side + vec(x, y)) / size; new = parts(w, b.name)
        for d in new: d["like"] = models[0][0].name
        net += new
    net[0].pop("like"); net[0]["images"] = (bake.picture(color, quality), bake.picture(bake.half(relief), 84, False)); print("  kB", bake.glb(f"{folder}/{name}.glb", net, press=press) // 1024)

def eye_paint(b, p, white, iris, dark=(0.004, 0.004, 0.007), size=0.62, pupil=0.32, slit=1.0, ring=0.05):
    """Crisp eye: white, a deep iris with a bright lower half, a pupil and two lights."""
    p = p * np.where(p[:, :1] < 0, vec(-1, 1, 1), vec(1, 1, 1)); d = norm(p - b.eye_at); x = norm(np.cross((0, 1, 0), b.eye_look)); y = np.cross(b.eye_look, x); u, v, f = d @ x, d @ y, d @ b.eye_look; a = np.arccos(clamp(f, -1, 1)); q = np.hypot(u / slit, v)
    ang = np.arctan2(v, u); fiber = 0.78 + 0.22 * noise(np.stack([np.cos(ang) * 7, np.sin(ang) * 7, a * 2], -1).astype(F), 0.5, 3)
    c = np.tile(white, (len(p), 1)); i = iris * ((0.45 + 1.5 * smooth(0.5, -0.9, v / size)) * fiber)[:, None]; c = np.where((a < size)[:, None], i, c); c = np.where((np.abs(a - size) < ring)[:, None], iris * 0.12, c); c = np.where(((q < np.sin(pupil)) & (f > 0))[:, None], vec(*dark), c)
    for (su, sv), s in (((-0.24, 0.30), 0.13), ((0.20, -0.20), 0.06)): c = np.where((np.hypot(u - su, v - sv) < s)[:, None] & (f > 0)[:, None], vec(1, 1, 1), c)
    return c * (0.5 + 0.5 * smooth(0.75, 0.2, v))[:, None]
