"use client"

import type { Product } from "@/lib/shopify/types"
import { isValueAvailable, type Selection } from "@/lib/shopify/variants"

type Props = { product: Product; selection: Selection; onChange: (next: Selection) => void }

/** One row of buttons per option (Size, Colour …). Sold-out values are struck through. */
export function VariantSelector({ product, selection, onChange }: Props) {
  return (
    <div className="space-y-6">
      {product.options.map((option) => (
        <fieldset key={option.name}>
          <legend className="mb-3 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.3em] uppercase text-bone/50">
            {option.name}: <span className="text-gold">{selection[option.name]}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const active = selection[option.name] === value
              const available = isValueAvailable(product, selection, option.name, value)
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...selection, [option.name]: value })}
                  className={`min-h-11 min-w-11 border px-4 text-sm transition-colors ${
                    active ? "border-gold bg-gold/10 text-gold" : "border-gold/20 text-bone/70 hover:border-gold/50"
                  } ${available ? "" : "text-bone/25 line-through decoration-bone/30"}`}
                >
                  {value}
                  {!available && <span className="sr-only"> (sold out)</span>}
                </button>
              )
            })}
          </div>
        </fieldset>
      ))}
    </div>
  )
}
