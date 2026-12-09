import { home, industries } from "@/content";
import { Carousel } from "./industries-carousel";

/** Slash-style dark band: heading + arrows, tall image cards. */
export function Industries() {
  return (
    <section id="industries" className="scroll-mt-16 bg-black py-20 text-white md:py-28">
      <Carousel heading={home.industriesIntro.heading} items={industries} />
    </section>
  );
}
