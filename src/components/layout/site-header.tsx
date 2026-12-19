"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, site, whatsappUrl } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between lg:h-20">
        <Link
          href="/"
          className="font-display text-2xl tracking-tight"
          aria-label={`${site.name}, home`}
        >
          {site.name}
          <span className="text-gold">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 font-mono text-[11px] uppercase tracking-label transition-colors duration-300",
                  active ? "text-navy" : "text-ink/70 hover:text-navy",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300",
                    active ? "w-full" : "w-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-label transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-cream"
          >
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center border border-line lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-cream lg:hidden"
        >
          <nav aria-label="Mobile" className="container-page py-8">
            <ul className="divide-y divide-line border-y border-line">
              {navItems.map((item, index) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-baseline justify-between py-5 font-display text-4xl",
                        active ? "text-navy" : "text-ink",
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[11px] tracking-label text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 block border border-ink bg-ink px-6 py-4 text-center font-mono text-[11px] uppercase tracking-label text-cream"
            >
              Chat on WhatsApp
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
