import { home } from "@/content";
import { Container } from "@/components/ui";
import { CapabilityStack } from "./capability-stack";

/** Capabilities as one architecture diagram (copy of Rox). */
export function Capabilities() {
  const { capabilitiesIntro: intro } = home;
  return (
    <section id="capabilities" className="scroll-mt-20 bg-[#f5f4f2] py-20 md:py-28">
      <Container>
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="text-balance text-3xl leading-[1.12] tracking-[-0.03em] md:col-span-7 md:text-[44px]">
            {intro.heading}
            <span className="block text-[#8a8780]">{intro.subheading}</span>
          </h2>
          <p className="max-w-md text-pretty text-[15px] leading-relaxed text-[#8a8780] md:col-span-5 md:justify-self-end md:pb-1.5 md:text-[17px]">
            {intro.body[0]}
          </p>
        </div>
        <div className="mt-10 md:mt-14">
          <CapabilityStack />
        </div>
      </Container>
    </section>
  );
}
