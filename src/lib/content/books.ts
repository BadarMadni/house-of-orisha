import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { Book } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

const ORDER = [{ sortOrder: "asc" as const }, { createdAt: "asc" as const }]

type BookRow = Awaited<ReturnType<typeof prisma.book.findMany>>[number]

function toBook(b: BookRow): Book {
  return {
    slug: b.slug,
    title: b.title,
    subtitle: b.subtitle ?? undefined,
    tagline: b.tagline ?? undefined,
    series: b.series ?? undefined,
    bookNumber: b.bookNumber ?? undefined,
    author: b.author,
    genre: b.genre,
    cover: b.coverImage,
    amazonLink: b.amazonLink ?? undefined,
    luluLink: b.luluLink ?? undefined,
    shortDescription: b.description,
    featured: b.featured,
  }
}

/** All published books, in admin sort order. Drafts never leave the server. */
export async function getPublishedBooks(): Promise<Book[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.books)
  cacheLife("days")
  const rows = await prisma.book.findMany({ where: { published: true }, orderBy: ORDER })
  return rows.map(toBook)
}

export async function getFeaturedBooks(): Promise<Book[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.books)
  cacheLife("days")
  const rows = await prisma.book.findMany({ where: { published: true, featured: true }, orderBy: ORDER })
  return rows.map(toBook)
}

export async function getBookBySlug(slug: string): Promise<Book | null> {
  "use cache"
  cacheTag(CONTENT_TAGS.books)
  cacheLife("days")
  const row = await prisma.book.findFirst({ where: { slug, published: true } })
  return row ? toBook(row) : null
}

export async function getPublishedBookSlugs(): Promise<string[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.books)
  cacheLife("days")
  const rows = await prisma.book.findMany({ where: { published: true }, select: { slug: true } })
  return rows.map((r) => r.slug)
}
