import type { SectionCopy } from "@/types/content";
import { site } from "./site";

/**
 * Section copy for the home page, in page order. Wording comes from the
 * project brief; refine it here, not inside components.
 */

export const hero = {
  heading: site.tagline,
  body: [
    "Digital infrastructure, software platforms and intelligent technology for traditional and asset-intensive industries.",
  ],
  /** Temporary stock photo; swap for LOOPA's own shot later. */
  image: {
    src: "/hero.jpg",
    alt: "Industrial harbour lit up at blue hour, reflected in still water",
    credit: {
      label: "Photo: W.carter, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Blue_hour_fog_over_Preemraff_oil_refinery_by_Brofjorden.jpg",
    },
  },
} satisfies SectionCopy & {
  image: { src: string; alt: string; credit: { label: string; href: string } };
};

export const approach: SectionCopy = {
  eyebrow: "Approach",
  heading: "Systems that become part of how businesses operate",
  body: [
    "We help businesses modernize their operations through technology, better data infrastructure and intelligent software systems. We are not just another web development agency.",
    "Over time, we intend to develop our own software products and intellectual property.",
  ],
};

export const industriesIntro: SectionCopy = {
  heading: "Technology for traditional and asset-intensive industries",
};

export const capabilitiesIntro = {
  eyebrow: "Capabilities",
  heading: "What we build",
  subheading: "One connected system, from field data to decisions.",
  body: [
    "Each capability is a layer. Together they turn raw operational data into software that teams use every day.",
  ],
} satisfies SectionCopy & { subheading: string };

export const story = {
  heading: "Our story",
  aside: site.signoff,
  cards: [
    {
      label: "01 · Batang Lupar",
      text: "The name LOOPA draws inspiration from Batang Lupar, one of Sarawak's iconic rivers.",
    },
    {
      label: "02 · The Benak",
      text: "The river is known for the Benak, a tidal bore where an incoming wave travels upstream against the river's normal current.",
    },
    {
      label: "03 · Our philosophy",
      text: "Challenging conventional approaches, bringing new ideas into traditional industries, and helping businesses move forward through technology.",
    },
  ],
};

export const contact: SectionCopy = {
  heading: "Ready to move beyond the current?",
  // TODO: confirm contact copy and channels with LOOPA.
  body: [
    "We work with businesses, enterprise clients, government-linked companies, infrastructure operators and technology partners.",
  ],
};
