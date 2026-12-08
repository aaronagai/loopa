import { capabilities, home } from "@/content";
import { Section, SectionHeader } from "@/components/ui";

export function Capabilities() {
  return (
    <Section id="capabilities">
      <SectionHeader {...home.capabilitiesIntro} />
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {capabilities.map((capability) => (
          <li key={capability.id}>{capability.name}</li>
        ))}
      </ul>
    </Section>
  );
}
