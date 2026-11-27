import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { createBlogPost, listAllBlogPosts } from "@/lib/db/blog";
import { isDatabaseConfigured } from "@/lib/db/pool";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

export async function GET(request: Request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const posts = await listAllBlogPosts();
  return NextResponse.json({ posts });
}

export async function POST(request: Request) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const body = (await request.json()) as {
    title?: string;
    body?: string;
    slug?: string;
    image_url?: string;
  };
  const title = body.title?.trim();
  const text = body.body?.trim();
  if (!title || !text) {
    return NextResponse.json({ error: "Title and body required" }, { status: 400 });
  }
  const slug = slugify(body.slug?.trim() || title);
  if (!slug) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }
  try {
    const id = await createBlogPost({
      slug,
      title,
      body: text,
      image_url: body.image_url?.trim() || null,
    });
    return NextResponse.json({ id, slug });
  } catch {
    return NextResponse.json({ error: "Slug may already exist" }, { status: 409 });
  }
}