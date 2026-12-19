"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { services } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ServicesAccordion() {
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null);

  return (
    <ul className="divide-y divide-line border-y border-line">
      {services.map((service) => {
        const open = service.id === openId;
        return (
          <li key={service.id}>
            <h2>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`panel-${service.id}`}
                id={`trigger-${service.id}`}
                onClick={() => setOpenId(open ? null : service.id)}
                className="group flex w-full items-start gap-5 py-7 text-left sm:gap-10 sm:py-9"
              >
                <span className="pt-2 font-mono text-[11px] tracking-label text-gold">
                  {service.number}
                </span>
                <span
                  className={cn(
                    "flex-1 font-display text-[clamp(1.6rem,3.6vw,2.9rem)] leading-tight transition-colors duration-300",
                    open ? "text-navy" : "text-ink group-hover:text-navy",
                  )}
                >
                  {service.title}
                </span>
                <span
                  className={cn(
                    "mt-1 flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-300",
                    open
                      ? "rotate-45 border-navy bg-navy text-cream"
                      : "border-line text-ink group-hover:border-navy",
                  )}
                  aria-hidden="true"
                >
                  <Plus size={18} />
                </span>
              </button>
            </h2>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={`panel-${service.id}`}
                  role="region"
                  aria-labelledby={`trigger-${service.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-9 pl-11 pr-0 sm:pl-[4.75rem] sm:pr-16">
                    <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
                      {service.body}
                    </p>
                    {service.href ? (
                      <Link
                        href={service.href}
                        className="group mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-label text-navy hover:text-gold"
                      >
                        {service.hrefLabel}
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </Link>
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
