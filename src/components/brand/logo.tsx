import type { SVGProps } from "react";

/**
 * LOOPA wordmark, rebuilt as clean geometry from the brand JPG
 * (Downloads/Loopa/LOOPA-BRAND3-scaled.jpg). Inherits currentColor.
 */
export function Logo({ title = "LOOPA", ...props }: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg viewBox="0 0 798 158" fill="currentColor" fillRule="evenodd" role="img" aria-label={title} {...props}>
      <path d="M0 5H40V118H113V155H0Z" />
      <path d="M294 79A79 79 0 1 0 265.78 139.51L240.39 109.26A39.5 39.5 0 1 1 254.5 79Z" />
      <path d="M292 79A79 79 0 1 0 320.22 18.49L345.61 48.74A39.5 39.5 0 1 1 331.5 79Z" />
      <path d="M485 5H565A55 55 0 0 1 565 115H525V155H485ZM525 40H561A19.5 19.5 0 0 1 561 79H525Z" />
      <path d="M621 155L688 5H731L798 155H753L744 129H674L665 155ZM709 43L730 96H688Z" />
    </svg>
  );
}

/** The two interlocking O's: the mark used for the favicon and footer. */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="136 0 314 158" fill="currentColor" aria-hidden {...props}>
      <path d="M294 79A79 79 0 1 0 265.78 139.51L240.39 109.26A39.5 39.5 0 1 1 254.5 79Z" />
      <path d="M292 79A79 79 0 1 0 320.22 18.49L345.61 48.74A39.5 39.5 0 1 1 331.5 79Z" />
    </svg>
  );
}
