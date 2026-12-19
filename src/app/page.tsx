import { Hero } from "@/components/home/hero";
import { FeaturedWork } from "@/components/home/featured-work";
import { ServicesTeaser } from "@/components/home/services-teaser";
import { ProcessSteps } from "@/components/home/process-steps";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <ServicesTeaser />
      <ProcessSteps />
    </>
  );
}
