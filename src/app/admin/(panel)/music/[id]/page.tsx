import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { bookOptions, orishaOptions } from "@/lib/admin/queries"
import { updateMusic } from "@/app/admin/actions/music"
import { MusicForm } from "@/components/admin/music/MusicForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Edit Track" }

async function EditMusicForm({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const [track, books, orishas] = await Promise.all([
    prisma.music.findUnique({
      where: { id },
      include: { books: { select: { bookId: true } }, orishas: { select: { orishaId: true } } },
    }),
    bookOptions(),
    orishaOptions(),
  ])
  if (!track) notFound()

  const { books: tb, orishas: to, ...rest } = track
  return (
    <MusicForm
      action={updateMusic.bind(null, track.id)}
      track={{ ...rest, bookIds: tb.map((x) => x.bookId), orishaIds: to.map((x) => x.orishaId) }}
      books={books}
      orishas={orishas}
    />
  )
}

export default function EditMusicPage({ params }: PageProps<"/admin/music/[id]">) {
  return (
    <>
      <PageHeader title="Edit Track" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <EditMusicForm params={params} />
      </Suspense>
    </>
  )
}
