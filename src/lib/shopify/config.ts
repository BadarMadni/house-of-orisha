import "server-only"

/**
 * Shopify Storefront API settings — read from env, server side only.
 * The tokens never reach the browser: every call goes through our own
 * /api/shopify/* routes or Server Components.
 *
 * Local development can point SHOPIFY_STORE_DOMAIN at "mock.shop"
 * (Shopify's public demo store, no token needed) until the client's
 * Headless tokens arrive.
 */

const MOCK_DOMAIN = "mock.shop"
const DEFAULT_VERSION = "2026-10"
const DOMAIN_RE = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i
const VERSION_RE = /^\d{4}-\d{2}$/

export type ShopifyConfig = {
  endpoint: string
  headers: Record<string, string>
  usesPrivateToken: boolean
}

function clean(value: string | undefined) {
  return value?.trim() || undefined // tolerate stray whitespace / newlines in env
}

export function isShopifyConfigured() {
  return Boolean(clean(process.env.SHOPIFY_STORE_DOMAIN))
}

export function getShopifyConfig(): ShopifyConfig {
  const domain = clean(process.env.SHOPIFY_STORE_DOMAIN)
  if (!domain || !DOMAIN_RE.test(domain)) {
    throw new Error("SHOPIFY_STORE_DOMAIN is missing or invalid")
  }

  if (domain === MOCK_DOMAIN) {
    return { endpoint: "https://mock.shop/api", headers: {}, usesPrivateToken: false }
  }

  const version = clean(process.env.SHOPIFY_API_VERSION) ?? DEFAULT_VERSION
  if (!VERSION_RE.test(version)) throw new Error("SHOPIFY_API_VERSION must look like 2026-10")

  const privateToken = clean(process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN)
  const publicToken = clean(process.env.SHOPIFY_STOREFRONT_PUBLIC_TOKEN)
  if (!privateToken && !publicToken) throw new Error("A Shopify Storefront token is required")

  // Private token is preferred for server-to-server calls (higher limits)
  const headers: Record<string, string> = privateToken
    ? { "Shopify-Storefront-Private-Token": privateToken }
    : { "X-Shopify-Storefront-Access-Token": publicToken as string }

  return {
    endpoint: `https://${domain}/api/${version}/graphql.json`,
    headers,
    usesPrivateToken: Boolean(privateToken),
  }
}
