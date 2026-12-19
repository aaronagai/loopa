import {
  Approach,
  Blog,
  Contact,
  Hero,
  Industries,
} from "@/components/sections";

/** Home page. Layout follows the Cohere reference (see design-brief.md). */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Approach />
      <Industries />
      <Blog />
      <Contact />
    </>
  );
}
