import type { Metadata } from "next";

/** Préfixe des titres d'onglet : « Portfolio - … ». */
export const TITLE_PREFIX = "Portfolio - ";

/**
 * Métadonnées d'une page : titre d'onglet, description, adresse canonique,
 * et aperçu de partage (Open Graph / X) propres à la page.
 * Open Graph est fusionné « à plat » par Next.js : on répète donc ici
 * les champs communs pour qu'une page ne perde pas le nom du site ou la langue.
 */
export function pageMetadata({
  title,
  description,
  path,
  siteName,
  image,
}: {
  title: string;
  description: string;
  path: string;
  siteName: string;
  /** Image de partage ; sans elle, la page garde l'image générée de son propre dossier. */
  image?: string;
}): Metadata {
  const full = TITLE_PREFIX + title;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "fr_FR", siteName, url: path, title: full, description, ...(image && { images: [image] }) },
    twitter: { card: "summary_large_image", title: full, description, ...(image && { images: [image] }) },
  };
}
