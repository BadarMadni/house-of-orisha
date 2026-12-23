import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import type { Product } from "@/lib/shopify/types"
import { ProductPurchase } from "./ProductPurchase"
import { RelatedProducts } from "./RelatedProducts"

/** Product page shell: blurred cinematic backdrop (same style as book detail). */
export function ProductDetail({ product }: { product: Product }) {
  const backdrop = product.images[0]

  return (
    <section className="relative overflow-hidden pb-24 pt-36 sm:pt-40">
      {backdrop && (
        <div className="absolute inset-x-0 top-0 h-[90vh]">
          <Image src={backdrop.url} alt="" fill priority sizes="100vw" className="scale-110 object-cover blur-2xl" />
        </div>
      )}
      <div className="absolute inset-0 bg-obsidian/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/40 via-obsidian/80 to-obsidian" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-12">
        <Link
          href="/marketplace"
          className="mb-10 inline-flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.2em] uppercase text-gold/50 transition-colors hover:text-gold"
        >
          <span className="h-px w-4 bg-gold/30" />
          Back to Marketplace
        </Link>

        <ProductPurchase product={product} />

        <Suspense>
          <RelatedProducts handle={product.handle} />
        </Suspense>
      </div>
    </section>
  )
}
