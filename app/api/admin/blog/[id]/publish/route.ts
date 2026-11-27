import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-guard";
import { getBlogPostById, publishBlogPost, unpublishBlogPost } from "@/lib/db/blog";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const gate = await requireAdmin(request);
  if (gate.error) return gate.error;
  const { id } = await context.params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const body = (await request.json()) as { action?: "publish" | "unpublish" };
  const post = await getBlogPostById(postId);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (body.action === "unpublish") {
    await unpublishBlogPost(postId);
  } else {
    await publishBlogPost(postId);
  }

  revalidatePath("/blog");
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ ok: true, status: body.action === "unpublish" ? "draft" : "published" });
}