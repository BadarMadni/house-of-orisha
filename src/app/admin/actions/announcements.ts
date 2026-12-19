"use server"

import { revalidatePath, updateTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { fromZodError, type FormState } from "@/lib/admin/form-state"
import { isUniqueViolation } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseAnnouncementForm, type AnnouncementInput } from "@/lib/admin/schemas/announcement"

const SLUG_TAKEN: FormState = {
  error: "Another announcement already uses this slug.",
  fieldErrors: { slug: "This slug is already taken" },
}

function revalidateAnnouncements() {
  updateTag(CONTENT_TAGS.announcements)
  revalidatePath("/admin/announcements")
}

const toData = (d: AnnouncementInput) => ({ ...d, featuredImage: d.featuredImage ?? null })

export async function createAnnouncement(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseAnnouncementForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)

  try {
    await prisma.announcement.create({ data: toData(parsed.data) })
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateAnnouncements()
  return { ok: true, message: `"${parsed.data.title}" created` }
}

export async function updateAnnouncement(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = parseAnnouncementForm(fd)
  if (!parsed.success) return fromZodError(parsed.error)
  if (!(await prisma.announcement.count({ where: { id } }))) return { error: "This announcement no longer exists." }

  try {
    await prisma.announcement.update({ where: { id }, data: toData(parsed.data) })
  } catch (e) {
    if (isUniqueViolation(e)) return SLUG_TAKEN
    throw e
  }
  revalidateAnnouncements()
  return { ok: true, message: `"${parsed.data.title}" saved` }
}

export async function deleteAnnouncement(id: string): Promise<{ error?: string }> {
  await requireAdmin()
  const { count } = await prisma.announcement.deleteMany({ where: { id } })
  if (!count) return { error: "Already deleted." }
  revalidateAnnouncements()
  return {}
}
