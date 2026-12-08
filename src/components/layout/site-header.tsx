import Link from "next/link";
import { mainNav, site } from "@/content";
import { Container } from "@/components/ui";

export function SiteHeader() {
  return (
    <header>
      <Container className="flex items-center justify-between gap-6 py-4">
        <Link href="/" aria-label={`${site.name} home`}>
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="flex flex-wrap gap-4">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </header>
  );
}
