import { z } from "zod"
import { checkbox, optional, text } from "@/lib/admin/form-state"
import { mediaUrl, slugify, slugSchema } from "@/lib/admin/validators"

/** PRD 6.6 — announcement categories. */
export const ANNOUNCEMENT_CATEGORIES = ["Release", "News", "Event", "Festival"] as const

export const AnnouncementSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  slug: slugSchema,
  content: z.string().min(1, "Content is required").max(20000),
  featuredImage: mediaUrl.optional(),
  category: z.enum(ANNOUNCEMENT_CATEGORIES, { message: "Choose a category" }),
  publishDate: z.coerce.date({ message: "Choose a publish date" }),
  published: z.boolean(),
})

export type AnnouncementInput = z.infer<typeof AnnouncementSchema>

export function parseAnnouncementForm(fd: FormData) {
  const title = text(fd, "title")
  return AnnouncementSchema.safeParse({
    title,
    slug: optional(fd, "slug") ?? slugify(title),
    content: text(fd, "content"),
    featuredImage: optional(fd, "featuredImage"),
    category: text(fd, "category"),
    publishDate: optional(fd, "publishDate"),
    published: checkbox(fd, "published"),
  })
}
