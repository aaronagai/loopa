import { home } from "@/content";
import { Button, Placeholder } from "@/components/ui";

/** Full-bleed split: headline over an image on the left, image on the right. */
export function Split() {
  const { split } = home;
  return (
    <section className="flex w-full flex-col md:flex-row">
      <div className="relative flex h-[280px] w-full overflow-hidden md:h-[520px] md:w-1/2">
        <Placeholder intent="Photo: Batang Lupar river / rainforest" tone="mid" className="absolute inset-0" />
        <div className="relative flex h-full w-full flex-col items-start justify-end px-4 py-6 text-white md:px-10 md:py-[60px]">
          <div className="flex w-full max-w-[720px] flex-col items-start gap-4 md:gap-6">
            <h2 className="type-32 font-medium lg:type-60">
              {split.heading[0]} <br />
              {split.heading[1]}
            </h2>
            <p className="max-w-[554px] type-16 lg:type-18">{split.body}</p>
            <Button href={split.cta.href} tone="light">
              {split.cta.label}
            </Button>
          </div>
        </div>
      </div>
      <Placeholder
        intent="Photo: people at work in the field"
        className="h-[280px] w-full md:h-[520px] md:w-1/2"
      />
    </section>
  );
}
