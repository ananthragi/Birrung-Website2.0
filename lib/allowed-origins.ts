/** Edge-safe production host allowlist (no Node built-ins). */

const DEFAULT_PROD_HOSTS = [
  "test-birrung.vercel.app",
  "birrung.com.au",
  "www.birrung.com.au",
] as const;

function parseHostList(value: string | undefined) {
  if (!value?.trim()) return [...DEFAULT_PROD_HOSTS];
  return value
    .split(",")
    .map((part) => part.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/$/, ""))
    .filter(Boolean);
}

/** Hosts allowed in production (Vercel + custom domain). Override with ALLOWED_HOSTS. */
export function allowedProdHosts() {
  return parseHostList(process.env.ALLOWED_HOSTS);
}

export function isLocalHost(host: string) {
  const h = host.toLowerCase().split(":")[0] ?? "";
  return h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0" || h.endsWith(".local");
}

/** True when request Host is allowed for this environment. */
export function isAllowedHost(hostHeader: string | null) {
  if (!hostHeader) return false;
  const host = hostHeader.toLowerCase().split(":")[0] ?? "";
  if (process.env.NODE_ENV !== "production") {
    return isLocalHost(host) || allowedProdHosts().includes(host);
  }
  return allowedProdHosts().includes(host);
}

/**
 * For mutating admin APIs: Origin/Referer must match an allowed host
 * (or be absent on same-origin navigations in some clients).
 */
export function isAllowedOrigin(originOrReferer: string | null) {
  if (!originOrReferer) return process.env.NODE_ENV !== "production";
  try {
    const url = new URL(originOrReferer);
    return isAllowedHost(url.host);
  } catch {
    return false;
  }
}

export function productionSiteUrls() {
  return allowedProdHosts().map((host) => `https://${host}`);
}
