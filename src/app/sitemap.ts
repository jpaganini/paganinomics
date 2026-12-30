import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";
import { isPublished, siteUrl } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isPublished) return [];
  const routes = [
    "",
    "/research",
    "/publications",
    "/software",
    "/teaching",
    "/science-communication",
    "/recommendations",
    "/blog",
  ];
  return [
    ...routes.map((route) => ({ url: `${siteUrl}${route}` })),
    ...(await getPosts()).map((p) => ({
      url: `${siteUrl}/blog/${p.slug}`,
      lastModified: p.date,
    })),
  ];
}
