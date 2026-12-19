"use client"

import { Suspense, useEffect, useState, type ReactNode } from "react"
import { Menu, X } from "lucide-react"
import { SidebarNav } from "./SidebarNav"
import { SidebarBrand } from "./SidebarBrand"
import { SidebarNavFallback } from "./SidebarNavFallback"

interface AdminShellProps {
  children: ReactNode
  account: ReactNode
}

/**
 * Responsive admin frame.
 * - < lg (phones, tablets): top bar + slide-over drawer
 * - ≥ lg (laptops, desktops): fixed sidebar
 */
export function AdminShell({ children, account }: AdminShellProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <div className="min-h-dvh bg-obsidian text-bone">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-ash bg-charcoal lg:flex">
        <SidebarBrand />
        <Suspense fallback={<SidebarNavFallback />}>
          <SidebarNav />
        </Suspense>
        <div className="border-t border-ash p-3">{account}</div>
      </aside>

      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-ash bg-charcoal/95 px-4 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="-ml-2 flex h-11 w-11 items-center justify-center rounded-md text-bone/80 hover:bg-white/5"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="font-[family-name:var(--font-cinzel)] text-sm font-bold tracking-wider text-gold">
          Admin
        </span>
        <span className="w-11" aria-hidden />
      </header>

      {/* Mobile / tablet drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/70"
          />
          <aside className="absolute inset-y-0 left-0 flex w-[min(18rem,85vw)] flex-col border-r border-ash bg-charcoal">
            <div className="flex items-center justify-between pr-3">
              <SidebarBrand />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-md text-bone/70 hover:bg-white/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <Suspense fallback={<SidebarNavFallback />}>
              <SidebarNav onNavigate={() => setOpen(false)} />
            </Suspense>
            <div className="border-t border-ash p-3">{account}</div>
          </aside>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          {children}
        </div>
      </main>
    </div>
  )
}
