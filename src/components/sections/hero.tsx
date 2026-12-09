import { home, primaryCta } from "@/content";
import Image from "next/image";
import { ButtonLink } from "@/components/ui";

/** Runway-style hero: one full-bleed image, centred headline, one button. */
export function Hero() {
  const { hero } = home;
  return (
    <section
      id="top"
      className="relative isolate flex h-[calc(100svh-60px)] max-h-[960px] min-h-[560px] items-center justify-center overflow-hidden"
    >
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
        className="-z-10 object-cover object-[60%_center] bg-[#1d2440]"
      />
      {/* Darkens the image so white type stays readable on any photo. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 45% 40% at 50% 55%, rgb(8 10 25 / 0.7), transparent), rgb(0 0 0 / 0.2)",
        }}
      />

      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="flex flex-col items-center px-5 text-center text-white">
        <h1 className="type-display max-w-[14ch] text-balance">
          {hero.heading}
        </h1>
        {hero.body.map((p) => (
          <p key={p} className="type-lead mt-6 max-w-lg text-pretty text-white/90 [text-shadow:0_1px_14px_rgb(0_0_0/0.6)]">
            {p}
          </p>
        ))}
        <ButtonLink href={primaryCta.href} className="mt-9">
          {primaryCta.label}
        </ButtonLink>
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
