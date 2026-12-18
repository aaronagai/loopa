"use client";

import { Callout, Draw, Sheet, iso, poly } from "./sheet";
import { cn } from "@/lib/utils";

/**
 * Capabilities: the stack as an exploded axonometric. Interfaces on top,
 * then intelligence, then transformation, on a base split between LOOPA's
 * own technology and the client's data sources. One small square per
 * capability on each plate. `active` lights one plate (driven by the list
 * beside the drawing).
 */
export type StackPlate = { title: string; count: number };

const W = 13;
const D = 5;
const GAP = 4.4;
const p = iso([200, 386], 25);
type V3 = [number, number, number];
const q = (pts: V3[], close = true) => poly(pts.map(([x, y, z]) => p(x, y, z)), close);
const rect = (x0: number, y0: number, x1: number, y1: number, z: number) =>
  q([
    [x0, y0, z],
    [x1, y0, z],
    [x1, y1, z],
    [x0, y1, z],
  ]);

/** Plate footprints: [x0, x1] along W, at level z. Base is split in two. */
function plates(n: number) {
  const top = Array.from({ length: n - 2 }, (_, i) => ({ x0: 0, x1: W, z: (n - 3 - i) * GAP + GAP }));
  return [...top, { x0: 0, x1: 6.2, z: 0 }, { x0: 6.8, x1: W, z: 0 }];
}

function tiles(x0: number, x1: number, z: number, count: number) {
  const pitch = (x1 - x0) / count;
  const s = Math.min(1.1, pitch * 0.6);
  return Array.from({ length: count }, (_, i) => {
    const cx = x0 + pitch * (i + 0.5);
    return rect(cx - s / 2, D / 2 - s / 2, cx + s / 2, D / 2 + s / 2, z);
  }).join("");
}

const CALLOUT_Y = [196, 306, 416, 486, 566];

export function StackAxo({ layers, active }: { layers: StackPlate[]; active: number | null }) {
  const geo = plates(layers.length);
  return (
    <Sheet
      number="LP-06"
      product="Capability stack"
      title="Exploded axonometric"
      scale="NTS"
      source="Interfaces to data"
      label={`Exploded axonometric of the LOOPA stack, top to bottom: ${layers.map((l) => l.title).join(", ")}.`}
    >
      {/* risers between levels */}
      <Draw
        d={[
          [0, 0],
          [W, 0],
          [W, D],
          [0, D],
        ]
          .map(([x, y]) => q([[x, y, 0], [x, y, geo[0].z]], false))
          .join("")}
        weight="hair"
        tone="ghost"
        dashed
        at={1.2}
        dur={0.6}
      />
      {/* bottom plate first, so upper plates draw over it */}
      {[...geo.keys()].reverse().map((i) => {
        const g = geo[i];
        const on = active === i;
        const dim = active !== null && !on;
        const at = 0.3 + (geo.length - 1 - i) * 0.25;
        return (
          <g key={i} className={cn("transition-opacity duration-150 ease-out", dim && "opacity-40")}>
            <path d={rect(g.x0, 0, g.x1, D, g.z)} className={cn("dw-plate", on && "dw-plate-on")} />
            <Draw d={rect(g.x0, 0, g.x1, D, g.z)} tone={on ? "strong" : "mid"} at={at} dur={0.8} />
            <Draw
              d={tiles(g.x0 + 0.6, g.x1 - 0.6, g.z, layers[i].count)}
              weight="hair"
              tone={on ? "strong" : "faint"}
              at={at + 0.4}
              dur={0.5}
            />
          </g>
        );
      })}
      {geo.map((g, i) => {
        const [cx, cy] = p(g.x1, 0, g.z);
        return (
          <Callout
            key={layers[i].title}
            from={[cx, cy]}
            to={[556, CALLOUT_Y[i]]}
            anchor="start"
            text={`${String(i + 1).padStart(2, "0")}  ${layers[i].title}`}
            at={1.4 + i * 0.15}
          />
        );
      })}
    </Sheet>
  );
}
