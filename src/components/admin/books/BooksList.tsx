import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { deleteBook } from "@/app/admin/actions/books"
import { ContentList, EmptyState } from "@/components/admin/list/ContentList"
import { DeleteButton } from "@/components/admin/list/DeleteButton"
import { publishBadges } from "@/components/admin/list/StatusBadge"
import { AddButton } from "@/components/admin/ui/AddButton"

export async function BooksList() {
  await requireAdmin()
  const books = await prisma.book.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: { id: true, title: true, subtitle: true, genre: true, coverImage: true, published: true, featured: true },
  })

  if (books.length === 0) {
    return <EmptyState message="No books yet." action={<AddButton href="/admin/books/new" label="Add your first book" />} />
  }

  return (
    <ContentList
      items={books.map((b) => ({
        id: b.id,
        title: b.subtitle ? `${b.title} — ${b.subtitle}` : b.title,
        subtitle: b.genre,
        image: b.coverImage,
        badges: publishBadges(b.published, b.featured),
        editHref: `/admin/books/${b.id}`,
        deleteButton: <DeleteButton label={b.title} action={deleteBook.bind(null, b.id)} />,
      }))}
    />
  )
}
