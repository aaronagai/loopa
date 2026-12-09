import { home } from "@/content";
import { Container } from "@/components/ui";

/** Split story block (after Ramp's "Our Story"): heading left, statement + two columns right. */
export function Story() {
  const { story } = home;
  const [lead, ...rest] = story.paragraphs;
  return (
    <section id="story" className="scroll-mt-16 bg-white pt-20 pb-6 md:pt-32 md:pb-10">
      <Container className="grid gap-8 md:grid-cols-2 md:gap-10">
        <h2 className="text-[36px] leading-none tracking-[-0.03em] md:text-[52px]">
          {story.heading}
        </h2>
        <div>
          <p className="text-[24px] leading-[1.25] tracking-[-0.015em] text-balance md:text-[32px]">
            {lead}
          </p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 sm:gap-10 md:mt-16">
            {rest.map((p) => (
              <p key={p} className="text-[15px] leading-[1.55] text-body md:text-[16px]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
