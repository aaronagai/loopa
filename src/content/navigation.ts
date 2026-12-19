import type { NavItem } from "@/types/content";

export type NavEntry = NavItem & {
  /** Opens a list of links under the label (SpaceX's sub-menus). */
  menu?: "industries" | "capabilities";
};

/** Root-relative anchors so they work from /blog pages too. */
export const mainNav: NavEntry[] = [
  { label: "Industries", href: "/#industries", menu: "industries" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Capabilities", href: "/#capabilities", menu: "capabilities" },
  { label: "Approach", href: "/#approach" },
  { label: "Story", href: "/#story" },
  { label: "Blog", href: "/blog" },
];

/** The one primary action: last item in the header, and the closing CTA. */
export const primaryCta: NavItem = { label: "Contact us", href: "/#contact" };

/** The outlined box on the right of the header; lists the live demos. */
export const systemsMenu = {
  label: "Live systems",
  all: { label: "All systems", href: "/#portfolio" } satisfies NavItem,
};
