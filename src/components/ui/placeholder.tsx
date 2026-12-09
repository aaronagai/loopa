import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type PlaceholderProps = ComponentProps<"div"> & {
  /** What will go here, e.g. "Photo: offshore platform". Shown to devs only. */
  intent?: string;
  tone?: "light" | "strong" | "mid";
};

/**
 * Plain grey stand-in for an image that doesn't exist yet. Replace with
 * next/image once assets arrive; keep the same wrapper classes for size.
 */
export function Placeholder({
  intent,
  tone = "light",
  className,
  ...props
}: PlaceholderProps) {
  return (
    <div
      aria-hidden
      data-placeholder={intent}
      className={cn(
        tone === "light" && "bg-placeholder",
        tone === "strong" && "bg-placeholder-strong",
        tone === "mid" && "bg-placeholder-mid",
        className,
      )}
      {...props}
    />
  );
}
