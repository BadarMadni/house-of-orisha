import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { Track } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

/** All published tracks, in admin sort order. */
export async function getPublishedTracks(): Promise<Track[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.music)
  cacheLife("days")

  const rows = await prisma.music.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "asc" }],
  })

  return rows.map((t) => ({
    slug: t.slug,
    title: t.title,
    category: t.category,
    relatedProject: t.relatedProject ?? undefined,
    audioSrc: t.audioFile ?? undefined,
    duration: t.duration ?? undefined,
  }))
}

/**
 * Homepage tracks: only the ones marked "Featured" in admin.
 * Falls back to every published track when none are featured,
 * so the homepage music section is never empty.
 */
export async function getHomepageTracks(): Promise<Track[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.music)
  cacheLife("days")

  const featuredSlugs = new Set(
    (await prisma.music.findMany({ where: { published: true, featured: true }, select: { slug: true } })).map((t) => t.slug)
  )
  const all = await getPublishedTracks()
  return featuredSlugs.size ? all.filter((t) => featuredSlugs.has(t.slug)) : all
}
