import Link from "next/link";
import { ArrowRight } from "reicon-react";
import { blog, type BlogPost } from "@/content";
import { ButtonLink, Container, sectionY } from "@/components/ui";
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
        "type-label px-2 py-1.5",
        dark ? "bg-foreground text-background" : "bg-white/[0.08] text-foreground",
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
    <section id="blog" className={`relative scroll-mt-16 overflow-hidden border-t border-line ${sectionY}`}>

      <Container className="relative">
        <div className="flex items-center justify-between gap-6">
          <h2 className="type-h2">{blog.heading}</h2>
          <ButtonLink href={blog.cta.href} variant="secondary" className="group/cta">
            {blog.cta.label}
            <ArrowRight size={16} className="transition-transform duration-150 group-hover/cta:translate-x-0.5" />
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-3 md:mt-16 lg:grid-cols-[58fr_42fr]">
          <Link
            href={featured.href}
            className="group flex flex-col overflow-hidden border border-line bg-surface outline-offset-4 transition-colors duration-150 hover:border-line-strong"
          >
            <div className="aspect-[16/9]">
              <Art art={featured.art} featured />
            </div>
            <div className="flex flex-1 flex-col px-6 pt-7 pb-8 md:px-8">
              <div className="flex gap-2">
                <Tag dark>Featured</Tag>
                <Tag>{featured.tag}</Tag>
              </div>
              <h3 className="type-h3 mt-6">
                {featured.title}
              </h3>
              <div className="my-6 border-t border-dashed border-line-strong" />
              <p className="type-body text-body">{featured.excerpt}</p>
            </div>
          </Link>

          <ul className="flex flex-col gap-3">
            {posts.map((post, i) => (
              <li key={i} className="flex-1">
                <Link
                  href={post.href}
                  className="group grid h-full min-h-[200px] grid-cols-[1fr_0.95fr] overflow-hidden border border-line bg-surface outline-offset-4 transition-colors duration-150 hover:border-line-strong"
                >
                  <div className="flex flex-col p-5 md:p-6">
                    <div>
                      <Tag>{post.tag}</Tag>
                    </div>
                    <h3 className="type-h4 mt-5">
                      {post.title}
                    </h3>
                    <p className="type-small mt-auto pt-6 text-muted">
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
