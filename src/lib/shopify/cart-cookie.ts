import "server-only"
import { cookies } from "next/headers"
import { isCartId } from "./validate"

/**
 * The Shopify cart id (it contains a secret key) is kept in an httpOnly
 * cookie — page scripts can never read it, and it never appears in a URL.
 */

const CART_COOKIE = "hoo_cart"
const THIRTY_DAYS = 60 * 60 * 24 * 30

export async function readCartId(): Promise<string | null> {
  const value = (await cookies()).get(CART_COOKIE)?.value
  return isCartId(value) ? value : null
}

export async function saveCartId(id: string) {
  if (!isCartId(id)) return
  ;(await cookies()).set(CART_COOKIE, id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: THIRTY_DAYS,
  })
}

export async function clearCartId() {
  ;(await cookies()).delete(CART_COOKIE)
}

/** Shopper's IP (first hop) — passed to Shopify for fair rate limiting. */
export function buyerIp(req: Request): string | undefined {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return ip && ip.length <= 45 ? ip : undefined
}
