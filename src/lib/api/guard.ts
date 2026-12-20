import "server-only"
import { connection } from "next/server"
import { unstable_rethrow } from "next/navigation"
import { getAdmin } from "@/lib/auth/session"
import { BadRequest, fail } from "./http"

type Admin = NonNullable<Awaited<ReturnType<typeof getAdmin>>>
type Ctx<P> = { params: Promise<P> }

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"])

/**
 * CSRF defence for cookie-authenticated writes: a browser always sends
 * Origin on cross-site POST/PUT/DELETE, so a foreign Origin is refused.
 * (Non-browser clients send no Origin and still need a valid session.)
 */
export function isForeignOrigin(req: Request) {
  if (SAFE_METHODS.has(req.method)) return false
  const origin = req.headers.get("origin")
  if (!origin) return false
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host")
  try {
    return new URL(origin).host !== host
  } catch {
    return true
  }
}

/** Turns thrown errors into JSON instead of an HTML error page. */
export async function handleErrors(run: () => Promise<Response>) {
  try {
    return await run()
  } catch (e) {
    unstable_rethrow(e) // let Next.js internal signals (prerender bail-out etc.) through
    if (e instanceof BadRequest) return fail(e.status, e.message)
    console.error("[api]", e)
    return fail(500, "Something went wrong. Please try again.")
  }
}

/** Public endpoints that write (login, password reset): origin check only. */
export function publicRoute<P = Record<string, never>>(handler: (req: Request, ctx: Ctx<P>) => Promise<Response>) {
  return (req: Request, ctx: Ctx<P>) =>
    handleErrors(async () => (isForeignOrigin(req) ? fail(403, "Cross-site request blocked") : handler(req, ctx)))
}

/**
 * Wraps every /api/admin handler: origin check, then a real session check
 * against the DB (proxy.ts is only the first gate).
 */
export function adminRoute<P = Record<string, never>>(
  handler: (req: Request, ctx: Ctx<P>, admin: Admin) => Promise<Response>,
) {
  return async (req: Request, ctx: Ctx<P>) => {
    await connection() // per-request only — never prerendered or cached at build time
    return handleErrors(async () => {
      if (isForeignOrigin(req)) return fail(403, "Cross-site request blocked")
      const admin = await getAdmin()
      if (!admin) return fail(401, "Please sign in again.")
      return handler(req, ctx, admin)
    })
  }
}
