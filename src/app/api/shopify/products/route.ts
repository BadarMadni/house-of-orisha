import { fail, publicJson } from "@/lib/api/http"
import { shopifyRoute } from "@/lib/api/shopify-errors"
import { getProducts } from "@/lib/shopify/products"
import { cleanSearch, isCursor, isHandle } from "@/lib/shopify/validate"

/** GET /api/shopify/products?q=&collection=&after= — one page of products. */
export function GET(req: Request) {
  return shopifyRoute(async () => {
    const params = new URL(req.url).searchParams
    const search = cleanSearch(params.get("q")) || undefined
    const collection = params.get("collection") || undefined
    const after = params.get("after") || undefined

    if (collection && !isHandle(collection)) return fail(400, "Invalid collection")
    if (after && !isCursor(after)) return fail(400, "Invalid page cursor")

    return publicJson(await getProducts({ search, collection, after }))
  })
}
