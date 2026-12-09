import { capabilities, home } from "@/content";
import { Eyebrow, Placeholder, Section } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * Bento grid (Cohere's case-study grid). Spans per tile, in order:
 * row 1: 1 + 2, row 2: 2 + 1, row 3: 1 + 1 + 1  (7 tiles total).
 */
const layout: { span: string; tone: "image" | "dark" | "light" }[] = [
  { span: "md:col-span-1", tone: "image" },
  { span: "md:col-span-2", tone: "dark" },
  { span: "md:col-span-2", tone: "light" },
  { span: "md:col-span-1", tone: "image" },
  { span: "md:col-span-1", tone: "dark" },
  { span: "md:col-span-1", tone: "image" },
  { span: "md:col-span-1", tone: "light" },
];

export function Capabilities() {
  const { capabilitiesIntro } = home;
  return (
    <Section id="capabilities" className="pt-0 md:pt-0">
      <Eyebrow>{capabilitiesIntro.eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl tracking-[-0.025em] md:text-[44px]">
        {capabilitiesIntro.heading}
      </h2>

      <ul className="mt-10 grid gap-4 md:grid-cols-3">
        {capabilities.map((capability, i) => {
          const { span, tone } = layout[i % layout.length];
          return (
            <li
              key={capability.id}
              className={cn(
                "relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-xl p-6 md:min-h-[300px]",
                span,
                tone === "dark" && "bg-ink text-white",
                tone === "light" && "border border-line bg-background",
              )}
            >
              {tone === "image" && (
                <Placeholder
                  intent={`Visual: ${capability.name}`}
                  className="absolute inset-0"
                />
              )}
              <span
                className={cn(
                  "relative font-mono text-xs",
                  tone === "dark" ? "text-white/50" : "text-muted",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="relative max-w-sm text-xl leading-snug tracking-tight md:text-2xl">
                {capability.name}
              </h3>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
