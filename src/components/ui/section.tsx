import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionProps = ComponentProps<"section"> & {
  /** Anchor id, matched by `mainNav` hrefs. */
  id: string;
  containerClassName?: string;
};

/** Standard vertical rhythm for every section. */
export const sectionY = "py-24 md:py-32";

/** A page section: semantic wrapper + vertical rhythm + container. */
export function Section({ className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("scroll-mt-16", sectionY, className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/** Section heading row: h2 on the left, optional aside on the right. */
export function SectionHeader({
  heading,
  sub,
  aside,
  className,
}: {
  heading: string;
  sub?: string;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:items-end", className)}>
      <h2 className="type-h2 text-balance md:col-span-8">
        {heading}
        {sub && <span className="block text-muted">{sub}</span>}
      </h2>
      {aside && <div className="md:col-span-4 md:justify-self-end">{aside}</div>}
    </div>
  );
}
