import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact, navItems, site, socials } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-navy text-cream lg:mt-32">
      <div className="container-page py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-label text-gold">
              Contact
            </p>
            <h2 className="display-lg mt-5">{contact.headline}</h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75">
              {contact.subtext}
            </p>
            <a
              href={contact.buttonHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-9 inline-flex items-center gap-2 border border-gold bg-gold px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-cream hover:border-cream"
            >
              {contact.buttonLabel}
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-label text-gold">
                Pages
              </p>
              <ul className="mt-5 space-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-cream/80 transition-colors duration-300 hover:text-gold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-label text-gold">
                Elsewhere
              </p>
              <ul className="mt-5 space-y-3">
                {socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-cream/80 transition-colors duration-300 hover:text-gold"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/15 pt-6 font-mono text-[11px] uppercase tracking-label text-cream/60 sm:flex-row sm:justify-between">
          <p>{site.footerLine}</p>
          <p>{site.domain}</p>
        </div>
      </div>
    </footer>
  );
}
