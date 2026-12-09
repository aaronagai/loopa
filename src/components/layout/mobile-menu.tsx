"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "reicon-react";
import { mainNav, primaryCta } from "@/content";
import { cn } from "@/lib/utils";

/** Phone navigation: a full-width panel that opens under the header. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 flex size-11 items-center justify-center text-foreground transition-transform duration-(--duration-fast) ease-out active:scale-[0.94]"
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-[60px] grid border-b border-line bg-background transition-[grid-template-rows,opacity] duration-(--duration-slow) ease-out",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="flex flex-col px-5 pt-2 pb-6">
            {[...mainNav, primaryCta].map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center border-b border-line type-h4 text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
