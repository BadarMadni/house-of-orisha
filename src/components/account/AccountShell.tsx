import Link from "next/link"
import { cinzel } from "./ui"

type Props = { title: string; back?: { href: string; label: string }; children: React.ReactNode }

/** Page frame for /account screens: clears the fixed navbar, centres content. */
export function AccountShell({ title, back, children }: Props) {
  return (
    <section className="min-h-screen bg-obsidian/80 px-5 pb-24 pt-36 sm:px-8 sm:pt-40 lg:px-12">
      <div className="mx-auto max-w-6xl">
        {back && (
          <Link
            href={back.href}
            className={`${cinzel} mb-6 inline-flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-gold/70 transition-colors hover:text-gold`}
          >
            <span className="h-px w-6 bg-gold/50" /> {back.label}
          </Link>
        )}
        <h1 className={`${cinzel} mb-10 text-3xl text-bone sm:text-4xl lg:text-5xl`}>{title}</h1>
        {children}
      </div>
    </section>
  )
}
