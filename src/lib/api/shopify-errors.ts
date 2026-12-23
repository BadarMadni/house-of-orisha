import "server-only"
import { connection } from "next/server"
import { unstable_rethrow } from "next/navigation"
import { handleErrors } from "./guard"
import { BadRequest, fail } from "./http"
import { CartUserError } from "@/lib/shopify/client"

const UNAVAILABLE = "The store is unavailable right now. Please try again shortly."

/**
 * Wraps every /api/shopify handler: always per-request (never baked in at
 * build time) and JSON errors. These routes do nothing but talk to Shopify,
 * so any unexpected failure is reported as 502 "store unavailable".
 * (Errors from cached loaders lose their class in production, so we
 * cannot rely on instanceof ShopifyError here.) Details are logged only.
 */
export async function shopifyRoute(run: () => Promise<Response>) {
  await connection()
  return handleErrors(async () => {
    try {
      return await run()
    } catch (e) {
      unstable_rethrow(e)
      if (e instanceof BadRequest) throw e // 400 / 413 / 415 from readJson
      // Shopify's own cart messages (e.g. "only 2 left") are meant for shoppers
      if (e instanceof CartUserError) return fail(422, e.message)
      console.error("[shopify]", e instanceof Error ? e.message : e)
      return fail(502, UNAVAILABLE)
    }
  })
}
