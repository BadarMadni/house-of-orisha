import { SignJWT, jwtVerify } from "jose"

/** Edge-safe JWT helpers — used by both proxy.ts and server code. */

export const SESSION_COOKIE = "hoo_admin_session"
export const SESSION_TTL_SECONDS = 60 * 60 * 8 // 8 hours

export interface AdminClaims {
  sub: string
  email: string
  /** Must match Admin.sessionVersion — bumped on password reset */
  ver: number
}

function secretKey() {
  const secret = process.env.JWT_SECRET
  if (!secret || secret.length < 32) {
    throw new Error("JWT_SECRET must be set and at least 32 characters")
  }
  return new TextEncoder().encode(secret)
}

export async function signSession(claims: AdminClaims) {
  return new SignJWT({ email: claims.email, ver: claims.ver })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(claims.sub)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .setIssuer("house-of-orisha")
    .setAudience("hoo-admin")
    .sign(secretKey())
}

export async function verifySession(token: string | undefined): Promise<AdminClaims | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secretKey(), {
      algorithms: ["HS256"],
      issuer: "house-of-orisha",
      audience: "hoo-admin",
    })
    const { sub, email, ver } = payload
    if (typeof sub !== "string" || typeof email !== "string" || typeof ver !== "number") return null
    return { sub, email, ver }
  } catch {
    return null
  }
}
