"""Bake real geometry from the sibling product repos into SVG path data for
the portfolio drawings (src/components/drawings/data.ts).

  python3 scripts/drawings/build.py

Sources (all in ~/Projects):
  harbourline/assets/dem.bin      SRTM elevation, 471x600 cells of 38 m (int16, decimetres)
  harbourline/assets/routes.json  vessel channel centrelines on the same grid
  harbourline/app.js              facility label positions (tag(...) calls)
  geran/src/data.js               Lot 1554 + neighbours, eLASIS boundaries in z17 web-mercator px

Only numpy is needed.
"""
import json, math, re
from pathlib import Path
import numpy as np

HOME = Path.home() / "Projects"
OUT = Path(__file__).resolve().parents[2] / "src/components/drawings/data.ts"


# ---------------------------------------------------------------- helpers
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


# ---------------------------------------------------------------- harbourline (Bintulu port)
HB = HOME / "harbourline"
W, H, CELL = 471, 600, 38
dem = np.fromfile(HB / "assets/dem.bin", np.int16).reshape(H, W) / 10.0  # metres
X0, Y0, X1, Y1 = 150, 230, 330, 380  # crop: Tanjung Kidurong basin and approaches (grid cells)
S = 5  # drawing units per cell (crop is 180x150 cells -> 900x750 units, 6.8 x 5.7 km)
crop = dem[Y0:Y1 + 1, X0:X1 + 1]
tx = lambda x, y: ((x) * S, (y) * S)
coast = [simplify(l, 0.35) for l in march(crop, 0.6)]
contours = {lv: [simplify(l, 0.5) for l in march(crop, lv)] for lv in (10, 20, 30, 40, 60, 80)}

routes = json.loads((HB / "assets/routes.json").read_text())
def clip_route(pts):
    inside = [((x - X0) * S, (y - Y0) * S) for x, y in pts if X0 <= x <= X1 and Y0 <= y <= Y1]
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in inside) if len(inside) > 1 else ""

labels = []
for name, x, y in re.findall(r"tag\('([^']*)',([0-9.]+),([0-9.]+)", (HB / "app.js").read_text()):
    x, y = float(x), float(y)
    if X0 <= x <= X1 and Y0 <= y <= Y1:
        labels.append({"name": name, "x": round((x - X0) * S, 1), "y": round((y - Y0) * S, 1)})

harbour = {
    "w": (X1 - X0) * S, "h": (Y1 - Y0) * S, "metresPerUnit": CELL / S,
    "coast": path(coast, tx, min_len=12),
    "contours": {str(k): path(v, tx, min_len=30) for k, v in contours.items()},
    "routes": {k: clip_route(v) for k, v in routes.items() if k in ("lng", "wharf", "samalaju")},
    "routePoints": {k: [[round((x - X0) * S, 1), round((y - Y0) * S, 1)] for x, y in v if X0 <= x <= X1 and Y0 <= y <= Y1]
                    for k, v in routes.items() if k in ("lng", "wharf")},
    "labels": labels,
}

# ---------------------------------------------------------------- geran (Lot 1554, Pon Kana, Serian)
src = (HOME / "geran/src/data.js").read_text()
regions = json.loads(src[src.index("{"): src.rindex("}") + 1])
lot = next(l for r in regions.values() for l in r["lots"] if l["id"] == "1554")
ring = lot["rings"][0]
if ring[0] == ring[-1]:
    ring = ring[:-1]
# z17 px -> metres at Serian (lat ~1.17 N)
lat = 1.17
mpp = 156543.03392 * math.cos(math.radians(lat)) / 2 ** 17
xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2
G = 4.0  # drawing units per metre
gt = lambda x, y: ((x - cx) * mpp * G, (y - cy) * mpp * G)

def dedupe(r):
    out = []
    for p in r:
        if not out or math.dist(p, out[-1]) * mpp > 0.5:
            out.append(p)
    return out

ring = dedupe(ring)
pts = [gt(*p) for p in ring]
edges = []
for i in range(len(ring)):
    a, b = ring[i], ring[(i + 1) % len(ring)]
    dx, dy = (b[0] - a[0]) * mpp, -(b[1] - a[1]) * mpp  # north-up metres
    dist = math.hypot(dx, dy)
    brg = (math.degrees(math.atan2(dx, dy)) + 360) % 360
    d, m = int(brg), int(round((brg - int(brg)) * 60))
    if m == 60:
        d, m = d + 1, 0
    edges.append({"a": [round(v, 1) for v in gt(*a)], "b": [round(v, 1) for v in gt(*b)],
                  "len": round(dist, 1), "brg": f"{d:03d}°{m:02d}′"})
area = 0.5 * abs(sum(ring[i][0] * ring[(i + 1) % len(ring)][1] - ring[(i + 1) % len(ring)][0] * ring[i][1]
                     for i in range(len(ring)))) * mpp * mpp

neighbours = []
for n in lot["neighbours"]:
    for r in n["rings"]:
        p = [gt(*q) for q in dedupe(r)]
        c = (sum(q[0] for q in p) / len(p), sum(q[1] for q in p) / len(p))
        neighbours.append({"lot": n.get("lot") or "", "d": "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in p) + "Z",
                           "cx": round(c[0], 1), "cy": round(c[1], 1)})

geran = {
    "lot": "1554", "block": "Block 2", "district": "Bukar-Sadong Land District", "place": "Pon Kana, Serian",
    "areaM2": round(area), "titleArea": lot["area"], "unitsPerMetre": G,
    "d": "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z",
    "pegs": [[round(x, 1), round(y, 1)] for x, y in pts],
    "edges": edges, "neighbours": neighbours,
}

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(
    "/* Generated by scripts/drawings/build.py from the harbourline and geran repos. Do not edit. */\n"
    f"export const harbour = {json.dumps(harbour, separators=(',', ':'))} as const;\n"
    f"export const lot = {json.dumps(geran, ensure_ascii=False, separators=(',', ':'))} as const;\n"
)
print("harbour", len(harbour["coast"]), {k: len(v) for k, v in harbour["contours"].items()}, len(labels), "labels")
print("lot", geran["areaM2"], "m2 computed vs", lot["area"], "title;", len(edges), "edges; neighbours", [n["lot"] for n in neighbours])
print(OUT, OUT.stat().st_size, "bytes")
