import { services } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionLabel } from "@/components/ui/section-label";

export function ServicesTeaser() {
  return (
    <section className="border-t border-line bg-sand/60">
      <div className="container-page py-20 lg:py-28">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel index="02">Services</SectionLabel>
            <h2 className="display-lg mt-6 max-w-3xl">Four pillars, one standard of craft.</h2>
          </div>
          <ButtonLink href="/services" variant="outline">
            Explore services
          </ButtonLink>
        </Reveal>
        <ul className="mt-14 grid border-l border-t border-line sm:grid-cols-2">
          {services.map((service, index) => (
            <li key={service.id} className="border-b border-r border-line bg-cream p-7 lg:p-10">
              <Reveal delay={index * 0.08}>
                <p className="font-mono text-xs tracking-label text-gold">{service.number}</p>
                <h3 className="mt-8 font-display text-2xl leading-tight sm:text-3xl">
                  {service.title}
                </h3>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
