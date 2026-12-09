import Image from "next/image";
import Link from "next/link";
import { home, primaryCta, site } from "@/content";
import { Container } from "@/components/ui";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Full-bleed grainy sky banner after Altitude's "One stack for every payment" CTA. */
export function Contact() {
  const { contact } = home;
  // TODO: point at a real channel once confirmed (site.contact.email).
  const href = site.contact.email ? `mailto:${site.contact.email}` : primaryCta.href;

  return (
    <section id="contact" className="relative isolate scroll-mt-16 overflow-hidden bg-[#4b93b8]">
      <Image
        src={contact.image.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 origin-[58%_0%] scale-[2.6] object-cover object-[58%_0%] blur-[10px] saturate-[0.8] hue-rotate-[-14deg]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#3d8fb8]/35 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.22] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      <Container className="grid gap-8 py-24 md:min-h-[400px] md:grid-cols-2 md:items-center md:gap-12 md:px-16 lg:px-[6.5rem]">
        <h2 className="max-w-[17ch] text-[40px] leading-[1.02] tracking-[-0.035em] text-balance text-white md:text-[60px]">
          {contact.heading}
        </h2>
        <div className="flex flex-col items-start gap-6">
          <p className="max-w-[30rem] text-[16px] leading-[1.45] text-white md:text-[18px]">{contact.body}</p>
          <Link
            href={href}
            className="inline-flex h-12 items-center rounded-full bg-black px-6 text-[16px] text-white transition-[background-color,transform] duration-150 hover:bg-[#222] active:scale-[0.97] md:h-[52px] md:px-7 md:text-[17px]"
          >
            {primaryCta.label}
          </Link>
        </div>
      </Container>

      <a
        href={contact.image.credit.href}
        target="_blank"
        rel="noreferrer"
        className="absolute right-4 bottom-3 text-[11px] text-white/55 transition-colors hover:text-white md:right-8"
      >
        {contact.image.credit.label}
      </a>
    </section>
  );
}
