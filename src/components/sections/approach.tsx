import { home, primaryCta } from "@/content";
import { ButtonLink, Container, Eyebrow, ScrollWords, sectionY } from "@/components/ui";
import { FieldToDecision } from "@/components/drawings";

/** Positioning statement with the field-to-decision system diagram below. */
export function Approach() {
  const { approach } = home;
  return (
    <section id="approach" className={`scroll-mt-16 ${sectionY}`}>
      <Container className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <Eyebrow>{approach.eyebrow}</Eyebrow>
          <h2 className="type-h2 mt-5 text-balance">
            <ScrollWords text={approach.heading} />
          </h2>
        </div>
        <div className="flex flex-col gap-4 md:col-span-4 md:col-start-9 md:self-end">
          {approach.body?.map((p) => (
            <p key={p} className="type-body text-body">
              {p}
            </p>
          ))}
          <ButtonLink href={primaryCta.href} variant="secondary" size="sm" className="mt-3 self-start">
            {primaryCta.label}
          </ButtonLink>
        </div>
      </Container>

      <Container className="mt-16 md:mt-20">
        <figure className="border border-line bg-background">
          <FieldToDecision />
        </figure>
      </Container>
    </section>
  );
}
