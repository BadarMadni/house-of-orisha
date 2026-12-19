import "server-only"
import { prisma } from "@/lib/prisma"

const WINDOW_MS = 15 * 60 * 1000 // 15 minutes
const MAX_ATTEMPTS = 5

/** DB-backed limiter so it works across serverless instances. */
export async function isRateLimited(key: string) {
  const since = new Date(Date.now() - WINDOW_MS)
  const count = await prisma.loginAttempt.count({
    where: { key, createdAt: { gte: since } },
  })
  return count >= MAX_ATTEMPTS
}

export async function recordFailedAttempt(key: string) {
  await prisma.loginAttempt.create({ data: { key } })
  // Opportunistic cleanup of stale rows
  await prisma.loginAttempt.deleteMany({
    where: { createdAt: { lt: new Date(Date.now() - WINDOW_MS * 4) } },
  })
}

export async function clearAttempts(key: string) {
  await prisma.loginAttempt.deleteMany({ where: { key } })
}
