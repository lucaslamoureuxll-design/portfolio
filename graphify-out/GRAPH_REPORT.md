# Graph Report - portfolio  (2026-12-21)

## Corpus Check
- 65 files · ~21,275 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 401 nodes · 736 edges · 26 communities (18 shown, 8 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `676014f8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- layout.tsx
- collections
- content.ts
- layout.tsx
- app/page.tsx
- icons.tsx
- scroll-stacking-cards.tsx
- mascot-portfolio-hero.tsx
- compilerOptions
- config.yml
- components.json
- Portfolio — Next.js · TypeScript · Tailwind CSS · Decap CMS
- auth/route.ts
- boutique-ecommerce-shopify.mdx
- site-boucherie.mdx
- affiches-prevention-routiere.mdx
- couloir-beach-way.mdx
- AGENTS.md
- callback/route.ts
- refonte-verson.mdx

## God Nodes (most connected - your core abstractions)
1. `next` - 25 edges
2. `getProjects()` - 19 edges
3. `react` - 19 edges
4. `compilerOptions` - 16 edges
5. `collections` - 15 edges
6. `fields` - 15 edges
7. `getSiteSettings()` - 15 edges
8. `MascotPortfolioHero()` - 12 edges
9. `HomePage()` - 11 edges
10. `ProjectPage()` - 11 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `getSiteSettings()`  [EXTRACTED]
  src/app/layout.tsx → src/lib/content.ts
- `RootLayout()` --calls--> `CommandPalette()`  [EXTRACTED]
  src/app/layout.tsx → src/components/command-palette.tsx
- `RootLayout()` --calls--> `Header()`  [EXTRACTED]
  src/app/layout.tsx → src/components/header.tsx
- `RootLayout()` --calls--> `getProjects()`  [EXTRACTED]
  src/app/layout.tsx → src/lib/content.ts
- `RootLayout()` --calls--> `getSiteSettings()`  [EXTRACTED]
  src/app/layout.tsx → src/lib/content.ts

## Import Cycles
- None detected.

## Communities (26 total, 8 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (50): eslintConfig, dependencies, clsx@^2.1.1, gray-matter@^4.0.3, lucide-react@^1.93.0, motion@^15.0.3, next@^16.4.6, next-mdx-remote@^6.0.0 (+42 more)

### Community 1 - "layout.tsx"
Cohesion: 0.14
Nodes (17): next-themes@^0.4.6, next-themes, Command, CommandPalette(), onKeyDown(), show(), normalize(), OPEN_PALETTE_EVENT (+9 more)

### Community 2 - "collections"
Cohesion: 0.08
Nodes (35): collections, create, extension, fields, files, folder, format, identifier_field (+27 more)

### Community 3 - "content.ts"
Cohesion: 0.07
Nodes (38): nextConfig, next, alt, contentType, Image(), size, isPortrait(), metadata (+30 more)

### Community 4 - "layout.tsx"
Cohesion: 0.14
Nodes (16): archivoBlack, geistMono, geistSans, generateMetadata(), RootLayout(), viewport, robots(), sitemap() (+8 more)

### Community 5 - "app/page.tsx"
Cohesion: 0.17
Nodes (19): react, ContactPage(), metadata, generateMetadata(), HomePage(), ExperiencePage(), metadata, Availability() (+11 more)

### Community 6 - "icons.tsx"
Cohesion: 0.13
Nodes (20): CopyEmailButton(), ArrowLeftIcon(), ArrowRightIcon(), CheckIcon(), CloseIcon(), CopyIcon(), DownloadIcon(), ExpandIcon() (+12 more)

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
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `content.ts` to `package.json`, `layout.tsx`, `layout.tsx`, `app/page.tsx`, `icons.tsx`, `scroll-stacking-cards.tsx`, `mascot-portfolio-hero.tsx`, `auth/route.ts`, `callback/route.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05279034690799397 - nodes in this community are weakly interconnected._
- **Why does `react` connect `app/page.tsx` to `package.json`, `layout.tsx`, `content.ts`, `layout.tsx`, `icons.tsx`, `scroll-stacking-cards.tsx`, `mascot-portfolio-hero.tsx`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1383399209486166 - nodes in this community are weakly interconnected._
- **Why does `MascotPortfolioHero()` connect `mascot-portfolio-hero.tsx` to `app/page.tsx`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **Should `collections` be split into smaller, more focused modules?**
  _Cohesion score 0.0773109243697479 - nodes in this community are weakly interconnected._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07138047138047138 - nodes in this community are weakly interconnected._