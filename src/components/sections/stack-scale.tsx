"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Scales each sticky card down a little as the next card slides over it,
 * so the stack reads as layered paper. Transform-only, one rAF per scroll.
 */
export function StackScale({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(min-width: 768px)").matches) return;
    const cards = [...root.querySelectorAll<HTMLElement>("[data-stack-card]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const top = parseFloat(card.style.top) || 0;
        const nextRect = next.getBoundingClientRect();
        const cardHeight = card.offsetHeight;
        // 0 when the next card is a full card-height below, 1 when it has landed.
        const progress = Math.min(Math.max(1 - (nextRect.top - top) / cardHeight, 0), 1);
        const inner = card.firstElementChild as HTMLElement;
        inner.style.transform = `scale(${1 - progress * 0.024})`;
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-0 [&_[data-stack-card]>div]:origin-top [&_[data-stack-card]>div]:will-change-transform">
      {children}
    </div>
  );
}
