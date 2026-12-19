import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { AddButton } from "@/components/admin/ui/AddButton"
import { ListSkeleton } from "@/components/admin/list/ContentList"
import { OrishaList } from "@/components/admin/orisha/OrishaList"

export const metadata: Metadata = { title: "Orisha" }

export default function AdminOrishaPage() {
  return (
    <>
      <PageHeader
        title="Orisha Characters"
        description="Manage the characters shown in The Chambers and on the homepage."
        actions={<AddButton href="/admin/orisha/new" label="Add Orisha" />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <OrishaList />
      </Suspense>
    </>
  )
}
