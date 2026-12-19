import Link from "next/link";
import { capabilities, industries, mainNav, primaryCta, site } from "@/content";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui";

const columns = [
  { title: "Industries", links: industries.map((i) => ({ label: i.name, href: "/#industries" })) },
  { title: "Capabilities", links: capabilities.slice(0, 5).map((c) => ({ label: c.name, href: `/capabilities#${c.id}` })) },
  {
    title: "Company",
    links: [...mainNav.filter((n) => n.href !== "/#industries" && n.href !== "/capabilities"), primaryCta],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-background">
      <Container className="grid gap-14 pt-20 pb-16 md:grid-cols-12 md:gap-8">
        <div className="flex flex-col gap-5 md:col-span-4">
          <Logo className="h-[18px] w-auto self-start text-foreground" />
          <p className="type-body max-w-xs text-body">
            {site.tagline}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 md:col-span-8">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-5">
              <p className="type-label text-muted">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="type-small text-body transition-colors duration-(--duration-fast) hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-line py-6 type-small text-muted sm:flex-row sm:justify-between">
        <p>
          © {site.copyrightYear} {site.legalName}
        </p>
        <p className="flex gap-6">
          <Link href="/credits" className="transition-colors duration-(--duration-fast) hover:text-foreground">
            Image credits
          </Link>
          <span>{site.origin}</span>
        </p>
      </Container>
    </footer>
  );
}
