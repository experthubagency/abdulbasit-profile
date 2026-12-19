"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { PlaceholderArt } from "@/components/shared/placeholder-art";
import type { Project } from "@/data/portfolio";

interface CaseStudyDrawerProps {
  project: Project | null;
  seed: number;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, seed, onClose }: CaseStudyDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div key={project.slug} className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
          <motion.div
            className="absolute inset-0 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.aside
            className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-cream"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <p className="label">{project.category}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-10 w-10 items-center justify-center border border-line transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-cream"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full shrink-0 border-b border-line bg-sand">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 640px) 576px, 100vw"
                  className="object-cover"
                />
              ) : (
                <PlaceholderArt seed={seed} label={project.title} className="h-full w-full" />
              )}
            </div>

            <div className="flex flex-1 flex-col px-6 py-8">
              <h2 className="display-md">{project.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-ink/75">{project.summary}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-line px-3 py-1.5 font-mono text-[11px] uppercase tracking-label text-ink/70"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-between border border-ink bg-ink px-6 py-4 text-sm font-medium text-cream transition-colors duration-300 hover:border-navy hover:bg-navy"
                >
                  Visit live project
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
