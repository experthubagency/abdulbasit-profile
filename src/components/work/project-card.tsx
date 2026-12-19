"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PlaceholderArt } from "@/components/shared/placeholder-art";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group block w-full text-left"
      aria-label={`Open case study: ${project.title}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden border border-line bg-sand">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <PlaceholderArt
            seed={index}
            label={project.title}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-navy/80 via-navy/0 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="font-mono text-[11px] uppercase tracking-label text-cream">
            View case study
          </span>
          <ArrowUpRight size={18} className="text-gold" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <div>
          <h3 className="font-display text-2xl leading-tight transition-colors duration-300 group-hover:text-navy">
            {project.title}
          </h3>
          <p className="label mt-1.5">{project.category}</p>
        </div>
        <span className="font-mono text-[11px] tracking-label text-gold">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </button>
  );
}
