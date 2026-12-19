import { z } from "zod"
import { checkbox, optional, text } from "@/lib/admin/form-state"
import { httpsUrl, mediaUrl, slugify, slugSchema, sortOrder } from "@/lib/admin/validators"

/** PRD 6.4 — film status options. */
export const FILM_STATUSES = ["Released", "In Production", "Development"] as const

const AwardSchema = z.object({
  title: z.string().trim().min(1, "Award title is required").max(200),
  organisation: z.string().trim().min(1, "Organisation is required").max(200),
  year: z.coerce.number().int().min(1900).max(2100).optional(),
  image: mediaUrl.optional(),
  featured: z.boolean().default(false),
})

export type AwardInput = z.infer<typeof AwardSchema>

export const FilmSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: slugSchema,
  description: z.string().min(1, "Description is required").max(5000),
  videoUrl: httpsUrl,
  posterImage: mediaUrl,
  status: z.enum(FILM_STATUSES),
  relatedBookId: z.string().max(40).optional(),
  published: z.boolean(),
  sortOrder,
  awards: z.array(AwardSchema).max(30),
})

export type FilmInput = z.infer<typeof FilmSchema>

function parseAwards(raw: string): unknown {
  try {
    const list = JSON.parse(raw)
    if (!Array.isArray(list)) return []
    // Drop completely empty rows the admin added but never filled
    return list
      .filter((a) => a && (a.title || a.organisation))
      .map((a) => ({ ...a, year: a.year || undefined, image: a.image || undefined }))
  } catch {
    return null // fails validation below
  }
}

export function parseFilmForm(fd: FormData) {
  const title = text(fd, "title")
  return FilmSchema.safeParse({
    title,
    slug: optional(fd, "slug") ?? slugify(title),
    description: text(fd, "description"),
    videoUrl: text(fd, "videoUrl"),
    posterImage: text(fd, "posterImage"),
    status: text(fd, "status"),
    relatedBookId: optional(fd, "relatedBookId"),
    published: checkbox(fd, "published"),
    sortOrder: optional(fd, "sortOrder") ?? 0,
    awards: parseAwards(text(fd, "awards") || "[]"),
  })
}
