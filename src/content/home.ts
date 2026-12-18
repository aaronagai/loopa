import type { SectionCopy } from "@/types/content";
import { site } from "./site";

/**
 * Section copy for the home page, in page order. Wording comes from the
 * project brief; refine it here, not inside components.
 */

export const hero = {
  heading: site.tagline,
  body: [
    "Sarawak-built digital infrastructure, software platforms and intelligent systems for traditional and asset-intensive industries.",
  ],
  secondary: { label: "See our systems", href: "/#portfolio" },
  /** Corner notes on the hero drawing (Batang Lupar, traced from SRTM). */
  plate: {
    place: "Batang Lupar · Sri Aman Division",
    coords: "1°14′ N · 111°28′ E",
    source: "Traced from SRTM elevation",
  },
} satisfies SectionCopy & {
  secondary: { label: string; href: string };
  plate: { place: string; coords: string; source: string };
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
  heading: "Built as one connected stack.",
  subheading: "Ready to deploy across every operation.",
  body: [
    "From sensors and surveys to the dashboards teams use every day, every layer is designed to work with the one beside it.",
  ],
} satisfies SectionCopy & { subheading: string };

export const story = {
  heading: "Our story",
  paragraphs: [
    "The name LOOPA draws inspiration from Batang Lupar, one of Sarawak's iconic rivers.",
    "The river is known for the Benak, a tidal bore where an incoming wave travels upstream against the river's normal current.",
    "That is our philosophy: challenging conventional approaches, bringing new ideas into traditional industries, and helping businesses move forward through technology.",
  ],
};

export const contact = {
  heading: "Ready to move beyond the current?",
  // TODO: confirm contact copy and channels with LOOPA.
  body: "We work with businesses, enterprise clients, government-linked companies, infrastructure operators and technology partners.",
  // Stand-in until LOOPA supplies its own Batang Lupar photo.
  image: {
    src: "/batang-lupar.jpg",
    credit: {
      label: "Photo: Scipio66africanus, CC BY-SA 4.0",
      href: "https://commons.wikimedia.org/wiki/File:Sunset_at_Batang_Lupar.jpg",
    },
  },
};
