"use client";

import { useState } from "react";
import { primaryCta } from "@/content";
import type { Industry } from "@/types/content";
import { ArrowLink, Placeholder, Reveal } from "@/components/ui";
import { cn } from "@/lib/utils";

const shades = ["bg-placeholder", "bg-[#dcdce0]", "bg-[#d4d4d8]"];

/**
 * Image left, accordion right. The open item gets a 2px coral-violet-blue
 * underline and expands over 700ms; the image cross-fades to match.
 */
export function IndustryAccordion({ items }: { items: Industry[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col md:flex-row md:gap-24 lg:gap-44 md:[&>div]:w-1/2">
      <Reveal className="mb-10 md:mb-0">
        <div className="relative aspect-[629/694] overflow-hidden rounded-[22px]">
          {items.map((item, i) => (
            <Placeholder
              key={item.id}
              intent={`Industry visual: ${item.name}`}
              className={cn(
                "absolute inset-0 transition-opacity duration-700 ease-in-out",
                shades[i % shades.length],
                i === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
      </Reveal>

      <Reveal className="md:max-w-[555px]">
        <ul className="w-full">
          {items.map((item, i) => {
            const open = i === active;
            const panelId = `industry-${item.id}`;
            return (
              <li key={item.id} className="w-full overflow-hidden">
                <div
                  className={cn(
                    "w-full border-t bg-[length:100%_2px] bg-top bg-no-repeat bg-origin-border pt-2 transition-colors",
                    open
                      ? "border-transparent bg-[linear-gradient(to_right,var(--coral),var(--violet),var(--blue))]"
                      : "border-black",
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                    className="flex w-full cursor-pointer items-center justify-between pb-9 text-left"
                  >
                    <h3 className="type-20 text-ink lg:type-24">{item.name}</h3>
                  </button>
                  <div
                    id={panelId}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-700 ease-in-out",
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden" inert={!open}>
                      <p className="type-16 text-ink lg:type-18">{item.summary}</p>
                      <ul className="check-list my-4 text-ink md:w-10/12 [&>li]:mb-2.5">
                        {item.focusAreas.map((area) => (
                          <li key={area}>{area}</li>
                        ))}
                      </ul>
                      <ArrowLink href={primaryCta.href} className="mt-4 mb-9 text-ink">
                        Talk to us
                      </ArrowLink>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </div>
  );
}
