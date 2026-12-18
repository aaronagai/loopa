import { home, primaryCta } from "@/content";
import { ButtonLink } from "@/components/ui";
import { RiverPlan } from "@/components/drawings";

/**
 * Runway-style hero (centred headline, one main button) over a line drawing
 * of Batang Lupar, the river LOOPA is named after, so the first screen
 * speaks the same drawing language as the rest of the site.
 */
export function Hero() {
  const { hero } = home;
  return (
    <section
      id="top"
      className="relative isolate flex h-[calc(100svh-60px)] max-h-[960px] min-h-[560px] items-center justify-center overflow-hidden"
    >
      <RiverPlan className="absolute inset-x-0 bottom-0 -z-10 h-[58%] w-full md:inset-0 md:h-full dw-fixed" />
      {/* Clears the lines behind the type; fades the drawing into the page. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 42% 38% at 50% 50%, var(--background) 30%, transparent 100%)",
        }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-16 bg-gradient-to-b from-transparent to-background" />

      <div className="flex flex-col items-center px-5 text-center">
        <h1 className="type-display max-w-[14ch] text-balance">{hero.heading}</h1>
        {hero.body.map((p) => (
          <p key={p} className="type-lead mt-6 max-w-lg text-pretty text-body">
            {p}
          </p>
        ))}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <ButtonLink href={hero.secondary.href} variant="secondary">
            {hero.secondary.label}
          </ButtonLink>
        </div>
      </div>

      <div className="type-label pointer-events-none absolute inset-x-0 bottom-4 flex justify-between px-5 text-muted md:bottom-6 md:px-8">
        <span>{hero.plate.place}</span>
        <span className="hidden sm:inline">
          {hero.plate.coords} · {hero.plate.source}
        </span>
      </div>
    </section>
  );
}
