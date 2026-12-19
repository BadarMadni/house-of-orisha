import "server-only"
import { prisma } from "@/lib/prisma"

interface LimitOptions {
  /** Max hits allowed inside the window */
  max: number
  windowMs: number
}

const LOGIN_LIMIT: LimitOptions = { max: 5, windowMs: 15 * 60 * 1000 }
const RETENTION_MS = 24 * 60 * 60 * 1000 // keep rows a day, longest window we use is 1h

/**
 * DB-backed limiter so it works across serverless instances.
 * Keys are namespaced by caller, e.g. "login:email|ip", "reset:ip".
 */
export async function isRateLimited(key: string, opts: LimitOptions = LOGIN_LIMIT) {
  const since = new Date(Date.now() - opts.windowMs)
  const count = await prisma.loginAttempt.count({
    where: { key, createdAt: { gte: since } },
  })
  return count >= opts.max
}

export async function recordAttempt(key: string) {
  await prisma.loginAttempt.create({ data: { key } })
  // Opportunistic cleanup of stale rows
  await prisma.loginAttempt.deleteMany({
    where: { createdAt: { lt: new Date(Date.now() - RETENTION_MS) } },
  })
}

export async function clearAttempts(key: string) {
  await prisma.loginAttempt.deleteMany({ where: { key } })
}

/** Client IP from the proxy header (Vercel sets x-forwarded-for). */
export function clientIp(h: Headers) {
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
}
