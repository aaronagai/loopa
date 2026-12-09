import {
  Approach,
  Blog,
  Capabilities,
  Contact,
  Hero,
  Industries,
  Story,
} from "@/components/sections";

/** Home page. Layout follows the Cohere reference (see design-brief.md). */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <Industries />
      <Capabilities />
      <Story />
      <Blog />
      <Contact />
    </>
  );
}
