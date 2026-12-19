"use client";

import { useEffect } from "react";
import { Menu, X } from "reicon-react";
import { mainNav, primaryCta, systemsMenu } from "@/content";
import { portfolio } from "@/content/portfolio";
import { cn } from "@/lib/utils";

/** Phone navigation: a full-screen black menu in the same caps as the bar. */
export function MobileMenu({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const wide = window.matchMedia("(width >= 64rem)");
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open, setOpen]);

  return (
    <div className="ml-auto lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="relative z-10 -mr-2.5 flex size-11 items-center justify-center text-foreground transition-transform duration-(--duration-fast) ease-out active:scale-[0.94]"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-0 -z-[5] h-dvh overflow-y-auto overscroll-contain bg-black px-5 pt-[90px] pb-[max(2rem,env(safe-area-inset-bottom))] transition-opacity ease-out md:px-8",
          open ? "opacity-100 duration-(--duration-slow)" : "opacity-0 duration-(--duration-fast)",
        )}
      >
        <nav aria-label="Mobile">
          <ul>
            {[...mainNav, primaryCta].map((item) => (
              <li key={item.href} className="border-b border-white/15">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex h-13 items-center type-nav text-[0.9375rem] text-foreground active:text-foreground/60"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-9 type-nav-sm text-foreground/60">{systemsMenu.label}</p>
          <ul className="mt-2">
            {portfolio.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="flex h-11 items-center justify-between gap-4 text-foreground active:text-foreground/60"
                >
                  <span className="type-lead">{s.name}</span>
                  <span className="type-12 text-foreground/60">{s.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
