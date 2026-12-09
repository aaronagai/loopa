import { home, industries } from "@/content";
import { sectionY } from "@/components/ui";
import { Carousel } from "./industries-carousel";

/** Slash-style dark band: heading + arrows, tall image cards. */
export function Industries() {
  return (
    <section id="industries" className={`scroll-mt-16 border-t border-line ${sectionY}`}>
      <Carousel heading={home.industriesIntro.heading} items={industries} />
    </section>
  );
}
