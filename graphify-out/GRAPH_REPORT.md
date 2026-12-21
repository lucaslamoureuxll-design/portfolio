# Graph Report - portfolio  (2026-12-21)

## Corpus Check
- 68 files · ~22,300 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 410 nodes · 783 edges · 25 communities (19 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `44dada88`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- [slug]/page.tsx
- collections
- content.ts
- layout.tsx
- contact/page.tsx
- icons.tsx
- scroll-stacking-cards.tsx
- mascot-portfolio-hero.tsx
- compilerOptions
- config.yml
- components.json
- Portfolio — Next.js · TypeScript · Tailwind CSS · Decap CMS
- next
- boutique-ecommerce-shopify.mdx
- site-boucherie.mdx
- affiches-prevention-routiere.mdx
- couloir-beach-way.mdx
- AGENTS.md
- refonte-verson.mdx

## God Nodes (most connected - your core abstractions)
1. `next` - 25 edges
2. `getProjects()` - 21 edges
3. `getSiteUrl()` - 19 edges
4. `react` - 19 edges
5. `getSiteSettings()` - 17 edges
6. `compilerOptions` - 16 edges
7. `collections` - 15 edges
8. `fields` - 15 edges
9. `MascotPortfolioHero()` - 12 edges
10. `ContactPage()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `generateStaticParams()` --calls--> `getProjects()`  [EXTRACTED]
  src/app/projets/[slug]/page.tsx → src/lib/content.ts
- `ContactPage()` --calls--> `CopyEmailButton()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/copy-email-button.tsx
- `ContactPage()` --calls--> `SocialLinks()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/social-links.tsx
- `ContactPage()` --calls--> `getSiteSettings()`  [EXTRACTED]
  src/app/contact/page.tsx → src/lib/content.ts
- `generateMetadata()` --calls--> `getSiteUrl()`  [EXTRACTED]
  src/app/layout.tsx → src/lib/site-url.ts

## Import Cycles
- None detected.

## Communities (25 total, 6 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (51): eslintConfig, dependencies, clsx@^2.1.1, gray-matter@^4.0.3, lucide-react@^1.93.0, motion@^15.0.3, next@^16.4.6, next-mdx-remote@^6.0.0 (+43 more)

### Community 1 - "[slug]/page.tsx"
Cohesion: 0.14
Nodes (24): react, HomePage(), generateStaticParams(), ProjectPage(), ArrowLeftIcon(), ArrowRightIcon(), ExpandIcon(), ExternalLinkIcon() (+16 more)

### Community 2 - "collections"
Cohesion: 0.08
Nodes (35): collections, create, extension, fields, files, folder, format, identifier_field (+27 more)

### Community 3 - "content.ts"
Cohesion: 0.11
Nodes (25): GET(), GET(), alt, contentType, Image(), size, alt, contentType (+17 more)

### Community 4 - "layout.tsx"
Cohesion: 0.13
Nodes (16): archivoBlack, geistMono, geistSans, generateMetadata(), RootLayout(), viewport, generateMetadata(), CommandPalette() (+8 more)

### Community 5 - "contact/page.tsx"
Cohesion: 0.16
Nodes (20): ContactPage(), metadata, ExperiencePage(), metadata, isPortrait(), metadata, ProjectsPage(), AI_AND_SEARCH_BOTS (+12 more)

### Community 6 - "icons.tsx"
Cohesion: 0.10
Nodes (28): next-themes, Command, OPEN_PALETTE_EVENT, PaletteProject, CopyEmailButton(), Footer(), Header(), NAV (+20 more)

### Community 7 - "scroll-stacking-cards.tsx"
Cohesion: 0.14
Nodes (21): arrived(), Card(), above(), clamp01(), DeckProject, easeOut(), isExternal(), ProjectDeck() (+13 more)

### Community 8 - "mascot-portfolio-hero.tsx"
Cohesion: 0.12
Nodes (12): aim(), approach(), blink(), DEFAULT_GREETINGS, DEFAULT_SERVICES, Layers, MascotPortfolioHero(), MascotPortfolioHeroProps (+4 more)

### Community 9 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 10 - "config.yml"
Cohesion: 0.11
Nodes (17): backend, branch, commit_messages, name, repo, create, delete, deleteMedia (+9 more)

### Community 11 - "components.json"
Cohesion: 0.12
Nodes (16): aliases, components, hooks, lib, ui, utils, rsc, $schema (+8 more)

### Community 12 - "Portfolio — Next.js · TypeScript · Tailwind CSS · Decap CMS"
Cohesion: 0.13
Nodes (14): 1. Lancer le projet en local, 2. Structure du projet, 3. Modifier le contenu, 4. Configurer le formulaire de contact, 5. Déployer gratuitement sur Vercel (pas à pas), 6. Activer le CMS en ligne (Decap + GitHub), 7. Référencement Google (SEO), Alternative : Netlify (+6 more)

### Community 13 - "next"
Cohesion: 0.15
Nodes (5): nextConfig, next, GET(), renderResult(), metadata

### Community 14 - "boutique-ecommerce-shopify.mdx"
Cohesion: 0.40
Nodes (4): 📌 Aujourd'hui, 🛠️ Ce que j'ai réalisé, 🛒 Le projet, ⌨️ Technologies

### Community 15 - "site-boucherie.mdx"
Cohesion: 0.40
Nodes (4): 💻 Le projet, 🧭 Les pages du site, 🎓 Ma première expérience complète en développement web, ⌨️ Outils et technologies

### Community 16 - "affiches-prevention-routiere.mdx"
Cohesion: 0.50
Nodes (3): 🎨 « 1 seconde peut tout changer », 🖌️ Le projet, 🎓 Ma première expérience sur Photoshop

### Community 17 - "couloir-beach-way.mdx"
Cohesion: 0.50
Nodes (3): ☀️ Ce que j'en retiens, 🌊 Du couloir banal à la plage tropicale, 🌴 Et si un couloir d'école pouvait donner envie de partir à la plage ?

### Community 25 - "refonte-verson.mdx"
Cohesion: 0.40
Nodes (4): 🤝 Ce que nous avons réalisé en équipe, 🏛️ Le projet, 🌐 Le site fictif, 🙋 Ma contribution

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `[slug]/page.tsx`, `content.ts`, `layout.tsx`, `contact/page.tsx`, `icons.tsx`, `scroll-stacking-cards.tsx`, `mascot-portfolio-hero.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05152394775036284 - nodes in this community are weakly interconnected._
- **Why does `react` connect `[slug]/page.tsx` to `package.json`, `layout.tsx`, `contact/page.tsx`, `icons.tsx`, `scroll-stacking-cards.tsx`, `mascot-portfolio-hero.tsx`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1365079365079365 - nodes in this community are weakly interconnected._
- **Why does `getProjects()` connect `content.ts` to `[slug]/page.tsx`, `layout.tsx`, `contact/page.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `collections` be split into smaller, more focused modules?**
  _Cohesion score 0.0773109243697479 - nodes in this community are weakly interconnected._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10588235294117647 - nodes in this community are weakly interconnected._