import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";
import { WorkGrid } from "@/components/work/work-grid";

export function FeaturedWork() {
  return (
    <section className="border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="01">Selected work</SectionLabel>
            <h2 className="display-lg mt-6 max-w-3xl">Recent builds, live and clickable.</h2>
          </div>
          <ButtonLink href="/work" variant="outline">
            All projects
          </ButtonLink>
        </Reveal>
        <div className="mt-14">
          <WorkGrid limit={6} />
        </div>
      </div>
    </section>
  );
}
