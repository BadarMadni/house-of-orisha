import { BooksHero } from "@/components/books/BooksHero"
import { BooksGrid } from "@/components/books/BooksGrid"
import { getPublishedBooks } from "@/lib/content/books"

export default async function BooksPage() {
  const books = await getPublishedBooks()

  return (
    <>
      <BooksHero />
      <BooksGrid books={books} />
    </>
  )
}
