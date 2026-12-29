import "server-only"
import { cacheLife } from "next/cache"

export type AuthEndpoints = {
  issuer: string
  authorize: string
  token: string
  logout: string
  jwks: string
  graphql: string
}

const TIMEOUT_MS = 10_000

async function getJson(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: "no-store" })
  if (!res.ok) throw new Error(`Discovery failed (${res.status})`)
  return res.json()
}

/**
 * Shopify publishes the login endpoints per store. Discovered from the
 * permanent myshopify domain, so it keeps working after the custom
 * domain moves away from Shopify. Cached for hours.
 */
export async function getAuthEndpoints(): Promise<AuthEndpoints> {
  "use cache"
  cacheLife("hours")
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim()
  if (!domain || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(domain)) throw new Error("SHOPIFY_STORE_DOMAIN is invalid")

  const [oidc, api] = await Promise.all([
    getJson(`https://${domain}/.well-known/openid-configuration`),
    getJson(`https://${domain}/.well-known/customer-account-api`),
  ])
  return {
    issuer: oidc.issuer,
    authorize: oidc.authorization_endpoint,
    token: oidc.token_endpoint,
    logout: oidc.end_session_endpoint,
    jwks: oidc.jwks_uri,
    graphql: api.graphql_api,
  }
}
