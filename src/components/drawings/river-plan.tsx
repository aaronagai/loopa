"use client";

import { Draw, Fade, Label, Plate } from "./sheet";
import { river } from "./river-data";

/**
 * Hero: Batang Lupar in plan, from the estuary mouth to Sri Aman, traced
 * from SRTM. Banks and relief draw in once; then a short bright mark runs
 * up the channel on a slow loop: the Benak, the tidal bore that travels
 * upstream against the current. Reduced motion: static, no bore.
 */
const { banks, contours, centre, upper, places } = river;
const [sx, sy] = places.sriAman;

export function RiverPlan({ className }: { className?: string }) {
  return (
    <Plate
      viewBox="0 170 1005 545"
      preserveAspectRatio="xMidYMax slice"
      label="Line drawing of Batang Lupar from its estuary to Sri Aman, traced from elevation data, with the tidal bore moving upstream."
      className={className}
    >
      <Draw d={contours["160"]} weight="hair" tone="ghost" className="dw-soft" at={0.2} dur={2.2} />
      <Draw d={contours["80"]} weight="hair" tone="ghost" className="dw-soft" at={0.3} dur={2.2} />
      <Draw d={contours["40"]} weight="hair" tone="ghost" className="dw-soft" at={0.4} dur={2.2} />
      <Draw d={banks} weight="hair" tone="mid" at={0} dur={2.6} />
      <Draw d={upper} weight="hair" tone="mid" at={2.2} dur={0.8} />

      {/* The Benak: runs mouth -> Sri Aman. CSS in globals.css (.dw-bore). */}
      <path d={centre} pathLength={1} className="dw-bore dw-bold dw-strong" />

      <Fade at={1.6}>
        <circle cx={sx} cy={sy} r={3.5} className="dw-dot" />
        <Label x={sx - 10} y={sy - 8} anchor="end" size="key" tone="mid">
          Sri Aman
        </Label>
        <Label x={22} y={214} tone="faint">
          South China Sea
        </Label>
        <g className="dw-minor">
          <Label x={236} y={286} rotate={39} size="key" tone="faint">
            Batang Lupar
          </Label>
        </g>
      </Fade>
    </Plate>
  );
}
