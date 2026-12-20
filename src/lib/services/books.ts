import "server-only"
import { prisma } from "@/lib/prisma"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseBookForm, type BookInput } from "@/lib/admin/schemas/book"
import { deleted, invalid, notFound, refresh, saveUnique, type ServiceResult } from "./shared"

// Films show a "Read the Book" link, so book changes refresh films too
const revalidate = () => refresh([CONTENT_TAGS.books, CONTENT_TAGS.films], "/admin/books")

function toData({ orishaIds, musicIds, ...rest }: BookInput) {
  return {
    ...rest,
    subtitle: rest.subtitle ?? null,
    tagline: rest.tagline ?? null,
    series: rest.series ?? null,
    bookNumber: rest.bookNumber ?? null,
    amazonLink: rest.amazonLink ?? null,
    luluLink: rest.luluLink ?? null,
    orishas: { create: orishaIds.map((orishaId) => ({ orishaId })) },
    music: { create: musicIds.map((musicId) => ({ musicId })) },
  }
}

const withRelations = { orishas: { select: { orishaId: true } }, music: { select: { musicId: true } } } as const

function flatten<T extends { orishas: { orishaId: string }[]; music: { musicId: string }[] }>(row: T) {
  const { orishas, music, ...rest } = row
  return { ...rest, orishaIds: orishas.map((o) => o.orishaId), musicIds: music.map((m) => m.musicId) }
}

export async function listBooks() {
  const rows = await prisma.book.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], include: withRelations })
  return rows.map(flatten)
}

export async function getBook(id: string) {
  const row = await prisma.book.findUnique({ where: { id }, include: withRelations })
  return row && flatten(row)
}

export async function createBook(fd: FormData): Promise<ServiceResult> {
  const parsed = parseBookForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  const res = await saveUnique("book", () => prisma.book.create({ data: toData(parsed.data), select: { id: true } }), {
    status: 201,
    message: `"${parsed.data.title}" created`,
  })
  if (res.ok) revalidate()
  return res
}

export async function updateBook(id: string, fd: FormData): Promise<ServiceResult> {
  const parsed = parseBookForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await prisma.book.count({ where: { id } }))) return notFound("book")

  const res = await saveUnique(
    "book",
    async () => {
      const [, , book] = await prisma.$transaction([
        prisma.bookOrisha.deleteMany({ where: { bookId: id } }),
        prisma.bookMusic.deleteMany({ where: { bookId: id } }),
        prisma.book.update({ where: { id }, data: toData(parsed.data), select: { id: true } }),
      ])
      return book
    },
    { status: 200, message: `"${parsed.data.title}" saved` },
  )
  if (res.ok) revalidate()
  return res
}

export async function deleteBook(id: string): Promise<ServiceResult> {
  const { count } = await prisma.book.deleteMany({ where: { id } })
  if (!count) return { status: 404, error: "Already deleted." }
  revalidate()
  return deleted(id)
}
