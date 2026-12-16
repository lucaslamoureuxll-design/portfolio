import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Availability } from "@/components/availability";
import { ArrowRightIcon } from "@/components/icons";
import { PersonJsonLd } from "@/components/json-ld";
import { GlowPanel } from "@/components/glow-panel";
import { ProjectCarousel } from "@/components/project-carousel";
import { ResumeCard } from "@/components/resume-card";
import { SocialLinks } from "@/components/social-links";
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
          height="calc(100svh - 4.75rem)"
          minHeight="520px"
          paper="#ece7da"
          ink="#111111"
          accent="#5fb57a"
          index="BUT"
          discipline="MMI · Développement web"
          tagline={site.name}
          collection={["Projets", "Sélection"]}
          reel={["Portfolio @ 2026", "Étudiant BUT MMI"]}
          year="2026"
          initials="MMI"
          badge="Dispo stage"
          line2={firstName}
          line3={lastName}
          word="Projet"
          verticalTag="Web"
          bracketed="S"
          headingLabel={`${site.name} — ${site.role}, portfolio`}
          seekingLabel="Stage*"
          seeking="Avril 2027"
          href="/contact"
          services={["Développement web", "UI / UX design", "E-commerce", "SEO"]}
          characterLabel="Dire bonjour à la mascotte"
          greetings={[
            `Salut ! Moi c'est ${firstName}.`,
            "Je cherche un stage pour avril 2027 !",
            "Va jeter un œil à mes projets 👀",
            "Ok, tu peux arrêter de me cliquer dessus :)",
          ]}
        />
      </div>

      {/* À propos */}
      <section className="flex flex-col-reverse gap-10 pt-20 pb-20 sm:pt-28 sm:pb-28 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <Availability site={site} className="mb-6" />
          <h2 className="display text-4xl text-balance sm:text-5xl">
            {site.name}
            <span className="mt-2 block text-2xl text-accent sm:text-3xl">{site.role}</span>
          </h2>
          <p className="mt-6 text-xl font-semibold text-pretty">{site.tagline}</p>
          <p className="mt-4 text-lg text-muted text-pretty">{site.intro}</p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-3">
              <Link
                href="/projets"
                className="glass-press inline-flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-green px-5 py-2.5 font-bold text-[#111] shadow-[3px_3px_0_var(--ink-border)] hover:shadow-none"
              >
                Voir mes projets <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/contact"
                className="glass glass-press inline-flex items-center rounded-full px-5 py-2.5 font-bold hover:bg-foreground hover:text-background"
              >
                Me contacter
              </Link>
            </div>
            <SocialLinks site={site} showEmail className="sm:ml-2" />
          </div>
        </div>

        {site.avatar && (
          <div className="shrink-0 self-start md:self-center">
            <div className="relative size-40 overflow-hidden rounded-full border-[1.5px] border-ink shadow-[5px_5px_0_var(--green)] sm:size-52 lg:size-60">
              <Image
                src={site.avatar}
                alt={`Photo de ${site.name}`}
                fill
                sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 160px"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </section>

      {/* Compétences */}
      {site.skills && site.skills.length > 0 && (
        <section aria-labelledby="competences-titre" className="pb-20 sm:pb-28">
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
