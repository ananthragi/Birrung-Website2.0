import { posts as staticPosts } from "@/lib/content";
import { isDatabaseConfigured } from "@/lib/db/pool";
import { getBlogPostBySlug, listPublishedBlogPosts, type BlogPostRow } from "@/lib/db/blog";

export type PublicPost = {
  slug: string;
  title: string;
  body: string;
  imageUrl?: string | null;
  status: "draft" | "published";
};

function rowToPublic(row: BlogPostRow): PublicPost {
  return {
    slug: row.slug,
    title: row.title,
    body: row.body,
    imageUrl: row.image_url,
    status: row.status,
  };
}

export async function listPublicPosts(): Promise<PublicPost[]> {
  if (!isDatabaseConfigured()) {
    return staticPosts.map((post) => ({ ...post, status: "published" as const }));
  }
  try {
    const rows = await listPublishedBlogPosts();
    if (!rows.length) {
      return staticPosts.map((post) => ({ ...post, status: "published" as const }));
    }
    return rows.map(rowToPublic);
  } catch {
    return staticPosts.map((post) => ({ ...post, status: "published" as const }));
  }
}

export async function getPublicPost(slug: string, options?: { allowDraftPreview?: boolean }): Promise<PublicPost | null> {
  if (!isDatabaseConfigured()) {
    const hit = staticPosts.find((post) => post.slug === slug);
    return hit ? { ...hit, status: "published" } : null;
  }
  try {
    const row = await getBlogPostBySlug(slug);
    if (!row) {
      const hit = staticPosts.find((post) => post.slug === slug);
      return hit ? { ...hit, status: "published" } : null;
    }
    if (row.status !== "published" && !options?.allowDraftPreview) return null;
    return rowToPublic(row);
  } catch {
    const hit = staticPosts.find((post) => post.slug === slug);
    return hit ? { ...hit, status: "published" } : null;
  }
}

export async function listAllPostSlugsForBuild(): Promise<string[]> {
  const published = await listPublicPosts();
  return published.map((post) => post.slug);
}