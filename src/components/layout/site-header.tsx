"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { capabilities, industries, mainNav, primaryCta, site } from "@/content";
import type { NavEntry } from "@/content/navigation";
import { Logo } from "@/components/brand/logo";
import { ButtonLink, Placeholder } from "@/components/ui";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

type DrawerId = NonNullable<NavEntry["drawer"]>;

/**
 * Fixed 60px header, behaviour matched to cohere.com:
 * - nav labels roll up on hover (300ms ease-out)
 * - the item whose drawer is open gets a faint highlight (200ms)
 * - the drawer opens by grid-rows 0fr -> 1fr over 650ms ease-in-out
 * - drawer items fade down (0.5s), the page behind blurs (30px) and dims (20%)
 */
export function SiteHeader() {
  const [open, setOpen] = useState<DrawerId | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((id: DrawerId | null) => {
    clearTimeout(closeTimer.current);
    setOpen(id);
  }, []);
  const scheduleClose = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-[99] min-h-screen bg-black/40 backdrop-blur-[30px] transition-opacity duration-300 ease-in-out lg:min-h-[90vh]",
          open ? "opacity-100" : "opacity-0",
        )}
        style={{ mask: "linear-gradient(black, black, transparent)" }}
      />
      <header className="fixed inset-x-0 top-0 z-[100]" onMouseLeave={scheduleClose}>
        <div className="relative z-10 border-b border-line bg-background/85 backdrop-blur-xl">
          <div className="mx-auto flex h-[60px] max-w-[1440px] items-center px-5 md:px-8">
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="mr-10 flex shrink-0 items-center"
              onMouseEnter={() => show(null)}
            >
              <Logo className="h-[18px] w-auto text-foreground" />
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className="flex items-center gap-x-1">
                {mainNav.map((item) => (
                  <li
                    key={item.href}
                    className="group/item flex items-center"
                    onMouseEnter={() => show(item.drawer ?? null)}
                  >
                    <a
                      href={item.href}
                      onClick={() => setOpen(null)}
                      onFocus={() => show(item.drawer ?? null)}
                      aria-expanded={item.drawer ? open === item.drawer : undefined}
                      className={cn(
                        "inline-flex items-center px-3 py-1.5 text-body transition-colors duration-200 ease-standard outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground",
                        item.drawer && open === item.drawer && "bg-white/[0.06] text-foreground",
                      )}
                    >
                      <RollLabel>{item.label}</RollLabel>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="ml-auto flex items-center gap-x-5" onMouseEnter={() => show(null)}>
              <ButtonLink href={primaryCta.href} size="sm" className="hidden lg:inline-flex">
                {primaryCta.label}
              </ButtonLink>
              <MobileMenu />
            </div>
          </div>
        </div>

        <div
          className={cn(
            "hidden transition-[grid-template-rows] duration-[650ms] ease-in-out lg:grid",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
          onMouseEnter={() => open && show(open)}
        >
          <div className="overflow-hidden">
            <div className="border-b border-line bg-background" aria-hidden={!open} inert={!open}>
              {/* key re-mounts the drawer so its items replay their entrance */}
              <Drawer key={open ?? "closed"} id={open} onNavigate={() => setOpen(null)} />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

/** Two stacked copies: the first slides up and out as the second slides in. */
function RollLabel({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block type-14 transition-transform duration-300 ease-out group-hover/item:-translate-y-full group-focus-within/item:-translate-y-full motion-reduce:transform-none">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 block translate-y-[110%] type-14 transition-transform duration-300 ease-out group-hover/item:translate-y-0 group-focus-within/item:translate-y-0 motion-reduce:hidden"
      >
        {children}
      </span>
    </span>
  );
}

const itemAnim = "opacity-0 motion-safe:animate-fade-in-down-drawer motion-reduce:opacity-100";

function Drawer({ id, onNavigate }: { id: DrawerId | null; onNavigate: () => void }) {
  if (!id) return <div className="h-[420px]" />;

  return (
    <div className="flex min-h-[420px]">
      <div className="flex flex-1 pl-[max(2rem,calc((100vw-1440px)/2+2rem))]">
        {id === "industries" && (
          <Column label="Industries" width="w-[400px]">
            <ul className="flex flex-col gap-y-5">
              {industries.map((industry) => (
                <li key={industry.id} className={itemAnim}>
                  <Link href="/#industries" onClick={onNavigate} className="group/link block">
                    <p className="type-24 text-foreground transition-colors group-hover/link:text-body">{industry.name}</p>
                    <p className="mt-1 type-12 text-muted">{industry.short}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
        )}

        {id === "capabilities" && (
          <>
            <Column label="Build" width="w-[272px]">
              <SmallLinks items={capabilities.slice(0, 4)} onNavigate={onNavigate} />
            </Column>
            <Column label="Grow" width="w-[320px]">
              <SmallLinks items={capabilities.slice(4)} onNavigate={onNavigate} />
            </Column>
          </>
        )}
      </div>

      <div className="flex w-[312px] shrink-0 flex-col gap-4 border-l border-line bg-surface pt-6 pb-9 pl-6">
        <p className="type-12 font-medium text-muted">Featured</p>
        <Link href="/#story" onClick={onNavigate} className={cn("group/feat flex flex-col gap-4 pr-6", itemAnim)}>
          <div className="overflow-hidden">
            <Placeholder
              intent="Featured: Batang Lupar / Benak photo"
              tone="mid"
              className="aspect-[16/9] transition-transform duration-300 ease-in-out group-hover/feat:scale-110"
            />
          </div>
          <span className="type-14 leading-[120%] text-foreground">
            The story behind LOOPA: Batang Lupar and the Benak
            <span className="ml-1.5 inline-block transition-transform group-hover/feat:translate-x-1">→</span>
          </span>
        </Link>
      </div>
    </div>
  );
}

function Column({ label, width, children }: { label: string; width: string; children: React.ReactNode }) {
  return (
    <div className={cn("flex shrink-0 flex-col pt-6 pr-6 pb-8", width)}>
      <p className="mb-5 type-12 font-medium text-muted">{label}</p>
      {children}
    </div>
  );
}

function SmallLinks({ items, onNavigate }: { items: { id: string; name: string }[]; onNavigate: () => void }) {
  return (
    <ul className="flex flex-col gap-y-4">
      {items.map((item) => (
        <li key={item.id} className={itemAnim}>
          <Link href="/#capabilities" onClick={onNavigate} className="type-14 text-body transition-colors hover:text-foreground">
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
