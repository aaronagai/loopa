import type { NavItem } from "@/types/content";

export type NavEntry = NavItem & {
  /** Opens a drawer on hover (Cohere's mega menu). */
  drawer?: "industries" | "capabilities";
};

/** Anchors match the `id` of each section on the home page. */
export const mainNav: NavEntry[] = [
  { label: "Industries", href: "#industries", drawer: "industries" },
  { label: "Capabilities", href: "#capabilities", drawer: "capabilities" },
  { label: "Approach", href: "#approach" },
  { label: "Story", href: "#story" },
];

/** The one primary action: header button and closing CTA. */
export const primaryCta: NavItem = { label: "Contact us", href: "#contact" };
