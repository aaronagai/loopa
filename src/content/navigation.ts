import type { NavItem } from "@/types/content";

export type NavEntry = NavItem & {
  /** Opens a list of links under the label (SpaceX's sub-menus). */
  menu?: "industries";
};

/** Root-relative anchors so they work from /blog pages too. */
export const mainNav: NavEntry[] = [
  { label: "Industries", href: "/#industries", menu: "industries" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "Approach", href: "/#approach" },
  { label: "Story", href: "/story" },
  { label: "Blog", href: "/blog" },
];

/** The outlined box on the right of the header; lists the live demos. */
export const systemsMenu = {
  label: "Live systems",
};
