"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import type { Collection } from "@/lib/shopify/types"

type Props = { collections: Collection[]; activeCollection?: string; search?: string }

const chip = "shrink-0 border px-4 py-2 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.2em] uppercase transition-colors"
const on = "border-gold bg-gold text-obsidian"
const off = "border-gold/20 text-bone/60 hover:border-gold/50 hover:text-gold"

/** Search box + collection filter. Searching looks across all collections. */
export function MarketplaceToolbar({ collections, activeCollection, search = "" }: Props) {
  const router = useRouter()
  const [text, setText] = useState(search)

  function submit(e: FormEvent) {
    e.preventDefault()
    const q = text.trim()
    router.push(q ? `/marketplace?q=${encodeURIComponent(q)}` : "/marketplace", { scroll: false })
  }

  return (
    <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <nav aria-label="Collections" className="-mx-6 overflow-x-auto px-6 lg:mx-0 lg:px-0">
        <ul className="flex gap-2">
          <li>
            <Link href="/marketplace" scroll={false} className={`${chip} block ${!activeCollection && !search ? on : off}`}>
              All
            </Link>
          </li>
          {collections.map((c) => (
            <li key={c.handle}>
              <Link
                href={`/marketplace?collection=${c.handle}`}
                scroll={false}
                aria-current={activeCollection === c.handle ? "page" : undefined}
                className={`${chip} block ${activeCollection === c.handle ? on : off}`}
              >
                {c.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <form onSubmit={submit} role="search" className="relative w-full lg:max-w-xs">
        <label htmlFor="market-search" className="sr-only">
          Search the marketplace
        </label>
        <input
          id="market-search"
          type="search"
          value={text}
          maxLength={80}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search the marketplace"
          className="w-full border border-gold/20 bg-charcoal/60 py-3 pl-4 pr-20 text-sm text-bone placeholder:text-bone/30 focus:border-gold/60 focus:outline-none"
        />
        {text && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setText("")}
            className="absolute right-10 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center text-bone/40 hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <button
          type="submit"
          aria-label="Search"
          className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-gold/70 hover:text-gold"
        >
          <Search className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}
