import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  /** primary: white on dark. secondary: outlined. dark: black, for light imagery. */
  variant?: "primary" | "secondary" | "dark";
  size?: "sm" | "md";
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,border-color,color,transform] duration-(--duration-fast) ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground";

const variants = {
  primary: "bg-foreground text-background hover:bg-white/80",
  secondary: "border border-line-strong text-foreground hover:border-foreground/60 hover:bg-white/[0.04]",
  dark: "bg-black text-white hover:bg-black/80",
};

const sizes = {
  sm: "h-9 px-4 type-14",
  md: "h-11 px-5 text-[15px]",
};

/** The site's one button style: square-edged, three tones, two sizes. */
export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <Link className={cn(base, variants[variant], sizes[size], className)} {...props} />;
}
