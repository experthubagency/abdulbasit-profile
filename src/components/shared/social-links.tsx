import { ArrowUpRight } from "lucide-react";
import { socials } from "@/data/portfolio";

export function SocialLinks() {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {socials.map((item) => (
        <li key={item.label}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 py-5 transition-colors duration-300 hover:text-navy"
          >
            <span className="font-display text-2xl sm:text-3xl">{item.label}</span>
            <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-label text-ink/60 group-hover:text-gold">
              <span className="hidden sm:inline">{item.handle}</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
