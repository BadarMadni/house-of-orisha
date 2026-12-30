import "server-only"
import { EncryptJWT, jwtDecrypt, type JWTPayload } from "jose"

/**
 * Encrypts small payloads for httpOnly cookies (JWE, A256GCM).
 * The key is derived from JWT_SECRET with a purpose label, so it never
 * equals the admin session key.
 */

let keyPromise: Promise<Uint8Array> | null = null

function key() {
  keyPromise ??= (async () => {
    const secret = process.env.JWT_SECRET
    if (!secret || secret.length < 32) throw new Error("JWT_SECRET must be set (32+ characters)")
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`hoo-customer:${secret}`))
    return new Uint8Array(digest)
  })()
  return keyPromise
}

export async function seal(payload: JWTPayload, maxAgeSeconds: number) {
  return new EncryptJWT(payload)
    .setProtectedHeader({ alg: "dir", enc: "A256GCM" })
    .setIssuedAt()
    .setExpirationTime(`${maxAgeSeconds}s`)
    .encrypt(await key())
}

/** Returns null for missing, tampered or expired values. */
export async function unseal<T>(value: string | undefined): Promise<T | null> {
  if (!value || value.length > 4000) return null
  try {
    const { payload } = await jwtDecrypt(value, await key())
    return payload as T
  } catch {
    return null
  }
}
