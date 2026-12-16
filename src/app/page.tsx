import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { PersonJsonLd } from "@/components/json-ld";
import { GlowPanel } from "@/components/glow-panel";
import { ProjectCarousel } from "@/components/project-carousel";
import { ResumeCard } from "@/components/resume-card";
import { TechBadge } from "@/components/tech-badge";
import MascotPortfolioHero from "@/components/ui/mascot-portfolio-hero";
import { Timeline } from "@/components/timeline";
import { getExperiences, getProjects, getSiteSettings } from "@/lib/content";

// Onglet du navigateur : « Accueil · Lucas Lamoureux ».
// Titre complet : le modèle « %s · Nom » du layout ne s'applique pas à la page de même niveau.
export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return { title: { absolute: `Accueil · ${site.name}` } };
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
          shirt="var(--mascot-shirt)"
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
          headingLabel={`${site.name} — ${site.role}, portfolio`}
          seekingLabel="Stage*"
          seeking="BUT MMI · 2ᵉ année"
          notes={(site.availabilityPeriods ?? []).map((period, i) =>
            i === 0 ? period : `ou ${period.charAt(0).toLowerCase()}${period.slice(1)}`,
          )}
          href="/parcours"
          notesTitle="Disponibilités"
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
          <h2 id="competences-titre" className="display mb-8 text-3xl sm:text-4xl">
            Compétences
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {site.skills.map((group) => (
              <GlowPanel key={group.category} className="reveal">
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
          <h2 id="projets-titre" className="display text-3xl sm:text-4xl">
            Projets
          </h2>
          <Link
            href="/projets"
            className="glass glass-press inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-bold hover:bg-green hover:text-[#111]"
          >
            Voir tous les projets <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <ProjectCarousel projects={carouselProjects} />
      </section>

      {/* Aperçu du parcours */}
      {experiences.length > 0 && (
        <section aria-labelledby="parcours-titre">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 id="parcours-titre" className="display text-3xl sm:text-4xl">
              Parcours
            </h2>
            <Link
              href="/parcours"
              className="glass glass-press inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-bold hover:bg-green hover:text-[#111]"
            >
              Tout le parcours <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <GlowPanel>
            <div className="glass-card rounded-[28px] p-6 sm:p-8">
              <Timeline items={experiences.slice(0, 3)} />
            </div>
          </GlowPanel>
        </section>
      )}

      {/* CV */}
      {site.resume && (
        <section id="cv" aria-label="Mon CV" className="scroll-mt-28 pt-20 sm:pt-28">
          <ResumeCard site={site} />
        </section>
      )}
    </>
  );
}
