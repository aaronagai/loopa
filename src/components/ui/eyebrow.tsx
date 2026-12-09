import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Monospaced uppercase label (CohereMono eyebrow). */
export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("font-mono type-eyebrow", className)} {...props} />;
}
