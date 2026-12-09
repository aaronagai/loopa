import { home } from "@/content";

/**
 * Infinite marquee (69s loop, pauses on hover). Cohere runs client logos
 * here; LOOPA runs the sectors it serves until there are logos to show.
 */
export function Ticker() {
  const { ticker } = home;
  const row = (hidden?: boolean) => (
    <div aria-hidden={hidden} className="flex w-max items-center gap-[var(--gap)]" style={{ marginRight: "var(--gap)" }}>
      {ticker.items.map((item) => (
        <div key={item} className="flex h-[60px] shrink-0 items-center justify-center px-4 py-1 font-display type-24 whitespace-nowrap text-black/80">
          {item}
        </div>
      ))}
    </div>
  );

  return (
    <section className="overflow-hidden pt-10 pb-12 md:pb-20">
      <p className="mb-5 px-4 text-center type-16 sm:mb-6 lg:px-10 lg:type-18">{ticker.heading}</p>
      <div className="group/ticker relative w-full overflow-hidden py-2 [--gap:24px] lg:[--gap:84px]">
        <div
          className="flex w-max animate-marquee group-hover/ticker:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]"
          style={{ ["--marquee-duration" as string]: "69000ms" }}
        >
          {row()}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
