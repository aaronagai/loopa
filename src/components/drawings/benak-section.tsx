"use client";

import { Draw, Fade, Label, Sheet } from "./sheet";

/**
 * Story: the Benak as a schematic long section of Batang Lupar. The
 * estuary is on the left, Sri Aman on the right. The tide comes in behind
 * a steep front with trailing waves and runs upstream over the river,
 * which keeps flowing seaward. Not to scale.
 */
const L = 64;
const R = 936;
const FRONT = 560;
const HIGH = 196;
const LOW = 244;
const bed = (x: number) => 372 - ((x - L) / (R - L)) * 64;

// Trailing waves behind the front ("whelps"): crests die away downstream.
function tideSurface() {
  const pts: string[] = [`M${L} ${HIGH}`];
  const reach = 300;
  for (let x = L; x <= FRONT - 14; x += 3) {
    const k = Math.max(0, 1 - (FRONT - x) / reach);
    const y = HIGH - 12 * k ** 1.6 * (0.5 + 0.5 * Math.cos((FRONT - 14 - x) / 13));
    pts.push(`L${x} ${y.toFixed(1)}`);
  }
  pts.push(`C${FRONT + 2} ${HIGH - 12} ${FRONT + 8} ${LOW} ${FRONT + 34} ${LOW}`);
  pts.push(`L${R} ${LOW}`);
  return pts.join("");
}

function hatch() {
  const d: string[] = [];
  for (let x = L + 8; x < R; x += 14) d.push(`M${x} ${bed(x)}l-10 14`);
  return d.join("");
}

const arrow = (x: number, y: number, dir: 1 | -1) =>
  `M${x - dir * 8} ${y - 5}L${x} ${y}L${x - dir * 8} ${y + 5}`;

export function BenakSection() {
  const surface = tideSurface();
  return (
    <Sheet
      number="LP-07"
      product="The Benak"
      title="Long section · schematic"
      scale="NTS"
      source="Batang Lupar"
      size={[1000, 460]}
      grid={[8, 3]}
      label="Schematic long section of Batang Lupar: the tidal bore, a steep wave front with trailing waves, travels upstream from the estuary towards Sri Aman while the river current flows the other way."
    >
      {/* river bed and ground */}
      <Draw d={`M${L} ${bed(L)}L${R} ${bed(R)}`} weight="thin" at={0.2} dur={1} />
      <Draw d={hatch()} weight="hair" tone="ghost" at={0.6} dur={0.6} />

      {/* the water: tide behind the front, river ahead of it */}
      <Fade at={1.4}>
        <path d={`${surface}L${R} ${bed(R)}L${L} ${bed(L)}Z`} className="dw-water" />
      </Fade>
      <Draw d={surface} weight="thin" tone="strong" at={0.6} dur={1.6} />
      <Draw d={`M${L} ${HIGH}V${bed(L)}M${R} ${LOW}V${bed(R)}`} weight="hair" tone="faint" at={0.6} dur={0.6} />

      {/* the front's travel: upstream */}
      <Draw d={`M${FRONT - 120} 146H${FRONT + 70}`} weight="thin" at={1.8} dur={0.5} />
      <Draw d={arrow(FRONT + 70, 146, 1)} weight="thin" at={2.2} dur={0.2} />
      <Fade at={2.2}>
        <Label x={FRONT - 120} y={130} size="key" tone="strong">
          Benak · the front runs upstream
        </Label>
      </Fade>

      {/* incoming tide */}
      <path d={`M${L + 20} ${HIGH + 40}H${FRONT - 60}`} className="dw-flow dw-thin dw-mid" />
      <Draw d={arrow(FRONT - 60, HIGH + 40, 1)} weight="hair" tone="mid" at={2} dur={0.2} />
      <Fade at={2}>
        <Label x={L + 20} y={HIGH + 62} tone="faint">
          Incoming tide
        </Label>
      </Fade>

      {/* river current, still flowing to the sea */}
      <path d={`M${R - 30} ${LOW + 34}H${FRONT + 80}`} className="dw-flow dw-thin dw-mid" />
      <Draw d={arrow(FRONT + 80, LOW + 34, -1)} weight="hair" tone="mid" at={2} dur={0.2} />
      <Fade at={2}>
        <Label x={R - 30} y={LOW + 56} anchor="end" tone="faint">
          River current
        </Label>
      </Fade>

      {/* ends */}
      <Fade at={1.2}>
        <Label x={L} y={HIGH - 18} size="key" tone="mid">
          Estuary
        </Label>
        <Label x={R} y={LOW - 18} anchor="end" size="key" tone="mid">
          Sri Aman
        </Label>
        <Label x={L} y={HIGH - 34} tone="faint">
          Downstream
        </Label>
        <Label x={R} y={LOW - 34} anchor="end" tone="faint">
          Upstream
        </Label>
      </Fade>
    </Sheet>
  );
}
