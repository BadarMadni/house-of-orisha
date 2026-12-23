"use client"

import Image from "next/image"
import Link from "next/link"
import { formatMoney } from "@/lib/shopify/format"
import type { CartLine } from "@/lib/shopify/types"
import { useCart } from "./CartProvider"
import { QuantityControl } from "@/components/marketplace/QuantityControl"

const DEFAULT_TITLE = "Default Title" // Shopify's name for "no options"

export function CartLineItem({ line }: { line: CartLine }) {
  const { updateLine, busy, close } = useCart()

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/marketplace/${line.productHandle}`}
        onClick={close}
        className="relative h-24 w-20 shrink-0 overflow-hidden border border-gold/10 bg-smoke"
      >
        {line.image && (
          <Image src={line.image.url} alt={line.image.alt} fill sizes="80px" className="object-cover" />
        )}
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/marketplace/${line.productHandle}`}
              onClick={close}
              className="line-clamp-2 font-[family-name:var(--font-cinzel)] text-sm text-bone transition-colors hover:text-gold"
            >
              {line.productTitle}
            </Link>
            {line.variantTitle !== DEFAULT_TITLE && (
              <p className="mt-1 text-xs text-bone/40">{line.variantTitle}</p>
            )}
          </div>
          <p className="shrink-0 text-sm text-gold">{formatMoney(line.total)}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityControl
            value={line.quantity}
            min={1}
            disabled={busy}
            onChange={(q) => updateLine(line.id, q)}
            size="sm"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => updateLine(line.id, 0)}
            className="text-[11px] tracking-[0.15em] uppercase text-bone/40 underline-offset-4 transition-colors hover:text-crimson hover:underline disabled:opacity-40"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}
