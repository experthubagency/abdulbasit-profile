import type { Metadata } from "next";
import { aboutHeadline, bio, site } from "@/data/portfolio";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Civil Engineering graduate, digital brand designer, and executive resume strategist. The philosophy and background behind the work.",
};

const facts: Array<{ label: string; value: string }> = [
  { label: "Background", value: "Civil Engineering, Kwara State Polytechnic, 2026" },
  { label: "Membership", value: "NACES member" },
  { label: "Stack", value: "HTML, CSS, JavaScript, Next.js, JSON, Framer, Shopify" },
  { label: "Based", value: "Built in Nigeria, working worldwide" },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro label="About" index="01" title={aboutHeadline} size="hero" />
      <section>
        <div className="container-page grid gap-14 py-14 lg:grid-cols-12 lg:py-24">
          <aside className="lg:col-span-4">
            <Reveal>
              <div className="mb-8 overflow-hidden border border-line bg-ink/5">
                <img
                  src="/image/portrait.png"
                  alt={site.fullName}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <p className="label">{site.fullName}</p>
              <dl className="mt-6 border-t border-line">
                {facts.map((fact) => (
                  <div key={fact.label} className="border-b border-line py-4">
                    <dt className="label text-gold">{fact.label}</dt>
                    <dd className="mt-1.5 text-base">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </aside>
          <div className="lg:col-span-8">
            <div className="space-y-7 text-lg leading-relaxed text-ink/85 sm:text-xl">
              {bio.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-12 flex flex-wrap gap-3">
              <ButtonLink href="/work">View Selected Work</ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Get in touch
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
