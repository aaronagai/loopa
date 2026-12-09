import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type PlaceholderProps = ComponentProps<"div"> & {
  /** What goes here once assets exist. Kept as a data attribute for devs. */
  intent: string;
  tone?: "light" | "mid" | "dark";
};

/** Plain grey stand-in for an image. Swap for next/image, keep the classes. */
export function Placeholder({ intent, tone = "light", className, ...props }: PlaceholderProps) {
  return (
    <div
      aria-hidden
      data-placeholder={intent}
      className={cn(
        tone === "light" && "bg-placeholder",
        tone === "mid" && "bg-placeholder-mid",
        tone === "dark" && "bg-placeholder-dark",
        className,
      )}
      {...props}
    />
  );
}
