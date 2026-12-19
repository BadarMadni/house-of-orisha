import { Suspense } from "react"
import type { Metadata } from "next"
import { requireAdmin } from "@/lib/auth/session"
import { musicOptions, orishaOptions } from "@/lib/admin/queries"
import { createBook } from "@/app/admin/actions/books"
import { BookForm } from "@/components/admin/books/BookForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "New Book" }

async function NewBookForm() {
  await requireAdmin()
  const [orishas, music] = await Promise.all([orishaOptions(), musicOptions()])
  return <BookForm action={createBook} orishas={orishas} music={music} />
}

export default function NewBookPage() {
  return (
    <>
      <PageHeader title="New Book" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <NewBookForm />
      </Suspense>
    </>
  )
}
