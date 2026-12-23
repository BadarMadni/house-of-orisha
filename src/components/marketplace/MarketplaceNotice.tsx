import Link from "next/link"

type Props = { title: string; message: string; showReset?: boolean }

/** Empty / closed / error states for the marketplace. */
export function MarketplaceNotice({ title, message, showReset }: Props) {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <div className="mx-auto mb-6 h-2 w-2 rotate-45 border border-gold/40 bg-gold/10" />
      <p className="font-[family-name:var(--font-cinzel)] text-xl text-bone">{title}</p>
      <p className="mt-3 text-sm leading-relaxed text-bone/45">{message}</p>
      {showReset && (
        <Link
          href="/marketplace"
          className="mt-8 inline-block border border-gold/40 px-6 py-3 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.25em] uppercase text-gold transition-colors hover:bg-gold hover:text-obsidian"
        >
          View All Products
        </Link>
      )}
    </div>
  )
}
