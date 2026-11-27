import { createHmac, timingSafeEqual } from "crypto";
import { adminSessionMaxAge } from "@/lib/auth/constants";

export { ADMIN_COOKIE, adminSessionMaxAge } from "@/lib/auth/constants";

function secret() {
  const value = process.env.ADMIN_SESSION_SECRET;
  if (!value || value.length < 16) return null;
  return value;
}

export function createAdminSessionToken(adminId: number) {
  const key = secret();
  if (!key) throw new Error("ADMIN_SESSION_SECRET must be at least 16 characters.");
  const exp = Math.floor(Date.now() / 1000) + adminSessionMaxAge;
  const payload = `${adminId}:${exp}`;
  const sig = createHmac("sha256", key).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function parseAdminSessionToken(token: string): number | null {
  const key = secret();
  if (!key) return null;
  const lastDot = token.lastIndexOf(".");
  if (lastDot < 0) return null;
  const payload = token.slice(0, lastDot);
  const sig = token.slice(lastDot + 1);
  const expected = createHmac("sha256", key).update(payload).digest("base64url");
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  } catch {
    return null;
  }
  const [idPart, expPart] = payload.split(":");
  const adminId = Number(idPart);
  const exp = Number(expPart);
  if (!Number.isFinite(adminId) || !Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) {
    return null;
  }
  return adminId;
}
