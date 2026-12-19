import "server-only"
import { prisma } from "@/lib/prisma"
import type { AdminClaims } from "./jwt"

/** True when the token was issued after the admin's last password reset. */
export async function isSessionCurrent(claims: AdminClaims): Promise<boolean> {
  const admin = await prisma.admin.findUnique({ where: { id: claims.sub }, select: { sessionVersion: true } })
  return !!admin && admin.sessionVersion === claims.ver
}
