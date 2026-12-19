import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { AddButton } from "@/components/admin/ui/AddButton"
import { ListSkeleton } from "@/components/admin/list/ContentList"
import { AnnouncementsList } from "@/components/admin/announcements/AnnouncementsList"

export const metadata: Metadata = { title: "Announcements" }

export default function AdminAnnouncementsPage() {
  return (
    <>
      <PageHeader
        title="Announcements"
        description="Post releases, news, events and festival updates."
        actions={<AddButton href="/admin/announcements/new" label="New Announcement" />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <AnnouncementsList />
      </Suspense>
    </>
  )
}
