import { z } from "zod"
import { checkbox, list, optional, text } from "@/lib/admin/form-state"
import { mediaUrl, slugify, slugSchema, sortOrder } from "@/lib/admin/validators"

const GalleryItem = z.object({
  imageUrl: mediaUrl,
  altText: z.string().trim().max(200).default(""),
})

export const OrishaSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  slug: slugSchema,
  epithet: z.string().min(1, "Title / epithet is required").max(160),
  description: z.string().min(1, "Description is required").max(5000),
  profileImage: mediaUrl,
  domain: z.string().max(200).optional(),
  numeral: z.string().max(10).optional(),
  summary: z.string().max(160).optional(),
  featured: z.boolean(),
  published: z.boolean(),
  sortOrder,
  bookIds: z.array(z.string().max(40)).max(50),
  musicIds: z.array(z.string().max(40)).max(50),
  gallery: z.array(GalleryItem).max(40),
})

export type OrishaInput = z.infer<typeof OrishaSchema>

function parseGallery(raw: string): unknown {
  try {
    const items = JSON.parse(raw)
    return Array.isArray(items) ? items.filter((g) => g && g.imageUrl) : []
  } catch {
    return null
  }
}

export function parseOrishaForm(fd: FormData) {
  const name = text(fd, "name")
  return OrishaSchema.safeParse({
    name,
    slug: optional(fd, "slug") ?? slugify(name),
    epithet: text(fd, "epithet"),
    description: text(fd, "description"),
    profileImage: text(fd, "profileImage"),
    domain: optional(fd, "domain"),
    numeral: optional(fd, "numeral"),
    summary: optional(fd, "summary"),
    featured: checkbox(fd, "featured"),
    published: checkbox(fd, "published"),
    sortOrder: optional(fd, "sortOrder") ?? 0,
    bookIds: list(fd, "bookIds"),
    musicIds: list(fd, "musicIds"),
    gallery: parseGallery(text(fd, "gallery") || "[]"),
  })
}
