"use client";

import { useState } from "react";
import { capabilityStack } from "@/content";
import { StackAxo } from "@/components/drawings";
import { cn } from "@/lib/utils";

/**
 * The capability stack as one drawing: exploded axonometric on the left,
 * the layers and what's in each on the right. Pointing at (or focusing) a
 * layer lights its plate in the drawing; tapping does the same on phones.
 */
export function CapabilityStack() {
  const layers = [...capabilityStack.layers, ...capabilityStack.base];
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      <figure className="border border-line bg-background lg:col-span-7">
        <StackAxo layers={layers.map((l) => ({ title: l.title, count: l.tiles.length }))} active={active} />
      </figure>
      <ol className="border-t border-line lg:col-span-5" onMouseLeave={() => setActive(null)}>
        {layers.map((layer, i) => (
          <li key={layer.title} className="border-b border-line">
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === i ? null : i))}
              aria-pressed={active === i}
              className="group grid w-full grid-cols-[2.25rem_1fr] gap-x-2 py-4 text-left outline-none focus-visible:bg-surface"
            >
              <span
                className={cn(
                  "type-label pt-0.5 transition-colors duration-150 ease-out",
                  active === i ? "text-foreground" : "text-muted",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="type-h4 block">{layer.title}</span>
                <span
                  className={cn(
                    "type-small mt-1.5 block text-pretty transition-colors duration-150 ease-out",
                    active === i ? "text-foreground" : "text-body",
                  )}
                >
                  {layer.tiles.map((t) => t.label).join(" · ")}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
