import "server-only"
import { connection } from "next/server"
import { unstable_rethrow } from "next/navigation"
import { handleErrors, isForeignOrigin } from "./guard"
import { BadRequest, fail } from "./http"
import { CustomerAuthError, CustomerInputError } from "@/lib/customer/client"
import { isAccountsConfigured } from "@/lib/customer/config"
import { clearSession, readSession, saveSession } from "@/lib/customer/session"
import { refreshSession } from "@/lib/customer/tokens"

const REFRESH_MARGIN_MS = 60_000
const SIGNED_OUT = "Please sign in to continue."

/** Returns a valid access token, refreshing it first when it is about to expire. */
async function accessToken() {
  const session = await readSession()
  if (!session) return null
  if (session.expiresAt - Date.now() > REFRESH_MARGIN_MS) return session.at
  try {
    const fresh = await refreshSession(session)
    await saveSession(fresh)
    return fresh.at
  } catch {
    await clearSession()
    return null
  }
}

/**
 * Wraps every /api/account handler: per-request, origin check on writes,
 * a signed-in customer, and safe JSON errors (details are only logged).
 */
export async function customerRoute(req: Request, run: (token: string) => Promise<Response>) {
  await connection()
  return handleErrors(async () => {
    if (isForeignOrigin(req)) return fail(403, "Cross-site request blocked")
    if (!isAccountsConfigured()) return fail(503, "Customer accounts are not available yet.")
    try {
      const token = await accessToken()
      if (!token) return fail(401, SIGNED_OUT)
      return await run(token)
    } catch (e) {
      unstable_rethrow(e)
      if (e instanceof BadRequest) throw e
      if (e instanceof CustomerInputError) return fail(422, e.message)
      if (e instanceof CustomerAuthError) {
        await clearSession()
        return fail(401, SIGNED_OUT)
      }
      console.error("[account]", e instanceof Error ? e.message : e)
      return fail(502, "Your account is unavailable right now. Please try again shortly.")
    }
  })
}
