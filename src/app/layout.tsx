import type { Metadata, Viewport } from "next";
import { Archivo_Black, Geist, Geist_Mono } from "next/font/google";
import { CommandPalette } from "@/components/command-palette";
import { Footer } from "@/components/footer";
import { GlassPointer } from "@/components/glass-pointer";
import { Header } from "@/components/header";
import { RevealObserver } from "@/components/reveal-observer";
import { ThemeProvider } from "@/components/theme-provider";
import { getProjects, getSiteSettings } from "@/lib/content";
import { TITLE_PREFIX } from "@/lib/seo";
import { getSiteUrl, isProduction } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  weight: "400",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#121412" },
    { media: "(prefers-color-scheme: light)", color: "#121412" },
  ],
  colorScheme: "dark light",
};

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteSettings();
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: site.seo.title, template: `${TITLE_PREFIX}%s` },
    description: site.seo.description,
    keywords: site.seo.keywords,
    applicationName: `Portfolio de ${site.name}`,
    authors: [{ name: site.name, url: getSiteUrl() }],
    creator: site.name,
    publisher: site.name,
    category: "portfolio",
    formatDetection: { telephone: false, email: false, address: false },
    alternates: { canonical: "/", types: { "text/plain": "/llms.txt" } },
    // Seul le site de production est indexé (pas les prévisualisations Vercel).
    robots: isProduction() ? { index: true, follow: true } : { index: false, follow: false },
    verification: (() => {
      const google = process.env.GOOGLE_SITE_VERIFICATION || site.seo.googleVerification;
      return google ? { google } : undefined;
    })(),
    openGraph: {
      type: "profile",
      username: site.name,
      locale: "fr_FR",
      url: "/",
      siteName: `Portfolio de ${site.name}`,
      title: site.seo.title,
      description: site.seo.description,
      firstName: site.name.split(" ")[0],
      lastName: site.name.split(" ").slice(1).join(" "),
    },
    twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [site, projects] = await Promise.all([getSiteSettings(), getProjects()]);

  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${archivoBlack.variable} h-full antialiased`}
    >
      <head>
        {/* Active les animations d'apparition avant le premier affichage (pas de clignotement). */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <RevealObserver />
        <ThemeProvider>
          <div className="ambient" aria-hidden="true" />
          <GlassPointer />
          <a
            href="#contenu"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-green focus:px-4 focus:text-[#111] focus:py-2"
          >
            Aller au contenu
          </a>
          <Header label={site.headerLabel || site.name} resume={site.resume || undefined} />
          <main id="contenu" className="mx-auto w-full max-w-6xl flex-1 px-4 pt-10 sm:px-6 sm:pt-16">
            {children}
          </main>
          <Footer site={site} />
          <CommandPalette
            projects={projects.map(({ slug, title, technologies }) => ({ slug, title, technologies }))}
            email={site.email}
            linkedin={site.socials.linkedin || undefined}
            resume={site.resume || undefined}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
