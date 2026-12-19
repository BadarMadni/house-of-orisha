import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { OrishaCard, OrishaProfile } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

const ROMAN: [number, string][] = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]

/** 1 → I, 4 → IV … numerals follow the admin sort order automatically. */
export function toRoman(n: number): string {
  let out = ""
  for (const [value, symbol] of ROMAN) {
    while (n >= value) {
      out += symbol
      n -= value
    }
  }
  return out
}

const ORDER = [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }]

/** Full profiles for The Chambers page. */
export async function getPublishedOrishas(): Promise<OrishaProfile[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.orisha)
  cacheLife("days")

  const rows = await prisma.orisha.findMany({ where: { published: true }, orderBy: ORDER })
  return rows.map((o, i) => ({
    name: o.name,
    title: o.epithet,
    domain: o.domain ?? "",
    image: o.profileImage,
    description: o.description,
    number: toRoman(i + 1),
  }))
}

/** Homepage "Worlds" cards — featured + published only. */
export async function getFeaturedOrishas(): Promise<OrishaCard[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.orisha)
  cacheLife("days")

  const rows = await prisma.orisha.findMany({ where: { published: true, featured: true }, orderBy: ORDER })
  return rows.map((o, i) => ({
    name: o.name,
    title: o.epithet,
    image: o.profileImage,
    description: o.summary ?? o.domain ?? "",
    number: toRoman(i + 1),
  }))
}
