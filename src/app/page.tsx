import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { PersonJsonLd } from "@/components/json-ld";
import { GlowPanel } from "@/components/glow-panel";
import { ProjectCarousel } from "@/components/project-carousel";
import { ResumeCard } from "@/components/resume-card";
import { TechBadge } from "@/components/tech-badge";
import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero";
import { Timeline } from "@/components/timeline";
import { getExperiences, getProjects, getSiteSettings } from "@/lib/content";

// Onglet du navigateur : « Portfolio - Lucas Lamoureux ».
// Titre complet : le modèle du layout ne s'applique pas à la page de même niveau.
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return { title: { absolute: site.seo.title }, alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } } };
}

export default async function HomePage() {
  const [site, projects, experiences] = await Promise.all([getSiteSettings(), getProjects(), getExperiences()]);
  // Projets mis en avant d'abord, puis les autres (dans l'ordre défini, sinon du plus récent au plus ancien).
  const [firstName, ...rest] = site.name.split(" ");
  const lastName = rest.join(" ") || site.name;
  const carouselProjects = [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)];

  return (
    <>
      <PersonJsonLd site={site} />
      {/* Hero : affiche avec la mascotte animée (pleine largeur, sous la barre de navigation) */}
      <div className="-mt-10 mx-[calc(50%-50vw)] w-screen sm:-mt-16">
        <MascotPortfolioHero
          height="calc(100svh - 4rem)"
          minHeight="520px"
          paper="var(--background)"
          ink="var(--foreground)"
          accent="#5fb57a"
          index="BUT"
          discipline="MMI · Développement web"
          tagline={site.name}
          collection={["Projets", "Sélection"]}
          reel={["Portfolio @ 2026", "Étudiant BUT MMI"]}
          year="2026"
          initials="MMI"
          badge={site.availabilityLabel || "Ouvert aux opportunités de stage"}
          line2={firstName}
          line3={lastName}
          word="Projet"
          verticalTag="Web"
          bracketed="S"
          headingLabel={`${site.name}, étudiant en BUT MMI développement web à l'IUT de Saint-Lô, portfolio`}
          seekingLabel="Stage*"
          seeking="Me contacter"
          notes={(site.availabilityPeriods ?? []).map((period, i) =>
            i === 0 ? period : `ou ${period.charAt(0).toLowerCase()}${period.slice(1)}`,
          )}
          href="/contact"
          notesTitle="Disponibilités stage"
          services={["Développement web", "UI / UX design", "SEO"]}
          characterLabel="Dire bonjour à la mascotte"
          greetings={[
            `Bonjour, je suis ${firstName}.`,
            "Je recherche un stage à partir du 26 avril 2027.",
            "Mes projets sont juste en dessous.",
            "Merci de votre visite !",
          ]}
        />
      </div>

      {/* Compétences */}
      {site.skills && site.skills.length > 0 && (
        <section aria-labelledby="competences-titre" className="pt-16 pb-20 sm:pt-20 sm:pb-28">
          <h2 id="competences-titre" data-reveal="left" className="reveal display mb-8 text-3xl sm:text-4xl">
            Compétences
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {site.skills.map((group, i) => (
              <GlowPanel key={group.category} className="reveal" style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}>
                <div className="glass-card h-full rounded-[24px] p-5">
                  <h3 className="text-sm font-extrabold tracking-wide text-accent uppercase">{group.category}</h3>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <li key={skill}>
                        <TechBadge>{skill}</TechBadge>
                      </li>
                    ))}
                  </ul>
                </div>
              </GlowPanel>
            ))}
          </div>
        </section>
      )}

      {/* Projets mis en avant */}
      <section aria-labelledby="projets-titre" className="pb-20 sm:pb-28">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 id="projets-titre" data-reveal="left" className="reveal display text-3xl sm:text-4xl">
            Projets
          </h2>
          <Link
            href="/projets"
            data-reveal="right"
            className="reveal glass glass-press inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-bold hover:bg-green hover:text-[#111]"
          >
            Voir tous les projets
          </Link>
        </div>
        <div className="reveal" data-reveal="zoom">
          <ProjectCarousel projects={carouselProjects} />
        </div>
      </section>

      {/* Aperçu du parcours */}
      {experiences.length > 0 && (
        <section aria-labelledby="parcours-titre">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="parcours-titre" data-reveal="left" className="reveal display text-3xl sm:text-4xl">
              Parcours
            </h2>
            <Link
              href="/parcours"
              data-reveal="right"
            className="reveal glass glass-press inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-bold hover:bg-green hover:text-[#111]"
            >
              Tout le parcours
            </Link>
          </div>
          <GlowPanel className="reveal">
            <div className="glass-card rounded-[28px] p-6 sm:p-8">
              <Timeline items={experiences.slice(0, 3)} />
            </div>
          </GlowPanel>
        </section>
      )}

      {/* CV */}
      {site.resume && (
        <section id="cv" aria-label="Mon CV" className="scroll-mt-28 pt-20 sm:pt-28">
          <div className="reveal">
            <ResumeCard site={site} />
          </div>
        </section>
      )}
    </>
  );
}
