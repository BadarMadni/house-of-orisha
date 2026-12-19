import "server-only"

/**
 * Canonical site origin for links in emails.
 * Never derived from the request Host header — a forged Host would
 * otherwise send reset links (and their tokens) to an attacker's domain.
 */
export function siteUrl(): string {
  const url = process.env.SITE_URL
  if (url) return url.replace(/\/+$/, "")
  if (process.env.NODE_ENV === "production") {
    throw new Error("SITE_URL must be set in production (e.g. https://houseoforisha.com)")
  }
  return "http://localhost:3000"
}
