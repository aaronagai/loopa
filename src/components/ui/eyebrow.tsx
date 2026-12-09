import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Small monospaced uppercase label above headings and on cards. */
export function Eyebrow({ className, ...props }: ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "font-mono text-xs uppercase tracking-[0.08em] text-muted",
        className,
      )}
      {...props}
    />
  );
}
