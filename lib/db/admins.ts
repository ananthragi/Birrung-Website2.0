import bcrypt from "bcryptjs";
import { query } from "@/lib/db/pool";

export type AdminRow = {
  id: number;
  email: string;
  password_hash: string;
};

export async function getAdminByEmail(email: string) {
  const rows = await query<AdminRow[]>(`SELECT id, email, password_hash FROM admins WHERE email = ? LIMIT 1`, [
    email.toLowerCase().trim(),
  ]);
  return rows[0] ?? null;
}

export async function verifyAdminPassword(email: string, password: string) {
  const admin = await getAdminByEmail(email);
  if (!admin) return null;
  const ok = await bcrypt.compare(password, admin.password_hash);
  return ok ? admin : null;
}

export async function ensureAdminUser(email: string, password: string) {
  const normalized = email.toLowerCase().trim();
  const existing = await getAdminByEmail(normalized);
  if (existing) return existing;
  const password_hash = await bcrypt.hash(password, 12);
  await query(`INSERT INTO admins (email, password_hash) VALUES (?, ?)`, [normalized, password_hash]);
  return (await getAdminByEmail(normalized))!;
}