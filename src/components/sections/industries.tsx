import { home, industries } from "@/content";
import { Section, SectionHeader } from "@/components/ui";

export function Industries() {
  return (
    <Section id="industries">
      <SectionHeader {...home.industriesIntro} />
      <ul className="mt-8 grid gap-8 md:grid-cols-3">
        {industries.map((industry) => (
          <li key={industry.id} className="flex flex-col gap-2">
            <h3>{industry.name}</h3>
            <p>{industry.summary}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
