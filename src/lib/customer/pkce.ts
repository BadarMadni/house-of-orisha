import "server-only"

const b64url = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64url")

/** Cryptographically random, URL-safe string (default 32 bytes → 43 chars). */
export function randomToken(bytes = 32) {
  return b64url(crypto.getRandomValues(new Uint8Array(bytes)))
}

/** PKCE S256 challenge for a code verifier. */
export async function codeChallenge(verifier: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))
  return b64url(new Uint8Array(digest))
}
