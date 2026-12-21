import type { Metadata } from "next";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";
import { ContactForm } from "@/components/contact-form";
import { Availability } from "@/components/availability";
import { CopyEmailButton } from "@/components/copy-email-button";
import { GlowPanel } from "@/components/glow-panel";
import { PageHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Contacter Lucas Lamoureux, étudiant en BUT MMI : stage, projet ou simple question.",
  path: "/contact",
  siteName: "Portfolio de Lucas Lamoureux",
  image: "/opengraph-image",
});

export default async function ContactPage() {
  const site = await getSiteSettings();

  const url = getSiteUrl();
  return (
    <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "ContactPage",
              "@id": `${url}/contact#page`,
              url: `${url}/contact`,
              name: "Contacter Lucas Lamoureux",
              description: "Formulaire et coordonnées pour contacter Lucas Lamoureux, étudiant en BUT MMI à la recherche d'un stage en développement web.",
              inLanguage: "fr-FR",
              isPartOf: { "@id": `${url}/#website` },
              mainEntity: { "@id": `${url}/#person` },
            },
            breadcrumb("Contact", "/contact"),
          ],
        }}
      />
      <div>
        <PageHeading eyebrow="Contact" title="Travaillons ensemble">
          Une question, une opportunité ou simplement envie d&apos;échanger ? Je réponds généralement sous 48 h.
        </PageHeading>
        <Availability site={site} className="mb-8 -mt-4" />
        <p className="text-sm text-muted">Mon adresse e-mail :</p>
        <div className="mt-3">
          <CopyEmailButton email={site.email} />
        </div>
        <p className="mt-8 text-sm text-muted">Retrouvez-moi aussi sur :</p>
        <SocialLinks site={site} className="mt-3" />
      </div>
      <GlowPanel className="self-start">
        <div className="glass-card rounded-[28px] p-6 sm:p-8">
          <ContactForm email={site.email} accessKey={site.web3formsKey} />
        </div>
      </GlowPanel>
    </div>
  );
}
