import { fail, publicJson } from "@/lib/api/http"
import { shopifyRoute } from "@/lib/api/shopify-errors"
import { getProduct } from "@/lib/shopify/products"
import { isHandle } from "@/lib/shopify/validate"

/** GET /api/shopify/products/[handle] — one product with variants. */
export function GET(_req: Request, { params }: { params: Promise<{ handle: string }> }) {
  return shopifyRoute(async () => {
    const { handle } = await params
    const product = isHandle(handle) ? await getProduct(handle) : null
    return product ? publicJson(product) : fail(404, "Product not found")
  })
}
