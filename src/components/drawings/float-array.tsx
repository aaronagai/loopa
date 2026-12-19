"use client";

import { Callout, Draw, Fade, Label, Sheet, iso, poly } from "./sheet";

/**
 * EmpanganAI: isometric cut-away of one floating block on Batang Ai reservoir,
 * the scene the dashboard renders: 6 rows of 7 tilted modules on HDPE
 * floats, moored to anchors on the bed. Three modules carry the flags the
 * dashboard raises for maintenance.
 */
const p = iso([385, 135], 25);
const COLS = 7;
const ROWS = 6;
const PITCH_Y = 1.6;
const RAFT_X = COLS;
const RAFT_Y = ROWS * PITCH_Y - 0.6;
const DEPTH = 4.6;
const B = { x0: -3, y0: -3, x1: 10, y1: 12 };
const FLAGGED = new Set(["2,2", "4,2", "3,3"]);

type V3 = [number, number, number];
const q = (pts: V3[], close = true) =>
  poly(
    pts.map(([x, y, z]) => p(x, y, z)),
    close,
  );

function panel(i: number, j: number) {
  const x0 = i + 0.06;
  const x1 = i + 0.94;
  const y0 = j * PITCH_Y;
  const y1 = y0 + 1;
  const zf = 0.22;
  const lift = 0.38;
  const face = q([
    [x0, y1, zf],
    [x1, y1, zf],
    [x1, y0, zf + lift],
    [x0, y0, zf + lift],
  ]);
  const cells = [1 / 3, 2 / 3]
    .map((t) =>
      q(
        [
          [x0 + (x1 - x0) * t, y1, zf],
          [x0 + (x1 - x0) * t, y0, zf + lift],
        ],
        false,
      ),
    )
    .concat(
      q(
        [
          [x0, (y0 + y1) / 2, zf + lift / 2],
          [x1, (y0 + y1) / 2, zf + lift / 2],
        ],
        false,
      ),
    )
    .join("");
  const float = q([
    [x0 - 0.04, y1 + 0.05, 0],
    [x1 + 0.04, y1 + 0.05, 0],
    [x1 + 0.04, y1 + 0.05, zf],
    [x0 - 0.04, y1 + 0.05, zf],
  ]);
  return { face, cells, float, top: p((x0 + x1) / 2, y0, zf + lift) };
}

const MOORINGS: {
  from: [number, number];
  to: [number, number];
  back: boolean;
}[] = [
  { from: [0, 0], to: [-2.6, -2.6], back: true },
  { from: [3.5, 0], to: [3.5, -2.6], back: true },
  { from: [RAFT_X, 0], to: [RAFT_X + 2.6, -2.6], back: true },
  { from: [0, RAFT_Y / 2], to: [-2.6, RAFT_Y / 2], back: true },
  { from: [RAFT_X, RAFT_Y / 2], to: [RAFT_X + 2.6, RAFT_Y / 2], back: false },
  { from: [0, RAFT_Y], to: [-2.6, RAFT_Y + 2.6], back: false },
  { from: [3.5, RAFT_Y], to: [3.5, RAFT_Y + 2.6], back: false },
  { from: [RAFT_X, RAFT_Y], to: [RAFT_X + 2.6, RAFT_Y + 2.6], back: false },
];

function mooring(m: (typeof MOORINGS)[number]) {
  const [ax, ay] = p(m.from[0], m.from[1], 0);
  const [bx, by] = p(m.to[0], m.to[1], -DEPTH + 0.4);
  const [cx, cy] = p(
    (m.from[0] + m.to[0]) / 2,
    (m.from[1] + m.to[1]) / 2,
    -DEPTH * 0.75,
  );
  return `M${ax.toFixed(1)} ${ay.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
}

function anchor([x, y]: [number, number]) {
  const s = 0.35;
  const z0 = -DEPTH;
  const z1 = -DEPTH + 0.4;
  return (
    q([
      [x - s, y - s, z1],
      [x + s, y - s, z1],
      [x + s, y + s, z1],
      [x - s, y + s, z1],
    ]) +
    q([
      [x - s, y + s, z1],
      [x + s, y + s, z1],
      [x + s, y + s, z0],
      [x - s, y + s, z0],
    ]) +
    q([
      [x + s, y - s, z1],
      [x + s, y + s, z1],
      [x + s, y + s, z0],
      [x + s, y - s, z0],
    ])
  );
}

export function FloatArray({ label }: { label: string }) {
  const panels = [];
  for (let j = 0; j < ROWS; j++)
    for (let i = 0; i < COLS; i++) panels.push({ i, j, ...panel(i, j) });
  // Paint back to front so nearer modules hide the ones behind.
  panels.sort((a, b) => a.i + a.j * PITCH_Y - (b.i + b.j * PITCH_Y));

  const walkways = Array.from({ length: ROWS - 1 }, (_, j) => {
    const y0 = j * PITCH_Y + 1.05;
    return q([
      [0, y0, 0.05],
      [RAFT_X, y0, 0.05],
      [RAFT_X, y0 + 0.5, 0.05],
      [0, y0 + 0.5, 0.05],
    ]);
  }).join("");

  const top = (z: number) =>
    q([
      [B.x0, B.y0, z],
      [B.x1, B.y0, z],
      [B.x1, B.y1, z],
      [B.x0, B.y1, z],
    ]);
  const front =
    q(
      [
        [B.x1, B.y0, -DEPTH],
        [B.x1, B.y1, -DEPTH],
        [B.x0, B.y1, -DEPTH],
      ],
      false,
    ) +
    q(
      [
        [B.x1, B.y0, 0],
        [B.x1, B.y0, -DEPTH],
      ],
      false,
    ) +
    q(
      [
        [B.x1, B.y1, 0],
        [B.x1, B.y1, -DEPTH],
      ],
      false,
    ) +
    q(
      [
        [B.x0, B.y1, 0],
        [B.x0, B.y1, -DEPTH],
      ],
      false,
    );
  const hidden =
    q(
      [
        [B.x0, B.y0, 0],
        [B.x0, B.y0, -DEPTH],
      ],
      false,
    ) +
    q(
      [
        [B.x1, B.y0, -DEPTH],
        [B.x0, B.y0, -DEPTH],
        [B.x0, B.y1, -DEPTH],
      ],
      false,
    );
  const ripples = [
    [
      [-2.2, 10.6],
      [-0.8, 10.6],
    ],
    [
      [7.8, 11.2],
      [9.2, 11.2],
    ],
    [
      [8.2, -2.2],
      [9.4, -2.2],
    ],
    [
      [-2.4, 2.6],
      [-2.4, 4.2],
    ],
    [
      [8.6, 6.8],
      [8.6, 8.4],
    ],
    [
      [1.4, 11.3],
      [2.8, 11.3],
    ],
  ]
    .map(([a, b]) =>
      q(
        [
          [a[0], a[1], 0],
          [b[0], b[1], 0],
        ],
        false,
      ),
    )
    .join("");

  const flagged = panels.filter((x) => FLAGGED.has(`${x.i},${x.j}`));
  const callFlag = panels.find((x) => x.i === 2 && x.j === 2)!;

  return (
    <Sheet
      number="LP-02"
      product={label}
      title="Floating block · isometric"
      scale="NOT TO SCALE"
      source="SIMULATED TELEMETRY"
      label="Isometric cut-away of a floating solar block on Batang Ai reservoir: six rows of seven tilted solar modules on floats with walkways between rows, moored by lines to concrete anchors on the reservoir bed. Three modules are flagged for maintenance."
    >
      {/* Reservoir block. */}
      <Draw d={hidden} weight="hair" tone="faint" dashed at={0.3} />
      <Draw
        d={top(-DEPTH)}
        weight="hair"
        tone="ghost"
        at={0.3}
        dur={1}
        className="dw-minor"
      />
      <Draw d={front} weight="thin" tone="mid" at={0.3} dur={1.2} />
      <Draw d={top(0)} weight="thin" tone="strong" at={0.2} dur={1.2} />
      <Draw d={ripples} weight="hair" tone="faint" at={1.2} dur={0.6} />

      {/* Moorings, behind the raft first. */}
      {MOORINGS.filter((m) => m.back).map((m, k) => (
        <g key={`b${k}`}>
          <Draw d={mooring(m)} weight="hair" tone="faint" dashed at={1.3} />
          <Draw
            d={anchor(m.to)}
            weight="hair"
            tone="faint"
            at={1.5}
            dur={0.5}
          />
        </g>
      ))}

      {/* Raft. */}
      <Draw d={walkways} weight="hair" tone="ghost" at={0.8} dur={0.8} />
      {panels.map((x, k) => (
        <g key={`${x.i}-${x.j}`}>
          <Draw
            d={x.float}
            weight="hair"
            tone="faint"
            at={0.9 + k * 0.012}
            dur={0.4}
          />
          <Fade at={0.9 + k * 0.018}>
            <path d={x.face} className="dw-occ" />
          </Fade>
          <Draw
            d={x.face}
            weight="thin"
            tone="strong"
            at={0.9 + k * 0.018}
            dur={0.5}
          />
          <Draw
            d={x.cells}
            weight="hair"
            tone="ghost"
            at={1.3 + k * 0.012}
            dur={0.3}
            className="dw-minor"
          />
        </g>
      ))}

      {MOORINGS.filter((m) => !m.back).map((m, k) => (
        <g key={`f${k}`}>
          <Draw
            d={mooring(m)}
            weight="hair"
            tone="mid"
            at={1.5 + k * 0.05}
            dur={0.8}
          />
          <Draw
            d={anchor(m.to)}
            weight="thin"
            tone="mid"
            at={1.8 + k * 0.05}
            dur={0.5}
          />
        </g>
      ))}

      {/* Flags: the dashboard's maintenance markers. */}
      <Fade at={2.4}>
        {flagged.map((x) => {
          const [fx, fy] = x.top;
          const y = fy - 16;
          return (
            <g key={`${x.i}-${x.j}`}>
              <path
                d={`M${fx} ${fy - 2}V${y + 6}`}
                className="dw-hair dw-mid"
              />
              <path d={`M${fx} ${y - 8}l8 13h-16z`} className="dw-solid" />
            </g>
          );
        })}
      </Fade>

      <Callout
        from={[callFlag.top[0], callFlag.top[1] - 22]}
        to={[290, 70]}
        text="Panel 017 · flagged"
        sub="Float pitch shift, check mooring"
        at={2.6}
        anchor="end"
      />
      <Callout
        from={p(6.5, 0.4, 0.5)}
        to={[716, 120]}
        text="PV module"
        sub="Tilted, on HDPE floats"
        at={2.2}
      />
      <Callout
        from={p(RAFT_X, 2.85, 0.05)}
        to={[716, 200]}
        text="Walkway float"
        at={2.25}
        size="minor"
      />
      <Callout
        from={p(RAFT_X + 1.6, RAFT_Y / 2, -DEPTH * 0.45)}
        to={[716, 300]}
        text="Mooring line"
        sub="Tension monitored"
        at={2.3}
      />
      <Callout
        from={p(RAFT_X + 2.6, RAFT_Y / 2 + 0.35, -DEPTH + 0.2)}
        to={[716, 400]}
        text="Concrete anchor"
        at={2.35}
        size="minor"
      />
      <Callout
        from={p(B.x1, B.y1 - 2, -DEPTH)}
        to={[716, 470]}
        text="Reservoir bed"
        at={2.4}
        size="minor"
      />
      <Callout
        from={p(B.x0 + 1.5, B.y1, 0)}
        to={[p(B.x0 + 1.5, B.y1, 0)[0] - 20, p(B.x0 + 1.5, B.y1, 0)[1] + 70]}
        text="Water line"
        at={2.35}
        size="minor"
        anchor="end"
      />

      <Fade at={2} className="dw-minor">
        <Label x={44} y={560} tone="faint">
          Batang Ai reservoir
        </Label>
        <Label x={44} y={576} tone="faint">
          Lubok Antu, Sri Aman
        </Label>
        <Label x={44} y={592} tone="ghost">
          Array 6 × 7 per block
        </Label>
      </Fade>
    </Sheet>
  );
}
