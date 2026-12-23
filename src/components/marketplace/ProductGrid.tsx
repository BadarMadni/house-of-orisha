"use client"

import { useState } from "react"
import { LoaderCircle } from "lucide-react"
import { api } from "@/lib/api/client"
import type { ProductPage } from "@/lib/shopify/types"
import { ProductCard } from "./ProductCard"

type Props = { initial: ProductPage; search?: string; collection?: string }

/**
 * First page is rendered on the server; "Load more" fetches the next page
 * from /api/shopify/products with Shopify's cursor.
 */
export function ProductGrid({ initial, search, collection }: Props) {
  const [page, setPage] = useState(initial)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadMore() {
    if (!page.endCursor) return
    setLoading(true)
    setError(null)
    const qs = new URLSearchParams({ after: page.endCursor })
    if (search) qs.set("q", search)
    if (collection) qs.set("collection", collection)
    const r = await api<ProductPage>("GET", `/api/shopify/products?${qs}`)
    setLoading(false)
    if (!r.ok) return setError(r.error)
    setPage((prev) => ({ ...r.data, products: [...prev.products, ...r.data.products] }))
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
        {page.products.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>

      {error && (
        <p role="alert" className="mt-8 text-center text-sm text-crimson">
          {error}
        </p>
      )}

      {page.hasNextPage && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className="flex items-center gap-2 border border-gold/40 px-8 py-3.5 font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.25em] uppercase text-gold transition-colors hover:bg-gold hover:text-obsidian disabled:opacity-60"
          >
            {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
            {loading ? "Loading…" : "Load More"}
          </button>
        </div>
      )}
    </>
  )
}
