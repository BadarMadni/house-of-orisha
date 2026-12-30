import { paymentLabel } from "@/lib/customer/format"
import type { Money, OrderDetail } from "@/lib/customer/types"
import { formatMoney } from "@/lib/shopify/format"
import { card, eyebrow } from "./ui"

function Row({ label, money, strong }: { label: string; money: Money | null; strong?: boolean }) {
  if (!money) return null
  return (
    <div
      className={`flex justify-between gap-4 ${strong ? "border-t border-gold/15 pt-3 text-base text-bone" : "text-bone/60"}`}
    >
      <dt>{label}</dt>
      <dd className={strong ? "text-gold" : undefined}>{formatMoney(money)}</dd>
    </div>
  )
}

/** Price summary and delivery address. */
export function OrderTotals({ order }: { order: OrderDetail }) {
  const refunded = Number(order.refunded.amount) > 0 ? order.refunded : null
  return (
    <section className={card}>
      <h3 className={eyebrow}>Summary</h3>
      <dl className="mt-4 space-y-2 text-sm">
        <Row label="Subtotal" money={order.subtotal} />
        <Row label="Shipping" money={order.shipping} />
        <Row label="Tax" money={order.tax} />
        <Row label="Total" money={order.total} strong />
        <Row label="Refunded" money={refunded} />
      </dl>
      {order.financialStatus && (
        <p className="mt-3 text-xs text-bone/40">Payment: {paymentLabel(order.financialStatus)}</p>
      )}

      {order.shippingAddress.length > 0 && (
        <div className="mt-6 border-t border-gold/10 pt-5">
          <h3 className={eyebrow}>Delivering To</h3>
          <address className="mt-3 space-y-0.5 text-sm not-italic leading-relaxed text-bone/65">
            {order.shippingAddress.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </address>
        </div>
      )}
    </section>
  )
}
