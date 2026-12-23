"""The ground of the robot sea: grey silt in which the works has lost its small parts. It repeats without a seam. Alpha is the height.
The game bends this picture a little, so nothing in it may be long and straight."""
import os

import numpy as np

import studio
from paint import hexed, ramp, srgb
from seabed import pairs, scatter, shade, waves
from sdf import mix, smooth

N = 512  # as in seabed
METRE = N / 4.8


def make(folder, quality=60):
    broad, middle, fine, grain = waves(N, 1, 5, 71), waves(N, 4, 16, 72), waves(N, 16, 70, 73), waves(N, 60, 230, 74)
    flat = lambda v, *stops: ramp(np.clip(v, 0, 1).reshape(-1), *stops).reshape(N, N, 3)
    y, x = np.mgrid[0:N, 0:N] + .5
    # Combed by the flow: long soft lines that run around the parts.
    comb = np.sin(2 * np.pi * (y / N * 14 + .5 * middle + .9 * broad))
    color = flat(.46 + .13 * middle + .07 * comb + .12 * grain, (0, 0x8a9a9c), (.5, 0xc8d2ce), (1, 0xf4f6ee))
    height = 5 + broad * 2.6 + comb * .8 + fine * .8 + grain * .4
    pebbles, a = scatter(N, 1100, 4.5, 75, .6)
    tone = np.random.default_rng(76).random(1101)[a]
    small = flat(tone, (0, 0x3c4a52), (.5, 0x9aa8aa), (.85, 0xa5806c), (1, 0xf0f4f0))
    m = (pebbles > .6) & (middle > -.05)
    color = np.where(m[..., None], small, color)
    height = np.where(m, height + pebbles * .7, height)
    rng = np.random.default_rng(77)
    silver, dark, copper, moss = hexed(0xe6eeec), hexed(0x9aa9ac), hexed(0xb47a5c), hexed(0x6a947a)
    for i in range(21):
        cx, cy, r, turn, kind = rng.random() * N, rng.random() * N, METRE * rng.uniform(.13, .34), rng.random() * 6.3, i % 5
        dx, dy = (x - cx + N / 2) % N - N / 2, (y - cy + N / 2) % N - N / 2
        u, v = dx * np.cos(turn) + dy * np.sin(turn), dy * np.cos(turn) - dx * np.sin(turn)
        d, w = np.hypot(u, v), np.arctan2(v, u)
        if kind == 0:      # a nut
            s = np.maximum(np.maximum(np.abs(u), np.abs(u * .5 + v * .866)), np.abs(u * .5 - v * .866)) - r
            s = np.maximum(s, r * .52 - d)
        elif kind == 1:    # a small gear
            s = np.maximum(d - r * (1.12 + .13 * np.clip(3 * np.sin(w * 9), -1, 1)), r * .36 - d)
        elif kind == 2:    # a round lid
            s = d - r
        elif kind == 3:    # a piece of plate with a broken corner
            s = np.maximum(np.maximum(np.abs(u) - r * 1.5, np.abs(v) - r * .9), (u + v * 1.3) - r * 1.5)
        else:              # a washer
            s = np.maximum(d - r * .8, r * .45 - d)
        base = (silver, copper, silver, dark, copper)[kind]
        lift = 7.5 * smooth(1., -3., s)
        if kind in (2, 3):
            lift += 1.4 * smooth(-3, -6, s) * -1 + 1.6 * smooth(1.5, -.5, np.abs(d - r * .55) - 1.5)
        # Silt has come over a part of it.
        out = smooth(1.2, -.4, s) * smooth(-.55, .05, middle * .5 + .55 * np.cos(w - turn * 2) * d / r + .42)
        skin = base * (.86 + .26 * np.sin(u * .9 + fine * 2)[..., None] * .4 + .25 * smooth(-3, 0, s)[..., None])
        skin = mix(skin, moss, (.55 * smooth(.1, .7, fine + middle * .6))[..., None])
        color = mix(color * (1 - .45 * smooth(6, 0, s) * (1 - out))[..., None], np.clip(skin, 0, 1), out[..., None])
        height = height + lift * out
    color = np.clip(color * shade(height)[..., None], 0, 1)
    level = np.clip((height - height.min()) / np.ptp(height), 0, 1)
    studio.save(os.path.join(folder, "robot-floor.webp"), np.concatenate([srgb(color), pairs(level)[..., None]], -1), "WEBP", quality)
