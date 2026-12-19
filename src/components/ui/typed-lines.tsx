"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHKLNOPRSTUVXYZ0123456789/<>#";
const START = 250; // ms before the first letter
const SCRAMBLE = 260; // ms each letter flickers before it settles
const FLICKER = 45; // ms between random characters
const random = (min: number, max: number) => min + Math.random() * (max - min);

type Frame = { typed: number; settled: number; glyphs: string[] };

/**
 * Types its lines out once on load, left to right at an uneven pace; each new
 * letter runs through random characters before it locks in. Every letter keeps
 * its final width throughout, so nothing around it moves. Decorative: pair it
 * with screen-reader text. Reduced motion: the finished text straight away.
 */
export function TypedLines({ lines, className }: { lines: string[]; className?: string }) {
  const total = lines.join("").length;
  const [frame, setFrame] = useState<Frame>({ typed: 0, settled: 0, glyphs: [] });

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const at: number[] = [];
    let t = START;
    for (let i = 0; i < total; i++) {
      at.push(t);
      t += Math.random() < 0.15 ? random(110, 190) : random(25, 75);
    }
    let id = 0;
    let begin: number | undefined;
    let last = -Infinity;
    const tick = (now: number) => {
      begin ??= now;
      const ms = still ? Infinity : now - begin;
      const settled = at.filter((a) => ms >= a + SCRAMBLE).length;
      if (now - last >= FLICKER || settled === total) {
        last = now;
        const typed = at.filter((a) => ms >= a).length;
        setFrame({
          typed,
          settled,
          glyphs: Array.from({ length: typed - settled }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
        });
      }
      if (settled < total) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [total]);

  const { typed, settled, glyphs } = frame;
  return (
    <span aria-hidden className={className}>
      {lines.map((line, l) => {
        const offset = lines.slice(0, l).join("").length;
        return (
          <span key={l} className="block whitespace-nowrap">
            {line.split("").map((c, j) => {
              const i = offset + j;
              const glyph = i >= settled && i < typed && c !== " " ? glyphs[i - settled] : null;
              return (
                <span key={j} className="relative inline-block whitespace-pre">
                  <span className={i < settled ? undefined : "opacity-0"}>{c}</span>
                  {glyph && <span className="absolute inset-0 text-center opacity-80">{glyph}</span>}
                  {i === typed - 1 && settled < total && (
                    <span className="absolute inset-y-[0.12em] -right-[0.1em] w-[0.06em] bg-current" />
                  )}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
