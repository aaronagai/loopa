import Image from "next/image";
import { home, primaryCta } from "@/content";
import { ButtonLink } from "@/components/ui";

/**
 * Atlas-style hero: one full-bleed sky (Mount Santubong breaking the
 * cloud), fine column lines over it, and the headline split into two
 * staggered uppercase blocks that sit on those columns, with the body set
 * in two steps beneath. Phone: same pieces, stacked flush left.
 */
const COLS = 8;

export function Hero() {
  const { hero } = home;
  const [first, second] = hero.lines;
  const [bodyA, bodyB] = hero.body;
  return (
    <section
      id="top"
      className="relative isolate h-[calc(100svh-60px)] max-h-[1000px] min-h-[600px] overflow-hidden bg-[#3b5468] text-white"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="(max-aspect-ratio: 2/1) 206vh, 100vw"
        className="-z-20 object-cover object-[38%_100%]"
      />
      {/* Keeps white type legible on the pale sky; fades into the page. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(10_14_20/0.35),rgb(10_14_20/0.08)_45%,rgb(10_14_20/0.2)_78%,var(--background))]"
      />

      {/* Column lines, plus two rules framing the headline. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 grid grid-cols-4 px-5 md:px-8 lg:grid-cols-8">
        {Array.from({ length: COLS }, (_, i) => (
          <span key={i} className={i >= 4 ? "hidden border-l border-white/15 lg:block" : "border-l border-white/15"} />
        ))}
      </div>

      <div className="grid h-full grid-cols-4 content-center px-5 md:px-8 lg:grid-cols-8">
        {/* full-width rules: above the headline, and between headline and body */}
        <span aria-hidden className="col-span-full -mx-5 mb-8 border-t border-white/15 md:-mx-8 lg:mb-10" />
        <h1 className="type-hero col-span-4 uppercase lg:col-span-8 lg:grid lg:grid-cols-8">
          <span className="block lg:col-span-4 lg:col-start-3">{first}</span>
          <span className="block lg:col-span-5 lg:col-start-4 lg:mt-[0.3em]">{second}</span>
        </h1>
        <span aria-hidden className="col-span-full -mx-5 mt-8 border-t border-white/15 md:-mx-8 lg:mt-10" />
        <div className="col-span-4 pt-8 lg:col-span-3 lg:col-start-5 lg:pt-10">
          <p className="type-lead max-w-[30rem] text-pretty text-white/90">
            {bodyA} <span className="lg:block lg:pl-[22%] lg:whitespace-nowrap">{bodyB}</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryCta.href} size="sm">
              {primaryCta.label}
            </ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="secondary" size="sm" className="border-white/40 text-white">
              {hero.secondary.label}
            </ButtonLink>
          </div>
        </div>
      </div>

      <a
        href={hero.image.credit.href}
        target="_blank"
        rel="noreferrer"
        className="absolute right-4 bottom-3 text-[11px] text-white/50 transition-colors duration-150 hover:text-white md:right-8"
      >
        {hero.image.credit.label}
      </a>
    </section>
  );
}
