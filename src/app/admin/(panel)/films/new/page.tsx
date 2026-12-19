import { Suspense } from "react"
import type { Metadata } from "next"
import { requireAdmin } from "@/lib/auth/session"
import { bookOptions } from "@/lib/admin/queries"
import { createFilm } from "@/app/admin/actions/films"
import { FilmForm } from "@/components/admin/films/FilmForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "New Film" }

async function NewFilmForm() {
  await requireAdmin()
  return <FilmForm action={createFilm} books={await bookOptions()} />
}

export default function NewFilmPage() {
  return (
    <>
      <PageHeader title="New Film" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <NewFilmForm />
      </Suspense>
    </>
  )
}
