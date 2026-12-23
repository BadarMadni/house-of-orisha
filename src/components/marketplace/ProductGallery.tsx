"use client"

import { useState } from "react"
import Image from "next/image"
import { CornerFrame } from "@/components/ui/CornerFrame"
import type { ShopImage } from "@/lib/shopify/types"

type Props = { images: ShopImage[]; title: string; activeUrl?: string }

/** Main image + thumbnail strip. A chosen variant's photo takes over the main slot. */
export function ProductGallery({ images, title, activeUrl }: Props) {
  const [picked, setPicked] = useState(0)
  const variantIndex = activeUrl ? images.findIndex((i) => i.url === activeUrl) : -1
  const [lastVariantIndex, setLastVariantIndex] = useState(variantIndex)
  // Variant changed → jump to its photo (adjusting state during render, no effect needed)
  if (variantIndex !== lastVariantIndex) {
    setLastVariantIndex(variantIndex)
    if (variantIndex >= 0) setPicked(variantIndex)
  }
  const main = images[picked] ?? images[0]

  return (
    <div>
      <CornerFrame className="relative aspect-square overflow-hidden bg-smoke shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
        {main ? (
          <Image key={main.url} src={main.url} alt={main.alt} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-bone/30">{title}</div>
        )}
      </CornerFrame>

      {images.length > 1 && (
        <ul className="mt-4 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {images.map((img, i) => (
            <li key={img.url}>
              <button
                type="button"
                onClick={() => setPicked(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-current={i === picked}
                className={`relative block aspect-square w-full overflow-hidden border transition-colors ${
                  i === picked ? "border-gold" : "border-gold/10 opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={img.url} alt="" fill sizes="100px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
