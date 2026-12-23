"""The ground of the candy sea: cocoa crumbs and chocolate chips, sugar in the hollows, poured icing in patches with sprinkles on it.
It repeats without a seam. Alpha is the height."""
import os

import numpy as np

import studio
from paint import edge, hexed, ramp, srgb
from seabed import pairs, scatter, shade, waves
from sdf import mix, smooth

N = 512  # as in seabed


def make(folder, quality=60):
    broad, middle, fine, grain = waves(N, 1, 5, 71), waves(N, 4, 16, 72), waves(N, 16, 70, 73), waves(N, 70, 250, 74)
    flat = lambda v, *stops: ramp(np.clip(v, 0, 1).reshape(-1), *stops).reshape(N, N, 3)
    crumb, a = scatter(N, 1700, 4.5, 75, .7)
    chip, b = scatter(N, 120, 12, 76, .55)
    rng = np.random.default_rng(77)
    color = flat(.45 + .2 * middle + .2 * grain, (0, 0x4a2216), (.5, 0x84462a), (1, 0xb8744a))
    for h, name, count, low in ((crumb, a, 1701, .72), (chip, b, 121, .5)):
        tone = flat(rng.random(count)[name], (0, 0x3a180e), (.45, 0x7a3c22), (.75, 0xa8623a), (.9, 0xe8c090), (1, 0xffe9cc))
        top = np.clip(h / max(np.percentile(h[h > 0], 90), 1), 0, 1)
        color = np.where((h > .4)[..., None], tone * (low + (1.1 - low) * top)[..., None], color)
    height = np.maximum(crumb, chip) + broad * 3 + fine

    # Sugar has blown into the hollows. Single crystals in it are bright.
    m = edge(.75 * broad + .5 * middle + .14 * fine - .02 * height, .12, .16)
    sugar = flat(.62 + .12 * fine + .32 * grain, (0, 0xd8a08c), (.5, 0xffe2cc), (1, 0xffffff))
    color, height = mix(color, sugar, (m * .92)[..., None]), mix(height, 6 + fine * 1.5 + grain * 1.2, m)

    # Large bright patches would show the repeat, so those are pieces of their own (candyReef.ts).
    # Icing: it was poured, so its border is round, thick and casts a line of shade.
    stick, c = scatter(N, 420, 5.5, 78, .3)
    candy = flat(rng.random(421)[c], (0, 0xff2f6e), (.3, 0xffb428), (.5, 0x24d8a0), (.7, 0xffffff), (1, 0x8a4af0))
    for seed, code, level in ((81, 0xfff0dc, .56), (82, 0xe03464, .98)):
        f = .9 * waves(N, 2, 6, seed) + .16 * middle
        m, lip = edge(f, level, .025), smooth(level, level + .22, f)
        ring = np.exp(-((f - level + .03) / .05) ** 2) * (1 - m)
        skin = hexed(code) * (.80 + .20 * lip + .05 * fine)[..., None]
        skin = np.where(((stick > .8) & (lip > .6))[..., None], candy, skin)
        color = mix(color * (1 - .55 * ring)[..., None], skin, m[..., None])
        height = mix(height, 13 + 5 * lip + np.where(lip > .6, stick, 0), m)
    color = np.clip(color * shade(height)[..., None], 0, 1)
    level = (height - height.min()) / np.ptp(height)
    studio.save(os.path.join(folder, "candy-floor.webp"), np.concatenate([srgb(color), pairs(level)[..., None]], -1), "WEBP", quality)
