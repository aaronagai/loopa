import { home, primaryCta } from "@/content";
import { ButtonLink, Container, Placeholder } from "@/components/ui";

export function Hero() {
  const { hero } = home;
  return (
    <section id="top" className="pt-16 pb-6 md:pt-24">
      <Container className="flex flex-col items-center text-center">
        <h1 className="max-w-4xl text-[44px] leading-[1.05] tracking-[-0.03em] md:text-[72px]">
          {hero.heading}
        </h1>
        {hero.body.map((p) => (
          <p key={p} className="mt-5 max-w-xl text-base text-body md:text-lg">
            {p}
          </p>
        ))}
        <div className="mt-8 flex items-center gap-6">
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
          <ButtonLink href={hero.secondaryCta.href} variant="text">
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>
      </Container>

      <Container className="mt-14 grid gap-4 md:mt-20 md:grid-cols-[2fr_1fr]">
        <Placeholder
          intent="Product shot: LOOPA dashboard over a landscape"
          className="aspect-[4/3] rounded-2xl md:aspect-auto md:h-[560px]"
        />
        <Placeholder
          intent="Photo: people at work in the field"
          tone="strong"
          className="hidden rounded-2xl md:block md:h-[560px]"
        />
      </Container>
    </section>
  );
}
