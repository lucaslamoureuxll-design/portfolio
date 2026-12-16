import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content";
import { getSiteUrl } from "@/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const projects = await getProjects();
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/projets", priority: 0.9 },
    { path: "/parcours", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
  ];
  return [
    ...pages.map(({ path, priority }) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority })),
    ...projects.map((project) => ({
      url: `${base}/projets/${project.slug}`,
      lastModified: project.date,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
