"use server"

import { revalidatePath, updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { fromZodError, type FormState } from "@/lib/admin/form-state"
import { isUniqueViolation } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseMusicForm, type MusicInput } from "@/lib/admin/schemas/music"

const SLUG_TAKEN: FormState = {
  error: "Another track already uses this slug.",
  fieldErrors: { slug: "This slug is already taken" },
}

/** Expire cached public music data so the site shows changes immediately. */
function revalidateMusic() {
  updateTag(CONTENT_TAGS.music)
  revalidatePath("/admin/music")
}

function toData({ bookIds, orishaIds, ...rest }: MusicInput) {
  return {
    ...rest,
    relatedProject: rest.relatedProject ?? null,
    audioFile: rest.audioFile ?? null,
    coverArt: rest.coverArt ?? null,
    duration: rest.duration ?? null,
    books: { create: bookIds.map((bookId) => ({ bookId })) },
    orishas: { create: orishaIds.map((orishaId) => ({ orishaId })) },
  }
}

export async function createMusic(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseMusicForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)

  try {
    await prisma.music.create({ data: toData(parsed.data) })
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateMusic()
  redirect("/admin/music")
}

export async function updateMusic(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseMusicForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)

  const exists = await prisma.music.count({ where: { id } })
  if (!exists) return { error: "This track no longer exists." }

  try {
    await prisma.$transaction([
      prisma.bookMusic.deleteMany({ where: { musicId: id } }),
      prisma.orishaMusic.deleteMany({ where: { musicId: id } }),
      prisma.music.update({ where: { id }, data: toData(parsed.data) }),
    ])
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateMusic()
  redirect("/admin/music")
}

export async function deleteMusic(id: string): Promise<{ error?: string }> {
  await requireAdmin()
  const { count } = await prisma.music.deleteMany({ where: { id } })
  if (!count) return { error: "Already deleted." }
  revalidateMusic()
  return {}
}
