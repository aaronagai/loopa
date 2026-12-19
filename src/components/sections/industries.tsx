import Image from "next/image";
import { ArrowUpRight } from "reicon-react";
import { home, industries, industryCredits } from "@/content";
import { Container, sectionY } from "@/components/ui";
import { cn } from "@/lib/utils";
import { PlotPhoto } from "./plot-photo";

/** Tall, wide, square, square: Anduril's product grid. */
const spans = ["aspect-[4/5] md:col-span-4 md:row-span-2 md:aspect-auto", "md:col-span-8 md:aspect-[2.04]", "md:col-span-4", "md:col-span-4"];
const sizes = ["(min-width: 768px) 33vw, 100vw", "(min-width: 768px) 66vw, 100vw"];

/**
 * Full-bleed image tiles with the name at the bottom left. On hover the line
 * under the name opens and lifts it while an arrow fades in (.tile-more in
 * globals.css); the image itself stays still. Touch screens show the line.
 */
export function Industries() {
  return (
    <section id="industries" className={`scroll-mt-16 ${sectionY}`}>
      <Container>
        <h2 className="type-h2 max-w-3xl text-balance">{home.industriesIntro.heading}</h2>
        <ul className="mt-12 grid gap-2 md:mt-16 md:grid-cols-12 md:gap-x-[18px] md:gap-y-5">
          {industries.map((item, i) => (
            <li key={item.id} className={cn("aspect-square", spans[i])}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener"
                className="tile relative isolate block h-full overflow-hidden bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
              >
                {item.plot ? (
                  <PlotPhoto image={item.image} plot={item.plot} sizes={sizes[i] ?? sizes[0]} />
                ) : (
                  <Image src={item.image.src} alt={item.image.alt} fill sizes={sizes[i] ?? sizes[0]} className="-z-20 object-cover object-[70%_50%]" />
                )}
                <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(0_0_0/0.75),rgb(0_0_0/0.25)_30%,transparent_55%)]" />
                <div className="absolute inset-x-5 bottom-6 pr-8 text-white md:bottom-8">
                  <h3 className="type-h3 font-bold md:max-lg:text-lg">{item.name}</h3>
                  <div className="tile-more">
                    <p className="type-body overflow-hidden">
                      <span className="block pt-2">{item.short}</span>
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={18} aria-hidden className="tile-arrow absolute right-5 bottom-7 text-white md:bottom-9" />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
          {industryCredits.map((c) => (
            <a key={c.href} href={c.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-foreground">
              {c.label}
            </a>
          ))}
        </p>
      </Container>
    </section>
  );
}
