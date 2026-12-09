import Link from "next/link";
import { ArrowRight } from "reicon-react";
import { blog, type BlogPost } from "@/content";
import { Container } from "@/components/ui";
import { Logo, LogoMark } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { StoryWave } from "./story-wave";

const ART_TRANSFORM: Record<BlogPost["art"], string> = {
  rise: "",
  fan: "-scale-x-100",
  fall: "rotate-180",
};

function Art({ art, featured }: { art: BlogPost["art"]; featured?: boolean }) {
  return (
    <div className="relative isolate flex h-full w-full items-center justify-center overflow-hidden bg-[#011a3d]">
      <StoryWave
        className={cn(
          "absolute inset-0 -z-10 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]",
          ART_TRANSFORM[art],
        )}
      />
      {featured ? (
        <Logo className="h-auto w-[52%] text-white" />
      ) : art === "fan" ? (
        <LogoMark className="h-auto w-[34%] text-white" />
      ) : (
        <Logo className="h-auto w-[58%] text-white" />
      )}
    </div>
  );
}

function Tag({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <span
      className={cn(
        "rounded-[3px] px-1.5 py-1 font-mono text-[12px] leading-none tracking-[0.02em] uppercase",
        dark ? "bg-black text-white" : "bg-white text-black",
      )}
    >
      {children}
    </span>
  );
}

/** Featured post + stacked post list (after Windsurf's blog section). */
export function Blog() {
  const { featured, posts } = blog;
  return (
    <section id="blog" className="relative scroll-mt-16 overflow-hidden bg-white py-20 md:py-28">
      <svg
        aria-hidden
        viewBox="0 0 260 640"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 left-0 hidden h-[640px] w-[240px] lg:block"
      >
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={`M${70 + i * 34} 0 Q${30 + i * 18} ${260 + i * 30} 0 ${380 + i * 45}`}
            fill="none"
            stroke="#f0a6d8"
            strokeOpacity={0.55}
            strokeWidth={1.2}
            strokeDasharray="7 7"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <Container className="relative">
        <div className="flex items-center justify-between gap-6">
          <h2 className="text-[40px] leading-none tracking-[-0.03em] md:text-[64px]">{blog.heading}</h2>
          <Link
            href={blog.cta.href}
            className="group/cta inline-flex h-11 items-center gap-2.5 rounded-[3px] bg-[#6fe3bd] px-5 text-[15px] text-black transition-colors duration-150 hover:bg-[#5ad6ad] md:h-12 md:px-16 md:text-[17px]"
          >
            {blog.cta.label}
            <ArrowRight size={18} className="transition-transform duration-150 group-hover/cta:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-3 md:mt-14 lg:grid-cols-[58fr_42fr]">
          <Link
            href={featured.href}
            className="group flex flex-col overflow-hidden rounded-md bg-[#f5f2ec] outline-offset-4"
          >
            <div className="aspect-[16/9]">
              <Art art={featured.art} featured />
            </div>
            <div className="flex flex-1 flex-col px-6 pt-7 pb-8 md:px-8">
              <div className="flex gap-2">
                <Tag dark>Featured</Tag>
                <Tag>{featured.tag}</Tag>
              </div>
              <h3 className="mt-6 text-[22px] leading-snug tracking-[-0.01em] md:text-[26px]">
                {featured.title}
              </h3>
              <div className="my-6 border-t-2 border-dashed border-[#d9d5cd]" />
              <p className="text-[15px] text-body md:text-[17px]">{featured.excerpt}</p>
            </div>
          </Link>

          <ul className="flex flex-col gap-3">
            {posts.map((post, i) => (
              <li key={i} className="flex-1">
                <Link
                  href={post.href}
                  className="group grid h-full min-h-[200px] grid-cols-[1fr_0.95fr] overflow-hidden rounded-md bg-[#f5f2ec] outline-offset-4"
                >
                  <div className="flex flex-col p-5 md:p-6">
                    <div>
                      <Tag>{post.tag}</Tag>
                    </div>
                    <h3 className="mt-5 text-[18px] leading-snug tracking-[-0.01em] md:text-[21px]">
                      {post.title}
                    </h3>
                    <p className="mt-auto pt-6 text-[14px] text-muted md:text-[16px]">
                      {post.date} · {post.readTime}
                    </p>
                  </div>
                  <Art art={post.art} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
