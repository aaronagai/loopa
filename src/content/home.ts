import type { SectionCopy } from "@/types/content";
import { site } from "./site";

/**
 * Section copy for the home page, in page order. Wording comes from the
 * project brief; refine it here, not inside components.
 */

export const hero = {
  heading: site.tagline,
  /** The headline set as two staggered lines (Atlas layout). */
  lines: ["Move Beyond", "the Current."],
  /** Body, set in two steps: the second part sits further right. */
  body: [
    "Sarawak-built digital infrastructure, software platforms and intelligent systems",
    "for traditional and asset-intensive industries.",
  ],
  secondary: { label: "See our systems", href: "/#portfolio" },
  image: {
    src: "/santubong.jpg",
    alt: "Mount Santubong, Sarawak, its peak breaking through a bank of cloud",
    credit: {
      label: "Photo: Cerevisae, CC BY-SA 4.0, colour graded",
      href: "https://commons.wikimedia.org/wiki/File:Mount_Santubong_view_from_Loba_Kara_river_bridge.jpg",
    },
  },
} satisfies SectionCopy & {
  lines: [string, string];
  secondary: { label: string; href: string };
  image: { src: string; alt: string; credit: { label: string; href: string } };
};

export const approach = {
  heading: "Systems that become part of how businesses operate",
  body: [
    "We help businesses modernize their operations through technology, better data infrastructure and intelligent software systems. We are not just another web development agency.",
    "We bring your sensor readings, field surveys and spreadsheets into one place, so your team can see what is happening, what needs attention and where to act first.",
  ],
  image: {
    src: "/approach.jpg",
    credit: {
      label: "Photo: TheHolySnail, CC BY-SA 4.0, colour graded",
      href: "https://commons.wikimedia.org/wiki/File:Bakun-HEP.jpg",
    },
  },
} satisfies SectionCopy & { image: { src: string; credit: { label: string; href: string } } };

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
