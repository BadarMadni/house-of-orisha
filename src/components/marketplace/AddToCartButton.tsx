"use client"

import { useState } from "react"
import { LoaderCircle } from "lucide-react"
import { useCart } from "@/components/cart/CartProvider"

type Props = {
  variantId: string | null
  quantity?: number
  available: boolean
  size?: "sm" | "lg"
}

/** Gold CTA. Disabled while sold out, while no option is chosen, or mid-request. */
export function AddToCartButton({ variantId, quantity = 1, available, size = "lg" }: Props) {
  const { addItem, busy } = useCart()
  const [adding, setAdding] = useState(false)
  const disabled = !variantId || !available || busy

  async function add() {
    if (!variantId) return
    setAdding(true)
    await addItem(variantId, quantity)
    setAdding(false)
  }

  const label = !available ? "Sold Out" : !variantId ? "Select Options" : "Add to Cart"
  const sizing = size === "lg" ? "py-4 text-xs tracking-[0.3em]" : "py-3 text-[10px] tracking-[0.25em]"

  return (
    <button
      type="button"
      onClick={add}
      disabled={disabled}
      className={`flex w-full items-center justify-center gap-2 bg-gold font-[family-name:var(--font-cinzel)] font-semibold uppercase text-obsidian transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:bg-ash disabled:text-bone/40 ${sizing}`}
    >
      {adding && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
      {adding ? "Adding…" : label}
    </button>
  )
}
