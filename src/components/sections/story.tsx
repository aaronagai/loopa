import { home } from "@/content";
import { Container, Eyebrow, Placeholder, Reveal } from "@/components/ui";

/** Sand cards (Cohere's customer stories), telling the name story. */
export function Story() {
  const { story } = home;
  return (
    <section id="story" className="scroll-mt-[60px] pt-16 pb-12 md:pt-36 md:pb-20">
      <Container>
        <Reveal>
          <h2 className="mb-10 max-w-[600px] type-28 lg:mb-12 lg:type-48">{story.heading}</h2>
        </Reveal>
        <ul className="grid gap-4 md:grid-cols-3 lg:gap-6">
          {story.cards.map((card, i) => (
            <li key={card.eyebrow} className="flex">
              <Reveal delay={i * 100} className="flex w-full flex-col rounded-lg bg-sand p-4 text-ink lg:rounded-xl">
                <div className="mb-5 aspect-video w-full overflow-hidden rounded-[6px] md:rounded-[8px]">
                  <Placeholder intent={`Story image: ${card.eyebrow}`} tone="mid" className="h-full w-full" />
                </div>
                <Eyebrow className="mb-5 font-mono">{card.eyebrow}</Eyebrow>
                <h3 className="mb-10 type-20 lg:type-24">{card.heading}</h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
