import type { Metadata } from "next";
import { JsonLd, breadcrumb } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site-url";
import { PageHeading } from "@/components/section-heading";
import { ProjectDeck, type DeckProject } from "@/components/ui/scroll-stacking-cards";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = pageMetadata({
  title: "Projets",
  description: "Sélection de projets personnels et professionnels de Lucas Lamoureux, étudiant en BUT MMI.",
  path: "/projets",
  siteName: "Portfolio de Lucas Lamoureux",
  image: "/opengraph-image",
});

/** Une image plus haute que large (affiche) est montrée en entier plutôt que recadrée (projets sans couverture). */
function isPortrait(ratio: string) {
  const [w, h] = ratio.split("/").map(Number);
  return Boolean(w && h && h > w);
}

export default async function ProjectsPage() {
  const projects = await getProjects();

  const deck: DeckProject[] = projects.map((p) => ({
    name: p.title.split(" : ")[0],
    summary: p.summary,
    url: `/projets/${p.slug}`,
    display: p.technologies.slice(0, 3).join(" · "),
    image: p.cover ?? p.gallery[0]?.src,
    // Les couvertures sont toutes au format 3:2 de la carte ; sans couverture, une affiche reste entière.
    fit: !p.cover && isPortrait(p.galleryRatio) ? "contain" : "cover",
  }));

  const url = getSiteUrl();
  return (
    <>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${url}/projets#page`,
              url: `${url}/projets`,
              name: "Projets de Lucas Lamoureux",
              description: "Sélection de projets web et design réalisés par Lucas Lamoureux, étudiant en BUT MMI.",
              inLanguage: "fr-FR",
              isPartOf: { "@id": `${url}/#website` },
              about: { "@id": `${url}/#person` },
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: projects.length,
                itemListElement: projects.map((p, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  url: `${url}/projets/${p.slug}`,
                  name: p.title,
                })),
              },
            },
            breadcrumb("Projets", "/projets"),
          ],
        }}
      />
      <PageHeading eyebrow={`${projects.length} projets`} title="Ce que j'ai construit">
        Faites défiler pour feuilleter mes projets, puis cliquez sur une carte pour découvrir le projet en détail.
      </PageHeading>
      {/* Pleine largeur, au-delà du conteneur central. */}
      <div className="mx-[calc(50%-50vw)] -mt-14 w-screen sm:-mt-16">
        <ProjectDeck projects={deck} />
      </div>
    </>
  );
}
