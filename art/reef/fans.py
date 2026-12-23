"""Fans: lace in the current."""
import numpy as np

import grow
from forge import Sculpt, model
from light import sheet
from mesh import Surface
from paint import ramp
from sdf import carve, cells, limbs, noise, smooth


@model("fan", near=0, far=0, pixels=320, look="leaf")
def fan():
    """A lace of fine twigs in one plane, with skin between them, bent like a sail."""
    bend = lambda x, z: .20 * np.sin(x * 1.5 + .4) + .05 * np.sin(z * 2.2 + x)

    def shell(rng, n):
        a, r = rng.uniform(-1.15, 1.15, n), np.sqrt(rng.uniform(.06, 1, n))
        r = r * (1.62 + .16 * np.sin(a * 5) + .10 * np.sin(a * 11 + 1))
        return np.stack([np.sin(a) * r * .92, a * 0, np.cos(a) * r + .05], 1)
    p, parent = grow.reach_for(shell(np.random.default_rng(4), 2400), [(0, 0, -.12)], .04, .22, .045, (0, 0, .04), 4)
    p = grow.soften(p, parent, 1)
    p[:, 1] = bend(p[:, 0], p[:, 2])
    r, ends = grow.thickness(parent, .0125, 3.0, .075)
    far = grow.to_tip(p, parent)
    i = np.flatnonzero(parent >= 0)
    a, b, ra, rb, fa, fb = p[parent[i]], p[i], r[parent[i]], r[i], far[parent[i]], far[i]
    s = Surface(*carve(lambda q: limbs(q, a, b, ra, rb, .008, reach=.30)[0], (-1.8, -.45, -.14), (1.8, .45, 2.05), .0085, slack=2.)).whole()
    # Flat, because the light mesh is a sheet.
    middle = bend(s.p[:, 0], s.p[:, 2])
    s.p[:, 1] = middle + (s.p[:, 1] - middle) * .45
    s.shade()
    out = np.clip(np.hypot(s.p[:, 0], s.p[:, 2]) / 1.7, 0, 1)
    bump = 1 - smooth(.1, .5, cells(s.p, .035, 2)[0])
    color = ramp(np.clip(out + .12 * noise(s.p, .4, 1) + .12 * (bump - .5), 0, 1), (0, 0x4a1068), (.40, 0xc21f7c), (.80, 0xff5f8c), (1, 0xffc9ae))

    def light(across, up):
        def place(u, v):
            t, x = .0 + v ** .8, u * 2 - 1
            w = 1.20 * x * smooth(-.35, .75, t)
            reach = 1.86 * t
            q = np.stack([np.sin(w) * reach + x * .10 * (1 - t), 0 * t, np.cos(w) * reach - .12], -1)
            q[:, 1] = bend(q[:, 0], q[:, 2])
            return q
        m = sheet(place, across, up)
        m.uv = m.p[m.tri][:, :, [0, 2]]
        return m
    return Sculpt(s, color, reach=.05, shade=.30, ground=False, near=light(9, 7), far=light(5, 3), cut=True)
