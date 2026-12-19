"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown } from "reicon-react";
import { capabilities, industries, mainNav, primaryCta, site, systemsMenu } from "@/content";
import type { NavEntry } from "@/content/navigation";
import { portfolio } from "@/content/portfolio";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

type MenuId = NonNullable<NavEntry["menu"]> | "systems";

const subLinks: Record<NonNullable<NavEntry["menu"]>, { id: string; name: string }[]> = { industries, capabilities };

/** Each live demo with the preview image its Industries card uses. */
const systems = portfolio.map((p) => ({
  ...p,
  image: industries.find((i) => i.preview.href === p.href)?.preview.src,
}));

/**
 * Top bar, after spacex.com (measured Dec 2026): 74px, edge to edge, 13px
 * bold caps tracked 0.09em, no background over the hero.
 * - scrolling down fades the bar out, scrolling up brings it back (300ms);
 * - hovering a label shows a chevron and a plain list of links under it;
 * - the outlined box on the right opens the live demos.
 * Past the hero the bar and its menus turn solid, so they stay readable over
 * page text (spacex.com has none, so it never needs this).
 */
export function SiteHeader() {
  const [open, setOpen] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback((id: MenuId | null) => {
    clearTimeout(closeTimer.current);
    setOpen(id);
  }, []);
  const scheduleClose = useCallback(() => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      const hero = document.getElementById("top");
      setSolid(y > (hero ? hero.offsetHeight - 74 : 8));
      if (y <= 74) setHidden(false);
      else if (Math.abs(y - last) < 6) return;
      else {
        setHidden(y > last);
        if (y > last) setOpen(null);
      }
      last = y;
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(null);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <header
      ref={ref}
      onMouseLeave={scheduleClose}
      onFocus={() => setHidden(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
      className={cn(
        "fixed inset-x-0 top-0 z-[100] transition-opacity duration-300 ease-out",
        hidden && !mobileOpen && "pointer-events-none opacity-0",
      )}
    >
      {/* Shade over the hero; deepens behind an open menu. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[130px] bg-linear-to-b from-black/60 to-transparent"
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-linear-to-b from-black via-black/80 to-transparent transition-opacity duration-(--duration-base) ease-out",
          open && !solid ? "opacity-100" : "opacity-0",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 border-b border-line bg-background transition-opacity duration-(--duration-slow) ease-out",
          solid ? "opacity-100" : "opacity-0",
        )}
      />

      <div className="flex h-[74px] items-center px-5 md:px-8 xl:px-10">
        <Link
          href="/"
          aria-label={`${site.name} home`}
          className="mr-6 flex h-11 shrink-0 items-center xl:mr-8"
          onMouseEnter={() => show(null)}
        >
          <Logo className="h-[19px] w-auto text-foreground" />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-x-5 xl:gap-x-8">
            {[...mainNav, primaryCta as NavEntry].map((item) => {
              const isOpen = Boolean(item.menu) && open === item.menu;
              return (
                <li
                  key={item.href}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => show(item.menu ?? null)}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(null)}
                    onFocus={() => show(item.menu ?? null)}
                    className="relative py-3 type-nav text-foreground/90 transition-colors duration-(--duration-fast) hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    {item.label}
                    {item.menu && (
                      <ChevronDown
                        size={13}
                        aria-hidden
                        className={cn(
                          "absolute top-1/2 left-full ml-0.5 -translate-y-1/2 transition-opacity duration-(--duration-fast)",
                          isOpen ? "opacity-100" : "opacity-0",
                        )}
                      />
                    )}
                  </Link>
                  {item.menu && (
                    <ul
                      inert={!isOpen}
                      className={cn(
                        "absolute left-0",
                        // over page text the list needs its own backing
                        solid ? "top-[73px] -ml-5 border border-line bg-background px-5 py-3" : "top-[54px] pb-4",
                        solid && "transition-opacity duration-(--duration-fast) ease-out",
                        solid && !isOpen && "opacity-0",
                      )}
                    >
                      {subLinks[item.menu].map((sub, i) => (
                        <li
                          key={sub.id}
                          className={cn(
                            "transition-[opacity,translate] ease-out",
                            isOpen
                              ? "translate-y-0 opacity-100 duration-(--duration-base)"
                              : "-translate-y-1 opacity-0 duration-(--duration-fast) motion-reduce:translate-y-0",
                          )}
                          style={{ transitionDelay: isOpen ? `${i * 25}ms` : "0ms" }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setOpen(null)}
                            className="block py-[7px] type-nav whitespace-nowrap text-foreground/60 transition-colors duration-(--duration-fast) hover:text-white focus-visible:text-white"
                          >
                            {sub.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className="relative ml-auto hidden h-full items-center lg:flex"
          onMouseEnter={() => show("systems")}
        >
          <button
            type="button"
            aria-expanded={open === "systems"}
            aria-controls="systems-menu"
            onClick={() => show("systems")}
            onFocus={() => show("systems")}
            className="flex h-[33px] w-[168px] items-center justify-between border border-white/25 px-2.5 type-nav-sm text-foreground/90 transition-colors duration-(--duration-fast) hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground xl:w-[263px]"
          >
            {systemsMenu.label}
            <ChevronDown
              size={14}
              aria-hidden
              className={cn(
                "transition-transform duration-(--duration-base) ease-out motion-reduce:transition-none",
                open === "systems" && "rotate-180",
              )}
            />
          </button>

          <div
            id="systems-menu"
            inert={open !== "systems"}
            className={cn(
              "absolute top-[62px] right-0 w-[263px] px-2.5 pt-1 transition-[opacity,translate] ease-out",
              solid ? "border border-line bg-background" : "bg-black/85",
              open === "systems"
                ? "translate-y-0 opacity-100 duration-(--duration-base)"
                : "-translate-y-1 opacity-0 duration-(--duration-fast) motion-reduce:translate-y-0",
            )}
          >
            <ul>
              {systems.map((s) => (
                <li key={s.id} className="border-b border-white/20">
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    onClick={() => setOpen(null)}
                    className="group/sys flex items-center gap-3 py-3 focus-visible:outline-2 focus-visible:outline-foreground"
                  >
                    {s.image && (
                      <Image src={s.image} alt="" width={64} height={64} sizes="64px" className="size-16 shrink-0 object-cover" />
                    )}
                    <span className="min-w-0">
                      <span className="block type-lead leading-tight text-foreground group-hover/sys:text-white">{s.name}</span>
                      <span className="mt-1 block type-12 text-foreground/60 transition-colors duration-(--duration-fast) group-hover/sys:text-foreground/90">
                        {s.sector}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href={systemsMenu.all.href}
              onClick={() => setOpen(null)}
              className="flex h-11 items-center justify-end type-nav-sm text-foreground/70 transition-colors duration-(--duration-fast) hover:text-white"
            >
              {systemsMenu.all.label}
            </Link>
          </div>
        </div>

        <MobileMenu open={mobileOpen} setOpen={setMobileOpen} />
      </div>
    </header>
  );
}
