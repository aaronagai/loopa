"""Shared geometry helpers for the drawing data scripts (numpy only)."""
import math
import numpy as np


def march(field, level):
    """Marching squares: polylines where `field` crosses `level` (grid units)."""
    f = field
    h, w = f.shape
    segs = []
    for y in range(h - 1):
        a, b = f[y, :-1], f[y, 1:]
        c, d = f[y + 1, 1:], f[y + 1, :-1]
        idx = ((a >= level) * 8 + (b >= level) * 4 + (c >= level) * 2 + (d >= level) * 1)
        for x in np.nonzero((idx != 0) & (idx != 15))[0]:
            va, vb, vc, vd = a[x], b[x], c[x], d[x]
            def lerp(p, q, vp, vq):
                t = (level - vp) / (vq - vp) if vq != vp else 0.5
                return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
            top = lerp((x, y), (x + 1, y), va, vb)
            right = lerp((x + 1, y), (x + 1, y + 1), vb, vc)
            bottom = lerp((x, y + 1), (x + 1, y + 1), vd, vc)
            left = lerp((x, y), (x, y + 1), va, vd)
            table = {1: [(left, bottom)], 2: [(bottom, right)], 3: [(left, right)], 4: [(top, right)],
                     5: [(left, top), (bottom, right)], 6: [(top, bottom)], 7: [(left, top)], 8: [(left, top)],
                     9: [(top, bottom)], 10: [(left, bottom), (top, right)], 11: [(top, right)], 12: [(left, right)],
                     13: [(bottom, right)], 14: [(left, bottom)]}
            segs += table[int(idx[x])]
    return join(segs)


def join(segs):
    key = lambda p: (round(p[0], 3), round(p[1], 3))
    ends = {}
    for i, (p, q) in enumerate(segs):
        ends.setdefault(key(p), []).append(i)
        ends.setdefault(key(q), []).append(i)
    used = [False] * len(segs)
    lines = []
    for i in range(len(segs)):
        if used[i]:
            continue
        used[i] = True
        line = [segs[i][0], segs[i][1]]
        for direction in (0, 1):
            while True:
                tip = line[-1] if direction == 0 else line[0]
                nxt = next((j for j in ends.get(key(tip), []) if not used[j]), None)
                if nxt is None:
                    break
                used[nxt] = True
                p, q = segs[nxt]
                other = q if key(p) == key(tip) else p
                if direction == 0:
                    line.append(other)
                else:
                    line.insert(0, other)
        lines.append(line)
    return lines


def simplify(pts, eps):
    if len(pts) < 3:
        return pts
    a, b = np.array(pts[0]), np.array(pts[-1])
    ab = b - a
    n = np.hypot(*ab) or 1e-9
    dmax, idx = 0, 0
    for i in range(1, len(pts) - 1):
        v = np.array(pts[i]) - a
        d = abs(ab[0] * v[1] - ab[1] * v[0]) / n
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        return simplify(pts[: idx + 1], eps)[:-1] + simplify(pts[idx:], eps)
    return [pts[0], pts[-1]]


def path(lines, tx, min_len=0):
    out = []
    for ln in lines:
        if len(ln) < 2:
            continue
        p = [tx(*q) for q in ln]
        if sum(math.dist(p[i], p[i + 1]) for i in range(len(p) - 1)) < min_len:
            continue
        closed = math.dist(p[0], p[-1]) < 0.01
        out.append("M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in (p[:-1] if closed else p)) + ("Z" if closed else ""))
    return "".join(out)


