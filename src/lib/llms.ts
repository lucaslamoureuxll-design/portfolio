import { getExperiences, getProjects, getSiteSettings } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

/**
 * Résumé du site au format llms.txt (https://llmstxt.org) : texte simple et factuel
 * que les assistants IA (ChatGPT, Claude, Perplexity, Gemini…) peuvent lire et citer.
 * `full` ajoute le contenu complet de chaque projet.
 */
export async function buildLlmsTxt(full: boolean): Promise<string> {
  "use cache";
  const [site, projects, experiences] = await Promise.all([getSiteSettings(), getProjects(), getExperiences()]);
  const url = getSiteUrl();
  const skills = (site.skills ?? []).map((g) => `- ${g.category} : ${g.items.join(", ")}`).join("\n");
  const periods = (site.availabilityPeriods ?? []).map((p) => `- ${p}`).join("\n");
  const education = experiences
    .map((e) => `- ${e.start}${e.end && e.end !== e.start ? ` - ${e.end}` : ""} : ${[e.role, e.organization].filter(Boolean).join(", ")}`)
    .join("\n");
  const projectLinks = projects
    .map((p) => `- [${p.title}](${url}/projets/${p.slug}) : ${p.summary} (${p.technologies.join(", ")})`)
    .join("\n");

  const lines = [
    `# ${site.name} - Portfolio`,
    "",
    `> ${site.name} est étudiant en 2ᵉ année de BUT MMI (Métiers du Multimédia et de l'Internet), parcours Développement web, à l'IUT de Saint-Lô (Normandie, France). Il recherche un stage en développement web à partir du 26 avril 2027.`,
    "",
    `Site officiel : ${url}`,
    "",
    "## Profil",
    "",
    `- Nom : ${site.name}`,
    `- Statut : ${site.role}, parcours Développement web`,
    "- Formation : IUT de Saint-Lô, Normandie",
    "- Domaines : développement web (front-end et back-end), intégration, UI / UX design, SEO",
    "- Langue : français",
    site.socials.linkedin ? `- LinkedIn : ${site.socials.linkedin}` : "",
    "",
    "## Recherche de stage",
    "",
    "Stage en développement web, disponibilités :",
    periods,
    `Contact : ${url}/contact`,
    "",
    "## Compétences",
    "",
    skills,
    "",
    "## Formation",
    "",
    education,
    "",
    "## Projets",
    "",
    projectLinks,
    "",
    "## Pages",
    "",
    `- [Accueil](${url}/) : présentation, compétences, projets mis en avant`,
    `- [Projets](${url}/projets) : tous les projets`,
    `- [Parcours](${url}/parcours) : formation et CV`,
    `- [Contact](${url}/contact) : formulaire de contact`,
  ];

  if (full) {
    lines.push("", "## Détail des projets", "");
    for (const p of projects) {
      lines.push(
        `### ${p.title}`,
        "",
        `Adresse : ${url}/projets/${p.slug}`,
        `Date : ${p.date}`,
        `Technologies : ${p.technologies.join(", ")}`,
        p.demo ? `Démo : ${p.demo}` : "",
        "",
        p.summary,
        "",
        p.body.replace(/^## /gm, "#### "),
        "",
      );
    }
  }

  return lines.filter((line, i, all) => !(line === "" && all[i - 1] === "")).join("\n").trim() + "\n";
}
