import "server-only"
import { getAuthEndpoints } from "./discovery"

const TIMEOUT_MS = 10_000

/** The access token was rejected — the customer must sign in again. */
export class CustomerAuthError extends Error {
  name = "CustomerAuthError"
}

/** A problem Shopify reports about the customer's input (safe to show). */
export class CustomerInputError extends Error {
  name = "CustomerInputError"
}

type GraphQLResponse<T> = { data?: T; errors?: { message: string; extensions?: { code?: string } }[] }

/** One GraphQL call to the Customer Account API with the customer's own token. */
export async function customerFetch<T>(token: string, query: string, variables: Record<string, unknown> = {}) {
  const { graphql } = await getAuthEndpoints()
  const res = await fetch(graphql, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: token },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  })
  if (res.status === 401 || res.status === 403) throw new CustomerAuthError("Token rejected")
  if (!res.ok) throw new Error(`Customer API responded ${res.status}`)

  const json = (await res.json()) as GraphQLResponse<T>
  if (json.errors?.some((e) => e.extensions?.code === "UNAUTHORIZED")) throw new CustomerAuthError("Unauthorized")
  if (json.errors?.length) throw new Error(`Customer API error: ${json.errors.map((e) => e.message).join("; ")}`)
  if (!json.data) throw new Error("Customer API returned no data")
  return json.data
}

export function assertNoUserErrors(errors: { message: string }[] | undefined) {
  if (errors?.length) throw new CustomerInputError(errors[0].message)
}
