import type { Metadata } from "next";
import { home, site } from "@/content";
import { Container } from "@/components/ui";
import { Contact } from "@/components/sections";

const { story } = home;
const description = "Where the name LOOPA comes from, and the idea behind how we work.";

export const metadata: Metadata = {
  title: story.heading,
  description,
  alternates: { canonical: `${site.url}/story/` },
  openGraph: {
    url: `${site.url}/story/`,
    title: `${story.heading} | ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.jpg`, width: 1200, height: 630, alt: site.seoTitle }],
  },
  twitter: { card: "summary_large_image", title: `${story.heading} | ${site.name}`, description, images: [`${site.url}/og.jpg`] },
};

/** Our story: the opening line at full size, the rest in two columns. */
export default function StoryPage() {
  const [lead, ...rest] = story.paragraphs;
  return (
    <>
      <Container className="pt-16 pb-24 md:pt-24 md:pb-32">
        <h1 className="type-label text-muted">{story.heading}</h1>
        <p className="mt-6 max-w-[22em] text-[2.125rem] leading-[1.08] tracking-[-0.01em] text-balance md:text-[clamp(3.25rem,4.4vw,4.5rem)] md:leading-none">
          {lead}
        </p>
        <div className="mt-16 grid gap-8 border-t border-line pt-8 md:mt-28 md:grid-cols-12 md:gap-8 md:pt-10">
          {rest.map((p, i) => (
            <p key={p} className={`type-lead text-pretty text-body md:col-span-4 ${i === 0 ? "md:col-start-5" : ""}`}>
              {p}
            </p>
          ))}
        </div>
      </Container>
      <Contact />
    </>
  );
}
