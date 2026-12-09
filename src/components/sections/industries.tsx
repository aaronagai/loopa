import { home, industries } from "@/content";
import { Carousel } from "./industries-carousel";

export function Industries() {
  return (
    <section id="industries" className="scroll-mt-16 py-20 md:py-28">
      <Carousel heading={home.industriesIntro.heading} items={industries} />
    </section>
  );
}

