import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { AddButton } from "@/components/admin/ui/AddButton"
import { ListSkeleton } from "@/components/admin/list/ContentList"
import { BooksList } from "@/components/admin/books/BooksList"

export const metadata: Metadata = { title: "Books" }

export default function AdminBooksPage() {
  return (
    <>
      <PageHeader
        title="Books"
        description="Add, edit and publish books. Changes appear on the website instantly."
        actions={<AddButton href="/admin/books/new" label="Add Book" />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <BooksList />
      </Suspense>
    </>
  )
}
