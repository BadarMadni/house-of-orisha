import { Megaphone } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { deleteAnnouncement } from "@/app/admin/actions/announcements"
import { ContentList, EmptyState } from "@/components/admin/list/ContentList"
import { DeleteButton } from "@/components/admin/list/DeleteButton"
import { publishBadges, type Badge } from "@/components/admin/list/StatusBadge"
import { AddButton } from "@/components/admin/ui/AddButton"

const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })

export async function AnnouncementsList() {
  await requireAdmin()
  const rows = await prisma.announcement.findMany({
    orderBy: { publishDate: "desc" },
    select: { id: true, title: true, category: true, publishDate: true, featuredImage: true, published: true },
  })

  if (rows.length === 0) {
    return <EmptyState message="No announcements yet." action={<AddButton href="/admin/announcements/new" label="Post the first announcement" />} />
  }

  const now = new Date()
  return (
    <ContentList
      items={rows.map((a) => {
        const badges: Badge[] = publishBadges(a.published)
        if (a.published && a.publishDate > now) badges.push({ label: "Scheduled", tone: "gold" })
        return {
          id: a.id,
          title: a.title,
          subtitle: `${a.category} · ${fmt.format(a.publishDate)}`,
          image: a.featuredImage,
          icon: <Megaphone className="h-5 w-5 text-gold/60" aria-hidden />,
          badges,
          editHref: `/admin/announcements/${a.id}`,
          deleteButton: <DeleteButton label={a.title} action={deleteAnnouncement.bind(null, a.id)} />,
        }
      })}
    />
  )
}
