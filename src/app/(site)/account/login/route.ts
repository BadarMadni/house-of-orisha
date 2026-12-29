import { NextResponse } from "next/server"
import { connection } from "next/server"
import { SCOPES, customerClientId, isAccountsConfigured, redirectUri } from "@/lib/customer/config"
import { getAuthEndpoints } from "@/lib/customer/discovery"
import { codeChallenge, randomToken } from "@/lib/customer/pkce"
import { safeReturnTo, saveAuthState } from "@/lib/customer/session"

/**
 * GET /account/login → Shopify's hosted login page (OAuth 2.0 + PKCE).
 * The same page lets new customers create an account.
 */
export async function GET(req: Request) {
  await connection()
  const back = (q: string) => NextResponse.redirect(new URL(`/account?${q}`, req.url), 303)
  if (!isAccountsConfigured()) return back("error=unavailable")

  try {
    const { authorize } = await getAuthEndpoints()
    const state = randomToken()
    const nonce = randomToken()
    const verifier = randomToken(48)
    const returnTo = safeReturnTo(new URL(req.url).searchParams.get("returnTo"))
    await saveAuthState({ state, nonce, verifier, returnTo })

    const url = new URL(authorize)
    url.search = new URLSearchParams({
      client_id: customerClientId()!,
      response_type: "code",
      scope: SCOPES,
      redirect_uri: redirectUri(),
      state,
      nonce,
      code_challenge: await codeChallenge(verifier),
      code_challenge_method: "S256",
    }).toString()
    return NextResponse.redirect(url, 303)
  } catch (e) {
    console.error("[account] login", e instanceof Error ? e.message : e)
    return back("error=unavailable")
  }
}
