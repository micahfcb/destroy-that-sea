"""Leaves as bent ribbons: few triangles, a painted tile, and normals that round them."""
import numpy as np

from sdf import F, smooth


def ribbon(at, way, out, long, wide, steps, uv, droop=.5, twist=0., wave=0., fold=.0, shape=None, turns=1., roll=0.):
    """One leaf. It starts at `at` toward `way`, then bends toward `out`.

    uv: (left, bottom, right, top) in the tile, the root is at the bottom. shape(t): width along the leaf, 0 to 1.
    roll: how far the leaf is turned around its own line, twist: how much more at its tip. fold: how far the middle lies behind the edges, as a share of the width. 0 makes the leaf one quad wide.
    Returns p, n, uv as triangle corners.
    """
    at, way, out = (np.asarray(v, F) for v in (at, way, out))
    t = np.linspace(0, 1, steps + 1).astype(F)
    way = way / np.linalg.norm(way)
    heading = way[None] * (1 - droop * t[:, None]) + out[None] * (droop * t[:, None] * 1.4)
    heading = heading / np.linalg.norm(heading, axis=1, keepdims=True)
    line = at + np.concatenate([[np.zeros(3)], np.cumsum((heading[1:] + heading[:-1]) / 2 * long / steps, 0)])
    side = np.cross(heading, np.array([0, 0, 1.]) if abs(way[2]) < .9 else out)
    side = side / np.maximum(np.linalg.norm(side, axis=1, keepdims=True), 1e-6)
    face = np.cross(side, heading)
    a = roll + twist * t
    side, face = side * np.cos(a)[:, None] + face * np.sin(a)[:, None], face * np.cos(a)[:, None] - side * np.sin(a)[:, None]
    line = line + face * (wave * wide * np.sin(t * 6.283 * turns))[:, None]
    width = wide * .5 * (shape(t) if shape else (1 - t ** 3))
    across = (-1, 0, 1) if fold else (-1, 1)
    rows, nrm, tex = [], [], []
    for x in across:
        rows.append(line + side * (x * width)[:, None] + face * (fold * width * abs(x))[:, None])
        nrm.append(face * 1. + side * (-x * (.35 + fold)))
        tex.append(np.stack([np.full(len(t), uv[0] + (uv[2] - uv[0]) * (x + 1) / 2), uv[1] + (uv[3] - uv[1]) * t], 1))
    rows, nrm, tex = (np.stack(v, 1).astype(F) for v in (rows, nrm, tex))
    nrm /= np.linalg.norm(nrm, axis=-1, keepdims=True)
    pick = []
    for i in range(steps):
        for j in range(len(across) - 1):
            pick += [(i, j), (i, j + 1), (i + 1, j + 1), (i, j), (i + 1, j + 1), (i + 1, j)]
    i, j = np.array(pick).T
    return dict(p=rows[i, j], n=nrm[i, j], uv=tex[i, j])


def stalk(line, r, sides, uv):
    """A tube along places (n, 3) with thickness r (n,)."""
    line, r = np.asarray(line, F), np.asarray(r, F)
    way = np.gradient(line, axis=0)
    way /= np.linalg.norm(way, axis=1, keepdims=True)
    side = np.cross(way, [.3, 1, .1])
    side /= np.linalg.norm(side, axis=1, keepdims=True)
    face = np.cross(way, side)
    a = np.arange(sides + 1) / sides * 6.283
    n = side[:, None] * np.cos(a)[None, :, None] + face[:, None] * np.sin(a)[None, :, None]
    p = line[:, None] + n * r[:, None, None]
    t = np.linspace(0, 1, len(line))
    tex = np.stack(np.broadcast_arrays(uv[0] + (uv[2] - uv[0]) * (a / 6.283)[None], uv[1] + (uv[3] - uv[1]) * t[:, None]), -1)
    pick = []
    for i in range(len(line) - 1):
        for j in range(sides):
            pick += [(i, j), (i, j + 1), (i + 1, j + 1), (i, j), (i + 1, j + 1), (i + 1, j)]
    i, j = np.array(pick).T
    return dict(p=p[i, j].astype(F), n=n[i, j].astype(F), uv=tex[i, j].astype(F))


def bunch(parts):
    return {k: np.concatenate([p[k] for p in parts]) for k in ("p", "n", "uv")}


def dent(height, strength=1., wrap=False):
    """A normal map from heights, measured in pixels. The bottom row comes first."""
    if wrap:
        dx, dy = ((np.roll(height, -1, a) - np.roll(height, 1, a)) / 2 for a in (1, 0))
    else:
        dy, dx = np.gradient(height)
    n = np.stack([-dx * strength, -dy * strength, np.ones_like(height)], -1)
    return (n / np.linalg.norm(n, axis=-1, keepdims=True) * .5 + .5).astype(F)
