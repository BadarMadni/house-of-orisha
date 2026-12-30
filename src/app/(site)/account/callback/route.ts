import { NextResponse } from "next/server"
import { connection } from "next/server"
import { saveSession, takeAuthState } from "@/lib/customer/session"
import { exchangeCode } from "@/lib/customer/tokens"

/**
 * GET /account/callback — Shopify sends the customer back here.
 * The one-time state must match the cookie set at /account/login
 * (CSRF protection) before the code is exchanged for tokens.
 */
export async function GET(req: Request) {
  await connection()
  const params = new URL(req.url).searchParams
  const go = (path: string) => NextResponse.redirect(new URL(path, req.url), 303)

  const auth = await takeAuthState()
  const code = params.get("code")
  const state = params.get("state")
  if (params.get("error")) return go("/account?error=cancelled")
  if (!auth || !code || !state || state !== auth.state || code.length > 2000) return go("/account?error=expired")

  try {
    await saveSession(await exchangeCode(code, auth.verifier, auth.nonce))
    return go(auth.returnTo)
  } catch (e) {
    console.error("[account] callback", e instanceof Error ? e.message : e)
    return go("/account?error=login")
  }
}
