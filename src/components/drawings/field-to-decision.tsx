"use client";

import { Draw, Fade, Label, Sheet } from "./sheet";

/**
 * Approach: how a LOOPA system sits inside an operation. Four stations,
 * field to decision, joined by flowing lines, and a return line underneath:
 * decisions go back to the field, which is the loop in the name.
 */
const Y = 175;
const XS = [150, 380, 610, 840];
const STATIONS = [
  { name: "Field", sub: "Sensors · drones · surveys" },
  { name: "Data", sub: "Collected · joined · cleaned" },
  { name: "Intelligence", sub: "Analytics · AI · spatial models" },
  { name: "Operations", sub: "Dashboards · alerts · decisions" },
];

function Field({ cx, at }: { cx: number; at: number }) {
  const rows = [0.25, 0.5, 0.75]
    .map((t) => {
      const x = cx - 60 + 60 * t;
      const y = 215 - 30 * t;
      return `M${x} ${y}l60 30`;
    })
    .join("");
  return (
    <g>
      <Draw d={`M${cx - 60} 215L${cx} 185L${cx + 60} 215L${cx} 245Z`} at={at} dur={0.7} />
      <Draw d={rows} weight="hair" tone="faint" at={at + 0.3} dur={0.5} />
      {/* sensor mast */}
      <Draw
        d={`M${cx + 28} 218V146M${cx + 21} 146h14v-12h-14ZM${cx + 40} 132a10 10 0 0 1 0 16M${cx + 46} 126a18 18 0 0 1 0 28`}
        at={at + 0.4}
        dur={0.6}
      />
      {/* drone, scanning the plot */}
      <Draw
        d={`M${cx - 46} 112L${cx - 10} 128M${cx - 46} 128L${cx - 10} 112`}
        at={at + 0.5}
        dur={0.4}
      />
      <Fade at={at + 0.7}>
        {[
          [-46, 112],
          [-10, 128],
          [-46, 128],
          [-10, 112],
        ].map(([dx, dy]) => (
          <circle key={`${dx}${dy}`} cx={cx + dx} cy={dy} r={5} className="dw-hair dw-strong" />
        ))}
      </Fade>
      <Draw d={`M${cx - 28} 134V196`} weight="hair" tone="faint" dashed at={at + 0.6} dur={0.4} />
    </g>
  );
}

function Data({ cx, at }: { cx: number; at: number }) {
  const rx = 44;
  const ry = 12;
  const tops = [140, 172, 204];
  const d =
    `M${cx - rx} ${tops[0]}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0` +
    tops.map((y) => `M${cx - rx} ${y}a${rx} ${ry} 0 0 0 ${2 * rx} 0`).join("") +
    `M${cx - rx} ${tops[0]}V${tops[2]}M${cx + rx} ${tops[0]}V${tops[2]}`;
  return <Draw d={d} at={at} dur={0.9} />;
}

function Intelligence({ cx, at }: { cx: number; at: number }) {
  const n: [number, number][] = [
    [-48, -28],
    [-2, -52],
    [46, -24],
    [-34, 26],
    [32, 30],
    [0, -2],
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [2, 4],
    [3, 4],
    [5, 0],
    [5, 1],
    [5, 2],
    [5, 3],
    [5, 4],
  ];
  const d = edges.map(([a, b]) => `M${cx + n[a][0]} ${Y + n[a][1]}L${cx + n[b][0]} ${Y + n[b][1]}`).join("");
  return (
    <g>
      <Draw d={d} weight="hair" tone="mid" at={at} dur={0.8} />
      <Fade at={at + 0.4}>
        {n.map(([dx, dy], i) => (
          <circle
            key={i}
            cx={cx + dx}
            cy={Y + dy}
            r={i === 5 ? 8 : 5}
            className={i === 5 ? "dw-solid" : "dw-thin dw-strong dw-occ-fill"}
          />
        ))}
      </Fade>
    </g>
  );
}

function Operations({ cx, at }: { cx: number; at: number }) {
  return (
    <g>
      <Draw
        d={`M${cx - 62} 124H${cx + 62}V206H${cx - 62}ZM${cx} 206V226M${cx - 26} 226H${cx + 26}`}
        at={at}
        dur={0.8}
      />
      <Draw
        d={`M${cx - 48} 188L${cx - 30} 176L${cx - 14} 182L${cx + 4} 160L${cx + 20} 168L${cx + 46} 142`}
        weight="thin"
        tone="mid"
        at={at + 0.5}
        dur={0.6}
      />
      <Draw d={`M${cx - 48} 140H${cx - 12}M${cx - 48} 150H${cx - 26}`} weight="hair" tone="faint" at={at + 0.5} dur={0.4} />
      <Fade at={at + 0.9}>
        <circle cx={cx + 46} cy={142} r={4} className="dw-dot" />
      </Fade>
    </g>
  );
}

const glyphs = [Field, Data, Intelligence, Operations];

export function FieldToDecision() {
  return (
    <Sheet
      number="LP-05"
      product="Field to decision"
      title="System diagram"
      scale="NTS"
      source="One connected system"
      size={[1000, 480]}
      grid={[8, 3]}
      label="System diagram: data moves from the field (sensors, drones, surveys) into a data layer, then analytics and AI, then the dashboards and alerts operations teams use; their decisions feed back to the field."
    >
      {STATIONS.map((s, i) => {
        const Glyph = glyphs[i];
        const cx = XS[i];
        const at = 0.5 + i * 0.45;
        return (
          <g key={s.name}>
            <Glyph cx={cx} at={at} />
            <Fade at={at + 0.6}>
              <Label x={cx} y={268} anchor="middle" tone="faint">
                {String(i + 1).padStart(2, "0")}
              </Label>
              <Label x={cx} y={288} anchor="middle" size="key" tone="strong">
                {s.name}
              </Label>
              <Label x={cx} y={306} anchor="middle" tone="faint">
                {s.sub}
              </Label>
            </Fade>
            {i < 3 && (
              <g>
                <Draw
                  d={`M${cx + 80} ${Y}H${XS[i + 1] - 80}`}
                  weight="hair"
                  tone="mid"
                  at={at + 0.4}
                  dur={0.4}
                />
                <Draw
                  d={`M${XS[i + 1] - 88} ${Y - 5}L${XS[i + 1] - 80} ${Y}L${XS[i + 1] - 88} ${Y + 5}`}
                  weight="hair"
                  tone="mid"
                  at={at + 0.7}
                  dur={0.2}
                />
                <path d={`M${cx + 80} ${Y}H${XS[i + 1] - 80}`} className="dw-flow dw-thin dw-strong" />
              </g>
            )}
          </g>
        );
      })}

      {/* The loop: decisions go back to the field. */}
      <Draw
        d={`M${XS[3]} 322V352H${XS[0]}V322`}
        weight="hair"
        tone="faint"
        dashed
        at={2.6}
        dur={0.6}
      />
      <Draw
        d={`M${XS[0] - 5} 330L${XS[0]} 322L${XS[0] + 5} 330`}
        weight="hair"
        tone="mid"
        at={2.9}
        dur={0.2}
      />
      <Fade at={3}>
        <Label x={XS[0] + 14} y={372} tone="faint">
          Decisions go back to the field
        </Label>
      </Fade>
    </Sheet>
  );
}
