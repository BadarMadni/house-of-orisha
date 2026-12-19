import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { bookOptions } from "@/lib/admin/queries"
import { updateFilm } from "@/app/admin/actions/films"
import { FilmForm } from "@/components/admin/films/FilmForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Edit Film" }

async function EditFilmForm({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const [film, books] = await Promise.all([
    prisma.film.findUnique({ where: { id }, include: { awards: { orderBy: { sortOrder: "asc" } } } }),
    bookOptions(),
  ])
  if (!film) notFound()

  const awards = film.awards.map((a) => ({
    key: a.id,
    title: a.title,
    organisation: a.organisation,
    year: a.year ? String(a.year) : "",
    image: a.image ?? "",
    featured: a.featured,
  }))

  return <FilmForm action={updateFilm.bind(null, film.id)} film={{ ...film, awards }} books={books} />
}

export default function EditFilmPage({ params }: PageProps<"/admin/films/[id]">) {
  return (
    <>
      <PageHeader title="Edit Film" />
      <Suspense fallback={<ListSkeleton rows={4} />}>
        <EditFilmForm params={params} />
      </Suspense>
    </>
  )
}
