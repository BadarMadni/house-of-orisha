import type { LegalSection } from "@/data/legal/types"

const cinzel = "font-[family-name:var(--font-cinzel)]"

/** One numbered section of a legal page. */
export function LegalSectionBlock({ section, index }: { section: LegalSection; index: number }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-32">
      <h2 id={`${section.id}-heading`} className={`${cinzel} flex items-baseline gap-3 text-lg text-bone sm:text-xl`}>
        <span className="text-xs text-gold/60">{String(index + 1).padStart(2, "0")}</span>
        {section.heading}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-bone/60">
        {section.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        {section.list && (
          <ul className="space-y-2">
            {section.list.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1 w-1 shrink-0 rotate-45 bg-gold/60" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
