import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { FilmAward, PublicFilm } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

const toAward = (a: { organisation: string; title: string; image: string | null }): FilmAward => ({
  name: a.organisation,
  achievement: a.title,
  image: a.image ?? undefined,
})

/** Published films with their awards, in admin sort order. */
export async function getPublishedFilms(): Promise<PublicFilm[]> {
  "use cache"
  cacheTag(CONTENT_TAGS.films)
  cacheLife("days")

  const rows = await prisma.film.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: {
      awards: { orderBy: { sortOrder: "asc" } },
      relatedBook: { select: { slug: true, title: true, published: true } },
    },
  })

  return rows.map((f) => ({
    title: f.title,
    description: f.description,
    poster: f.posterImage,
    video: f.videoUrl,
    status: f.status,
    awards: f.awards.map(toAward),
    // Only link to books visitors can actually open
    relatedBook: f.relatedBook?.published ? { slug: f.relatedBook.slug, title: f.relatedBook.title } : undefined,
  }))
}

/**
 * Homepage spotlight: the first published film that has awards marked
 * "Show on homepage" (falls back to the first published film).
 */
export async function getFilmSpotlight(): Promise<{ film: PublicFilm; awards: FilmAward[] } | null> {
  "use cache"
  cacheTag(CONTENT_TAGS.films)
  cacheLife("days")

  const films = await getPublishedFilms()
  if (films.length === 0) return null

  const rows = await prisma.award.findMany({
    where: { featured: true, film: { published: true } },
    orderBy: [{ film: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    include: { film: { select: { title: true } } },
  })

  const spotlightTitle = rows[0]?.film.title
  const film = films.find((f) => f.title === spotlightTitle) ?? films[0]
  return { film, awards: rows.filter((a) => a.film.title === film.title).map(toAward) }
}
