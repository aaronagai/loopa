import { useId } from "react";

/**
 * Fan of curved bands rising from the bottom edge, after Windsurf's mission
 * band. Read here as the Benak: a wave pushing upstream.
 */
const ENDS: [number, number][] = [
  [640, 0],
  [790, 0],
  [960, 0],
  [1000, 290],
  [1000, 500],
  [1000, 670],
  [1000, 810],
  [1000, 920],
];
const STARTS = [10, 120, 230, 340, 450, 560, 670, 780];

function curve(i: number) {
  const sx = STARTS[i];
  const [ex, ey] = ENDS[i];
  const cx = sx * 0.25 + ex * 0.75;
  const cy = 1000 * 0.62 + ey * 0.38;
  return { d: `M${sx} 1000 Q${cx} ${cy} ${ex} ${ey}`, ex, ey };
}

function region(i: number) {
  const { d, ex, ey } = curve(i);
  const corner = ey === 0 ? `L1000 0 ` : "";
  return `${d} ${ex === 1000 ? "" : corner}L1000 ${ey === 0 ? 0 : ey} L1000 1000 Z`;
}

export function StoryWave({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const fill = `wave-fill-${id}`;
  const fade = `wave-fade-${id}`;
  const mask = `wave-mask-${id}`;
  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={fill} x1="0" y1="1" x2="1" y2="0.15">
          <stop offset="0" stopColor="#ffc9a8" />
          <stop offset="0.22" stopColor="#ffe28a" />
          <stop offset="0.38" stopColor="#f2a3d9" />
          <stop offset="0.6" stopColor="#3f7bff" />
          <stop offset="1" stopColor="#0b4fd9" />
        </linearGradient>
        <linearGradient id={fade} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0.35" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={mask}>
          <rect width="1000" height="1000" fill={`url(#${fade})`} />
        </mask>
      </defs>
      <g mask={`url(#${mask})`}>
        <path d={region(0)} fill={`url(#${fill})`} />
        {STARTS.slice(1).map((_, k) => (
          <path key={k} d={region(k + 1)} fill="#011a3d" fillOpacity={0.1} />
        ))}
        {STARTS.map((_, i) => (
          <path
            key={i}
            d={curve(i).d}
            fill="none"
            stroke="#d9b8ff"
            strokeOpacity={0.75}
            strokeWidth={1.4}
            strokeDasharray="7 7"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}
