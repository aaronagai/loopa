import {
  Approach,
  Closing,
  Hero,
  Industries,
  Solutions,
  Split,
  Story,
  Ticker,
} from "@/components/sections";

/** Home page. Section order and style follow cohere.com (see design-brief.md). */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <Split />
      <Solutions />
      <Industries />
      <Story />
      <Approach />
      <Closing />
    </>
  );
}
