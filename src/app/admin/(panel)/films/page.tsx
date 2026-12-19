import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { AddButton } from "@/components/admin/ui/AddButton"
import { ListSkeleton } from "@/components/admin/list/ContentList"
import { FilmsList } from "@/components/admin/films/FilmsList"

export const metadata: Metadata = { title: "Films" }

export default function AdminFilmsPage() {
  return (
    <>
      <PageHeader
        title="Films"
        description="Manage films, trailers and awards."
        actions={<AddButton href="/admin/films/new" label="Add Film" />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <FilmsList />
      </Suspense>
    </>
  )
}
