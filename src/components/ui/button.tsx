import Link from "next/link";
import type { ComponentProps } from "react";
import { ArrowRight } from "reicon-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "inverse" | "text";
  size?: "sm" | "md";
};

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[background-color,color,transform,opacity] duration-(--duration-fast) ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current";

const variants = {
  primary: "rounded-full bg-ink text-white hover:bg-black/80",
  inverse: "rounded-full bg-white text-ink hover:bg-white/85",
  text: "underline decoration-1 underline-offset-[6px] hover:decoration-transparent active:scale-100",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
};

/** Pill link-button (Cohere's primary CTA) or underlined text link. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        base,
        variants[variant],
        variant !== "text" && sizes[size],
        variant === "text" && "text-[15px]",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Angled CTA: a label block with a slanted edge and a separate arrow chip.
 * Used once per page, for the main conversion.
 */
export function NotchedLink({
  className,
  children,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex items-stretch gap-1 font-mono text-xs uppercase tracking-[0.08em] text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
        className,
      )}
      {...props}
    >
      <span className="flex h-10 items-center rounded-l-md bg-ink pr-10 pl-4 transition-colors duration-(--duration-fast) ease-out [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)] group-hover:bg-black">
        {children}
      </span>
      <span className="-ml-3 flex h-10 w-11 items-center justify-center rounded-r-md bg-ink transition-colors duration-(--duration-fast) ease-out [clip-path:polygon(12px_0,100%_0,100%_100%,0_100%)] group-hover:bg-black">
        <ArrowRight
          size={16}
          className="ml-2 transition-transform duration-(--duration-base) ease-out group-hover:translate-x-0.5"
        />
      </span>
    </Link>
  );
}

/** Header CTA: dark pill with the coral glow on hover (cohere.com). */
export function Button({
  className,
  size = "sm",
  ...props
}: ComponentProps<typeof Link> & { size?: "sm" }) {
  return (
    <Link
      className={cn(
        "btn-glow inline-flex w-fit items-center justify-center whitespace-nowrap rounded-full border-2 border-transparent bg-ink text-white outline-none hover:bg-black focus-visible:shadow-[0_0_0_2px_transparent,0_0_0_4px_#4C6EE6,0_0_0_6px_#FFF]",
        size === "sm" && "h-9 px-4 type-14",
        className,
      )}
      {...props}
    />
  );
}
