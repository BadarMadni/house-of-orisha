"use server"

import { revalidatePath, updateTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { fromZodError, type FormState } from "@/lib/admin/form-state"
import { isUniqueViolation } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseOrishaForm, type OrishaInput } from "@/lib/admin/schemas/orisha"

const SLUG_TAKEN: FormState = {
  error: "Another Orisha already uses this slug.",
  fieldErrors: { slug: "This slug is already taken" },
}

function revalidateOrisha() {
  updateTag(CONTENT_TAGS.orisha)
  revalidatePath("/admin/orisha")
}

function toData({ bookIds, musicIds, gallery, ...rest }: OrishaInput) {
  return {
    ...rest,
    domain: rest.domain ?? null,
    numeral: rest.numeral ?? null,
    summary: rest.summary ?? null,
    books: { create: bookIds.map((bookId) => ({ bookId })) },
    music: { create: musicIds.map((musicId) => ({ musicId })) },
    gallery: { create: gallery.map((g, i) => ({ imageUrl: g.imageUrl, altText: g.altText, sortOrder: i })) },
  }
}

export async function createOrisha(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseOrishaForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)

  try {
    await prisma.orisha.create({ data: toData(parsed.data) })
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateOrisha()
  return { ok: true, message: `"${parsed.data.name}" created` }
}

export async function updateOrisha(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseOrishaForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)
  if (!(await prisma.orisha.count({ where: { id } }))) return { error: "This Orisha no longer exists." }

  try {
    await prisma.$transaction([
      prisma.bookOrisha.deleteMany({ where: { orishaId: id } }),
      prisma.orishaMusic.deleteMany({ where: { orishaId: id } }),
      prisma.orishaGallery.deleteMany({ where: { orishaId: id } }),
      prisma.orisha.update({ where: { id }, data: toData(parsed.data) }),
    ])
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateOrisha()
  return { ok: true, message: `"${parsed.data.name}" saved` }
}

export async function deleteOrisha(id: string): Promise<{ error?: string }> {
  await requireAdmin()
  const { count } = await prisma.orisha.deleteMany({ where: { id } })
  if (!count) return { error: "Already deleted." }
  revalidateOrisha()
  return {}
}
