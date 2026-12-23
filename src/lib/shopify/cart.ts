import "server-only"
import { assertNoUserErrors, shopifyFetch } from "./client"
import { toCart, type RawCart } from "./normalize"
import { CART_ADD, CART_CREATE, CART_QUERY, CART_REMOVE, CART_UPDATE } from "./queries"
import type { Cart } from "./types"

/**
 * Shopify Cart API wrappers. Never cached — a cart belongs to one shopper.
 * Each call returns the raw cart id (for the cookie) plus the clean cart.
 */

type Mutation = { cart: RawCart | null; userErrors: { message: string }[] }
export type CartResult = { id: string; cart: Cart }
type Opts = { buyerIp?: string }

function result(raw: RawCart | null): CartResult | null {
  return raw ? { id: raw.id, cart: toCart(raw) } : null
}

function fromMutation(m: Mutation): CartResult {
  assertNoUserErrors(m.userErrors)
  const r = result(m.cart)
  if (!r) throw new Error("Shopify returned no cart")
  return r
}

/** null when the cart expired or was already checked out. */
export async function fetchCart(id: string, opts: Opts = {}): Promise<CartResult | null> {
  const d = await shopifyFetch<{ cart: RawCart | null }>(CART_QUERY, { id }, opts)
  return result(d.cart)
}

export async function createCart(variantId: string, quantity: number, opts: Opts = {}) {
  const d = await shopifyFetch<{ cartCreate: Mutation }>(
    CART_CREATE,
    { lines: [{ merchandiseId: variantId, quantity }] },
    opts,
  )
  return fromMutation(d.cartCreate)
}

export async function addToCart(id: string, variantId: string, quantity: number, opts: Opts = {}) {
  const d = await shopifyFetch<{ cartLinesAdd: Mutation }>(
    CART_ADD,
    { id, lines: [{ merchandiseId: variantId, quantity }] },
    opts,
  )
  return fromMutation(d.cartLinesAdd)
}

export async function updateCartLine(id: string, lineId: string, quantity: number, opts: Opts = {}) {
  if (quantity === 0) {
    const d = await shopifyFetch<{ cartLinesRemove: Mutation }>(CART_REMOVE, { id, lineIds: [lineId] }, opts)
    return fromMutation(d.cartLinesRemove)
  }
  const d = await shopifyFetch<{ cartLinesUpdate: Mutation }>(
    CART_UPDATE,
    { id, lines: [{ id: lineId, quantity }] },
    opts,
  )
  return fromMutation(d.cartLinesUpdate)
}
