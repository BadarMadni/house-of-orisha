import { Music2 } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { deleteMusic } from "@/app/admin/actions/music"
import { ContentList, EmptyState } from "@/components/admin/list/ContentList"
import { DeleteButton } from "@/components/admin/list/DeleteButton"
import { publishBadges, type Badge } from "@/components/admin/list/StatusBadge"
import { AddButton } from "@/components/admin/ui/AddButton"

export async function MusicList() {
  await requireAdmin()
  const tracks = await prisma.music.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    select: { id: true, title: true, category: true, coverArt: true, audioFile: true, published: true, featured: true },
  })

  if (tracks.length === 0) {
    return <EmptyState message="No music yet." action={<AddButton href="/admin/music/new" label="Add your first track" />} />
  }

  return (
    <ContentList
      items={tracks.map((t) => {
        const badges: Badge[] = publishBadges(t.published, t.featured)
        if (!t.audioFile) badges.push({ label: "No audio", tone: "red" })
        return {
          id: t.id,
          title: t.title,
          subtitle: t.category,
          image: t.coverArt,
          icon: <Music2 className="h-5 w-5 text-gold/60" aria-hidden />,
          badges,
          editHref: `/admin/music/${t.id}`,
          deleteButton: <DeleteButton label={t.title} action={deleteMusic.bind(null, t.id)} />,
        }
      })}
    />
  )
}
