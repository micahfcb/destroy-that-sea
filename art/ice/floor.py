"""The ground of the ice sea: gravel under patches of snow. It repeats without a seam. Alpha is the height."""
import os

import numpy as np

import studio
from paint import edge, ramp, srgb
from seabed import pairs, scatter, shade, waves
from sdf import F, mix, smooth

N = 512  # as in seabed


def make(folder, quality=62):
    broad, middle, fine, grain = waves(N, 1, 6, 51), waves(N, 4, 18, 52), waves(N, 16, 70, 53), waves(N, 60, 230, 54)
    small, a = scatter(N, 1500, 5, 55, .6)
    large, b = scatter(N, 150, 14, 56, .5)
    stones = np.maximum(small, large * .9)
    rng = np.random.default_rng(57)
    tone = np.where(large * .9 > small, rng.random(151)[b], rng.random(1501)[a])
    flat = lambda v, *stops: ramp(np.clip(v, 0, 1).reshape(-1), *stops).reshape(N, N, 3)
    ground = flat(.42 + .20 * middle + .16 * grain, (0, 0x3d5a80), (.5, 0x7893b4), (1, 0xa9bfd2))
    gravel = flat(tone, (0, 0x35507a), (.35, 0x6f8db4), (.6, 0x9fb6cc), (.8, 0x7fc4dc), (1, 0xd8e6ee))
    top = np.clip(stones / max(np.percentile(stones[stones > 0], 92), 1), 0, 1)
    color = np.where((stones > .4)[..., None], gravel * (.60 + .44 * top)[..., None], ground)
    height = stones + broad * 3 + fine * .8 + grain * .4
    # Snow lies in the low places first and is blown into soft ripples.
    m = edge(broad * .7 + .45 * middle + .10 * fine - .015 * stones, .06, .10)
    y = np.mgrid[0:N, 0:N][0] / N
    ripple = np.sin(2 * np.pi * (y * 9 + .35 * middle + .5 * broad))
    snow = flat(.70 + .10 * ripple + .14 * fine + .10 * grain, (0, 0x9fc4e6), (.55, 0xe2f1fb), (1, 0xffffff))
    color, height = mix(color, snow, m[..., None]), mix(height, 9 + ripple * 1.6 + fine * 1.2 + broad * 3, m)
    color = np.clip(color * shade(height)[..., None], 0, 1)
    level = (height - height.min()) / np.ptp(height)
    studio.save(os.path.join(folder, "ice-floor.webp"), np.concatenate([srgb(color), pairs(level)[..., None]], -1), "WEBP", quality)
