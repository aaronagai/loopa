import type { Metadata } from "next";
import Link from "next/link";
import { blog, formatDate, postHref, readTime, site } from "@/content";
import { Container, sectionY } from "@/components/ui";
import { PostCover, Tag } from "@/components/blog/post-parts";
import { JsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
  title: "Blog: Software, data and digital transformation in Malaysia",
  description: blog.intro,
  alternates: { canonical: `${site.url}/blog/` },
  openGraph: {
    url: `${site.url}/blog/`,
    title: `Blog | ${site.name}`,
    description: blog.intro,
    images: [{ url: `${site.url}/og.jpg`, width: 1200, height: 630, alt: site.seoTitle }],
  },
  twitter: { card: "summary_large_image", title: `Blog | ${site.name}`, description: blog.intro, images: [`${site.url}/og.jpg`] },
};

export default function BlogIndex() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${site.name} Blog`,
          url: `${site.url}/blog`,
          description: blog.intro,
          inLanguage: "en-MY",
          keywords: blog.posts.map((p) => p.keyword),
          publisher: { "@type": "Organization", name: site.legalName, url: site.url },
          blogPost: blog.posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: `${site.url}${postHref(p)}`,
            datePublished: p.date,
          })),
        }}
      />
      <section className={sectionY}>
        <Container>
          <p className="type-label text-muted">Blog</p>
          <h1 className="type-h2 mt-5 max-w-[20ch] text-balance">
            Software, data and digital transformation in Malaysia
          </h1>
          <p className="type-lead mt-6 max-w-2xl text-body">{blog.intro}</p>

          <ul className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 md:mt-20">
            {blog.posts.map((post, i) => (
              <li key={post.slug}>
                <Link
                  href={postHref(post)}
                  className="group flex h-full flex-col overflow-hidden border border-line bg-surface outline-offset-4 transition-colors duration-150 hover:border-line-strong"
                >
                  <PostCover
                    post={post}
                    priority={i < 3}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/10]"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <Tag>{post.tag}</Tag>
                    </div>
                    <h2 className="type-h4 mt-5 text-balance">{post.title}</h2>
                    <p className="type-small mt-3 line-clamp-3 text-body">{post.description}</p>
                    <p className="type-small mt-auto pt-6 text-muted">
                      {formatDate(post.date)} · {readTime(post)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
