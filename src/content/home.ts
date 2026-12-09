import { site } from "./site";

/**
 * Home page copy, in page order. Wording comes from the project brief.
 * Section layout follows cohere.com (see design-brief.md).
 */

export const hero = {
  lines: ["Move Beyond", "the Current."],
  body: "LOOPA builds digital infrastructure, software platforms and intelligent technology solutions for traditional and asset-intensive industries.",
};

/** Text ticker in place of Cohere's client-logo marquee (no clients yet). */
export const ticker = {
  heading: "Built for traditional and asset-intensive industries",
  items: [
    "Energy",
    "Utilities",
    "Geospatial",
    "Natural Resources",
    "Infrastructure Operators",
    "Government-linked Companies",
    "Enterprise",
    "Technology Partners",
  ],
};

export const split = {
  heading: ["Born in Sarawak.", "Built for the real world."],
  body: "Named after Batang Lupar and its Benak, the tidal bore that travels upstream against the current.",
  cta: { label: "Our story", href: "#story" },
};

export const solutions = {
  heading: "What we build",
  cards: [
    {
      eyebrow: "Platforms",
      heading: "Custom software and platform development",
      body: "Software platforms and reusable components, built to become part of how businesses operate.",
      tone: "forest",
    },
    {
      eyebrow: "Data & AI",
      heading: "Data, AI and decision support",
      body: "Data collection, integration and visualization. AI integrations, workflows and automation. Operational dashboards and decision-support interfaces.",
      tone: "black",
    },
    {
      eyebrow: "Geospatial",
      heading: "Geospatial technology and spatial analytics",
      body: "Geospatial platforms, mapping systems, spatial data visualization and land intelligence.",
      tone: "white",
    },
  ],
} as const;

export const industriesIntro = {
  heading: "Modernizing traditional industries",
};

export const story = {
  heading: "The story behind the name",
  cards: [
    {
      eyebrow: "Batang Lupar",
      heading: "The name LOOPA draws inspiration from Batang Lupar, one of Sarawak's iconic rivers.",
    },
    {
      eyebrow: "The Benak",
      heading: "A tidal bore where an incoming wave travels upstream against the river's normal current.",
    },
    {
      eyebrow: "Our philosophy",
      heading: "Challenging conventional approaches and bringing new ideas into traditional industries.",
    },
  ],
};

export const approach = {
  heading: "Systems that become part of how businesses operate",
  body: "We are not just another web development agency. We help businesses modernize their operations through technology, better data infrastructure and intelligent software systems, and over time we will build our own products and intellectual property.",
  pillars: ["Software", "Data", "AI", "Geospatial", "Transformation"],
};

export const closing = {
  heading: "Ready to move beyond the current?",
  signoff: site.signoff,
};
