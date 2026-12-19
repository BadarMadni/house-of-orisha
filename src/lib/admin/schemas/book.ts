import { z } from "zod"
import { checkbox, list, optional, text } from "@/lib/admin/form-state"
import { httpsUrl, mediaUrl, slugify, slugSchema, sortOrder } from "@/lib/admin/validators"

const opt = (max: number) => z.string().max(max).optional()

export const BookSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: slugSchema,
  subtitle: opt(200),
  tagline: opt(300),
  series: opt(120),
  bookNumber: opt(60),
  author: z.string().min(1, "Author is required").max(120),
  genre: z.string().min(1, "Genre is required").max(120),
  description: z.string().min(1, "Description is required").max(5000),
  coverImage: mediaUrl,
  amazonLink: httpsUrl.optional(),
  luluLink: httpsUrl.optional(),
  featured: z.boolean(),
  published: z.boolean(),
  sortOrder,
  orishaIds: z.array(z.string().max(40)).max(50),
  musicIds: z.array(z.string().max(40)).max(50),
})

export type BookInput = z.infer<typeof BookSchema>

export function parseBookForm(fd: FormData) {
  const title = text(fd, "title")
  return BookSchema.safeParse({
    title,
    slug: optional(fd, "slug") ?? slugify(title),
    subtitle: optional(fd, "subtitle"),
    tagline: optional(fd, "tagline"),
    series: optional(fd, "series"),
    bookNumber: optional(fd, "bookNumber"),
    author: text(fd, "author"),
    genre: text(fd, "genre"),
    description: text(fd, "description"),
    coverImage: text(fd, "coverImage"),
    amazonLink: optional(fd, "amazonLink"),
    luluLink: optional(fd, "luluLink"),
    featured: checkbox(fd, "featured"),
    published: checkbox(fd, "published"),
    sortOrder: optional(fd, "sortOrder") ?? 0,
    orishaIds: list(fd, "orishaIds"),
    musicIds: list(fd, "musicIds"),
  })
}
