"""Color for sculpts. Hex colors are what the eye sees; all mixing happens in linear light."""
import numpy as np
from sdf import F, mix, smooth


def hexed(code):
    """0xff8844 as three linear numbers."""
    c = np.array([(code >> s & 255) / 255 for s in (16, 8, 0)], F)
    return np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4).astype(F)


def srgb(linear):
    linear = np.clip(linear, 0, 1)
    return np.where(linear <= .0031308, linear * 12.92, 1.055 * np.power(linear, 1 / 2.4) - .055).astype(F)


def flat(n, code):
    return np.tile(hexed(code), (n, 1))


def ramp(t, *stops):
    """Color along t from (place, hex) stops."""
    at = [s[0] for s in stops]
    c = np.array([hexed(s[1]) for s in stops])
    return np.stack([np.interp(t, at, c[:, i]) for i in range(3)], 1).astype(F)


def lay(color, over, mask):
    """Lays a color (hex or an array) over another where the mask is 1."""
    over = hexed(over)[None] if isinstance(over, int) else over
    return mix(color, over, np.clip(mask, 0, 1)[:, None])


def edge(value, at, soft=.02):
    """A crisp border of growth: 0 below `at`, 1 above it."""
    return smooth(at - soft, at + soft, value)


def shaded(color, shade, tint=0x6a5fae, deep=.9):
    """Shade that is a color, not black: closed places turn rich and cool. shade: 1 open, 0 closed."""
    s = np.clip(shade, 0, 1)[:, None] ** 1.2
    dark = color * hexed(tint)[None] * .8
    return mix(color, mix(dark, color, s), deep)
