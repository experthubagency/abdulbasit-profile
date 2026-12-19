"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { CaseStudyDrawer } from "@/components/work/case-study-drawer";
import { ProjectCard } from "@/components/work/project-card";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...projectCategories];

interface WorkGridProps {
  limit?: number;
}

export function WorkGrid({ limit }: WorkGridProps) {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<Project | null>(null);

  const visible = useMemo(() => {
    const list =
      filter === "All" ? projects : projects.filter((item) => item.category === filter);
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [filter, limit]);

  const close = useCallback(() => setActive(null), []);
  const activeSeed = active ? projects.findIndex((item) => item.slug === active.slug) : 0;

  return (
    <div>
      {limit ? null : (
        <div
          className="flex flex-wrap gap-2 border-b border-line pb-6"
          role="tablist"
          aria-label="Filter projects"
        >
          {filters.map((item) => {
            const selected = item === filter;
            const count =
              item === "All"
                ? projects.length
                : projects.filter((project) => project.category === item).length;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFilter(item)}
                className={cn(
                  "border px-4 py-2.5 font-mono text-[11px] uppercase tracking-label transition-colors duration-300",
                  selected
                    ? "border-navy bg-navy text-cream"
                    : "border-line text-ink/70 hover:border-navy hover:text-navy",
                )}
              >
                {item}
                <span className={cn("ml-2", selected ? "text-gold" : "text-ink/40")}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.ul
        layout
        className={cn("grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", limit ? "" : "mt-10")}
      >
        <AnimatePresence mode="popLayout">
          {visible.map((project) => {
            const seed = projects.findIndex((item) => item.slug === project.slug);
            return (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={project} index={seed} onOpen={setActive} />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <CaseStudyDrawer project={active} seed={activeSeed} onClose={close} />
    </div>
  );
}
