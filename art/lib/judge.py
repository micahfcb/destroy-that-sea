"""The honest look at a model: the sculpt beside the finished game mesh, at the distances of play.

    judge.sheet(out, folder with models, file, names, sculpts)

One row for each model: sculpt in clay, game mesh in clay, then sculpt and game mesh at 4 m, game mesh at 10 m, far mesh at 25 m.
Seen as in the game: the swimmer's camera has 56 degrees and looks slightly down.
"""
import os
import tempfile

import bpy
import numpy as np

import forge
import mesh
import studio


def view(o, others, light, away, folder, name, cell):
    for x in others:
        x.hide_render = x is not o
    p = mesh.points(o)
    p = np.stack([p[:, 0], p[:, 1], p[:, 2]], 1) if o.rotation_mode != "QUATERNION" else np.array([o.matrix_world @ v.co for v in o.data.vertices])
    mid = (p.min(0) + p.max(0)) / 2
    front = p[:, 1].min()
    # Large things are seen whole.
    away = max(away, 1.05 * float(np.ptp(p, axis=0)[[0, 2]].max()) * (1 if away < 8 else 1.5 if away < 20 else 2.4))
    # Distance counts from the front of the model.
    eye = np.array([mid[0] + away * .25, front - away * .95, mid[2] + away * .26 + .2])
    path = os.path.join(folder, f"{name}.png")
    size = max(np.ptp(p[:, 0]), np.ptp(p[:, 2]) * cell[0] / cell[1]) * 1.15
    fov = min(56, np.degrees(2 * np.arctan(size / 2 / (away + np.ptp(p[:, 1]) * .3))))
    studio.show(path, [o], light, tuple(eye), tuple(mid), cell, 32, fov=max(fov, 5 if away > 15 else 14), sand=30)
    return studio.picture(path)


def sheet(out, file, names, sculpts=True, cell=(460, 400)):
    mesh.fresh()
    game = forge.open_file(file)
    tiles = []
    with tempfile.TemporaryDirectory() as folder:
        for n in names:
            made = sculpts and forge.MODELS[n]["make"]()
            # Leaves are made directly. For them, and with sculpts=False, the game mesh stands in for their sculpt.
            sculpt = game[n] if not made or isinstance(made, forge.Sheet) else forge.dense(n, made)[1]
            every = list(game.values()) + [sculpt]
            for o, light, away in ((sculpt, "clay", 4), (game[n], "clay", 4), (sculpt, "sun", 4), (game[n], "sun", 4), (game[n], "sun", 10), (game[f"{n}_far"], "sun", 25)):
                tiles.append(view(o, every, light, away, folder, f"{n}{len(tiles)}", cell))
            if sculpt is not game[n]:
                bpy.data.objects.remove(sculpt)
    studio.sheet(out, tiles, 6)
    print("judge", out, names, "| sculpt clay, game clay, sculpt 4 m, game 4 m, game 10 m, far 25 m", flush=True)
