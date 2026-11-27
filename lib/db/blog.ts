import type { ResultSetHeader } from "mysql2";
import { query } from "@/lib/db/pool";

export type BlogPostRow = {
  id: number;
  slug: string;
  title: string;
  body: string;
  image_url: string | null;
  status: "draft" | "published";
  created_at: Date;
  updated_at: Date;
  published_at: Date | null;
};

export type BlogPostInput = {
  slug: string;
  title: string;
  body: string;
  image_url?: string | null;
};

export async function listAllBlogPosts() {
  return query<BlogPostRow[]>(
    `SELECT id, slug, title, body, image_url, status, created_at, updated_at, published_at
     FROM blog_posts ORDER BY updated_at DESC`,
  );
}

export async function listPublishedBlogPosts() {
  return query<BlogPostRow[]>(
    `SELECT id, slug, title, body, image_url, status, created_at, updated_at, published_at
     FROM blog_posts WHERE status = 'published' ORDER BY published_at DESC, updated_at DESC`,
  );
}

export async function getBlogPostById(id: number) {
  const rows = await query<BlogPostRow[]>(
    `SELECT id, slug, title, body, image_url, status, created_at, updated_at, published_at
     FROM blog_posts WHERE id = ? LIMIT 1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function getBlogPostBySlug(slug: string) {
  const rows = await query<BlogPostRow[]>(
    `SELECT id, slug, title, body, image_url, status, created_at, updated_at, published_at
     FROM blog_posts WHERE slug = ? LIMIT 1`,
    [slug],
  );
  return rows[0] ?? null;
}

export async function createBlogPost(input: BlogPostInput) {
  const result = await query<ResultSetHeader>(
    `INSERT INTO blog_posts (slug, title, body, image_url, status) VALUES (?, ?, ?, ?, 'draft')`,
    [input.slug, input.title, input.body, input.image_url ?? null],
  );
  return result.insertId;
}

export async function updateBlogPost(id: number, input: BlogPostInput) {
  await query(
    `UPDATE blog_posts SET slug = ?, title = ?, body = ?, image_url = ? WHERE id = ?`,
    [input.slug, input.title, input.body, input.image_url ?? null, id],
  );
}

export async function publishBlogPost(id: number) {
  await query(`UPDATE blog_posts SET status = 'published', published_at = CURRENT_TIMESTAMP WHERE id = ?`, [id]);
}

export async function unpublishBlogPost(id: number) {
  await query(`UPDATE blog_posts SET status = 'draft', published_at = NULL WHERE id = ?`, [id]);
}

export async function deleteBlogPost(id: number) {
  await query(`DELETE FROM blog_posts WHERE id = ?`, [id]);
}