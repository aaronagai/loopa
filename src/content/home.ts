import type { SectionCopy } from "@/types/content";
import { site } from "./site";

/**
 * Section copy for the home page, in page order. Wording is taken
 * from the project brief; refine it here, not inside components.
 */

export const hero: SectionCopy = {
  heading: site.tagline,
  body: [site.description],
};

export const about: SectionCopy = {
  eyebrow: "Who we are",
  heading: "Technology for traditional and asset-intensive industries",
  body: [
    site.description,
    "We help businesses modernize their operations through technology, better data infrastructure and intelligent software systems.",
  ],
};

export const industriesIntro: SectionCopy = {
  eyebrow: "Industries",
  heading: "Where we focus",
};

export const capabilitiesIntro: SectionCopy = {
  eyebrow: "Capabilities",
  heading: "What we do",
};

export const approach: SectionCopy = {
  eyebrow: "Approach",
  heading: "Systems that become part of how businesses operate",
  body: [
    "We are not positioning ourselves as just another web development agency. Our ambition is to build technology systems that become part of how businesses operate.",
    "Over time, we intend to develop our own software products and intellectual property.",
  ],
};

export const story: SectionCopy = {
  eyebrow: "Our story",
  heading: site.tagline,
  body: [
    "The name LOOPA draws inspiration from Batang Lupar, one of Sarawak's iconic rivers.",
    "The river is particularly associated with the Benak, a natural tidal-bore phenomenon where an incoming wave travels upstream against the river's normal current.",
    "This represents our philosophy: challenging conventional approaches, bringing new ideas into traditional industries, and helping businesses move forward through technology.",
  ],
};

export const contact: SectionCopy = {
  eyebrow: "Contact",
  heading: "Talk to us",
  // TODO: confirm contact copy and channels with LOOPA.
  body: [
    "For businesses, enterprise clients, government-linked companies, infrastructure operators and technology partners.",
  ],
};
