import type { Transition } from "motion/react";

/**
 * Motion tokens. Timing only, no visual style: tune once the design
 * direction is set. Use with `motion/react` components.
 *   fast:   hovers, presses, small toggles (~80ms)
 *   base:   menus, popovers, element changes (~160ms)
 *   slow:   sheets, page-level reveals (~240ms)
 */
export const springs = {
  fast: { type: "spring", duration: 0.08, bounce: 0 },
  base: { type: "spring", duration: 0.16, bounce: 0 },
  slow: { type: "spring", duration: 0.24, bounce: 0 },
} satisfies Record<string, Transition>;
