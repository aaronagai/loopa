import { home, primaryCta } from "@/content";
import { ButtonLink, Placeholder } from "@/components/ui";

/** Runway-style hero: one full-bleed image, centred headline, one button. */
export function Hero() {
  const { hero } = home;
  return (
    <section
      id="top"
      className="relative isolate flex h-[calc(100svh-60px)] max-h-[960px] min-h-[560px] items-center justify-center overflow-hidden"
    >
      <Placeholder
        intent="Photo: full-bleed Sarawak landscape, e.g. aerial of Batang Lupar"
        tone="mid"
        className="absolute inset-0 -z-10"
      />
      {/* Darkens the image so white type stays readable on any photo. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/25" />

      <div className="flex flex-col items-center px-5 text-center text-white">
        <h1 className="max-w-[14ch] text-balance text-[52px] leading-[0.98] tracking-[-0.035em] md:text-[96px]">
          {hero.heading}
        </h1>
        {hero.body.map((p) => (
          <p key={p} className="mt-6 max-w-lg text-pretty text-base text-white/85 md:text-lg">
            {p}
          </p>
        ))}
        <ButtonLink href={primaryCta.href} variant="inverse" className="mt-8">
          {primaryCta.label}
        </ButtonLink>
      </div>
    </section>
  );
}
