import type { Metadata } from "next";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";
import { GlowPanel } from "@/components/glow-panel";
import { ResumeCard } from "@/components/resume-card";
import { PageHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";
import { getExperiences, getSiteSettings } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Parcours",
  description: "Parcours et formation de Lucas Lamoureux : BUT MMI, baccalauréat technologique, brevet.",
  path: "/parcours",
  siteName: "Portfolio de Lucas Lamoureux",
  image: "/opengraph-image",
});

export default async function ExperiencePage() {
  const [site, experiences] = await Promise.all([getSiteSettings(), getExperiences()]);

  const url = getSiteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${url}/parcours#page`,
              url: `${url}/parcours`,
              name: "Parcours de Lucas Lamoureux",
              description: "Formation et parcours de Lucas Lamoureux : BUT MMI à l'IUT de Saint-Lô, baccalauréat technologique STI2D, brevet.",
              inLanguage: "fr-FR",
              isPartOf: { "@id": `${url}/#website` },
              mainEntity: { "@id": `${url}/#person` },
              hasPart: {
                "@type": "ItemList",
                itemListElement: experiences.map((e, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: [e.role, e.organization].filter(Boolean).join(" · "),
                  description: `${e.start}${e.end && e.end !== e.start ? ` - ${e.end}` : ""}`,
                })),
              },
            },
            breadcrumb("Parcours", "/parcours"),
          ],
        }}
      />
      <PageHeading eyebrow="Parcours" title="Expériences & formation">
        Les étapes clés de mon parcours.
      </PageHeading>
      <GlowPanel className="max-w-3xl">
        <div className="glass-card rounded-[28px] p-6 sm:p-8">
          <Timeline items={experiences} />
        </div>
      </GlowPanel>
      {site.resume && (
        <section id="cv" aria-label="Mon CV" className="mt-10 max-w-3xl scroll-mt-28">
          <ResumeCard site={site} />
        </section>
      )}
    </>
  );
}
