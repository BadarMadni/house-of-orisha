"use client"

import { ShoppingBag } from "lucide-react"
import { useCart } from "./CartProvider"

/** Header bag icon with item-count badge; opens the cart drawer. */
export function CartButton() {
  const { cart, open } = useCart()
  const count = cart.totalQuantity
  const label = count ? `Open cart, ${count} item${count === 1 ? "" : "s"}` : "Open cart"

  return (
    <button
      type="button"
      onClick={open}
      aria-label={label}
      className="relative z-50 flex h-10 w-10 items-center justify-center text-bone/70 transition-colors hover:text-gold"
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold leading-none text-obsidian">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  )
}
