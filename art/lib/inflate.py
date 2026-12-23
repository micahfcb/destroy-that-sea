"""Blows a flat outline up like a soft body, so that lettering looks sculpted instead of cut out."""
import numpy as np


def _around(u):
    out = np.zeros_like(u)
    out[1:-1, 1:-1] = u[1:-1, :-2] + u[1:-1, 2:] + u[:-2, 1:-1] + u[2:, 1:-1]
    return out


def _smooth(u, f, inside, odd, rounds):
    for n in range(rounds * 2):
        part = inside & (odd == (n & 1))
        u[part] = ((_around(u) + f) / 4)[part]


def _cycle(u, f, inside):
    h, w = u.shape
    odd = np.add.outer(np.arange(h), np.arange(w)) & 1
    if min(h, w) < 24:
        return _smooth(u, f, inside, odd, 40)
    _smooth(u, f, inside, odd, 3)
    rest = np.where(inside, f + _around(u) - 4 * u, 0)
    h2, w2 = h // 2, w // 2
    four = lambda a: a[: h2 * 2, : w2 * 2].reshape(h2, 2, w2, 2)
    small = np.zeros((h2, w2), np.float32)
    _cycle(small, four(rest).sum((1, 3)), four(inside).all((1, 3)))
    y, x = np.clip((np.arange(h) - 0.5) / 2, 0, h2 - 1.001), np.clip((np.arange(w) - 0.5) / 2, 0, w2 - 1.001)
    y0, x0 = y.astype(int), x.astype(int)
    b, a = (y - y0)[:, None], (x - x0)[None]
    more = (small[y0][:, x0] * (1 - a) + small[y0][:, x0 + 1] * a) * (1 - b) + (small[y0 + 1][:, x0] * (1 - a) + small[y0 + 1][:, x0 + 1] * a) * b
    u[inside] += more[inside]
    _smooth(u, f, inside, odd, 3)


def inflate(inside, rounds=7):
    """Height in pixels over each pixel of a mask. A disc becomes a half ball."""
    inside = inside.copy()
    inside[[0, -1]] = inside[:, [0, -1]] = False
    u = np.zeros(inside.shape, np.float32)
    for _ in range(rounds):
        _cycle(u, np.ones_like(u), inside)
    return np.sqrt(np.maximum(u, 0) * 4)


def fill(loops, shape):
    """A mask from closed outlines in pixels, by the even-odd rule."""
    h, w = shape
    crossings = np.zeros((h, w + 1), np.int32)
    for loop in loops:
        a = np.asarray(loop, np.float64)
        for (x0, y0), (x1, y1) in zip(a, np.roll(a, -1, 0)):
            if y0 == y1:
                continue
            low, high = sorted((y0, y1))
            rows = np.arange(max(0, int(np.ceil(low - 0.5))), min(h, int(np.ceil(high - 0.5))))
            x = x0 + (rows + 0.5 - y0) * (x1 - x0) / (y1 - y0)
            np.add.at(crossings, (rows, np.clip(np.ceil(x - 0.5), 0, w).astype(int)), 1)
    return (np.cumsum(crossings, 1)[:, :w] & 1).astype(bool)
