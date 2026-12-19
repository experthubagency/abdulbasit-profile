import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

interface PageIntroProps {
  label: string;
  index?: string;
  title: ReactNode;
  size?: "xl" | "hero";
  children?: ReactNode;
}

export function PageIntro({ label, index, title, size = "xl", children }: PageIntroProps) {
  return (
    <section className="border-b border-line">
      <div className="container-page pb-14 pt-14 lg:pb-20 lg:pt-24">
        <Reveal>
          <SectionLabel index={index}>{label}</SectionLabel>
          <h1 className={`${size === "hero" ? "display-hero" : "display-xl"} mt-8 max-w-5xl`}>
            {title}
          </h1>
          {children ? (
            <div className="mt-8 max-w-2xl text-lg leading-relaxed text-ink/75">
              {children}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
