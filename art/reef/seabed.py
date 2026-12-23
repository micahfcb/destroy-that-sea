"""Tiling pictures of the sea floor: color with the height in alpha, and relief. Plus one mask that says where which floor lies."""
import os

import numpy as np

import studio
from leaf import dent
from paint import edge, hexed, lay, ramp, srgb
from sdf import F, mix, smooth

N = 512


def waves(size, low, high, seed, stretch=(1., 1.)):
    """Noise that repeats at its borders, from waves that fit `low` to `high` times into the picture. Mean 0, about -1 to 1."""
    rng = np.random.default_rng(seed)
    f = np.fft.fftfreq(size) * size
    k = np.hypot(f[:, None] * stretch[1], f[None] * stretch[0])
    band = smooth(low * .7, low, k) * (1 - smooth(high, high * 1.4, k)) / np.maximum(k, 1)
    a = np.fft.ifft2(np.fft.fft2(rng.normal(size=(size, size))) * band).real
    return (a / a.std() / 2.2).astype(F)


def scatter(size, count, radius, seed, squash=.7):
    """Pebbles and shell pieces: height of each bump, and which one it is (0: none). Repeats at the borders."""
    rng = np.random.default_rng(seed)
    height, name = np.zeros((size, size), F), np.zeros((size, size), int)
    for i in range(1, count + 1):
        r = radius * rng.uniform(.5, 1.4) ** 1.5
        x, y, a, s = rng.uniform(0, size), rng.uniform(0, size), rng.uniform(0, 3.14), rng.uniform(squash, 1)
        k = int(r * 1.6) + 2
        yy, xx = np.mgrid[-k:k + 1, -k:k + 1]
        fx, fy = xx - x % 1, yy - y % 1
        u, v = (fx * np.cos(a) + fy * np.sin(a)) / r, (fy * np.cos(a) - fx * np.sin(a)) / r / s
        w = np.abs(u) ** 2.4 + np.abs(v) ** 2.4
        h = np.sqrt(np.maximum(1 - w, 0)) * r * .7
        iy, ix = (yy + int(y)) % size, (xx + int(x)) % size
        over = h > height[iy, ix]
        height[iy, ix] = np.where(over, h, height[iy, ix])
        name[iy, ix] = np.where(over, i, name[iy, ix])
    return height, name


def flat(a, *stops):
    return ramp(np.clip(a, 0, 1).reshape(-1), *stops).reshape(*a.shape, 3)


def ripples(seed):
    """Long wind-blown lines that fork here and there."""
    f = np.fft.fftfreq(N) * N
    rng = np.random.default_rng(seed)
    kx, ky = f[None] / 1.0, f[:, None]
    k2 = ((ky / 13) ** 2 + (kx / 13) ** 2)
    linear = .35 - (1 - k2) ** 2 * 1.4 - .32 * (kx / 13) ** 2
    u = rng.normal(size=(N, N)) * .3
    for _ in range(300):
        u = np.fft.ifft2(np.fft.fft2(u - .5 * u ** 3) / (1 - .5 * linear)).real
    return (u / np.percentile(np.abs(u), 97)).clip(-1.1, 1.1).astype(F)


def sand():
    r, broad, grain = ripples(5), waves(N, 1, 5, 1), waves(N, 60, 250, 2)
    crest = np.sign(r) * np.abs(r) ** .8
    height = crest * 3.4 + broad * 5 + grain * .28
    stones, name = scatter(N, 90, 2.6, 8)
    color = flat(.52 + .20 * crest + .10 * broad + .10 * grain, (0, 0xb98a63), (.45, 0xe6bf8c), (.8, 0xf9dfae), (1, 0xfff1cf))
    # Dark heavy grains gather in the troughs.
    color = mix(color, hexed(0x9a7a72), (edge(-crest + .5 * grain + .4 * broad, .95, .12) * .5)[..., None])
    tone = np.random.default_rng(4).random(91)[name]
    color = np.where((stones > .3)[..., None], flat(tone, (0, 0xc98f7a), (.5, 0xf6e6d0), (1, 0xb8a0b4)), color)
    return color, height + stones


def shells():
    broad, grain = waves(N, 2, 9, 11), waves(N, 40, 220, 12)
    small, a = scatter(N, 900, 3.6, 13, .6)
    large, b = scatter(N, 120, 11, 14, .5)
    color = flat(.45 + .22 * broad + .14 * grain, (0, 0x9c7565), (.5, 0xd9b08a), (1, 0xf7dcb4))
    rng = np.random.default_rng(6)
    for h, name, count in ((small, a, 901), (large, b, 121)):
        tone = rng.random(count)[name]
        c = flat(tone, (0, 0x8a6f84), (.25, 0xc77f70), (.5, 0xf3d3b0), (.75, 0xfff4e2), (1, 0xf0a08c))
        top = np.clip(h / max(np.percentile(h[h > 0], 90), 1), 0, 1)
        color = np.where((h > .4)[..., None], c * (.62 + .42 * top)[..., None], color)
    height = broad * 5 + grain * .5 + np.maximum(small, large * .9)
    return color, height


def floor():
    """Old reef rock, worn flat: plates with cracks between them, crusts in crisp patches."""
    rng = np.random.default_rng(21)
    at = rng.uniform(0, N, (46, 2))
    y, x = np.mgrid[0:N, 0:N].astype(F)
    bend = (waves(N, 3, 14, 22) * 16, waves(N, 3, 14, 23) * 16)
    d = np.sort(np.stack([np.hypot((x + bend[0] - a + N / 2) % N - N / 2, (y + bend[1] - b + N / 2) % N - N / 2) for a, b in at], -1), -1)
    crack = smooth(0, 9, d[..., 1] - d[..., 0])
    broad, fine, grain = waves(N, 2, 7, 24), waves(N, 12, 60, 25), waves(N, 60, 240, 26)
    pits, _ = scatter(N, 420, 5, 27)
    height = crack * 13 + broad * 7 + fine * 2.6 + grain * .4 - pits * .9
    color = flat(.12 + .42 * crack + .20 * broad + .12 * fine + .05 * grain - .04 * pits, (0, 0x33285a), (.3, 0x68507f), (.6, 0xa27d92), (.85, 0xd8ab98), (1, 0xf6d3b4))
    for code, seed, at_level in ((0xd9487c, 31, .62), (0x2f9a86, 33, .50), (0xf08a55, 35, .80)):
        f = waves(N, 2, 40, seed) * 1.1
        m = edge(f, at_level, .05) * crack
        color = mix(color, hexed(code) * (.75 + .3 * fine)[..., None].clip(0, 1.3), (m * .85)[..., None])
        height = height + m * 1.5
    return color, height


def shade(height):
    """Soft shade of hollows, from the difference to the blurred height."""
    f = np.fft.fftfreq(N) * N
    k2 = f[:, None] ** 2 + f[None] ** 2
    out = 1
    for wide, power in ((4, .055), (14, .03)):
        soft = np.fft.ifft2(np.fft.fft2(height) * np.exp(-k2 * (wide / N * 3.14) ** 2)).real
        out = out * np.clip(1 + (height - soft) * power, .45, 1.12)
    return out.astype(F)


def pairs(level, steps=20):
    """The height only says where sand lies first, so it may be coarse. The format keeps it without loss, and fine heights would weigh more than the colors."""
    two = level.reshape(N // 2, 2, N // 2, 2).mean((1, 3))
    return np.maximum(np.round(np.repeat(np.repeat(two, 2, 0), 2, 1) * steps) / steps, 2 / 255)


def make(folder, quality=54):
    for name, (color, height) in dict(sand=sand(), shells=shells(), rock=floor()).items():
        color = np.clip(color * shade(height)[..., None], 0, 1)
        level = (height - height.min()) / np.ptp(height)
        studio.save(os.path.join(folder, f"seabed-{name}.webp"), np.concatenate([srgb(color), pairs(level)[..., None]], -1), "WEBP", quality)
        if name != "shells":  # too fine for a relief of their own
            studio.save(os.path.join(folder, f"seabed-{name}-relief.webp"), dent(height, .35, True), "WEBP", quality)
    # Red: shells instead of sand. Green: bare rock. Blue: broad light and dark. They repeat with a length that does not fit the tiles.
    m = np.stack([smooth(-.1, .8, waves(256, 2, 9, 41)), smooth(.35, .75, waves(256, 2, 12, 42)), np.clip(.5 + .5 * waves(256, 1, 6, 43), 0, 1)], -1)
    # Small, but kept without loss (100): packed, its colors shift in squares, and straight edges showed in the sand.
    studio.save(os.path.join(folder, "seabed-mask.webp"), m.reshape(128, 2, 128, 2, 3).mean((1, 3)), "WEBP", 100)
