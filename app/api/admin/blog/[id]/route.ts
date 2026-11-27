import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-guard";
import { deleteBlogPost, getBlogPostById, updateBlogPost } from "@/lib/db/blog";
import { isDatabaseConfigured } from "@/lib/db/pool";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 180);
}

export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const post = await getBlogPostById(postId);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured" }, { status: 503 });
  }
  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const body = (await request.json()) as {
    title?: string;
    body?: string;
    slug?: string;
    image_url?: string;
  };
  const title = body.title?.trim();
  const text = body.body?.trim();
  const slug = slugify(body.slug?.trim() || title || "");
  if (!title || !text || !slug) {
    return NextResponse.json({ error: "Title, body, and slug required" }, { status: 400 });
  }
  try {
    await updateBlogPost(postId, {
      slug,
      title,
      body: text,
      image_url: body.image_url?.trim() || null,
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Update failed" }, { status: 409 });
  }
}

export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  await deleteBlogPost(postId);
  return NextResponse.json({ ok: true });
}