import { home } from "@/content";
import { Section } from "@/components/ui";
import { BenakSection } from "@/components/drawings";

/**
 * Split story block (after Ramp): heading left, statement + two columns
 * right, then the Benak drawn as a long section: the image the name
 * comes from.
 */
export function Story() {
  const { story } = home;
  const [lead, ...rest] = story.paragraphs;
  return (
    <Section id="story" className="border-t border-line" containerClassName="grid gap-8 md:grid-cols-12 md:gap-8">
      <h2 className="type-h2 md:col-span-5">{story.heading}</h2>
      <div className="md:col-span-7">
        <p className="type-h3 text-balance">{lead}</p>
        <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 sm:gap-10 md:mt-16">
          {rest.map((p) => (
            <p key={p} className="type-body text-body">
              {p}
            </p>
          ))}
        </div>
      </div>
      <figure className="mt-8 border border-line bg-background md:col-span-12 md:mt-12">
        <BenakSection />
      </figure>
    </Section>
  );
}
