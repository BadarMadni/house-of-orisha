"use client"

import { useEffect, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import { useCart } from "./CartProvider"
import { CartLineItem } from "./CartLineItem"
import { CartSummary } from "./CartSummary"
import { CartEmpty } from "./CartEmpty"

/**
 * Cart drawer on the right edge. Fades in (client rule: no horizontal
 * slide animations). Esc / backdrop click closes; page scroll is locked.
 */
export function CartDrawer() {
  const { cart, isOpen, close, error } = useCart()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    document.addEventListener("keydown", onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener("keydown", onKey)
    }
  }, [isOpen, close])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close cart"
            tabIndex={-1}
            onClick={close}
            className="absolute inset-0 h-full w-full cursor-default bg-obsidian/70 backdrop-blur-sm"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-gold/15 bg-charcoal shadow-2xl shadow-black/60"
          >
            <header className="flex items-center justify-between border-b border-gold/10 px-5 py-5 sm:px-6">
              <h2
                id="cart-title"
                className="font-[family-name:var(--font-cinzel)] text-sm tracking-[0.3em] uppercase text-gold"
              >
                Your Cart {cart.totalQuantity > 0 && <span className="text-bone/40">({cart.totalQuantity})</span>}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close cart"
                className="flex h-10 w-10 items-center justify-center text-bone/60 transition-colors hover:text-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </header>

            {error && (
              <p role="alert" className="mx-5 mt-4 border border-crimson/40 bg-blood/20 px-4 py-3 text-sm text-bone/80 sm:mx-6">
                {error}
              </p>
            )}

            {cart.lines.length === 0 ? (
              <CartEmpty onBrowse={close} />
            ) : (
              <>
                <ul className="flex-1 divide-y divide-gold/10 overflow-y-auto overscroll-contain px-5 sm:px-6">
                  {cart.lines.map((line) => (
                    <CartLineItem key={line.id} line={line} />
                  ))}
                </ul>
                <CartSummary />
              </>
            )}
          </aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
