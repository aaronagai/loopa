import Image from "next/image";
import { home, primaryCta, site } from "@/content";
import { ButtonLink, Container } from "@/components/ui";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Full-bleed grainy sky banner after Altitude's "One stack for every payment" CTA. */
export function Contact() {
  const { contact } = home;
  // TODO: point at a real channel once confirmed (site.contact.email).
  const href = site.contact.email ? `mailto:${site.contact.email}` : primaryCta.href;

  return (
    <section id="contact" className="relative isolate scroll-mt-16 overflow-hidden bg-[#0d2a36]">
      <Image
        src={contact.image.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 origin-[58%_0%] scale-[2.6] object-cover object-[58%_0%] blur-[10px] saturate-[0.75] hue-rotate-[-14deg] brightness-[0.5]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/70 via-transparent to-background/60" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.22] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      <Container className="grid gap-8 py-24 md:min-h-[440px] md:grid-cols-12 md:items-center md:py-32">
        <h2 className="type-h2 max-w-[16ch] text-balance text-white md:col-span-7">
          {contact.heading}
        </h2>
        <div className="flex flex-col items-start gap-6 md:col-span-5">
          <p className="type-lead max-w-[30rem] text-white">{contact.body}</p>
          <ButtonLink href={href}>
            {primaryCta.label}
          </ButtonLink>
        </div>
      </Container>

      <a
        href={contact.image.credit.href}
        target="_blank"
        rel="noreferrer"
        className="absolute right-4 bottom-3 text-[11px] text-white/40 transition-colors hover:text-white md:right-8"
      >
        {contact.image.credit.label}
      </a>
    </section>
  );
}
