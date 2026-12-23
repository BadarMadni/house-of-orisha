import { unstable_rethrow } from "next/navigation"
import { isShopifyConfigured } from "@/lib/shopify/config"
import { getCollections, getProducts } from "@/lib/shopify/products"
import { cleanSearch, isHandle } from "@/lib/shopify/validate"
import { MarketplaceNotice } from "./MarketplaceNotice"
import { MarketplaceToolbar } from "./MarketplaceToolbar"
import { ProductGrid } from "./ProductGrid"

type Search = Promise<Record<string, string | string[] | undefined>>
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)

/** Reads ?q= / ?collection=, loads the first page on the server. */
export async function MarketplaceResults({ searchParams }: { searchParams: Search }) {
  if (!isShopifyConfigured()) {
    return (
      <MarketplaceNotice
        title="The Marketplace Opens Soon"
        message="Apparel, art and treasures from the House of Orisha are on their way. Please check back shortly."
      />
    )
  }

  const params = await searchParams
  const search = cleanSearch(first(params.q)) || undefined
  const rawCollection = first(params.collection)
  const collection = !search && isHandle(rawCollection) ? rawCollection : undefined

  let data: Awaited<ReturnType<typeof loadFirstPage>>
  try {
    data = await loadFirstPage(search, collection)
  } catch (e) {
    unstable_rethrow(e)
    console.error("[marketplace]", e instanceof Error ? e.message : e)
    return (
      <MarketplaceNotice
        title="The Marketplace Is Resting"
        message="We could not reach the store just now. Please refresh the page in a moment."
      />
    )
  }

  const { collections, page } = data
  const activeTitle = collections.find((c) => c.handle === collection)?.title

  return (
    <>
      <MarketplaceToolbar key={search ?? ""} collections={collections} activeCollection={collection} search={search} />
      {search && (
        <p className="mb-6 text-sm text-bone/50" aria-live="polite">
          Results for <span className="text-gold">&ldquo;{search}&rdquo;</span>
        </p>
      )}
      {page.products.length ? (
        <ProductGrid key={`${search}|${collection}`} initial={page} search={search} collection={collection} />
      ) : (
        <MarketplaceNotice
          title="Nothing Found"
          message={
            search
              ? "No products match your search. Try a different word."
              : `There are no products in ${activeTitle ?? "this collection"} yet.`
          }
          showReset
        />
      )}
    </>
  )
}

async function loadFirstPage(search?: string, collection?: string) {
  const [collections, page] = await Promise.all([getCollections(), getProducts({ search, collection })])
  return { collections, page }
}
