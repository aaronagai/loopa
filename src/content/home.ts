import type { SectionCopy } from "@/types/content";
import { site } from "./site";

/**
 * Section copy for the home page, in page order. Wording comes from the
 * project brief; refine it here, not inside components.
 */

type HeroCopy = Omit<SectionCopy, "body"> & {
  body: string;
  lines: [string, string];
  secondary: { label: string; href: string };
  /** Optional film; when set it replaces the photo. Files go in public/. */
  video?: { src: string; poster?: string };
  image: { src: string; alt: string };
};

export const hero: HeroCopy = {
  heading: site.tagline,
  /** The headline, set as two lines. */
  lines: ["Move Beyond", "the Current."],
  body: "We build results-driven software, data platforms and intelligent systems for Malaysia's traditional and asset-intensive industries.",
  secondary: { label: "See our systems", href: "/#industries" },
  video: { src: "/hero.mp4" },
  image: {
    src: "/santubong.jpg",
    alt: "Mount Santubong, Sarawak, its peak breaking through a bank of cloud",
  },
};

export const approach = {
  heading: "Software that becomes part of how work gets done",
  body: [
    "We help operations move from scattered information to a shared, usable picture—through better data infrastructure, software and automation.",
    "Sensors, surveys and spreadsheets become one operating view, so your team can see what changed, decide what matters and act sooner.",
  ],
  image: {
    src: "/approach.jpg",
  },
} satisfies SectionCopy & { image: { src: string } };

export const industriesIntro: SectionCopy = {
  heading: "Software for Malaysia's traditional and asset-intensive industries",
};

export const capabilitiesIntro = {
  heading: "One connected stack for better decisions.",
  subheading: "From field data to the work that moves forward.",
  body: [
    "From sensors and surveys to the dashboards teams use every day, each layer is designed to work with the one beside it—so information travels further and decisions happen faster.",
  ],
} satisfies SectionCopy & { subheading: string };

export const story = {
  heading: "Our story",
  paragraphs: [
    "The name LOOPA comes from Batang Lupar, one of Sarawak's iconic rivers.",
    "The Benak is a tidal bore: an incoming wave that travels upstream against the river's natural current.",
    "That is the idea behind LOOPA—questioning the usual path, bringing better tools to traditional industries and helping businesses move forward with confidence.",
  ],
};
