import { NextResponse } from "next/server"
import { connection } from "next/server"
import { isForeignOrigin } from "@/lib/api/guard"
import { authOrigin } from "@/lib/customer/config"
import { getAuthEndpoints } from "@/lib/customer/discovery"
import { clearSession, readSession } from "@/lib/customer/session"

/**
 * POST /account/logout — ends our session, then Shopify's, and returns
 * to /account. POST + origin check so other sites cannot sign people out.
 */
export async function POST(req: Request) {
  await connection()
  if (isForeignOrigin(req)) return new NextResponse("Cross-site request blocked", { status: 403 })

  const session = await readSession()
  await clearSession()
  const home = new URL("/account", req.url)
  if (!session?.idt) return NextResponse.redirect(home, 303)

  try {
    const { logout } = await getAuthEndpoints()
    const url = new URL(logout)
    url.search = new URLSearchParams({
      id_token_hint: session.idt,
      post_logout_redirect_uri: `${authOrigin()}/account`,
    }).toString()
    return NextResponse.redirect(url, 303)
  } catch {
    return NextResponse.redirect(home, 303)
  }
}
