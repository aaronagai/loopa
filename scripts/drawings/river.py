"""Bake Batang Lupar (Sri Aman Division) into SVG path data for the hero and
the story drawing (src/components/drawings/river-data.ts).

  python3 scripts/drawings/river.py

Source: SRTM via the public AWS Terrain Tiles (terrarium PNGs, zoom 11,
~76 m per pixel at this latitude). Tiles are cached in scripts/drawings/.cache.
Units in the output are zoom-11 pixels inside the crop.
"""
import json, math, os, urllib.request
from pathlib import Path
import numpy as np
from PIL import Image

from geom import march, simplify, path

HERE = Path(__file__).resolve().parent
CACHE = HERE / ".cache"
OUT = HERE.parents[1] / "src/components/drawings/river-data.ts"
Z = 11


def merc(lat, lon):
    n = 2 ** Z
    x = (lon + 180) / 360 * n
    y = (1 - math.log(math.tan(math.radians(lat)) + 1 / math.cos(math.radians(lat))) / math.pi) / 2 * n
    return x * 256, y * 256


def unmerc(x, y):
    n = 2 ** Z * 256
    lon = x / n * 360 - 180
    lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / n))))
    return lat, lon


# Crop: the estuary mouth (west) to Sri Aman (east).
GX0, GY0 = merc(1.70, 110.86)
GX1, GY1 = merc(1.19, 111.55)
tx0, ty0, tx1, ty1 = int(GX0 // 256), int(GY0 // 256), int(GX1 // 256), int(GY1 // 256)
CACHE.mkdir(exist_ok=True)
rows = []
for ty in range(ty0, ty1 + 1):
    row = []
    for tx in range(tx0, tx1 + 1):
        p = CACHE / f"{Z}_{tx}_{ty}.png"
        if not p.exists():
            urllib.request.urlretrieve(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{tx}/{ty}.png", p)
        a = np.asarray(Image.open(p).convert("RGB")).astype(float)
        row.append(a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768)
    rows.append(np.hstack(row))
full = np.vstack(rows)
ox, oy = tx0 * 256, ty0 * 256
cx0, cy0, cx1, cy1 = int(GX0 - ox), int(GY0 - oy), int(GX1 - ox), int(GY1 - oy)
dem = full[cy0:cy1, cx0:cx1]
H, W = dem.shape


def blur(a, r):
    """Box blur, radius r, edge-padded."""
    k = 2 * r + 1
    p = np.pad(a, r, mode="edge")
    c = p.cumsum(0).cumsum(1)
    c = np.pad(c, ((1, 0), (1, 0)))
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)


# Water: at or below ~1 m. Smooth a touch so banks don't stair-step.
banks = [simplify(l, 0.6) for l in march(-dem, -1.5)]
# Relief: heavier blur so the peat flats don't turn into noise.
relief = blur(dem, 3)
contours = {lv: [simplify(l, 0.9) for l in march(relief, lv)] for lv in (40, 80, 160)}

ident = lambda x, y: (x, y)


def loc(lat, lon):
    x, y = merc(lat, lon)
    return [round(x - ox - cx0, 1), round(y - oy - cy0, 1)]


# Channel centreline, mouth to Sri Aman: rough waypoints (lat, lon), each
# pulled to the centre of the water around it, then smoothed.
way = [(1.560, 110.975), (1.5283, 111.0059), (1.4871, 111.0471), (1.4528, 111.0883), (1.4047, 111.1432),
       (1.391, 111.1981), (1.4047, 111.2531), (1.3876, 111.2943), (1.3498, 111.3148), (1.3361, 111.3492),
       (1.3395, 111.3904), (1.3018, 111.4055), (1.2743, 111.4213), (1.2468, 111.4522), (1.2372, 111.4625)]
# Each waypoint moves to the lowest ground near it: the channel floor.
low = blur(dem, 1)
pts = []
for lat, lon in way:
    x, y = loc(lat, lon)
    r = 12
    xa, xb, ya, yb = int(max(0, x - r)), int(min(W, x + r)), int(max(0, y - r)), int(min(H, y + r))
    win = low[ya:yb, xa:xb]
    ys, xs = np.nonzero(win <= win.min() + 0.5)
    pts.append((xs.mean() + xa, ys.mean() + ya))


def catmull(p, n=10):
    out = []
    p = [p[0]] + p + [p[-1]]
    for i in range(1, len(p) - 2):
        p0, p1, p2, p3 = map(np.array, p[i - 1:i + 3])
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t
                              + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(np.array(p[-2]))
    return out


centre = catmull(pts)
centre_d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in centre)
# Above the last bend the channel is too narrow for SRTM to resolve banks:
# draw that reach as a single line.
upper_d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in centre[11 * 10:])

# Graticule every 0.1 degree inside the crop.
lat_top, lon_left = unmerc(GX0, GY0)
lat_bot, lon_right = unmerc(GX1, GY1)
grat = {"lat": [], "lon": []}
for k in range(int(lat_bot * 10) + 1, int(lat_top * 10) + 1):
    grat["lat"].append({"v": f"{k / 10:.1f}°N", "y": loc(k / 10, lon_left)[1]})
for k in range(int(lon_left * 10) + 1, int(lon_right * 10) + 1):
    grat["lon"].append({"v": f"{k / 10:.1f}°E", "x": loc(lat_top, k / 10)[0]})

mpp = 156543.03392 * math.cos(math.radians(1.45)) / 2 ** Z
river = {
    "w": W, "h": H, "metresPerUnit": round(mpp, 2),
    "banks": path(banks, ident, min_len=10),
    "contours": {str(k): path(v, ident, min_len=120 if k == 20 else 60) for k, v in contours.items()},
    "centre": centre_d,
    "upper": upper_d,
    "places": {
        "sriAman": loc(1.2369, 111.4626),
        "lingga": loc(1.3445, 111.1683),
        "mouth": [round(pts[0][0], 1), round(pts[0][1], 1)],
    },
    "graticule": grat,
}
OUT.write_text(
    "/* Generated by scripts/drawings/river.py from SRTM (AWS Terrain Tiles). Do not edit. */\n"
    f"export const river = {json.dumps(river, ensure_ascii=False, separators=(',', ':'))} as const;\n"
)
print("river", W, H, "m/unit", round(mpp, 1), "banks", len(river["banks"]),
      {k: len(v) for k, v in river["contours"].items()}, "centre pts", len(centre))
