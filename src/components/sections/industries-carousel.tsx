"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "reicon-react";
import type { Industry } from "@/types/content";
import { Container, Placeholder } from "@/components/ui";
import { cn } from "@/lib/utils";

type CarouselProps = { heading: string; items: Industry[] };

/**
 * Horizontal card rail: arrows top-right, progress bar below.
 * Native scroll + snap, so touch, trackpad and keyboard all work.
 */
export function Carousel({ heading, items }: CarouselProps) {
  const rail = useRef<HTMLUListElement>(null);
  const [state, setState] = useState({ start: true, end: false, ratio: 1, progress: 0 });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      start: el.scrollLeft <= 2,
      end: el.scrollLeft >= max - 2,
      ratio: el.clientWidth / el.scrollWidth,
      progress: max > 0 ? el.scrollLeft / max : 0,
    });
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.clientWidth + 16), behavior: "smooth" });
  };

  const scrollable = state.ratio < 0.999;

  return (
    <>
      <Container className="flex items-end justify-between gap-6">
        <h2 className="max-w-2xl text-balance text-3xl leading-[1.1] tracking-[-0.025em] md:text-[44px]">
          {heading}
        </h2>
        {scrollable && (
          <div className="hidden shrink-0 gap-1 md:flex">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                aria-label={dir === -1 ? "Previous" : "Next"}
                disabled={dir === -1 ? state.start : state.end}
                onClick={() => step(dir)}
                className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-[opacity,transform,background-color] duration-(--duration-fast) ease-out hover:bg-white/20 active:scale-[0.94] disabled:pointer-events-none disabled:opacity-30"
              >
                {dir === -1 ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
              </button>
            ))}
          </div>
        )}
      </Container>

      <Container className="mt-10">
        <ul
          ref={rail}
          onScroll={measure}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:-mx-8 md:scroll-px-8 md:px-8"
        >
          {items.map((item) => (
            <li
              key={item.id}
              className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[27%]"
            >
              <article className="group relative aspect-[4/4.4] overflow-hidden rounded-xl bg-[#1c1c1f]">
                <Placeholder
                  intent={`Photo: ${item.name}`}
                  className="absolute inset-0 bg-[#232327] transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                {/* Keeps the title and line readable once photos go in. */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.45),transparent_35%,transparent_60%,rgb(0_0_0/0.55))]"
                />
                <h3 className="absolute top-5 left-5 right-5 text-xl leading-tight tracking-tight md:text-2xl">
                  {item.name}
                </h3>
                <p className="absolute right-5 bottom-5 left-5 max-w-sm text-[14px] leading-snug text-white/70">
                  {item.summary}
                </p>
              </article>
            </li>
          ))}
        </ul>

        {scrollable && (
          <div className="mx-auto mt-8 h-[3px] w-full max-w-xs overflow-hidden rounded-full bg-white/15">
            <div
              className={cn("h-full rounded-full bg-white")}
              style={{
                width: `${state.ratio * 100}%`,
                transform: `translateX(${(state.progress * (1 - state.ratio) * 100) / state.ratio}%)`,
              }}
            />
          </div>
        )}
      </Container>
    </>
  );
}
