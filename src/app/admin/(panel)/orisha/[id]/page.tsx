import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { bookOptions, musicOptions } from "@/lib/admin/queries"
import { updateOrisha } from "@/app/admin/actions/orisha"
import { OrishaForm } from "@/components/admin/orisha/OrishaForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Edit Orisha" }

async function EditOrishaForm({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const [orisha, books, music] = await Promise.all([
    prisma.orisha.findUnique({
      where: { id },
      include: {
        books: { select: { bookId: true } },
        music: { select: { musicId: true } },
        gallery: { orderBy: { sortOrder: "asc" } },
      },
    }),
    bookOptions(),
    musicOptions(),
  ])
  if (!orisha) notFound()

  const { books: ob, music: om, gallery, ...rest } = orisha
  return (
    <OrishaForm
      action={updateOrisha.bind(null, orisha.id)}
      orisha={{
        ...rest,
        bookIds: ob.map((x) => x.bookId),
        musicIds: om.map((x) => x.musicId),
        gallery: gallery.map((g) => ({ key: g.id, imageUrl: g.imageUrl, altText: g.altText })),
      }}
      books={books}
      music={music}
    />
  )
}

export default function EditOrishaPage({ params }: PageProps<"/admin/orisha/[id]">) {
  return (
    <>
      <PageHeader title="Edit Orisha" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <EditOrishaForm params={params} />
      </Suspense>
    </>
  )
}
