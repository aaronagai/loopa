/**
 * Company facts and global copy. Single source of truth for the
 * brand name, tagline and metadata. Only facts confirmed by LOOPA
 * belong here: no invented clients, metrics or testimonials.
 */
export const site = {
  name: "LOOPA",
  legalName: "Loopa Systems Sdn. Bhd.",
  tagline: "Move Beyond the Current.",
  signoff: "Born in Sarawak. Built for the real world.",
  origin: "Sarawak, Malaysia",
  copyrightYear: 2026,
  industry: "Technology, software and digital infrastructure",
  description:
    "LOOPA is a Sarawak technology company building software, data platforms and operational systems for agriculture and plantations, energy and utilities, maritime and logistics, and land and geospatial work across Sarawak and Malaysia.",
  /** Default <title>: leads with what people search for. */
  seoTitle: "LOOPA | Software and Systems Company in Sarawak",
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
