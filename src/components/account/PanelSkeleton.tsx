/** Loading placeholder for account panels. */
export function PanelSkeleton({ rows = 2 }: { rows?: number }) {
  return (
    <div className="space-y-3" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} aria-hidden="true" className="h-24 animate-pulse border border-gold/10 bg-charcoal/40" />
      ))}
    </div>
  )
}
