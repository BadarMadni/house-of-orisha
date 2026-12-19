import { NextResponse, type NextRequest } from "next/server"
import { SESSION_COOKIE, verifySession } from "@/lib/auth/jwt"

/**
 * First gate for /admin. Every admin page and server action ALSO calls
 * requireAdmin() — never rely on proxy alone for authorization.
 */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isLogin = pathname === "/admin/login"
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value)

  if (!session && !isLogin) {
    const url = new URL("/admin/login", request.url)
    return NextResponse.redirect(url)
  }
  if (session && isLogin) {
    return NextResponse.redirect(new URL("/admin", request.url))
  }

  const res = NextResponse.next()
  res.headers.set("X-Robots-Tag", "noindex, nofollow")
  res.headers.set("Cache-Control", "no-store")
  return res
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
}
