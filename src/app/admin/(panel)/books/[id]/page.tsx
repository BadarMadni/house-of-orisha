import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { musicOptions, orishaOptions } from "@/lib/admin/queries"
import { updateBook } from "@/app/admin/actions/books"
import { BookForm } from "@/components/admin/books/BookForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Edit Book" }

async function EditBookForm({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const [book, orishas, music] = await Promise.all([
    prisma.book.findUnique({
      where: { id },
      include: { orishas: { select: { orishaId: true } }, music: { select: { musicId: true } } },
    }),
    orishaOptions(),
    musicOptions(),
  ])
  if (!book) notFound()

  const { orishas: bo, music: bm, ...rest } = book
  return (
    <BookForm
      action={updateBook.bind(null, book.id)}
      book={{ ...rest, orishaIds: bo.map((x) => x.orishaId), musicIds: bm.map((x) => x.musicId) }}
      orishas={orishas}
      music={music}
    />
  )
}

export default function EditBookPage({ params }: PageProps<"/admin/books/[id]">) {
  return (
    <>
      <PageHeader title="Edit Book" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <EditBookForm params={params} />
      </Suspense>
    </>
  )
}
