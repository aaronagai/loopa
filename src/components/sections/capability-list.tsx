import { ArrowUpRight } from "reicon-react";
import { capabilities } from "@/content";
import { portfolio } from "@/content/portfolio";

/** One ruled row per capability: name, what it means, what it covers. */
export function CapabilityList() {
  return (
    <div>
      {capabilities.map((c) => {
        const systems = portfolio.filter((p) => c.seenIn?.includes(p.id));
        return (
          <article
            key={c.id}
            id={c.id}
            className="grid scroll-mt-[74px] gap-x-12 gap-y-5 border-t border-line py-10 md:py-12 lg:grid-cols-12"
          >
            <h2 className="type-h3 text-balance lg:col-span-5">{c.name}</h2>
            <div className="lg:col-span-7">
              <p className="type-lead max-w-[38rem] text-pretty text-foreground">{c.summary}</p>
              <p className="type-small mt-4 text-pretty text-muted">{c.includes.join(" · ")}</p>
              {systems.length > 0 && (
                <p className="mt-4 flex flex-wrap gap-x-6">
                  {systems.map((s) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      className="group -my-1 inline-flex min-h-11 items-center gap-1.5 type-small text-foreground transition-colors duration-(--duration-fast) hover:text-body focus-visible:outline-2 focus-visible:outline-foreground"
                    >
                      See it in {s.name}
                      <ArrowUpRight size={14} aria-hidden />
                    </a>
                  ))}
                </p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
