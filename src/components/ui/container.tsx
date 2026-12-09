import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Centres content and applies the horizontal page gutter. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-5 md:px-8", className)}
      {...props}
    />
  );
}
