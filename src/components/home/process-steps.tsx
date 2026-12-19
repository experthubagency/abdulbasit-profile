import { processSteps } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

export function ProcessSteps() {
  return (
    <section className="border-t border-line">
      <div className="container-page py-20 lg:py-28">
        <Reveal>
          <SectionLabel index="03">Process</SectionLabel>
          <h2 className="display-lg mt-6 max-w-3xl">Three steps from messy idea to live build.</h2>
        </Reveal>
        <ol className="mt-14 grid border-l border-t border-line md:grid-cols-3">
          {processSteps.map((step, index) => (
            <li key={step.number} className="border-b border-r border-line p-7 lg:p-10">
              <Reveal delay={index * 0.1}>
                <p className="font-mono text-xs tracking-label text-gold">{step.number}</p>
                <h3 className="mt-10 font-display text-3xl leading-tight">{step.title}</h3>
                <p className="mt-5 text-base leading-relaxed text-ink/75">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
