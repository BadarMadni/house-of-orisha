import Link from "next/link"
import { ShoppingBag } from "lucide-react"

export function CartEmpty({ onBrowse }: { onBrowse: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <ShoppingBag className="h-10 w-10 text-gold/30" strokeWidth={1} />
      <p className="mt-6 font-[family-name:var(--font-cinzel)] text-lg text-bone">Your cart is empty</p>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-bone/40">
        Discover apparel, art and treasures from the House of Orisha.
      </p>
      <Link
        href="/marketplace"
        onClick={onBrowse}
        className="mt-8 border border-gold/50 px-6 py-3 font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.25em] uppercase text-gold transition-colors hover:bg-gold hover:text-obsidian"
      >
        Browse Marketplace
      </Link>
    </div>
  )
}
