import type { Metadata } from "next";
import { contact } from "@/data/portfolio";
import { ButtonLink } from "@/components/ui/button";
import { PageIntro } from "@/components/ui/page-intro";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/shared/social-links";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project conversation on WhatsApp, or connect on LinkedIn, X, and Instagram.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro label="Contact" index="01" title={contact.headline}>
        <p>{contact.subtext}</p>
        <div className="mt-8">
          <ButtonLink href={contact.buttonHref} external>
            {contact.buttonLabel}
          </ButtonLink>
        </div>
      </PageIntro>
      <section>
        <div className="container-page py-14 lg:py-20">
          <Reveal>
            <SocialLinks />
          </Reveal>
        </div>
      </section>
    </>
  );
}
