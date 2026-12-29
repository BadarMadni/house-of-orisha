"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api/client"
import { formatDate, orderStatus } from "@/lib/customer/format"
import type { OrderDetail } from "@/lib/customer/types"
import { AccountMessage } from "./AccountMessage"
import { OrderLines } from "./OrderLines"
import { OrderShipments } from "./OrderShipments"
import { OrderTotals } from "./OrderTotals"
import { PanelSkeleton } from "./PanelSkeleton"
import { SignInPanel } from "./SignInPanel"
import { StatusBadge } from "./StatusBadge"
import { cinzel, eyebrow } from "./ui"

type State =
  | { kind: "loading" }
  | { kind: "signedOut" }
  | { kind: "error"; message: string }
  | { kind: "ready"; order: OrderDetail }

/** /account/orders/[id]: items, tracking and totals for one order. */
export function OrderDetailView({ orderId }: { orderId: string }) {
  const [state, setState] = useState<State>({ kind: "loading" })

  useEffect(() => {
    let active = true
    api<OrderDetail>("GET", `/api/account/orders/${encodeURIComponent(orderId)}`).then((res) => {
      if (!active) return
      if (res.ok) setState({ kind: "ready", order: res.data })
      else if (res.status === 401) setState({ kind: "signedOut" })
      else setState({ kind: "error", message: res.status === 404 ? "We couldn't find that order." : res.error })
    })
    return () => {
      active = false
    }
  }, [orderId])

  if (state.kind === "loading") return <PanelSkeleton rows={3} />
  if (state.kind === "signedOut") return <SignInPanel returnTo={`/account/orders/${orderId}`} />
  if (state.kind === "error") return <AccountMessage>{state.message}</AccountMessage>

  const { order } = state
  const [label, tone] = orderStatus(order.fulfillmentStatus, order.cancelled)
  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={eyebrow}>Placed {formatDate(order.processedAt)}</p>
          <h2 className={`${cinzel} mt-2 text-2xl text-bone sm:text-3xl`}>Order {order.name}</h2>
        </div>
        <div className="self-start sm:self-auto">
          <StatusBadge label={label} tone={tone} />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start">
        <div className="space-y-5">
          <OrderLines lines={order.lines} />
          <OrderShipments shipments={order.shipments} cancelled={order.cancelled} />
        </div>
        <OrderTotals order={order} />
      </div>
    </div>
  )
}
