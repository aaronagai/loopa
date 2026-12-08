import { home } from "@/content";
import { Section, SectionHeader } from "@/components/ui";

export function Hero() {
  return (
    <Section id="top">
      <SectionHeader as="h1" {...home.hero} />
    </Section>
  );
}
