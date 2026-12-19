"use client";

import { Callout, Draw, Fade, Sheet, iso, poly } from "./sheet";

/**
 * LadangAI: exploded axonometric of the stack behind the dashboard, from
 * the padi fields at Lundu up through the sensor network and per-plot
 * analytics to the screen the farm team uses.
 */
const W = 12;
const D = 7;
const GAP = 5.4;
const p = iso([218, 392], 21.5);
type V3 = [number, number, number];
const q = (pts: V3[], close = true) =>
  poly(
    pts.map(([x, y, z]) => p(x, y, z)),
    close,
  );
const plane = (z: number) =>
  q([
    [0, 0, z],
    [W, 0, z],
    [W, D, z],
    [0, D, z],
  ]);
const line = (a: [number, number], b: [number, number], z: number) =>
  q(
    [
      [a[0], a[1], z],
      [b[0], b[1], z],
    ],
    false,
  );
const rect = (x0: number, y0: number, x1: number, y1: number, z: number) =>
  q([
    [x0, y0, z],
    [x1, y0, z],
    [x1, y1, z],
    [x0, y1, z],
  ]);

/* Seeded scatter so the drawing is the same on every render. */
function rand(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

const Z = [0, GAP, GAP * 2, GAP * 3] as const;

function fields() {
  const r = rand(7);
  const cols = [0, 1.7, 3.4, 5.1, 6.9, 8.6, 10.3, W];
  const out: string[] = [];
  // Main canal splits the 14 fields into two rows of seven.
  out.push(line([0, 3.6], [W, 3.4], Z[0]));
  for (let i = 1; i < cols.length - 1; i++) {
    out.push(
      line(
        [cols[i] + (r() - 0.5) * 0.4, 0],
        [cols[i] + (r() - 0.5) * 0.4, 3.5 + (i % 2 ? 0.05 : -0.05)],
        Z[0],
      ),
    );
    out.push(
      line(
        [cols[i] + (r() - 0.5) * 0.5, 3.5],
        [cols[i] + (r() - 0.5) * 0.5, D],
        Z[0],
      ),
    );
  }
  return out.join("");
}

function furrows() {
  const out: string[] = [];
  for (let y = 0.5; y < D; y += 0.5)
    if (Math.abs(y - 3.5) > 0.2) out.push(line([0.15, y], [W - 0.15, y], Z[0]));
  return out.join("");
}

function sensors() {
  const r = rand(19);
  return Array.from({ length: 34 }, () =>
    p(0.5 + r() * (W - 1), 0.5 + r() * (D - 1), Z[1]),
  );
}

function cells() {
  const out: { d: string; level: 0 | 1 | 2 }[] = [];
  const r = rand(3);
  for (let j = 0; j < D; j++)
    for (let i = 0; i < W; i++) {
      // Hot spot in the south-east plots, as the dashboard reports it.
      const hot = i >= 8 && i <= 9 && j >= 4 && j <= 5;
      const warm = !hot && i >= 7 && j >= 3 && i <= 10 && j <= 6 && r() > 0.45;
      out.push({
        d: rect(i + 0.08, j + 0.08, i + 0.92, j + 0.92, Z[2]),
        level: hot ? 2 : warm ? 1 : 0,
      });
    }
  return out;
}

export function FieldStack({ label }: { label: string }) {
  const nodes = sensors();
  const gw = p(0.9, D - 0.9, Z[1]);
  const tracks = [
    [
      [1, 1.2],
      [10.6, 1.2],
      [10.6, 1.8],
      [1, 1.8],
    ],
    [
      [2, 4.6],
      [9.4, 4.6],
      [9.4, 5.2],
      [2, 5.2],
    ],
  ]
    .map((t) =>
      q(
        t.map(([x, y]) => [x, y, Z[1]] as V3),
        false,
      ),
    )
    .join("");
  const grid = cells();
  const guides = (
    [
      [0, D],
      [W, 0],
      [W, D],
    ] as const
  )
    .map(([x, y]) =>
      q(
        [
          [x, y, Z[0]],
          [x, y, Z[3]],
        ],
        false,
      ),
    )
    .join("");

  return (
    <Sheet
      number="LP-01"
      product={label}
      title="Field data stack · exploded"
      scale="NOT TO SCALE"
      source="DRONE & SENSOR DATA"
      label="Exploded axonometric of the field data stack: padi fields at Lundu at the base, then the field network of sensors and tractors, then per-plot crop stress analytics with a hot spot in the south-east plots, and the operations dashboard on top."
    >
      <Draw d={guides} weight="hair" tone="faint" dashed at={0.2} />

      {/* 01 Field */}
      <Fade at={0.3}>
        <path d={plane(Z[0])} className="dw-occ" />
      </Fade>
      <Draw d={plane(Z[0])} weight="bold" tone="strong" at={0.3} dur={1} />
      <Draw d={fields()} weight="thin" tone="mid" at={0.7} dur={1} />
      <Draw
        d={furrows()}
        weight="hair"
        tone="ghost"
        at={1}
        dur={0.8}
        className="dw-minor"
      />

      {/* 02 Field network */}
      <Fade at={0.8}>
        <path d={plane(Z[1])} className="dw-occ" />
      </Fade>
      <Draw d={plane(Z[1])} weight="thin" tone="strong" at={0.8} dur={0.9} />
      <Draw
        d={nodes
          .slice(0, 12)
          .map(
            ([x, y]) =>
              `M${gw[0].toFixed(1)} ${gw[1].toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}`,
          )
          .join("")}
        weight="hair"
        tone="ghost"
        at={1.3}
        dur={0.8}
      />
      <Draw d={tracks} weight="hair" tone="mid" dashed at={1.3} />
      <Fade at={1.4}>
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.4} className="dw-dot" />
        ))}
        <rect
          x={gw[0] - 5}
          y={gw[1] - 5}
          width={10}
          height={10}
          className="dw-solid"
        />
      </Fade>

      {/* 03 Analytics */}
      <Fade at={1.3}>
        <path d={plane(Z[2])} className="dw-occ" />
      </Fade>
      <Draw d={plane(Z[2])} weight="thin" tone="strong" at={1.3} dur={0.9} />
      <Fade at={1.7}>
        {grid.map((c, i) => (
          <path
            key={i}
            d={c.d}
            className={
              c.level === 2
                ? "dw-solid"
                : c.level === 1
                  ? "dw-tint"
                  : "dw-hair dw-ghost"
            }
          />
        ))}
      </Fade>

      {/* 04 Dashboard */}
      <Fade at={1.8}>
        <path d={plane(Z[3])} className="dw-occ" />
      </Fade>
      <Draw d={plane(Z[3])} weight="bold" tone="strong" at={1.8} dur={0.9} />
      <Draw
        d={[
          line([1.6, 0], [1.6, D], Z[3]),
          rect(2.1, 0.5, W - 0.5, 1.6, Z[3]),
          line([4.2, 0.5], [4.2, 1.6], Z[3]),
          line([6.3, 0.5], [6.3, 1.6], Z[3]),
          line([8.4, 0.5], [8.4, 1.6], Z[3]),
          rect(2.1, 2.1, 8.2, 5.6, Z[3]),
          rect(8.7, 2.1, W - 0.5, 5.6, Z[3]),
          rect(2.1, 6.1, W - 0.5, D - 0.5, Z[3]),
          line([2.1, 6.8], [W - 0.5, 6.8], Z[3]),
        ].join("")}
        weight="hair"
        tone="mid"
        at={2.1}
        dur={0.9}
      />
      <Draw
        d={
          [2.8, 3.4, 4.0, 4.6]
            .map((y) => line([0.3, y - 1.7], [1.3, y - 1.7], Z[3]))
            .join("") +
          q(
            [
              [2.6, 4.9, Z[3]],
              [3.6, 4.2, Z[3]],
              [4.6, 4.5, Z[3]],
              [5.6, 3.3, Z[3]],
              [6.6, 3.6, Z[3]],
              [7.7, 2.7, Z[3]],
            ],
            false,
          )
        }
        weight="thin"
        tone="strong"
        at={2.4}
        dur={0.8}
      />

      <Callout
        from={p(W, 0, Z[3])}
        to={[640, p(W, 0, Z[3])[1]]}
        text="04 · Dashboard"
        sub="Crop health, alerts, yield"
        at={2.4}
      />
      <Callout
        from={p(W, 0, Z[2])}
        to={[640, p(W, 0, Z[2])[1]]}
        text="03 · Analytics"
        sub="Stress by plot · 14–17 flagged"
        at={2.3}
      />
      <Callout
        from={p(W, 0, Z[1])}
        to={[640, p(W, 0, Z[1])[1]]}
        text="02 · Field network"
        sub="170 sensors · 12 tractors"
        at={2.2}
      />
      <Callout
        from={p(W, 0, Z[0])}
        to={[640, p(W, 0, Z[0])[1]]}
        text="01 · Field"
        sub="248 ha padi · 14 fields"
        at={2.1}
      />
    </Sheet>
  );
}
