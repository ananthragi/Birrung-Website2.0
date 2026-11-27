import Link from "next/link";
import { AdminLogoutButton } from "@/components/admin/logout-button";

export function AdminShell({
  title,
  children,
  path,
  wide = false,
}: {
  title: string;
  children: React.ReactNode;
  path: string;
  wide?: boolean;
}) {
  return (
    <div className="admin-root">
      <div className={`admin-shell${wide ? " is-wide" : ""}`}>
        <header className="admin-top">
          <h1>{title}</h1>
          <nav className="admin-nav" aria-label="Admin">
            <Link href="/admin" aria-current={path === "/admin" ? "page" : undefined}>
              Dashboard
            </Link>
            <Link href="/admin/blog" aria-current={path.startsWith("/admin/blog") ? "page" : undefined}>
              Blog
            </Link>
            <Link href="/admin/content" aria-current={path.startsWith("/admin/content") ? "page" : undefined}>
              Website content
            </Link>
            <a href="/" target="_blank" rel="noreferrer">
              View site
            </a>
            <AdminLogoutButton />
          </nav>
        </header>
        {children}
      </div>
    </div>
  );
}