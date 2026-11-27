import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { listAllBlogPosts } from "@/lib/db/blog";
import { isDatabaseConfigured } from "@/lib/db/pool";

export default async function AdminBlogListPage() {
  if (!isDatabaseConfigured()) {
    return (
      <AdminShell title="Blog" path="/admin/blog">
        <p className="admin-card">Configure MySQL in `.env.local` first.</p>
      </AdminShell>
    );
  }

  const posts = await listAllBlogPosts();

  return (
    <AdminShell title="Blog" path="/admin/blog">
      <p className="admin-actions" style={{ marginBottom: "1rem" }}>
        <Link className="admin-btn admin-btn-primary" href="/admin/blog/new">
          New post
        </Link>
      </p>
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Updated</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id}>
                <td>{post.title}</td>
                <td>
                  <span className={`admin-badge ${post.status === "published" ? "is-published" : "is-draft"}`}>
                    {post.status}
                  </span>
                </td>
                <td>{new Date(post.updated_at).toLocaleString()}</td>
                <td>
                  <Link href={`/admin/blog/${post.id}`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}