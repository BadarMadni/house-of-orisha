import Link from "next/link"

/** Gold CTA from a film to the book it is based on. */
export function ReadBookLink({ book }: { book: { slug: string; title: string } }) {
  return (
    <Link
      href={`/books/${book.slug}`}
      aria-label={`Read the book: ${book.title}`}
      className="group mt-8 inline-flex min-h-11 items-center gap-3 border border-gold/40 px-6 py-3 font-[family-name:var(--font-cinzel)] text-[11px] tracking-[0.25em] uppercase text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10"
    >
      Read the Book
      <span className="h-px w-4 bg-gold/50 transition-all duration-500 group-hover:w-8 group-hover:bg-gold" aria-hidden />
    </Link>
  )
}
