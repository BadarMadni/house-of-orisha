import "server-only"
import { createHash, randomBytes } from "node:crypto"
import { prisma } from "@/lib/prisma"

export const RESET_TTL_MINUTES = 30

/** Raw tokens are 32 random bytes as hex; only their SHA-256 is stored. */
const TOKEN_PATTERN = /^[a-f0-9]{64}$/

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")

/** Creates a single-use token for the admin, replacing any earlier one. */
export async function issueResetToken(adminId: string): Promise<string> {
  const token = randomBytes(32).toString("hex")
  await prisma.admin.update({
    where: { id: adminId },
    data: {
      resetToken: hashToken(token),
      resetExpires: new Date(Date.now() + RESET_TTL_MINUTES * 60 * 1000),
    },
  })
  return token
}

/** Returns the admin a still-valid token belongs to, or null. */
export async function findAdminByResetToken(token: string | undefined) {
  if (!token || !TOKEN_PATTERN.test(token)) return null
  return prisma.admin.findFirst({
    where: { resetToken: hashToken(token), resetExpires: { gt: new Date() } },
    select: { id: true, email: true },
  })
}

/**
 * Sets the new password and burns the token in one atomic update.
 * The where-clause re-checks the token so it cannot be used twice.
 * Bumping sessionVersion logs out every existing session.
 */
export async function consumeResetToken(token: string, passwordHash: string): Promise<boolean> {
  if (!TOKEN_PATTERN.test(token)) return false
  const { count } = await prisma.admin.updateMany({
    where: { resetToken: hashToken(token), resetExpires: { gt: new Date() } },
    data: {
      passwordHash,
      resetToken: null,
      resetExpires: null,
      sessionVersion: { increment: 1 },
    },
  })
  return count === 1
}
