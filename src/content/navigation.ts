import type { NavItem } from "@/types/content";

export type NavEntry = NavItem & {
  /** Opens a drawer on hover (Cohere's mega menu). */
  drawer?: "industries" | "capabilities";
};

/** Root-relative anchors so they work from /blog pages too. */
export const mainNav: NavEntry[] = [
  { label: "Industries", href: "/#industries", drawer: "industries" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Capabilities", href: "/#capabilities", drawer: "capabilities" },
  { label: "Approach", href: "/#approach" },
  { label: "Story", href: "/#story" },
  { label: "Blog", href: "/blog" },
];

/** The one primary action: header button and closing CTA. */
export const primaryCta: NavItem = { label: "Contact us", href: "/#contact" };
