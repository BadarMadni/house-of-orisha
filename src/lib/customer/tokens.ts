import "server-only"
import { createRemoteJWKSet, jwtVerify } from "jose"
import { authOrigin, customerClientId, customerClientSecret, redirectUri } from "./config"
import { getAuthEndpoints } from "./discovery"
import type { CustomerSession } from "./session"

type TokenResponse = { access_token: string; refresh_token: string; expires_in: number; id_token?: string }

const TIMEOUT_MS = 10_000
const jwksCache = new Map<string, ReturnType<typeof createRemoteJWKSet>>()

async function requestTokens(params: Record<string, string>): Promise<TokenResponse> {
  const { token } = await getAuthEndpoints()
  const clientId = customerClientId()
  if (!clientId) throw new Error("Customer accounts are not configured")

  const headers: Record<string, string> = {
    "Content-Type": "application/x-www-form-urlencoded",
    Origin: authOrigin(), // must match a JavaScript origin registered in Shopify
  }
  const secret = customerClientSecret()
  if (secret) headers.Authorization = `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`

  const res = await fetch(token, {
    method: "POST",
    headers,
    body: new URLSearchParams({ client_id: clientId, ...params }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Token request failed (${res.status})`)
  const json = (await res.json()) as TokenResponse
  if (!json.access_token || !json.refresh_token) throw new Error("Token response incomplete")
  return json
}

const toSession = (t: TokenResponse, idt: string): CustomerSession => ({
  at: t.access_token,
  rt: t.refresh_token,
  expiresAt: Date.now() + Math.max(60, t.expires_in) * 1000,
  idt,
})

/** Checks the ID token's signature, issuer, audience and nonce. */
async function verifyIdToken(idToken: string, nonce: string) {
  const { issuer, jwks } = await getAuthEndpoints()
  if (!jwksCache.has(jwks)) jwksCache.set(jwks, createRemoteJWKSet(new URL(jwks)))
  const { payload } = await jwtVerify(idToken, jwksCache.get(jwks)!, { issuer, audience: customerClientId() })
  if (payload.nonce !== nonce) throw new Error("ID token nonce mismatch")
}

export async function exchangeCode(code: string, verifier: string, nonce: string) {
  const t = await requestTokens({
    grant_type: "authorization_code",
    redirect_uri: redirectUri(),
    code,
    code_verifier: verifier,
  })
  if (!t.id_token) throw new Error("No ID token returned")
  await verifyIdToken(t.id_token, nonce)
  return toSession(t, t.id_token)
}

export async function refreshSession(s: CustomerSession) {
  const t = await requestTokens({ grant_type: "refresh_token", refresh_token: s.rt })
  return toSession(t, t.id_token ?? s.idt)
}
