import Image from "next/image";
import { home } from "@/content";
import { Logo } from "@/components/brand/logo";
import { ContactForm } from "./contact-form";

/** Split contact block after Altitude's "Book a demo": dark form left, photo right. */
export function Contact() {
  const { image } = home.contact;
  return (
    <section id="contact" className="scroll-mt-16 bg-[#141414] p-3 md:p-4">
      <div className="grid gap-3 md:min-h-[calc(100svh-92px)] md:grid-cols-2 md:gap-4">
        <div className="flex flex-col items-center justify-between gap-12 px-5 pt-16 pb-8 md:pt-24">
          <div className="flex w-full flex-1 items-center justify-center">
            <ContactForm />
          </div>
          <Logo className="h-[13px] w-auto text-white/90" />
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-xl md:min-h-0">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[55%_center] saturate-[0.72] contrast-[0.94] brightness-[0.97]" />
          <a
            href={image.credit.href}
            target="_blank"
            rel="noreferrer"
            className="absolute right-3 bottom-2.5 text-[11px] text-white/60 transition-colors hover:text-white"
          >
            {image.credit.label}
          </a>
        </div>
      </div>
    </section>
  );
}
