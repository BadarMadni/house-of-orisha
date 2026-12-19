import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { updateAnnouncement } from "@/app/admin/actions/announcements"
import { AnnouncementForm } from "@/components/admin/announcements/AnnouncementForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Edit Announcement" }

async function EditAnnouncementForm({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin()
  const { id } = await params
  const announcement = await prisma.announcement.findUnique({ where: { id } })
  if (!announcement) notFound()

  return (
    <AnnouncementForm
      action={updateAnnouncement.bind(null, announcement.id)}
      announcement={announcement}
      today={announcement.publishDate.toISOString().slice(0, 10)}
    />
  )
}

export default function EditAnnouncementPage({ params }: PageProps<"/admin/announcements/[id]">) {
  return (
    <>
      <PageHeader title="Edit Announcement" />
      <Suspense fallback={<ListSkeleton rows={3} />}>
        <EditAnnouncementForm params={params} />
      </Suspense>
    </>
  )
}
