"use client"

import Image from "next/image"
import Link from "next/link"
import { CornerFrame } from "@/components/ui/CornerFrame"
import type { ProductCard as Card } from "@/lib/shopify/types"
import { AddToCartButton } from "./AddToCartButton"
import { Price } from "./Price"

/** Grid tile: image, title, price and quick add (or "choose options"). */
export function ProductCard({ product }: { product: Card }) {
  const href = `/marketplace/${product.handle}`

  return (
    <CornerFrame className="group flex h-full flex-col bg-charcoal/40" cornerSize={16}>
      <Link href={href} className="block">
        <div className="relative aspect-square overflow-hidden bg-smoke">
          {product.image && (
            <Image
              src={product.image.url}
              alt={product.image.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          {!product.availableForSale && (
            <span className="absolute left-3 top-3 bg-obsidian/85 px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase text-bone/70">
              Sold Out
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
        <Link href={href} className="min-w-0">
          <h3 className="line-clamp-2 font-[family-name:var(--font-cinzel)] text-xs font-bold leading-snug text-bone transition-colors group-hover:text-gold sm:text-sm">
            {product.title}
          </h3>
        </Link>
        <Price price={product.price} className="text-sm" />

        <div className="mt-auto">
          {product.singleVariantId ? (
            <AddToCartButton variantId={product.singleVariantId} available={product.availableForSale} size="sm" />
          ) : (
            <Link
              href={href}
              className="block border border-gold/40 py-3 text-center font-[family-name:var(--font-cinzel)] text-[10px] font-semibold tracking-[0.25em] uppercase text-gold transition-colors hover:bg-gold hover:text-obsidian"
            >
              Choose Options
            </Link>
          )}
        </div>
      </div>
    </CornerFrame>
  )
}
