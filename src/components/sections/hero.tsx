import { home } from "@/content";
import { Container, Placeholder } from "@/components/ui";

/** Centred 96px headline, 18px intro, then a full-width product image. */
export function Hero() {
  const { hero } = home;
  return (
    <>
      <section id="top" className="px-4 pt-28 pb-12 text-center md:pt-40 md:pb-20">
        <h1 className="mx-auto mb-4 max-w-[1128px] font-display type-60 lg:type-96 opacity-0 motion-safe:animate-fade-in-up motion-reduce:opacity-100">
          {hero.lines[0]} <br />
          {hero.lines[1]}
        </h1>
        <p
          className="mx-auto type-16 opacity-0 motion-safe:animate-fade-in-up motion-reduce:opacity-100 lg:w-[655px] lg:type-18"
          style={{ animationDelay: "0.1s" }}
        >
          {hero.body}
        </p>
      </section>

      <section className="pb-12 md:pb-20">
        <Container>
          <Placeholder
            intent="Hero: LOOPA product UI over a Sarawak landscape (2720x1120)"
            className="aspect-[4/3] w-full rounded-[10px] md:aspect-[2720/1120] md:rounded-[20px]"
          />
        </Container>
      </section>
    </>
  );
}
