import type { Metadata } from "next";
import { insights, insightsIntro } from "@/data/portfolio";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Short notes, breakdowns, and perspectives on web design, e-commerce conversion, freelancing, and executive positioning.",
};

export default function InsightsPage() {
  return (
    <>
      <PageIntro label="Insights" index="01" title="Perspectives and useful ideas.">
        <p>{insightsIntro}</p>
      </PageIntro>
      <section>
        <div className="container-page py-14 lg:py-20">
          <ul className="grid border-l border-t border-line sm:grid-cols-2">
            {insights.map((item, index) => (
              <li key={item.slug} className="border-b border-r border-line p-7 lg:p-10">
                <Reveal delay={index * 0.06}>
                  <p className="font-mono text-[11px] uppercase tracking-label text-gold">
                    {item.topic}
                  </p>
                  <h2 className="mt-12 font-display text-3xl leading-tight sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-5 max-w-md text-base leading-relaxed text-ink/75">
                    {item.blurb}
                  </p>
                  <p className="label mt-8">Coming soon</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
