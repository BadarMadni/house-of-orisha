"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { api } from "@/lib/api/client"
import type { OrderPage } from "@/lib/customer/types"
import { AccountMessage } from "./AccountMessage"
import { OrderCard } from "./OrderCard"
import { PanelSkeleton } from "./PanelSkeleton"
import { cinzel, outlineButton } from "./ui"

type Props = { onSignedOut: () => void }

/** Order history, newest first, 10 at a time. */
export function OrdersPanel({ onSignedOut }: Props) {
  const [page, setPage] = useState<OrderPage | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loadingMore, setLoadingMore] = useState(false)

  async function load(after?: string) {
    const url = after ? `/api/account/orders?after=${encodeURIComponent(after)}` : "/api/account/orders"
    const res = await api<OrderPage>("GET", url)
    if (res.ok) {
      setError(null)
      setPage((prev) => (after && prev ? { ...res.data, orders: [...prev.orders, ...res.data.orders] } : res.data))
    } else if (res.status === 401) onSignedOut()
    else setError(res.error)
  }

  useEffect(() => {
    let active = true
    api<OrderPage>("GET", "/api/account/orders").then((res) => {
      if (!active) return
      if (res.ok) setPage(res.data)
      else if (res.status === 401) onSignedOut()
      else setError(res.error)
    })
    return () => {
      active = false
    }
  }, [onSignedOut])

  async function loadMore() {
    if (!page?.endCursor) return
    setLoadingMore(true)
    await load(page.endCursor)
    setLoadingMore(false)
  }

  if (error && !page) return <AccountMessage>{error}</AccountMessage>
  if (!page) return <PanelSkeleton rows={3} />

  if (!page.orders.length) {
    return (
      <div className="border border-gold/15 bg-charcoal/40 px-6 py-14 text-center">
        <p className={`${cinzel} text-lg text-bone`}>No Orders Yet</p>
        <p className="mt-2 text-sm text-bone/45">When you buy from the Marketplace, your orders appear here.</p>
        <Link href="/marketplace" className={`${outlineButton} mt-6`}>
          Browse the Marketplace
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {page.orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
      {error && <AccountMessage>{error}</AccountMessage>}
      {page.hasNextPage && (
        <div className="pt-4 text-center">
          <button type="button" onClick={loadMore} disabled={loadingMore} className={outlineButton}>
            {loadingMore ? "Loading…" : "Load More Orders"}
          </button>
        </div>
      )}
    </div>
  )
}
