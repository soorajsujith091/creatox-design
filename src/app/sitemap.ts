import type { MetadataRoute } from "next";
import { allPaths, siteUrl } from "@/lib/inner-content";
import { configured, db } from "@/lib/cms/server";
import type { Post } from "@/lib/cms/types";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = ["", ...allPaths()].map(path => ({
    url: `${siteUrl}/${path ? path + "/" : ""}`,
    changeFrequency: path === "blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.includes("/") ? 0.6 : 0.8,
  }));

  let cmsEntries: MetadataRoute.Sitemap = [];
  if (configured()) {
    try {
      const posts = (await db("/articles")) as Post[];
      if (Array.isArray(posts)) {
        cmsEntries = posts
          .filter(post => post.status === "published" && post.slug)
          .map(post => ({
            url: `${siteUrl}/blog/${post.slug}/`,
            lastModified: post.created_at ? new Date(post.created_at) : undefined,
            changeFrequency: "weekly" as const,
            priority: 0.7,
          }));
      }
    } catch {
      cmsEntries = [];
    }
  }

  return [...staticEntries, ...cmsEntries];
}
