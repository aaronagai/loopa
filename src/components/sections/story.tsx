import { home } from "@/content";
import { Container } from "@/components/ui";
import { StoryWave } from "./story-wave";

/** Navy band with centred copy and a rising wave (after Windsurf's mission band). */
export function Story() {
  const { story } = home;
  return (
    <section
      id="story"
      className="relative isolate flex min-h-[760px] scroll-mt-16 items-start overflow-hidden bg-[#011a3d] pt-24 pb-[320px] text-white md:min-h-[820px] md:items-center md:py-28"
    >
      <StoryWave className="pointer-events-none absolute right-0 bottom-0 -z-10 h-[360px] w-full md:h-full md:w-[52%]" />
      <Container className="flex flex-col items-center text-center">
        <h2 className="text-[40px] leading-none tracking-[-0.03em] md:text-[64px]">
          {story.heading}
        </h2>
        <div className="mt-10 flex max-w-[34rem] flex-col gap-6 text-[16px] leading-[1.55] text-white/90 md:mt-14 md:text-[18px]">
          {story.paragraphs.map((p) => (
            <p key={p} className="text-balance">
              {p}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}
