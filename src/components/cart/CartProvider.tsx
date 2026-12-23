"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { api } from "@/lib/api/client"
import { EMPTY_CART, type Cart } from "@/lib/shopify/types"

/**
 * Site-wide cart state. The browser only ever talks to /api/shopify/cart;
 * the Shopify cart id lives in an httpOnly cookie on the server side.
 */

type CartContextValue = {
  cart: Cart
  isOpen: boolean
  busy: boolean
  error: string | null
  open: () => void
  close: () => void
  addItem: (variantId: string, quantity: number) => Promise<boolean>
  updateLine: (lineId: string, quantity: number) => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>(EMPTY_CART)
  const [isOpen, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let live = true
    api<Cart>("GET", "/api/shopify/cart").then((r) => {
      if (live && r.ok) setCart(r.data)
    })
    return () => {
      live = false
    }
  }, [])

  const mutate = useCallback(async (method: "POST" | "PUT", body: Record<string, unknown>) => {
    setBusy(true)
    setError(null)
    const r = await api<Cart>(method, "/api/shopify/cart", body)
    setBusy(false)
    if (r.ok) setCart(r.data)
    else setError(r.error)
    return r.ok
  }, [])

  const addItem = useCallback(
    async (variantId: string, quantity: number) => {
      const added = await mutate("POST", { variantId, quantity })
      setOpen(true) // show the result (or the error) in the drawer
      return added
    },
    [mutate],
  )

  const updateLine = useCallback(
    async (lineId: string, quantity: number) => {
      await mutate("PUT", { lineId, quantity })
    },
    [mutate],
  )

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      isOpen,
      busy,
      error,
      open: () => setOpen(true),
      close: () => setOpen(false),
      addItem,
      updateLine,
    }),
    [cart, isOpen, busy, error, addItem, updateLine],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>")
  return ctx
}
