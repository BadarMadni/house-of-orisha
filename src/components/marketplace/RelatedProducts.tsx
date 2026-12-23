import { getRelatedProducts } from "@/lib/shopify/products"
import { ProductCard } from "./ProductCard"

/** "You may also like" — Shopify's own recommendations. Hidden when empty or on error. */
export async function RelatedProducts({ handle }: { handle: string }) {
  const products = await getRelatedProducts(handle).catch(() => [])
  if (!products.length) return null

  return (
    <section aria-labelledby="related-title" className="mt-24">
      <div className="mb-10 flex items-center gap-4">
        <h2 id="related-title" className="shrink-0 font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.4em] uppercase text-gold/70">
          You May Also Like
        </h2>
        <div className="h-px flex-1 bg-gradient-to-r from-gold/20 to-transparent" />
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {products.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  )
}
