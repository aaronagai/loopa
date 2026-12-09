import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Page gutter (16px, 40px from lg) and Cohere's 1920px wrapper. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1920px] px-4 lg:px-10", className)} {...props} />;
}
