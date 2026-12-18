"use client";

import { createContext, useContext, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Technical-drawing kit. Every sheet is a 1000 x 700 SVG with a frame,
 * grid references and a title block. Lines draw themselves in once, the
 * first time the sheet scrolls into view (a rare, first-view emphasis
 * moment, so it may run longer than UI motion). Reduced motion: static.
 *
 * Line weights and type sizes come from CSS variables on `.dw` (globals.css)
 * so they stay legible when the sheet shrinks on a phone.
 */

export const SHEET = {
  w: 1000,
  h: 700,
  x0: 36,
  y0: 36,
  x1: 964,
  y1: 664,
  tb: 604,
} as const;

const ease = [0.22, 1, 0.36, 1] as const;
const Still = createContext(false);

type Dims = { w: number; h: number; x0: number; y0: number; x1: number; y1: number; tb: number };
const dims = (w: number, h: number): Dims => ({ w, h, x0: 36, y0: 36, x1: w - 36, y1: h - 36, tb: h - 96 });
const Size = createContext<Dims>(dims(SHEET.w, SHEET.h));

/** Sheet geometry for a given size, for drawings that aren't 1000 x 700. */
export const sheetDims = dims;

type SheetProps = {
  /** Sheet number, e.g. "LP-01". */
  number: string;
  product: string;
  title: string;
  scale: string;
  source: string;
  label: string;
  /** Sheet size in drawing units; defaults to 1000 x 700. */
  size?: [number, number];
  /** Grid references along the frame, columns x rows. */
  grid?: [number, number];
  className?: string;
  children: ReactNode;
};

export function Sheet({
  number,
  product,
  title,
  scale,
  source,
  label,
  size = [SHEET.w, SHEET.h],
  grid = [8, 5],
  className,
  children,
}: SheetProps) {
  const reduce = useReducedMotion() ?? false;
  const d = dims(size[0], size[1]);
  return (
    <Still.Provider value={reduce}>
     <Size.Provider value={d}>
      <motion.svg
        viewBox={`0 0 ${d.w} ${d.h}`}
        role="img"
        aria-label={label}
        className={cn("dw block h-auto w-full text-foreground", className)}
        initial={reduce ? false : "hidden"}
        whileInView="shown"
        viewport={{ once: true, amount: 0.15 }}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Frame cols={grid[0]} rows={grid[1]} />
        {children}
        <TitleBlock
          number={number}
          product={product}
          title={title}
          scale={scale}
          source={source}
        />
      </motion.svg>
     </Size.Provider>
    </Still.Provider>
  );
}

/**
 * A bare drawing with no frame or title block (the hero). Draws in on
 * mount; reduced motion shows it static.
 */
export function Plate({
  viewBox,
  label,
  className,
  preserveAspectRatio,
  children,
}: {
  viewBox: string;
  label: string;
  className?: string;
  preserveAspectRatio?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion() ?? false;
  return (
    <Still.Provider value={reduce}>
      <motion.svg
        viewBox={viewBox}
        preserveAspectRatio={preserveAspectRatio}
        role="img"
        aria-label={label}
        className={cn("dw text-foreground", className)}
        initial={reduce ? false : "hidden"}
        animate="shown"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </motion.svg>
    </Still.Provider>
  );
}

/* ------------------------------------------------------------ primitives */

const drawV = (delay: number, duration: number): Variants => ({
  hidden: { pathLength: 0, opacity: 0 },
  shown: {
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { delay, duration, ease },
      opacity: { delay, duration: 0.01 },
    },
  },
});

const fadeV = (delay: number): Variants => ({
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { delay, duration: 0.5, ease } },
});

type Weight = "hair" | "thin" | "bold";
type Tone = "strong" | "mid" | "faint" | "ghost";

type DrawProps = {
  d: string;
  className?: string;
  weight?: Weight;
  tone?: Tone;
  dashed?: boolean;
  /** Seconds after the sheet enters view. */
  at?: number;
  /** Seconds to draw. */
  dur?: number;
};

/** A stroked path that draws itself in. */
export function Draw({
  d,
  weight = "thin",
  tone = "strong",
  dashed,
  at = 0,
  dur = 1.1,
  className,
}: DrawProps) {
  const still = useContext(Still);
  const cls = cn(`dw-${weight} dw-${tone}`, className);
  // Dashed lines can't use the pathLength dash trick, so they fade in.
  if (dashed || still) {
    return (
      <motion.path
        d={d}
        className={cn(cls, dashed && "dw-dash")}
        variants={still ? undefined : fadeV(at + dur * 0.4)}
      />
    );
  }
  return <motion.path d={d} className={cls} variants={drawV(at, dur)} />;
}

/** A group that fades in: labels, fills, markers. */
export function Fade({
  at = 0,
  className,
  children,
}: {
  at?: number;
  className?: string;
  children: ReactNode;
}) {
  const still = useContext(Still);
  return (
    <motion.g className={className} variants={still ? undefined : fadeV(at)}>
      {children}
    </motion.g>
  );
}

type TextProps = {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  /** key: stays and grows on phones. minor: hidden on phones. */
  size?: "key" | "minor" | "title";
  tone?: Tone;
  rotate?: number;
};

const r1 = (n: number) => Math.round(n * 10) / 10;

export function Label({
  x: rx,
  y: ry,
  children,
  anchor = "start",
  size = "minor",
  tone = "mid",
  rotate: rr,
}: TextProps) {
  const x = r1(rx);
  const y = r1(ry);
  const rotate = rr === undefined ? undefined : r1(rr);
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      className={cn("dw-text", `dw-text-${size}`, `dw-fill-${tone}`)}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}

/** Callout: dot on the subject, elbow leader, label at the end. */
export function Callout({
  from,
  to,
  text,
  sub,
  at = 0,
  size = "key",
  anchor,
}: {
  from: [number, number];
  to: [number, number];
  text: string;
  sub?: string;
  at?: number;
  size?: "key" | "minor";
  anchor?: "start" | "end";
}) {
  const right = anchor ? anchor === "start" : to[0] >= from[0];
  const shelf = right ? to[0] + 24 : to[0] - 24;
  return (
    <g className={size === "minor" ? "dw-minor" : undefined}>
      <Draw
        d={`M${from[0]} ${from[1]}L${to[0]} ${to[1]}L${shelf} ${to[1]}`}
        weight="hair"
        tone="mid"
        at={at}
        dur={0.5}
      />
      <Fade at={at + 0.3}>
        <circle cx={from[0]} cy={from[1]} r={3} className="dw-dot" />
        <Label
          x={right ? shelf + 6 : shelf - 6}
          y={to[1] + 4}
          anchor={right ? "start" : "end"}
          size={size}
          tone="strong"
        >
          {text}
        </Label>
        {sub && (
          <Label
            x={right ? shelf + 6 : shelf - 6}
            y={to[1] + 20}
            anchor={right ? "start" : "end"}
            size="minor"
            tone="faint"
          >
            {sub}
          </Label>
        )}
      </Fade>
    </g>
  );
}

export function NorthArrow({
  x,
  y,
  at = 0,
}: {
  x: number;
  y: number;
  at?: number;
}) {
  return (
    <g>
      <Draw
        d={`M${x} ${y + 26}L${x} ${y - 22}M${x - 8} ${y - 6}L${x} ${y - 22}L${x + 8} ${y - 6}`}
        weight="thin"
        at={at}
        dur={0.6}
      />
      <Draw
        d={`M${x + 14} ${y}A14 14 0 1 1 ${x + 13.99} ${y - 0.5}`}
        weight="hair"
        tone="faint"
        at={at}
        dur={0.6}
      />
      <Fade at={at + 0.3}>
        <Label x={x} y={y + 44} anchor="middle" size="key" tone="strong">
          N
        </Label>
      </Fade>
    </g>
  );
}

/** Alternating black/white scale bar, `units` drawing units = `metres`. */
export function ScaleBar({
  x,
  y,
  units,
  metres,
  at = 0,
}: {
  x: number;
  y: number;
  units: number;
  metres: number;
  at?: number;
}) {
  const half = units / 2;
  const fmt = (m: number) => (m >= 1000 ? `${m / 1000} km` : `${m} m`);
  return (
    <g>
      <Fade at={at}>
        <rect x={x} y={y} width={half} height={6} className="dw-solid" />
        <rect
          x={x + half}
          y={y}
          width={half}
          height={6}
          className="dw-hair dw-strong"
        />
        <Label x={x} y={y + 22} anchor="middle" tone="faint">
          0
        </Label>
        <Label x={x + half} y={y + 22} anchor="middle" tone="faint">
          {fmt(metres / 2)}
        </Label>
        <Label x={x + units} y={y + 22} anchor="middle" size="key" tone="mid">
          {fmt(metres)}
        </Label>
      </Fade>
    </g>
  );
}

/** Isometric projection: x to the lower right, y to the lower left, z up. */
export function iso(o: [number, number], s: number) {
  const c = Math.cos(Math.PI / 6);
  return (x: number, y: number, z = 0): [number, number] => [
    o[0] + (x - y) * c * s,
    o[1] + (x + y) * 0.5 * s - z * s,
  ];
}

export const poly = (pts: [number, number][], close = true) =>
  "M" +
  pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L") +
  (close ? "Z" : "");

/* ------------------------------------------------------------ frame + title block */

function Frame({ cols, rows }: { cols: number; rows: number }) {
  const { x0, y0, x1, y1, w, h } = useContext(Size);
  const cw = (x1 - x0) / cols;
  const rh = (y1 - y0) / rows;
  const ticks: string[] = [];
  for (let i = 1; i < cols; i++) {
    const x = x0 + i * cw;
    ticks.push(`M${x} 20L${x} ${y0}M${x} ${y1}L${x} ${h - 20}`);
  }
  for (let j = 1; j < rows; j++) {
    const y = y0 + j * rh;
    ticks.push(`M20 ${y}L${x0} ${y}M${x1} ${y}L${w - 20} ${y}`);
  }
  return (
    <g>
      <Draw
        d={`M${x0} ${y0}H${x1}V${y1}H${x0}Z`}
        weight="thin"
        tone="mid"
        dur={1.1}
      />
      <Draw
        d={ticks.join("")}
        weight="hair"
        tone="ghost"
        at={0.3}
        dur={0.4}
        className="dw-minor"
      />
      <Fade at={0.5} className="dw-minor">
        {Array.from({ length: cols }, (_, i) => (
          <g key={i}>
            <Label x={x0 + (i + 0.5) * cw} y={31} anchor="middle" tone="ghost">
              {i + 1}
            </Label>
            <Label x={x0 + (i + 0.5) * cw} y={h - 24} anchor="middle" tone="ghost">
              {i + 1}
            </Label>
          </g>
        ))}
        {Array.from({ length: rows }, (_, j) => (
          <g key={j}>
            <Label
              x={28}
              y={y0 + (j + 0.5) * rh + 4}
              anchor="middle"
              tone="ghost"
            >
              {"ABCDEFGH"[j]}
            </Label>
            <Label
              x={w - 28}
              y={y0 + (j + 0.5) * rh + 4}
              anchor="middle"
              tone="ghost"
            >
              {"ABCDEFGH"[j]}
            </Label>
          </g>
        ))}
      </Fade>
    </g>
  );
}

function TitleBlock({
  number,
  product,
  title,
  scale,
  source,
}: Omit<SheetProps, "children" | "className" | "label" | "size" | "grid">) {
  const { x1, y1, tb } = useContext(Size);
  const x0 = x1 - 464;
  const mid = tb + 30;
  const c1 = x0 + 214;
  const c2 = x1 - 104;
  return (
    <g>
      <Fade at={0.4}>
        <rect
          x={x0}
          y={tb}
          width={x1 - x0}
          height={y1 - tb}
          className="dw-occ"
        />
      </Fade>
      <Draw
        d={`M${x0} ${y1}V${tb}H${x1}M${x0} ${mid}H${x1}M${c1} ${tb}V${y1}M${c2} ${tb}V${y1}`}
        weight="hair"
        tone="mid"
        at={0.4}
        dur={0.7}
      />
      <Fade at={0.8}>
        <Label x={x0 + 12} y={tb + 21} size="title" tone="strong">
          {product}
        </Label>
        <Label x={x0 + 12} y={mid + 19} tone="faint">
          {title}
        </Label>
        <Label x={c1 + 12} y={tb + 19} tone="ghost">
          LOOPA SYSTEMS
        </Label>
        <Label x={c1 + 12} y={mid + 19} tone="faint">
          {source}
        </Label>
        <Label x={c2 + 12} y={tb + 19} size="key" tone="strong">
          {number}
        </Label>
        <Label x={c2 + 12} y={mid + 19} tone="faint">
          {scale}
        </Label>
      </Fade>
    </g>
  );
}
