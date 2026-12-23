/** Placeholder tiles while the first page loads. */
export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div aria-hidden className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="animate-pulse bg-charcoal/40">
          <div className="aspect-square bg-smoke" />
          <div className="space-y-3 p-4">
            <div className="h-3 w-3/4 bg-ash/60" />
            <div className="h-3 w-1/3 bg-ash/40" />
            <div className="h-9 bg-ash/30" />
          </div>
        </div>
      ))}
    </div>
  )
}
