import { home } from "@/content";
import { Eyebrow, Placeholder, Section } from "@/components/ui";

/** Warm card row (Cohere's "latest news" cards), telling the name story. */
export function Story() {
  const { story } = home;
  return (
    <Section id="story" className="pt-0 md:pt-0">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-3xl tracking-[-0.025em] md:text-[44px]">{story.heading}</h2>
        <p className="text-sm text-body">{story.aside}</p>
      </div>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {story.cards.map((card) => (
          <li key={card.label} className="flex flex-col gap-5 rounded-xl bg-surface p-2 pb-8">
            <Placeholder
              intent={`Image: ${card.label}`}
              tone="strong"
              className="aspect-[16/7] rounded-lg"
            />
            <div className="flex flex-col gap-3 px-3">
              <Eyebrow>{card.label}</Eyebrow>
              <p className="text-lg leading-snug tracking-tight">{card.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
