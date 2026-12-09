import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "reicon-react";
import { cn } from "@/lib/utils";

type ButtonProps = ComponentProps<typeof Link> & {
  tone?: "dark" | "light";
  size?: "sm" | "lg";
};

/** Solid pill with the coral glow on hover (Cohere's primary button). */
export function Button({ tone = "dark", size = "lg", className, children, ...props }: ButtonProps) {
  return (
    <Link
      className={cn(
        "btn-glow inline-flex w-fit items-center justify-center whitespace-nowrap rounded-full border-2 border-transparent outline-none focus-visible:shadow-[0_0_0_2px_transparent,0_0_0_4px_#4C6EE6,0_0_0_6px_#FFF]",
        tone === "dark" ? "bg-ink text-white hover:bg-black" : "bg-white text-ink",
        size === "lg" ? "px-6 py-3 type-16 lg:type-18" : "h-9 px-4 type-14",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}

/** Text link with an arrow that nudges right on hover. */
export function ArrowLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex w-fit items-center gap-2 type-16 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight size={16} className="shrink-0 transition-transform duration-[400ms] ease-in-out group-hover:translate-x-1" />
    </Link>
  );
}
