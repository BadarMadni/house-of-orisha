import { Suspense } from "react"
import type { Metadata } from "next"
import { requireAdmin } from "@/lib/auth/session"
import { bookOptions, musicOptions } from "@/lib/admin/queries"
import { createOrisha } from "@/app/admin/actions/orisha"
import { OrishaForm } from "@/components/admin/orisha/OrishaForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "New Orisha" }

async function NewOrishaForm() {
  await requireAdmin()
  const [books, music] = await Promise.all([bookOptions(), musicOptions()])
  return <OrishaForm action={createOrisha} books={books} music={music} />
}

export default function NewOrishaPage() {
  return (
    <>
      <PageHeader title="New Orisha" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <NewOrishaForm />
      </Suspense>
    </>
  )
}
