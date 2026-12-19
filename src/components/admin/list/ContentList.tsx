import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { Pencil } from "lucide-react"
import { StatusBadge, type Badge } from "./StatusBadge"

export interface ContentItem {
  id: string
  title: string
  subtitle?: string | null
  image?: string | null
  icon?: ReactNode
  badges: Badge[]
  editHref: string
  extra?: ReactNode
  deleteButton: ReactNode
}

/** Card list on phones, compact rows on tablet/desktop. */
export function ContentList({ items }: { items: ContentItem[] }) {
  return (
    <ul className="divide-y divide-ash overflow-hidden rounded-lg border border-ash bg-charcoal/50">
      {items.map((item) => (
        <li key={item.id} className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <div className="relative flex h-16 w-12 shrink-0 items-center justify-center overflow-hidden rounded border border-ash bg-obsidian">
              {item.image ? (
                <Image src={item.image} alt="" fill sizes="48px" className="object-contain" />
              ) : (
                item.icon
              )}
            </div>
            <div className="min-w-0 flex-1">
              <Link
                href={item.editHref}
                className="block truncate font-medium text-bone transition-colors hover:text-gold"
              >
                {item.title}
              </Link>
              {item.subtitle && <p className="truncate text-xs text-bone/50">{item.subtitle}</p>}
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {item.badges.map((b) => <StatusBadge key={b.label} {...b} />)}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-1 border-t border-ash pt-2 sm:border-0 sm:pt-0">
            {item.extra}
            <Link
              href={item.editHref}
              className="inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm text-bone/70 transition-colors hover:bg-white/5 hover:text-gold"
            >
              <Pencil className="h-4 w-4" aria-hidden /> Edit
            </Link>
            {item.deleteButton}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function ListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-px overflow-hidden rounded-lg border border-ash">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-24 animate-pulse bg-charcoal/60" />
      ))}
    </div>
  )
}

export function EmptyState({ message, action }: { message: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-ash px-6 py-16 text-center">
      <p className="text-sm text-bone/50">{message}</p>
      {action}
    </div>
  )
}
