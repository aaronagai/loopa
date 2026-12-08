/**
 * Shared shapes for website content. Keep copy in `src/content`,
 * keep components presentational: they receive these types as props.
 */

export type NavItem = {
  label: string;
  /** In-page anchor (e.g. "#industries") or route (e.g. "/about"). */
  href: string;
};

export type Industry = {
  id: string;
  name: string;
  summary: string;
  focusAreas: string[];
};

export type Capability = {
  id: string;
  name: string;
  description?: string;
};

export type SectionCopy = {
  /** Small label above the heading. Optional. */
  eyebrow?: string;
  heading: string;
  body?: string[];
};
