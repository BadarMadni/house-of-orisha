import "server-only"
import { cookies } from "next/headers"
import { seal, unseal } from "./seal"

/**
 * Two encrypted httpOnly cookies:
 *   hoo_customer — Shopify tokens for a signed-in customer (30 days)
 *   hoo_auth     — PKCE verifier, state and nonce while login is in progress (10 min)
 * Page scripts can never read either, and nothing sensitive goes in a URL.
 */

export type CustomerSession = { at: string; rt: string; expiresAt: number; idt: string } // not "exp": JWT reserves it
export type AuthState = { state: string; nonce: string; verifier: string; returnTo: string }

const SESSION_COOKIE = "hoo_customer"
const STATE_COOKIE = "hoo_auth"
const THIRTY_DAYS = 60 * 60 * 24 * 30
const TEN_MINUTES = 60 * 10

const options = (maxAge: number) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const, // sent on the top-level redirect back from Shopify
  path: "/",
  maxAge,
})

export async function readSession() {
  const s = await unseal<CustomerSession>((await cookies()).get(SESSION_COOKIE)?.value)
  return s && typeof s.at === "string" && typeof s.rt === "string" && typeof s.expiresAt === "number" ? s : null
}

export async function saveSession(s: CustomerSession) {
  const value = await seal({ ...s }, THIRTY_DAYS)
  ;(await cookies()).set(SESSION_COOKIE, value, options(THIRTY_DAYS))
}

export async function clearSession() {
  ;(await cookies()).delete(SESSION_COOKIE)
}

export async function saveAuthState(s: AuthState) {
  const value = await seal({ ...s }, TEN_MINUTES)
  ;(await cookies()).set(STATE_COOKIE, value, options(TEN_MINUTES))
}

/** Reads and deletes the login state — it can be used exactly once. */
export async function takeAuthState() {
  const jar = await cookies()
  const s = await unseal<AuthState>(jar.get(STATE_COOKIE)?.value)
  jar.delete(STATE_COOKIE)
  return s
}

/** Only same-site account paths are allowed as a post-login destination. */
export function safeReturnTo(value: string | null | undefined) {
  if (!value || !/^\/account(\/[A-Za-z0-9/_-]*)?$/.test(value)) return "/account"
  return value
}
