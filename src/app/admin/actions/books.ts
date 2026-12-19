"use server"

import { revalidatePath, updateTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { fromZodError, type FormState } from "@/lib/admin/form-state"
import { isUniqueViolation } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseBookForm, type BookInput } from "@/lib/admin/schemas/book"

const SLUG_TAKEN: FormState = {
  error: "Another book already uses this slug.",
  fieldErrors: { slug: "This slug is already taken" },
}

/** Expire cached public book data so the site shows changes immediately. */
function revalidateBooks() {
  updateTag(CONTENT_TAGS.books)
  updateTag(CONTENT_TAGS.films) // films show a "Read the Book" link to these books
  revalidatePath("/admin/books")
}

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

export async function createBook(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseBookForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)

  try {
    await prisma.book.create({ data: toData(parsed.data) })
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateBooks()
  return { ok: true, message: `"${parsed.data.title}" created` }
}

export async function updateBook(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseBookForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)

  const existing = await prisma.book.findUnique({ where: { id }, select: { slug: true } })
  if (!existing) return { error: "This book no longer exists." }

  try {
    await prisma.$transaction([
      prisma.bookOrisha.deleteMany({ where: { bookId: id } }),
      prisma.bookMusic.deleteMany({ where: { bookId: id } }),
      prisma.book.update({ where: { id }, data: toData(parsed.data) }),
    ])
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateBooks()
  return { ok: true, message: `"${parsed.data.title}" saved` }
}

export async function deleteBook(id: string): Promise<{ error?: string }> {
  await requireAdmin()
  const book = await prisma.book.findUnique({ where: { id }, select: { slug: true } })
  if (!book) return { error: "Already deleted." }

  await prisma.book.delete({ where: { id } })
  revalidateBooks()
  return {}
}
