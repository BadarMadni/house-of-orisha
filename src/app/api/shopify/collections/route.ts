import { publicJson } from "@/lib/api/http"
import { shopifyRoute } from "@/lib/api/shopify-errors"
import { getCollections } from "@/lib/shopify/products"

/** GET /api/shopify/collections — filter options for the marketplace. */
export function GET() {
  return shopifyRoute(async () => publicJson(await getCollections()))
}
