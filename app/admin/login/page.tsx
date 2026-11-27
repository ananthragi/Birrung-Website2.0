import { AdminLoginForm } from "@/components/admin/login-form";
import { Suspense } from "react";

export default function AdminLoginPage() {
  return (
    <div className="admin-root">
      <div className="admin-shell">
        <h1 style={{ fontFamily: "var(--serif, Georgia, serif)" }}>Birrung admin</h1>
        <Suspense fallback={<p className="admin-muted">Loading…</p>}>
          <AdminLoginForm />
        </Suspense>
      </div>
    </div>
  );
}