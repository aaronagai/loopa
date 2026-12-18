"use client";

import type React from "react";
import { harbour } from "./data";
import {
  Callout,
  Draw,
  Fade,
  Label,
  NorthArrow,
  ScaleBar,
  Sheet,
  poly,
} from "./sheet";

/**
 * Harbourline: plan of Tanjung Kidurong, Bintulu Port. Coastline and 10 m
 * contours are traced from SRTM, channels are Harbourline's computed
 * centrelines and the facilities sit at their imaged positions.
 */
const K = 0.752; // data units -> sheet units
const OX = 44;
const OY = 38;
const P = (x: number, y: number): [number, number] => [OX + x * K, OY + y * K];
const T = `translate(${OX} ${OY}) scale(${K})`;

/** Hull outline at a point on a route, pointing along it. */
function hull(pts: readonly (readonly number[])[], i: number, len = 30) {
  const [x, y] = P(pts[i][0], pts[i][1]);
  const [x2, y2] = P(
    pts[Math.min(i + 1, pts.length - 1)][0],
    pts[Math.min(i + 1, pts.length - 1)][1],
  );
  const a = Math.atan2(y2 - y, x2 - x);
  const shape: [number, number][] = [
    [-len / 2, -4.5],
    [len / 4, -4.5],
    [len / 2, 0],
    [len / 4, 4.5],
    [-len / 2, 4.5],
  ];
  const pts2 = shape.map(
    ([u, v]) =>
      [
        x + u * Math.cos(a) - v * Math.sin(a),
        y + u * Math.sin(a) + v * Math.cos(a),
      ] as [number, number],
  );
  return { d: poly(pts2), x, y, deg: ((a * 180) / Math.PI + 90 + 360) % 360 };
}

const seg = (pts: readonly (readonly number[])[], a: number, b: number) =>
  "M" +
  pts
    .slice(a, b + 1)
    .map(([x, y]) =>
      P(x, y)
        .map((v) => v.toFixed(1))
        .join(" "),
    )
    .join("L");

export function HarbourPlan({ label }: { label: string }) {
  const wharf = harbour.routePoints.wharf;
  const lng = harbour.routePoints.lng;
  const ship = hull(wharf, wharf.length - 7);
  const lngShip = hull(lng, Math.floor(lng.length * 0.45), 40);
  const L = Object.fromEntries(
    harbour.labels.map((l) => [l.name, P(l.x, l.y)]),
  );
  const metres = 1000;
  const units = (metres / harbour.metresPerUnit) * K;

  return (
    <Sheet
      number="LP-03"
      product={label}
      title="Port plan · Tanjung Kidurong"
      scale="SCALE AS BAR"
      source="SRTM · DEMO AIS"
      label="Technical plan of Tanjung Kidurong, Bintulu Port: coastline and 10 metre contours from SRTM elevation, the LNG and wharf shipping channels, port facilities, and a container feeder on approach with an AIS signal gap marked behind it."
    >
      <defs>
        <clipPath id="hb-clip">
          <rect x={OX - 8} y={OY - 2} width={736 - OX} height={600 - OY} />
        </clipPath>
      </defs>

      <g clipPath="url(#hb-clip)">
        {/* Terrain: contours drawn in data units, strokes kept in sheet units. */}
        <g transform={T} style={{ "--k": 1 / K } as React.CSSProperties}>
          {(["80", "60", "40", "30", "20", "10"] as const).map((lv, i) => (
            <Draw
              key={lv}
              d={harbour.contours[lv]}
              weight="hair"
              tone={lv === "20" || lv === "40" ? "faint" : "ghost"}
              at={0.6 + i * 0.12}
              dur={1.6}
            />
          ))}
          <Draw
            d={harbour.coast}
            weight="bold"
            tone="strong"
            at={0.3}
            dur={1.8}
          />
          <Draw
            d={harbour.routes.lng}
            weight="thin"
            tone="mid"
            at={1.4}
            dur={1.2}
          />
          <Draw
            d={harbour.routes.wharf}
            weight="thin"
            tone="mid"
            at={1.5}
            dur={1.2}
          />
        </g>

        {/* AIS gap: the stretch of track where the feeder stopped reporting. */}
        <Draw
          d={seg(wharf, wharf.length - 16, wharf.length - 9)}
          weight="bold"
          tone="strong"
          dashed
          at={2.2}
        />
        <Fade at={2.4}>
          <path d={ship.d} className="dw-solid" />
          <path d={lngShip.d} className="dw-thin dw-strong" />
        </Fade>

        <Fade at={1.9}>
          <Label x={78} y={150} size="key" tone="faint">
            South China Sea
          </Label>
          <Label x={292} y={232} tone="ghost">
            Kidurong
          </Label>
        </Fade>
      </g>

      <Callout
        from={L["LNG COMPLEX"]}
        to={[L["LNG COMPLEX"][0] + 40, 120]}
        text="LNG complex"
        at={2.0}
      />
      <Callout
        from={L["CONTAINER TERMINAL"]}
        to={[520, 300]}
        text="Container terminal"
        at={2.1}
      />
      <Callout
        from={L["MULTIPURPOSE WHARF"]}
        to={[520, 470]}
        text="Multipurpose wharf"
        at={2.2}
      />
      <Callout
        from={L["LNG JETTY 1"]}
        to={[130, 330]}
        text="LNG jetty 1"
        at={2.1}
        size="minor"
      />
      <Callout
        from={L["LNG JETTY 2"]}
        to={[200, 290]}
        text="LNG jetty 2"
        at={2.15}
        size="minor"
      />
      <Callout
        from={L["PETROLEUM JETTIES"]}
        to={[520, 412]}
        text="Petroleum jetties"
        at={2.25}
        size="minor"
      />
      <Callout
        from={L["UREA PLANT"]}
        to={[520, 250]}
        text="Urea plant"
        at={2.25}
        size="minor"
      />
      <Callout
        from={[ship.x, ship.y]}
        to={[64, ship.y + 112]}
        text="MV Nyabau · 8.6 kn"
        sub={`AIS gap 18 min · hdg ${Math.round(ship.deg).toString().padStart(3, "0")}°`}
        at={2.6}
        anchor="start"
      />

      {/* Right column: legend, north, scale. */}
      <g>
        <Draw d="M736 36V604" weight="hair" tone="ghost" at={0.5} dur={0.6} />
        <g className="dw-minor">
          <Fade at={1.2}>
            <Label x={756} y={66} size="key" tone="strong">
              Legend
            </Label>
          </Fade>
          {(
            [
              ["Coastline", "bold", "strong", false],
              ["Contour · 10 m", "hair", "faint", false],
              ["Shipping channel", "thin", "mid", false],
              ["AIS gap", "bold", "strong", true],
            ] as const
          ).map(([name, w, tone, dashed], i) => (
            <g key={name}>
              <Draw
                d={`M756 ${96 + i * 28}h36`}
                weight={w}
                tone={tone}
                dashed={dashed}
                at={1.3 + i * 0.08}
                dur={0.4}
              />
              <Fade at={1.4 + i * 0.08}>
                <Label
                  x={804}
                  y={100 + i * 28}
                  size={i === 3 ? "key" : "minor"}
                >
                  {name}
                </Label>
              </Fade>
            </g>
          ))}
          <Fade at={1.8}>
            <path d="M756 222l15 0l7 4.5l-7 4.5l-15 0z" className="dw-solid" />
            <Label x={804} y={230}>
              Vessel
            </Label>
          </Fade>
        </g>
        <Fade at={1.9} className="dw-minor">
          <Label x={756} y={290} tone="faint">
            Tanjung Kidurong
          </Label>
          <Label x={756} y={306} tone="faint">
            Bintulu, Sarawak
          </Label>
          <Label x={756} y={330} tone="ghost">
            3°15′ N · 113°03′ E
          </Label>
          <Label x={756} y={346} tone="ghost">
            Grid 38 m · contours 10 m
          </Label>
        </Fade>
        <NorthArrow x={850} y={440} at={1.6} />
        <ScaleBar x={760} y={548} units={units} metres={metres} at={1.8} />
      </g>
    </Sheet>
  );
}
