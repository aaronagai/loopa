import { home, primaryCta } from "@/content";
import { Button, Container, Eyebrow, Placeholder, Reveal } from "@/components/ui";
import { cn } from "@/lib/utils";
import { StackScale } from "./stack-scale";

const tones = {
  forest: { card: "bg-forest text-white", button: "light", media: "dark" },
  black: { card: "bg-black text-white", button: "light", media: "dark" },
  white: { card: "bg-white text-foreground border border-line", button: "dark", media: "light" },
} as const;

/**
 * Sand section with large cards that stick and stack as you scroll; each
 * card under the next one shrinks slightly (see StackScale).
 */
export function Solutions() {
  const { solutions } = home;
  return (
    <section id="capabilities" className="scroll-mt-[60px] bg-sand">
      <Container className="pt-16 pb-10 text-center md:pt-36">
        <Reveal>
          <h2 className="type-28 lg:type-48">{solutions.heading}</h2>
        </Reveal>
      </Container>

      <Container className="pb-16 md:pb-36">
        <StackScale>
          {solutions.cards.map((card, i) => {
            const tone = tones[card.tone];
            return (
              <div
                key={card.heading}
                data-stack-card
                className="mb-4 origin-top md:sticky md:mb-0"
                style={{ top: `${100 + i * 62}px` }}
              >
                <div
                  className={cn(
                    "flex w-full flex-col items-center justify-between gap-x-5 gap-y-[92px] overflow-hidden rounded-t-lg px-6 pt-7 pb-9 md:flex-row md:rounded-t-[20px] md:pt-12 md:pb-14 lg:pr-5 lg:pl-[85px] xl:min-h-[650px]",
                    tone.card,
                  )}
                >
                  <div className="self-stretch md:self-center">
                    <Eyebrow className="mb-6 md:mb-9">{card.eyebrow}</Eyebrow>
                    <h3 className="mb-4 max-w-[560px] type-28 lg:type-48">{card.heading}</h3>
                    <p className="mb-6 type-16 md:mb-10 md:max-w-[440px]">{card.body}</p>
                    <Button href={primaryCta.href} tone={tone.button}>
                      Talk to us
                    </Button>
                  </div>
                  <Placeholder
                    intent={`Product shot: ${card.eyebrow}`}
                    tone={tone.media}
                    className="aspect-[4/3] w-full shrink-0 rounded-lg md:h-[480px] md:w-[620px] md:max-w-[50%] md:aspect-auto"
                  />
                </div>
              </div>
            );
          })}
        </StackScale>
      </Container>
    </section>
  );
}
