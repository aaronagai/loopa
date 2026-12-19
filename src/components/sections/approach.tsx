import Image from "next/image";
import { home } from "@/content";
import { Container } from "@/components/ui";

/**
 * Full-screen statement after Helsing's: one dark image lit from the right,
 * text at the bottom left, the heading's first line indented and the body in
 * a narrow column set further in. Nothing moves; the image does the work.
 */
export function Approach() {
  const { approach } = home;
  return (
    <section id="approach" className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-black">
      <Image src={approach.image.src} alt="" fill sizes="100vw" className="-z-20 object-cover object-[78%_50%] md:object-center" />
      {/* Wide: dark from the left. Phone: dark from the bottom. */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#000_30%,rgb(0_0_0/0.75)_58%,transparent)] md:bg-[linear-gradient(to_right,#050203_43%,rgb(5_2_3/0.66)_58%,transparent_82%),linear-gradient(to_top,rgb(0_0_0/0.8),transparent_45%)]"
      />
      <Container className="pt-[45svh] pb-20 md:pt-32 md:pb-24">
        <h2 className="max-w-[16em] indent-[11.1%] text-[2.25rem] leading-[0.95] tracking-[-0.015em] text-white md:text-[clamp(3.25rem,5vw,4.5rem)] md:leading-[0.92]">
          {approach.heading}
        </h2>
        <div className="mt-8 flex flex-col gap-6 md:mt-12 md:ml-[16.9%] md:max-w-[34.5rem]">
          {approach.body.map((p) => (
            <p key={p} className="type-lead text-pretty text-white md:text-[1.25rem] md:leading-[1.3]">
              {p}
            </p>
          ))}
        </div>
      </Container>
      <a
        href={approach.image.credit.href}
        target="_blank"
        rel="noreferrer"
        className="absolute right-4 bottom-3 text-[11px] text-white/60 transition-colors hover:text-white md:right-8"
      >
        {approach.image.credit.label}
      </a>
    </section>
  );
}
