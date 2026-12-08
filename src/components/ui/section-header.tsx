import type { SectionCopy } from "@/types/content";
import { cn } from "@/lib/utils";

type SectionHeaderProps = SectionCopy & {
  /** Heading level. The page has one h1 (hero); sections use h2. */
  as?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  heading,
  body,
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-3", className)}>
      {eyebrow && <p>{eyebrow}</p>}
      <Heading>{heading}</Heading>
      {body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </header>
  );
}
