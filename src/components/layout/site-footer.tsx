import { capabilities, industries, mainNav, primaryCta, site } from "@/content";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui";

const columns = [
  { title: "Industries", links: industries.map((i) => ({ label: i.name, href: "#industries" })) },
  { title: "Capabilities", links: capabilities.map((c) => ({ label: c.name, href: "#capabilities" })) },
  {
    title: "Company",
    links: [...mainNav.filter((n) => !n.drawer), primaryCta].map(({ label, href }) => ({ label, href })),
  },
];

/** Near-black footer: logo left, link columns right, legal row below. */
export function SiteFooter() {
  return (
    <footer className="flex min-h-[400px] flex-col bg-ink pt-12 pb-12 text-white md:pt-20">
      <Container>
        <div className="mb-20 flex flex-col md:mb-24 md:flex-row md:justify-between lg:gap-20">
          <div className="mb-12 shrink-0 md:mb-0">
            <a href="#top" aria-label={`${site.name}, back to top`} className="inline-flex">
              <Logo className="h-6 w-auto text-white" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:gap-x-[70px]">
            {columns.map((col) => (
              <div key={col.title} className="min-w-[160px] max-w-[220px]">
                <p className="mb-4 type-12 font-medium text-white/60">{col.title}</p>
                <ul className="flex flex-col gap-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="type-14 text-white transition-opacity hover:opacity-60">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 type-12 text-white/60 sm:flex-row sm:items-end sm:justify-between">
          <p>
            {site.legalName} ©{site.copyrightYear} · {site.origin}
          </p>
          <p>{site.signoff}</p>
        </div>
      </Container>
    </footer>
  );
}
