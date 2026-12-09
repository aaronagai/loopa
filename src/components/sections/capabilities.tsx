import { home } from "@/content";
import { Eyebrow, Section } from "@/components/ui";
import { CapabilityStack } from "./capability-stack";

/** Capabilities drawn as one architecture stack (Rox reference). */
export function Capabilities() {
  const { capabilitiesIntro: intro } = home;
  return (
    <Section id="capabilities">
      <div className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <Eyebrow>{intro.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-balance text-3xl leading-[1.1] tracking-[-0.025em] md:text-[44px]">
            {intro.heading}
            <span className="block text-muted">{intro.subheading}</span>
          </h2>
        </div>
        <p className="max-w-sm text-pretty text-[15px] text-body md:col-span-4 md:col-start-9">
          {intro.body[0]}
        </p>
      </div>
      <div className="mt-10 md:mt-14">
        <CapabilityStack />
      </div>
    </Section>
  );
}
