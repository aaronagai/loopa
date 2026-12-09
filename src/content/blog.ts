/**
 * Blog posts. PLACEHOLDERS ONLY: LOOPA has no published articles yet.
 * Replace each entry with a real post (title, tag, date, read time, href)
 * before launch. Do not invent news, clients or results here.
 */
export type BlogPost = {
  title: string;
  tag: string;
  date: string;
  readTime: string;
  excerpt?: string;
  href: string;
  /** Which wave artwork variant to show on the card. */
  art: "rise" | "fan" | "fall";
};

export const blog = {
  heading: "Blog",
  cta: { label: "See all articles", href: "#blog" },
  featured: {
    title: "Featured article title",
    tag: "Company",
    date: "Date",
    readTime: "X min read",
    excerpt: "One-line summary of the featured article.",
    href: "#blog",
    art: "rise",
  } satisfies BlogPost,
  posts: [
    { title: "Article title", tag: "Company", date: "Date", readTime: "X min read", href: "#blog", art: "fan" },
    { title: "Article title", tag: "Industry", date: "Date", readTime: "X min read", href: "#blog", art: "fall" },
    { title: "Article title", tag: "Product", date: "Date", readTime: "X min read", href: "#blog", art: "rise" },
  ] satisfies BlogPost[],
};
