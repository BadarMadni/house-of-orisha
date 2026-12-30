import Image from "next/image"
import type { OrderLine } from "@/lib/customer/types"
import { formatMoney } from "@/lib/shopify/format"
import { card, eyebrow } from "./ui"

/** Items in an order. */
export function OrderLines({ lines }: { lines: OrderLine[] }) {
  return (
    <section className={card}>
      <h3 className={eyebrow}>Items</h3>
      <ul className="mt-4 divide-y divide-gold/10">
        {lines.map((line, i) => (
          <li key={i} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-gold/10 bg-obsidian">
              {line.image && (
                <Image src={line.image.url} alt={line.image.alt} fill sizes="64px" className="object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm text-bone">{line.title}</p>
              <p className="mt-1 text-xs text-bone/45">
                {line.variantTitle ? `${line.variantTitle} · ` : ""}Qty {line.quantity}
              </p>
            </div>
            {line.total && <span className="shrink-0 text-sm text-bone/80">{formatMoney(line.total)}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
