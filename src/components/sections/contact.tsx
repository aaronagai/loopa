import { home, primaryCta, site } from "@/content";
import { Container, NotchedLink, Placeholder } from "@/components/ui";

/** Lavender CTA panel with a shape bleeding off the right edge. */
export function Contact() {
  const { contact } = home;
  // TODO: point at a real channel once confirmed (site.contact.email).
  const href = site.contact.email ? `mailto:${site.contact.email}` : primaryCta.href;

  return (
    <section id="contact" className="scroll-mt-16 overflow-hidden bg-cta">
      <Container className="relative grid min-h-[420px] items-center md:grid-cols-2">
        <div className="relative z-10 flex flex-col gap-5 py-20">
          <h2 className="text-3xl tracking-[-0.025em] md:text-[44px]">{contact.heading}</h2>
          {contact.body?.map((p) => (
            <p key={p} className="max-w-md text-body">
              {p}
            </p>
          ))}
          <NotchedLink href={href} className="mt-6 self-start">
            {primaryCta.label}
          </NotchedLink>
        </div>
        <div aria-hidden className="relative hidden h-full md:block">
          <Placeholder
            intent="Brand shape / 3D render"
            tone="strong"
            className="absolute top-12 -right-24 h-[380px] w-[300px] rotate-[14deg] rounded-[48px]"
          />
          <Placeholder
            intent="Brand shape / 3D render"
            className="absolute -bottom-24 right-56 h-[220px] w-[220px] -rotate-[18deg] rounded-[40px]"
          />
        </div>
      </Container>
    </section>
  );
}
