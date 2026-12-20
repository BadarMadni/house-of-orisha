import { Suspense } from "react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { requireAdmin } from "@/lib/auth/session"
import { AnnouncementForm } from "@/components/admin/announcements/AnnouncementForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "New Announcement" }

async function NewAnnouncementForm() {
  await requireAdmin()
  await connection()
  const today = new Date().toISOString().slice(0, 10)
  return <AnnouncementForm endpoint={{ method: "POST", url: "/api/admin/announcements" }} today={today} />
}

export default function NewAnnouncementPage() {
  return (
    <>
      <PageHeader title="New Announcement" />
      <Suspense fallback={<ListSkeleton rows={3} />}>
        <NewAnnouncementForm />
      </Suspense>
    </>
  )
}
