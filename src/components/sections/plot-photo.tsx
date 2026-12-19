import Image from "next/image";
import { Leaf, LocationAlt } from "reicon-react";
import type { Industry } from "@/types/content";

/**
 * The oil palm photo with LadangAI's plot treatment drawn on it: outline,
 * cells, pin and info card, in the demo's own colours. Everything is placed
 * in the photo's coordinates (582 x 1200), so it stays on the palms at any
 * tile size. The right and lower edges follow the estate road.
 */
const W = 582;
const H = 1200;
type Pt = [number, number];
const PLOT = "352,474 552,470 541,560 543,640 539,698 500,737 415,779 210,776";
const [TL, TR, BR, BL]: Pt[] = [[352, 474], [552, 470], [536, 812], [193, 812]];
const PIN: Pt = [424, 572];
const CARD_Y = 428;

/** Point inside the block: u across, v down. */
function at(u: number, v: number): Pt {
  const mix = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  return mix(mix(TL, TR, u), mix(BL, BR, u), v);
}
const pts = (...p: Pt[]) => p.map((q) => q.map((n) => n.toFixed(1)).join(",")).join(" ");

const cells = ["A", "B"].flatMap((col, c) =>
  [0, 1, 2].map((r) => ({
    id: `${col}${r + 1}`,
    points: pts(at(c / 2, r / 3), at((c + 1) / 2, r / 3), at((c + 1) / 2, (r + 1) / 3), at(c / 2, (r + 1) / 3)),
    // the last row is cut short by the road, so its labels sit higher
    label: at(c / 2 + 0.22, r === 2 ? 0.76 : (r + 0.5) / 3),
    late: col === "B" && r === 1,
  })),
);

export function PlotPhoto({ image, plot, sizes }: { image: Industry["image"]; plot: NonNullable<Industry["plot"]>; sizes: string }) {
  return (
    <div className="@container absolute inset-0 -z-20">
      <div className="absolute -top-[38%] left-0 aspect-[582/1200] w-full md:top-0 md:-left-[2%] md:w-[104%]">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
        <div aria-hidden>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full">
            <clipPath id="plot-clip">
              <polygon points={PLOT} />
            </clipPath>
            <polygon points={PLOT} className="plot-fill" />
            <g clipPath="url(#plot-clip)">
              {cells.map((c) => (
                <polygon
                  key={c.id}
                  points={c.points}
                  vectorEffect="non-scaling-stroke"
                  className={c.late ? "fill-[rgb(241_178_74/0.2)] stroke-[rgb(241_178_74/0.65)]" : "fill-none stroke-[rgb(246_250_232/0.4)]"}
                />
              ))}
            </g>
            <polygon points={PLOT} fill="none" stroke="#e2f5a4" strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            <line x1={PIN[0]} y1={CARD_Y} x2={PIN[0]} y2={PIN[1]} stroke="rgb(246 250 232 / 0.6)" vectorEffect="non-scaling-stroke" />
            {cells.map((c) => (
              <text
                key={c.id}
                x={c.label[0]}
                y={c.label[1] + 5}
                textAnchor="middle"
                className={`hidden text-[15px] font-semibold @[16rem]:block ${c.late ? "fill-[#f6c46e]" : "fill-[#fafcf4]"}`}
              >
                {c.id}
              </text>
            ))}
          </svg>
          <span
            className="absolute grid size-9 -translate-1/2 place-items-center rounded-full border border-[rgb(246_250_232/0.55)] bg-[rgb(236_248_204/0.12)] @[20rem]:size-13"
            style={{ left: `${(PIN[0] / W) * 100}%`, top: `${(PIN[1] / H) * 100}%` }}
          >
            <span className="grid size-6 place-items-center rounded-full border border-white/55 bg-[rgb(226_244_190/0.32)] text-white backdrop-blur-[8px] @[20rem]:size-8">
              <LocationAlt size={16} weight="Filled" />
            </span>
          </span>
          <div
            className="absolute right-[6%] flex items-center gap-2.5 border border-[rgb(230_245_180/0.22)] bg-[linear-gradient(160deg,rgb(74_84_44/0.82),rgb(44_52_26/0.82))] py-2 pr-3.5 pl-2 whitespace-nowrap text-white backdrop-blur-[14px]"
            style={{ bottom: `${(1 - CARD_Y / H) * 100}%` }}
          >
            <span className="hidden size-9 place-items-center border border-white/20 text-[#e4e8d6] @[18rem]:grid">
              <Leaf size={18} />
            </span>
            <span className="text-[12px] leading-[1.4] text-[#d8dccb]">
              <span className="block text-[14px] font-medium text-white">
                {plot.name} <span className="ml-1 text-[11px] font-normal text-[rgb(236_240_222/0.65)]">{plot.code}</span>
              </span>
              NDVI {plot.ndvi} <span className="text-[#d3f26a]">{plot.change}</span>
              <span className="hidden @[18rem]:inline"> · {plot.stage}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
