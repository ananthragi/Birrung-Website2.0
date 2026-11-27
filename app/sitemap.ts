import type { MetadataRoute } from "next";
import { listPublicPosts } from "@/lib/blog";
import { siteUrl, visibleSolutionPages } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const posts = await listPublicPosts();
  const pages = [
    "",
    ...visibleSolutionPages.map((page) => page.href),
    "/privacy",
    "/terms",
    "/cookies",
    "/careers",
    "/blog",
    ...posts.map((post) => `/blog/${post.slug}`),
  ];

  return pages.map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified,
    changeFrequency: path === "" || path === "/blog" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/blog/") ? 0.6 : 0.7,
  }));
}