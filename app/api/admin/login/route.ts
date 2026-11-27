import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isAllowedHost, isAllowedOrigin } from "@/lib/allowed-origins";
import { verifyAdminPassword } from "@/lib/db/admins";
import { adminCookieOptions, createAdminSessionToken } from "@/lib/auth/session";
import { isDatabaseConfigured } from "@/lib/db/pool";

function dbErrorMessage(error: unknown) {
  const code = error && typeof error === "object" && "code" in error ? String(error.code) : "";
  if (code === "ER_ACCESS_DENIED_ERROR") {
    return "Cannot connect to MySQL. Check MYSQL_USER and MYSQL_PASSWORD in .env.local, then run yarn db:migrate and yarn db:seed.";
  }
  if (code === "ECONNREFUSED" || code === "ENOTFOUND") {
    return "MySQL is not running. Start it (e.g. docker compose up -d) or fix MYSQL_HOST in .env.local.";
  }
  if (code === "ER_NO_SUCH_TABLE") {
    return "Database tables missing. Run yarn db:migrate and yarn db:seed.";
  }
  if (code === "ER_CON_COUNT_ERROR") {
    return "MySQL has too many open connections. Wait a minute and try again, or close idle connections on the database host.";
  }
  return "Database error. Check server logs and MySQL settings.";
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    if (!isAllowedHost(request.headers.get("host"))) {
      return NextResponse.json({ error: "Host not allowed" }, { status: 403 });
    }
    const origin = request.headers.get("origin") ?? request.headers.get("referer");
    if (origin && !isAllowedOrigin(origin)) {
      return NextResponse.json({ error: "Origin not allowed" }, { status: 403 });
    }
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured in .env.local" }, { status: 503 });
  }
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email?.trim();
    const password = body.password ?? "";
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }
    const admin = await verifyAdminPassword(email, password);
    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const token = createAdminSessionToken(admin.id);
    const jar = await cookies();
    jar.set(adminCookieOptions(token));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin/login]", error);
    return NextResponse.json({ error: dbErrorMessage(error) }, { status: 503 });
  }
}