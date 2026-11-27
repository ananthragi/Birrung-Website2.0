import { NextResponse } from "next/server";
import { isAllowedHost, isAllowedOrigin } from "@/lib/allowed-origins";
import { getAdminIdFromCookies } from "@/lib/auth/session";

export async function requireAdmin(request?: Request) {
  if (request && process.env.NODE_ENV === "production") {
    const host = request.headers.get("host");
    if (!isAllowedHost(host)) {
      return {
        adminId: null as null,
        error: NextResponse.json({ error: "Host not allowed" }, { status: 403 }),
      };
    }
    const origin = request.headers.get("origin") ?? request.headers.get("referer");
    if (origin && !isAllowedOrigin(origin)) {
      return {
        adminId: null as null,
        error: NextResponse.json({ error: "Origin not allowed" }, { status: 403 }),
      };
    }
  }

  const adminId = await getAdminIdFromCookies();
  if (!adminId) {
    return { adminId: null as null, error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  return { adminId, error: null as null };
}