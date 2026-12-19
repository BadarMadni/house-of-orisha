import "server-only"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession, verifySession } from "./jwt"

export async function createSession(admin: { id: string; email: string; sessionVersion: number }) {
  const token = await signSession({ sub: admin.id, email: admin.email, ver: admin.sessionVersion })
  const store = await cookies()
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  })
}

export async function destroySession() {
  const store = await cookies()
  store.delete(SESSION_COOKIE)
}

/**
 * Returns the logged-in admin (verified against the DB) or null.
 * Sessions issued before the last password reset are rejected.
 */
export async function getAdmin() {
  const store = await cookies()
  const claims = await verifySession(store.get(SESSION_COOKIE)?.value)
  if (!claims) return null
  const admin = await prisma.admin.findUnique({
    where: { id: claims.sub },
    select: { id: true, email: true, name: true, sessionVersion: true },
  })
  if (!admin || admin.sessionVersion !== claims.ver) return null
  return { id: admin.id, email: admin.email, name: admin.name }
}

/**
 * Call at the top of EVERY admin server action / page.
 * Proxy is only the first gate — this is the real authorization check.
 */
export async function requireAdmin() {
  const admin = await getAdmin()
  if (!admin) redirect("/admin/login")
  return admin
}
