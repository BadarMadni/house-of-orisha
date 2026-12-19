import { z } from "zod"
import { checkbox, list, optional, text } from "@/lib/admin/form-state"
import { mediaUrl, slugify, slugSchema, sortOrder } from "@/lib/admin/validators"

export const OrishaSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  slug: slugSchema,
  epithet: z.string().min(1, "Title / epithet is required").max(160),
  description: z.string().min(1, "Description is required").max(5000),
  profileImage: mediaUrl,
  domain: z.string().max(200).optional(),
  summary: z.string().max(160).optional(),
  featured: z.boolean(),
  published: z.boolean(),
  sortOrder,
  bookIds: z.array(z.string().max(40)).max(50),
  musicIds: z.array(z.string().max(40)).max(50),
})

export type OrishaInput = z.infer<typeof OrishaSchema>

export function parseOrishaForm(fd: FormData) {
  const name = text(fd, "name")
  return OrishaSchema.safeParse({
    name,
    slug: optional(fd, "slug") ?? slugify(name),
    epithet: text(fd, "epithet"),
    description: text(fd, "description"),
    profileImage: text(fd, "profileImage"),
    domain: optional(fd, "domain"),
    summary: optional(fd, "summary"),
    featured: checkbox(fd, "featured"),
    published: checkbox(fd, "published"),
    sortOrder: optional(fd, "sortOrder") ?? 0,
    bookIds: list(fd, "bookIds"),
    musicIds: list(fd, "musicIds"),
  })
}
