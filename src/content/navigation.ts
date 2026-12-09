import type { NavItem } from "@/types/content";

/** Anchors match the `id` of each section on the home page. */
export const mainNav: NavItem[] = [
  { label: "Industries", href: "#industries" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Approach", href: "#approach" },
  { label: "Story", href: "#story" },
];

/** The one primary action, used in the header and CTA panel. */
export const primaryCta: NavItem = { label: "Contact us", href: "#contact" };
