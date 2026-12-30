import Link from "next/link"
import { LEGAL_CONTACT, type LegalDoc } from "@/data/legal/types"
import { LegalContents } from "./LegalContents"
import { LegalSectionBlock } from "./LegalSectionBlock"

const cinzel = "font-[family-name:var(--font-cinzel)]"

/** Shared layout for /privacy and /terms: title, contents list, sections and a contact box. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className="min-h-screen bg-obsidian/80 px-5 pb-24 pt-36 sm:px-8 sm:pt-40 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <p className={`${cinzel} text-[10px] tracking-[0.4em] uppercase text-gold/70`}>{doc.eyebrow}</p>
          <h1 className={`${cinzel} mt-4 text-3xl text-bone sm:text-4xl lg:text-5xl`}>{doc.title}</h1>
          <p className="mt-3 text-xs tracking-wider text-bone/40">Last updated {doc.updated}</p>
          <p className="mt-6 leading-relaxed text-bone/60">{doc.intro}</p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <aside>
            <LegalContents sections={doc.sections} />
          </aside>
          <div className="min-w-0 max-w-3xl space-y-12">
            {doc.sections.map((s, i) => (
              <LegalSectionBlock key={s.id} section={s} index={i} />
            ))}
            <section className="border border-gold/15 bg-charcoal/40 p-5 sm:p-6">
              <h2 className={`${cinzel} text-lg text-bone`}>Contact Us</h2>
              <p className="mt-3 leading-relaxed text-bone/60">
                Questions about this page? Email{" "}
                <a href={`mailto:${LEGAL_CONTACT.email}`} className="break-all text-gold hover:text-gold-light">
                  {LEGAL_CONTACT.email}
                </a>{" "}
                or use the{" "}
                <Link href="/contact" className="text-gold hover:text-gold-light">
                  contact form
                </Link>
                . House of Orisha, {LEGAL_CONTACT.location}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </article>
  )
}
