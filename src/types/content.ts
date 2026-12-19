/**
 * Shared shapes for website content. Copy lives in `src/content`;
 * components stay presentational and receive these as props.
 */

export type NavItem = {
  label: string;
  /** In-page anchor (e.g. "#industries") or route (e.g. "/about"). */
  href: string;
};

export type Industry = {
  id: string;
  name: string;
  /** One line, shown under the name on the Industries tiles. */
  short: string;
  summary: string;
  focusAreas: string[];
  /** Full-bleed tile image. */
  image: { src: string; alt: string };
  /** Draws the demo's highlighted plot and info card over the photo. */
  plot?: { name: string; code: string; ndvi: string; change: string; stage: string };
  /** Live demo built for this sector. */
  href: string;
};

export type Capability = {
  id: string;
  name: string;
  summary: string;
  includes: string[];
  /** Portfolio ids of the live systems that show it. */
  seenIn?: ("ladangai" | "empanganai" | "harbourline" | "lasisai")[];
};

export type SectionCopy = {
  eyebrow?: string;
  heading: string;
  body?: string[];
};
