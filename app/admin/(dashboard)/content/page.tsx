import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { BLOG_INDEX_KEY, HOME_KEY, industryContentKey } from "@/lib/cms";
import { industries } from "@/lib/industries";

export default function AdminContentListPage() {
  const entries = [
    { key: HOME_KEY, label: "Home" },
    { key: BLOG_INDEX_KEY, label: "Blog index" },
    ...industries.map((industry) => ({
      key: industryContentKey(industry.slug),
      label: `Solution — ${industry.label}`,
    })),
  ];

  return (
    <AdminShell title="Website content" path="/admin/content">
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Page</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.key}>
                <td>{entry.label}</td>
                <td>
                  <Link href={`/admin/content/${encodeURIComponent(entry.key)}`}>Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
