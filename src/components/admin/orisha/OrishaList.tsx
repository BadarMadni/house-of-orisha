import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { deleteOrisha } from "@/app/admin/actions/orisha"
import { ContentList, EmptyState } from "@/components/admin/list/ContentList"
import { DeleteButton } from "@/components/admin/list/DeleteButton"
import { publishBadges } from "@/components/admin/list/StatusBadge"
import { AddButton } from "@/components/admin/ui/AddButton"

export async function OrishaList() {
  await requireAdmin()
  const rows = await prisma.orisha.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: {
      id: true, name: true, epithet: true, profileImage: true, published: true, featured: true,
      _count: { select: { gallery: true } },
    },
  })

  if (rows.length === 0) {
    return <EmptyState message="No Orisha characters yet." action={<AddButton href="/admin/orisha/new" label="Add the first Orisha" />} />
  }

  return (
    <ContentList
      items={rows.map((o) => ({
        id: o.id,
        title: `${o.name} — ${o.epithet}`,
        subtitle: `${o._count.gallery} gallery image${o._count.gallery === 1 ? "" : "s"}`,
        image: o.profileImage,
        badges: publishBadges(o.published, o.featured),
        editHref: `/admin/orisha/${o.id}`,
        deleteButton: <DeleteButton label={o.name} action={deleteOrisha.bind(null, o.id)} />,
      }))}
    />
  )
}
