import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { deleteFilm } from "@/app/admin/actions/films"
import { ContentList, EmptyState } from "@/components/admin/list/ContentList"
import { DeleteButton } from "@/components/admin/list/DeleteButton"
import { publishBadges } from "@/components/admin/list/StatusBadge"
import { AddButton } from "@/components/admin/ui/AddButton"

export async function FilmsList() {
  await requireAdmin()
  const films = await prisma.film.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: { id: true, title: true, status: true, posterImage: true, published: true, _count: { select: { awards: true } } },
  })

  if (films.length === 0) {
    return <EmptyState message="No films yet." action={<AddButton href="/admin/films/new" label="Add your first film" />} />
  }

  return (
    <ContentList
      items={films.map((f) => ({
        id: f.id,
        title: f.title,
        subtitle: `${f.status} · ${f._count.awards} award${f._count.awards === 1 ? "" : "s"}`,
        image: f.posterImage,
        badges: publishBadges(f.published),
        editHref: `/admin/films/${f.id}`,
        deleteButton: <DeleteButton label={f.title} action={deleteFilm.bind(null, f.id)} />,
      }))}
    />
  )
}
