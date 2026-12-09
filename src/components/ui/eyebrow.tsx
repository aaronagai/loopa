import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Small monospaced uppercase label above headings and on cards. */
export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("type-label text-muted", className)} {...props} />;
}
