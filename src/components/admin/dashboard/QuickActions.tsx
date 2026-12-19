import Link from "next/link"
import { Plus } from "lucide-react"

const ACTIONS = [
  { label: "Add Book", href: "/admin/books/new" },
  { label: "Add Music Track", href: "/admin/music/new" },
  { label: "Add Film", href: "/admin/films/new" },
  { label: "Add Orisha", href: "/admin/orisha/new" },
  { label: "Post Announcement", href: "/admin/announcements/new" },
  { label: "Radio Settings", href: "/admin/radio" },
]

export function QuickActions() {
  return (
    <section className="mt-8 sm:mt-10">
      <h2 className="mb-4 font-[family-name:var(--font-cinzel)] text-sm uppercase tracking-[0.25em] text-gold/70">
        Quick Actions
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ACTIONS.map((a) => (
          <Link
            key={a.href}
            href={a.href}
            className="flex min-h-12 items-center gap-3 rounded-lg border border-ash bg-charcoal/60 px-4 text-sm text-bone/80 transition-colors hover:border-gold/40 hover:text-gold"
          >
            <Plus className="h-4 w-4 text-gold" aria-hidden />
            {a.label}
          </Link>
        ))}
      </div>
    </section>
  )
}
