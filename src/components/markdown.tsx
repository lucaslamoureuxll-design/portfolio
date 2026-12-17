import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { ExternalLinkIcon } from "@/components/icons";

/**
 * Rend du Markdown / MDX provenant du dossier /content.
 * Ajoutez ici des composants React pour les utiliser dans vos fichiers .mdx,
 * par exemple : <Callout>…</Callout>.
 */
const components = {
  Callout: ({ children }: { children: React.ReactNode }) => (
    <div className="rounded-xl border border-accent/30 bg-accent/5 p-4 text-foreground">{children}</div>
  ),
  /** Bouton vers un lien externe, intégré au texte : <ButtonLink href="https://…">Voir le site</ButtonLink> */
  ButtonLink: ({ href, children }: { href: string; children: React.ReactNode }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-press my-2 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background! no-underline! shadow-lg shadow-black/15 hover:opacity-90"
    >
      {children} <ExternalLinkIcon className="size-4" />
    </a>
  ),
};

export function Markdown({ source }: { source: string }) {
  return (
    <div className="prose-content">
      <MDXRemote
        source={source}
        components={components}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
      />
    </div>
  );
}
