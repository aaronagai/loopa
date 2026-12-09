import { home, industries } from "@/content";
import { Container, Reveal } from "@/components/ui";
import { IndustryAccordion } from "./industry-accordion";

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-[60px]">
      <Container className="pt-16 pb-12 text-center md:pt-36 md:pb-20">
        <Reveal>
          <h2 className="type-28 lg:type-48">{home.industriesIntro.heading}</h2>
        </Reveal>
      </Container>
      <Container>
        <IndustryAccordion items={industries} />
      </Container>
    </section>
  );
}
