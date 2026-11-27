import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { isDatabaseConfigured } from "@/lib/db/pool";

export default function AdminHomePage() {
  const db = isDatabaseConfigured();

  return (
    <AdminShell title="Admin dashboard" path="/admin">
      {!db ? (
        <div className="admin-card">
          <p>
            MySQL is not configured. Copy <code>.env.example</code> to <code>.env.local</code>, start MySQL, then run{" "}
            <code>yarn db:migrate</code> and <code>yarn db:seed</code>.
          </p>
        </div>
      ) : (
        <div className="admin-grid">
          <article className="admin-card">
            <h2>Blog</h2>
            <p className="admin-muted">Create posts with an image URL, preview drafts while signed in, and publish to /blog.</p>
            <p>
              <Link href="/admin/blog">Manage blog →</Link>
            </p>
          </article>
          <article className="admin-card">
            <h2>Website content</h2>
            <p className="admin-muted">Edit the home page, blog index, and solution heroes. Publish when ready.</p>
            <p>
              <Link href="/admin/content">Edit content →</Link>
            </p>
          </article>
        </div>
      )}
    </AdminShell>
  );
}