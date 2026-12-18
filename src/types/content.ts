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
  /** One line for the nav drawer. */
  short: string;
  summary: string;
  focusAreas: string[];
  /** Screenshot of the LOOPA product built for this sector. */
  preview: { product: string; src: string; alt: string; href: string };
};

export type Capability = {
  id: string;
  name: string;
};

export type SectionCopy = {
  eyebrow?: string;
  heading: string;
  body?: string[];
};
