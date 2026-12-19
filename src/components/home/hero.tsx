import { hero, site } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page pb-16 pt-12 lg:pb-24 lg:pt-20">
        <Reveal>
          <StatusBadge>{hero.badge}</StatusBadge>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="display-hero mt-9 max-w-5xl">{hero.headline}</h1>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={0.16} className="lg:col-span-6">
            <p className="max-w-xl text-lg leading-relaxed text-ink/75 sm:text-xl">
              {hero.subheadline}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={hero.primaryHref}>{hero.primaryLabel}</ButtonLink>
              <ButtonLink href={hero.secondaryHref} variant="outline" external>
                {hero.secondaryLabel}
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.24} className="lg:col-span-5 lg:col-start-8">
            <ul className="border-t border-line">
              {site.positioning.map((role, index) => (
                <li
                  key={role}
                  className="flex items-baseline justify-between border-b border-line py-3.5"
                >
                  <span className="font-display text-xl sm:text-2xl">{role}</span>
                  <span className="font-mono text-[11px] tracking-label text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
