/**
 * Company facts and global copy. Single source of truth for the
 * brand name, tagline and metadata. Only facts confirmed by LOOPA
 * belong here: no invented clients, metrics or testimonials.
 */
export const site = {
  name: "LOOPA",
  legalName: "Loopa Systems", // working legal name
  tagline: "Move Beyond the Current.",
  signoff: "Born in Sarawak. Built for the real world.",
  origin: "Sarawak, Malaysia",
  copyrightYear: 2026,
  industry: "Technology, software and digital infrastructure",
  description:
    "LOOPA is a technology company building digital infrastructure, software platforms and intelligent technology solutions for traditional and asset-intensive industries.",
  /** Public URL. Set NEXT_PUBLIC_SITE_URL once the domain is chosen. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    // TODO: add confirmed contact details (email, phone, address, socials).
    email: null as string | null,
  },
} as const;
