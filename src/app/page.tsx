import {
  About,
  Approach,
  Capabilities,
  Contact,
  Hero,
  Industries,
  Story,
} from "@/components/sections";

/**
 * Home page. Currently an unstyled content wireframe: section order and
 * copy are wired up; visual design comes in the next phase.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Industries />
      <Capabilities />
      <Approach />
      <Story />
      <Contact />
    </>
  );
}
