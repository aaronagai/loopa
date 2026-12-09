import { home, primaryCta } from "@/content";
import { ButtonLink, Container, Eyebrow, Placeholder } from "@/components/ui";

/** Deep-green feature band with a product frame (Cohere's "North" band). */
export function Approach() {
  const { approach } = home;
  return (
    <section
      id="approach"
      className="mt-20 scroll-mt-16 bg-band text-band-foreground md:mt-28"
    >
      <Container className="grid gap-10 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-7 md:col-start-2">
          <Eyebrow className="text-band-foreground/60">{approach.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-4xl leading-[1.08] tracking-[-0.025em] md:text-[56px]">
            {approach.heading}
          </h2>
        </div>
        <div className="flex flex-col gap-4 text-band-foreground/75 md:col-span-3 md:col-start-9 md:self-end">
          {approach.body?.map((p) => <p key={p}>{p}</p>)}
          <ButtonLink
            href={primaryCta.href}
            variant="inverse"
            size="sm"
            className="mt-2 self-start"
          >
            {primaryCta.label}
          </ButtonLink>
        </div>
      </Container>

      <Container className="mt-16 md:mt-20">
        <div className="mx-auto max-w-5xl rounded-t-xl border border-b-0 border-white/15 bg-white/5 p-2 pb-0">
          <Placeholder
            intent="Product shot: operations dashboard"
            className="aspect-[16/9] rounded-t-lg opacity-25"
          />
        </div>
      </Container>
    </section>
  );
}
