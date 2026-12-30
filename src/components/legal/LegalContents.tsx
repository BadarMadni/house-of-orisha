import type { LegalSection } from "@/data/legal/types"

/** Jump links to each section; sticky beside the text on large screens. */
export function LegalContents({ sections }: { sections: LegalSection[] }) {
  return (
    <nav aria-label="On this page" className="border border-gold/15 bg-charcoal/40 p-5 lg:sticky lg:top-32">
      <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.3em] uppercase text-gold/70">
        On This Page
      </p>
      <ol className="mt-4 space-y-2.5 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="text-bone/50 transition-colors hover:text-gold">
              {s.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
