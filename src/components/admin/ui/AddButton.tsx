import Link from "next/link"
import { Plus } from "lucide-react"

export function AddButton({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md bg-gold px-4 text-sm font-semibold text-obsidian transition-colors hover:bg-gold-light sm:w-auto"
    >
      <Plus className="h-4 w-4" aria-hidden />
      {label}
    </Link>
  )
}
