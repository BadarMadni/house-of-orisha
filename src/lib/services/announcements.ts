import "server-only"
import { prisma } from "@/lib/prisma"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { parseAnnouncementForm, type AnnouncementInput } from "@/lib/admin/schemas/announcement"
import { deleted, invalid, notFound, refresh, saveUnique, type ServiceResult } from "./shared"

const revalidate = () => refresh([CONTENT_TAGS.announcements], "/admin/announcements")
const toData = (d: AnnouncementInput) => ({ ...d, featuredImage: d.featuredImage ?? null })

export async function listAnnouncements() {
  return prisma.announcement.findMany({ orderBy: [{ publishDate: "desc" }, { createdAt: "desc" }] })
}

export async function getAnnouncement(id: string) {
  return prisma.announcement.findUnique({ where: { id } })
}

export async function createAnnouncement(fd: FormData): Promise<ServiceResult> {
  const parsed = parseAnnouncementForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  const res = await saveUnique(
    "announcement",
    () => prisma.announcement.create({ data: toData(parsed.data), select: { id: true } }),
    { status: 201, message: `"${parsed.data.title}" created` },
  )
  if (res.ok) revalidate()
  return res
}

export async function updateAnnouncement(id: string, fd: FormData): Promise<ServiceResult> {
  const parsed = parseAnnouncementForm(fd)
  if (!parsed.success) return invalid(parsed.error)
  if (!(await prisma.announcement.count({ where: { id } }))) return notFound("announcement")

  const res = await saveUnique(
    "announcement",
    () => prisma.announcement.update({ where: { id }, data: toData(parsed.data), select: { id: true } }),
    { status: 200, message: `"${parsed.data.title}" saved` },
  )
  if (res.ok) revalidate()
  return res
}

export async function deleteAnnouncement(id: string): Promise<ServiceResult> {
  const { count } = await prisma.announcement.deleteMany({ where: { id } })
  if (!count) return { status: 404, error: "Already deleted." }
  revalidate()
  return deleted(id)
}
