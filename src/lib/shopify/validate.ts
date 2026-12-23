import "server-only"

/**
 * Input rules for everything a shopper can send us. Anything that does
 * not match is rejected before it ever reaches Shopify.
 */

export const PAGE_SIZE = 12
export const MAX_LINE_QUANTITY = 20

const HANDLE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const CURSOR = /^[A-Za-z0-9+/=_-]{1,300}$/
const VARIANT_ID = /^gid:\/\/shopify\/ProductVariant\/\d{1,20}$/
const LINE_ID = /^gid:\/\/shopify\/CartLine\/[A-Za-z0-9-]{1,80}(\?cart=[A-Za-z0-9_-]{1,120})?$/
const CART_ID = /^gid:\/\/shopify\/Cart\/[A-Za-z0-9_-]{1,120}(\?key=[A-Za-z0-9]{1,80})?$/

export const isHandle = (v: unknown): v is string => typeof v === "string" && v.length <= 120 && HANDLE.test(v)
export const isCursor = (v: unknown): v is string => typeof v === "string" && CURSOR.test(v)
export const isVariantId = (v: unknown): v is string => typeof v === "string" && VARIANT_ID.test(v)
export const isLineId = (v: unknown): v is string => typeof v === "string" && LINE_ID.test(v)
export const isCartId = (v: unknown): v is string => typeof v === "string" && CART_ID.test(v)

export function isQuantity(v: unknown, min: number): v is number {
  return typeof v === "number" && Number.isInteger(v) && v >= min && v <= MAX_LINE_QUANTITY
}

/**
 * Search text: trimmed, max 80 chars, and limited to letters, numbers,
 * spaces and a few punctuation marks (no search-syntax operators).
 */
export function cleanSearch(v: string | null | undefined): string {
  if (!v) return ""
  return v
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}\s'&.-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80)
}
