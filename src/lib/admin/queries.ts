import "server-only"
import { prisma } from "@/lib/prisma"

/** Options for relation pickers in admin forms. */

export async function orishaOptions() {
  const rows = await prisma.orisha.findMany({
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true, epithet: true },
  })
  return rows.map((r) => ({ id: r.id, label: `${r.name} — ${r.epithet}` }))
}

export async function musicOptions() {
  const rows = await prisma.music.findMany({
    orderBy: { sortOrder: "asc" },
    select: { id: true, title: true },
  })
  return rows.map((r) => ({ id: r.id, label: r.title }))
}

export async function bookOptions() {
  const rows = await prisma.book.findMany({
    orderBy: { sortOrder: "asc" },
    select: { id: true, title: true, subtitle: true },
  })
  return rows.map((r) => ({ id: r.id, label: r.subtitle ? `${r.title}: ${r.subtitle}` : r.title }))
}
