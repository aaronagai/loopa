import { home, primaryCta } from "@/content";
import { Button, Placeholder } from "@/components/ui";

/** Full-bleed image CTA: 60px headline and a white pill, centred. */
export function Closing() {
  const { closing } = home;
  return (
    <section
      id="contact"
      className="relative z-0 flex w-full scroll-mt-[60px] flex-col overflow-hidden bg-moss px-4 pt-12 pb-12 text-white md:min-h-[400px] md:justify-center md:pt-20 md:pb-20 lg:min-h-[500px] lg:px-10 xl:min-h-[600px]"
    >
      <Placeholder intent="Photo: the Benak tidal bore, aerial" tone="mid" className="absolute inset-0 -z-10" />
      <div className="flex aspect-square flex-col items-center justify-center text-center sm:aspect-auto">
        <h2 className="max-w-[892px] font-display type-32 lg:type-60">{closing.heading}</h2>
        <div className="mt-8">
          {/* TODO: point at a real channel once confirmed (site.contact.email). */}
          <Button href={primaryCta.href} tone="light">
            {primaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
