import Link from "next/link";
import { mainNav, primaryCta, site } from "@/content";
import { ButtonLink, Container } from "@/components/ui";
import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <Container className="relative flex h-16 items-center justify-between">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="flex items-center gap-2 text-lg font-medium tracking-tight"
        >
          {/* TODO: replace with the LOOPA logo mark. */}
          <span aria-hidden className="size-5 rounded-[5px] bg-placeholder-strong" />
          {site.name}
        </Link>

        <nav
          aria-label="Main"
          className="absolute left-1/2 hidden -translate-x-1/2 md:block"
        >
          <ul className="flex gap-8 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-foreground/80 transition-colors duration-(--duration-fast) hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href={primaryCta.href} size="sm" className="hidden md:inline-flex">
            {primaryCta.label}
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
