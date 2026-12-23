"use client"

import { useState } from "react"
import type { Product } from "@/lib/shopify/types"
import { findVariant, hasRealOptions, initialSelection } from "@/lib/shopify/variants"
import { AddToCartButton } from "./AddToCartButton"
import { Price } from "./Price"
import { ProductGallery } from "./ProductGallery"
import { QuantityControl } from "./QuantityControl"
import { StockBadge } from "./StockBadge"
import { VariantSelector } from "./VariantSelector"

/** Gallery + buy box. Holds the chosen options so the photo follows the variant. */
export function ProductPurchase({ product }: { product: Product }) {
  const [selection, setSelection] = useState(() => initialSelection(product))
  const [quantity, setQuantity] = useState(1)
  const variant = findVariant(product, selection)
  const available = Boolean(variant?.availableForSale)

  return (
    <div className="grid gap-10 md:grid-cols-2 md:items-start lg:gap-16">
      <ProductGallery images={product.images} title={product.title} activeUrl={variant?.image?.url} />

      <div>
        <h1 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold leading-tight text-bone md:text-4xl lg:text-5xl">
          {product.title}
        </h1>
        <Price price={variant?.price ?? product.price} compareAt={variant?.compareAtPrice} className="mt-4 text-2xl" />
        <div className="mt-3">
          <StockBadge available={available} />
        </div>
        <div className="my-8 h-px w-16 bg-gradient-to-r from-gold/50 to-transparent" />

        {hasRealOptions(product) && (
          <div className="mb-8">
            <VariantSelector product={product} selection={selection} onChange={setSelection} />
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
          <QuantityControl value={quantity} onChange={setQuantity} disabled={!available} />
          <div className="flex-1">
            <AddToCartButton variantId={variant?.id ?? null} quantity={quantity} available={available} />
          </div>
        </div>

        {product.description && (
          <p className="mt-10 whitespace-pre-line text-sm leading-relaxed text-bone/55 md:text-base">
            {product.description}
          </p>
        )}
      </div>
    </div>
  )
}
