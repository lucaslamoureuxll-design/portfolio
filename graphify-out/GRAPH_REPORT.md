# Graph Report - portfolio  (2026-12-16)

## Corpus Check
- 63 files · ~20,126 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 394 nodes · 720 edges · 24 communities (18 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 10 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7d5e9311`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- layout.tsx
- collections
- content.ts
- next
- app/page.tsx
- icons.tsx
- scroll-stacking-cards.tsx
- mascot-portfolio-hero.tsx
- compilerOptions
- config.yml
- components.json
- Portfolio — Next.js · TypeScript · Tailwind CSS · Decap CMS
- spotlight-card.tsx
- boutique-ecommerce-electronique.mdx
- site-boucherie.mdx
- affiches-prevention-routiere.mdx
- couloir-beach-way.mdx
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `next` - 25 edges
2. `getProjects()` - 19 edges
3. `react` - 16 edges
4. `compilerOptions` - 16 edges
5. `collections` - 15 edges
6. `fields` - 15 edges
7. `getSiteSettings()` - 15 edges
8. `HomePage()` - 12 edges
9. `ProjectPage()` - 12 edges
10. `MascotPortfolioHero()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `ContactPage()` --calls--> `GlowPanel()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/glow-panel.tsx
- `ContactPage()` --calls--> `PageHeading()`  [EXTRACTED]
  src/app/contact/page.tsx → src/components/section-heading.tsx
- `ContactPage()` --calls--> `getSiteSettings()`  [EXTRACTED]
  src/app/contact/page.tsx → src/lib/content.ts
- `generateMetadata()` --calls--> `getSiteSettings()`  [EXTRACTED]
  src/app/layout.tsx → src/lib/content.ts
- `RootLayout()` --calls--> `Footer()`  [EXTRACTED]
  src/app/layout.tsx → src/components/footer.tsx

## Import Cycles
- None detected.

## Communities (24 total, 6 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (50): eslintConfig, dependencies, clsx@^2.1.1, gray-matter@^4.0.3, lucide-react@^1.93.0, motion@^15.0.3, next@^16.4.6, next-mdx-remote@^6.0.0 (+42 more)

### Community 1 - "layout.tsx"
Cohesion: 0.09
Nodes (25): next-themes@^0.4.6, next-themes, react, archivoBlack, geistMono, geistSans, RootLayout(), Command (+17 more)

### Community 2 - "collections"
Cohesion: 0.08
Nodes (35): collections, create, extension, fields, files, folder, format, identifier_field (+27 more)

### Community 3 - "content.ts"
Cohesion: 0.10
Nodes (27): alt, contentType, Image(), size, generateMetadata(), alt, contentType, generateStaticParams() (+19 more)

### Community 4 - "next"
Cohesion: 0.09
Nodes (15): nextConfig, next, GET(), renderResult(), contentType, size, contentType, size (+7 more)

### Community 5 - "app/page.tsx"
Cohesion: 0.19
Nodes (18): HomePage(), ProjectPage(), ArrowLeftIcon(), ArrowRightIcon(), CloseIcon(), ExpandIcon(), ExternalLinkIcon(), components (+10 more)

### Community 6 - "icons.tsx"
Cohesion: 0.15
Nodes (19): ContactPage(), metadata, Availability(), ContactForm(), CopyEmailButton(), Footer(), CheckIcon(), CopyIcon() (+11 more)

### Community 7 - "scroll-stacking-cards.tsx"
Cohesion: 0.17
Nodes (18): ExperiencePage(), metadata, isPortrait(), metadata, ProjectsPage(), GlowPanel(), PageHeading(), arrived() (+10 more)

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

### Community 13 - "spotlight-card.tsx"
Cohesion: 0.27
Nodes (10): GlowCard(), GlowCardProps, glowColorMap, onPointerMove(), paint(), pointer, schedule(), sizeMap (+2 more)

### Community 14 - "boutique-ecommerce-electronique.mdx"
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

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `package.json`, `layout.tsx`, `content.ts`, `app/page.tsx`, `icons.tsx`, `scroll-stacking-cards.tsx`, `mascot-portfolio-hero.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05279034690799397 - nodes in this community are weakly interconnected._
- **Why does `react` connect `layout.tsx` to `package.json`, `app/page.tsx`, `icons.tsx`, `scroll-stacking-cards.tsx`, `mascot-portfolio-hero.tsx`, `spotlight-card.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09309309309309309 - nodes in this community are weakly interconnected._
- **Why does `MascotPortfolioHero()` connect `mascot-portfolio-hero.tsx` to `app/page.tsx`?**
  _High betweenness centrality (0.020) - this node is a cross-community bridge._
- **Should `collections` be split into smaller, more focused modules?**
  _Cohesion score 0.0773109243697479 - nodes in this community are weakly interconnected._
- **Should `content.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10416666666666667 - nodes in this community are weakly interconnected._