import "server-only"
import { prisma } from "@/lib/prisma"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseFilmForm, type FilmInput } from "@/lib/admin/schemas/film"
import { deleted, invalid, notFound, refresh, saveUnique, type ServiceResult } from "./shared"

const revalidate = () => refresh([CONTENT_TAGS.films], "/admin/films")
const BOOK_GONE: ServiceResult = { status: 422, error: "Selected book no longer exists.", fieldErrors: { relatedBookId: "Choose another book" } }

function toData({ awards, ...rest }: FilmInput) {
  return {
    ...rest,
    relatedBookId: rest.relatedBookId ?? null,
    awards: {
      create: awards.map((a, i) => ({
        title: a.title,
        organisation: a.organisation,
        year: a.year ?? null,
        image: a.image ?? null,
        featured: a.featured,
        sortOrder: i,
      })),
    },
  }
}

const bookExists = async (id?: string) => !id || (await prisma.book.count({ where: { id } })) > 0
const withAwards = { awards: { orderBy: { sortOrder: "asc" } } } as const

export async function listFilms() {
  return prisma.film.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], include: withAwards })
}

export async function getFilm(id: string) {
  return prisma.film.findUnique({ where: { id }, include: withAwards })
}

export async function createFilm(fd: FormData): Promise<ServiceResult> {
  const parsed = parseFilmForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await bookExists(parsed.data.relatedBookId))) return BOOK_GONE

  const res = await saveUnique("film", () => prisma.film.create({ data: toData(parsed.data), select: { id: true } }), {
    status: 201,
    message: `"${parsed.data.title}" created`,
  })
  if (res.ok) revalidate()
  return res
}

export async function updateFilm(id: string, fd: FormData): Promise<ServiceResult> {
  const parsed = parseFilmForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await prisma.film.count({ where: { id } }))) return notFound("film")
  if (!(await bookExists(parsed.data.relatedBookId))) return BOOK_GONE

  const res = await saveUnique(
    "film",
    async () => {
      const [, film] = await prisma.$transaction([
        prisma.award.deleteMany({ where: { filmId: id } }),
        prisma.film.update({ where: { id }, data: toData(parsed.data), select: { id: true } }),
      ])
      return film
    },
    { status: 200, message: `"${parsed.data.title}" saved` },
  )
  if (res.ok) revalidate()
  return res
}

export async function deleteFilm(id: string): Promise<ServiceResult> {
  const { count } = await prisma.film.deleteMany({ where: { id } })
  if (!count) return { status: 404, error: "Already deleted." }
  revalidate()
  return deleted(id)
}
