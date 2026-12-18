import {
  Approach,
  Blog,
  Capabilities,
  Contact,
  Hero,
  Industries,
  Portfolio,
  Story,
} from "@/components/sections";

/** Home page. Layout follows the Cohere reference (see design-brief.md). */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <Industries />
      <Portfolio />
      <Capabilities />
      <Story />
      <Blog />
      <Contact />
    </>
  );
}
