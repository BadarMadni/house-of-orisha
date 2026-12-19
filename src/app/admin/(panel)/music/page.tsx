import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { AddButton } from "@/components/admin/ui/AddButton"
import { ListSkeleton } from "@/components/admin/list/ContentList"
import { MusicList } from "@/components/admin/music/MusicList"

export const metadata: Metadata = { title: "Music" }

export default function AdminMusicPage() {
  return (
    <>
      <PageHeader
        title="Music"
        description="Upload tracks and manage the music catalogue."
        actions={<AddButton href="/admin/music/new" label="Add Track" />}
      />
      <Suspense fallback={<ListSkeleton />}>
        <MusicList />
      </Suspense>
    </>
  )
}
