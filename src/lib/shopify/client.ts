import "server-only"
import { getShopifyConfig } from "./config"

const TIMEOUT_MS = 10_000

/** A Shopify failure that is safe to log; the message never reaches users. */
export class ShopifyError extends Error {
  name = "ShopifyError"
}

type GraphQLResponse<T> = {
  data?: T
  errors?: { message: string }[]
}

/**
 * POSTs one GraphQL operation to the Storefront API.
 * Variables are always sent separately from the query text, so user
 * input can never change the shape of a query.
 */
export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  opts: { buyerIp?: string } = {},
): Promise<T> {
  const { endpoint, headers, usesPrivateToken } = getShopifyConfig()
  const extra: Record<string, string> = {}
  // With a private token Shopify rate-limits per buyer IP, so pass it along
  if (usesPrivateToken && opts.buyerIp) extra["Shopify-Storefront-Buyer-IP"] = opts.buyerIp

  let res: Response
  try {
    res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", ...headers, ...extra },
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store", // caching is done by our own "use cache" loaders
    })
  } catch (e) {
    throw new ShopifyError(`Shopify request failed: ${(e as Error).name}`)
  }

  if (!res.ok) throw new ShopifyError(`Shopify responded ${res.status}`)

  const json = (await res.json()) as GraphQLResponse<T>
  if (json.errors?.length) {
    throw new ShopifyError(`Shopify GraphQL error: ${json.errors.map((e) => e.message).join("; ")}`)
  }
  if (!json.data) throw new ShopifyError("Shopify returned no data")
  return json.data
}

/** Throws when a cart mutation reports userErrors (e.g. sold out). */
export function assertNoUserErrors(errors: { message: string }[] | undefined) {
  if (errors?.length) throw new CartUserError(errors[0].message)
}

/** A cart problem that IS safe to show to the shopper. */
export class CartUserError extends Error {
  name = "CartUserError"
}
