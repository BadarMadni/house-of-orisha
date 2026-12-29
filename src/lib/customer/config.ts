import "server-only"
import { siteUrl } from "@/lib/site-url"

/**
 * Customer Account API settings (Shopify "new customer accounts").
 * Login happens on Shopify's own hosted page; we only keep the tokens,
 * encrypted, in an httpOnly cookie.
 */

const clean = (v: string | undefined) => v?.trim() || undefined

export function customerClientId() {
  return clean(process.env.SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_ID)
}

/** Only set for a "confidential" client; public clients use PKCE alone. */
export function customerClientSecret() {
  return clean(process.env.SHOPIFY_CUSTOMER_ACCOUNT_CLIENT_SECRET)
}

export function isAccountsConfigured() {
  return Boolean(customerClientId() && clean(process.env.SHOPIFY_STORE_DOMAIN))
}

/**
 * The origin registered in Shopify (callback, JavaScript origin, logout).
 * Shopify refuses http/localhost, so local testing can borrow the live
 * origin through CUSTOMER_AUTH_ORIGIN. Never taken from the Host header.
 */
export function authOrigin() {
  const override = clean(process.env.CUSTOMER_AUTH_ORIGIN)
  return (override ?? siteUrl()).replace(/\/+$/, "")
}

export const redirectUri = () => `${authOrigin()}/account/callback`
export const SCOPES = "openid email customer-account-api:full"
