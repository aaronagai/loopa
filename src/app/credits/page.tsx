import type { Metadata } from "next";
import { imageCredits, site } from "@/content";
import { Container, sectionY } from "@/components/ui";

export const metadata: Metadata = {
  title: "Image credits",
  description: `Photographers and licences for images used on ${site.name}.`,
  alternates: { canonical: `${site.url}/credits/` },
  robots: { index: false, follow: true },
};

const licences: Record<string, string> = {
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
};
const link = "underline underline-offset-4 decoration-line-strong transition-colors hover:text-foreground";

export default function CreditsPage() {
  return (
    <section className={sectionY}>
      <Container>
        <h1 className="type-h2">Image credits</h1>
        <ul className="mt-12 max-w-3xl border-t border-line">
          {imageCredits.map((c) => {
            const [by, ...rest] = c.credit.split(", ");
            const licence = rest.join(", ");
            return (
              <li key={c.subject} className="type-small border-b border-line py-4 text-body">
                <p className="text-foreground">{c.subject}</p>
                <p className="mt-1">
                  <a href={c.href} target="_blank" rel="noreferrer" className={link}>
                    {by}
                  </a>
                  {", "}
                  {licences[licence] ? (
                    <a href={licences[licence]} target="_blank" rel="noreferrer" className={link}>
                      {licence}
                    </a>
                  ) : (
                    licence
                  )}
                  {c.changes && `. ${c.changes}.`}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
