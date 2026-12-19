"use server"

import { revalidatePath, updateTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { fromZodError, type FormState } from "@/lib/admin/form-state"
import { isUniqueViolation } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseFilmForm, type FilmInput } from "@/lib/admin/schemas/film"

const SLUG_TAKEN: FormState = {
  error: "Another film already uses this slug.",
  fieldErrors: { slug: "This slug is already taken" },
}

function revalidateFilms() {
  updateTag(CONTENT_TAGS.films)
  revalidatePath("/admin/films")
}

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

async function bookExists(id?: string) {
  return !id || (await prisma.book.count({ where: { id } })) > 0
}

export async function createFilm(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseFilmForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)
  if (!(await bookExists(parsed.data.relatedBookId))) return { error: "Selected book no longer exists." }

  try {
    await prisma.film.create({ data: toData(parsed.data) })
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateFilms()
  return { ok: true, message: `"${parsed.data.title}" created` }
}

export async function updateFilm(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseFilmForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)
  if (!(await prisma.film.count({ where: { id } }))) return { error: "This film no longer exists." }
  if (!(await bookExists(parsed.data.relatedBookId))) return { error: "Selected book no longer exists." }

  try {
    await prisma.$transaction([
      prisma.award.deleteMany({ where: { filmId: id } }),
      prisma.film.update({ where: { id }, data: toData(parsed.data) }),
    ])
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateFilms()
  return { ok: true, message: `"${parsed.data.title}" saved` }
}

export async function deleteFilm(id: string): Promise<{ error?: string }> {
  await requireAdmin()
  const { count } = await prisma.film.deleteMany({ where: { id } })
  if (!count) return { error: "Already deleted." }
  revalidateFilms()
  return {}
}
