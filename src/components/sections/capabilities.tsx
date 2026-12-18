import { home } from "@/content";
import { Section, SectionHeader } from "@/components/ui";
import { CapabilityStack } from "./capability-stack";

/** Capabilities as one connected stack: exploded drawing + layer list. */
export function Capabilities() {
  const { capabilitiesIntro: intro } = home;
  return (
    <Section id="capabilities" className="border-t border-line">
      <SectionHeader
        heading={intro.heading}
        sub={intro.subheading}
        aside={<p className="type-body max-w-md text-pretty text-body">{intro.body[0]}</p>}
      />
      <div className="mt-12 md:mt-16">
        <CapabilityStack />
      </div>
    </Section>
  );
}
