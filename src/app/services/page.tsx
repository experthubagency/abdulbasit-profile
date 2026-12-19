import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { ProcessSteps } from "@/components/home/process-steps";
import { ServicesAccordion } from "@/components/services/services-accordion";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web design, e-commerce optimization, brand design, digital marketing, and executive CV and LinkedIn strategy.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro label="Services" index="01" title="Capabilities and engagements.">
        <p>Four pillars of work. Open any one to see what it covers.</p>
      </PageIntro>
      <section>
        <div className="container-page py-14 lg:py-20">
          <ServicesAccordion />
        </div>
      </section>
      <ProcessSteps />
    </>
  );
}
