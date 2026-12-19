import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { WorkGrid } from "@/components/work/work-grid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected e-commerce concepts, web apps, SaaS prototypes, and client storefronts by Abdulbasit.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro label="Work" index="01" title="Selected work.">
        <p>
          Interactive concept storefronts, working web apps, and live client brands. Open any
          project for the details.
        </p>
      </PageIntro>
      <section>
        <div className="container-page py-14 lg:py-20">
          <WorkGrid />
        </div>
      </section>
    </>
  );
}
