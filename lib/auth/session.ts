import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminSessionMaxAge } from "@/lib/auth/constants";
import { createAdminSessionToken, parseAdminSessionToken } from "@/lib/auth/token";

export { ADMIN_COOKIE, createAdminSessionToken, parseAdminSessionToken };

export async function getAdminIdFromCookies(): Promise<number | null> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  return parseAdminSessionToken(token);
}

export function adminCookieOptions(token: string) {
  return {
    name: ADMIN_COOKIE,
    value: token,
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: adminSessionMaxAge,
  };
}

export function clearAdminCookieOptions() {
  return {
    name: ADMIN_COOKIE,
    value: "",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
}