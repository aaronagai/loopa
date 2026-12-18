"use client";

import type React from "react";
import { lot } from "./data";
import { Draw, Fade, Label, NorthArrow, ScaleBar, Sheet } from "./sheet";

/**
 * LasisAI: survey-style plan of Lot 1554, Block 2, Bukar-Sadong Land
 * District, from its eLASIS boundary. Bearings and distances are computed
 * from the boundary itself; neighbouring lots are shown for context.
 */
const K = 0.92; // lot units (4 per metre) -> sheet units
const CX = 330;
const CY = 318;
const P = ([x, y]: readonly number[]): [number, number] => [
  CX + x * K,
  CY + y * K,
];
const T = `translate(${CX} ${CY}) scale(${K})`;

/** Ray-casting point-in-polygon. */
function inside(
  [x, y]: readonly number[],
  ring: readonly (readonly number[])[],
) {
  let hit = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
      hit = !hit;
  }
  return hit;
}

export function LotPlan({ label }: { label: string }) {
  const metresPerUnit = 1 / lot.unitsPerMetre;
  const scaleMetres = 40;
  const ha = (lot.titleArea / 10000).toFixed(4);
  const perimeter = lot.edges.reduce((s, e) => s + e.len, 0);

  return (
    <Sheet
      number="LP-04"
      product={label}
      title={`Lot ${lot.lot} · ${lot.block}`}
      scale="SCALE AS BAR"
      source="ELASIS CADASTRE"
      label={`Survey-style plan of Lot ${lot.lot}, ${lot.block}, ${lot.district}: the lot boundary with corner pegs, the bearing and length of each boundary line, and the neighbouring lots. Area ${ha} hectares.`}
    >
      <defs>
        <clipPath id="lot-clip">
          <rect x={40} y={40} width={616} height={560} />
        </clipPath>
        <pattern
          id="lot-hatch"
          width={10}
          height={10}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0V10" className="dw-hair dw-ghost" />
        </pattern>
      </defs>

      <g clipPath="url(#lot-clip)">
        <g transform={T} style={{ "--k": 1 / K } as React.CSSProperties}>
          {lot.neighbours.map((n, i) => (
            <Draw
              key={i}
              d={n.d}
              weight="hair"
              tone="faint"
              at={0.4 + i * 0.05}
              dur={1}
            />
          ))}
          <Fade at={1.3}>
            <path d={lot.d} fill="url(#lot-hatch)" />
          </Fade>
          <Draw d={lot.d} weight="bold" tone="strong" at={0.7} dur={1.6} />
        </g>

        <Fade at={1.4}>
          {lot.neighbours.map((n, i) =>
            n.lot && !inside([n.cx, n.cy], lot.pegs) ? (
              <Label
                key={i}
                x={P([n.cx, n.cy])[0]}
                y={P([n.cx, n.cy])[1] + 4}
                anchor="middle"
                tone="faint"
              >
                {n.lot}
              </Label>
            ) : null,
          )}
        </Fade>
      </g>

      {/* Bearings and distances along each boundary line (lines under 12 m stay unlabelled). */}
      <Fade at={1.9}>
        {lot.edges.map((e, i) => {
          if (e.len < 15) return null;
          const [ax, ay] = P(e.a);
          const [bx, by] = P(e.b);
          let deg = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
          if (deg > 90) deg -= 180;
          if (deg < -90) deg += 180;
          // Outward normal: away from the lot centre.
          const mx = (ax + bx) / 2;
          const my = (ay + by) / 2;
          const nx = -(by - ay);
          const ny = bx - ax;
          const nl = Math.hypot(nx, ny) || 1;
          const out = (mx - CX) * nx + (my - CY) * ny > 0 ? 1 : -1;
          const ux = (nx / nl) * out;
          const uy = (ny / nl) * out;
          // Bearing just outside the line, distance just inside, as on a survey plan.
          return (
            <g key={i}>
              <Label
                x={mx + ux * 9}
                y={my + uy * 9 + 3.5}
                anchor="middle"
                rotate={deg}
                tone="mid"
              >
                {e.brg}
              </Label>
              <Label
                x={mx - ux * 9}
                y={my - uy * 9 + 3.5}
                anchor="middle"
                rotate={deg}
                tone="faint"
              >
                {e.len.toFixed(1)} m
              </Label>
            </g>
          );
        })}
      </Fade>

      {/* Corner pegs. */}
      <Fade at={1.7}>
        {lot.pegs.map((p, i) => {
          const [x, y] = P(p);
          return (
            <rect
              key={i}
              x={x - 3}
              y={y - 3}
              width={6}
              height={6}
              className="dw-solid"
            />
          );
        })}
      </Fade>

      <Fade at={1.6}>
        <Label
          x={CX}
          y={CY - 6}
          anchor="middle"
          size="title"
          tone="strong"
        >{`Lot ${lot.lot}`}</Label>
        <Label
          x={CX}
          y={CY + 14}
          anchor="middle"
          size="key"
          tone="mid"
        >{`${ha} ha`}</Label>
      </Fade>

      {/* Right column: schedule. */}
      <g>
        <Draw d="M664 36V604" weight="hair" tone="ghost" at={0.5} dur={0.6} />
        <Fade at={1.2} className="dw-minor">
          <Label x={684} y={66} size="key" tone="strong">
            Schedule
          </Label>
        </Fade>
        <Fade at={1.4} className="dw-minor">
          {(
            [
              ["Lot", lot.lot],
              ["Block", lot.block.replace("Block ", "")],
              ["District", "Bukar-Sadong"],
              ["Place", lot.place],
              ["Area (title)", `${ha} ha`],
              ["Area (boundary)", `${(lot.areaM2 / 10000).toFixed(4)} ha`],
              ["Perimeter", `${perimeter.toFixed(1)} m`],
              ["Boundary lines", String(lot.edges.length)],
              ["Neighbours", String(lot.neighbours.length)],
            ] as const
          ).map(([k, v], i) => (
            <g key={k} className={i > 4 ? "dw-minor" : undefined}>
              <Label x={684} y={100 + i * 26} tone="faint">
                {k}
              </Label>
              <Label
                x={944}
                y={100 + i * 26}
                anchor="end"
                size={i === 4 ? "key" : "minor"}
                tone="strong"
              >
                {v}
              </Label>
            </g>
          ))}
        </Fade>
        <Draw
          d={Array.from(
            { length: 9 },
            (_, i) => `M684 ${108 + i * 26}H944`,
          ).join("")}
          weight="hair"
          tone="ghost"
          at={1.3}
          dur={0.6}
          className="dw-minor"
        />
        <Fade at={1.8} className="dw-minor">
          <rect x={684} y={360} width={6} height={6} className="dw-solid" />
          <Label x={700} y={367}>
            Boundary peg
          </Label>
          <path d="M684 388h22" className="dw-bold dw-strong" />
          <Label x={716} y={392}>
            Lot boundary
          </Label>
          <path d="M684 412h22" className="dw-hair dw-faint" />
          <Label x={716} y={416}>
            Adjoining lot
          </Label>
        </Fade>
        <NorthArrow x={800} y={474} at={1.6} />
        <ScaleBar
          x={692}
          y={556}
          units={(scaleMetres / metresPerUnit) * K}
          metres={scaleMetres}
          at={1.8}
        />
      </g>
    </Sheet>
  );
}
