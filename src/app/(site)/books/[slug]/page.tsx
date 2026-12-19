import { Suspense } from "react"
import { notFound } from "next/navigation"
import { BookDetail } from "@/components/books/BookDetail"
import { getBookBySlug, getPublishedBookSlugs } from "@/lib/content/books"

export async function generateStaticParams() {
  const slugs = await getPublishedBookSlugs()
  return slugs.map((slug) => ({ slug }))
}

async function BookContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const book = await getBookBySlug(slug)

  if (!book) notFound()

  return <BookDetail book={book} />
}

export default function BookDetailPage({ params }: PageProps<"/books/[slug]">) {
  return (
    <Suspense>
      <BookContent params={params} />
    </Suspense>
  )
}
