import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Package } from "lucide-react"
import { formatDate, orderStatus } from "@/lib/customer/format"
import type { OrderSummary } from "@/lib/customer/types"
import { formatMoney } from "@/lib/shopify/format"
import { StatusBadge } from "./StatusBadge"
import { cinzel } from "./ui"

/** One row in the order history; the whole card links to the order page. */
export function OrderCard({ order }: { order: OrderSummary }) {
  const [label, tone] = orderStatus(order.fulfillmentStatus, order.cancelled)
  const items = `${order.itemCount} item${order.itemCount === 1 ? "" : "s"}`

  return (
    <Link
      href={`/account/orders/${order.id}`}
      className="group flex items-center gap-4 border border-gold/15 bg-charcoal/40 p-4 transition-colors hover:border-gold/40 sm:gap-5 sm:p-5"
    >
      <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-gold/10 bg-obsidian sm:h-20 sm:w-20">
        {order.image ? (
          <Image src={order.image.url} alt={order.image.alt} fill sizes="80px" className="object-cover" />
        ) : (
          <Package className="absolute inset-0 m-auto h-6 w-6 text-gold/30" strokeWidth={1.2} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className={`${cinzel} text-base text-bone`}>Order {order.name}</span>
          <StatusBadge label={label} tone={tone} />
        </div>
        <p className="mt-1.5 text-xs text-bone/45">
          {formatDate(order.processedAt)} · {items}
        </p>
        <p className="mt-1 text-sm text-gold sm:hidden">{formatMoney(order.total)}</p>
      </div>

      <span className="hidden text-base text-gold sm:block">{formatMoney(order.total)}</span>
      <ChevronRight className="h-4 w-4 shrink-0 text-bone/30 transition-colors group-hover:text-gold" />
    </Link>
  )
}
