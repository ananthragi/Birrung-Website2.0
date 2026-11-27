import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { BlogEditor } from "@/components/admin/blog-editor";
import { getBlogPostById } from "@/lib/db/blog";

export default async function AdminEditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const postId = Number(id);
  if (!Number.isFinite(postId)) notFound();
  const post = await getBlogPostById(postId);
  if (!post) notFound();

  return (
    <AdminShell title="Edit blog post" path="/admin/blog">
      <BlogEditor
        postId={post.id}
        initial={{
          slug: post.slug,
          title: post.title,
          body: post.body,
          image_url: post.image_url,
          status: post.status,
        }}
      />
    </AdminShell>
  );
}