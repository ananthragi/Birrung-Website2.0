import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { clearAdminCookieOptions } from "@/lib/auth/session";

export async function POST() {
  const jar = await cookies();
  jar.set(clearAdminCookieOptions());
  return NextResponse.json({ ok: true });
}