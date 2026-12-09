import Link from "next/link";
import { ArrowRight } from "reicon-react";
import { blog, formatDate, postHref, readTime } from "@/content";
import { ButtonLink, Container, sectionY } from "@/components/ui";
import { PostCover, Tag } from "@/components/blog/post-parts";

/** Featured post + stacked post list (after Windsurf's blog section). */
export function Blog() {
  const [featured, ...rest] = blog.posts;
  const posts = rest.slice(0, 3);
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
            href={postHref(featured)}
            className="group flex flex-col overflow-hidden border border-line bg-surface outline-offset-4 transition-colors duration-150 hover:border-line-strong"
          >
            <PostCover post={featured} sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/9]" />
            <div className="flex flex-1 flex-col px-6 pt-7 pb-8 md:px-8">
              <div className="flex gap-2">
                <Tag dark>Featured</Tag>
                <Tag>{featured.tag}</Tag>
              </div>
              <h3 className="type-h3 mt-6 text-balance">{featured.title}</h3>
              <div className="my-6 border-t border-dashed border-line-strong" />
              <p className="type-body text-body">{featured.description}</p>
            </div>
          </Link>

          <ul className="flex flex-col gap-3">
            {posts.map((post) => (
              <li key={post.slug} className="flex-1">
                <Link
                  href={postHref(post)}
                  className="group grid h-full min-h-[200px] grid-cols-[1fr_0.95fr] overflow-hidden border border-line bg-surface outline-offset-4 transition-colors duration-150 hover:border-line-strong"
                >
                  <div className="flex flex-col p-5 md:p-6">
                    <div>
                      <Tag>{post.tag}</Tag>
                    </div>
                    <h3 className="type-h4 mt-5 text-balance">{post.title}</h3>
                    <p className="type-small mt-auto pt-6 text-muted">
                      {formatDate(post.date)} · {readTime(post)}
                    </p>
                  </div>
                  <PostCover post={post} sizes="(min-width: 1024px) 20vw, 45vw" className="h-full" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
