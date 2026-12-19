import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { PublicAnnouncement } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

function toParagraphs(content: string): string[] {
  return content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
}

function excerpt(content: string, max = 180): string {
  const flat = content.replace(/\s+/g, " ").trim()
  return flat.length > max ? `${flat.slice(0, max).trimEnd()}…` : flat
}

/**
 * Published announcements whose publish date has arrived, newest first.
 * Cached for an hour so scheduled posts go live without an admin save.
 */
export async function getPublishedAnnouncements(): Promise<PublicAnnouncement[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.announcements)
  cacheLife("hours")

  const rows = await prisma.announcement.findMany({
    where: { published: true, publishDate: { lte: new Date() } },
    orderBy: { publishDate: "desc" },
  })

  return rows.map((a) => ({
    slug: a.slug,
    title: a.title,
    category: a.category,
    date: a.publishDate.toISOString(),
    image: a.featuredImage ?? undefined,
    excerpt: excerpt(a.content),
    paragraphs: toParagraphs(a.content),
  }))
}

export async function getAnnouncementBySlug(slug: string): Promise<PublicAnnouncement | null> {
  const all = await getPublishedAnnouncements()
  return all.find((a) => a.slug === slug) ?? null
}
