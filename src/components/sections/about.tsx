import { home } from "@/content";
import { Section, SectionHeader } from "@/components/ui";

export function About() {
  return (
    <Section id="about">
      <SectionHeader {...home.about} />
    </Section>
  );
}
