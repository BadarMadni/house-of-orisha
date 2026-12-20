import "server-only"
import { prisma } from "@/lib/prisma"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseMusicForm, type MusicInput } from "@/lib/admin/schemas/music"
import { deleted, invalid, notFound, refresh, saveUnique, type ServiceResult } from "./shared"

const revalidate = () => refresh([CONTENT_TAGS.music], "/admin/music")

function toData({ bookIds, orishaIds, ...rest }: MusicInput) {
  return {
    ...rest,
    relatedProject: rest.relatedProject ?? null,
    audioFile: rest.audioFile ?? null,
    duration: rest.duration ?? null,
    books: { create: bookIds.map((bookId) => ({ bookId })) },
    orishas: { create: orishaIds.map((orishaId) => ({ orishaId })) },
  }
}

const withRelations = { books: { select: { bookId: true } }, orishas: { select: { orishaId: true } } } as const

function flatten<T extends { books: { bookId: string }[]; orishas: { orishaId: string }[] }>(row: T) {
  const { books, orishas, ...rest } = row
  return { ...rest, bookIds: books.map((b) => b.bookId), orishaIds: orishas.map((o) => o.orishaId) }
}

export async function listMusic() {
  const rows = await prisma.music.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], include: withRelations })
  return rows.map(flatten)
}

export async function getMusic(id: string) {
  const row = await prisma.music.findUnique({ where: { id }, include: withRelations })
  return row && flatten(row)
}

export async function createMusic(fd: FormData): Promise<ServiceResult> {
  const parsed = parseMusicForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  const res = await saveUnique("track", () => prisma.music.create({ data: toData(parsed.data), select: { id: true } }), {
    status: 201,
    message: `"${parsed.data.title}" created`,
  })
  if (res.ok) revalidate()
  return res
}

export async function updateMusic(id: string, fd: FormData): Promise<ServiceResult> {
  const parsed = parseMusicForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await prisma.music.count({ where: { id } }))) return notFound("track")

  const res = await saveUnique(
    "track",
    async () => {
      const [, , track] = await prisma.$transaction([
        prisma.bookMusic.deleteMany({ where: { musicId: id } }),
        prisma.orishaMusic.deleteMany({ where: { musicId: id } }),
        prisma.music.update({ where: { id }, data: toData(parsed.data), select: { id: true } }),
      ])
      return track
    },
    { status: 200, message: `"${parsed.data.title}" saved` },
  )
  if (res.ok) revalidate()
  return res
}

export async function deleteMusic(id: string): Promise<ServiceResult> {
  const { count } = await prisma.music.deleteMany({ where: { id } })
  if (!count) return { status: 404, error: "Already deleted." }
  revalidate()
  return deleted(id)
}
