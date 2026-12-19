import { z } from "zod"
import { checkbox, list, optional, text } from "@/lib/admin/form-state"
import { mediaUrl, slugify, slugSchema, sortOrder } from "@/lib/admin/validators"

export const MusicSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: slugSchema,
  category: z.string().min(1, "Category is required").max(120),
  relatedProject: z.string().max(200).optional(),
  audioFile: mediaUrl.optional(),
  coverArt: mediaUrl.optional(),
  duration: z
    .string()
    .regex(/^\d{1,2}:\d{2}$/, "Use m:ss format, e.g. 3:45")
    .optional(),
  featured: z.boolean(),
  published: z.boolean(),
  sortOrder,
  bookIds: z.array(z.string().max(40)).max(50),
  orishaIds: z.array(z.string().max(40)).max(50),
})

export type MusicInput = z.infer<typeof MusicSchema>

export function parseMusicForm(fd: FormData) {
  const title = text(fd, "title")
  return MusicSchema.safeParse({
    title,
    slug: optional(fd, "slug") ?? slugify(title),
    category: text(fd, "category"),
    relatedProject: optional(fd, "relatedProject"),
    audioFile: optional(fd, "audioFile"),
    coverArt: optional(fd, "coverArt"),
    duration: optional(fd, "duration"),
    featured: checkbox(fd, "featured"),
    published: checkbox(fd, "published"),
    sortOrder: optional(fd, "sortOrder") ?? 0,
    bookIds: list(fd, "bookIds"),
    orishaIds: list(fd, "orishaIds"),
  })
}

/** Suggestions shown in the category field (free text still allowed). */
export const MUSIC_CATEGORIES = [
  "Book / Film Soundtrack",
  "Book Series Music",
  "Book / Story-Inspired Music",
  "Original Music",
  "Original Music / Wedding Song",
] as const
