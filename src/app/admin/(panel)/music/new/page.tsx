import { Suspense } from "react"
import type { Metadata } from "next"
import { requireAdmin } from "@/lib/auth/session"
import { bookOptions, orishaOptions } from "@/lib/admin/queries"
import { createMusic } from "@/app/admin/actions/music"
import { MusicForm } from "@/components/admin/music/MusicForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "New Track" }

async function NewMusicForm() {
  await requireAdmin()
  const [books, orishas] = await Promise.all([bookOptions(), orishaOptions()])
  return <MusicForm action={createMusic} books={books} orishas={orishas} />
}

export default function NewMusicPage() {
  return (
    <>
      <PageHeader title="New Track" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <NewMusicForm />
      </Suspense>
    </>
  )
}
