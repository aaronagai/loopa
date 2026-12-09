import { capabilities, industries, mainNav, primaryCta, site } from "@/content";
import { Container } from "@/components/ui";

const columns = [
  {
    title: "Industries",
    links: industries.map((i) => ({ label: i.name, href: "#industries" })),
  },
  {
    title: "Capabilities",
    links: capabilities.slice(0, 5).map((c) => ({ label: c.name, href: "#capabilities" })),
  },
  {
    title: "Company",
    links: [...mainNav.filter((n) => n.href !== "#industries" && n.href !== "#capabilities"), primaryCta],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <Container className="grid gap-12 pt-16 pb-10 md:grid-cols-[1.2fr_2fr] md:gap-8">
        <div className="flex flex-col gap-1">
          <p className="text-accent">{site.tagline}</p>
          <p className="text-white">{site.signoff}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <p className="text-white">{col.title}</p>
              <ul className="flex flex-col gap-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/60 transition-colors duration-(--duration-fast) hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
        <p>
          © {site.copyrightYear} {site.legalName}
        </p>
        <p>{site.origin}</p>
      </Container>
    </footer>
  );
}
