import { formatMoney } from "@/lib/shopify/format"
import type { Money } from "@/lib/shopify/types"

/** Price with an optional struck-through "was" price. */
export function Price({ price, compareAt, className = "" }: { price: Money; compareAt?: Money | null; className?: string }) {
  const onSale = compareAt && Number(compareAt.amount) > Number(price.amount)
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 ${className}`}>
      <span className="text-gold">{formatMoney(price)}</span>
      {onSale && (
        <span className="text-[0.85em] text-bone/35 line-through">
          <span className="sr-only">Was </span>
          {formatMoney(compareAt)}
        </span>
      )}
    </p>
  )
}
