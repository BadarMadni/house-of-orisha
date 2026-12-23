import { isForeignOrigin } from "@/lib/api/guard"
import { fail, ok, readJson } from "@/lib/api/http"
import { shopifyRoute } from "@/lib/api/shopify-errors"
import { addToCart, createCart, fetchCart, updateCartLine, type CartResult } from "@/lib/shopify/cart"
import { buyerIp, clearCartId, readCartId, saveCartId } from "@/lib/shopify/cart-cookie"
import { isConfiguredOrFail } from "@/lib/shopify/guard"
import { EMPTY_CART } from "@/lib/shopify/types"
import { isLineId, isQuantity, isVariantId } from "@/lib/shopify/validate"

/**
 * The shopper's cart. The cart id stays in an httpOnly cookie, so these
 * endpoints take no id — a shopper can only ever touch their own cart.
 *   GET  → current cart
 *   POST → add { variantId, quantity }
 *   PUT  → change { lineId, quantity }  (quantity 0 removes the line)
 */

async function respond(r: CartResult) {
  await saveCartId(r.id)
  return ok(r.cart)
}

export function GET(req: Request) {
  return shopifyRoute(async () => {
    const id = await readCartId()
    if (!id) return ok(EMPTY_CART)
    const r = await fetchCart(id, { buyerIp: buyerIp(req) })
    if (!r) {
      await clearCartId() // expired or already checked out
      return ok(EMPTY_CART)
    }
    return ok(r.cart)
  })
}

export function POST(req: Request) {
  return shopifyRoute(async () => {
    if (isForeignOrigin(req)) return fail(403, "Cross-site request blocked")
    const blocked = isConfiguredOrFail()
    if (blocked) return blocked

    const { variantId, quantity } = await readJson(req)
    if (!isVariantId(variantId)) return fail(400, "Invalid product option")
    if (!isQuantity(quantity, 1)) return fail(400, "Quantity must be between 1 and 20")

    const opts = { buyerIp: buyerIp(req) }
    const id = await readCartId()
    const existing = id ? await fetchCart(id, opts) : null
    return respond(
      existing
        ? await addToCart(existing.id, variantId, quantity, opts)
        : await createCart(variantId, quantity, opts),
    )
  })
}

export function PUT(req: Request) {
  return shopifyRoute(async () => {
    if (isForeignOrigin(req)) return fail(403, "Cross-site request blocked")
    const blocked = isConfiguredOrFail()
    if (blocked) return blocked

    const { lineId, quantity } = await readJson(req)
    if (!isLineId(lineId)) return fail(400, "Invalid cart item")
    if (!isQuantity(quantity, 0)) return fail(400, "Quantity must be between 0 and 20")

    const id = await readCartId()
    if (!id) return fail(404, "Your cart is empty")
    return respond(await updateCartLine(id, lineId, quantity, { buyerIp: buyerIp(req) }))
  })
}
