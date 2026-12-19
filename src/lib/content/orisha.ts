import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { OrishaCard, OrishaProfile } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

const ORDER = [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }]

/** Full profiles for The Chambers page. */
export async function getPublishedOrishas(): Promise<OrishaProfile[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.orisha)
  cacheLife("days")

  const rows = await prisma.orisha.findMany({ where: { published: true }, orderBy: ORDER })
  return rows.map((o) => ({
    name: o.name,
    title: o.epithet,
    domain: o.domain ?? "",
    image: o.profileImage,
    description: o.description,
    number: o.numeral ?? "",
  }))
}

/** Homepage "Worlds" cards — featured + published only. */
export async function getFeaturedOrishas(): Promise<OrishaCard[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.orisha)
  cacheLife("days")

  const rows = await prisma.orisha.findMany({ where: { published: true, featured: true }, orderBy: ORDER })
  return rows.map((o) => ({
    name: o.name,
    title: o.epithet,
    image: o.profileImage,
    description: o.summary ?? o.domain ?? "",
    number: o.numeral ?? "",
  }))
}
