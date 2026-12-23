/** Small availability line under the price. */
export function StockBadge({ available }: { available: boolean }) {
  return (
    <p className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase">
      <span className={`h-1.5 w-1.5 rounded-full ${available ? "bg-emerald-500" : "bg-crimson"}`} aria-hidden />
      <span className={available ? "text-bone/60" : "text-crimson"}>{available ? "In Stock" : "Sold Out"}</span>
    </p>
  )
}
