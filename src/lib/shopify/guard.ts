import "server-only"
import { fail } from "@/lib/api/http"
import { isShopifyConfigured } from "./config"

/** 503 when the store is not connected yet (no Shopify env vars). */
export function isConfiguredOrFail(): Response | null {
  return isShopifyConfigured() ? null : fail(503, "The marketplace is not open yet.")
}
