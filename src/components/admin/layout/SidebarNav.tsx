"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ExternalLink } from "lucide-react"
import { ADMIN_NAV } from "./nav-items"

interface SidebarNavProps {
  onNavigate?: () => void
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href)

  return (
    <nav aria-label="Admin" className="flex flex-1 flex-col gap-1 px-3 py-4">
      {ADMIN_NAV.map(({ label, href, icon: Icon }) => {
        const active = isActive(href)
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-sm transition-colors ${
              active
                ? "bg-gold/10 text-gold"
                : "text-bone/60 hover:bg-white/5 hover:text-bone"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden />
            <span>{label}</span>
            {active && <span className="ml-auto h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden />}
          </Link>
        )
      })}

      <div className="mt-auto border-t border-ash pt-3">
        <Link
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-3 rounded-md px-3 text-sm text-bone/50 transition-colors hover:bg-white/5 hover:text-bone"
        >
          <ExternalLink className="h-4 w-4" aria-hidden />
          View Website
        </Link>
      </div>
    </nav>
  )
}
