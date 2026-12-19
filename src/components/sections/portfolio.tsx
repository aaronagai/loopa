import type { ComponentType } from "react";
import { ArrowUpRight } from "reicon-react";
import { portfolio, portfolioIntro, type Product } from "@/content/portfolio";
import { ButtonLink, Section, SectionHeader } from "@/components/ui";
import { FieldStack, FloatArray, HarbourPlan, LotPlan } from "@/components/drawings";
import { cn } from "@/lib/utils";

const drawings: Record<Product["id"], ComponentType<{ label: string }>> = {
  ladangai: FieldStack,
  empanganai: FloatArray,
  harbourline: HarbourPlan,
  lasisai: LotPlan,
};

/** One row per product: technical drawing beside the deck copy and the product's figures. */
export function Portfolio() {
  return (
    <Section id="portfolio" className="border-t border-line">
      <SectionHeader heading={portfolioIntro.heading} sub={portfolioIntro.sub} />
      <div className="mt-16 md:mt-20">
        {portfolio.map((product, i) => {
          const Drawing = drawings[product.id];
          return (
            <article
              key={product.id}
              className="grid gap-8 border-t border-line py-10 md:py-12 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <figure className={cn("border border-line bg-background lg:col-span-7", i % 2 === 1 && "lg:order-2")}>
                <Drawing label={product.short} />
              </figure>
              <div className="lg:col-span-5">
                <p className="type-label text-muted">
                  {String(i + 1).padStart(2, "0")} · {product.sector}
                </p>
                <h3 className="type-h3 mt-5">
                  {product.name}
                  <span className="mt-1 block text-muted">{product.headline}</span>
                </h3>
                <p className="type-body mt-4 text-body">{product.summary}</p>
                <dl className="mt-8 border-t border-line">
                  {product.specs.map(([label, value]) => (
                    <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                      <dt className="type-small shrink-0 text-muted">{label}</dt>
                      <dd className="type-small text-right text-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <ButtonLink href={product.href} variant="secondary" size="sm" target="_blank" rel="noopener">
                    Open {product.name}
                    <ArrowUpRight size={16} aria-hidden />
                  </ButtonLink>
                </div>
                <p className="type-small mt-4 text-muted">{product.note}</p>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
