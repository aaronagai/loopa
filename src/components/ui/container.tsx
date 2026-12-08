import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Centres content and applies the horizontal page gutter. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-6", className)}
      {...props}
    />
  );
}
