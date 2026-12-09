import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "reicon-react";
import { blog, getPost, formatDate, postHref, readTime, site, type Block } from "@/content";
import { Container } from "@/components/ui";
import { PostCover, Tag } from "@/components/blog/post-parts";
import { Contact } from "@/components/sections";
import { JsonLd } from "@/lib/json-ld";

export function generateStaticParams() {
  return blog.posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const title = post.seoTitle ?? post.title;
  return {
    title,
    description: post.description,
    keywords: [post.keyword, "Sarawak", "Kuching", "LOOPA"],
    alternates: { canonical: `${site.url}${postHref(post)}/` },
    openGraph: {
      type: "article",
      url: `${site.url}${postHref(post)}/`,
      title,
      description: post.description,
      publishedTime: post.date,
      images: [{ url: `${site.url}${post.cover.src}`, alt: post.cover.alt }],
    },
    twitter: { card: "summary_large_image", title, description: post.description, images: [`${site.url}${post.cover.src}`] },
  };
}

function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-6">
      {blocks.map((b, i) => {
        if (b.type === "h2") return <h2 key={i} className="type-h3 mt-8 text-balance text-foreground">{b.text}</h2>;
        if (b.type === "ul")
          return (
            <ul key={i} className="flex flex-col gap-3 border-l border-line-strong pl-5">
              {b.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        return <p key={i}>{b.text}</p>;
      })}
    </div>
  );
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const url = `${site.url}${postHref(post)}`;
  const related = blog.posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              image: `${site.url}${post.cover.src}`,
              datePublished: post.date,
              dateModified: post.date,
              mainEntityOfPage: url,
              keywords: post.keyword,
              author: { "@type": "Organization", name: site.legalName, url: site.url },
              publisher: { "@type": "Organization", name: site.legalName, url: site.url },
              about: { "@type": "Place", name: "Sarawak, Malaysia" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: site.url },
                { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
                { "@type": "ListItem", position: 3, name: post.title, item: url },
              ],
            },
          ],
        }}
      />

      <article className="pt-12 pb-24 md:pt-20 md:pb-32">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="type-small inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft size={14} /> All articles
            </Link>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Tag>{post.tag}</Tag>
              <span className="type-small text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {readTime(post)}
              </span>
            </div>
            <h1 className="type-h2 mt-6 text-balance">{post.title}</h1>
            <p className="type-lead mt-6 text-body">{post.description}</p>
          </div>

          <figure className="mx-auto mt-12 max-w-5xl md:mt-16">
            <PostCover post={post} priority sizes="(min-width: 1024px) 1024px, 100vw" className="aspect-[16/9] border border-line" />
            <figcaption className="type-small mt-3 text-muted">
              Photo:{" "}
              <a href={post.cover.creditHref} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-foreground hover:underline">
                {post.cover.credit}
              </a>
            </figcaption>
          </figure>

          <div className="type-lead mx-auto mt-14 max-w-3xl text-foreground/80 md:mt-20">
            <Body blocks={post.body} />

            {post.sources.length > 0 && (
              <div className="mt-16 border-t border-line pt-8">
                <p className="type-label text-muted">Sources</p>
                <ul className="type-small mt-5 flex flex-col gap-3">
                  {post.sources.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-body underline-offset-4 hover:text-foreground hover:underline">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </article>

      <section className="border-t border-line py-24 md:py-32">
        <Container>
          <h2 className="type-h2">Keep reading</h2>
          <ul className="mt-12 grid gap-3 md:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <Link
                  href={postHref(p)}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-surface outline-offset-4 transition-colors duration-150 hover:border-line-strong"
                >
                  <PostCover post={p} sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[16/10]" />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="type-h4 text-balance">{p.title}</h3>
                    <p className="type-small mt-auto pt-6 text-muted">{readTime(p)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Contact />
    </>
  );
}
