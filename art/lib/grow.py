"""Branches that grow the way living things do: toward free space, thicker where more hangs on them."""
import numpy as np

F = np.float32


def reach_for(targets, start, step, sight, close, pull=(0, 0, .15), seed=0, limit=4000, wild=.08):
    """Grows a tree from `start` (k, 3) until it has come near every target. Returns places (n, 3) and the parent of each (or -1)."""
    rng = np.random.default_rng(seed)
    p = [np.asarray(s, F) for s in np.atleast_2d(start)]
    parent = [-1] * len(p)
    left = np.asarray(targets, F).copy()
    pull = np.asarray(pull, F)
    dist = np.stack([np.linalg.norm(left - q, axis=1) for q in p], 1)
    near, who = dist.min(1), dist.argmin(1)
    tried = set()
    while len(left) and len(p) < limit:
        ok = near < sight
        if not ok.any():
            ok = near <= near.min() + step
        new = []
        for w in np.unique(who[ok]):
            d = left[ok & (who == w)] - p[w]
            away = np.linalg.norm(d, axis=1)
            # Pulled to all sides at once a tip would stand still. Then it follows the nearest target alone.
            v = (d / np.maximum(away, 1e-6)[:, None]).sum(0) if w not in tried else d[away.argmin()]
            tried.add(w)
            v = v / max(np.linalg.norm(v), 1e-6) + pull + rng.normal(size=3) * wild
            new.append(((p[w] + v / max(np.linalg.norm(v), 1e-6) * step).astype(F), w))
        if not new:
            break
        for q, w in new:
            p.append(q)
            parent.append(int(w))
            d = np.linalg.norm(left - q, axis=1)
            closer = d < near
            near, who = np.where(closer, d, near), np.where(closer, len(p) - 1, who)
        stay = near > close
        left, near, who = left[stay], near[stay], who[stay]
    return np.array(p, F), np.array(parent)


def thickness(parent, tip, power=2.4, most=None):
    """How thick each place is: a branch carries as much as its twigs together."""
    load = np.zeros(len(parent))
    kids = np.bincount(parent[parent >= 0], minlength=len(parent))
    load[kids == 0] = tip ** power
    for i in range(len(parent) - 1, -1, -1):
        if parent[i] >= 0:
            load[parent[i]] += load[i]
    r = load ** (1 / power)
    return (np.minimum(r, most) if most else r).astype(F), kids == 0


def soften(p, parent, rounds=2):
    """Takes the corners out of the branches. Roots and tips stay."""
    p = p.copy()
    kids = np.bincount(parent[parent >= 0], minlength=len(parent))
    for _ in range(rounds):
        total = np.zeros_like(p)
        np.add.at(total, parent[parent >= 0], p[parent >= 0])
        ok = (parent >= 0) & (kids > 0)
        p[ok] = .5 * p[ok] + .25 * p[parent[ok]] + .25 * total[ok] / kids[ok][:, None]
    return p


def to_tip(p, parent):
    """Metres from each place to the farthest tip behind it."""
    d = np.zeros(len(p), F)
    for i in range(len(p) - 1, -1, -1):
        if parent[i] >= 0:
            d[parent[i]] = max(d[parent[i]], d[i] + np.linalg.norm(p[i] - p[parent[i]]))
    return d
