import "server-only"
import { prisma } from "@/lib/prisma"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseOrishaForm, type OrishaInput } from "@/lib/admin/schemas/orisha"
import { deleted, invalid, notFound, refresh, saveUnique, type ServiceResult } from "./shared"

const revalidate = () => refresh([CONTENT_TAGS.orisha], "/admin/orisha")

function toData({ bookIds, musicIds, ...rest }: OrishaInput) {
  return {
    ...rest,
    domain: rest.domain ?? null,
    summary: rest.summary ?? null,
    books: { create: bookIds.map((bookId) => ({ bookId })) },
    music: { create: musicIds.map((musicId) => ({ musicId })) },
  }
}

const withRelations = { books: { select: { bookId: true } }, music: { select: { musicId: true } } } as const

function flatten<T extends { books: { bookId: string }[]; music: { musicId: string }[] }>(row: T) {
  const { books, music, ...rest } = row
  return { ...rest, bookIds: books.map((b) => b.bookId), musicIds: music.map((m) => m.musicId) }
}

export async function listOrisha() {
  const rows = await prisma.orisha.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], include: withRelations })
  return rows.map(flatten)
}

export async function getOrisha(id: string) {
  const row = await prisma.orisha.findUnique({ where: { id }, include: withRelations })
  return row && flatten(row)
}

export async function createOrisha(fd: FormData): Promise<ServiceResult> {
  const parsed = parseOrishaForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  const res = await saveUnique("Orisha", () => prisma.orisha.create({ data: toData(parsed.data), select: { id: true } }), {
    status: 201,
    message: `"${parsed.data.name}" created`,
  })
  if (res.ok) revalidate()
  return res
}

export async function updateOrisha(id: string, fd: FormData): Promise<ServiceResult> {
  const parsed = parseOrishaForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await prisma.orisha.count({ where: { id } }))) return notFound("Orisha")

  const res = await saveUnique(
    "Orisha",
    async () => {
      const [, , orisha] = await prisma.$transaction([
        prisma.bookOrisha.deleteMany({ where: { orishaId: id } }),
        prisma.orishaMusic.deleteMany({ where: { orishaId: id } }),
        prisma.orisha.update({ where: { id }, data: toData(parsed.data), select: { id: true } }),
      ])
      return orisha
    },
    { status: 200, message: `"${parsed.data.name}" saved` },
  )
  if (res.ok) revalidate()
  return res
}

export async function deleteOrisha(id: string): Promise<ServiceResult> {
  const { count } = await prisma.orisha.deleteMany({ where: { id } })
  if (!count) return { status: 404, error: "Already deleted." }
  revalidate()
  return deleted(id)
}
