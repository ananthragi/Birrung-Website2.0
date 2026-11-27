import { AdminShell } from "@/components/admin/admin-shell";
import { BlogEditor } from "@/components/admin/blog-editor";

export default function AdminNewBlogPage() {
  return (
    <AdminShell title="New blog post" path="/admin/blog">
      <BlogEditor
        initial={{
          slug: "",
          title: "",
          body: "",
          image_url: null,
          status: "draft",
        }}
      />
    </AdminShell>
  );
}