import { ExternalLink } from "lucide-react"
import { formatDate, shipmentStatus } from "@/lib/customer/format"
import type { Shipment } from "@/lib/customer/types"
import { StatusBadge } from "./StatusBadge"
import { card, eyebrow } from "./ui"

/** Shipping status and carrier tracking links. */
export function OrderShipments({ shipments, cancelled }: { shipments: Shipment[]; cancelled: boolean }) {
  return (
    <section className={card}>
      <h3 className={eyebrow}>Shipping &amp; Tracking</h3>
      {shipments.length === 0 ? (
        <p className="mt-4 text-sm text-bone/50">
          {cancelled
            ? "This order was cancelled."
            : "We're preparing your order. Tracking details appear here once it ships."}
        </p>
      ) : (
        <ul className="mt-4 space-y-5">
          {shipments.map((s, i) => {
            const [label, tone] = shipmentStatus(s.shipmentStatus)
            return (
              <li key={i} className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge label={label} tone={tone} />
                  <span className="text-xs text-bone/45">Shipped {formatDate(s.createdAt)}</span>
                </div>
                {s.estimatedDeliveryAt && (
                  <p className="text-xs text-bone/50">Estimated delivery: {formatDate(s.estimatedDeliveryAt)}</p>
                )}
                {s.tracking.map((t, j) => (
                  <p key={j} className="flex flex-wrap items-center gap-x-2 text-sm text-bone/70">
                    <span>{[t.company, t.number].filter(Boolean).join(" · ") || "Tracking"}</span>
                    {t.url && (
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-gold underline-offset-4 hover:underline"
                      >
                        Track package <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </p>
                ))}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
