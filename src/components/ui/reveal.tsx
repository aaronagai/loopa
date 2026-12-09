"use client";

import { useEffect, useRef, type ComponentProps } from "react";

type RevealProps = ComponentProps<"div"> & { delay?: number };

/** Fades content up (0.5s, translateY 25%) the first time it scrolls into view. */
export function Reveal({ delay = 0, style, ...props }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.reveal = "in";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ animationDelay: delay ? `${delay}ms` : undefined, ...style }}
      {...props}
    />
  );
}
