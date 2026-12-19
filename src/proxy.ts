import { NextResponse, type NextRequest } from "next/server"
import { SESSION_COOKIE, verifySession } from "@/lib/auth/jwt"
import { isSessionCurrent } from "@/lib/auth/session-version"

/** Pages reachable without a session. */
const PUBLIC_ADMIN_PATHS = new Set(["/admin/login", "/admin/forgot-password", "/admin/reset-password", "/admin/reset-password/done"])

/**
 * First gate for /admin. Every admin page and server action ALSO calls
 * requireAdmin() — never rely on proxy alone for authorization.
 */

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isLogin = pathname === "/admin/login"
  const isPublic = PUBLIC_ADMIN_PATHS.has(pathname)
  const claims = await verifySession(request.cookies.get(SESSION_COOKIE)?.value)
  // Reject tokens issued before a password reset (Node runtime — DB is reachable)
  const session = claims && (await isSessionCurrent(claims)) ? claims : null

  if (!session && !isPublic) {
    const url = new URL("/admin/login", request.url)
    return NextResponse.redirect(url)
  }
  if (session && isLogin) {
    return NextResponse.redirect(new URL("/admin", request.url))
  }

  const res = NextResponse.next()
  res.headers.set("X-Robots-Tag", "noindex, nofollow")
  res.headers.set("Cache-Control", "no-store")
  // Reset links carry a secret token in the URL — never leak it via Referer
  if (pathname === "/admin/reset-password") res.headers.set("Referrer-Policy", "no-referrer")
  return res
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
}
