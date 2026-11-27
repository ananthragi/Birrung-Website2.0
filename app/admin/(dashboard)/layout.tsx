import { redirect } from "next/navigation";
import { getAdminIdFromCookies } from "@/lib/auth/session";

export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  const adminId = await getAdminIdFromCookies();
  if (!adminId) redirect("/admin/login");
  return children;
}