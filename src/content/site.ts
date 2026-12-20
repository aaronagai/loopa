/**
 * Company facts and global copy. Single source of truth for the
 * brand name, tagline and metadata. Only facts confirmed by LOOPA
 * belong here: no invented clients, metrics or testimonials.
 */
export const site = {
  name: "LOOPA",
  legalName: "Loopa Technologies Sdn. Bhd.",
  tagline: "Move Beyond the Current.",
  origin: "Sarawak, Malaysia",
  copyrightYear: 2026,
  industry: "Technology, software and digital infrastructure",
  description:
    "LOOPA is a results-driven software development company building data platforms, operational dashboards and intelligent systems for agriculture, energy, maritime and land.",
  /** Default <title>: leads with what people search for. */
  seoTitle: "LOOPA | Software Development & Digital Systems in Malaysia",
  /** Public URL (https://loopa.my in production, set via NEXT_PUBLIC_SITE_URL). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /**
   * Let search engines index the site. Keep false while it lives on a
   * borrowed path (aaronagai.com/loopa) so Google doesn't credit the wrong
   * domain; set NEXT_PUBLIC_INDEXABLE=true once LOOPA has its own domain.
   */
  indexable: process.env.NEXT_PUBLIC_INDEXABLE === "true",
  contact: {
    // TODO: add confirmed contact details (email, phone, address, socials).
    email: null as string | null,
  },
} as const;
