"use client"

import { formatMoney } from "@/lib/shopify/format"
import { useCart } from "./CartProvider"

/** Subtotal + checkout. Checkout is Shopify's hosted, PCI-compliant page. */
export function CartSummary() {
  const { cart, busy, close } = useCart()

  return (
    <footer className="border-t border-gold/15 px-5 pb-6 pt-5 sm:px-6">
      <div className="flex items-baseline justify-between">
        <span className="font-[family-name:var(--font-cinzel)] text-xs tracking-[0.25em] uppercase text-bone/60">
          Subtotal
        </span>
        <span className="text-lg text-bone">{formatMoney(cart.subtotal)}</span>
      </div>
      <p className="mt-1 text-xs text-bone/35">Shipping and taxes are calculated at checkout.</p>

      <a
        href={cart.checkoutUrl || undefined}
        aria-disabled={busy || !cart.checkoutUrl}
        className={`mt-5 block bg-gold py-4 text-center font-[family-name:var(--font-cinzel)] text-xs font-semibold tracking-[0.3em] uppercase text-obsidian transition-colors hover:bg-gold-light ${
          busy ? "pointer-events-none opacity-60" : ""
        }`}
      >
        Checkout
      </a>
      <button
        type="button"
        onClick={close}
        className="mt-3 w-full py-3 font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.25em] uppercase text-bone/50 transition-colors hover:text-gold"
      >
        Continue Shopping
      </button>
    </footer>
  )
}
