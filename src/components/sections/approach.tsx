import { home, primaryCta } from "@/content";
import { ArrowLink, Container, Reveal } from "@/components/ui";

/** Deep pine band (Cohere's security band), with a row of capability marks. */
export function Approach() {
  const { approach } = home;
  return (
    <section id="approach" className="scroll-mt-[60px] bg-pine text-white">
      <Container className="pt-16 text-center md:pt-24">
        <Reveal>
          <h2 className="mx-auto mb-4 max-w-[1128px] type-28 lg:type-48">{approach.heading}</h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mx-auto mb-6 type-16 lg:mb-10 lg:w-[655px] lg:type-18">{approach.body}</p>
        </Reveal>
        <Reveal delay={150} className="flex justify-center">
          <ArrowLink href={primaryCta.href} className="text-white lg:type-18">
            Talk to us
          </ArrowLink>
        </Reveal>
      </Container>

      <Container className="pt-10 pb-12 md:pb-20">
        <ul className="mx-auto flex w-fit max-w-[392px] flex-wrap justify-center gap-x-4 gap-y-6 md:max-w-[408px] md:gap-x-6 md:gap-y-8 lg:max-w-none lg:gap-[55px]">
          {approach.pillars.map((pillar) => (
            <li key={pillar} className="flex w-[120px] shrink-0 flex-col items-center gap-3">
              {/* TODO: replace with a capability icon or badge. */}
              <div aria-hidden className="size-[88px] rounded-full bg-white/15" />
              <p className="text-center type-14">{pillar}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
