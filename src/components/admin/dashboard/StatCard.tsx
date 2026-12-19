import Link from "next/link"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: number
  sub?: string
  href: string
  icon: LucideIcon
}

export function StatCard({ label, value, sub, href, icon: Icon }: StatCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col gap-3 overflow-hidden rounded-lg border border-ash bg-charcoal p-4 transition-colors hover:border-gold/40 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.2em] text-bone/50">
          {label}
        </span>
        <Icon className="h-4 w-4 text-gold/60 transition-colors group-hover:text-gold" aria-hidden />
      </div>
      <p className="font-[family-name:var(--font-cinzel)] text-3xl font-bold text-gold sm:text-4xl">{value}</p>
      {sub && <p className="text-xs text-bone/40">{sub}</p>}
    </Link>
  )
}

export function StatCardSkeleton() {
  return <div className="h-[118px] animate-pulse rounded-lg border border-ash bg-charcoal sm:h-[134px]" />
}
