"""The ground of the candy sea: cocoa crumbs and chocolate chips, sugar in the hollows, loose sprinkles.
It repeats without a seam. Alpha is the height."""
import os

import numpy as np

import studio
from paint import edge, ramp, srgb
from seabed import pairs, scatter, shade, waves
from sdf import mix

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
    m = edge(.9 * broad + .3 * middle + .08 * fine - .012 * height, .34, .26)
    sugar = flat(.62 + .12 * fine + .32 * grain, (0, 0xa8683e), (.5, 0xdca67a), (1, 0xffe8cc))
    color, height = mix(color, sugar, (m * .92)[..., None]), mix(height, 6 + fine * 1.5 + grain * 1.2, m)

    # Loose sprinkles. Large bright patches would show the repeat, so the poured icing is made of single pieces (candyReef.ts).
    stick, c = scatter(N, 70, 4.5, 78, .3)
    candy = flat(rng.random(71)[c], (0, 0xff2f6e), (.3, 0xffb428), (.5, 0x24d8a0), (.7, 0xfff0dc), (1, 0x8a4af0))
    color, height = np.where((stick > .6)[..., None], candy, color), height + stick * 1.5
    color = np.clip(color * shade(height)[..., None], 0, 1)
    level = (height - height.min()) / np.ptp(height)
    studio.save(os.path.join(folder, "candy-floor.webp"), np.concatenate([srgb(color), pairs(level)[..., None]], -1), "WEBP", quality)
