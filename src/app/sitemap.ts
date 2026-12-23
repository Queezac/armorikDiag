import { getSitemapArticles } from "@/lib/articles";
import { diagnostics } from "@/lib/diagnostics";
import { villes } from "@/lib/villes";
import { MetadataRoute } from "next";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://armorik-diagnostics.fr";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...Object.values(villes).map((ville) => ({
      url: `${baseUrl}/${ville.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...diagnostics.map((diagnostic) => ({
      url: `${baseUrl}/diagnostics/${diagnostic.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    {
      url: `${baseUrl}/mentionLegales`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  let articles: Awaited<ReturnType<typeof getSitemapArticles>> = [];
  try {
    articles = await getSitemapArticles();
  } catch {
    console.warn("Directus non disponible pour le sitemap, retour des pages statiques uniquement.");
  }

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/blog/${article.slug}`,
    lastModified: article.date_updated ?? article.date_created,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticPages, ...articlePages];
}
