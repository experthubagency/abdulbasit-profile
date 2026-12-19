import type { Metadata } from "next";
import { careerPage, whatsappUrl } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Executive CV and LinkedIn Strategy",
  description:
    "Board-ready executive CVs and LinkedIn positioning for senior leaders who need their track record to read with clarity and authority.",
};

export default function ExecutiveCvPage() {
  return (
    <>
      <PageIntro label="Career" index="01" title={careerPage.headline}>
        <p>{careerPage.intro}</p>
        <div className="mt-8">
          <ButtonLink href={whatsappUrl} external>
            Start a Conversation
          </ButtonLink>
        </div>
      </PageIntro>

      <section>
        <div className="container-page py-14 lg:py-20">
          <ul className="grid border-l border-t border-line md:grid-cols-3">
            {careerPage.coverage.map((item, index) => (
              <li key={item.title} className="border-b border-r border-line p-7 lg:p-10">
                <Reveal delay={index * 0.08}>
                  <p className="font-mono text-xs tracking-label text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-10 font-display text-3xl leading-tight">{item.title}</h2>
                  <p className="mt-5 text-base leading-relaxed text-ink/75">{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-sand/60">
        <div className="container-page py-16 lg:py-24">
          <Reveal>
            <p className="display-md max-w-4xl">{careerPage.proof}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
