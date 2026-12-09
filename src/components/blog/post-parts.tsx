import Image from "next/image";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/content";

/** Article cover photo, lightly graded to sit in the dark monochrome palette. */
export function PostCover({
  post,
  sizes,
  priority,
  className,
}: {
  post: BlogPost;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-surface-2", className)}>
      <Image
        src={post.cover.src}
        alt={post.cover.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover saturate-[0.85] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}

export function Tag({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "type-label px-2 py-1.5",
        dark ? "bg-foreground text-background" : "bg-white/[0.08] text-foreground",
      )}
    >
      {children}
    </span>
  );
}
