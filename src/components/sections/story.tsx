import { home, site } from "@/content";
import { Section, SectionHeader } from "@/components/ui";

export function Story() {
  return (
    <Section id="story">
      <SectionHeader {...home.story} />
      <p className="mt-6">{site.signoff}</p>
    </Section>
  );
}
